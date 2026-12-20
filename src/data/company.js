export const FOUNDED_YEAR = 2011;

export const getYearsSinceFounded = () => new Date().getFullYear() - FOUNDED_YEAR;

export const SITE_URL = 'https://arbovert.cz';

export const company = {
  name: 'Arbovert s.r.o.',
  shortName: 'Arbovert',
  contactPerson: 'Lukáš Kačer',
  phone: {
    display: '739 969 933',
    international: '+420 739 969 933',
    href: 'tel:+420739969933',
  },
  email: 'info@arbovert.cz',
  ico: '02059690',
  dic: 'CZ02059690',
  facebook: 'https://www.facebook.com/arbovertcz/',
  heightWorksUrl: 'https://vyskoveprace-arbovert.cz/',
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:30' },
};

const { opens, closes } = company.openingHours;
export const openingHoursText = `Po až pá ${opens.replace(/^0/, '')} až ${closes}`;

export const offices = {
  vimperk: {
    label: 'Sídlo firmy',
    street: 'Pasovská 84/37',
    postalCode: '385 01',
    city: 'Vimperk',
    region: 'Jihočeský kraj',
    geo: { latitude: 49.0503, longitude: 13.7705 },
    areaServed: ['Vimperk', 'Prachatice', 'Šumava', 'Jihočeský kraj'],
  },
  praha: {
    label: 'Pobočka Praha',
    street: 'Jirsíkova 484/6',
    postalCode: '186 00',
    city: 'Praha 8',
    region: 'Hlavní město Praha',
    geo: { latitude: 50.0896, longitude: 14.4449 },
    areaServed: ['Praha', 'Středočeský kraj'],
  },
};
