const PERMIT_BASE =
  'Povolení ke kácení je podle zákona č. 114/1992 Sb. a vyhlášky č. 189/2013 Sb. potřeba u stromů s obvodem kmene nad 80 cm měřeným ve výšce 130 cm nad zemí. U menších stromů je potřeba, pokud rostou ve stromořadí, ve významném krajinném prvku nebo jako náhradní výsadba.';
const PERMIT_EXCEPTIONS =
  'Povolení není třeba u ovocných dřevin rostoucích na pozemcích v zastavěném území, které jsou v katastru nemovitostí evidované jako zahrada nebo jako zastavěná plocha a nádvoří. Bez povolení lze kácet také strom, jehož stav zřejmě a bezprostředně ohrožuje život nebo zdraví nebo hrozí škoda značného rozsahu. Takové kácení je ale nutné do 15 dnů oznámit úřadu. Kácí se zpravidla v období vegetačního klidu. S posouzením stromu i s podklady pro žádost vám poradíme.';

const QUOTE_FAQ = {
  question: 'Jak rychle dostanu cenovou nabídku?',
  answer:
    'Na poptávku odpovídáme do příštího pracovního dne. Strom si prohlédneme na místě a připravíme cenovou nabídku. Prohlídka i nabídka jsou zdarma a nezávazné.',
};
const WASTE_FAQ = {
  question: 'Odvezete po kácení dřevo a větve?',
  answer:
    'Ano. Větve na místě seštěpkujeme, silnější dřevo podle domluvy nařežeme na palivové dřevo nebo odvezeme. Pozemek po sobě uklidíme. Na přání vyfrézujeme i pařez.',
};

export const localServices = [
  {
    title: 'Rizikové kácení stromů',
    href: '/sluzby/rizikove-kaceni-stromu',
    description:
      'postupné kácení stromů ve stísněných podmínkách — u domů, nad střechami, ploty a elektrickým vedením.',
  },
  {
    title: 'Prořezávání a ošetřování stromů',
    href: '/sluzby/odborne-osetrovani-stromu',
    description:
      'zdravotní, bezpečnostní a redukční řezy, péče o vzrostlé i památné stromy.',
  },
  {
    title: 'Kácení a prořez stromů z plošiny',
    description:
      'tam, kde je ke stromu dobrý přístup, pracujeme rychle a bezpečně z vysokozdvižné plošiny.',
  },
  {
    title: 'Frézování pařezů',
    href: '/sluzby/frezovani-parezu',
    description: 'odstranění pařezů po kácení pařezovou frézou pod úroveň terénu.',
  },
  {
    title: 'Štěpkování a likvidace dřevní hmoty',
    href: '/sluzby/likvidace-drevni-hmoty',
    description: 'štěpkování větví, likvidace dřeva a úklid pozemku po kácení.',
  },
  {
    title: 'Prořezávání ovocných stromů',
    href: '/sluzby/prorezavani-ovocnych-stromu',
    description: 'řez jabloní, hrušní a dalších ovocných stromů na zahradách.',
  },
  {
    title: 'Výsadba stromů a povýsadbová péče',
    href: '/sluzby/vysadba-stromu-a-povysadbova-pece',
    description: 'výsadba vhodných druhů a následná péče o mladé stromy.',
  },
];

export const locations = {
  'kaceni-stromu-praha': {
    name: 'Praha',
    office: 'praha',
    h1: 'Kácení stromů Praha',
    breadcrumb: 'Kácení stromů Praha',
    linkText: 'kácení stromů v Praze',
    seoTitle: 'Kácení stromů Praha – rizikové kácení a prořez | Arbovert',
    seoDescription:
      'Rizikové kácení, prořez a ošetřování stromů v Praze a středních Čechách. Certifikovaní arboristé (ETW) s pobočkou v Praze 8. Prohlídka a cenová nabídka zdarma.',
    lead: 'Potřebujete v Praze pokácet strom u domu, ve vnitrobloku nebo na zahradě? Z pobočky v Karlíně vyjíždíme po celé Praze a středních Čechách.',
    heading: 'Certifikovaní arboristé s pobočkou v Praze 8',
    paragraphs: [
      'Arboristice se věnujeme od roku 2011. V Praze nejčastěji řešíme stromy, které nelze pokácet vcelku. Rostou těsně u fasád, nad střechami, ploty a zaparkovanými auty nebo ve dvorech, kam se nedostane technika. Takové stromy kácíme postupně stromolezeckou technikou. Korunu a kmen rozebíráme po částech a každý díl spouštíme na laně na předem určené místo.',
      'Naši arboristé jsou držiteli evropské certifikace ETW (European Tree Worker) a jsme členy Společnosti pro zahradní a krajinářskou tvorbu (SZKT). V Praze jsme pracovali například na Vyšehradě, na Vinohradech nebo u Týnského chrámu v Celetné ulici.',
    ],
    servicesHeading: 'Jaké služby v Praze nabízíme?',
    sections: [
      {
        heading: 'Rizikové kácení stromů ve stísněné zástavbě',
        paragraphs: [
          'Ve městě většinou není kam strom položit. Před zásahem si proto strom i okolí prohlédneme a určíme, kam budeme jednotlivé části spouštět a jak ochráníme fasádu, plot, chodník nebo sousední pozemek. Samotné kácení pak probíhá od koruny dolů, bez volného pádu dřeva na zem.',
          'Havarijní stavy řešíme přednostně. Patří sem stromy poškozené vichřicí, s rozlomenou korunou nebo pokročilou hnilobou, které ohrožují chodce, auta nebo budovy. U rozsáhlých zásahů nasazujeme jeřáb, jako při kácení topolů v havarijním stavu u Labe.',
        ],
      },
      {
        heading: 'Povolení ke kácení stromu v Praze',
        paragraphs: [
          `${PERMIT_BASE} V Praze se žádost podává na odbor životního prostředí úřadu městské části, na jejímž území strom roste.`,
          PERMIT_EXCEPTIONS,
        ],
      },
      {
        heading: 'Kolik stojí kácení stromu v Praze',
        paragraphs: [
          'Cenu určuje výška a průměr stromu, přístup ke stromu, blízkost budov a vedení a potřebná technika. Roli hraje i to, zda se k místu dostane štěpkovač a auto na odvoz dřeva. U menších stromů v přístupném terénu se cena pohybuje řádově v tisících korun, u složitých zásahů ve stísněných podmínkách bývá vyšší.',
          'Přesnou cenu vám řekneme po prohlídce na místě. Prohlídka i cenová nabídka jsou zdarma a k ničemu vás nezavazují.',
        ],
      },
      {
        heading: 'Kde v Praze a okolí působíme',
        paragraphs: [
          'Kácení a prořez stromů zajišťujeme ve všech pražských městských částech, od historického centra po okrajové čtvrti se zahradami. Ve středních Čechách jsme pracovali například v Kladně, Dolanech u Kladna, Lázních Toušeni nebo Mníšku pod Brdy.',
        ],
      },
    ],
    closing:
      'Chcete v Praze pokácet nebo prořezat strom? Ozvěte se nám. Strom prohlédneme, poradíme s povolením ke kácení a připravíme nezávaznou nabídku.',
    realizationsHeading: 'Ukázky naší práce v Praze',
    realizationSlugs: [
      'kaceni-topolu-jerabem-labe',
      'osetreni-jirovce-tynsky-chram-praha',
      'osetreni-jasanu-praha-vysehrad',
    ],
    faq: [
      {
        question: 'Kácíte stromy i ve vnitroblocích a na místech bez přístupu techniky?',
        answer:
          'Ano. Stromolezeckou technikou pokácíme strom i tam, kam se nedostane plošina ani jeřáb. Strom rozebíráme po částech a dřevo spouštíme na laně, takže nepoškodíme fasádu, plot ani okolní výsadbu.',
      },
      WASTE_FAQ,
      QUOTE_FAQ,
    ],
    areaServed: [
      { '@type': 'City', name: 'Praha' },
      { '@type': 'AdministrativeArea', name: 'Středočeský kraj' },
    ],
  },

  'kaceni-stromu-jizni-cechy': {
    name: 'Jižní Čechy',
    office: 'vimperk',
    h1: 'Kácení stromů jižní Čechy',
    breadcrumb: 'Kácení stromů jižní Čechy',
    linkText: 'kácení stromů v jižních Čechách',
    seoTitle: 'Kácení stromů jižní Čechy a Šumava – rizikové kácení | Arbovert',
    seoDescription:
      'Rizikové kácení, prořez a ošetřování stromů v jižních Čechách a na Šumavě. Certifikovaní arboristé (ETW) se sídlem ve Vimperku. Stromolezecky i z plošiny. Nabídka zdarma.',
    lead: 'Hledáte firmu na kácení stromů v jižních Čechách? Sídlíme ve Vimperku a kácíme, prořezáváme a ošetřujeme stromy na Prachaticku, Strakonicku, Českokrumlovsku i na Šumavě.',
    heading: 'Arboristé z Vimperka pro celé jižní Čechy',
    paragraphs: [
      'Arboristice se věnujeme od roku 2011. V jižních Čechách kácíme stromy u rodinných domů a chalup, na zahradách, v obcích, u cest a v zámeckých parcích. Pracujeme stromolezeckou technikou i z vysokozdvižné plošiny. Vždy podle toho, co je pro konkrétní strom a jeho okolí bezpečnější a šetrnější.',
      'Naši arboristé jsou držiteli evropské certifikace ETW (European Tree Worker) a jsme členy Společnosti pro zahradní a krajinářskou tvorbu (SZKT). Pracujeme pro soukromé majitele, obce i správce památek.',
    ],
    servicesHeading: 'Jaké služby v jižních Čechách nabízíme?',
    sections: [
      {
        heading: 'Rizikové kácení u domů, chalup a elektrického vedení',
        paragraphs: [
          'Strom, který přerostl střechu chalupy nebo se naklání nad dráty, nejde jednoduše podříznout. Takové stromy kácíme postupně od koruny a jednotlivé části spouštíme na laně. Ve Lhenicích jsme tímto způsobem pokáceli vzrostlou břízu a douglasku v těsné blízkosti elektrického vedení.',
          'Stromy poškozené vichřicí, s rozlomenou korunou nebo pokročilou hnilobou řešíme přednostně. Po kácení větve seštěpkujeme, dřevo nařežeme nebo odvezeme a pozemek uklidíme.',
        ],
      },
      {
        heading: 'Kácení a prořez stromů z plošiny',
        paragraphs: [
          'Pokud je ke stromu dobrý přístup pro techniku, je kácení nebo prořez z plošiny často nejrychlejší a nejbezpečnější postup. Hodí se zejména pro suché a nestabilní stromy, na které nelze bezpečně vylézt, a pro rozsáhlejší redukce korun podél cest a u budov.',
          'Na zahradách, ve svazích a ve stísněné zástavbě, kam se plošina nedostane, pracujeme stromolezecky. Vhodný postup navrhneme po prohlídce stromu na místě.',
        ],
      },
      {
        heading: 'Památné stromy a zámecké parky',
        paragraphs: [
          'Kromě kácení pečujeme o staré a památné stromy, u kterých je cílem strom zachovat. V jižních Čechách jsme ošetřili alej dubů u zámku Kratochvíle, lipovou alej v zámeckém parku ve Vlachově Březí nebo památný liliovník tulipánokvětý v Prachaticích.',
        ],
      },
      {
        heading: 'Povolení ke kácení stromu',
        paragraphs: [
          `${PERMIT_BASE} Žádost se podává na obecní nebo městský úřad, na jehož území strom roste. Na území Národního parku Šumava rozhoduje Správa Národního parku Šumava.`,
          PERMIT_EXCEPTIONS,
        ],
      },
      {
        heading: 'Kde v jižních Čechách působíme',
        paragraphs: [
          'Nejčastěji pracujeme na Prachaticku a Šumavě: Vimperk, Prachatice, Volary, Vlachovo Březí, Lhenice, Netolice, Vacov, Stachy, Zdíkov, Čkyně, Lčovice a Horní Vltavice. Jezdíme také na Strakonicko, do Volyně a okolí, a na Českokrumlovsko, například do Černé v Pošumaví. Po domluvě vyjíždíme i do dalších částí Jihočeského kraje.',
        ],
      },
    ],
    closing:
      'Chcete pokácet nebo prořezat strom v jižních Čechách? Ozvěte se nám. Strom prohlédneme, poradíme s povolením ke kácení a připravíme nezávaznou nabídku.',
    realizationsHeading: 'Ukázky naší práce v jižních Čechách',
    realizationSlugs: [
      'kaceni-brizy-a-douglesky-lhenice',
      'osetreni-aleje-dubu-zamek-kratochvile',
      'osetreni-pamatneho-liliovniku-prachatice',
    ],
    faq: [
      {
        question: 'Jezdíte i do menších obcí a na chalupy?',
        answer:
          'Ano. Sídlíme ve Vimperku a pracujeme po celém Prachaticku, na Šumavě a v dalších částech jižních Čech. U hůře dostupných stromů pracujeme stromolezecky, bez těžké techniky.',
      },
      {
        question: 'Kácíte stromy i z plošiny?',
        answer:
          'Ano. Kde je ke stromu přístup pro techniku, pracujeme z vysokozdvižné plošiny. Je to rychlé a bezpečné hlavně u suchých a nestabilních stromů, na které nelze vylézt.',
      },
      WASTE_FAQ,
      QUOTE_FAQ,
    ],
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Jihočeský kraj' },
      { '@type': 'AdministrativeArea', name: 'Šumava' },
      { '@type': 'City', name: 'Prachatice' },
      { '@type': 'City', name: 'Vimperk' },
    ],
  },

  'kaceni-stromu-prachatice': {
    name: 'Prachatice',
    office: 'vimperk',
    h1: 'Kácení stromů Prachatice',
    breadcrumb: 'Kácení stromů Prachatice',
    linkText: 'kácení stromů v Prachaticích',
    seoTitle: 'Kácení stromů Prachatice – rizikové kácení, prořez | Arbovert',
    seoDescription:
      'Rizikové kácení, prořez a ošetřování stromů v Prachaticích a na Prachaticku. Certifikovaní arboristé (ETW) z Vimperka. Prohlídka a cenová nabídka zdarma.',
    lead: 'Potřebujete v Prachaticích pokácet, prořezat nebo ošetřit strom? Sídlíme ve Vimperku a na Prachaticku pracujeme nejčastěji. Kácíme stromy u domů a chalup a pečujeme o obecní zeleň i zámecké parky.',
    heading: 'Certifikovaní arboristé pro Prachatice a Prachaticko',
    paragraphs: [
      'Arboristice se věnujeme od roku 2011. Přímo v Prachaticích jsme ošetřili vzrostlou lípu a památný liliovník tulipánokvětý. V okolí jsme pracovali ve Lhenicích, Vacově, Lčovicích, ve Vlachově Březí a u zámku Kratochvíle nedaleko Netolic.',
      'Naši arboristé jsou držiteli evropské certifikace ETW (European Tree Worker) a jsme členy Společnosti pro zahradní a krajinářskou tvorbu (SZKT). Pracujeme stromolezeckou technikou i z vysokozdvižné plošiny. Postup volíme podle stromu a místa, kde roste.',
    ],
    servicesHeading: 'Jaké služby v Prachaticích nabízíme?',
    sections: [
      {
        heading: 'Rizikové kácení stromů u domů a elektrického vedení',
        paragraphs: [
          'Strom, který roste těsně u domu, u silnice nebo pod dráty, nejde pokácet ze země vcelku. Kácíme ho postupně stromolezeckou technikou. Korunu i kmen odřezáváme po částech a každý díl spouštíme na laně.',
          'Takto jsme v březnu 2026 pokáceli ve Lhenicích vzrostlou břízu a douglasku. Bříza rostla hned u elektrického vedení, proto jsme větve spouštěli velmi přesně. U douglasky jsme kmen odřezávali postupně po částech. Oba stromy stály blízko obytných domů a silnice a okolí zůstalo bez poškození.',
          'Stromy poškozené vichřicí, s rozlomenou korunou nebo pokročilou hnilobou řešíme přednostně.',
        ],
      },
      {
        heading: 'Prořez a ošetření stromů v Prachaticích',
        paragraphs: [
          'Kácení není vždy jediné řešení. V září 2025 jsme v Prachaticích ošetřili vzrostlou lípu. Zdravotním řezem jsme odstranili suché a poškozené větve a upravili tvar koruny. Pracovali jsme lanovou technikou.',
          'V květnu 2025 jsme ošetřili památný liliovník tulipánokvětý v Prachaticích. Je to vzácná dřevina původem ze Severní Ameriky a tento strom je chráněný jako památný. Suché a poškozené větve jsme odstranili šetrným zdravotním řezem, aby si strom zachoval přirozený tvar.',
        ],
      },
      {
        heading: 'Lípy a duby v obcích a zámeckých parcích',
        paragraphs: [
          'Pracujeme pro soukromé majitele, obce i správce památek. Ve Vacově jsme ošetřili lípu, která je dominantou místního veřejného prostoru. V Lčovicích jsme ošetřili lípy a jírovec v obecní zeleni. Odstranili jsme suché větve, prosvětlili koruny a zajistili stabilitu stromů.',
          'V zámeckém parku ve Vlachově Březí jsme provedli zdravotní řez celé lipové aleje tak, aby si zachovala historický charakter. U zámku Kratochvíle nedaleko Netolic jsme na podzim 2026 stromolezecky ošetřili alej vzrostlých dubů. Odstranili jsme suché a poškozené větve, které by mohly ohrozit návštěvníky areálu.',
        ],
      },
      {
        heading: 'Povolení ke kácení stromu v Prachaticích',
        paragraphs: [
          `${PERMIT_BASE} Žádost se podává na obecní nebo městský úřad, na jehož území strom roste.`,
          PERMIT_EXCEPTIONS,
        ],
      },
      {
        heading: 'Kde na Prachaticku působíme',
        paragraphs: [
          'Kácení a prořez stromů zajišťujeme v Prachaticích a v okolních městech a obcích: Vimperk, Volary, Vlachovo Březí, Lhenice, Netolice, Vacov, Stachy, Zdíkov, Čkyně, Lčovice a Horní Vltavice. Po domluvě vyjíždíme i do dalších částí Jihočeského kraje.',
        ],
      },
    ],
    closing:
      'Chcete v Prachaticích pokácet nebo prořezat strom? Ozvěte se nám. Strom prohlédneme, poradíme s povolením ke kácení a připravíme nezávaznou nabídku.',
    realizationsHeading: 'Ukázky naší práce na Prachaticku',
    realizationSlugs: [
      'kaceni-brizy-a-douglesky-lhenice',
      'osetreni-pamatneho-liliovniku-prachatice',
      'osetreni-lipy-prachatice',
    ],
    faq: [
      {
        question: 'Pokácíte strom u domu nebo u elektrického vedení?',
        answer:
          'Ano. Takový strom kácíme postupně stromolezeckou technikou a jednotlivé části spouštíme na laně. Ve Lhenicích jsme takto pokáceli břízu u elektrického vedení a douglasku blízko obytných domů.',
      },
      WASTE_FAQ,
      QUOTE_FAQ,
    ],
    areaServed: [
      { '@type': 'City', name: 'Prachatice' },
      { '@type': 'AdministrativeArea', name: 'Okres Prachatice' },
      { '@type': 'AdministrativeArea', name: 'Jihočeský kraj' },
    ],
  },

  'kaceni-stromu-vimperk': {
    name: 'Vimperk',
    office: 'vimperk',
    h1: 'Kácení a prořez stromů Vimperk',
    breadcrumb: 'Kácení stromů Vimperk',
    linkText: 'kácení stromů ve Vimperku',
    seoTitle: 'Kácení a prořez stromů Vimperk – i z plošiny | Arbovert',
    seoDescription:
      'Rizikové kácení, prořez a ošetřování stromů ve Vimperku a okolí. Certifikovaní arboristé se sídlem přímo ve Vimperku. Pracujeme stromolezecky i z plošiny.',
    lead: 'Potřebujete pokácet nebo prořezat strom ve Vimperku a okolí? Sídlíme přímo ve Vimperku, takže u vás můžeme být rychle a bez dlouhého dojíždění.',
    heading: 'Certifikovaní arboristé se sídlem ve Vimperku',
    paragraphs: [
      'Arboristice se věnujeme od roku 2011. Provádíme rizikové kácení stromů, zdravotní a bezpečnostní prořezy, ošetřování vzrostlých i památných stromů a likvidaci dřevní hmoty se štěpkováním. Pracujeme stromolezeckou technikou i z vysokozdvižné plošiny — podle toho, co je pro konkrétní strom a jeho okolí bezpečnější a šetrnější.',
      'Naši arboristé jsou držiteli evropské certifikace ETW (European Tree Worker) a jsme členy Společnosti pro zahradní a krajinářskou tvorbu (SZKT). Kromě Vimperska působíme na celé Šumavě a v jižních Čechách.',
    ],
    servicesHeading: 'Jaké služby ve Vimperku a okolí nabízíme?',
    sections: [
      {
        heading: 'Kácení stromů z plošiny Vimperk',
        paragraphs: [
          'Pokud je ke stromu dobrý přístup pro techniku, je kácení nebo prořez stromů z plošiny často nejrychlejší a nejbezpečnější postup. Hodí se zejména pro suché a nestabilní stromy, na které nelze bezpečně vylézt, a pro rozsáhlejší redukce korun podél cest a u budov.',
          'Tam, kde se plošina ke stromu nedostane — na zahradách, ve svazích nebo ve stísněné zástavbě — kácíme a prořezáváme stromolezecky, po částech a se spouštěním dřeva na laně. Vhodný postup vždy navrhneme po prohlídce stromu na místě.',
        ],
      },
      {
        heading: 'Kde působíme',
        paragraphs: [
          'Kácení a prořez stromů zajišťujeme ve Vimperku a širokém okolí — Stachy, Zdíkov, Vacov, Čkyně, Lčovice, Volyně, Vlachovo Březí, Prachatice, Volary nebo Horní Vltavice. Po domluvě vyjíždíme i dále po Šumavě a jižních Čechách.',
        ],
      },
    ],
    closing:
      'Chcete pokácet nebo prořezat strom? Ozvěte se nám — strom prohlédneme, poradíme s povolením kácení a připravíme nezávaznou nabídku.',
    realizationsHeading: 'Ukázky naší práce na Šumavě',
    realizationSlugs: [
      'kaceni-brizy-a-douglesky-lhenice',
      'osetreni-lip-a-jirovce-lcovice',
      'osetreni-lipy-vacov',
    ],
    faq: [],
    areaServed: [
      { '@type': 'City', name: 'Vimperk' },
      { '@type': 'City', name: 'Prachatice' },
      { '@type': 'City', name: 'Volyně' },
      { '@type': 'AdministrativeArea', name: 'Šumava' },
    ],
  },
};
