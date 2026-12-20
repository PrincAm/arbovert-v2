import { createSign } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const DAY_MS = 86_400_000;
const GSC_SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const GSC_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GSC_API = 'https://www.googleapis.com/webmasters/v3';
const SERP_URL =
  'https://api.dataforseo.com/v3/serp/google/organic/live/advanced';
const SERP_DEPTH = 20;
const SERP_PRICE_PER_10_RESULTS = 0.002;
// DataForSEO reads the third part of location_coordinate as a radius in millimetres (199 to 199999).
const SERP_RADIUS_MM = 200;
const DATAFORSEO_OK = 20000;
// Failed DataForSEO calls are free. Six attempts wait 31 seconds in total.
const SERP_ATTEMPTS = 6;

const usage =
  'Usage: node scripts/seo/collect.mjs --out <dir> [--dry-run] [--keywords <file>]';
const defaultKeywords = fileURLToPath(
  new URL('../../seo/keywords.json', import.meta.url)
);

async function main() {
  const { values } = parseArgs({
    options: {
      out: { type: 'string' },
      keywords: { type: 'string', default: defaultKeywords },
      'dry-run': { type: 'boolean', default: false },
    },
  });
  if (!values.out) throw new Error(usage);

  const config = parseKeywords(
    await readFile(values.keywords, 'utf8'),
    values.keywords
  );
  const date = new Date().toISOString().slice(0, 10);
  const sources = {
    searchConsole: searchConsoleSource(process.env, config, date),
    serp: serpSource(process.env, config),
  };

  for (const [name, source] of Object.entries(sources)) {
    console.log(
      `${name}: ${source.skipped ? `skipped (${source.skipped})` : source.note}`
    );
  }

  if (values['dry-run']) {
    for (const source of Object.values(sources)) {
      for (const request of source.preview?.() ?? [])
        console.log(JSON.stringify(redact(request), null, 2));
    }
    return;
  }

  const snapshot = { date, domain: config.domain };
  for (const [name, source] of Object.entries(sources)) {
    snapshot[name] = source.skipped
      ? { skipped: source.skipped }
      : await source.collect();
  }

  const file = path.join(values.out, 'snapshots', `${date}.json`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(`${file}.tmp`, `${JSON.stringify(snapshot, null, 2)}\n`);
  await rename(`${file}.tmp`, file);
  console.log(`Wrote ${file}`);
}

function parseKeywords(text, file) {
  const fail = (message) => {
    throw new Error(`${file}: ${message}`);
  };
  let config;
  try {
    config = JSON.parse(text);
  } catch (error) {
    fail(`not valid JSON (${error.message})`);
  }
  if (typeof config.domain !== 'string') fail('"domain" must be a string');
  if (typeof config.locations !== 'object' || config.locations === null)
    fail('"locations" must be an object');
  for (const [slug, location] of Object.entries(config.locations)) {
    if (
      !/^-?\d{1,2}(\.\d{1,7})?,-?\d{1,3}(\.\d{1,7})?$/.test(
        location?.coordinate
      )
    ) {
      fail(
        `location "${slug}" needs "coordinate" as "latitude,longitude" with at most 7 decimals`
      );
    }
  }
  if (!Array.isArray(config.keywords) || config.keywords.length === 0)
    fail('"keywords" must be a non-empty array');
  const seen = new Set();
  for (const entry of config.keywords) {
    if (
      typeof entry.keyword !== 'string' ||
      typeof entry.cluster !== 'string'
    ) {
      fail(
        `every keyword needs "keyword" and "cluster" strings, got ${JSON.stringify(entry)}`
      );
    }
    if (!Object.hasOwn(config.locations, entry.location)) {
      fail(
        `keyword "${entry.keyword}" uses unknown location "${entry.location}"`
      );
    }
    const pair = `${entry.keyword}\n${entry.location}`;
    if (seen.has(pair))
      fail(
        `keyword "${entry.keyword}" appears twice for location "${entry.location}"`
      );
    seen.add(pair);
  }
  return config;
}

function searchConsoleSource(env, config, date) {
  if (!env.GSC_SERVICE_ACCOUNT_JSON)
    return { skipped: 'GSC_SERVICE_ACCOUNT_JSON is not set' };
  const account = parseServiceAccount(env.GSC_SERVICE_ACCOUNT_JSON);
  const siteOverride = env.GSC_SITE_URL;
  const candidates = [
    `sc-domain:${config.domain}`,
    `https://${config.domain}/`,
  ];
  const end = addDays(date, -3);
  const window = { start: addDays(end, -27), end };
  const property = siteOverride
    ? `${siteOverride} (GSC_SITE_URL)`
    : `${candidates.join(' or ')} from the sites list`;

  return {
    note: `property ${property}, window ${window.start} to ${window.end}`,
    preview() {
      const token = 'access-token';
      return [
        tokenRequest(account),
        ...(siteOverride ? [] : [sitesRequest(token)]),
        ...queryRequests(token, siteOverride || candidates[0], window),
      ];
    },
    async collect() {
      const auth = await send(tokenRequest(account));
      if (typeof auth.access_token !== 'string') {
        throw new Error(
          `The token response has no access_token: ${JSON.stringify(auth)}`
        );
      }
      const site =
        siteOverride ||
        pickSite(
          await send(sitesRequest(auth.access_token)),
          candidates,
          account.email
        );
      const [detail, totals] = await Promise.all(
        queryRequests(auth.access_token, site, window).map(send)
      );
      const total = totals.rows?.[0] ?? {
        clicks: 0,
        impressions: 0,
        ctr: 0,
        position: 0,
      };
      return {
        site,
        ...window,
        totals: {
          clicks: total.clicks,
          impressions: total.impressions,
          ctr: total.ctr,
          position: total.position,
        },
        rows: (detail.rows ?? []).map(
          ({ keys: [query, page], clicks, impressions, ctr, position }) => ({
            query,
            page,
            clicks,
            impressions,
            ctr,
            position,
          })
        ),
      };
    },
  };
}

function parseServiceAccount(raw) {
  const text = raw.trim().startsWith('{')
    ? raw
    : Buffer.from(raw, 'base64').toString('utf8');
  let account;
  try {
    account = JSON.parse(text);
  } catch {
    throw new Error(
      'GSC_SERVICE_ACCOUNT_JSON is neither a service-account JSON key nor base64 of one'
    );
  }
  if (
    typeof account.client_email !== 'string' ||
    typeof account.private_key !== 'string'
  ) {
    throw new Error(
      'GSC_SERVICE_ACCOUNT_JSON has no client_email or private_key'
    );
  }
  return { email: account.client_email, privateKey: account.private_key };
}

function signJwt(account) {
  const now = Math.floor(Date.now() / 1000);
  const encode = (value) =>
    Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({
    iss: account.email,
    scope: GSC_SCOPE,
    aud: GSC_TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  return `${unsigned}.${createSign('RSA-SHA256').update(unsigned).sign(account.privateKey, 'base64url')}`;
}

const tokenRequest = (account) => ({
  method: 'POST',
  url: GSC_TOKEN_URL,
  form: {
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: signJwt(account),
  },
});

const sitesRequest = (token) => ({
  method: 'GET',
  url: `${GSC_API}/sites`,
  headers: { Authorization: `Bearer ${token}` },
});

const queryRequests = (token, site, { start, end }) =>
  [
    {
      startDate: start,
      endDate: end,
      dimensions: ['query', 'page'],
      rowLimit: 25000,
    },
    { startDate: start, endDate: end },
  ].map((json) => ({
    method: 'POST',
    url: `${GSC_API}/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    json,
  }));

function pickSite(body, candidates, email) {
  const usable = (body.siteEntry ?? [])
    .filter((entry) => entry.permissionLevel !== 'siteUnverifiedUser')
    .map((entry) => entry.siteUrl);
  const site = candidates.find((candidate) => usable.includes(candidate));
  if (!site) {
    throw new Error(
      `Search Console gives ${email} access to neither ${candidates.join(' nor ')}. ` +
        `In Search Console, open Settings, then Users and permissions, and add ${email} as a user.`
    );
  }
  return site;
}

function serpSource(env, config) {
  const { DATAFORSEO_LOGIN: login, DATAFORSEO_PASSWORD: password } = env;
  if (!login && !password)
    return { skipped: 'DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD are not set' };
  if (!login || !password)
    throw new Error(
      'Set both DATAFORSEO_LOGIN and DATAFORSEO_PASSWORD, or neither'
    );

  const authorization = `Basic ${Buffer.from(`${login}:${password}`).toString('base64')}`;
  const tasks = config.keywords.map((tracked) => ({
    tracked,
    request: {
      method: 'POST',
      url: SERP_URL,
      headers: {
        Authorization: authorization,
        'Content-Type': 'application/json',
      },
      json: [
        {
          keyword: tracked.keyword,
          location_coordinate: `${config.locations[tracked.location].coordinate},${SERP_RADIUS_MM}`,
          language_code: 'cs',
          device: 'mobile',
          depth: SERP_DEPTH,
          resolve_goto_urls: true,
        },
      ],
    },
  }));
  const cost =
    tasks.length * Math.ceil(SERP_DEPTH / 10) * SERP_PRICE_PER_10_RESULTS;

  return {
    note: `${tasks.length} live tasks at depth ${SERP_DEPTH}, estimated cost $${cost.toFixed(3)}`,
    preview: () => tasks.map(({ request }) => request),
    async collect() {
      const results = [];
      for (const { tracked, request } of tasks) {
        results.push(
          toSerpResult(tracked, await sendSerpTask(request), config.domain)
        );
      }
      return { results };
    },
  };
}

async function sendSerpTask(request) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await trySerpTask(request);
    } catch (error) {
      if (attempt === SERP_ATTEMPTS) throw error;
      console.log(
        `Attempt ${attempt} of ${SERP_ATTEMPTS} failed: ${error.message}`
      );
      await sleep(1000 * 2 ** (attempt - 1));
    }
  }
}

async function trySerpTask(request) {
  const body = await send(request);
  const task = body.tasks?.[0];
  if (
    body.status_code !== DATAFORSEO_OK ||
    task?.status_code !== DATAFORSEO_OK
  ) {
    throw new Error(
      `DataForSEO task for "${request.json[0].keyword}" failed: ${JSON.stringify(body)}`
    );
  }
  return task.result?.[0]?.items ?? [];
}

function toSerpResult({ keyword, location, cluster }, items, domain) {
  const isOwnDomain = (candidate) =>
    candidate === domain || Boolean(candidate?.endsWith(`.${domain}`));
  const brand = domain.split('.')[0];
  const organic = items
    .filter((item) => item.type === 'organic')
    .map((item) => ({
      rank: item.rank_group,
      ...organicTarget(item),
      title: item.title,
    }));
  const localPack = items
    .filter((item) => item.type === 'local_pack')
    .map((item) => ({
      rank: item.rank_group,
      title: item.title,
      domain: item.domain ?? null,
      rating: item.rating?.value ?? null,
      votes: item.rating?.votes_count ?? null,
    }));
  return {
    keyword,
    location,
    cluster,
    organic,
    localPack,
    own: {
      organic: organic.find((entry) => isOwnDomain(entry.domain))?.rank ?? null,
      localPack:
        localPack.find(
          (entry) =>
            isOwnDomain(entry.domain) ||
            entry.title?.toLowerCase().includes(brand)
        )?.rank ?? null,
    },
  };
}

// Google wraps result links in google.com/goto. DataForSEO returns the wrapper when it cannot
// resolve one, and then only the breadcrumb names the site.
function organicTarget({ domain, url, breadcrumb }) {
  if (!url?.includes('google.com/goto?')) return { domain, url };
  const origin = breadcrumb?.split(' ')[0];
  return {
    domain: URL.canParse(origin) ? new URL(origin).hostname : null,
    url: null,
  };
}

async function send({ method, url, headers, json, form }) {
  const response = await fetch(url, {
    method,
    headers,
    body: form ? new URLSearchParams(form) : json && JSON.stringify(json),
  });
  const text = await response.text();
  if (!response.ok)
    throw new Error(
      `${method} ${url} returned HTTP ${response.status}: ${text}`
    );
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      `${method} ${url} returned a body that is not JSON: ${text}`
    );
  }
}

function redact(request) {
  const authorization = request.headers?.Authorization;
  return {
    ...request,
    headers: request.headers && {
      ...request.headers,
      Authorization: `${authorization.split(' ')[0]} <redacted>`,
    },
    form: request.form && {
      ...request.form,
      assertion: request.form.assertion.replace(
        /[^.]+$/,
        '<signature redacted>'
      ),
    },
  };
}

const addDays = (isoDate, days) =>
  new Date(Date.parse(isoDate) + days * DAY_MS).toISOString().slice(0, 10);

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
