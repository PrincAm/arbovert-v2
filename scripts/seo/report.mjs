import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const DAY_MS = 86_400_000;
const TARGET_GAP_DAYS = 28;
const NEW_QUERY_MIN_IMPRESSIONS = 5;

async function main() {
  const [dir] = process.argv.slice(2);
  if (!dir) throw new Error('Usage: node scripts/seo/report.mjs <dir>');
  const snapshotDir = path.join(dir, 'snapshots');
  const dates = (await readdir(snapshotDir))
    .filter((name) => /^\d{4}-\d{2}-\d{2}\.json$/.test(name))
    .map((name) => name.slice(0, 10))
    .sort();
  if (dates.length === 0) throw new Error(`${snapshotDir} has no snapshots`);

  const newest = dates.at(-1);
  const baselineDate = pickBaseline(dates.slice(0, -1), newest);
  const read = async (date) =>
    JSON.parse(await readFile(path.join(snapshotDir, `${date}.json`), 'utf8'));
  process.stdout.write(
    render(await read(newest), baselineDate ? await read(baselineDate) : null)
  );
}

function pickBaseline(dates, newest) {
  const gap = (date) => (Date.parse(newest) - Date.parse(date)) / DAY_MS;
  return (
    dates
      .filter((date) => gap(date) >= 21 && gap(date) <= 35)
      .sort(
        (a, b) =>
          Math.abs(gap(a) - TARGET_GAP_DAYS) -
          Math.abs(gap(b) - TARGET_GAP_DAYS)
      )[0] ?? null
  );
}

function render(current, baseline) {
  const gscNow = current.searchConsole.skipped ? null : current.searchConsole;
  const gscBase =
    baseline && !baseline.searchConsole.skipped ? baseline.searchConsole : null;
  const serpNow = current.serp.skipped ? null : current.serp;
  const serpBase = baseline && !baseline.serp.skipped ? baseline.serp : null;
  const sections = [
    header(current, baseline),
    section('Search Console totals', current.searchConsole, () =>
      totals(gscNow, gscBase)
    ),
    section('Tracked keywords', current.serp, () =>
      trackedKeywords(serpNow, serpBase, gscNow, gscBase)
    ),
    section('Top 25 queries by impressions', current.searchConsole, () =>
      topQueries(gscNow, gscBase)
    ),
    section(
      `Queries new since the baseline, with at least ${NEW_QUERY_MIN_IMPRESSIONS} impressions`,
      current.searchConsole,
      () => newQueries(gscNow, gscBase, baseline)
    ),
    section('Pages by clicks', current.searchConsole, () =>
      pages(gscNow, gscBase)
    ),
    section('Competitors new in a local-pack top 3', current.serp, () =>
      newCompetitors(serpNow, serpBase, baseline)
    ),
  ];
  return `${sections.join('\n\n')}\n`;
}

function header(current, baseline) {
  const window = ({ searchConsole }) =>
    searchConsole.skipped
      ? `skipped (${searchConsole.skipped})`
      : `${searchConsole.start} to ${searchConsole.end}`;
  const lines = [`# SEO report for ${current.domain}, ${current.date}`, ''];
  if (!baseline) {
    lines.push(
      `Baseline snapshot: none. No snapshot is 21 to 35 days older than ${current.date}, so this report shows that snapshot alone and every change is n/a.`,
      '',
      `Search Console window: ${window(current)}.`
    );
    return lines.join('\n');
  }
  lines.push(
    `Baseline snapshot: ${baseline.date}.`,
    '',
    `Search Console window: ${window(current)}. Baseline window: ${window(baseline)}.`
  );
  if (baseline.serp.skipped)
    lines.push('', `Baseline SERP data: skipped (${baseline.serp.skipped}).`);
  return lines.join('\n');
}

function section(title, source, body) {
  return `## ${title}\n\n${source.skipped ? `Skipped: ${source.skipped}.` : body()}`;
}

function missingBaseline(baseline, label) {
  return baseline
    ? `n/a, the baseline snapshot has no ${label} data.`
    : 'n/a, there is no baseline snapshot.';
}

function totals(now, base) {
  const metric = (label, key, format, compare) => [
    label,
    format(now.totals[key]),
    base ? format(base.totals[key]) : 'n/a',
    compare(now.totals[key], base ? base.totals[key] : undefined),
  ];
  const rows = [
    metric('Clicks', 'clicks', String, (a, b) => signed(a, b, String)),
    metric('Impressions', 'impressions', String, (a, b) =>
      signed(a, b, String)
    ),
    metric('CTR', 'ctr', percent, (a, b) =>
      signed(a, b, (delta) => `${(delta * 100).toFixed(1)} pp`)
    ),
    metric('Average position', 'position', oneDecimal, (a, b) =>
      move(a, b, oneDecimal)
    ),
  ];
  return table(['Metric', 'Now', 'Baseline', 'Change'], rows);
}

function trackedKeywords(now, base, gscNow, gscBase) {
  const before = new Map(
    (base?.results ?? []).map((result) => [resultKey(result), result])
  );
  const positions = (gsc) => gsc && sumBy(gsc.rows, 'query');
  const positionsNow = positions(gscNow);
  const positionsBefore = positions(gscBase);
  const clusters = Map.groupBy(now.results, (result) => result.cluster);
  const parts = [
    'The local pack is the map block on Google, searched on mobile from the keyword\'s location. The position is the Search Console average for that exact query from all locations. "none" means arbovert.cz was not shown. "up 2" means two places better.',
  ];
  for (const [cluster, results] of clusters) {
    const rows = results.map((result) => {
      const previous = before.get(resultKey(result))?.own ?? {};
      const query = result.keyword.toLowerCase();
      const found = positionsNow?.get(query);
      return [
        result.keyword,
        result.location,
        rank(result.own.localPack),
        move(result.own.localPack, previous.localPack, String),
        localPackTopThree(result)
          .map((entry) => entry.title)
          .join(', ') || 'no local pack',
        positionsNow ? (found ? oneDecimal(found.position) : 'none') : 'n/a',
        positionsNow
          ? move(
              found?.position ?? null,
              positionsBefore
                ? (positionsBefore.get(query)?.position ?? null)
                : undefined,
              oneDecimal
            )
          : 'n/a',
        positionsNow ? (found?.impressions ?? 0) : 'n/a',
      ];
    });
    parts.push(
      `### ${cluster}\n\n${table(['Keyword', 'From', 'Local pack', 'Change', 'Local pack top 3', 'Position', 'Change', 'Impressions'], rows)}`
    );
  }
  return parts.join('\n\n');
}

function topQueries(now, base) {
  const before = base ? sumBy(base.rows, 'query') : null;
  const rows = [...sumBy(now.rows, 'query').values()]
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 25)
    .map((query) => [
      query.query,
      query.clicks,
      query.impressions,
      oneDecimal(query.position),
      move(
        query.position,
        before ? (before.get(query.query)?.position ?? null) : undefined,
        oneDecimal
      ),
    ]);
  return `Position is the impression-weighted average over the query's pages.\n\n${table(['Query', 'Clicks', 'Impressions', 'Position', 'Change'], rows)}`;
}

function newQueries(now, base, baseline) {
  if (!base) return missingBaseline(baseline, 'Search Console');
  const before = sumBy(base.rows, 'query');
  const rows = [...sumBy(now.rows, 'query').values()]
    .filter(
      (query) =>
        query.impressions >= NEW_QUERY_MIN_IMPRESSIONS &&
        !before.has(query.query)
    )
    .sort((a, b) => b.impressions - a.impressions)
    .map((query) => [
      query.query,
      query.impressions,
      query.clicks,
      oneDecimal(query.position),
    ]);
  return table(['Query', 'Impressions', 'Clicks', 'Position'], rows);
}

function pages(now, base) {
  const before = base ? sumBy(base.rows, 'page') : null;
  const rows = [...sumBy(now.rows, 'page').values()]
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .map((page) => {
      const previous = before?.get(page.page);
      const change = !before
        ? 'n/a'
        : previous
          ? signed(page.clicks, previous.clicks, String)
          : 'new';
      return [page.page, page.clicks, change, page.impressions];
    });
  return table(['Page', 'Clicks', 'Change in clicks', 'Impressions'], rows);
}

function newCompetitors(now, base, baseline) {
  if (!base) return missingBaseline(baseline, 'SERP');
  const topThree = (result) =>
    localPackTopThree(result).filter(
      (entry) => entry.rank !== result.own.localPack
    );
  const before = new Map(
    base.results.map((result) => [
      resultKey(result),
      new Set(topThree(result).map((e) => e.title)),
    ])
  );
  const entered = new Map();
  for (const result of now.results) {
    const previous = before.get(resultKey(result));
    if (!previous) continue;
    for (const entry of topThree(result)) {
      if (previous.has(entry.title)) continue;
      entered.set(entry.title, [
        ...(entered.get(entry.title) ?? []),
        `${result.keyword} (${result.location}) at ${entry.rank}`,
      ]);
    }
  }
  const rows = [...entered]
    .sort((a, b) => b[1].length - a[1].length)
    .map(([title, places]) => [title, places.join('; ')]);
  return table(['Business', 'Keywords where it entered the top 3'], rows);
}

function sumBy(rows, key) {
  const totals = new Map();
  for (const row of rows) {
    const total = totals.get(row[key]) ?? {
      [key]: row[key],
      clicks: 0,
      impressions: 0,
      weightedPosition: 0,
    };
    total.clicks += row.clicks;
    total.impressions += row.impressions;
    total.weightedPosition += row.position * row.impressions;
    totals.set(row[key], total);
  }
  for (const total of totals.values())
    total.position = total.impressions
      ? total.weightedPosition / total.impressions
      : 0;
  return totals;
}

function move(now, before, format) {
  if (before === undefined) return 'n/a';
  if (now === null && before === null) return 'still none';
  if (before === null) return 'new';
  if (now === null) return `dropped out, was ${format(before)}`;
  if (format(now) === format(before)) return 'same';
  return now < before
    ? `up ${format(before - now)}`
    : `down ${format(now - before)}`;
}

function signed(now, before, format) {
  if (before === undefined) return 'n/a';
  const delta = now - before;
  return delta > 0
    ? `+${format(delta)}`
    : delta < 0
      ? `-${format(-delta)}`
      : 'same';
}

function table(head, rows) {
  if (rows.length === 0) return 'None.';
  const line = (cells) =>
    `| ${cells.map((cell) => String(cell).replaceAll('|', '\\|')).join(' | ')} |`;
  return [line(head), line(head.map(() => '---')), ...rows.map(line)].join(
    '\n'
  );
}

const resultKey = (result) => `${result.keyword}\n${result.location}`;
const localPackTopThree = (result) =>
  result.localPack.filter((entry) => entry.rank <= 3);
const rank = (value) => (value === null ? 'none' : String(value));
const oneDecimal = (value) => value.toFixed(1);
const percent = (value) => `${(value * 100).toFixed(1)}%`;

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
