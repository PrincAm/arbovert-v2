import { getYearsSinceFounded } from './company';

export const serviceContent = {
  'rizikove-kaceni-stromu': {
    title: 'Rizikové kácení stromů',
    description: 'Profesionální rizikové kácení stromů v obtížně přístupných místech.',
    longDescription: 'Naší činností je odborné kácení stromů v místech kam se nedostane technika, je potřeba strom pokácet a při tom nepoškodit místo. Zabýváme se rizikovým kácením a postupným kácením bez možnosti dopadu částí dřeva na zem. Jsme tým certifikovaných arboristů. Díky pobočkám v Praze a Vimperku na Šumavě zajišťujeme rychlé a profesionální kácení stromů v Praze, na Šumavě a v celých jižních Čechách.',
    imageSrc: '/images/service/kaceni.jpg',
    benefits: [
      { title: 'Obtížně přístupná místa', description: 'Kde se nedostane technika nebo je omezený prostor.' },
      { title: 'Citlivé prostředí', description: 'Když je potřeba strom pokácet bez poškození okolí.' },
      { title: 'Kontrolované kácení', description: 'Postupné kácení bez možnosti dopadu částí dřeva na zem.' },
      { title: 'Bezpečnostní rizika', description: 'Stromy ohrožující majetek nebo zdraví osob.' },
    ],
    ctaText: 'Chci rizikové kácení stromů',
    question: 'Potřebujete profesionální pomoc s rizikovým kácením?',
    subtitle: 'Rizikové kácení stromů v Praze a na Šumavě',
    sections: [
      {
        heading: 'Kdy je potřeba rizikové kácení',
        paragraphs: [
          'Rizikové kácení je nutné tam, kde strom nelze bezpečně pokácet ze země. Typicky jde o stromy v blízkosti budov, elektrického vedení, komunikací nebo hřbitovů, stromy nakloněné či poškozené a stromy na špatně přístupných místech, kam se nedostane těžká technika.',
          'Zvláštní kategorií jsou havarijní stavy — stromy poškozené vichřicí, s rozlomenou korunou nebo pokročilou hnilobou, které bezprostředně ohrožují majetek či zdraví osob. Takové zásahy řešíme přednostně.',
        ],
      },
      {
        heading: 'Jak rizikové kácení probíhá',
        paragraphs: [
          'Před zásahem si strom a jeho okolí prohlédneme a navrhneme nejvhodnější postup. Samotné kácení provádíme stromolezeckou technikou — strom postupně rozebíráme od koruny a jednotlivé části spouštíme na laně na určené místo, takže nedojde k poškození okolí.',
          'U rozsáhlých havarijních zásahů nasazujeme i jeřábovou techniku, která umožňuje kontrolované snášení celých částí stromu. Po dokončení zajistíme kompletní úklid včetně štěpkování větví a likvidace nebo odvozu dřevní hmoty.',
        ],
      },
      {
        heading: 'Potřebujete povolení ke kácení?',
        paragraphs: [
          'Povolení ke kácení je podle zákona č. 114/1992 Sb. a vyhlášky č. 189/2013 Sb. nutné u stromů s obvodem kmene nad 80 cm měřeným ve výšce 130 cm nad zemí. Žádost se podává na obecní úřad, na jehož území strom roste, v Praze na úřad městské části. Výjimkou jsou ovocné dřeviny na pozemcích v zastavěném území evidovaných jako zahrada nebo jako zastavěná plocha a nádvoří. Bez povolení lze kácet také strom, jehož stav zřejmě a bezprostředně ohrožuje život nebo zdraví nebo hrozí škoda značného rozsahu. Takové kácení je ale nutné do 15 dnů oznámit úřadu. S posouzením i formalitami vám rádi poradíme.',
        ],
      },
      {
        heading: 'Co ovlivňuje cenu rizikového kácení',
        paragraphs: [
          'Cena závisí na výšce a průměru stromu, přístupnosti místa, blízkosti budov či inženýrských sítí a potřebné technice — práci ve výškách nebo nasazení jeřábu. U menších stromů v přístupném terénu se cena pohybuje řádově v tisících korun, u složitých zásahů ve stísněných podmínkách může být vyšší. Nejpřesnější je nezávazná cenová nabídka na základě osobní prohlídky, kterou provádíme zdarma.',
        ],
      },
    ],
    seoTitle: 'Rizikové kácení stromů Praha, Šumava | Arborista Praha - Arbovert',
    seoDescription: `Rizikové kácení stromů Praha a Šumava. Profesionální technika kácení stromů v obtížně přístupných místech. Arborista Praha s ${getYearsSinceFounded()}+ lety zkušeností. Certifikovaní arboristé Arbovert.`,
  },
  'odborne-osetrovani-stromu': {
    title: 'Odborné ošetřování stromů',
    description: 'Komplexní ošetřování stromů pro jejich zdraví a bezpečnost.',
    longDescription: 'Mezi odborné ošetření stromů nepatří jen odstranění suchých větví ze stromu ale i zdravotní řezy stromů, obvodové redukce a lokální redukce stromů. Stabilizace sekundárních korun a samozřejmě výchovné řezy na mladých stromech po výsadbách.',
    imageSrc: '/images/service/osetreni.jpg',
    benefits: [
      { title: 'Zdravotní řezy', description: 'Odstranění suchých, nemocných a poškozených větví.' },
      { title: 'Obvodové redukce', description: 'Zmenšení koruny pro lepší stabilitu stromu.' },
      { title: 'Lokální redukce', description: 'Cílené zmenšení problematických částí koruny.' },
      { title: 'Stabilizace korun', description: 'Zajištění bezpečnosti stromů s rizikovým větvením.' },
      { title: 'Výchovné řezy', description: 'Správný vývoj mladých stromů po výsadbách.' },
    ],
    ctaText: 'Chci ošetřování stromů',
    question: 'Máte stromy, které potřebují odborné ošetření?',
    subtitle: 'Odborné ošetřování stromů v Praze a na Šumavě',
    sections: [
      {
        heading: 'Jaké řezy provádíme',
        paragraphs: [
          'Základem péče o vzrostlé stromy je zdravotní řez — odstranění suchých, nemocných a poškozených větví, které ohrožují okolí a oslabují strom. U stromů s rozměrnou nebo nestabilní korunou provádíme obvodové redukce, které snižují zatížení okrajových částí větví a plochu vystavenou náporu větru, a lokální redukce cílené na problematické části koruny.',
          'U mladých stromů po výsadbě provádíme výchovné řezy, které určují budoucí tvar a stabilitu koruny. Stabilizujeme také sekundární koruny stromů po dřívějších radikálních zásazích.',
        ],
      },
      {
        heading: 'Jak poznáte, že strom potřebuje ošetření',
        paragraphs: [
          'Mezi varovné znaky patří suché větve v koruně, viditelné dutiny a hniloba kmene, nápadný náklon, odchlípená kůra, praskliny v kořenovém náběhu a plodnice dřevokazných hub. Pokud si některého z těchto příznaků všimnete, doporučujeme nechat strom posoudit certifikovaným arboristou — včasný zásah může předejít náhlému pádu a škodám na majetku.',
        ],
      },
      {
        heading: 'Péče o památné a historické stromy',
        paragraphs: [
          'Máme bohaté zkušenosti s ošetřováním památných stromů a stromů v historických areálech — pracovali jsme mimo jiné na zámcích Kozel, Nebílovy a Vlachovo Březí, u Týnského chrámu v centru Prahy nebo na Vyšehradě. Tyto zásahy vyžadují citlivý přístup, respekt k hodnotě stromu a šetrnou stromolezeckou techniku. Provádíme také mikroinjektáž — cílené dodání živin a ochranných látek přímo do cévního systému oslabeného stromu.',
        ],
      },
      {
        heading: 'Cena ošetření stromu',
        paragraphs: [
          'Cena se odvíjí od velikosti stromu, rozsahu zásahu a přístupnosti místa. Před každou zakázkou provádíme osobní prohlídku a zpracujeme nezávaznou cenovou nabídku zdarma.',
        ],
      },
    ],
    seoTitle: 'Ošetřování stromů Praha, Šumava | Arboristika jižní Čechy',
    seoDescription: 'Profesionální ošetřování stromů v Praze a na Šumavě. Zdravotní řezy, stabilizace korun, péče o památné stromy. Certifikovaní arboristé pro Prahu a jižní Čechy.',
  },
  'zajistovani-stromu': {
    title: 'Zajišťování stromů',
    description: 'Profesionální zajišťování stromů pomocí dynamických vazeb.',
    longDescription: 'Dynamické vazby instalujeme vždy na stromy s problémovým větvením, které může ohrozit majetek, nebo zdraví občanů v jeho blízkosti. Instalujeme lana s nosností 2, 4 nebo 8 tun. Zajišťujeme i asanaci pozemků, například před stavbou, výřezy náletových dřevin, těžbu stromů a likvidaci dřevní hmoty.',
    imageSrc: '/images/service/zajisteni.jpg',
    benefits: [
      { title: 'Dynamické vazby', description: 'Instalace lan s nosností 2, 4 nebo 8 tun.' },
      { title: 'Stabilizace stromů', description: 'Zajištění bezpečnosti problematických stromů.' },
      { title: 'Asanace pozemků', description: 'Příprava pozemků před stavbou.' },
      { title: 'Výřezy náletových dřevin', description: 'Odstranění nežádoucího porostu.' },
      { title: 'Kompletní zahradnické práce', description: 'Údržba a správa zeleně včetně biokoridorů.' },
    ],
    ctaText: 'Chci zajišťování stromů',
    question: 'Potřebujete zajištění problematických stromů?',
    subtitle: 'Stabilizace a vazby stromů v Praze a na Šumavě',
    sections: [
      {
        heading: 'Dynamické a statické vazby',
        paragraphs: [
          'Vazby instalujeme na stromy s problémovým větvením, které může ohrozit majetek nebo zdraví osob. Dynamická vazba ponechává větvím volnost pohybu a zachytí je až v okamžiku, kdy hrozí přetížení — strom si tak zachovává schopnost přirozeně pracovat a zpevňovat namáhaná místa. Instalujeme lana s nosností 2, 4 nebo 8 tun podle velikosti zajišťovaných částí koruny.',
          'Statická vazba korunu pevně fixuje a používá se tam, kde je větvení již výrazně narušené a volný pohyb větví není bezpečný.',
        ],
      },
      {
        heading: 'Kdy vazbu instalovat',
        paragraphs: [
          'Typickým důvodem je tlakové větvení s rizikem rozlomení, trhliny v místě větvení nebo rozměrná koruna vystavená větru. Vhodnost a typ vazby posuzujeme vždy individuálně při prohlídce stromu — často je nejlepším řešením kombinace redukce koruny a dynamického zajištění, jako například u vzrostlé lípy v areálu zámku Kozel, kde jsme starou statickou vazbu nahradili sedmi dynamickými.',
        ],
      },
      {
        heading: 'Asanace pozemků a výřezy',
        paragraphs: [
          'Vedle zajišťování stromů provádíme také asanaci pozemků před stavbou, výřezy náletových dřevin, těžbu stromů a likvidaci dřevní hmoty, včetně údržby zeleně a biokoridorů.',
        ],
      },
      {
        heading: 'Cena zajištění stromu',
        paragraphs: [
          'Cena závisí na typu a počtu vazeb, velikosti stromu a přístupnosti. Prohlídku a nezávaznou cenovou nabídku zpracujeme zdarma.',
        ],
      },
    ],
    seoTitle: 'Zajišťování stromů Praha, Šumava - Dynamické vazby | Arbovert',
    seoDescription: 'Instalace dynamických vazeb a stabilizace stromů v Praze a na Šumavě. Profesionální zajištění stromů s problémovým větvením. Působíme v celých jižních Čechách.',
  },
  'prorezavani-ovocnych-stromu': {
    title: 'Prořezávání ovocných stromů',
    description: 'Odborné ošetřování ovocných stromů pro zdravý růst a plodnost.',
    longDescription: 'Další činností je i odborné ošetřování ovocných stromů, pod které spadá jak povýsadbová péče se zakládacím a udržovacím řezem. Tak i údržba starých a neošetřovaných stromů v parcích, alejích a stromořadích.',
    imageSrc: '/images/service/ovocne.jpg',
    benefits: [
      { title: 'Povýsadbová péče', description: 'Správné založení mladých ovocných stromů.' },
      { title: 'Zakládací řez', description: 'Vytvoření správné struktury koruny.' },
      { title: 'Udržovací řez', description: 'Pravidelná údržba pro zdravý růst.' },
      { title: 'Údržba starých stromů', description: 'Oživení a zlepšení plodnosti starých stromů.' },
      { title: 'Péče o aleje a stromořadí', description: 'Údržba ovocných stromů v parcích.' },
    ],
    ctaText: 'Chci prořezávání ovocných stromů',
    question: 'Chcete zlepšit úrodu vašich ovocných stromů?',
    subtitle: 'Řez ovocných stromů v Praze a na Šumavě',
    sections: [
      {
        heading: 'Kdy je nejlepší čas na řez',
        paragraphs: [
          'Hlavní zimní řez se provádí v období vegetačního klidu, ideálně od února do března, kdy nehrozí silné mrazy a strom ještě nezačal rašit. Podporuje silný jarní růst a hodí se pro tvarovací a zmlazovací zásahy. Letní řez (červen–srpen) naopak mírní růst, zlepšuje prosvětlení koruny a podporuje nasazení plodů — vhodný je zejména u peckovin, tedy třešní, višní a švestek, které jsou na jaře náchylnější k houbovým infekcím.',
        ],
      },
      {
        heading: 'Druhy řezu ovocných stromů',
        paragraphs: [
          'U mladých stromů provádíme zakládací řez, který vytváří správnou strukturu koruny, a navazující výchovný řez v rámci povýsadbové péče. U plodících stromů udržovací řez zajišťuje zdravý růst, prosvětlenou korunu a stabilní úrodu. Staré a dlouho neošetřované stromy lze oživit postupným zmlazovacím řezem.',
          'Při každém řezu používáme čisté a ostré nářadí a dbáme na to, aby řezné rány byly co nejmenší.',
        ],
      },
      {
        heading: 'Péče o staré sady, aleje a stromořadí',
        paragraphs: [
          'Kromě zahrad se staráme také o staré a neošetřované ovocné stromy v parcích, alejích a stromořadích — pro obce i soukromé majitele. Postupná obnova zanedbaného sadu vrátí stromům vitalitu a prodlouží jejich životnost.',
        ],
      },
    ],
    seoTitle: 'Prořezávání ovocných stromů Praha, Šumava | Arbovert',
    seoDescription: 'Odborné prořezávání ovocných stromů v Praze a na Šumavě. Povýsadbová péče, zakládací a udržovací řez. Údržba starých ovocných sadů v jižních Čechách.',
  },
  'frezovani-parezu': {
    title: 'Frézování pařezů',
    description: 'Odstranění pařezů po kácení stromů pařezovou frézou pod úroveň terénu.',
    longDescription: 'Frézováním odstraníme pařez, který po pokácení stromu zůstal na zahradě nebo na pozemku. Pařezovou frézou jej rozdrtíme pod úroveň terénu, takže na místě můžete znovu vysadit strom, zatravnit nebo stavět. Frézování a odstranění pařezů zajišťujeme v Praze, na Šumavě a v celých jižních Čechách.',
    imageSrc: '/images/service/frezovani.jpg',
    benefits: [
      { title: 'Odstranění pod úroveň terénu', description: 'Pařez rozdrtíme pod povrch, nic z něj nevyčnívá.' },
      { title: 'Místo pro výsadbu i trávník', description: 'Na místě lze znovu sázet, zatravnit nebo stavět.' },
      { title: 'Snadné sekání trávy', description: 'Pařez už nepřekáží sekačce ani při údržbě zahrady.' },
      { title: 'Méně dřevokazných hub', description: 'Zmizí pařez, ze kterého se mohou šířit dřevokazné houby.' },
      { title: 'Úklid pozemku', description: 'Po práci zanecháme pozemek uklizený.' },
    ],
    ctaText: 'Chci frézování pařezů',
    question: 'Máte na zahradě pařez, který chcete odstranit?',
    subtitle: 'Frézování pařezů v Praze a v jižních Čechách',
    sections: [
      {
        heading: 'Proč pařez odstranit',
        paragraphs: [
          'Pařez, který zůstane po pokácení stromu, překáží při sekání trávy, zabírá místo a může být zdrojem šíření dřevokazných hub. Dokud na místě stojí, nelze tam vysadit nový strom, založit trávník ani stavět.',
        ],
      },
      {
        heading: 'Frézování, vykopání, nebo chemie?',
        paragraphs: [
          'Pařez lze vykopat, nechat rozložit chemickým přípravkem, nebo vyfrézovat. Vykopání je u většího pařezu fyzicky náročné a po vytržení kořenů zůstane na zahradě velká jáma. Chemický přípravek rozklad dřeva jen urychlí, pařez se přesto rozpadá měsíce až roky a celou dobu na místě překáží.',
          'Frézování je obvykle nejrychlejší způsob. Pařezová fréza dřevo postupně rozdrtí pod úroveň terénu a velká jáma po něm nezůstane.',
        ],
      },
      {
        heading: 'Jak frézování pařezů probíhá',
        paragraphs: [
          'Nejdřív si pařez a jeho okolí prohlédneme. Před frézováním zkontrolujeme, jestli v zemi u pařezu nejsou kameny nebo vedení inženýrských sítí. Pak pařez pařezovou frézou rozdrtíme pod úroveň terénu. Výsledkem je směs dřevních třísek a zeminy, kterou můžete nechat na místě, nebo ji podle domluvy odvezeme.',
          'Pokud frézování objednáte spolu s kácením stromu, větve na místě seštěpkujeme a po dokončení pozemek uklidíme.',
        ],
      },
      {
        heading: 'Co s místem po pařezu',
        paragraphs: [
          'Po vyfrézování můžete místo zasypat zeminou a zatravnit, vysadit nový strom nebo keř, případně na něm stavět. Před výsadbou nebo setím trávy je vhodné směs třísek a zeminy vybrat a nahradit kvalitní zeminou, protože rozkládající se dřevo odebírá půdě dusík.',
        ],
      },
      {
        heading: 'Cena frézování pařezů',
        paragraphs: [
          'Cena závisí na průměru a počtu pařezů, přístupnosti místa, rozsahu kořenů a na tom, jestli směs třísek a zeminy odvezeme, nebo ji necháte na místě. Pařez si prohlédneme a nezávaznou cenovou nabídku vám zpracujeme zdarma.',
        ],
      },
    ],
    seoTitle: 'Frézování a odstranění pařezů Praha, jižní Čechy | Arbovert',
    seoDescription: 'Frézování pařezů v Praze a jižních Čechách. Odstranění pařezů pod úroveň terénu, místo můžete znovu osázet nebo zatravnit. Prohlídka a nabídka zdarma.',
  },
  'likvidace-drevni-hmoty': {
    title: 'Likvidace dřevní hmoty',
    description: 'Kompletní likvidace dřevní hmoty a zpracování dřeva.',
    longDescription: 'Zařizujeme likvidaci dřeva a likvidaci dřevního odpadu, frézování pařezů po pokácení stromů, včetně štěpkování dřevní hmoty, štěpkování dřeva a větví. Profesionální zpracování a likvidace všech druhů dřevního odpadu.',
    imageSrc: '/images/service/frezovani.jpg',
    benefits: [
      { title: 'Frézování pařezů', description: 'Kompletní odstranění pařezů po pokácení stromů.' },
      { title: 'Štěpkování větví', description: 'Rozdrcení větví na mulčovací materiál.' },
      { title: 'Likvidace dřevní hmoty', description: 'Zpracování a odvoz dřevního odpadu.' },
      { title: 'Kompletní úklid', description: 'Zanechání čistého pozemku po práci.' },
      { title: 'Ekologické zpracování', description: 'Šetrné zpracování dřevní hmoty.' },
    ],
    ctaText: 'Chci likvidaci dřevní hmoty',
    question: 'Potřebujete kompletní úklid po kácení stromů?',
    subtitle: 'Štěpkování dřevní hmoty a likvidace dřeva v Praze',
    sections: [
      {
        heading: 'Štěpkování dřevní hmoty',
        paragraphs: [
          'Štěpkování je drcení větví a kmenů na drobnou štěpku pomocí výkonného štěpkovače. Štěpku lze využít jako mulč pod stromy a keře, k pokrytí zahradních cestiček nebo jako palivo do kotlů na biomasu. Štěpkujeme přímo na místě zásahu, takže odpadá nákladný odvoz objemných větví.',
        ],
      },
      {
        heading: 'Frézování pařezů',
        paragraphs: [
          'Po pokácení stromu zbývá pařez, který překáží při sekání trávy, zabírá místo a může být zdrojem šíření dřevokazných hub. Pařezovou frézou jej odstraníme pod úroveň terénu, takže na místě lze znovu vysadit, zatravnit nebo stavět.',
        ],
      },
      {
        heading: 'Co se stane s dřevním odpadem',
        paragraphs: [
          'Dřevní odpad po kácení nebo řezu nemusí končit na skládce. Silnější kmeny lze zpracovat na palivové dřevo, větve na štěpku. Pokud o dřevo ani štěpku nemáte zájem, veškerý materiál odvezeme a zajistíme jeho ekologickou likvidaci. Po každé zakázce zanecháme pozemek uklizený.',
        ],
      },
      {
        heading: 'Cena likvidace dřevní hmoty',
        paragraphs: [
          'Cena se odvíjí od množství a průměru materiálu a přístupnosti místa. Nezávaznou nabídku vám zpracujeme zdarma — nejlépe rovnou v rámci poptávky kácení či řezu.',
        ],
      },
    ],
    seoTitle: 'Štěpkování dřevní hmoty a likvidace dřevního odpadu Praha | Arbovert',
    seoDescription: 'Štěpkování dřevní hmoty a štěpkování dřeva Praha a Šumava. Likvidace dřevního odpadu a likvidace dřeva po kácení. Profesionální služby v jižních Čechách.',
  },
  'vysadba-stromu-a-povysadbova-pece': {
    title: 'Výsadba stromů a povýsadbová péče',
    description: 'Profesionální výsadba stromů a dlouhodobá povýsadbová péče.',
    longDescription: 'Zabýváme se výsadbou stromů, které realizujeme jak pro města a obce, tak i pro soukromé osoby na zahradách. K výsadbovým pracím neodmyslitelně patří i povýsadbová péče, kterou poskytujeme po několik let.',
    imageSrc: '/images/service/vysadba.jpg',
    benefits: [
      { title: 'Výsadba stromů', description: 'Profesionální výsadba pro města, obce i soukromé osoby.' },
      { title: 'Povýsadbová péče', description: 'Dlouhodobá péče po několik let po výsadbě.' },
      { title: 'Výběr stromů', description: 'Doporučení vhodných druhů pro dané prostředí.' },
      { title: 'Příprava stanoviště', description: 'Správná příprava půdy a místa pro výsadbu.' },
      { title: 'Zavlažování a hnojení', description: 'Zajištění správného růstu nově vysazených stromů.' },
    ],
    ctaText: 'Chci výsadbu stromů',
    question: 'Chcete vysadit nové stromy na vašem pozemku?',
    subtitle: 'Výsadba stromů v Praze, na Šumavě a v jižních Čechách',
    sections: [
      {
        heading: 'Jak výsadba probíhá',
        paragraphs: [
          'Začínáme výběrem vhodného druhu pro dané stanoviště — zohledňujeme půdu, prostor pro kořeny i korunu, blízkost staveb a sítí a účel výsadby. Následuje příprava stanoviště, výsadba s kotvením, úprava výsadbové mísy, mulčování a první zálivka. Správně provedená výsadba je základ, bez kterého se ani kvalitní sazenice neujme.',
        ],
      },
      {
        heading: 'Povýsadbová péče',
        paragraphs: [
          'Nejkritičtější jsou pro nový strom první roky po výsadbě. Poskytujeme proto povýsadbovou péči po dobu několika let — pravidelnou zálivku, hnojení, kontrolu kotvení a ochrany kmene a výchovný řez, který určuje budoucí tvar a stabilitu koruny.',
        ],
      },
      {
        heading: 'Pro města, obce i soukromé zahrady',
        paragraphs: [
          'Výsadby realizujeme pro města a obce — od jednotlivých stromů po aleje a stromořadí — i pro soukromé majitele zahrad. Poradíme s výběrem druhů, navrhneme řešení a zajistíme kompletní realizaci včetně následné péče.',
        ],
      },
    ],
    seoTitle: 'Výsadba stromů Praha, Šumava a jižní Čechy | Arbovert',
    seoDescription: 'Profesionální výsadba stromů v Praze a na Šumavě. Výsadba pro města, obce i soukromé zahrady. Povýsadbová péče po několik let. Arboristé pro jižní Čechy.',
  },
  'inventarizace-drevin': {
    title: 'Inventarizace dřevin',
    description: 'Komplexní analýza stromového porostu pro udržitelné hospodaření a ochranu přírody.',
    longDescription: 'Zanalyzujeme vaše stromy, abyste z nich měli maximum. Uděláme evidenci vašich stromů, a to komplexně. Můžete tak efektivně a udržitelně využívat zdroje dřeva. Při inventarizaci dřevin analyzujeme informace o stromovém porostu na různých místech, nejen v lesích, ale i v městských parcích a jiných zelených plochách. Což je zásadní pro udržitelné využívání dřevní hmoty a ochranu přírody.',
    imageSrc: '/images/strom.webp',
    benefits: [
      { title: 'Udržitelné hospodaření', description: 'Zajišťuje, že těžba probíhá v souladu s obnovou porostů.' },
      { title: 'Ochrana přírody', description: 'Chrání vzácné a ohrožené druhy dřevin.' },
      { title: 'Ekonomická efektivita', description: 'Optimalizuje těžbu a zpracování dřeva.' },
      { title: 'Plánování a prevence', description: 'Pomáhá předcházet škodám způsobeným požáry a škůdci.' },
    ],
    ctaText: 'Chci inventarizaci dřevin',
    question: 'Potřebujete inventarizaci vašich stromů?',
    subtitle: 'Inventarizace dřevin a pasportizace zeleně',
    sections: [
      {
        heading: 'Co inventarizace dřevin obsahuje',
        paragraphs: [
          'Při inventarizaci zaevidujeme každý strom v řešeném území a zaznamenáme jeho druh, obvod kmene, výšku, průměr koruny, zdravotní stav, vitalitu a provozní bezpečnost. Ke každému stromu navrhneme konkrétní pěstební opatření — od zdravotního řezu přes redukci či vazbu až po kácení — včetně naléhavosti zásahu.',
          'Inventarizaci provádíme v městských parcích, alejích, na sídlištích, hřbitovech, ve školních a firemních areálech i na soukromých pozemcích.',
        ],
      },
      {
        heading: 'Jaké výstupy dostanete',
        paragraphs: [
          'Výstupem je přehledná evidence stromů s popisem stavu a návrhem péče, seřazená podle naléhavosti zásahů. Podklady zpracujeme tak, aby se daly přímo použít pro plánování údržby, rozpočet i výběr zhotovitele — a aby obstály jako podklad pro rozhodování úřadů.',
        ],
      },
      {
        heading: 'Pro koho je inventarizace určena',
        paragraphs: [
          'Nejčastěji ji zpracováváme pro obce a správce veřejné zeleně, kterým dává právní i praktickou jistotu: přehled o provozní bezpečnosti stromů a plán péče s prioritami. Slouží ale i firmám, společenstvím vlastníků a soukromým majitelům větších pozemků.',
        ],
      },
      {
        heading: 'Cena inventarizace',
        paragraphs: [
          'Cena závisí na počtu stromů a rozsahu území. Zpracujeme vám nezávaznou nabídku zdarma na základě velikosti řešené plochy.',
        ],
      },
    ],
    seoTitle: 'Inventarizace dřevin a inventarizace stromů Praha | Arbovert',
    seoDescription: 'Inventarizace dřevin a inventarizace stromů Praha a Šumava. Pasportizace zeleně, analýza stromového porostu v lesích, parcích a městech. Profesionální arboristé pro jižní Čechy.',
  },
};
