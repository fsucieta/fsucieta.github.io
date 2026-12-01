export type Lang6 = 'it' | 'es' | 'pt' | 'ru' | 'zh' | 'ja';

export interface LocalizedSourceTitle {
  tool: string;
  sourceNames: [string, string, string, string, string, string];
}

interface FullLocale05 {
  badgeTitle: string;
  badgeSub: string;
  badgeRightTop: string;
  badgeRightSub: string;
  roadmapTitle: string;
  roadmapSub: string;
  chapters: [string, string, string, string, string, string, string, string, string];
  shelfTag: string;
  m1Label: string;
  m1Val: string;
  m1Sub: string;
  m2Label: string;
  m2Val: string;
  m2Sub: string;
  m3Label: string;
  m3Val: string;
  m3Sub: string;
  m4Label: string;
  m4Val: string;
  m4Sub: string;
  plainTitle: string;
  plainBody: string;
  forensicHeader: string;
  forensicBadge: string;
  f1Top: string;
  f1Mid: string;
  f1Sub: string;
  f2Top: string;
  f2Mid: string;
  f2Sub: string;
  f3Top: string;
  f3Mid: string;
  f3Sub: string;
  ch1Title: string;
  ch1Paras: string[];
  ch2Title: string;
  ch2Intro: string;
  balHeader: string;
  balBadge: string;
  b1Title: string;
  b1Val: string;
  b1Rows: [string, string][];
  b2Title: string;
  b2Val: string;
  b2Rows: [string, string][];
  auditNote: string;
  ch2Mid: string;
  tblCols: [string, string, string, string, string, string];
  tblNoteRes: string;
  tblSirenWord: string;
  tblUnitWord: string;
  ch2Post: string;
  ch2Attr: string;
  ch3Title: string;
  ch3Intro: string;
  barHeader: string;
  barBadge: string;
  offIslandWord: string;
  ch3Post: string[];
  ch4Title: string;
  ch4Intro: string;
  slappNote: string;
  hubHeader: string;
  hubSub: string;
  hubCards: { tag: string; code: string; title: string; sub: string; k1: string; v1: string; k2: string; v2: string }[];
  ignBar: string;
  ignRight: string;
  ch4ListTitle: string;
  ch4Bullets: string[];
  ch5Title: string;
  ch5Intro: string;
  bridgeCards: { tag: string; title: string; body: string; cta: string; href: string }[];
  ch6Title: string;
  ch6Intro: string;
  ch6Items: string[];
  flowHeader: string;
  flowBadge: string;
  flowSteps: { step: string; title: string; desc: string; foot: string }[];
  ch7Title: string;
  ch7Intro: string;
  ch7Bullets: string[];
  ch7PreSvg: string;
  svgAria: string;
  svgLeftTop1: string;
  svgLeftBot1: string;
  svgMidTop1: string;
  svgMidBot1: string;
  svgRightTop: string;
  svgLeftTop2: string;
  svgLeftBot2: string;
  svgMidTop2: string;
  svgMidBot2: string;
  svgRightBotNote: string;
  taxCols: [string, string, string, string];
  taxRows: [string, string, string, string][];
  taxFootnote: string;
  econTitle: string;
  econIntro: string;
  econItems: string[];
  econPost: string;
  ch8Title: string;
  ch8Intro: string;
  gapHeader: string;
  gapCards: { label: string; val: string; sub: string }[];
  ch8Post: string[];
  clicheQuote: string;
  ch9Title: string;
  ch9Intro: string;
  shieldTitle: string;
  shields: { title: string; body: string }[];
  trackATitle: string;
  trackAItems: string[];
  trackBTitle: string;
  trackBItems: string[];
  radarLead: string;
  triptyqueTag: string;
  triptyqueTitle: string;
  triptyqueSub: string;
  tripCards: { badge: string; title: string; desc: string; cta: string; slugFile: string }[];
  motto: string;
  authorSig: string;
}

export const localizedMeta05: Record<Lang6, LocalizedSourceTitle> = {
  it: {
    tool: "Archivi Fondiari Integrali DGFiP 2026 (PM_26_B & PM_26_NB, 360 comuni) / INPI RNE-RBE / INSEE Corsica n. 65 / CNRS UMR 6240 LISA / Catasto IGN / DVF",
    sourceNames: [
      "Fascicolo Istruttorio Forense FININT & Fondiario L'OCHJU (Standard OCCRP / ISO 27037)",
      "Documento 01 — INSEE Analyses Corse n. 65: Multiproprietà (50%) e Detenzione Fuori Isola (40%)",
      "Documento 02 — Matrice DVF 360 Comuni & Modello Perdita Fiscale (29,08 M€/anno)",
      "Documento 03 — Estrazione RNE / INPI in diretta: Campione SCI Costiere Fuori dall'Isola",
      "Documento 04 — Studio UMR CNRS 6240 LISA: Massive Price Gap & Esclusione dei Residenti",
      "Documento 05 — Corpus Giuridico Opponibile: Art. 529 C. civ., Decreto 55-22, CGI Artt. 726, 730 bis & 261 D"
    ]
  },
  es: {
    tool: "Archivos Catastrales Integrales DGFiP 2026 (PM_26_B y PM_26_NB, 360 municipios) / INPI RNE-RBE / INSEE Córcega n.º 65 / CNRS UMR 6240 LISA / IGN / DVF",
    sourceNames: [
      "Dossier de Instrucción Forense FININT y Catastral L'OCHJU (Estándares OCCRP / ISO 27037)",
      "Pieza 01 — INSEE Analyses Corse n.º 65: Multipropiedad (50%) y Titularidad Foránea (40%)",
      "Pieza 02 — Matriz DVF 360 Municipios y Modelización del Perjuicio Fiscal (29,08 M€/año)",
      "Pieza 03 — Extracción RNE / INPI en directo: Muestra de SCI Costeras Domiciliadas Fuera de la Isla",
      "Pieza 04 — Estudio UMR CNRS 6240 LISA: Massive Price Gap y Evicción de Residentes",
      "Pieza 05 — Corpus Legal Oponible: Art. 529 C. civ., Decreto 55-22, CGI Arts. 726, 730 bis y 261 D"
    ]
  },
  pt: {
    tool: "Registos Prediais Integrais DGFiP 2026 (PM_26_B & PM_26_NB, 360 municípios) / INPI RNE-RBE / INSEE Córsega n.º 65 / CNRS UMR 6240 LISA / IGN / DVF",
    sourceNames: [
      "Dossiê de Instrução Forense FININT & Fundiário L'OCHJU (Padrões OCCRP / ISO 27037)",
      "Peça 01 — INSEE Analyses Corse n.º 65: Multipropriedade (50%) e Detenção Fora da Ilha (40%)",
      "Peça 02 — Matriz DVF 360 Municípios & Modelização do Prejuízo Fiscal (29,08 M€/ano)",
      "Peça 03 — Extração RNE / INPI em direto: Amostra de SCI Costeiras Fora da Ilha",
      "Peça 04 — Estudo UMR CNRS 6240 LISA: Massive Price Gap & Evicção dos Residentes",
      "Peça 05 — Corpus Legal Oponível: Art. 529.º C. civ., Decreto 55-22, CGI Arts. 726, 730 bis & 261 D"
    ]
  },
  ru: {
    tool: "Полные базы ФНС Франции DGFiP 2026 (PM_26_B и PM_26_NB, 360 коммун) / INPI RNE-RBE / INSEE Корсика № 65 / CNRS LISA / IGN Кадастр / DVF",
    sourceNames: [
      "Официальное форензик-досье L'OCHJU по земле и финансам (стандарты OCCRP / ISO 27037)",
      "Документ 01 — INSEE Analyses Corse № 65: множественное владение (50%) и собственники вне острова (40%)",
      "Документ 02 — Матрица DVF по 360 коммунам и модель налоговых потерь (29,08 млн €/год)",
      "Документ 03 — Прямая выгрузка RNE / INPI: прибрежные SCI с регистрацией вне Корсики",
      "Документ 04 — Исследование CNRS LISA: ценовой разрыв и математическое вытеснение жителей",
      "Документ 05 — Юридический корпус: ст. 529 ГК, Декрет 55-22, ст. 726, 730 bis и 261 D Налогового кодекса"
    ]
  },
  zh: {
    tool: "DGFiP 2026 全量税局地产库（PM_26_B & PM_26_NB，360市镇）/ INPI 企业库 / INSEE 第65号 / CNRS LISA / IGN 地籍 / DVF",
    sourceNames: [
      "L'OCHJU 金融与土地司法取证卷宗（OCCRP / ISO 27037 标准）",
      "证据 01 — 法国统计局 INSEE 第65号：多套房持有率 (50%) 与岛外产权人 (40%)",
      "证据 02 — 360 市镇 DVF 房价矩阵与财政损失模型（年损 2,908 万欧元）",
      "证据 03 — 国家企业登记库 RNE / INPI 实时抽取：沿海岛外注册 SCI 样本",
      "证据 04 — CNRS LISA 实验室研究：价格鸿沟与本地居民数学化排挤",
      "证据 05 — 可援引法律汇编：法国民法典第529条、第55-22号法令、税法典第726/730 bis/261 D条"
    ]
  },
  ja: {
    tool: "DGFiP 2026 全不動産税務台帳（PM_26_B・PM_26_NB、全360自治体）/ INPI RNE-RBE / INSEE 第65号 / CNRS LISA / IGN 地籍 / DVF",
    sourceNames: [
      "L'OCHJU 金融・土地フォレンジック調査調書（OCCRP / ISO 27037 準拠）",
      "証拠 01 — INSEE コルシカ分析第65号：複数不動産所有率 (50%) と島外所有者比率 (40%)",
      "証拠 02 — 360自治体 DVF 取引マトリクス・税収逸失推計モデル（年2,908万ユーロ）",
      "証拠 03 — 国立企業登記簿 RNE / INPI 直接抽出：島外登記の沿岸部 SCI サンプル",
      "証拠 04 — CNRS UMR 6240 LISA 研究：価格乖離と地元住民の数学的排除",
      "証拠 05 — 対抗法規集：民法第529条、政令第55-22号、一般税法典第726・730 bis・261 D条"
    ]
  }
};

const fullData: Record<Lang6, FullLocale05> = {
  it: {
    badgeTitle: "INCHIESTA AMPLIATA & SCELLATA — NOVEMBRE 2026",
    badgeSub: "Estrazione integrale dei 4 archivi DGFiP 2026 (Edifici PM_26_B & Terreni PM_26_NB 2A/2B, codice 6540) incrociata con l'audit RNE su 1.860 SIREN e matrice DVF di 360 comuni.",
    badgeRightTop: "● 360 COMUNI AUDITATI",
    badgeRightSub: "NORMA ISO/IEC 27037",
    roadmapTitle: "🧭 FILO CONDUTTORE DELL'ISTRUTTORIA · 9 CAPITOLI SCELLATI",
    roadmapSub: "Audit Integrale 2A + 2B",
    chapters: [
      "1. Febbraio, 19:30: Persiane Chiuse",
      "2. Radiografia 360 Comuni",
      "3. Audit 1.860 SIREN (75%)",
      "4. Poli Parigi & 22 Estere",
      "5. Trappola 2038 & 630 M€ Crediti",
      "6. Catasto Cieco (Art. 529)",
      "7. Zero Euro: 125 € vs 285 k€",
      "8. Esclusione CNRS & Mito Rotto",
      "9. Contrattacco & 5 Leggi (74 M€)"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : I NUMERI ESATTI DELLA SPOLIAZIONE TERRITORIALE",
    m1Label: "Immobili in SCI (Fisco 2026)",
    m1Val: "37.799 unità",
    m1Sub: "12.912 SIREN in 324 / 360 comuni (90%)",
    m2Label: "Terreni Nudi (Cod. 6540)",
    m2Val: "9.473,8 ha",
    m2Sub: "21.498 particelle (346,1 ha edificabili)",
    m3Label: "Roccaforti Costiere Fuori Isola",
    m3Val: "50% – 75%",
    m3Sub: "Zonza 75%, Lumio 69,5%, Pietrosella 66,7%",
    m4Label: "Perdita Fiscale Modellizzata",
    m4Val: "29,08 M€/anno",
    m4Sub: "290,79 M€ in 10 anni (125 € vs 285.000 €)",
    plainTitle: "In chiaro per la tua famiglia:",
    plainBody: "Ciò che colpisce il tuo paese non è un banale espediente fiscale. Quando una casa entra nel bilancio di una società immobiliare (SCI) registrata a Parigi, Lione o Lussemburgo, esce silenziosamente dal mercato abitativo corso. Ogni rivendita successiva avviene fuori dall'isola sotto forma di quote societarie: <strong>nessun atto appare al catasto, il sindaco non può esercitare la prelazione, la Corsica incassa 0 € di imposte</strong>, mentre i prezzi toccano <strong>9.200 €/m² a Bonifacio</strong> contro un reddito mediano locale di <strong>20.500 € all'anno</strong>.",
    forensicHeader: "⚖️ SCAFFALE FORENSE : PROVE SCELLATE & BASI GIURIDICHE OPPONIBILI",
    forensicBadge: "NORMA ISO/IEC 27037 SCELLATA",
    f1Top: "Fisco 2026 & Registro Imprese",
    f1Mid: "PM_26_B + NB × 1.860 SIREN RNE",
    f1Sub: "37.799 edifici + 21.498 terreni (6540) + 22 società estere.",
    f2Top: "Codice Civile & Decreto 55-22",
    f2Mid: "Art. 529 C. civ. & Artt. 28-30",
    f2Sub: "Quote sociali mobili: zero pubblicità fondiaria, prelazione elusa.",
    f3Top: "INSEE n. 65, CNRS LISA & CGUE",
    f3Mid: "74% Parco Multiproprietario",
    f3Sub: "40% proprietari fuori Corsica; scudo legale Cali Apartments (2020).",
    ch1Title: "1. Febbraio, ore 19:30: Le Persiane Chiuse di un Villaggio Senza Abitanti",
    ch1Paras: [
      "Febbraio in Corsica. Ore 19:30. A Lumio, davanti al golfo di Calvi, o sulle alture di Sainte-Lucie-de-Porto-Vecchio, il vento di maestrale spazza viuzze perfettamente lastricate dove brilla appena una finestra su dieci.",
      "Le piscine a sfioro restano coperte dai teloni invernali. Le cassette postali all'ingresso delle lottizzazioni costiere rimangono vuote da ottobre a maggio — oppure recano il nome di una società immobiliare (SCI) con sede legale a settecento chilometri, nell'8° o 16° arrondissement di Parigi. Pochi chilometri più all'interno, un'infermiera ospedaliera, un muratore qualificato e un giovane vigile del fuoco cercano da diciotto mesi un appartamento in affitto annuale.",
      "Nelle vetrine delle agenzie immobiliari della costa i cartelli mostrano <strong>6.900 €</strong>, <strong>7.800 €</strong>, <strong>9.200 € al metro quadro</strong>. Eppure, quando il sindaco apre gli aggiornamenti catastali trasmessi dal fisco, intere ville hanno cambiato occupanti estivi, ma <strong>nessun atto di compravendita è stato trascritto al catasto</strong>, nessuna dichiarazione di prelazione è arrivata in municipio e <strong>nemmeno un centesimo di imposta di registro locale è entrato nelle casse comunali</strong>.",
      "L'OMERTÀ non nasce dalla mancanza di dati. L'OCHJU ha scaricato l'integralità dei file grezzi della Direzione Generale delle Finanze Pubbliche (DGFiP, situazione 2026 per 2A e 2B) e li ha passati allo scanner forense particella per particella, edificio per edificio, SIREN per SIREN."
    ],
    ch2Title: "2. Radiografia Integrale dei 360 Comuni: 37.799 Immobili e 9.473,8 Ettari",
    ch2Intro: "Ecco i dati esatti dei quattro archivi nazionali ufficiali delle persone giuridiche pubblicati dalla DGFiP per il 2026 (PM_26_B_2A0, PM_26_B_2B0, PM_26_NB_2A0, PM_26_NB_2B0), filtrati esclusivamente sul codice giuridico <strong>6540 — Società Civile Immobiliare (SCI)</strong>.",
    balHeader: "📊 BILANCIO ESAUSTIVO DGFiP 2026 — CODICE GIURIDICO 6540 (SCI) IN CORSICA",
    balBadge: "Archivi grezzi 2A + 2B",
    b1Title: "1. Patrimonio Edificato (PM_26_B)",
    b1Val: "37.799 unità",
    b1Rows: [
      ["• Comuni coinvolti:", "324 / 360 (90,0%)"],
      ["• Società (SIREN) uniche:", "12.912 enti"],
      ["• Quota sul totale enti morali:", "36,6% (su 103.171)"],
      ["• Ripartizione 2A / 2B:", "18.666 (2A) · 19.133 (2B)"]
    ],
    b2Title: "2. Terreni Non Edificati (PM_26_NB)",
    b2Val: "9.473,8 ettari",
    b2Rows: [
      ["• Particelle catastali uniche:", "21.498 (326 / 360 com.)"],
      ["• Società (SIREN) fondiarie:", "8.147 enti"],
      ["• Di cui Terreni Edificabili (AB):", "1.912 particelle (346,1 ha)"],
      ["• Ripartizione 2A / 2B:", "5.910,6 ha (2A) · 3.563,1 ha (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">Nota d'audit ISO 27037:</strong> Negli archivi grezzi DGFiP, non tutte le SCI (codice <strong class=\"text-amber-300\">6540</strong>) riportano la sigla «SCI» nella denominazione: il filtro sulla sola sigla nominale isolava <strong>6.433 particelle (3.326,1 ha)</strong> nel campione iniziale (Doc. 03), mentre lo spoglio integrale del codice legale <strong class=\"text-amber-300\">6540</strong> accerta <strong>21.498 particelle non edificate per 9.473,8 ettari</strong> (di cui <strong>8.720,7 ha</strong> esclusi i suoli già edificati).",
    ch2Mid: "Rapportando questi dati agli abitanti permanenti, una città come <strong>Bastia</strong> (46.867 abitanti) conta 3.231 unità in SCI — cioè <strong>6,9 beni per 100 abitanti</strong>. <strong>Ajaccio</strong> (76.320 abitanti) conta 6.538 unità — cioè <strong>8,6 per 100 abitanti</strong>. Sul litorale turistico il rapporto esplode:",
    tblCols: ["INSEE", "Comune", "Popolazione (INSEE)", "Immobili SCI (6540)", "Beni SCI / 100 ab.", "Terreni Nudi (ha)"],
    tblNoteRes: "ab.",
    tblSirenWord: "SIREN",
    tblUnitWord: "unità",
    ch2Post: "A <strong>Lumio</strong> si registra oltre un locale in SCI ogni tre abitanti permanenti (<strong>37,3 per 100 abitanti</strong>) — oltre <strong>cinque volte la densità di Bastia</strong>. Inoltre, <strong>1.912 terreni edificabili (346,1 ettari)</strong> e grandi riserve costiere (1.088,0 ha a Sartène, 767,7 ha ad Ajaccio, 592,1 ha a Bonifacio, 340,6 ha a Porto-Vecchio, 288,0 ha a Zonza) figurano nei bilanci di queste società.",
    ch2Attr: "Fonti: Dati Catasto DGFiP — Estrazione e cartografia realizzate tramite la piattaforma civica Bufitonu.fr.",
    ch3Title: "3. L'Audit sui 1.860 SIREN: Lo Scarto dal 5,7% al 75,0% Tra Città Storiche e Costa",
    ch3Intro: "L'OCHJU ha incrociato sistematicamente <strong>1.860 numeri SIREN di SCI</strong> in 12 comuni con il <strong>Registro Nazionale delle Imprese (RNE / INPI)</strong>. Su 1.548 società attive qualificate emerge una frattura abissale di 1 a 13:",
    barHeader: "📊 QUOTA DI SCI DOMICILIATE FUORI DALLA CORSICA PER COMUNE (DGFiP 2026 × RNE)",
    barBadge: "1.860 SIREN / 1.548 QUALIFICATI",
    offIslandWord: "fuori Corsica",
    ch3Post: [
      "A <strong>Bastia (5,7%)</strong> e <strong>Corte (13,1%)</strong>, oltre l'86%–94% delle SCI è gestito sull'isola. Sulla costa turistica — <strong>Zonza 75,0%, Lumio 69,5%, Pietrosella 66,7%, Grosseto-Prugna 61,7%, Porto-Vecchio 54,9%, Calvi 50,3%, Bonifacio 50,0%</strong> — tra la metà e i tre quarti delle società è pilotato fuori dalla Corsica.",
      "Questa quota è un pavimento minimo: se una SCI mantiene una casella postale in Corsica ma il <strong>100% delle sue quote appartiene a una holding a Parigi o in Lussemburgo</strong>, appare ancora come locale in un primo filtro sulla sede sociale."
    ],
    ch4Title: "4. I Poli di Domiciliazione Parigini e le 22 Società Estere",
    ch4Intro: "Risalendo gli indirizzi del RNE e i codici esteri negli archivi DGFiP 2026 emergono tre poli ricorrenti di domiciliazione fuori dall'isola.",
    slappNote: "Nota di rigore anti-SLAPP: le entità anonimizzate citate sotto (SCI I.S., SCI L.C., SCI B.P., SCI M.F., Società J.A. GmbH) illustrano esclusivamente indirizzi pubblici estratti dai registri ufficiali INPI, DGFiP, BODACC e IGN (Doc. 03), senza attribuire ad alcuna impresa illeciti fiscali individuali.",
    hubHeader: "🏢 I 3 POLI DI DOMICILIAZIONE EXTRA-ISOLANA IDENTIFICATI (RNE & DGFiP 2026)",
    hubSub: "Indirizzi parigini di domiciliazione aziendale & strutture estere rilevate sul litorale",
    hubCards: [
      { tag: "Polo 1 · Parigi 8°", code: "75008", title: "122 AV. DES CHAMPS-ÉLYSÉES", sub: "37 società attive NAF 68.20B domiciliate allo stesso indirizzo", k1: "Zone corse:", v1: "Sanguinaires / Costa Sud", k2: "Esempi:", v2: "SCI I.S. · SCI L.C." },
      { tag: "Polo 2 · Parigi 16°", code: "75016", title: "15 AV. VICTOR HUGO", sub: "117 società attive NAF 68.20B domiciliate allo stesso indirizzo", k1: "Zone corse:", v1: "Porticcio / Bonifacio", k2: "Esempi:", v2: "SCI B.P. · SCI M.F. (15 ha)" },
      { tag: "Polo 3 · Estero", code: "LU / CH / UK / DE", title: "22 SOCIETÀ ESTERE", sub: "Rilevate negli archivi DGFiP 2026 (prefisso U / diritto estero)", k1: "Zone corse:", v1: "Lumio / Bonifacio / PV", k2: "Esempi:", v2: "J.A. GmbH (14) · Trust Lugano" }
    ],
    ignBar: "PARTICELLE CATASTALI IGN VERIFICATE: <strong class=\"text-amber-400\">2A041 0L 1017 (Sperone, 3.481 m²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (Palombaggia, 5.120 m²)</strong>",
    ignRight: "Dati IGN apicarto",
    ch4ListTitle: "Concentrazione, trasferimenti di sede e presenze estere:",
    ch4Bullets: [
      "<strong>154 SCI attive a due soli indirizzi parigini:</strong> 37 strutture al 122 Avenue des Champs-Élysées e 117 al 15 Avenue Victor Hugo, con grappoli fino a 10 società collegate fra affitti turistici brevi (SCI B.P.) e promozione immobiliare.",
      "<strong>Trasferimenti post-costituzione:</strong> società con nomi corsi come SCI M.F. (15,0 ettari nudi a Bonifacio) o SCI L.C. risultano domiciliate o trasferite nel 16° o 8° arrondissement di Parigi.",
      "<strong>22 entità di diritto estero nella base DGFiP 2026:</strong> Società J.A. GmbH (14 locali a Lumio), B.E. Limited britannica (3 locali a Lumio), Trust I. Lugano e J. Luxembourg S.A. a Porto-Vecchio, 6 società inglesi Limited a Bonifacio e 1 Limited a Centuri. Nel campione toponomastico RNE (Doc. 03), 5 su 5 SCI «Sperone», 5 su 5 «Sanguinaires» e 5 su 5 «Lumio» sono fuori dalla Corsica."
    ],
    ch5Title: "5. La Tenaglia Sistemica: Bomba del 2038 e 630 M€ di Crediti Speculativi",
    ch5Intro: "Le SCI fuori dall'isola agiscono in sinergia con due altri meccanismi documentati da L'OCHJU:",
    bridgeCards: [
      { tag: "🔗 COLLEGAMENTO — INCHIESTA L'OCHJU N. 02", title: "La Bomba Fondiaria del 1° Gennaio 2038 (290.000 Particelle)", body: "Il 36% delle particelle corse (~290.000 lotti) è bloccato in comunioni ereditarie senza titolo. Il 1° gennaio 2038 scadrà l'abbattimento del 50%, applicando tasse di successione dal 45% al 60%: molte famiglie saranno costrette a svendere d'urgenza a compratori liquidi, cioè SCI ed operatori esterni.", cta: "Leggi l'Inchiesta 02 →", href: "/it/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 COLLEGAMENTO — INCHIESTA L'OCHJU N. 22", title: "630 Milioni di Euro Deviati Verso la Speculazione", body: "Mentre famiglie e artigiani corsi subiscono il 38% di rifiuti di credito e un tasso di trasformazione locale ridotto al 59,97%, le banche impiegano 630 milioni di euro per finanziare ville secondarie e SCI sul litorale: il risparmio locale finanzia la propria espulsione.", cta: "Leggi l'Inchiesta 22 →", href: "/it/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. Il Catasto Cieco: Tre Norme Che Cancellano la Vendita in Comune",
    ch6Intro: "Come può un immobile cambiare proprietario senza alcuna traccia in municipio?",
    ch6Items: [
      "<strong>Immobile travestito da bene mobile (Art. 529 Codice civile):</strong> per la legge francese, le quote di una SCI sono <em>beni mobili</em> come un'automobile, anche se la società possiede una tenuta di 5 ettari sul mare.",
      "<strong>Esenzione dal catasto immobiliare (Decreto 55-22, Artt. 28-30):</strong> solo i trasferimenti di diritti reali immobiliari vanno trascritti al Servizio di Pubblicità Fondiaria (SPF). Il nome della SCI sul registro resta immutato e il sindaco rimane legalmente cieco.",
      "<strong>Elusione della prelazione urbana (Art. L. 213-1-1) e SAFER:</strong> basta frazionare la cessione in 49% / 51% o vendere le azioni della holding capogruppo a Parigi o Lussemburgo per evitare la prelazione comunale; inoltre le ville residenziali sono escluse dal controllo agricolo Sempastous (2021)."
    ],
    flowHeader: "🔬 Catena dell'Opacità L'OCHJU: Dalla Holding al Silenzio Comunale",
    flowBadge: "4 Blocchi Cumulati",
    flowSteps: [
      { step: "Livello 1 · Acquirente", title: "Parigi / Lione / Offshore", desc: "Scrittura privata o cessione di holding madre", foot: "Zero passaggi in Corsica" },
      { step: "Livello 2 · Schermo", title: "Art. 529 Cod. civile", desc: "Quote SCI = «beni mobili»", foot: "Nessun rogito fondiario" },
      { step: "Livello 3 · Catasto Cieco", title: "Decreto 55-22 (Art. 28)", desc: "Nome SCI invariato al SPF", foot: "Prelazione L. 213-1-1 neutra" },
      { step: "Livello 4 · Casse Vuote", title: "Art. 730 bis CGI", desc: "Prestito socio tassato 125 € fissi", foot: "0 € alla Corsica" }
    ],
    ch7Title: "7. La Doppia Stangata Fiscale: 125 € Invece di 285.000 € (~29 M€/anno)",
    ch7Intro: "In una vendita notarile diretta da 5.000.000 €, la Collettività di Corsica (4,50%) e il comune (1,20%) incassano <strong>285.000 €</strong>. In una cessione di quote di SCI:",
    ch7Bullets: [
      "L'imposta del 5% sulle quote (Art. 726 I 2° CGI) finisce interamente al Tesoro centrale a Parigi (0 € alla Corsica).",
      "Mediante il riscatto separato del prestito interno del socio (4.850.000 € di debito + 150.000 € di quote), il debito è tassato con diritto fisso di soli <strong>125 €</strong> (Art. 730 bis CGI)."
    ],
    ch7PreSvg: "Ecco il confronto aritmetico su una villa costiera da 5.000.000 €:",
    svgAria: "Confronto visivo tra vendita notarile e cessione quote SCI",
    svgLeftTop1: "VENDITA NOTARILE",
    svgLeftBot1: "Villa da 5.000.000 €",
    svgMidTop1: "CATASTO AGGIORNATO",
    svgMidBot1: "Il comune è informato",
    svgRightTop: "CASSE CORSE",
    svgLeftTop2: "QUOTE SCI + PRESTITO",
    svgLeftBot2: "150 k€ quote + 4,85 M€ debito",
    svgMidTop2: "CATASTO INVARIATO",
    svgMidBot2: "Il comune non vede nulla",
    svgRightBotNote: "(7.625 € trattenuti da Parigi)",
    taxCols: ["Voce Fiscale", "Vendita Notarile Diretta", "Cessione Quote SCI (+ Prestito)", "Impatto Locale"],
    taxRows: [
      ["Valore della villa", "5.000.000 €", "5.000.000 € (150 k€ + 4,85 M€)", "Stesso immobile"],
      ["Quota Collettività di Corsica (4,50%)", "225.000 €", "0 €", "-225.000 €"],
      ["Quota Comune (1,20%)", "60.000 €", "0 €", "-60.000 €"],
      ["Imposta Stato 5% (Art. 726 I 2°)", "Non applicabile", "7.500 € (trattenuti da Parigi)", "0 € alla Corsica"],
      ["Tassa fissa prestito (Art. 730 bis)", "Nessuna", "125 € (trattenuti da Parigi)", "0 € alla Corsica"],
      ["TOTALE ALLE CASSE CORSE", "285.000 €", "0 €", "-100% locale"]
    ],
    taxFootnote: "Precisazione: lo Stato centrale percepisce 7.500 € + 125 € (7.625 €), ma nemmeno un centesimo torna in Corsica.",
    econTitle: "I 3 livelli del danno fiscale annuo modellizzato: 29,08 M€/anno (290,79 M€ in 10 anni)",
    econIntro: "Distintamente dai conteggi fisici diretti della DGFiP, la nostra modellizzazione econometrica (Doc. 02) stima un ammanco fiscale di <strong>29,079 M€/anno</strong> su tre voci:",
    econItems: [
      "<strong>Imposte di trasferimento eluse (DMTO) — 11,115 M€/anno:</strong> su 650 M€/anno di mercato costiero di lusso (30% in quote societarie = 195 M€), il 5,70% mancante sottrae 8,775 M€ alla Collettività e 2,340 M€ ai comuni.",
      "<strong>Evasione imposta di soggiorno (CGCT Art. L. 2333-26) — 9,464 M€/anno:</strong> su 5.200 ville stagionali gestite in SCI (2.800 €/stagione × 65% di mancato gettito).",
      "<strong>Recupero IVA para-alberghiera (Art. 261 D 4° CGI) — 8,50 M€/anno:</strong> recupero del 20% d'IVA su ristrutturazioni di lusso sotto finta gestione alberghiera (~145 alloggi familiari equivalenti persi ogni anno)."
    ],
    econPost: "",
    ch8Title: "8. Esclusione Matematica (CNRS & INSEE) — e Fine del Mito «Acquirente Straniero»",
    ch8Intro: "Le ricerche del <strong>CNRS e Università di Corsica (UMR LISA, 2021)</strong> e dell'<strong>INSEE (Analyses n. 65, feb. 2026)</strong> dimostrano il <em>Massive Price Gap</em>:",
    gapHeader: "📐 IL DIVARIO SOCIALE CERTIFICATO (DOC. 01 & 04)",
    gapCards: [
      { label: "Reddito mediano corso", val: "20.500 €/anno", sub: "18,3% povertà (record in Francia)" },
      { label: "Gestori SCI costiere", val: "> 145.000 €/anno", sub: "Potere d'acquisto 7× (CNRS)" },
      { label: "Multiproprietari", val: "50% dei titolari", sub: "Detengono il 74% del parco privato" },
      { label: "Rialzo Costiero (5 anni)", val: "+41% a +61%", sub: "Bonifacio 9.200 €/m² · PV 7.800 €/m²" }
    ],
    ch8Post: [
      "Con un reddito di 3.400 € netti al mese, una giovane coppia corsa riesce a prendere in prestito circa 220.000 €–250.000 € — sufficienti appena per 27–35 m² ai prezzi della costa. Il paese chiude la scuola primaria d'inverno e allontana i lavoratori di 30 chilometri."
    ],
    clicheQuote: "<strong>Contro lo stereotipo xenofobo:</strong> sebbene la DGFiP rilevi 22 società estere, oltre l'<strong>80%</strong> dei soci effettivi dietro le SCI costiere risiede fiscalmente sul continente francese (Parigi, Lione, Marsiglia, Bordeaux). Le riforme proposte si basano unicamente sulla <strong>residenza fiscale effettiva</strong>, mai sulla nazionalità.",
    ch9Title: "9. Piano di Riconquista (40% Soluzione): Azione Immediata dei Sindaci & 5 Leggi (74 M€/anno)",
    ch9Intro: "La loro unica forza era l'ombra. Esposto il meccanismo, né il diritto europeo né gli interessi dell'edilizia locale ostacolano il recupero delle terre.",
    shieldTitle: "🛡️ DOPPIO SCUDO GIURIDICO ED ECONOMICO",
    shields: [
      { title: "1. Scudo Europeo (CGUE Cali Apartments, 2020)", body: "Tutte le misure si fondano sulla residenza fiscale effettiva (Art. 4 B CGI) contro la penuria abitativa, criterio espressamente validato dalla Corte di Giustizia UE (Grande Sezione, C-724/18) e confermato dalla legge francese Le Meur (2024)." },
      { title: "2. Scudo Lavoro Edilizia (3.700 Alloggi / 10 anni)", body: "Recuperando 29,08 M€/anno più 45 M€/anno di sovrattassa mirata si sbloccano 74,08 M€/anno per costruire ~370 alloggi permanenti l'anno in regime di superficie solidale (BRS): cantieri stabili 12 mesi su 12 per muratori, elettricisti e artigiani corsi." }
    ],
    trackATitle: "Livello A — Cosa possono fare i Sindaci già domani",
    trackAItems: [
      "Attivare Diritto di Prelazione Urbano Rafforzato (DPUR) e Zone ZAD con EPFC e Office Foncier de la Corse (OFC) per isolare i terreni dalla speculazione tramite BRS.",
      "Incrociare i ruoli fiscali comunali delle SCI con i registri degli affitti brevi per segnalare alla DGFiP evasioni di tassa di soggiorno e abusi IVA Art. 261 D 4°.",
      "Applicare la maggiorazione massima (+60%) sulla tassa delle seconde case (Art. 1407 ter CGI), incluse le ville intestate a società."
    ],
    trackBTitle: "Livello B — Le 5 Leggi Sovrane per Sbloccare 74,08 M€/anno",
    trackBItems: [
      "<strong>1. Catasto entro 15 giorni (Decreto 55-22):</strong> obbligo di trascrivere qualsiasi cessione di quote SCI al SPF entro 15 giorni (penale 500 €/giorno).",
      "<strong>2. Prelazione dall'1% delle quote (Art. L. 213-1-1):</strong> chiudere la frazionatura 49%/51% estendendo la prelazione comunale e SAFER al primo 1% o cambio di controllo indiretto.",
      "<strong>3. Trasparenza al 10% a pena di nullità (Art. L. 561-46 CMF):</strong> obbligo di dichiarare la residenza fiscale reale dei beneficiari dal 10% fino alle holding madri, pena la nullità automatica.",
      "<strong>4. Sovrattassa +200% sulle seconde case societarie (45 M€/anno):</strong> applicata alle società prive di 5 anni continui di residenza fiscale in Corsica, destinata al 100% all'edilizia BRS.",
      "<strong>5. Tassazione sul valore lordo e ritorno locale (29,08 M€/anno):</strong> vietare la deduzione dei prestiti interni dei soci e devolvere il 5,70% direttamente a Corsica (4,50%) e comuni (1,20%)."
    ],
    radarLead: "Usa subito il Radar Interattivo dei 360 Comuni qui sotto per estrarre i dati DGFiP 2026 del tuo comune e copiare l'interrogazione pronta per il Consiglio Comunale.",
    triptyqueTag: "⚡ ARSENALE DI EMANCIPAZIONE CIVICA — IL TRITTICO LEGALE",
    triptyqueTitle: "I Fatti Sono Scellati. Scarica le Tue Armi Legali.",
    triptyqueSub: "L'OCHJU non presenta denunce in proprio: verifica e sigilla le prove sotto SHA-256 per consegnarle ai cittadini, ai sindaci e alle associazioni.",
    tripCards: [
      { badge: "Articolo 40 CPP", title: "Modulo Giudiziario Cittadino", desc: "Modello per investire Procura Finanziaria, Fisco e Corte dei Conti sui prestiti interni fittizi, IVA alberghiera e tassa di soggiorno.", cta: "Consulta →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "Interpellare gli Eletti", title: "Nota di Interpellanza Parlamentare", desc: "Le 5 proposte di legge pronte per il voto: catasto in 15 giorni, prelazione 1%, nullità al 10% RBE e sovrattassa 200% BRS.", cta: "Consulta →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "Consorzi ICIJ / Media", title: "Kit Stampa Investigativo", desc: "Dossier fonti per giornalisti: matrice DGFiP 2026 su 360 comuni, poli parigini, 22 società estere e protocollo di verifica.", cta: "Consulta →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "La conoscenza condivisa è il nostro contropotere. L'OCHJU è lo sguardo che non si distoglie più.",
    authorSig: "— Cellula d'Investigazione L'OCHJU"
  },
  es: {
    badgeTitle: "INVESTIGACIÓN AMPLIADA Y SELLADA — NOVIEMBRE 2026",
    badgeSub: "Extracción íntegra de los 4 archivos DGFiP 2026 (Inmuebles PM_26_B y Parcelas PM_26_NB 2A/2B, código 6540) cruzada con la auditoría RNE sobre 1.860 SIREN y la matriz DVF de 360 municipios.",
    badgeRightTop: "● 360 MUNICIPIOS AUDITADOS",
    badgeRightSub: "NORMA ISO/IEC 27037",
    roadmapTitle: "🧭 HILO CONDUCTOR DE LA INSTRUCCIÓN · 9 CAPÍTULOS SELLADOS",
    roadmapSub: "Auditoría Integral 2A + 2B",
    chapters: [
      "1. Febrero, 19:30: Persianas Cerradas",
      "2. Radiografía 360 Municipios",
      "3. Auditoría 1.860 SIREN (75%)",
      "4. Polos París y 22 Offshores",
      "5. Pinza 2038 y 630 M€ Crédito",
      "6. Catastro Ciego (Art. 529)",
      "7. Cero Euros: 125 € vs 285 k€",
      "8. Evicción CNRS y Cliché Roto",
      "9. Contraataque y 5 Leyes (74 M€)"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : CIFRAS EXACTAS DE LA DESPOSESIÓN TERRITORIAL",
    m1Label: "Bienes en SCI (Fisco 2026)",
    m1Val: "37.799 bienes",
    m1Sub: "12.912 SIREN en 324 / 360 municipios (90%)",
    m2Label: "Suelo Sin Edificar (Cód. 6540)",
    m2Val: "9.473,8 ha",
    m2Sub: "21.498 parcelas (346,1 ha edificables)",
    m3Label: "Bastiones Costeros Foráneos",
    m3Val: "50% – 75%",
    m3Sub: "Zonza 75%, Lumio 69,5%, Pietrosella 66,7%",
    m4Label: "Pérdida Fiscal Modelizada",
    m4Val: "29,08 M€/año",
    m4Sub: "290,79 M€ en 10 años (125 € vs 285.000 €)",
    plainTitle: "En claro para tu familia:",
    plainBody: "Lo que golpea a tu pueblo no es un simple truco fiscal. Cuando una vivienda pasa a una sociedad civil inmobiliaria (SCI) registrada en París, Lyon o Luxemburgo, sale en silencio del parque residencial corso. Cada reventa se pacta fuera de la isla en forma de participaciones sociales: <strong>ni una línea cambia en el catastro, el ayuntamiento no puede ejercer tanteo y Córcega cobra 0 € de impuestos</strong>, mientras los precios alcanzan <strong>9.200 €/m² en Bonifacio</strong> frente a una renta mediana local de <strong>20.500 €/año</strong>.",
    forensicHeader: "⚖️ ESTANTERÍA FORENSE : PRUEBAS SELLADAS Y BASES LEGALES OPONIBLES",
    forensicBadge: "NORMA ISO/IEC 27037 SELLADA",
    f1Top: "Fisco 2026 y Registro Mercantil",
    f1Mid: "PM_26_B + NB × 1.860 SIREN RNE",
    f1Sub: "37.799 inmuebles + 21.498 parcelas (6540) + 22 entidades extranjeras.",
    f2Top: "Código Civil y Decreto 55-22",
    f2Mid: "Art. 529 C. civ. y Arts. 28-30",
    f2Sub: "Participaciones muebles: cero registro catastral, tanteo eludido.",
    f3Top: "INSEE n.º 65, CNRS LISA y TJUE",
    f3Mid: "74% Parque Multipropietario",
    f3Sub: "40% titulares fuera de Córcega; escudo TJUE Cali Apartments (2020).",
    ch1Title: "1. Febrero, 19:30 h: Las Persianas Cerradas de un Pueblo Sin Vecinos",
    ch1Paras: [
      "Febrero en Córcega. 19:30 horas. En Lumio, frente al golfo de Calvi, o en las alturas de Sainte-Lucie-de-Porto-Vecchio, el viento barre calles impecables donde apenas brilla una ventana de cada diez.",
      "Las piscinas desbordantes descansan bajo lonas azules. Los buzones a la entrada de las urbanizaciones costeras permanecen vacíos de octubre a mayo — o muestran el nombre de una SCI domiciliada a setecientos kilómetros, en los distritos 8 o 16 de París. A pocos kilómetros tierra adentro, una enfermera, un albañil cualificado y un joven bombero llevan dieciocho meses buscando vivienda en alquiler anual.",
      "En las agencias costeras los escaparates marcan <strong>6.900 €</strong>, <strong>7.800 €</strong> y <strong>9.200 €/m²</strong>. Sin embargo, al revisar los registros catastrales enviados por Hacienda, villas enteras cambian de ocupantes cada verano sin que <strong>se inscriba ninguna escritura en el Registro de la Propiedad</strong>, sin notificación de tanteo al pleno y con <strong>cero euros ingresados en las arcas municipales</strong>.",
      "El silencio no obedece a falta de datos. L'OCHJU descargó los archivos brutos completos de la DGFiP (situación 2026 para 2A y 2B) y los analizó parcela a parcela, edificio a edificio y SIREN a SIREN."
    ],
    ch2Title: "2. Radiografía Integral de los 360 Municipios: 37.799 Inmuebles y 9.473,8 Hectáreas",
    ch2Intro: "He aquí el balance exacto de los cuatro archivos nacionales oficiales publicados por la DGFiP para 2026 (PM_26_B_2A0, PM_26_B_2B0, PM_26_NB_2A0, PM_26_NB_2B0), filtrados estrictamente sobre la categoría jurídica <strong>6540 — Sociedad Civil Inmobiliaria (SCI)</strong>.",
    balHeader: "📊 BALANCE EXHAUSTIVO DGFiP 2026 — CÓDIGO JURÍDICO 6540 (SCI) EN CÓRCEGA",
    balBadge: "Archivos brutos 2A + 2B",
    b1Title: "1. Parque Edificado (PM_26_B)",
    b1Val: "37.799 unidades",
    b1Rows: [
      ["• Municipios afectados:", "324 / 360 (90,0%)"],
      ["• Sociedades (SIREN) únicas:", "12.912 entidades"],
      ["• Cuota sobre personas jurídicas:", "36,6% (de 103.171)"],
      ["• Reparto 2A / 2B:", "18.666 (2A) · 19.133 (2B)"]
    ],
    b2Title: "2. Parcelas Sin Edificar (PM_26_NB)",
    b2Val: "9.473,8 hectáreas",
    b2Rows: [
      ["• Parcelas catastrales únicas:", "21.498 (326 / 360 mun.)"],
      ["• Sociedades (SIREN) de suelo:", "8.147 entidades"],
      ["• Solares edificables (Tipo AB):", "1.912 parcelas (346,1 ha)"],
      ["• Reparto 2A / 2B:", "5.910,6 ha (2A) · 3.563,1 ha (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">Nota de auditoría ISO 27037:</strong> En los registros brutos DGFiP no todas las SCI (código <strong class=\"text-amber-300\">6540</strong>) incluyen la sigla «SCI» en su razón social: el filtro por sigla aislaba <strong>6.433 parcelas (3.326,1 ha)</strong> en la muestra inicial (Pieza 03), mientras la lectura integral del código <strong class=\"text-amber-300\">6540</strong> eleva la huella real a <strong>21.498 parcelas y 9.473,8 hectáreas</strong> (<strong>8.720,7 ha</strong> excluyendo suelos ya edificados).",
    ch2Mid: "Ponderado sobre la población residente anual, <strong>Bastia</strong> (46.867 hab.) cuenta 3.231 bienes en SCI — <strong>6,9 por cada 100 habitantes</strong>. <strong>Ajaccio</strong> (76.320 hab.) cuenta 6.538 bienes — <strong>8,6 por cada 100</strong>. En el litoral turístico la proporción se dispara:",
    tblCols: ["INSEE", "Municipio", "Población (INSEE)", "Inmuebles SCI (6540)", "Bienes SCI / 100 hab.", "Suelo Rústico (ha)"],
    tblNoteRes: "hab.",
    tblSirenWord: "SIREN",
    tblUnitWord: "bienes",
    ch2Post: "En <strong>Lumio</strong> existe ya más de un inmueble en SCI por cada tres habitantes permanentes (<strong>37,3 por 100 hab.</strong>) — más de <strong>cinco veces la densidad de Bastia</strong>. Además, <strong>1.912 solares edificables (346,1 ha)</strong> y amplias reservas costeras (1.088,0 ha en Sartène, 767,7 ha en Ajaccio, 592,1 ha en Bonifacio, 340,6 ha en Porto-Vecchio, 288,0 ha en Zonza) permanecen bajo control societario.",
    ch2Attr: "Fuentes: Datos Catastro DGFiP — Extracción y cartografía realizadas mediante la plataforma ciudadana Bufitonu.fr.",
    ch3Title: "3. Auditoría de 1.860 SIREN: Brecha del 5,7% al 75,0% Entre Ciudades y Costa",
    ch3Intro: "L'OCHJU cruzó sistemáticamente <strong>1.860 números SIREN</strong> de 12 municipios con el <strong>Registro Mercantil Nacional (RNE / INPI)</strong>. Sobre 1.548 sociedades activas cualificadas aparece una brecha de 1 a 13:",
    barHeader: "📊 PORCENTAJE DE SCI DOMICILIADAS FUERA DE CÓRCEGA (DGFiP 2026 × RNE)",
    barBadge: "1.860 SIREN / 1.548 CUALIFICADOS",
    offIslandWord: "fuera de Córcega",
    ch3Post: [
      "En <strong>Bastia (5,7%)</strong> y <strong>Corte (13,1%)</strong>, entre el 87% y el 94% de las SCI son locales. En la costa turística — <strong>Zonza 75,0%, Lumio 69,5%, Pietrosella 66,7%, Grosseto-Prugna 61,7%, Porto-Vecchio 54,9%, Calvi 50,3%, Bonifacio 50,0%</strong> — entre la mitad y tres cuartas partes están dirigidas desde fuera de la isla.",
      "Es un mínimo estadístico: si una SCI conserva un apartado postal en la isla pero el <strong>100% de sus participaciones pertenece a una sociedad matriz en París o Luxemburgo</strong>, figurará todavía como local en el primer filtro registral."
    ],
    ch4Title: "4. Centros de Domiciliación en París y 22 Entidades Extranjeras",
    ch4Intro: "Siguiendo los domicilios del RNE y los prefijos extranjeros en la base DGFiP 2026 aparecen tres polos recurrentes:",
    slappNote: "Nota jurídica anti-SLAPP: las entidades anonimizadas citadas (SCI I.S., SCI L.C., SCI B.P., SCI M.F., Sociedad J.A. GmbH) ilustran únicamente direcciones públicas extraídas de registros estatales INPI, DGFiP, BODACC e IGN (Pieza 03), sin imputar infracciones fiscales individuales.",
    hubHeader: "🏢 LOS 3 POLOS DE DOMICILIACIÓN EXTRA-INSULAR (RNE & DGFiP 2026)",
    hubSub: "Centros de negocios parisinos y estructuras extranjeras detectadas en la costa",
    hubCards: [
      { tag: "Polo 1 · París 8º", code: "75008", title: "122 AV. DES CHAMPS-ÉLYSÉES", sub: "37 sociedades activas NAF 68.20B en esta única dirección", k1: "Foco corso:", v1: "Sanguinaires / Costa Sur", k2: "Ejemplos:", v2: "SCI I.S. · SCI L.C." },
      { tag: "Polo 2 · París 16º", code: "75016", title: "15 AV. VICTOR HUGO", sub: "117 sociedades activas NAF 68.20B en esta única dirección", k1: "Foco corso:", v1: "Porticcio / Bonifacio", k2: "Ejemplos:", v2: "SCI B.P. · SCI M.F. (15 ha)" },
      { tag: "Polo 3 · Extranjero", code: "LU / CH / UK / DE", title: "22 ENTIDADES EXTRANJERAS", sub: "Detectadas en DGFiP 2026 (prefijo U / derecho extranjero)", k1: "Foco corso:", v1: "Lumio / Bonifacio / PV", k2: "Ejemplos:", v2: "J.A. GmbH (14) · Trust Lugano" }
    ],
    ignBar: "PARCELAS CATASTRALES IGN VERIFICADAS: <strong class=\"text-amber-400\">2A041 0L 1017 (Sperone, 3.481 m²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (Palombaggia, 5.120 m²)</strong>",
    ignRight: "Datos IGN apicarto",
    ch4ListTitle: "Concentración empresarial, traslados de sede y capital extranjero:",
    ch4Bullets: [
      "<strong>154 SCI activas en dos direcciones de París:</strong> 37 en el 122 Champs-Élysées y 117 en el 15 Victor Hugo, formando clústeres de hasta 10 empresas entre alquiler turístico (SCI B.P.) y promoción inmobiliaria.",
      "<strong>Traslado tras la creación:</strong> sociedades con nombres corsos como SCI M.F. (15,0 hectáreas en Bonifacio) o SCI L.C. trasladaron su sede a los distritos 16 o 8 de París.",
      "<strong>22 entidades extranjeras en la base 2026:</strong> Sociedad J.A. GmbH (14 bienes en Lumio), británica B.E. Limited (3 en Lumio), Trust I. Lugano y J. Luxembourg S.A. en Porto-Vecchio, 6 Limited inglesas en Bonifacio y 1 Limited en Centuri. En la muestra toponímica RNE (Pieza 03), 5 de 5 SCI «Sperone», 5/5 «Sanguinaires» y 5/5 «Lumio» están fuera de Córcega."
    ],
    ch5Title: "5. La Pinza Sistémica: Bomba Sucesoria de 2038 y 630 M€ de Crédito Desviado",
    ch5Intro: "Las SCI foráneas funcionan en vasos comunicantes con otros dos frentes documentados por L'OCHJU:",
    bridgeCards: [
      { tag: "🔗 CONEXIÓN — INVESTIGACIÓN L'OCHJU N.º 02", title: "La Bomba Territorial del 1 de Enero de 2038 (290.000 Parcelas)", body: "El 36% de las parcelas corsas (~290.000 fincas) sigue en proindiviso sin título. El 1 de enero de 2038 vencerá la bonificación del 50% y volverán impuestos sucesorios del 45% al 60%, empujando a miles de herederos a malvender a compradores líquidos: SCI y promotores externos.", cta: "Leer Investigación 02 →", href: "/es/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 CONEXIÓN — INVESTIGACIÓN L'OCHJU N.º 22", title: "630 Millones de Euros Desviados a la Especulación", body: "Mientras familias y artesanos corsos sufren un 38% de denegaciones de crédito y una ratio de transformación local reducida al 59,97%, la banca destina 630 millones de euros a financiar villas secundarias y SCI costeras con el ahorro de la propia isla.", cta: "Leer Investigación 22 →", href: "/es/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. El Catastro Ciego: Tres Normas Que Borran la Venta Ante el Alcalde",
    ch6Intro: "¿Cómo cambia de manos una finca sin dejar rastro en el ayuntamiento?",
    ch6Items: [
      "<strong>Inmueble disfrazado de bien mueble (Art. 529 Código Civil):</strong> la ley francesa clasifica las participaciones de SCI como <em>bienes muebles</em> iguales a un coche, aunque la sociedad posea una finca frente al mar.",
      "<strong>Exención total del registro inmobiliario (Decreto 55-22, Arts. 28-30):</strong> solo se inscriben transmisiones de derechos reales inmobiliarios. El nombre de la SCI en el catastro permanece intacto y el alcalde queda ciego.",
      "<strong>Elusión del tanteo municipal (Art. L. 213-1-1) y SAFER:</strong> basta fraccionar la venta en 49% / 51% o vender las acciones de la holding matriz en París o Luxemburgo; además las villas quedan fuera del control agrario Sempastous (2021)."
    ],
    flowHeader: "🔬 Cadena de Opacidad L'OCHJU: De la Holding al Silencio Municipal",
    flowBadge: "4 Escudos Acumulados",
    flowSteps: [
      { step: "Nivel 1 · Comprador", title: "París / Lyon / Offshore", desc: "Contrato privado o venta de holding matriz", foot: "Cero viajes a Córcega" },
      { step: "Nivel 2 · Pantalla", title: "Art. 529 Cód. Civil", desc: "Cuotas SCI = «bienes muebles»", foot: "Sin escritura notarial" },
      { step: "Nivel 3 · Catastro Ciego", title: "Decreto 55-22 (Art. 28)", desc: "Mismo nombre SCI en el SPF", foot: "Tanteo L. 213-1-1 anulado" },
      { step: "Nivel 4 · Arcas Vacías", title: "Art. 730 bis CGI", desc: "Préstamo interno al tipo fijo de 125 €", foot: "0 € para Córcega" }
    ],
    ch7Title: "7. Doble Castigo Fiscal: 125 € en Lugar de 285.000 € (~29 M€/año)",
    ch7Intro: "En una compraventa notarial de 5.000.000 €, Córcega (4,50%) y el municipio (1,20%) perciben <strong>285.000 €</strong>. Al vender participaciones de SCI:",
    ch7Bullets: [
      "El impuesto estatal del 5% (Art. 726 I 2° CGI) va íntegro a París (0 € a Córcega).",
      "Mediante la cesión separada del préstamo interno del socio (4.850.000 € de deuda + 150.000 € de capital neto), el crédito solo paga <strong>125 €</strong> fijos (Art. 730 bis CGI)."
    ],
    ch7PreSvg: "Comparación exacta sobre una villa costera de 5.000.000 €:",
    svgAria: "Comparación visual entre venta notarial y venta por participaciones de SCI",
    svgLeftTop1: "VENTA ANTE NOTARIO",
    svgLeftBot1: "Villa de 5.000.000 €",
    svgMidTop1: "CATASTRO ACTUALIZADO",
    svgMidBot1: "El municipio es informado",
    svgRightTop: "ARCAS CORSAS",
    svgLeftTop2: "CUOTAS SCI + PRÉSTAMO",
    svgLeftBot2: "150 k€ cuotas + 4,85 M€ deuda",
    svgMidTop2: "CATASTRO SIN CAMBIOS",
    svgMidBot2: "El municipio no ve nada",
    svgRightBotNote: "(7.625 € retenidos por París)",
    taxCols: ["Concepto Fiscal", "Venta Notarial Directa", "Venta Cuotas SCI (+ Préstamo)", "Impacto Local"],
    taxRows: [
      ["Valor de la villa", "5.000.000 €", "5.000.000 € (150 k€ + 4,85 M€)", "Mismo inmueble"],
      ["Colectividad de Córcega (4,50%)", "225.000 €", "0 €", "-225.000 €"],
      ["Municipio (1,20%)", "60.000 €", "0 €", "-60.000 €"],
      ["Impuesto Estado 5% (Art. 726 I 2°)", "No aplicable", "7.500 € (retenidos por París)", "0 € a Córcega"],
      ["Tasa fija préstamo (Art. 730 bis)", "Ninguna", "125 € (retenidos por París)", "0 € a Córcega"],
      ["TOTAL INGRESADO EN CÓRCEGA", "285.000 €", "0 €", "-100% local"]
    ],
    taxFootnote: "Nota: el Estado central recauda 7.500 € + 125 € (7.625 €), pero ni un céntimo se transfiere a Córcega.",
    econTitle: "Los 3 niveles del perjuicio fiscal anual modelizado: 29,08 M€/año (290,79 M€ en 10 años)",
    econIntro: "A diferencia del conteo directo DGFiP, nuestra modelización econométrica (Pieza 02) cifra el déficit anual en <strong>29,079 M€/año</strong>:",
    econItems: [
      "<strong>Evasión en derechos de transmisión (DMTO) — 11,115 M€/año:</strong> sobre 650 M€/año de ventas costeras de lujo (30% vía sociedades = 195 M€), el 5,70% perdido resta 8,775 M€ a la Colectividad y 2,340 M€ a los municipios.",
      "<strong>Fuga de tasa turística municipal (Art. L. 2333-26 CGCT) — 9,464 M€/año:</strong> sobre 5.200 villas en SCI (2.800 €/temporada × 65% de impago).",
      "<strong>IVA parahotelero reclamado (Art. 261 D 4° CGI) — 8,50 M€/año:</strong> recuperación del 20% de IVA en obras suntuarias bajo falsa actividad hotelera (~145 viviendas familiares perdidas cada año)."
    ],
    econPost: "",
    ch8Title: "8. Evicción Matemática (CNRS e INSEE) — y Fin del Mito del «Comprador Extranjero»",
    ch8Intro: "El <strong>CNRS y la Universidad de Córcega (UMR LISA, 2021)</strong> junto con el <strong>INSEE (Analyses n.º 65, feb. 2026)</strong> prueban el <em>Massive Price Gap</em>:",
    gapHeader: "📐 BRECHA SOCIAL CERTIFICADA (PIEZAS 01 Y 04)",
    gapCards: [
      { label: "Renta mediana corsa", val: "20.500 €/año", sub: "18,3% pobreza (récord en Francia)" },
      { label: "Gestores SCI costeras", val: "> 145.000 €/año", sub: "Poder adquisitivo 7× (CNRS)" },
      { label: "Multipropietarios", val: "50% del total", sub: "Controlan el 74% del parque privado" },
      { label: "Alza Costera (5 años)", val: "+41% a +61%", sub: "Bonifacio 9.200 €/m² · PV 7.800 €/m²" }
    ],
    ch8Post: [
      "Con 3.400 € netos al mes entre dos salarios, una pareja corsa apenas financia 220.000 €–250.000 € — solo 27–35 m² a precios de costa. El pueblo cierra su escuela en invierno y expulsa a sus trabajadores."
    ],
    clicheQuote: "<strong>Contra el tópico xenófobo:</strong> aunque existen 22 entidades extranjeras en la base DGFiP, más del <strong>80%</strong> de los socios reales tras estas SCI reside fiscalmente en Francia continental (París, Lyon, Marsella, Burdeos). Por ello nuestras leyes se basan exclusivamente en la <strong>residencia fiscal efectiva</strong>, nunca en la nacionalidad.",
    ch9Title: "9. Plan de Reconquista (40% Solución): Acción Municipal Inmediata y 5 Leyes (74 M€/año)",
    ch9Intro: "Su única fuerza era la sombra. Ni el derecho europeo ni los intereses del sector local de la construcción impiden recuperar los pueblos.",
    shieldTitle: "🛡️ DOBLE ESCUDO JURÍDICO Y ECONÓMICO",
    shields: [
      { title: "1. Escudo Europeo (TJUE Cali Apartments, 2020)", body: "Todas las medidas se apoyan en la residencia fiscal efectiva (Art. 4 B CGI) por escasez de vivienda, criterio validado por el Tribunal de Justicia de la UE (Gran Sala, C-724/18) y la ley francesa Le Meur (2024)." },
      { title: "2. Escudo Empleo Construcción (3.700 Viviendas / 10 años)", body: "Recuperar 29,08 M€/año más 45 M€/año de recargo desbloquea 74,08 M€/año para levantar ~370 viviendas permanentes al año en suelo solidario BRS: trabajo estable los 12 meses para albañiles, electricistas y artesanos corsos." }
    ],
    trackATitle: "Nivel A — Qué pueden activar los Alcaldes mañana mismo",
    trackAItems: [
      "Aplicar Tanteo Urbano Reforzado (DPUR) y Zonas ZAD junto a la agencia pública EPFC / OFC para retirar suelo de la especulación mediante suelo solidario BRS.",
      "Cruzar el padrón municipal de SCI con el registro de alquileres turísticos y remitir a Hacienda las anomalías en tasa de estancia e IVA Art. 261 D 4°.",
      "Ejecutar el recargo máximo (+60%) sobre segundas residencias (Art. 1407 ter CGI), incluidas las villas societarias."
    ],
    trackBTitle: "Nivel B — Las 5 Leyes Soberanas de 74,08 M€/año",
    trackBItems: [
      "<strong>1. Catastro en 15 días (Decreto 55-22):</strong> publicación obligatoria de toda venta de participaciones SCI ante el SPF en 15 días (multa 500 €/día).",
      "<strong>2. Tanteo desde el 1% (Art. L. 213-1-1):</strong> cerrar el fraccionamiento 49%/51% activando tanteo municipal y SAFER desde el primer 1% o cambio de control.",
      "<strong>3. Transparencia al 10% bajo nulidad (Art. L. 561-46 CMF):</strong> declarar residencia fiscal real desde el 10% hasta holdings matrices, con nulidad automática si se oculta.",
      "<strong>4. Recargo +200% a segundas residencias societarias (45 M€/año):</strong> aplicable a sociedades sin 5 años continuos de residencia fiscal corsa, 100% destinado a vivienda BRS.",
      "<strong>5. Tributación sobre valor bruto y retorno local (29,08 M€/año):</strong> prohibir deducir préstamos internos de socios y transferir el 5,70% directamente a Córcega (4,50%) y municipios (1,20%)."
    ],
    radarLead: "Utiliza ahora el Radar Interactivo de los 360 Municipios aquí abajo para consultar las cifras DGFiP 2026 de tu pueblo y copiar la pregunta escrita para el pleno municipal.",
    triptyqueTag: "⚡ ARSENAL DE EMANCIPACIÓN CIUDADANA — EL TRÍPTICO LEGAL",
    triptyqueTitle: "Los Hechos Están Sellados. Descarga Tus Municiones Legales.",
    triptyqueSub: "L'OCHJU no presenta denuncias directas: verifica y sella las pruebas bajo SHA-256 para entregarlas a ciudadanos, alcaldes y colectivos.",
    tripCards: [
      { badge: "Artículo 40 CPP", title: "Formulario Judicial Ciudadano", desc: "Plantilla para remitir a Fiscalía Financiera, Hacienda y Tribunal de Cuentas los préstamos internos ficticios, IVA hotelero y tasa turística.", cta: "Consultar →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "Interpelar a los Electos", title: "Proposición de Ley Parlamentaria", desc: "Las 5 normas listas para votar: catastro en 15 días, tanteo al 1%, nulidad RBE 10% y recargo del 200% para vivienda BRS.", cta: "Consultar →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "Consorcios ICIJ / Prensa", title: "Kit de Prensa de Investigación", desc: "Dossier fuente para periodistas: matriz DGFiP 2026 de 360 municipios, polos en París, 22 offshores y protocolo de verificación.", cta: "Consultar →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "El conocimiento compartido es nuestro contrapoder. L'OCHJU es la mirada que ya no se desvía.",
    authorSig: "— Célula de Investigación L'OCHJU"
  },
  pt: {
    badgeTitle: "INVESTIGAÇÃO ALARGADA E SELADA — NOVEMBRO DE 2026",
    badgeSub: "Extração integral dos 4 ficheiros DGFiP 2026 (Edifícios PM_26_B e Parcelas PM_26_NB 2A/2B, código 6540) cruzada com a auditoria RNE a 1.860 SIREN e a matriz DVF dos 360 municípios.",
    badgeRightTop: "● 360 MUNICÍPIOS AUDITADOS",
    badgeRightSub: "NORMA ISO/IEC 27037",
    roadmapTitle: "🧭 FIO CONDUTOR DA INSTRUÇÃO · 9 CAPÍTULOS SELADOS",
    roadmapSub: "Auditoria Integral 2A + 2B",
    chapters: [
      "1. Fevereiro, 19h30: Portadas Fechadas",
      "2. Radiografia 360 Municípios",
      "3. Auditoria 1.860 SIREN (75%)",
      "4. Polos Paris & 22 Offshores",
      "5. Pinça 2038 & 630 M€ Crédito",
      "6. Cadastro Cego (Art. 529.º)",
      "7. Zero Euros: 125 € vs 285 k€",
      "8. Evicção CNRS & Mito Quebrado",
      "9. Contra-Ataque & 5 Leis (74 M€)"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : NÚMEROS EXATOS DO DESAPOSSAMENTO TERRITORIAL",
    m1Label: "Imóveis em SCI (Fisco 2026)",
    m1Val: "37.799 bens",
    m1Sub: "12.912 SIREN em 324 / 360 municípios (90%)",
    m2Label: "Terrenos Nus (Cód. 6540)",
    m2Val: "9.473,8 ha",
    m2Sub: "21.498 parcelas (346,1 ha urbanizáveis)",
    m3Label: "Bastiões Costeiros Fora da Ilha",
    m3Val: "50% – 75%",
    m3Sub: "Zonza 75%, Lumio 69,5%, Pietrosella 66,7%",
    m4Label: "Perda Fiscal Modelizada",
    m4Val: "29,08 M€/ano",
    m4Sub: "290,79 M€ em 10 anos (125 € vs 285.000 €)",
    plainTitle: "Em claro para a sua família:",
    plainBody: "O que atinge a sua aldeia não é um simples truque fiscal. Quando uma casa entra numa sociedade imobiliária (SCI) registada em Paris, Lyon ou Luxemburgo, sai silenciosamente do mercado habitacional corso. Cada revenda seguinte faz-se fora da ilha através de quotas societárias: <strong>nada muda no cadastro, o autarca não pode preferir e a Córsega recebe 0 € de imposto</strong>, enquanto os preços sobem até <strong>9.200 €/m² em Bonifacio</strong> face a um rendimento mediano local de <strong>20.500 €/ano</strong>.",
    forensicHeader: "⚖️ PRATELEIRA FORENSE : PROVAS SELADAS E BASES LEGAIS OPONÍVEIS",
    forensicBadge: "NORMA ISO/IEC 27037 SELADA",
    f1Top: "Fisco 2026 e Registo Comercial",
    f1Mid: "PM_26_B + NB × 1.860 SIREN RNE",
    f1Sub: "37.799 edifícios + 21.498 parcelas (6540) + 22 entidades estrangeiras.",
    f2Top: "Código Civil e Decreto 55-22",
    f2Mid: "Art. 529.º C. civ. & Arts. 28-30",
    f2Sub: "Quotas móveis: zero registo predial, preferência contornada.",
    f3Top: "INSEE n.º 65, CNRS LISA & TJUE",
    f3Mid: "74% Parque Multiproprietário",
    f3Sub: "40% titulares fora da Córsega; escudo TJUE Cali Apartments (2020).",
    ch1Title: "1. Fevereiro, 19h30: As Portadas Fechadas de Uma Aldeia Sem Habitantes",
    ch1Paras: [
      "Fevereiro na Córsega. 19 horas e 30. Em Lumio, diante do golfo de Calvi, ou nas encostas de Sainte-Lucie-de-Porto-Vecchio, o vento varre ruas impecáveis onde brilha apenas uma janela em cada dez.",
      "As piscinas estão cobertas por lonas de inverno. As caixas de correio permanecem vazias de outubro a maio — ou ostentam o nome de uma SCI sediada a setecentos quilómetros, em Paris. Poucos quilómetros para o interior, uma enfermeira, um pedreiro e um jovem bombeiro procuram há dezoito meses uma casa para arrendar todo o ano.",
      "Nas montras das agências da costa os preços marcam <strong>6.900 €</strong>, <strong>7.800 €</strong> e <strong>9.200 €/m²</strong>. Contudo, ao abrir os mapas do fisco, vivendas inteiras mudam de ocupantes sem que <strong>qualquer escritura seja inscrita na conservatória predial</strong>, sem direito de preferência municipal e com <strong>zero euros nos cofres locais</strong>.",
      "O silêncio não resulta da falta de registos. A L'OCHJU descarregou todos os ficheiros brutos da DGFiP (2026 para 2A e 2B) e auditou cada parcela, edifício e número SIREN."
    ],
    ch2Title: "2. Radiografia Integral dos 360 Municípios: 37.799 Imóveis e 9.473,8 Hectares",
    ch2Intro: "Eis os números exatos dos quatro ficheiros nacionais da DGFiP para 2026 (PM_26_B_2A0, PM_26_B_2B0, PM_26_NB_2A0, PM_26_NB_2B0), filtrados pelo código jurídico <strong>6540 — Sociedade Civil Imobiliária (SCI)</strong>.",
    balHeader: "📊 BALANÇO EXAUSTIVO DGFiP 2026 — CÓDIGO JURÍDICO 6540 (SCI) NA CÓRSEGA",
    balBadge: "Ficheiros brutos 2A + 2B",
    b1Title: "1. Parque Edificado (PM_26_B)",
    b1Val: "37.799 imóveis",
    b1Rows: [
      ["• Municípios abrangidos:", "324 / 360 (90,0%)"],
      ["• Sociedades (SIREN) únicas:", "12.912 entidades"],
      ["• Quota nas pessoas coletivas:", "36,6% (de 103.171)"],
      ["• Repartição 2A / 2B:", "18.666 (2A) · 19.133 (2B)"]
    ],
    b2Title: "2. Parcelas Não Edificadas (PM_26_NB)",
    b2Val: "9.473,8 hectares",
    b2Rows: [
      ["• Parcelas cadastrais únicas:", "21.498 (326 / 360 mun.)"],
      ["• Sociedades (SIREN) de terrenos:", "8.147 entidades"],
      ["• Terrenos para construção (AB):", "1.912 parcelas (346,1 ha)"],
      ["• Repartição 2A / 2B:", "5.910,6 ha (2A) · 3.563,1 ha (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">Nota ISO 27037:</strong> Nem todas as SCI (código <strong class=\"text-amber-300\">6540</strong>) contêm a sigla «SCI» no nome comercial: o filtro nominal isolava <strong>6.433 parcelas (3.326,1 ha)</strong> na amostra inicial (Peça 03), enquanto o apuramento completo do código <strong class=\"text-amber-300\">6540</strong> soma <strong>21.498 parcelas e 9.473,8 hectares</strong> (<strong>8.720,7 ha</strong> excluindo solos edificados).",
    ch2Mid: "Por comparação com a população permanente, <strong>Bastia</strong> (46.867 hab.) soma 3.231 unidades SCI — <strong>6,9 por 100 hab.</strong>, e <strong>Ajaccio</strong> (76.320 hab.) soma <strong>8,6 por 100</strong>. Nas zonas balneares o rácio dispara:",
    tblCols: ["INSEE", "Município", "População (INSEE)", "Imóveis SCI (6540)", "Bens SCI / 100 hab.", "Terrenos Nus (ha)"],
    tblNoteRes: "hab.",
    tblSirenWord: "SIREN",
    tblUnitWord: "bens",
    ch2Post: "Em <strong>Lumio</strong> há mais de um imóvel em SCI por cada três habitantes (<strong>37,3 por 100 hab.</strong>) — mais de <strong>cinco vezes a densidade de Bastia</strong>. Somam-se ainda <strong>1.912 lotes para construção (346,1 ha)</strong> e vastas reservas costeiras (1.088,0 ha em Sartène, 767,7 ha em Ajaccio, 592,1 ha em Bonifacio, 340,6 ha em Porto-Vecchio, 288,0 ha em Zonza).",
    ch2Attr: "Fontes: Dados Cadastro DGFiP — Extração e cartografia realizadas através da plataforma cidadã Bufitonu.fr.",
    ch3Title: "3. Auditoria de 1.860 SIREN: A Fratura de 5,7% a 75,0% Entre Cidades e Litoral",
    ch3Intro: "A L'OCHJU cruzou <strong>1.860 SIREN de SCI</strong> em 12 municípios com o <strong>Registo Nacional de Empresas (RNE / INPI)</strong>. Em 1.548 sociedades qualificadas a fratura vai de 1 para 13:",
    barHeader: "📊 QUOTA DE SCI DOMICILIADAS FORA DA CÓRSEGA (DGFiP 2026 × RNE)",
    barBadge: "1.860 SIREN / 1.548 QUALIFICADAS",
    offIslandWord: "fora da Córsega",
    ch3Post: [
      "Em <strong>Bastia (5,7%)</strong> e <strong>Corte (13,1%)</strong> a detenção é maioritariamente local. Nos bastiões costeiros — <strong>Zonza 75,0%, Lumio 69,5%, Pietrosella 66,7%, Grosseto-Prugna 61,7%, Porto-Vecchio 54,9%, Calvi 50,3%, Bonifacio 50,0%</strong> — metade a três quartos são geridos fora da ilha.",
      "Este valor é um mínimo absoluto: uma SCI com caixa postal local cujo capital pertença a uma holding parisiense ou luxemburguesa conta ainda como local no primeiro filtro."
    ],
    ch4Title: "4. Polos de Domiciliação em Paris e 22 Entidades Estrangeiras",
    ch4Intro: "Os registos RNE e DGFiP 2026 expõem três polos de domiciliação exterior:",
    slappNote: "Nota anti-SLAPP: as entidades anonimizadas (SCI I.S., SCI L.C., SCI B.P., SCI M.F., Sociedade J.A. GmbH) ilustram exclusivamente moradas públicas extraídas dos registos INPI, DGFiP, BODACC e IGN (Peça 03), sem imputar infrações fiscais individuais.",
    hubHeader: "🏢 OS 3 POLOS DE DOMICILIAÇÃO EXTERIOR (RNE & DGFiP 2026)",
    hubSub: "Moradas empresariais parisienses e entidades estrangeiras no litoral",
    hubCards: [
      { tag: "Polo 1 · Paris 8.º", code: "75008", title: "122 AV. DES CHAMPS-ÉLYSÉES", sub: "37 sociedades ativas NAF 68.20B numa única morada", k1: "Alvos corsos:", v1: "Sanguinaires / Costa Sul", k2: "Exemplos:", v2: "SCI I.S. · SCI L.C." },
      { tag: "Polo 2 · Paris 16.º", code: "75016", title: "15 AV. VICTOR HUGO", sub: "117 sociedades ativas NAF 68.20B numa única morada", k1: "Alvos corsos:", v1: "Porticcio / Bonifacio", k2: "Exemplos:", v2: "SCI B.P. · SCI M.F. (15 ha)" },
      { tag: "Polo 3 · Estrangeiro", code: "LU / CH / UK / DE", title: "22 ENTIDADES ESTRANGEIRAS", sub: "Detetadas na base DGFiP 2026 (prefixo U / direito estrangeiro)", k1: "Alvos corsos:", v1: "Lumio / Bonifacio / PV", k2: "Exemplos:", v2: "J.A. GmbH (14) · Trust Lugano" }
    ],
    ignBar: "PARCELAS CADASTRAIS IGN VERIFICADAS: <strong class=\"text-amber-400\">2A041 0L 1017 (Sperone, 3.481 m²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (Palombaggia, 5.120 m²)</strong>",
    ignRight: "Dados IGN apicarto",
    ch4ListTitle: "Concentração, transferência de sede e presença estrangeira:",
    ch4Bullets: [
      "<strong>154 SCI ativas em duas moradas parisienses:</strong> 37 no 122 Champs-Élysées e 117 no 15 Victor Hugo, ligando alojamento turístico sazonal (SCI B.P.) a promotores parisienses.",
      "<strong>Transferência pós-criação:</strong> empresas com nomes corsos como SCI M.F. (15,0 hectares em Bonifacio) ou SCI L.C. transferiram a sede para Paris.",
      "<strong>22 entidades estrangeiras em 2026:</strong> Sociedade J.A. GmbH (14 unidades em Lumio), B.E. Limited britânica (3 em Lumio), Trust I. Lugano e J. Luxembourg S.A. em Porto-Vecchio, 6 Limited britânicas em Bonifacio e 1 Limited em Centuri. Na amostra RNE (Peça 03), 5/5 «Sperone», 5/5 «Sanguinaires» e 5/5 «Lumio» ficam fora da Córsega."
    ],
    ch5Title: "5. A Pinça Sistémica: Bomba Sucessória de 2038 e 630 M€ Desviados",
    ch5Intro: "As SCI externas atuam em conjunto com duas outras frentes documentadas:",
    bridgeCards: [
      { tag: "🔗 LIGAÇÃO — INVESTIGAÇÃO L'OCHJU N.º 02", title: "A Bomba Fundiária de 1 de Janeiro de 2038 (290.000 Parcelas)", body: "36% das parcelas corsas (~290.000 prédios) permanecem em indivisão sem título. A 1 de janeiro de 2038 termina a redução de 50%, aplicando impostos sucessórios de 45% a 60% e forçando vendas urgentes a capitais líquidos: SCI e promotores externos.", cta: "Ler Investigação 02 →", href: "/pt/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 LIGAÇÃO — INVESTIGAÇÃO L'OCHJU N.º 22", title: "630 Milhões de Euros Canalizados para Especulação", body: "Enquanto famílias e artesãos enfrentam 38% de recusa de crédito e um rácio real de 59,97%, os bancos financiam 630 milhões de euros em residências secundárias e SCI costeiras com a própria poupança da ilha.", cta: "Ler Investigação 22 →", href: "/pt/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. O Cadastro Cego: Três Leis Que Apagam a Venda no Município",
    ch6Intro: "Como muda uma propriedade de mãos sem deixar rasto na câmara?",
    ch6Items: [
      "<strong>Imóvel disfarçado de bem móvel (Art. 529.º Código Civil):</strong> a lei francesa classifica quotas de SCI como <em>bens móveis</em> como um automóvel.",
      "<strong>Isenção total de registo predial (Decreto 55-22, Arts. 28-30):</strong> apenas direitos reais imóveis são registados. O nome da SCI no cadastro nunca muda e o autarca fica cego.",
      "<strong>Contorno da preferência urbana (Art. L. 213-1-1) e SAFER:</strong> fracionamento 49%/51% ou venda na holding mãe em Paris/Luxemburgo neutralizam a preferência; casas de lazer ficam excluídas da lei agrícola Sempastous (2021)."
    ],
    flowHeader: "🔬 Cadeia de Opacidade L'OCHJU: Da Holding ao Silêncio Municipal",
    flowBadge: "4 Camadas Acumuladas",
    flowSteps: [
      { step: "Nível 1 · Comprador", title: "Paris / Lyon / Offshore", desc: "Contrato privado ou venda de holding", foot: "Zero viagens à Córsega" },
      { step: "Nível 2 · Ecrã", title: "Art. 529.º Cód. Civil", desc: "Quotas SCI = «bens móveis»", foot: "Sem escritura predial" },
      { step: "Nível 3 · Cadastro Cego", title: "Decreto 55-22 (Art. 28)", desc: "Nome SCI inalterado no SPF", foot: "Preferência anulada" },
      { step: "Nível 4 · Cofres Vazios", title: "Art. 730 bis CGI", desc: "Empréstimo interno a taxa fixa de 125 €", foot: "0 € para a Córsega" }
    ],
    ch7Title: "7. Dupla Punição Fiscal: 125 € em Vez de 285.000 € (~29 M€/ano)",
    ch7Intro: "Numa escritura notarial de 5.000.000 €, a Córcega (4,50%) e o município (1,20%) recebem <strong>285.000 €</strong>. Na venda de quotas de SCI:",
    ch7Bullets: [
      "O imposto de 5% (Art. 726 I 2° CGI) vai na íntegra para Paris (0 € à Córsega).",
      "Ao ceder em separado o empréstimo interno de 4.850.000 € (+ 150.000 € de quotas), o crédito paga apenas <strong>125 €</strong> fixos (Art. 730 bis CGI)."
    ],
    ch7PreSvg: "Comparação exata numa moradia costeira de 5.000.000 €:",
    svgAria: "Comparação visual entre escritura notarial e venda por quotas de SCI",
    svgLeftTop1: "VENDA POR ESCRITURA",
    svgLeftBot1: "Moradia de 5.000.000 €",
    svgMidTop1: "CADASTRO ATUALIZADO",
    svgMidBot1: "Município informado",
    svgRightTop: "COFRES CORSOS",
    svgLeftTop2: "QUOTAS SCI + DÍVIDA",
    svgLeftBot2: "150 k€ quotas + 4,85 M€ dívida",
    svgMidTop2: "CADASTRO INALTERADO",
    svgMidBot2: "Município nada vê",
    svgRightBotNote: "(7.625 € retidos por Paris)",
    taxCols: ["Rubrica Fiscal", "Venda Notarial Direta", "Quotas SCI (+ Empréstimo)", "Impacto Local"],
    taxRows: [
      ["Valor da moradia", "5.000.000 €", "5.000.000 € (150 k€ + 4,85 M€)", "Mesmo imóvel"],
      ["Coletividade da Córcega (4,50%)", "225.000 €", "0 €", "-225.000 €"],
      ["Município (1,20%)", "60.000 €", "0 €", "-60.000 €"],
      ["Imposto Estado 5% (Art. 726 I 2°)", "Não aplicável", "7.500 € (retidos por Paris)", "0 € à Córcega"],
      ["Taxa fixa dívida (Art. 730 bis)", "Nenhuma", "125 € (retidos por Paris)", "0 € à Córcega"],
      ["TOTAL PAGO À CÓRSEGA", "285.000 €", "0 €", "-100% local"]
    ],
    taxFootnote: "Nota: o Estado central cobra 7.500 € + 125 € (7.625 €), mas nem um cêntimo é devolvido à ilha.",
    econTitle: "Os 3 patamares do prejuízo fiscal modelizado: 29,08 M€/ano (290,79 M€ em 10 anos)",
    econIntro: "A modelização econométrica (Peça 02) estima uma perda anual de <strong>29,079 M€/ano</strong>:",
    econItems: [
      "<strong>Evasão de impostos de transmissão (DMTO) — 11,115 M€/ano:</strong> em 650 M€/ano de segmento costeiro (30% via quotas = 195 M€), os 5,70% locais retêm 8,775 M€ da Coletividade e 2,340 M€ dos municípios.",
      "<strong>Fuga na taxa turística (Art. L. 2333-26 CGCT) — 9,464 M€/ano:</strong> em 5.200 moradias em SCI (2.800 €/época × 65% fuga).",
      "<strong>IVA para-hoteleiro recuperado (Art. 261 D 4° CGI) — 8,50 M€/ano:</strong> reembolso de 20% de IVA em obras de luxo (~145 fogos familiares perdidos por ano)."
    ],
    econPost: "",
    ch8Title: "8. Evicção Matemática (CNRS e INSEE) — e Fim do Cliché «Comprador Estrangeiro»",
    ch8Intro: "O <strong>CNRS / Universidade da Córsega (UMR LISA, 2021)</strong> e o <strong>INSEE (Analyses n.º 65, fev. 2026)</strong> comprovam o <em>Massive Price Gap</em>:",
    gapHeader: "📐 FRATURA SOCIAL CERTIFICADA (PEÇAS 01 E 04)",
    gapCards: [
      { label: "Rendimento mediano corso", val: "20.500 €/ano", sub: "18,3% pobreza (recorde em França)" },
      { label: "Gestores SCI costeiras", val: "> 145.000 €/ano", sub: "Poder de compra 7× (CNRS)" },
      { label: "Multiproprietários", val: "50% do total", sub: "Detêm 74% do parque privado" },
      { label: "Subida Costeira (5 anos)", val: "+41% a +61%", sub: "Bonifacio 9.200 €/m² · PV 7.800 €/m²" }
    ],
    ch8Post: [
      "Com 3.400 € líquidos/mês, um casal trabalhador corso financia cerca de 220.000 €–250.000 € — apenas 27–35 m² no litoral. A escola fecha no inverno e os ativos são empurrados 30 km para o interior."
    ],
    clicheQuote: "<strong>Contra o cliché xenófobo:</strong> apesar das 22 empresas estrangeiras na base DGFiP, mais de <strong>80%</strong> dos sócios por trás das SCI costeiras reside fiscalmente em França continental. Toda a reforma assenta estritamente na <strong>residência fiscal efetiva</strong>.",
    ch9Title: "9. Plano de Reconquista (40% Solução): Ação Autárquica Imediata e 5 Leis (74 M€/ano)",
    ch9Intro: "A sua única força era a sombra. Nem o direito europeu nem a construção local se opõem à recuperação das aldeias.",
    shieldTitle: "🛡️ DUPLO ESCUDO JURÍDICO E ECONÓMICO",
    shields: [
      { title: "1. Escudo Europeu (TJUE Cali Apartments, 2020)", body: "Baseado exclusivamente na residência fiscal efetiva (Art. 4 B CGI) contra a escassez habitacional, validado pelo Tribunal de Justiça da UE (C-724/18) e pela lei francesa Le Meur (2024)." },
      { title: "2. Escudo Construção Local (3.700 Fogos / 10 anos)", body: "Somando 29,08 M€/ano recuperados e 45 M€/ano de sobretaxa desbloqueiam-se 74,08 M€/ano para ~370 habitações permanentes anuais em propriedade fundiária solidária (BRS): trabalho garantido 12 meses por ano para pedreiros e artesãos corsos." }
    ],
    trackATitle: "Nível A — O que os Presidentes de Câmara podem fazer amanhã",
    trackAItems: [
      "Ativar Preferência Urbana Reforçada (DPUR) e Zonas ZAD com a agência EPFC / OFC para retirar solos da especulação via BRS.",
      "Cruzar matrizes municipais de SCI com o registo turístico para denunciar à DGFiP fugas à taxa turística e IVA Art. 261 D 4°.",
      "Aplicar o agravamento máximo (+60%) sobre residências secundárias (Art. 1407 ter CGI), incluindo imóveis societários."
    ],
    trackBTitle: "Nível B — As 5 Leis Soberanas de 74,08 M€/ano",
    trackBItems: [
      "<strong>1. Cadastro em 15 dias (Decreto 55-22):</strong> registo obrigatório ao SPF em 15 dias sob pena de multa de 500 €/dia.",
      "<strong>2. Preferência a partir de 1% (Art. L. 213-1-1):</strong> eliminar o fracionamento 49%/51% ativando preferência municipal e SAFER desde 1% das quotas.",
      "<strong>3. Transparência a 10% sob nulidade (Art. L. 561-46 CMF):</strong> declaração obrigatória de domicílio fiscal desde 10% até às holdings mães, com nulidade automática.",
      "<strong>4. Sobretaxa +200% em residências secundárias societárias (45 M€/ano):</strong> sem 5 anos de residência fiscal na Córsega, 100% afeta ao BRS.",
      "<strong>5. Tributação sobre o valor bruto (29,08 M€/ano):</strong> proibir dedução de empréstimos internos e entregar os 5,70% à Córcega (4,50%) e municípios (1,20%)."
    ],
    radarLead: "Utilize já o Radar Interativo dos 360 Municípios abaixo para extrair os números DGFiP 2026 da sua vila e copiar a questão escrita para a assembleia municipal.",
    triptyqueTag: "⚡ ARSENAL DE EMANCIPAÇÃO CIDADÃ — O TRÍPTICO LEGAL",
    triptyqueTitle: "Os Factos Estão Selados. Descarregue as Suas Munições Legais.",
    triptyqueSub: "A L'OCHJU não apresenta queixas diretas: reúne e sela as provas sob SHA-256 para as colocar nas mãos dos cidadãos, autarcas e associações.",
    tripCards: [
      { badge: "Artigo 40.º CPP", title: "Formulário Judicial Cidadão", desc: "Minuta para participar ao Ministério Público Financeiro, Fisco e Tribunal de Contas os empréstimos internos fictícios e IVA hoteleiro.", cta: "Consultar →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "Interpelar Eleitos", title: "Nota de Interpelação Parlamentar", desc: "As 5 leis prontas a votar: cadastro em 15 dias, preferência 1%, nulidade RBE 10% e sobretaxa 200% BRS.", cta: "Consultar →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "Consórcios ICIJ", title: "Kit de Imprensa Investigativa", desc: "Dossiê para jornalistas: matriz DGFiP 2026 em 360 municípios, polos parisienses, 22 offshores e protocolo de auditoria.", cta: "Consultar →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "O conhecimento partilhado é o nosso contrapoder. L'OCHJU é o olhar que já não se desvia.",
    authorSig: "— Célula de Investigação L'OCHJU"
  },
  ru: {
    badgeTitle: "РАСШИРЕННОЕ И ЗАПЕЧАТАННОЕ РАССЛЕДОВАНИЕ — НОЯБРЬ 2026",
    badgeSub: "Полная выгрузка 4 налоговых баз DGFiP 2026 (здания PM_26_B и участки PM_26_NB 2A/2B, код 6540), сверенная с реестром RNE по 1 860 SIREN и ценами DVF по 360 коммунам.",
    badgeRightTop: "● ПРОВЕРЕНО 360 КОММУН",
    badgeRightSub: "СТАНДАРТ ISO/IEC 27037",
    roadmapTitle: "🧭 МАРШРУТ РАССЛЕДОВАНИЯ · 9 ЗАПЕЧАТАННЫХ ГЛАВ",
    roadmapSub: "Полный аудит 2A + 2B",
    chapters: [
      "1. Февраль, 19:30: Закрытые ставни",
      "2. Рентген 360 коммун",
      "3. Аудит 1 860 SIREN (75%)",
      "4. Парижские узлы и 22 офшора",
      "5. Ловушка 2038 и 630 млн €",
      "6. Слепой кадастр (ст. 529)",
      "7. Ноль евро: 125 € vs 285 тыс. €",
      "8. Вытеснение CNRS и разбор мифа",
      "9. Контрудар и 5 законов (74 млн €)"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : ТОЧНЫЕ ЦИФРЫ ТЕРРИТОРИАЛЬНОГО ВЫТЕСНЕНИЯ",
    m1Label: "Здания в SCI (ФНС 2026)",
    m1Val: "37 799 ед.",
    m1Sub: "12 912 компаний в 324 / 360 коммунах (90%)",
    m2Label: "Пустые земли (код 6540)",
    m2Val: "9 473,8 га",
    m2Sub: "21 498 участков (346,1 га под застройку)",
    m3Label: "Прибрежные бастионы вне острова",
    m3Val: "50% – 75%",
    m3Sub: "Дзондза 75%, Люмио 69,5%, Пьетрозелла 66,7%",
    m4Label: "Оценка потерь налогов",
    m4Val: "29,08 млн €/г",
    m4Sub: "290,79 млн € за 10 лет (125 € vs 285 000 €)",
    plainTitle: "Простыми словами для вашей семьи:",
    plainBody: "Происходящее в вашей коммуне — не мелкая налоговая уловка. Как только дом переходит на баланс компании недвижимости (SCI) с регистрацией в Париже, Лионе или Люксембурге, он навсегда исчезает с корсиканского рынка жилья. Все последующие перепродажи идут за пределами острова в виде долей компании: <strong>в кадастре не меняется ни одна строка, мэр не может применить право выкупа, Корсика получает 0 € налогов</strong>, а цены доходят до <strong>9 200 €/м² в Бонифачо</strong> при медианном доходе местных жителей <strong>20 500 € в год</strong>.",
    forensicHeader: "⚖️ ФОРЕНЗИК-ПОЛКА : ЗАПЕЧАТАННЫЕ ДОКАЗАТЕЛЬСТВА И ПРАВОВЫЕ НОРМЫ",
    forensicBadge: "СТАНДАРТ ISO/IEC 27037",
    f1Top: "ФНС 2026 и Реестр предприятий",
    f1Mid: "PM_26_B + NB × 1 860 SIREN RNE",
    f1Sub: "37 799 зданий + 21 498 участков (6540) + 22 иностранные фирмы.",
    f2Top: "Гражданский кодекс и Декрет 55-22",
    f2Mid: "Ст. 529 ГК и ст. 28-30",
    f2Sub: "Доли как движимость: ноль записей в кадастре, обход права выкупа.",
    f3Top: "INSEE № 65, CNRS LISA и Суд ЕС",
    f3Mid: "74% фонд мультисобственников",
    f3Sub: "40% владельцев вне Корсики; защита Суда ЕС Cali Apartments (2020).",
    ch1Title: "1. Февраль, 19:30: Закрытые ставни деревни без постоянных жителей",
    ch1Paras: [
      "Февраль на Корсике. 19 часов 30 минут. В Люмио напротив залива Кальви или на склонах Сент-Люси-де-Порто-Веккио ветер метет по вымощенным улочкам, где светится едва ли одно окно из десяти.",
      "Переливные бассейны накрыты зимним брезентом. Почтовые ящики пустуют с октября по май — либо на них указаны названия компаний SCI, чьи штаб-квартиры расположены за семьсот километров, в 8-м или 16-м округах Парижа. А в нескольких километрах вглубь острова медсестра, каменщик и пожарный по полтора года не могут снять жилье на круглый год.",
      "На витринах агентств стоят цены <strong>6 900 €</strong>, <strong>7 800 €</strong>, <strong>9 200 € за квадратный метр</strong>. Но когда мэр открывает кадастровые сводки, целые виллы сменили хозяев без единой записи о сделке в земельном реестре и с <strong>нулем евро в местном бюджете</strong>.",
      "L'OCHJU скачала полные исходные файлы Главного управления государственных финансов (DGFiP, состояние 2026 для 2A и 2B) и проверила каждый участок, здание и номер SIREN."
    ],
    ch2Title: "2. Полный рентген 360 коммун: 37 799 зданий и 9 473,8 гектара",
    ch2Intro: "Точные показатели четырех официальных национальных файлов DGFiP за 2026 год (PM_26_B_2A0, PM_26_B_2B0, PM_26_NB_2A0, PM_26_NB_2B0) по правовой форме <strong>6540 — SCI</strong>:",
    balHeader: "📊 ПОЛНЫЙ БАЛАНС DGFiP 2026 — КОД 6540 (SCI) НА КОРСИКЕ",
    balBadge: "Исходные базы 2A + 2B",
    b1Title: "1. Застроенный фонд (PM_26_B)",
    b1Val: "37 799 объектов",
    b1Rows: [
      ["• Охват коммун:", "324 / 360 (90,0%)"],
      ["• Уникальных компаний (SIREN):", "12 912 фирм"],
      ["• Доля среди всех юрлиц:", "36,6% (из 103 171)"],
      ["• По департаментам 2A / 2B:", "18 666 (2A) · 19 133 (2B)"]
    ],
    b2Title: "2. Незастроенные участки (PM_26_NB)",
    b2Val: "9 473,8 гектара",
    b2Rows: [
      ["• Уникальных участков:", "21 498 (326 / 360 ком.)"],
      ["• Земельных компаний (SIREN):", "8 147 фирм"],
      ["• Земли под застройку (AB):", "1 912 уч. (346,1 га)"],
      ["• По департаментам 2A / 2B:", "5 910,6 га (2A) · 3 563,1 га (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">Примечание аудита ISO 27037:</strong> В базах DGFiP не каждая SCI (код <strong class=\"text-amber-300\">6540</strong>) содержит слово «SCI» в названии: поиск по слову в названии выделял <strong>6 433 участка (3 326,1 га)</strong> (Док. 03), тогда как полный подсчет по коду <strong class=\"text-amber-300\">6540</strong> фиксирует <strong>21 498 участков и 9 473,8 га</strong> (<strong>8 720,7 га</strong> без уже застроенных участков Sols).",
    ch2Mid: "В пересчете на постоянных жителей: в <strong>Бастии</strong> (46 867 жит.) насчитывается 3 231 объект SCI — <strong>6,9 на 100 жителей</strong>, в <strong>Аяччо</strong> — <strong>8,6 на 100</strong>. На побережье плотность взлетает:",
    tblCols: ["INSEE", "Коммуна", "Население", "Объекты SCI (6540)", "На 100 жит.", "Пустые земли (га)"],
    tblNoteRes: "жит.",
    tblSirenWord: "фирм",
    tblUnitWord: "ед.",
    ch2Post: "В <strong>Люмио</strong> на 100 постоянных жителей приходится <strong>37,3 объекта SCI</strong> — более чем <strong>в пять раз выше, чем в Бастии</strong>. Кроме того, <strong>1 912 участков под застройку (346,1 га)</strong> и крупные резервы (1 088,0 га в Сартене, 767,7 га в Аяччо, 592,1 га в Бонифачо, 340,6 га в Порто-Веккио, 288,0 га в Дзондзе) лежат на балансах этих фирм.",
    ch2Attr: "Источники: Кадастровые данные DGFiP — обработка и картография через гражданскую платформу Bufitonu.fr.",
    ch3Title: "3. Аудит 1 860 SIREN: Разрыв от 5,7% до 75,0% Между Городами и Побережьем",
    ch3Intro: "L'OCHJU проверила <strong>1 860 номеров SIREN</strong> по 12 коммунам в <strong>Национальном реестре предприятий (RNE / INPI)</strong>. Из 1 548 активных фирм разрыв составляет 1 к 13:",
    barHeader: "📊 ДОЛЯ SCI, ЗАРЕГИСТРИРОВАННЫХ ВНЕ КОРСИКИ (DGFiP 2026 × RNE)",
    barBadge: "1 860 SIREN / 1 548 ПРОВЕРЕНО",
    offIslandWord: "вне Корсики",
    ch3Post: [
      "В <strong>Бастии (5,7%)</strong> и <strong>Корте (13,1%)</strong> большинство компаний — местные. На побережье — <strong>Дзондза 75,0%, Люмио 69,5%, Пьетрозелла 66,7%, Гроссето-Прунья 61,7%, Порто-Веккио 54,9%, Кальви 50,3%, Бонифачо 50,0%</strong> — от половины до трех четвертей управляются извне.",
      "Это минимальный порог: компания с корсиканским почтовым адресом, чьи 100% долей принадлежат холдингу в Париже или Люксембурге, при первичной сортировке числится «местной»."
    ],
    ch4Title: "4. Парижские центры регистрации и 22 иностранные компании",
    ch4Intro: "Анализ адресов RNE и баз DGFiP 2026 вскрыл три устойчивых центра внешней регистрации:",
    slappNote: "Юридическая оговорка (anti-SLAPP): анонимизированные обозначения (SCI I.S., SCI L.C., SCI B.P., SCI M.F., Компания J.A. GmbH) иллюстрируют исключительно открытые адреса из государственных реестров INPI, DGFiP, BODACC и IGN (Док. 03) без обвинений в адрес отдельных лиц.",
    hubHeader: "🏢 3 ВНЕОСТРОВНЫХ ЦЕНТРА РЕГИСТРАЦИИ (RNE & DGFiP 2026)",
    hubSub: "Деловые адреса Парижа и иностранные структуры на побережье",
    hubCards: [
      { tag: "Узел 1 · Париж VIII", code: "75008", title: "122 AV. DES CHAMPS-ÉLYSÉES", sub: "37 активных фирм NAF 68.20B по одному адресу", k1: "Фокус на Корсике:", v1: "Сангвинэр / Южный берег", k2: "Примеры:", v2: "SCI I.S. · SCI L.C." },
      { tag: "Узел 2 · Париж XVI", code: "75016", title: "15 AV. VICTOR HUGO", sub: "117 активных фирм NAF 68.20B по одному адресу", k1: "Фокус на Корсике:", v1: "Портиччо / Бонифачо", k2: "Примеры:", v2: "SCI B.P. · SCI M.F. (15 га)" },
      { tag: "Узел 3 · Зарубеж", code: "LU / CH / UK / DE", title: "22 ИНОСТРАННЫЕ ФИРМЫ", sub: "Выявлены в базах DGFiP 2026 (префикс U / иностранное право)", k1: "Фокус на Корсике:", v1: "Люмио / Бонифачо / ПВ", k2: "Примеры:", v2: "J.A. GmbH (14) · Trust Lugano" }
    ],
    ignBar: "КАДАСТРОВЫЕ УЧАСТКИ IGN: <strong class=\"text-amber-400\">2A041 0L 1017 (Спероне, 3 481 м²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (Паломбаджа, 5 120 м²)</strong>",
    ignRight: "Данные IGN apicarto",
    ch4ListTitle: "Кластеры, перевод адресов и офшорное владение:",
    ch4Bullets: [
      "<strong>154 активные SCI на двух парижских адресах:</strong> 37 по адресу Елисейские Поля 122 и 117 на проспекте Виктора Гюго 15, связывая сезонную аренду (SCI B.P.) с девелоперами.",
      "<strong>Перенос штаб-квартиры:</strong> компании с корсиканскими названиями вроде SCI M.F. (15,0 га в Бонифачо) переносили адреса в 16-й или 8-й округа Парижа.",
      "<strong>22 иностранные фирмы в базе 2026:</strong> J.A. GmbH (14 объектов в Люмио), британская B.E. Limited (3 в Люмио), швейцарский траст I. Lugano и J. Luxembourg S.A. в Порто-Веккио, 6 британских Limited в Бонифачо и 1 Limited в Чентури. В выборке RNE (Док. 03) 5 из 5 SCI «Sperone», 5/5 «Sanguinaires» и 5/5 «Lumio» зарегистрированы вне Корсики."
    ],
    ch5Title: "5. Системные клещи: Налоговая бомба 2038 года и 630 млн € кредитов на спекуляции",
    ch5Intro: "Внешние SCI работают в связке с двумя другими механизмами:",
    bridgeCards: [
      { tag: "🔗 СВЯЗКА — РАССЛЕДОВАНИЕ L'OCHJU № 02", title: "Земельная бомба 1 января 2038 года (290 000 участков)", body: "36% участков Корсики (~290 000 наделов) остаются в неоформленной долевой собственности. 1 января 2038 года истекает 50% льгота, возвращая налог на наследство 45%–60% и вынуждая семьи срочно продавать землю внешним SCI.", cta: "Читать Расследование 02 →", href: "/ru/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 СВЯЗКА — РАССЛЕДОВАНИЕ L'OCHJU № 22", title: "630 миллионов евро кредитов на береговую спекуляцию", body: "Пока местные жители получают 38% отказов в ипотеке при коэффициенте трансформации 59,97%, банки направляют 630 млн € на элитную застройку и SCI на побережье за счет сбережений самих корсиканцев.", cta: "Читать Расследование 22 →", href: "/ru/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. Слепой кадастр: Три нормы закона, скрывающие сделку от мэра",
    ch6Intro: "Как недвижимость меняет владельца без единой отметки в муниципалитете?",
    ch6Items: [
      "<strong>Земля как движимость (ст. 529 ГК Франции):</strong> доли SCI считаются <em>движимым имуществом</em> как автомобиль, даже если фирме принадлежит вилла на 5 гектарах у моря.",
      "<strong>Освобождение от земельной регистрации (Декрет 55-22, ст. 28-30):</strong> имя SCI в кадастре остается прежним; мэр юридически ничего не видит.",
      "<strong>Обход права выкупа (ст. L. 213-1-1) и SAFER:</strong> дробление 49% / 51% или продажа материнского холдинга в Париже и Люксембурге полностью отключают муниципальный контроль."
    ],
    flowHeader: "🔬 Цепочка непрозрачности L'OCHJU: от холдинга до молчания мэрии",
    flowBadge: "4 правовых экрана",
    flowSteps: [
      { step: "Уровень 1 · Покупатель", title: "Париж / Лион / Офшор", desc: "Частный договор или продажа материнской фирмы", foot: "Без приезда на Корсику" },
      { step: "Уровень 2 · Экран", title: "Ст. 529 Гражд. кодекса", desc: "Доли SCI = «движимость»", foot: "Нет нотариального акта" },
      { step: "Уровень 3 · Слепой кадастр", title: "Декрет 55-22 (ст. 28)", desc: "Название SCI неизменно в реестре", foot: "Выкуп L. 213-1-1 обнулен" },
      { step: "Уровень 4 · Пустая казна", title: "Ст. 730 bis CGI", desc: "Займ участника под фикс 125 €", foot: "0 € для Корсики" }
    ],
    ch7Title: "7. Двойной налоговый удар: 125 € вместо 285 000 € (~29 млн €/год)",
    ch7Intro: "При прямой сделке на 5 000 000 € Корсика (4,50%) и коммуна (1,20%) получают <strong>285 000 €</strong>. При продаже долей SCI:",
    ch7Bullets: [
      "5% налог по ст. 726 I 2° целиком уходит в Париж (0 € Корсике).",
      "Через выкуп внутреннего займа (4 850 000 € долга + 150 000 € долей) долг облагается сбором <strong>125 €</strong> (ст. 730 bis CGI)."
    ],
    ch7PreSvg: "Точное сравнение на примере виллы стоимостью 5 000 000 €:",
    svgAria: "Визуальное сравнение нотариальной сделки и продажи долей SCI",
    svgLeftTop1: "НОТАРИАЛЬНАЯ СДЕЛКА",
    svgLeftBot1: "Вилла за 5 000 000 €",
    svgMidTop1: "КАДАСТР ОБНОВЛЕН",
    svgMidBot1: "Мэрия уведомлена",
    svgRightTop: "КАЗНА КОРСИКИ",
    svgLeftTop2: "ДОЛИ SCI + ЗАЙМ",
    svgLeftBot2: "150 тыс. доли + 4,85 млн долг",
    svgMidTop2: "КАДАСТР БЕЗ ИЗМЕНЕНИЙ",
    svgMidBot2: "Мэрия ничего не видит",
    svgRightBotNote: "(7 625 € уходят в Париж)",
    taxCols: ["Налоговая статья", "Прямая нотариальная сделка", "Доли SCI (+ Займ участника)", "Итог для острова"],
    taxRows: [
      ["Стоимость виллы", "5 000 000 €", "5 000 000 € (150k + 4,85M)", "Тот же объект"],
      ["Доля Коллективности Корсики (4,50%)", "225 000 €", "0 €", "-225 000 €"],
      ["Доля коммуны (1,20%)", "60 000 €", "0 €", "-60 000 €"],
      ["Госналог 5% (ст. 726 I 2°)", "Не применяется", "7 500 € (в бюджет Франции)", "0 € Корсике"],
      ["Фикс-сбор на займ (ст. 730 bis)", "Нет", "125 € (в бюджет Франции)", "0 € Корсике"],
      ["ИТОГО В БЮДЖЕТ КОРСИКИ", "285 000 €", "0 €", "-100% потерь"]
    ],
    taxFootnote: "Примечание: центральное казначейство в Париже получает 7 500 € + 125 € (7 625 €), но острову не возвращается ни цента.",
    econTitle: "3 уровня годовых налоговых потерь: 29,08 млн €/год (290,79 млн € за 10 лет)",
    econIntro: "Эконометрическая модель (Док. 02) оценивает ежегодный недобор в <strong>29,079 млн €/год</strong>:",
    econItems: [
      "<strong>Уход от пошлин с продаж (DMTO) — 11,115 млн €/год:</strong> с 650 млн €/год берегового сегмента (30% через доли = 195 млн €) 5,70% лишают регион 8,775 млн € и коммуны 2,340 млн €.",
      "<strong>Утечка курортного сбора (ст. L. 2333-26 CGCT) — 9,464 млн €/год:</strong> по 5 200 виллам в SCI (2 800 €/сезон × 65% недосбора).",
      "<strong>Возврат гостиничного НДС 20% (ст. 261 D 4° CGI) — 8,50 млн €/год:</strong> фиктивная квази-отельная эксплуатация (~145 семейных квартир ежегодно)."
    ],
    econPost: "",
    ch8Title: "8. Вытеснение жителей (CNRS и INSEE) — и разоблачение мифа об «иностранцах»",
    ch8Intro: "Исследование <strong>CNRS (UMR LISA, 2021)</strong> и <strong>INSEE (Analyses № 65, фев. 2026)</strong> фиксирует ценовую пропасть:",
    gapHeader: "📐 ПОДТВЕРЖДЕННЫЙ СОЦИАЛЬНЫЙ РАЗРЫВ (ДОК. 01 И 04)",
    gapCards: [
      { label: "Медианный доход на Корсике", val: "20 500 €/год", sub: "18,3% бедности (максимум во Франции)" },
      { label: "Управляющие береговых SCI", val: "> 145 000 €/год", sub: "Доход в 7 раз выше (CNRS)" },
      { label: "Мультисобственники", val: "50% владельцев", sub: "Держат 74% частного жилья" },
      { label: "Рост цен на берегу (5 лет)", val: "+41% – +61%", sub: "Бонифачо 9 200 €/м² · ПВ 7 800 €/м²" }
    ],
    ch8Post: [
      "Молодая корсиканская пара с доходом 3 400 €/мес может занять 220 000 €–250 000 € — этого хватает лишь на 27–35 м² у моря. Зимой в деревнях закрываются школы."
    ],
    clicheQuote: "<strong>Против ксенофобского мифа:</strong> при 22 иностранных фирмах в базе DGFiP свыше <strong>80%</strong> реальных бенефициаров береговых SCI — налоговые резиденты континентальной Франции. Все реформы строятся строго на критерии <strong>налогового резидентства</strong>.",
    ch9Title: "9. План возврата контроля (40% решения): Меры мэров завтра и 5 законов (74 млн €/год)",
    ch9Intro: "Их единственной силой была тень. Ни право ЕС, ни строительный сектор Корсики не препятствуют возврату земель.",
    shieldTitle: "🛡️ ДВОЙНОЙ ПРАВОВОЙ И ЭКОНОМИЧЕСКИЙ ЩИТ",
    shields: [
      { title: "1. Щит Суда ЕС (Cali Apartments, 2020)", body: "Реформы опираются на фактическое налоговое резидентство (ст. 4 B CGI) для борьбы с дефицитом жилья — подход прямо одобрен Судом ЕС (C-724/18) и французским законом Le Meur (2024)." },
      { title: "2. Щит занятости в стройке (3 700 квартир / 10 лет)", body: "Возврат 29,08 млн €/год и целевая надбавка 45 млн €/год дают 74,08 млн €/год на ~370 постоянных квартир ежегодно по модели BRS: стабильная круглогодичная работа для местных строителей и ремесленников." }
    ],
    trackATitle: "Уровень A — Что мэры могут сделать уже завтра",
    trackAItems: [
      "Включить усиленное право выкупа (DPUR) и зоны ZAD совместно с земельным агентством EPFC / OFC для перевода участков в фонд BRS.",
      "Сверить списки SCI с реестрами туристической аренды для передачи в ФНС фактов неуплаты курортного сбора и НДС по ст. 261 D 4°.",
      "Ввести максимальную надбавку +60% на второе жилье (ст. 1407 ter CGI), включая корпоративное."
    ],
    trackBTitle: "Уровень B — 5 суверенных законов (74,08 млн €/год)",
    trackBItems: [
      "<strong>1. Кадастр за 15 дней (Декрет 55-22):</strong> обязательная регистрация любой сделки с долями SCI за 15 дней (штраф 500 €/день).",
      "<strong>2. Право выкупа с 1% долей (ст. L. 213-1-1):</strong> пресечение дробления 49%/51% с первого 1% или смены контроля.",
      "<strong>3. Раскрытие бенефициаров с 10% под угрозой ничтожности (ст. L. 561-46 CMF):</strong> обязательное раскрытие налогового резидентства вплоть до головных холдингов.",
      "<strong>4. Надбавка +200% на корпоративное второе жилье (45 млн €/год):</strong> при отсутствии 5 лет налогового резидентства на Корсике — 100% на жилье BRS.",
      "<strong>5. Налог с полной стоимости (29,08 млн €/год):</strong> запрет вычета внутренних займов и прямое перечисление 5,70% Корсике (4,50%) и коммунам (1,20%)."
    ],
    radarLead: "Используйте интерактивный Радар 360 коммун ниже, чтобы получить данные DGFiP 2026 по своей деревне и скопировать официальный запрос мэру.",
    triptyqueTag: "⚡ ГРАЖДАНСКИЙ АРСЕНАЛ — ЮРИДИЧЕСКИЙ ТРИПТИХ",
    triptyqueTitle: "Факты запечатаны. Скачайте юридические инструменты.",
    triptyqueSub: "L'OCHJU не подает иски от своего имени: ячейка фиксирует доказательства под SHA-256 и передает их гражданам, мэрам и объединениям.",
    tripCards: [
      { badge: "Статья 40 УПК", title: "Гражданское обращение в суд", desc: "Шаблон для обращения в Финансовую прокуратуру, ФНС и Счетную палату по фиктивным займам, НДС и курортному сбору.", cta: "Открыть →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "Запрос депутатам", title: "Законодательная записка", desc: "5 готовых норм: кадастр за 15 дней, выкуп с 1%, ничтожность при 10% RBE и надбавка 200% в фонд BRS.", cta: "Открыть →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "Для прессы и ICIJ", title: "Пресс-кит расследования", desc: "Пакет для журналистов: база 360 коммун DGFiP 2026, парижские адреса, 22 офшора и методика проверки.", cta: "Открыть →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "Общее знание — наш противовес. L'OCHJU — это взгляд, который больше не отворачивается.",
    authorSig: "— Исследовательская ячейка L'OCHJU"
  },
  zh: {
    badgeTitle: "全面扩展与封存调查 — 2026年11月",
    badgeSub: "全量抽取 2026 年法国税务总局 4 份原始档案（建筑 PM_26_B 与地块 PM_26_NB 2A/2B，法律代码 6540），交叉比对 1,860 家企业 RNE 注册库与 360 市镇 DVF 房价矩阵。",
    badgeRightTop: "● 已审计 360 个市镇",
    badgeRightSub: "ISO/IEC 27037 标准",
    roadmapTitle: "🧭 调查路线图 · 九章封存取证",
    roadmapSub: "2A + 2B 全岛审计",
    chapters: [
      "1. 二月晚上七点半：紧闭的百叶窗",
      "2. 360市镇全景透视",
      "3. 1,860家企业核查 (75%)",
      "4. 巴黎集中地址与22家境外公司",
      "5. 2038陷阱与6.3亿欧信贷",
      "6. 盲区地籍（民法529条）",
      "7. 零税收：125欧替代28.5万欧",
      "8. CNRS学术实证与打破刻板印象",
      "9. 收复村庄五项法案（7408万欧）"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : 土地被剥夺的精确数字",
    m1Label: "SCI 持有房产（2026税局）",
    m1Val: "37,799 处",
    m1Sub: "12,912 家企业分布于 324/360 市镇 (90%)",
    m2Label: "未建土地储备（6540类）",
    m2Val: "9,473.8 公顷",
    m2Sub: "21,498 块土地（含 346.1 公顷可建地）",
    m3Label: "沿海岛外控股比例",
    m3Val: "50% – 75%",
    m3Sub: "宗扎 75%，卢米奥 69.5%，彼得罗塞拉 66.7%",
    m4Label: "地方财政估算年损",
    m4Val: "2,908 万€/年",
    m4Sub: "十年 2.9079 亿€（125 € 替代 28.5 万€）",
    plainTitle: "用最直白的话告诉每个家庭：",
    plainBody: "发生在科西嘉村庄的远不止避税技巧。一旦住宅装入注册在巴黎、里昂或卢森堡的房地产公司 (SCI)，它就从本地常住住房市场中永久消失。随后的每一次转卖都在岛外通过股权交割完成：<strong>市政地籍不更新任何一行，市长无法行使优先购买权，科西嘉地方财政实得 0 欧元</strong>，而海岸房价飙升至<strong>博尼法乔 9,200 €/m²</strong>，本地居民年收入中位数却仅为 <strong>20,500 欧元</strong>。",
    forensicHeader: "⚖️ 取证档案架 : 加密封存证据与可援引法律条文",
    forensicBadge: "ISO/IEC 27037 封存认证",
    f1Top: "2026 税务数据库与企业名录",
    f1Mid: "PM_26_B + NB × 1,860 家 RNE 企业",
    f1Sub: "37,799 处建筑 + 21,498 块土地 (6540) + 22 家境外实体。",
    f2Top: "法国民法典与第 55-22 号法令",
    f2Mid: "第 529 条与第 28-30 条",
    f2Sub: "股权视为动产：零地籍登记，优先购买权被绕开。",
    f3Top: "INSEE 第 65 号、CNRS 与欧盟法院",
    f3Mid: "74% 多套房集中度",
    f3Sub: "40% 产权人在岛外；欧盟法院 Cali Apartments 判例护盾。",
    ch1Title: "1. 二月晚上七点半：没有常住居民的村庄与紧闭百叶窗",
    ch1Paras: [
      "二月的科西嘉，晚上七点半。面对卡尔维海湾的卢米奥，或圣卢西亚-德波尔托韦基奥山坡，海风吹过整洁铺石的街道，十扇窗里亮着灯的不到一扇。",
      "无边泳池盖着蓝色冬罩，十月至五月间邮箱空空如也——或者贴着注册在七百公里外巴黎第八区、第十六区的房地产公司 (SCI) 铭牌。几公里外的内陆，一名医院护士、一名泥瓦工和一名年轻消防员已经找了十八个月全年长租房。",
      "沿海中介橱窗标出 <strong>6,900 €</strong>、<strong>7,800 €</strong>、<strong>9,200 €/m²</strong> 的高价。然而年底市长查阅税务地籍变动表时却发现：整栋别墅换了夏日住客，但<strong>土地登记处没有任何买卖契约记录</strong>，市政厅没收到优先购买通知，<strong>地方财政一分钱产权转让税也没有收到</strong>。",
      "沉默并非缺乏数据。L'OCHJU 直接下载了法国税务总局 (DGFiP) 2026年 2A 与 2B 完整原始档案，逐块地籍、逐栋建筑、逐个 SIREN 编号完成了司法级审计。"
    ],
    ch2Title: "2. 360 市镇全景透视：37,799 处建筑与 9,473.8 公顷土地",
    ch2Intro: "以下是 DGFiP 2026 年四份国家法人地产档案（PM_26_B_2A0、PM_26_B_2B0、PM_26_NB_2A0、PM_26_NB_2B0）严格按法律代码 <strong>6540（SCI）</strong> 统计的精确结果：",
    balHeader: "📊 DGFiP 2026 全量资产负债表 — 科西嘉 6540 类 (SCI)",
    balBadge: "2A + 2B 原始数据",
    b1Title: "1. 已建房产 (PM_26_B)",
    b1Val: "37,799 处",
    b1Rows: [
      ["• 涉及市镇数量：", "324 / 360 (90.0%)"],
      ["• 独立企业 (SIREN)：", "12,912 家公司"],
      ["• 占全部法人房产比例：", "36.6%（总 103,171）"],
      ["• 2A / 2B 分布：", "18,666 (2A) · 19,133 (2B)"]
    ],
    b2Title: "2. 未建土地 (PM_26_NB)",
    b2Val: "9,473.8 公顷",
    b2Rows: [
      ["• 独立地籍地块数：", "21,498（326 / 360 市镇）"],
      ["• 持地企业 (SIREN)：", "8,147 家公司"],
      ["• 其中可建用地 (AB 类)：", "1,912 块（346.1 公顷）"],
      ["• 2A / 2B 分布：", "5,910.6 ha (2A) · 3,563.1 ha (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">ISO 27037 审计说明：</strong>在 DGFiP 原始档案中，并非所有 6540 类 SCI 的商业名称都带有「SCI」字样：按名称过滤的初期样本（证据 03）统计出 <strong>6,433 块地（3,326.1 公顷）</strong>，而按法律代码 <strong class=\"text-amber-300\">6540</strong> 全量汇总的真实总数为 <strong>21,498 块未建地块、9,473.8 公顷</strong>（剔除已建基底后为 <strong>8,720.7 公顷</strong>）。",
    ch2Mid: "若按常住人口计算：<strong>巴斯蒂亚</strong>（46,867人）每百人仅 <strong>6.9</strong> 处 SCI 房产，<strong>阿雅克肖</strong>为 <strong>8.6</strong> 处；而一进入沿海度假区，比例骤然暴涨：",
    tblCols: ["INSEE", "市镇", "常住人口", "SCI 房产 (6540)", "每百人 SCI 房产", "未建土地 (公顷)"],
    tblNoteRes: "人",
    tblSirenWord: "家企业",
    tblUnitWord: "处",
    ch2Post: "在<strong>卢米奥</strong>，平均不到三名常住居民就对应一处 SCI 房产（<strong>每百人 37.3 处</strong>）——密度超过巴斯蒂亚的<strong>五倍</strong>。此外，<strong>1,912 块可建用地（346.1 公顷）</strong>及巨额沿海储备地（萨尔泰讷 1,088.0 ha、阿雅克肖 767.7 ha、博尼法乔 592.1 ha、韦基奥港 340.6 ha、宗扎 288.0 ha）都由这些公司持有。",
    ch2Attr: "来源：DGFiP 地籍数据 — 由公民平台 Bufitonu.fr 提取并制图。",
    ch3Title: "3. 1,860 家企业全量核查：从 5.7% 到 75.0% 的岛内外鸿沟",
    ch3Intro: "L'OCHJU 将 12 个代表性市镇的 <strong>1,860 个 SCI 企业编码</strong>与国家企业登记库 (RNE / INPI) 逐一比对，在 1,548 家存续核验企业中差距高达 13 倍：",
    barHeader: "📊 各市镇注册在科西嘉岛外的 SCI 比例（DGFiP 2026 × RNE）",
    barBadge: "抽取 1,860 家 / 核验 1,548 家",
    offIslandWord: "注册在岛外",
    ch3Post: [
      "在<strong>巴斯蒂亚 (5.7%)</strong> 与<strong>科尔泰 (13.1%)</strong>，九成左右由本土持有；而在沿海重镇——<strong>宗扎 75.0%、卢米奥 69.5%、彼得罗塞拉 66.7%、波尔蒂乔 61.7%、韦基奥港 54.9%、卡尔维 50.3%、博尼法乔 50.0%</strong>——半数至四分之三由岛外操控。",
      "这仍只是统计下限：若一家 SCI 表面保留科西嘉邮箱地址，但 100% 股权由巴黎或卢森堡母公司持有，初筛时仍会显示为「本地」。"
    ],
    ch4Title: "4. 巴黎集中注册中心与 22 家境外法人实体",
    ch4Intro: "追踪 RNE 注册地址与 DGFiP 境外代码，可见三大岛外集散枢纽：",
    slappNote: "反滥诉法律声明：下文匿名代号（SCI I.S.、SCI L.C.、SCI B.P.、SCI M.F.、J.A. GmbH 等）仅用于展示从 INPI、DGFiP、BODACC 与 IGN 官方库提取的公开注册信息（证据 03），不指控任何个体违法。",
    hubHeader: "🏢 三大岛外注册枢纽（RNE & DGFiP 2026）",
    hubSub: "巴黎商务托管地址与沿海现身的境外法人结构",
    hubCards: [
      { tag: "枢纽 1 · 巴黎8区", code: "75008", title: "香榭丽舍大道 122 号", sub: "仅此一址即托管 37 家 NAF 68.20B 活跃房地产公司", k1: "科西嘉目标：", v1: "桑吉内尔 / 南岸", k2: "匿名案例：", v2: "SCI I.S. · SCI L.C." },
      { tag: "枢纽 2 · 巴黎16区", code: "75016", title: "维克多·雨果大道 15 号", sub: "仅此一址即托管 117 家 NAF 68.20B 活跃房地产公司", k1: "科西嘉目标：", v1: "波尔蒂乔 / 博尼法乔", k2: "匿名案例：", v2: "SCI B.P. · SCI M.F. (15 ha)" },
      { tag: "枢纽 3 · 境外", code: "LU / CH / UK / DE", title: "22 家境外注册实体", sub: "DGFiP 2026 数据库直接检出（U 前缀 / 外国法实体）", k1: "科西嘉目标：", v1: "卢米奥 / 博尼法乔 / 韦基奥港", k2: "匿名案例：", v2: "J.A. GmbH (14) · 卢加诺信托" }
    ],
    ignBar: "IGN 已核验地籍块：<strong class=\"text-amber-400\">2A041 0L 1017 (Sperone, 3,481 m²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (Palombaggia, 5,120 m²)</strong>",
    ignRight: "IGN apicarto 数据",
    ch4ListTitle: "产业集群、迁址巴黎与境外控制：",
    ch4Bullets: [
      "<strong>两大巴黎地址集中 154 家活跃 SCI：</strong>香榭丽舍 122 号有 37 家，雨果大道 15 号有 117 家，其中包含将旅游短租 SCI 与开发商关联起来的 10 家公司集群。",
      "<strong>购地后迁址大陆：</strong>如 SCI M.F.（持有博尼法乔 15.0 公顷空地）等顶着科西嘉地名的公司将总部迁至巴黎十六区或八区。",
      "<strong>22 家境外法人实体：</strong>J.A. GmbH（卢米奥 14 处房产）、英国 B.E. Limited（卢米奥 3 处）、瑞士卢加诺信托与卢森堡公司（韦基奥港）、6 家英国 Limited（博尼法乔）及 1 家（桑蒂里）。在证据 03 样本中，5/5「Sperone」、5/5「Sanguinaires」及 5/5「Lumio」公司全数注册在岛外。"
    ],
    ch5Title: "5. 系统性双钳：2038 继承危机与 6.3 亿欧元信贷挪用",
    ch5Intro: "岛外 SCI 正与 L'OCHJU 查实的另两大机制形成联动绞杀：",
    bridgeCards: [
      { tag: "🔗 关联档案 — L'OCHJU 第 02 号调查", title: "2038年1月1日土地炸弹（29万块未确权地块）", body: "全岛 36% 的地籍块（约 29 万块）仍处于百年无产权证的共有状态。2038年1月1日减税到期后将恢复 45%–60% 继承税，迫使继承人在首次丧亲时低价抛售给现金充裕的岛外 SCI。", cta: "阅读第 02 号调查 →", href: "/zh/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 关联档案 — L'OCHJU 第 22 号调查", title: "6.3 亿欧元银行信贷流向海岸投机", body: "当本地年轻家庭与手工业者面临 38% 拒贷率、实际信贷转化率仅 59.97% 时，银行却动用科西嘉储户存款向海岸豪华别墅与 SCI 放贷 6.3 亿欧元，本地储蓄反哺自身被排挤。", cta: "阅读第 22 号调查 →", href: "/zh/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. 盲区地籍：三条法律条款如何让市长看不见买卖",
    ch6Intro: "房产如何在不留市政痕迹的情况下易主？",
    ch6Items: [
      "<strong>不动产伪装成动产（民法典第529条）：</strong>法国法律将 SCI 股权界定为与汽车相同的<em>动产</em>，哪怕公司名下只有一套海滨豪宅。",
      "<strong>豁免土地登记公示（第55-22号法令第28-30条）：</strong>市政地籍上登记的「SCI 名称」保持不变，市长在法律上完全失明。",
      "<strong>绕开优先购买权（L. 213-1-1条）与农地局：</strong>分两年转让 49%/51% 股权，或直接在巴黎/卢森堡转让母公司控股股份，即可彻底避开市政优先购买。"
    ],
    flowHeader: "🔬 L'OCHJU 透明链解构：从母公司到市政沉默",
    flowBadge: "四层叠加屏蔽",
    flowSteps: [
      { step: "第1层 · 实控买家", title: "巴黎 / 里昂 / 离岸", desc: "私下协议或转让母控股公司", foot: "无需踏足科西嘉" },
      { step: "第2层 · 法律屏障", title: "民法典第529条", desc: "SCI 股权 =「动产」", foot: "无不动产公证契约" },
      { step: "第3层 · 盲区地籍", title: "55-22法令第28条", desc: "地籍表公司名称不变", foot: "L. 213-1-1 优先权失效" },
      { step: "第4层 · 空空国库", title: "税法典第730 bis条", desc: "内部股东借款仅征125€定额税", foot: "科西嘉实得 0 €" }
    ],
    ch7Title: "7. 双重财政打击：125 欧元替代 28.5 万欧元（年损约 2,908 万欧元）",
    ch7Intro: "一套 500 万欧元别墅若通过公证过户，科西嘉地方集资 (4.50%) 与市镇 (1.20%) 可收 <strong>285,000 €</strong>。改用 SCI 股权转让：",
    ch7Bullets: [
      "5% 股权转让税（税法典第726条）100% 归属巴黎中央财政，科西嘉得 0 €。",
      "通过拆分为 15 万欧元股权 + 485 万欧元内部股东借款，债权转让仅按第730 bis条缴 <strong>125 €</strong> 固定税。"
    ],
    ch7PreSvg: "500万欧元沿海别墅的两种过户税费对比：",
    svgAria: "公证过户与SCI股权转让财政收益可视化对比",
    svgLeftTop1: "公证处正常过户",
    svgLeftBot1: "5,000,000 € 别墅",
    svgMidTop1: "地籍档案实时更新",
    svgMidBot1: "市政厅获得通知",
    svgRightTop: "科西嘉地方财政",
    svgLeftTop2: "SCI股权 + 内部借款",
    svgLeftBot2: "15万€股权 + 485万€债务",
    svgMidTop2: "地籍档案毫无变化",
    svgMidBot2: "市政厅一无所知",
    svgRightBotNote: "(巴黎中央截留 7,625 €)",
    taxCols: ["税费项目", "公证处直接买卖", "SCI股权+内部借款转让", "对海岛影响"],
    taxRows: [
      ["房产市场估值", "5,000,000 €", "5,000,000 € (15万+485万)", "同一处豪宅"],
      ["科西嘉大区份额 (4.50%)", "225,000 €", "0 €", "-225,000 €"],
      ["市镇份额 (1.20%)", "60,000 €", "0 €", "-60,000 €"],
      ["中央5%股权税 (726条)", "不适用", "7,500 €（巴黎截留）", "科西嘉实得 0 €"],
      ["债权定额税 (730 bis条)", "无", "125 €（巴黎截留）", "科西嘉实得 0 €"],
      ["科西嘉地方财政实收总额", "285,000 €", "0 €", "地方损失 -100%"]
    ],
    taxFootnote: "说明：法国中央财政确实收取了 7,500 € + 125 €（共 7,625 €），但没有一分钱返还给科西嘉或市镇。",
    econTitle: "三年损三项模型精算：每年 2,908 万欧元（十年 2.9079 亿欧元）",
    econIntro: "区别于税局直接台账统计，证据 02 计量模型测算每年流失 <strong>2,907.9 万欧元</strong>：",
    econItems: [
      "<strong>过户税规避 (DMTO) — 1,111.5 万€/年：</strong>在年均 6.5 亿欧海岸高端交易中按 30% 公司化比例（1.95 亿欧），使大区年损 877.5 万€、市镇年损 234 万€。",
      "<strong>市政旅游税流失 (L. 2333-26条) — 946.4 万€/年：</strong>按 5,200 栋 SCI 季节性别墅 × 2,800 €/季 × 65% 漏税率估算。",
      "<strong>准酒店增值税退税滥用 (261 D 4°条) — 850 万€/年：</strong>通过挂名酒店服务套取 20% 装修增值税退税（约合每年流失 145 套本地家庭住房）。"
    ],
    econPost: "",
    ch8Title: "8. 学术实证排挤 (CNRS & INSEE) —— 并粉碎「外国买家」谎言",
    ch8Intro: "<strong>法国国家科研中心 CNRS（2021）</strong>与<strong>国家统计局 INSEE（第65号，2026年2月）</strong>证实了结构性价格鸿沟：",
    gapHeader: "📐 经认证的社会收入断层（证据 01 & 04）",
    gapCards: [
      { label: "科西嘉人中位年收", val: "20,500 €/年", sub: "18.3% 贫困率（本土最高）" },
      { label: "沿海 SCI 管理者年收", val: "> 145,000 €/年", sub: "购买力高出 7 倍 (CNRS)" },
      { label: "多套房业主占比", val: "50% 持有者", sub: "控制全岛 74% 私人住宅" },
      { label: "五年沿海房价涨幅", val: "+41% 至 +61%", sub: "博尼法乔 9,200 €/m²" }
    ],
    ch8Post: [
      "双职工月净收入 3,400 欧元的科西嘉年轻家庭最多贷款 22 万–25 万欧元，仅够买沿海 27–35 平方米。村庄冬季小学关停，劳动者被迫撤退三十公里。"
    ],
    clicheQuote: "<strong>打破排外偏见：</strong>虽然 DGFiP 档案检出 22 家外资企业，但官方名录证明沿海非居民 SCI 背后<strong>超过 80%</strong> 的实际受益人为法国本土（巴黎、里昂、马赛、波尔多）税务居民。一切立法均严格基于<strong>实际税务居住地</strong>。",
    ch9Title: "9. 收复村庄蓝图（40% 方案）：市长立即可为与五项法案（年筹 7,408 万欧）",
    ch9Intro: "对手唯一的力量在于隐藏。无论欧盟法律还是本地建筑业利益，都完全支持收复乡村土地。",
    shieldTitle: "🛡️ 双重法律与经济护盾",
    shields: [
      { title: "1. 欧盟法院护盾 (Cali Apartments, 2020)", body: "全部条款基于实际税务居住地（税法典第 4 B 条）应对住房短缺危机，已获欧盟法院大法庭（C-724/18号案）及 2024 年法国 Le Meur 法案确认合法。" },
      { title: "2. 建筑工匠就业护盾 (十年 3,700 套安居房)", body: "追回每年 2,908 万€漏税外加 4,500 万€定向附加税，可释放每年 7,408 万€建造约 370 套 BRS 永久居民保障房——为本地泥瓦工、电工和水管工带来全年 12 个月稳定订单。" }
    ],
    trackATitle: "第一层 — 市长明天即可动用的权力",
    trackAItems: [
      "联合土地机构 EPFC / OFC 启用强化城市先买权 (DPUR) 与 ZAD 规划区，用 BRS 永久锁定居民用地。",
      "比对市政 SCI 税册与短租备案，向税务总局举报隐瞒旅游税与 261 D 4° 条增值税异常行为。",
      "对包括法人度假别墅在内的全部空置第二套房征收最高 +60% 附加税（1407 ter 条）。"
    ],
    trackBTitle: "第二层 — 年筹 7,408 万欧元的五项主权法案",
    trackBItems: [
      "<strong>1. 15日强制地籍公示（第55-22号法令）：</strong>任何 SCI 股权转让须在 15 日内于土地登记处公示，逾期每日罚 500 欧元。",
      "<strong>2. 1% 股权起算先买权（L. 213-1-1条）：</strong>封堵 49%/51% 拆单漏洞，自 1% 股权变动或母公司控制权变更起触发市政优先购买。",
      "<strong>3. 10% 受益人实名披露否则无效（L. 561-46条）：</strong>追溯巴黎或境外母公司真实税务居住地，隐瞒即交易自动无效。",
      "<strong>4. 岛外法人第二套房 +200% 附加税（4,500 万€/年）：</strong>未满 5 年连续本土税务居住的法人别墅，税收 100% 注入 BRS 建房基金。",
      "<strong>5. 按房产总值计税并全额留归地方（2,908 万€/年）：</strong>禁止扣除内部借款，并将 5.70% 过户税直接返还科西嘉 (4.50%) 与市镇 (1.20%)。"
    ],
    radarLead: "立即使用下方的「360 市镇公民雷达」，检索你所在村庄的 DGFiP 2026 官方数字并一键复制市政议会质询函。",
    triptyqueTag: "⚡ 公民赋权武器库 — 法律三联套件",
    triptyqueTitle: "证据已密封。下载您的合法行动武器。",
    triptyqueSub: "L'OCHJU 从不越位代诉：本小组核验并以 SHA-256 封存公共证据，将其交还给公民、市长与民间团体自主行动。",
    tripCards: [
      { badge: "刑事诉讼法第40条", title: "公民司法举报文书", desc: "面向国家金融检察院、税务总局与审计法院的举报模板，针对虚假内部借款、酒店增值税退税及旅游税漏缴。", cta: "查阅正文 →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "质询民选代表", title: "议会立法质询案", desc: "五项可直接表决的条文：15日地籍公示、1%先买权、10%受益人无效条款与200% BRS建房附加税。", cta: "查阅正文 →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "ICIJ / 媒体记者包", title: "调查新闻记者资料包", desc: "记者与学者原始档案：DGFiP 2026 全岛360市镇矩阵、巴黎空壳地址、22家境外公司及复核协议。", cta: "查阅正文 →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "共享知识就是我们的制衡力量。L'OCHJU 是永不移开的凝视。",
    authorSig: "— L'OCHJU 调查小组"
  },
  ja: {
    badgeTitle: "完全拡張・封緘済み調査 — 2026年11月",
    badgeSub: "フランス国税庁 DGFiP 2026 全4ファイル（建物 PM_26_B・未建築地 PM_26_NB 2A/2B、法人コード 6540）を全数抽出し、企業登記簿 RNE 1,860社および全360自治体 DVF 価格データと照合。",
    badgeRightTop: "● 全360自治体 監査済み",
    badgeRightSub: "ISO/IEC 27037 準拠",
    roadmapTitle: "🧭 調査ロードマップ · 封緘済み9章",
    roadmapSub: "2A + 2B 完全監査",
    chapters: [
      "1. 2月19時30分：閉ざされた鎧戸",
      "2. 360自治体 完全レントゲン",
      "3. 1,860社 RNE監査 (75%)",
      "4. パリ集中住所と外国法人22社",
      "5. 2038年爆弾と6.3億€投機融資",
      "6. 盲目の土地台帳（民法529条）",
      "7. 税収ゼロ：125€対28.5万€",
      "8. CNRS排除実証と外国人神話の崩壊",
      "9. 村を取り戻す5法案（年7,408万€）"
    ],
    shelfTag: "👁️ U SAPÈ CITADINU : 領土収奪の正確な実態データ",
    m1Label: "SCI保有建物（2026年税務）",
    m1Val: "37,799 件",
    m1Sub: "12,912社が 324 / 360 自治体で保有 (90%)",
    m2Label: "未建築地ストック（コード6540）",
    m2Val: "9,473.8 ha",
    m2Sub: "21,498区画（建築可能地 346.1 ha含む）",
    m3Label: "沿岸部の島外支配率",
    m3Val: "50% – 75%",
    m3Sub: "ゾンザ75%、ルミオ69.5%、ピエトロゼッラ66.7%",
    m4Label: "推計年間税収逸失",
    m4Val: "年 2,908万€",
    m4Sub: "10年間で2億9,079万€（125€対28.5万€）",
    plainTitle: "ご家族にとっての分かりやすい意味：",
    plainBody: "あなたの村で起きているのは単なる節税ではありません。住宅がパリやリヨン、ルクセンブルク登記の不動産会社（SCI）に組み込まれると、コルシカの定住住宅市場から静かに消滅します。その後の転売は島外で会社株式の譲渡として行われ、<strong>土地台帳は1行も変わらず、市長は先買権を行使できず、コルシカには1ユーロも移転税が入らず</strong>、価格は地元年収中央値 <strong>20,500 €</strong> に対し <strong>ボニファシオ 9,200 €/m²</strong> まで高騰します。",
    forensicHeader: "⚖️ フォレンジック証拠棚 : 封緘証拠と対抗可能法規",
    forensicBadge: "ISO/IEC 27037 封緘済み",
    f1Top: "2026年税務台帳・企業登記",
    f1Mid: "PM_26_B + NB × 1,860社 RNE",
    f1Sub: "建物37,799件 + 未建築地21,498区画 (6540) + 外国法人22社。",
    f2Top: "民法典・政令第55-22号",
    f2Mid: "民法529条・政令28-30条",
    f2Sub: "株式は動産扱い：登記ゼロ、自治体の先買権を迂回。",
    f3Top: "INSEE 第65号・CNRS・EU司法裁",
    f3Mid: "74% 複数物件集中率",
    f3Sub: "40%が島外所有者；EU司法裁 Cali Apartments 判決の法的盾。",
    ch1Title: "1. 2月午後7時30分：住民のいない村の閉ざされた鎧戸",
    ch1Paras: [
      "2月のコルシカ、午後7時30分。カルヴィ湾を見下ろすルミオやサント＝リュシー＝ド＝ポルト＝ヴェッキオの石畳の路地では、明かりのともる窓は10軒に1軒もありません。",
      "インフィニティプールは冬用の青いシートで覆われ、10月から5月まで郵便受けは空のままか、700キロ離れたパリ8区・16区に本店を置く SCI の社名が貼られています。数キロ内陸では、看護師、熟練左官、若い消防士が18か月間も通年賃貸住宅を探し続けています。",
      "沿岸部の不動産店の窓には <strong>6,900 €</strong>、<strong>7,800 €</strong>、<strong>9,200 €/m²</strong> の値札が並びます。ところが年末に市長が税務当局の台帳更新を開くと、別荘の夏の滞在者が入れ替わっているにもかかわらず、<strong>不動産登記所には売買記録が1件も記載されず</strong>、先買権通知も届かず、<strong>村の予算には移転税が1セントも入っていません</strong>。",
      "データがないわけではありません。L'OCHJU はフランス財務省公共財政総局（DGFiP）の2026年2A・2B生データを完全取得し、1区画・1棟・1社ずつ精密監査を実施しました。"
    ],
    ch2Title: "2. 全360自治体完全レントゲン：37,799物件と9,473.8ヘクタール",
    ch2Intro: "2026年 DGFiP 公式法人資産ファイル4種（PM_26_B_2A0、PM_26_B_2B0、PM_26_NB_2A0、PM_26_NB_2B0）から法人形態コード <strong>6540（SCI）</strong> のみを抽出した厳密な集計結果です：",
    balHeader: "📊 DGFiP 2026 全数バランスシート — コルシカのコード6540 (SCI)",
    balBadge: "2A + 2B 生データ",
    b1Title: "1. 建物資産 (PM_26_B)",
    b1Val: "37,799 物件",
    b1Rows: [
      ["• 対象自治体数：", "324 / 360 (90.0%)"],
      ["• 保有法人 (SIREN) 数：", "12,912 社"],
      ["• 全法人資産に占める比率：", "36.6%（103,171件中）"],
      ["• 2A / 2B 内訳：", "18,666 (2A) · 19,133 (2B)"]
    ],
    b2Title: "2. 未建築地 (PM_26_NB)",
    b2Val: "9,473.8 ヘクタール",
    b2Rows: [
      ["• 一意の地籍区画数：", "21,498（326 / 360 町）"],
      ["• 保有法人 (SIREN) 数：", "8,147 社"],
      ["• うち建築可能地 (AB)：", "1,912 区画 (346.1 ha)"],
      ["• 2A / 2B 内訳：", "5,910.6 ha (2A) · 3,563.1 ha (2B)"]
    ],
    auditNote: "<strong class=\"text-emerald-400\">ISO 27037 監査注記：</strong>DGFiP生データではコード <strong class=\"text-amber-300\">6540</strong> の全SCIが社名に「SCI」を含むわけではありません。社名抽出サンプル（証拠03）の <strong>6,433区画 (3,326.1 ha)</strong> に対し、コード <strong class=\"text-amber-300\">6540</strong> の全数集計では <strong>21,498区画・9,473.8ヘクタール</strong>（既築底地除く実裸地 <strong>8,720.7 ha</strong>）に達します。",
    ch2Mid: "定住人口と比較すると、<strong>バスティア</strong>（46,867人）は住民100人あたり <strong>6.9件</strong>、<strong>アジャクシオ</strong>は <strong>8.6件</strong> ですが、沿岸部では比率が跳ね上がります：",
    tblCols: ["INSEE", "自治体", "定住人口", "SCI建物 (6540)", "100人あたり件数", "未建築地 (ha)"],
    tblNoteRes: "人",
    tblSirenWord: "社",
    tblUnitWord: "件",
    ch2Post: "<strong>ルミオ</strong>では住民3人あたり1件超（<strong>100人あたり 37.3件</strong>）と<strong>バスティアの5倍以上</strong>に達します。さらに <strong>1,912区画の建築可能地 (346.1 ha)</strong> や沿岸の広大な保有地（サルテーヌ 1,088.0 ha、アジャクシオ 767.7 ha、ボニファシオ 592.1 ha、ポルト＝ヴェッキオ 340.6 ha、ゾンザ 288.0 ha）がこれら法人に握られています。",
    ch2Attr: "出典：DGFiP 地籍データ — 市民プラットフォーム Bufitonu.fr により抽出・可視化。",
    ch3Title: "3. 1,860社 RNE監査：歴史都市と沿岸リゾートを結ぶ 5.7% 対 75.0% の断絶",
    ch3Intro: "L'OCHJU は主要12自治体の <strong>1,860社 SIREN</strong> を国立企業登記簿 (RNE / INPI) と照合しました。確認済み1,548社に 1対13 の格差が現れています：",
    barHeader: "📊 自治体別 コルシカ島外登記 SCI の比率（DGFiP 2026 × RNE）",
    barBadge: "1,860社抽出 / 1,548社判定",
    offIslandWord: "島外登記",
    ch3Post: [
      "<strong>バスティア (5.7%)</strong> や <strong>コルテ (13.1%)</strong> では約9割が島内居住者の法人ですが、沿岸部——<strong>ゾンザ 75.0%、ルミオ 69.5%、ピエトロゼッラ 66.7%、ポルティッチョ 61.7%、ポルト＝ヴェッキオ 54.9%、カルヴィ 50.3%、ボニファシオ 50.0%</strong>——では半数から4分の3が島外拠点です。",
      "しかもこれは下限値です。コルシカに名目上の住所を残し、株式の100%をパリやルクセンブルクの親会社が保有するケースは一次判定で地元扱いになるためです。"
    ],
    ch4Title: "4. パリの集中登記拠点と外国籍法人22社の解剖",
    ch4Intro: "RNE所在地とDGFiP外国企業識別から3つの島外拠点が浮かび上がりました：",
    slappNote: "反SLAPP法務注記：以下で匿名表記した企業（SCI I.S.、SCI L.C.、SCI B.P.、SCI M.F.、J.A. GmbH 等）は INPI、DGFiP、BODACC、IGN の公開登記住所の例示であり、個別企業への違法指摘ではありません。",
    hubHeader: "🏢 確認された3つの島外登記ハブ（RNE & DGFiP 2026）",
    hubSub: "パリのビジネス登記集中住所と沿岸部に進出した外国籍法人",
    hubCards: [
      { tag: "拠点1 · パリ8区", code: "75008", title: "シャンゼリゼ通り122番地", sub: "同一住所に37社の活動中不動産会社 (NAF 68.20B) が集中", k1: "主な対象地:", v1: "サンギネール / 南岸", k2: "匿名例:", v2: "SCI I.S. · SCI L.C." },
      { tag: "拠点2 · パリ16区", code: "75016", title: "ヴィクトル・ユーゴー通り15番地", sub: "同一住所に117社の活動中不動産会社 (NAF 68.20B) が集中", k1: "主な対象地:", v1: "ポルティッチョ / ボニファシオ", k2: "匿名例:", v2: "SCI B.P. · SCI M.F. (15 ha)" },
      { tag: "拠点3 · 海外", code: "LU / CH / UK / DE", title: "外国籍法人 22社", sub: "DGFiP 2026 台帳で直接確認（Uコード / 外国法法人）", k1: "主な対象地:", v1: "ルミオ / ボニファシオ / PV", k2: "匿名例:", v2: "J.A. GmbH (14) · ルガノ信託" }
    ],
    ignBar: "検証済み IGN 地籍区画：<strong class=\"text-amber-400\">2A041 0L 1017 (スペローネ 3,481 m²)</strong> · <strong class=\"text-cyan-400\">2A247 BV 0029 (パロンバッジャ 5,120 m²)</strong>",
    ignRight: "IGN apicarto データ",
    ch4ListTitle: "グループ集中・本店移転・外国法人の実態：",
    ch4Bullets: [
      "<strong>パリ2住所だけで154社が稼働：</strong>シャンゼリゼ122番地に37社、ユーゴー通り15番地に117社が集中し、短期観光賃貸 SCI と本土デベロッパーを束ねています。",
      "<strong>設立後の本店移転：</strong>ボニファシオに 15.0 ha を持つ SCI M.F. 等、コルシカ地名を冠しつつパリ16区や8区へ登記を移す例が確認されます。",
      "<strong>2026年台帳の外国籍法人22社：</strong>ドイツ法人 J.A. GmbH（ルミオ14物件）、英国法人 B.E. Limited（ルミオ3物件）、スイス信託 I. Lugano とルクセンブルク法人、ボニファシオの英国 Limited 6社、センチュリの1社。証拠03サンプルでは「Sperone」5/5社、「Sanguinaires」5/5社、「Lumio」5/5社がすべて島外登記です。"
    ],
    ch5Title: "5. 構造的な挟み撃ち：2038年相続爆弾と6.3億€投機融資",
    ch5Intro: "島外 SCI は他の2つの仕組みと連動して地元世帯を追い詰めています：",
    bridgeCards: [
      { tag: "🔗 連携調査 — L'OCHJU 第02号", title: "2038年1月1日 相続地雷（29万区画の共有未登記地）", body: "コルシカ全土の36%（約29万区画）が登記未済の共有状態にあります。2038年に50%税軽減措置が終了すると45%–60%の相続税が課され、相続人が資金力ある島外 SCI へ急遽手放さざるを得なくなります。", cta: "調査02を読む →", href: "/ja/enquetes/02-le-mythe-des-subventions/" },
      { tag: "🔗 連携調査 — L'OCHJU 第22号", title: "投機へ流用された6億3,000万ユーロの銀行融資", body: "地元世帯の融資拒否率が38%、実質貸出変換率が59.97%に留まる一方、銀行は島の預金を原資に6.3億€を沿岸別荘や SCI 融資へ回しています。", cta: "調査22を読む →", href: "/ja/enquetes/22-la-captation-bancaire-et-epargne/" }
    ],
    ch6Title: "6. 盲目の土地台帳：自治体から取引を消す3つの法規",
    ch6Intro: "なぜ不動産が市長に知られずに転売されるのか？",
    ch6Items: [
      "<strong>不動産の動産化（民法529条）：</strong>SCI 株式は法律上自動車と同じ<em>動産</em>扱いとなり、海岸5ヘクタールの別荘でも例外ではありません。",
      "<strong>土地登記の完全免除（政令55-22 第28-30条）：</strong>土地台帳上の会社名は変わらず、市長は取引を一切把握できません。",
      "<strong>先買権（都市計画法 L. 213-1-1条）と農地機関 SAFER の回避：</strong>49%/51% の分割売却やパリ・ルクセンブルクの親会社株式売買により先買権が無力化されます。"
    ],
    flowHeader: "🔬 L'OCHJU 不透明化チェーン：持株会社から自治体の沈黙まで",
    flowBadge: "4重の遮蔽幕",
    flowSteps: [
      { step: "第1層 · 実買主", title: "パリ / リヨン / 海外", desc: "私契約または親会社の株式譲渡", foot: "コルシカ渡航ゼロ" },
      { step: "第2層 · 法的盾", title: "民法529条", desc: "SCI 株式 ＝「動産」", foot: "不動産登記証書なし" },
      { step: "第3層 · 盲目台帳", title: "政令55-22 第28条", desc: "台帳のSCI名義は不変", foot: "先買権の無効化" },
      { step: "第4層 · 空の金庫", title: "税法典730 bis条", desc: "内部貸付を定額125€課税", foot: "コルシカへの税収 0 €" }
    ],
    ch7Title: "7. 二重の税収打撃：28.5万€の代わりに125€（年約2,908万€逸失）",
    ch7Intro: "500万€の別荘を公証人売買すればコルシカ地域（4.50%）と自治体（1.20%）に <strong>285,000 €</strong> が入りますが、SCI 株式取引では：",
    ch7Bullets: [
      "税法726条の5%課税は全額パリ国庫へ（コルシカ 0 €）。",
      "485万€の内部貸付債権を分離譲渡することで税法730 bis条により定額わずか <strong>125 €</strong> 課税となります。"
    ],
    ch7PreSvg: "500万€沿岸別荘の税収比較：",
    svgAria: "通常売買とSCI株式譲渡の視覚的比較",
    svgLeftTop1: "通常の公証売買",
    svgLeftBot1: "5,000,000 € 別荘",
    svgMidTop1: "土地台帳を更新",
    svgMidBot1: "自治体に通知",
    svgRightTop: "コルシカ地方財源",
    svgLeftTop2: "SCI株式＋内部貸付",
    svgLeftBot2: "15万€株式＋485万€債務",
    svgMidTop2: "土地台帳は不変",
    svgMidBot2: "自治体は把握不能",
    svgRightBotNote: "(国庫パリが 7,625 € 徴収)",
    taxCols: ["税目", "通常の公証売買", "SCI株式＋内部貸付譲渡", "地元への影響"],
    taxRows: [
      ["別荘の時価評価", "5,000,000 €", "5,000,000 € (15万+485万)", "同一物件"],
      ["コルシカ地域自治体分 (4.50%)", "225,000 €", "0 €", "-225,000 €"],
      ["市町村分 (1.20%)", "60,000 €", "0 €", "-60,000 €"],
      ["国税5% (税法726条 I 2°)", "対象外", "7,500 €（パリ国庫帰属）", "コルシカ 0 €"],
      ["債権定額税 (税法730 bis条)", "なし", "125 €（パリ国庫帰属）", "コルシカ 0 €"],
      ["コルシカ地方財源 合計受取額", "285,000 €", "0 €", "地域税収 -100%"]
    ],
    taxFootnote: "注記：フランス中央政府は 7,500 € + 125 €（計 7,625 €）を徴収しますが、コルシカへは1セントも還元されません。",
    econTitle: "3層モデルによる年間税収逸失推計：年 2,908万€（10年で2億9,079万€）",
    econIntro: "証拠02の計量経済モデルは以下の3項目で年 <strong>2,907.9万€</strong> の損失を算出しています：",
    econItems: [
      "<strong>移転税逃れ (DMTO) — 年1,111.5万€：</strong>沿岸高級取引年6.5億€のうち30%（1.95億€）が法人株式化され、地域へ877.5万€・市町村へ234万€が未収。",
      "<strong>市町村宿泊税の逸失 (CGCT L. 2333-26条) — 年946.4万€：</strong>SCI保有5,200棟 × 2,800 €/季 × 65%未徴収率。",
      "<strong>準ホテルVAT還付 (税法261 D 4°条) — 年850万€：</strong>形式的ホテル業務による豪華改装費20%消費税還付（年間約145戸の家族向け住宅相当が喪失）。"
    ],
    econPost: "",
    ch8Title: "8. 住民排除の実証（CNRS・INSEE）——「外国人買い手神話」の崩壊",
    ch8Intro: "<strong>CNRS・コルシカ大学（UMR LISA, 2021）</strong>および <strong>INSEE（第65号, 2026年2月）</strong>は決定的な所得格差を示しています：",
    gapHeader: "📐 公的統計が示す所得と価格の断絶（証拠01・04）",
    gapCards: [
      { label: "島内所得中央値", val: "20,500 €/年", sub: "貧困率 18.3%（本土最悪）" },
      { label: "沿岸SCI代表者収入", val: "> 145,000 €/年", sub: "購買力は7倍超 (CNRS)" },
      { label: "複数物件保有者", val: "所有者の 50%", sub: "民間住宅の 74% を寡占" },
      { label: "5年間の沿岸価格高騰", val: "+41% ～ +61%", sub: "ボニファシオ 9,200 €/m²" }
    ],
    ch8Post: [
      "共働きで月手取り3,400€の地元世帯が借りられるのは22万〜25万€程度、沿岸価格ではわずか27〜35 m²しか買えません。冬は小学校が閉鎖され、働き手は内陸へ追いやられています。"
    ],
    clicheQuote: "<strong>排外主義的先入観の否定：</strong>DGFiP 統計に外国法人22社がある一方、島外 SCI 実質所有者の<strong>80%以上</strong>はフランス本土（パリ・リヨン・マルセイユ等）の納税者です。提言はすべて国籍ではなく<strong>実質的納税地</strong>のみに基づきます。",
    ch9Title: "9. 村を取り戻す奪還計画（40%解決策）：首長が明日できることと5法案（年7,408万€）",
    ch9Intro: "彼らの唯一の武器は「闇」でした。EU法も地元建設業の雇用も、住民への土地返還を妨げません。",
    shieldTitle: "🛡️ 法務・経済の二重の盾",
    shields: [
      { title: "1. EU司法裁の盾 (Cali Apartments, 2020)", body: "住宅不足対策として実質的納税地（税法4 B条）のみを基準とするため、EU司法裁判所大法廷（C-724/18）および仏 Le Meur 法（2024年）により完全に適法化されています。" },
      { title: "2. 地元建設業雇用の盾 (10年で3,700戸)", body: "年2,908万€の逸失回復と年4,500万€の目的税で年7,408万€を確保し、毎年約370戸の BRS 永久居住住宅を建設——地元の左官・電気・配管工に通年の安定雇用をもたらします。" }
    ],
    trackATitle: "第1段階 — 市町村長が明日すぐ発動できる権限",
    trackAItems: [
      "強化都市先買権 (DPUR)・ZAD区域を公社 EPFC / OFC と連携して発動し、BRS で土地を投機から永久隔離。",
      "自治体の SCI 課税台帳と観光賃貸登録を照合し、宿泊税未納・261 D 4°条 VAT 濫用を国税庁へ通報。",
      "法人保有別荘を含む全セカンドハウスへ最大 +60% の追加課税（税法1407 ter条）を適用。"
    ],
    trackBTitle: "第2段階 — 年7,408万€を生み出す5つの主権法案",
    trackBItems: [
      "<strong>1. 15日以内の台帳公示義務（政令55-22改正）：</strong>あらゆる SCI 株式譲渡を15日以内に登記公示し、遅延には日額500€を科す。",
      "<strong>2. 株式1%からの先買権（都市計画法 L. 213-1-1条）：</strong>49%/51% 分割を封じ、1%や親会社の支配権変更から先買権を発動。",
      "<strong>3. 10%開示義務と違反時の自動無効化（金融通貨法 L. 561-46条）：</strong>本土や海外親会社まで実質納税地開示を義務付け、隠蔽時は契約無効。",
      "<strong>4. 島外法人別荘への +200% 追加課税（年4,500万€）：</strong>5年以上の連続島内納税実態がない法人に課し、100%を BRS 住宅建設へ充当。",
      "<strong>5. 総額課税と地方への完全還元（年2,908万€）：</strong>内部貸付控除を禁止し、5.70%の移転税をコルシカ地域 (4.50%) と市町村 (1.20%) へ直納。"
    ],
    radarLead: "下の「360自治体 市民レーダー」であなたの町の2026年DGFiP公式数値を引き出し、市町村議会への質問状をコピーしてください。",
    triptyqueTag: "⚡ 市民解放アーセナル — 法的三部作パック",
    triptyqueTitle: "事実は封緘された。法的武器をダウンロードせよ。",
    triptyqueSub: "L'OCHJU 自体は直接提訴せず、SHA-256 で検証・封緘した公的証拠を市民・市長・団体へ手渡します。",
    tripCards: [
      { badge: "刑事訴訟法第40条", title: "市民司法通告書式", desc: "架空の内部貸付、ホテルVAT還付、宿泊税未納について金融検察庁・税務署・会計検査院へ通報するための雛形。", cta: "閲覧する →", slugFile: "02_BORDEREAU_TRANSMISSION_JUDICIAIRE" },
      { badge: "議員への質問状", title: "議会提出用改革案", desc: "15日台帳登録、1%先買権、RBE 10%無効規定、200%追加課税による BRS 財源確保の5法案。", cta: "閲覧する →", slugFile: "03_NOTE_INTERPELLATION_PARLEMENTAIRE" },
      { badge: "ICIJ / 報道機関向け", title: "調査報道プレスキット", desc: "記者・研究者向け資料：全360自治体 DGFiP 2026 マトリクス、パリ集中住所、外国法人22社と検証手順。", cta: "閲覧する →", slugFile: "01_KIT_PRESSE_INVESTIGATION" }
    ],
    motto: "共有された知こそが我々の対抗力である。L'OCHJU は決して逸らされない眼差しである。",
    authorSig: "— L'OCHJU 調査部門"
  }
};

const tableRowsData = [
  ['2B150', 'Lumio', '1 224', '456', '201', '37,3 / 100', '89,8 ha'],
  ['2B134', "L'Île-Rousse", '3 231', '930', '291', '28,8 / 100', '20,0 ha'],
  ['2B050', 'Calvi', '5 788', '1 593', '532', '27,5 / 100', '172,5 ha'],
  ['2A362', 'Zonza', '2 989', '772', '356', '25,8 / 100', '288,0 ha'],
  ['2A041', 'Bonifacio', '3 344', '843', '363', '25,2 / 100', '592,1 ha'],
  ['2A139', 'Lecci', '2 134', '533', '247', '25,0 / 100', '74,4 ha'],
  ['2B298', 'Saint-Florent', '1 694', '420', '179', '24,8 / 100', '68,2 ha'],
  ['2A247', 'Porto-Vecchio', '11 198', '2 725', '1 016', '24,3 / 100', '340,6 ha'],
  ['2A130', 'Grosseto-Prugna', '3 900', '809', '300', '20,7 / 100', '46,7 ha'],
  ['2A228', 'Pietrosella', '2 074', '351', '168', '16,9 / 100', '72,6 ha'],
  ['2A249', 'Propriano', '3 996', '503', '216', '12,6 / 100', '179,5 ha'],
  ['2B096', 'Corte', '7 819', '933', '247', '11,9 / 100', '26,1 ha'],
  ['2A004', 'Ajaccio', '76 320', '6 538', '1 994', '8,6 / 100', '767,7 ha'],
  ['2B033', 'Bastia', '46 867', '3 231', '1 370', '6,9 / 100', '49,3 ha'],
];

const barRowsData = [
  ['1. Zonza', '75,0%', '78 / 104', 'from-rose-600 to-rose-400', 'text-rose-400', '75'],
  ['2. Lumio', '69,5%', '41 / 59', 'from-rose-600 to-rose-400', 'text-rose-400', '69.5'],
  ['3. Pietrosella', '66,7%', '32 / 48', 'from-amber-600 to-rose-500', 'text-rose-400', '66.7'],
  ['4. Grosseto-Prugna', '61,7%', '50 / 81', 'from-amber-600 to-amber-400', 'text-amber-400', '61.7'],
  ['5. Porto-Vecchio', '54,9%', '129 / 235', 'from-amber-600 to-amber-400', 'text-amber-400', '54.9'],
  ['6. Calvi', '50,3%', '78 / 155', 'bg-amber-500', 'text-amber-300', '50.3'],
  ['7. Bonifacio', '50,0%', '34 / 68', 'bg-amber-500', 'text-amber-300', '50'],
  ['8. Saint-Florent', '34,8%', '16 / 46', 'bg-cyan-500', 'text-cyan-400', '34.8'],
  ["9. L'Île-Rousse", '32,8%', '19 / 58', 'bg-cyan-500', 'text-cyan-400', '32.8'],
  ['10. Ajaccio', '29,4%', '88 / 299', 'bg-cyan-500', 'text-cyan-400', '29.4'],
  ['11. Corte', '13,1%', '8 / 61', 'bg-emerald-500', 'text-emerald-400', '13.1'],
  ['12. Bastia', '5,7%', '19 / 334', 'bg-emerald-500', 'text-emerald-400', '5.7'],
];

const anchors = [
  '#ouverture-lumio', '#anatomie-37799', '#audit-1860-rne', '#usines-paris-offshore',
  '#bombe-fonciere-2038', '#cadastre-aveugle-529', '#evasion-fiscalite-29m', '#eviction-cnrs-cliche',
  '#riposte-5-lois-maires'
];

export function renderEnquete05FullHtml(lang: Lang6): string {
  const L = fullData[lang];

  const roadmapHtml = L.chapters.map((label, i) => `
    <a href="${anchors[i]}" class="p-3 rounded-xl bg-slate-950/80 hover:bg-amber-500/10 border border-slate-800 hover:border-amber-400/50 text-slate-300 hover:text-amber-300 transition flex items-center justify-between">
      <span>${label}</span>
      <span class="text-amber-400 font-bold">→</span>
    </a>`).join('');

  const tblHtml = tableRowsData.map((r) => `
    <tr>
      <td class="font-mono text-xs text-slate-400">${r[0]}</td>
      <td class="font-bold text-white">${r[1]}</td>
      <td class="text-center">${r[2]} ${L.tblNoteRes}</td>
      <td class="text-center font-bold">${r[3]} ${L.tblUnitWord} (${r[4]} ${L.tblSirenWord})</td>
      <td class="text-center font-bold text-amber-400">${r[5]}</td>
      <td class="text-center">${r[6]}</td>
    </tr>`).join('');

  const barsHtml = barRowsData.map((b) => `
    <div>
      <div class="flex justify-between text-xs font-mono mb-1">
        <span class="text-slate-200 font-bold">${b[0]}</span>
        <span class="${b[4]} font-bold">${b[1]} ${L.offIslandWord} (${b[2]})</span>
      </div>
      <div class="w-full bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-800">
        <div class="bg-gradient-to-r ${b[3]} h-3 rounded-full" style="width: ${b[5]}%"></div>
      </div>
    </div>`).join('');

  const hubsHtml = L.hubCards.map((h) => `
    <div class="p-4 rounded-xl bg-slate-900/90 border border-amber-500/40 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-[10px] font-mono text-amber-400 font-bold uppercase">${h.tag}</span>
          <span class="text-[10px] font-mono bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded border border-amber-500/20">${h.code}</span>
        </div>
        <h4 class="font-serif font-bold text-slate-100 text-base">${h.title}</h4>
        <div class="text-[11px] font-mono text-slate-400 mb-3">${h.sub}</div>
      </div>
      <div class="pt-3 border-t border-slate-800/80 font-mono text-xs space-y-1">
        <div class="flex justify-between"><span class="text-slate-400">${h.k1}</span><span class="text-slate-200 font-bold">${h.v1}</span></div>
        <div class="flex justify-between"><span class="text-slate-400">${h.k2}</span><span class="text-amber-300 font-bold">${h.v2}</span></div>
      </div>
    </div>`).join('');

  const bridgeHtml = L.bridgeCards.map((c) => `
    <div class="p-5 rounded-2xl bg-slate-900/90 border border-rose-500/40 flex flex-col justify-between shadow-lg">
      <div>
        <div class="text-[10px] font-mono text-rose-400 uppercase tracking-widest font-bold mb-1">${c.tag}</div>
        <h4 class="text-base font-serif font-bold text-slate-100 mb-2">${c.title}</h4>
        <p class="text-xs text-slate-300 leading-relaxed mb-4">${c.body}</p>
      </div>
      <a href="${c.href}" class="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-mono text-xs font-bold transition">${c.cta}</a>
    </div>`).join('');

  const flowHtml = L.flowSteps.map((s) => `
    <div class="p-3 bg-slate-900 rounded-xl border border-slate-800">
      <span class="text-[10px] text-slate-400 uppercase block mb-1">${s.step}</span>
      <strong class="text-white block text-sm">${s.title}</strong>
      <span class="text-[10px] text-slate-400 mt-1 block">${s.desc}</span>
      <div class="mt-2 text-amber-400 text-[11px] font-bold">${s.foot}</div>
    </div>`).join('');

  const taxRowsHtml = L.taxRows.map((tr) => `
    <tr>
      <td class="font-bold text-slate-200">${tr[0]}</td>
      <td class="text-center">${tr[1]}</td>
      <td class="text-center">${tr[2]}</td>
      <td class="text-center font-bold text-rose-400">${tr[3]}</td>
    </tr>`).join('');

  const gapHtml = L.gapCards.map((g) => `
    <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
      <span class="text-[10px] text-slate-400 uppercase block">${g.label}</span>
      <strong class="text-lg text-amber-400">${g.val}</strong>
      <span class="text-[10px] text-slate-500 block mt-0.5">${g.sub}</span>
    </div>`).join('');

  const shieldsHtml = L.shields.map((sh) => `
    <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
      <strong class="text-cyan-400 font-mono uppercase block mb-1.5">${sh.title}</strong>
      <p class="text-slate-300 m-0">${sh.body}</p>
    </div>`).join('');

  const tripHtml = L.tripCards.map((tc) => `
    <div class="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-400 transition group flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-3">
          <span class="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">${tc.badge}</span>
        </div>
        <h4 class="font-serif font-bold text-slate-100 group-hover:text-amber-300 transition text-base mb-1">${tc.title}</h4>
        <p class="text-xs text-slate-400 font-sans leading-relaxed">${tc.desc}</p>
      </div>
      <div class="flex items-center gap-2 mt-4 pt-3 border-t border-slate-800">
        <a href="/transmissions/enquete-05-sci-non-residentes/${tc.slugFile}/" target="_blank" class="flex-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-mono text-xs font-bold text-center transition">${tc.cta}</a>
        <a href="/transmissions/enquete-05-sci-non-residentes/${tc.slugFile}.pdf" download="${tc.slugFile}.pdf" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs font-bold transition">📥 PDF</a>
      </div>
    </div>`).join('');

  return `
<div class="my-6 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-amber-500/10 border border-amber-500/40 flex items-center justify-between gap-4 not-prose">
  <div class="flex items-center gap-3">
    <span class="flex h-3 w-3 relative shrink-0"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span></span>
    <div>
      <div class="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">${L.badgeTitle}</div>
      <div class="text-[11px] text-slate-300 font-mono mt-0.5">${L.badgeSub}</div>
    </div>
  </div>
  <div class="hidden md:flex flex-col items-end text-[10px] font-mono text-slate-400 shrink-0">
    <span class="text-emerald-400 font-bold">${L.badgeRightTop}</span>
    <span>${L.badgeRightSub}</span>
  </div>
</div>

<div class="my-8 not-prose p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-500/30 shadow-2xl">
  <div class="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
    <div class="flex items-center gap-2"><span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span><span class="font-mono-tech text-xs font-bold uppercase tracking-widest text-amber-300">${L.roadmapTitle}</span></div>
    <span class="text-[10px] font-mono-tech text-slate-400">${L.roadmapSub}</span>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 font-mono-tech text-xs">${roadmapHtml}</div>
</div>

<div class="my-8 not-prose rounded-2xl border-2 border-amber-500/50 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 md:p-8 shadow-2xl relative overflow-hidden">
  <div class="border-b border-amber-500/30 pb-5 mb-5">
    <div class="flex items-center gap-2 mb-2"><span class="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></span><span class="text-xs font-mono font-bold tracking-widest uppercase text-amber-400">${L.shelfTag}</span></div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
      <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center"><span class="text-[11px] font-mono text-slate-400 uppercase block mb-1">${L.m1Label}</span><span class="text-xl md:text-2xl font-black text-amber-400 font-mono">${L.m1Val}</span><span class="text-[10px] text-slate-400 block mt-1">${L.m1Sub}</span></div>
      <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center"><span class="text-[11px] font-mono text-slate-400 uppercase block mb-1">${L.m2Label}</span><span class="text-xl md:text-2xl font-black text-cyan-400 font-mono">${L.m2Val}</span><span class="text-[10px] text-slate-400 block mt-1">${L.m2Sub}</span></div>
      <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center"><span class="text-[11px] font-mono text-slate-400 uppercase block mb-1">${L.m3Label}</span><span class="text-xl md:text-2xl font-black text-rose-400 font-mono">${L.m3Val}</span><span class="text-[10px] text-slate-400 block mt-1">${L.m3Sub}</span></div>
      <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center"><span class="text-[11px] font-mono text-slate-400 uppercase block mb-1">${L.m4Label}</span><span class="text-xl md:text-2xl font-black text-red-500 font-mono">${L.m4Val}</span><span class="text-[10px] text-slate-400 block mt-1">${L.m4Sub}</span></div>
    </div>
    <p class="text-sm font-sans text-slate-200 leading-relaxed m-0"><strong class="text-amber-300">${L.plainTitle}</strong> ${L.plainBody}</p>
  </div>
  <div class="pt-1">
    <div class="flex items-center justify-between mb-2 flex-wrap gap-2"><span class="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-400">${L.forensicHeader}</span><span class="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">${L.forensicBadge}</span></div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
      <div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80"><div class="text-slate-400 text-[10px] uppercase">${L.f1Top}</div><div class="text-slate-200 font-bold">${L.f1Mid}</div><div class="text-[10px] text-slate-500 mt-1">${L.f1Sub}</div></div>
      <div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80"><div class="text-slate-400 text-[10px] uppercase">${L.f2Top}</div><div class="text-slate-200 font-bold">${L.f2Mid}</div><div class="text-[10px] text-slate-500 mt-1">${L.f2Sub}</div></div>
      <div class="p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80"><div class="text-slate-400 text-[10px] uppercase">${L.f3Top}</div><div class="text-slate-200 font-bold">${L.f3Mid}</div><div class="text-[10px] text-slate-500 mt-1">${L.f3Sub}</div></div>
    </div>
  </div>
</div>

<h2 id="ouverture-lumio" class="scroll-mt-24">${L.ch1Title}</h2>
${L.ch1Paras.map((p) => `<p>${p}</p>`).join('')}

<h2 id="anatomie-37799" class="scroll-mt-24">${L.ch2Title}</h2>
<p>${L.ch2Intro}</p>
<div class="my-8 rounded-2xl border border-amber-500/30 bg-slate-950 p-6 shadow-xl not-prose">
  <div class="flex items-center justify-between border-b border-slate-800 pb-3 mb-4 flex-wrap gap-2"><span class="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">${L.balHeader}</span><span class="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">${L.balBadge}</span></div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
    <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80">
      <div class="flex justify-between items-baseline mb-2"><span class="text-xs font-mono text-slate-300 font-bold uppercase">${L.b1Title}</span><span class="text-lg font-bold font-mono text-amber-400">${L.b1Val}</span></div>
      <ul class="text-xs font-mono text-slate-400 space-y-1.5 border-t border-slate-800 pt-2">${L.b1Rows.map((x) => `<li class="flex justify-between"><span>${x[0]}</span><strong class="text-slate-200">${x[1]}</strong></li>`).join('')}</ul>
    </div>
    <div class="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80">
      <div class="flex justify-between items-baseline mb-2"><span class="text-xs font-mono text-slate-300 font-bold uppercase">${L.b2Title}</span><span class="text-lg font-bold font-mono text-cyan-400">${L.b2Val}</span></div>
      <ul class="text-xs font-mono text-slate-400 space-y-1.5 border-t border-slate-800 pt-2">${L.b2Rows.map((x) => `<li class="flex justify-between"><span>${x[0]}</span><strong class="text-slate-200">${x[1]}</strong></li>`).join('')}</ul>
    </div>
  </div>
  <div class="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-[11px] font-mono text-slate-300 leading-relaxed">${L.auditNote}</div>
</div>
<p>${L.ch2Mid}</p>
<div class="overflow-x-auto my-6">
<table class="w-full text-left border-collapse">
  <thead><tr>${L.tblCols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
  <tbody>${tblHtml}</tbody>
</table>
</div>
<p>${L.ch2Post}</p>
<p><em>${L.ch2Attr}</em></p>

<h2 id="audit-1860-rne" class="scroll-mt-24">${L.ch3Title}</h2>
<p>${L.ch3Intro}</p>
<div class="my-8 p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl not-prose">
  <div class="flex items-center justify-between border-b border-slate-800 pb-3 mb-5 flex-wrap gap-2"><span class="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">${L.barHeader}</span><span class="text-[10px] font-mono bg-rose-500/10 text-rose-300 px-2.5 py-0.5 rounded border border-rose-500/30">${L.barBadge}</span></div>
  <div class="space-y-3.5">${barsHtml}</div>
</div>
${L.ch3Post.map((p) => `<p>${p}</p>`).join('')}

<h2 id="usines-paris-offshore" class="scroll-mt-24">${L.ch4Title}</h2>
<p>${L.ch4Intro}</p>
<p><em>${L.slappNote}</em></p>
<div class="my-8 p-6 rounded-2xl bg-slate-950 border border-amber-500/40 shadow-2xl not-prose">
  <div class="text-center mb-6"><span class="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs font-bold uppercase tracking-widest">${L.hubHeader}</span><div class="mt-3 text-xs font-mono text-slate-400">${L.hubSub}</div></div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">${hubsHtml}</div>
  <div class="mt-4 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono"><span class="text-slate-300">${L.ignBar}</span><span class="text-emerald-400 font-bold">${L.ignRight}</span></div>
</div>
<p><strong>${L.ch4ListTitle}</strong></p>
<ul>${L.ch4Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>

<h2 id="bombe-fonciere-2038" class="scroll-mt-24">${L.ch5Title}</h2>
<p>${L.ch5Intro}</p>
<div class="my-6 grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">${bridgeHtml}</div>

<h2 id="cadastre-aveugle-529" class="scroll-mt-24">${L.ch6Title}</h2>
<p>${L.ch6Intro}</p>
<ol>${L.ch6Items.map((it) => `<li>${it}</li>`).join('')}</ol>
<div class="my-8 not-prose p-6 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl">
  <div class="flex items-center justify-between mb-4 pb-2 border-b border-slate-800 font-mono text-xs flex-wrap gap-2"><span class="text-amber-400 font-bold uppercase tracking-wider">${L.flowHeader}</span><span class="text-slate-400">${L.flowBadge}</span></div>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-center font-mono text-xs">${flowHtml}</div>
</div>

<h2 id="evasion-fiscalite-29m" class="scroll-mt-24">${L.ch7Title}</h2>
<p>${L.ch7Intro}</p>
<ul>${L.ch7Bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
<p>${L.ch7PreSvg}</p>
<div class="my-6 not-prose rounded-2xl border border-slate-800 bg-slate-950 p-4 overflow-hidden shadow-xl">
<svg viewBox="0 0 800 220" style="width:100%;height:auto;display:block;max-width:100%;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${L.svgAria}">
<rect width="800" height="220" rx="12" fill="#020617"/>
<rect x="20" y="20" width="220" height="75" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
<text x="130" y="48" text-anchor="middle" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="bold">${L.svgLeftTop1}</text>
<text x="130" y="72" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="13" font-weight="bold">${L.svgLeftBot1}</text>
<line x1="245" y1="57" x2="310" y2="57" stroke="#10b981" stroke-width="3"/>
<polygon points="310,50 324,57 310,64" fill="#10b981"/>
<rect x="330" y="20" width="190" height="75" rx="10" fill="#0f172a" stroke="#334155"/>
<text x="425" y="48" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="11">${L.svgMidTop1}</text>
<text x="425" y="72" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="12">${L.svgMidBot1}</text>
<line x1="525" y1="57" x2="570" y2="57" stroke="#10b981" stroke-width="3"/>
<polygon points="570,50 584,57 570,64" fill="#10b981"/>
<rect x="590" y="20" width="190" height="75" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
<text x="685" y="48" text-anchor="middle" fill="#6ee7b7" font-family="sans-serif" font-size="11">${L.svgRightTop}</text>
<text x="685" y="75" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="18" font-weight="bold">+ 285 000 €</text>
<rect x="20" y="122" width="220" height="75" rx="10" fill="#0f172a" stroke="#f43f5e" stroke-width="2"/>
<text x="130" y="150" text-anchor="middle" fill="#fb7185" font-family="sans-serif" font-size="12" font-weight="bold">${L.svgLeftTop2}</text>
<text x="130" y="174" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-size="12" font-weight="bold">${L.svgLeftBot2}</text>
<line x1="245" y1="159" x2="310" y2="159" stroke="#f43f5e" stroke-width="3"/>
<polygon points="310,152 324,159 310,166" fill="#f43f5e"/>
<rect x="330" y="122" width="190" height="75" rx="10" fill="#0f172a" stroke="#334155"/>
<text x="425" y="150" text-anchor="middle" fill="#fbbf24" font-family="sans-serif" font-size="11">${L.svgMidTop2}</text>
<text x="425" y="174" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="12">${L.svgMidBot2}</text>
<line x1="525" y1="159" x2="570" y2="159" stroke="#f43f5e" stroke-width="3"/>
<polygon points="570,152 584,159 570,166" fill="#f43f5e"/>
<rect x="590" y="122" width="190" height="75" rx="10" fill="#4c0519" stroke="#f43f5e" stroke-width="2"/>
<text x="685" y="148" text-anchor="middle" fill="#fda4af" font-family="sans-serif" font-size="11">${L.svgRightTop}</text>
<text x="685" y="172" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="18" font-weight="bold">0 €</text>
<text x="685" y="189" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="10">${L.svgRightBotNote}</text>
</svg>
</div>
<div class="overflow-x-auto my-6">
<table class="w-full text-left border-collapse">
  <thead><tr>${L.taxCols.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
  <tbody>${taxRowsHtml}</tbody>
</table>
</div>
<p><em>${L.taxFootnote}</em></p>
<h3>${L.econTitle}</h3>
<p>${L.econIntro}</p>
<ol>${L.econItems.map((it) => `<li>${it}</li>`).join('')}</ol>

<h2 id="eviction-cnrs-cliche" class="scroll-mt-24">${L.ch8Title}</h2>
<p>${L.ch8Intro}</p>
<div class="my-6 not-prose p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 shadow-xl">
  <div class="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mb-3">${L.gapHeader}</div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-center font-mono">${gapHtml}</div>
</div>
${L.ch8Post.map((p) => `<p>${p}</p>`).join('')}
<blockquote><p>${L.clicheQuote}</p></blockquote>

<h2 id="riposte-5-lois-maires" class="scroll-mt-24">${L.ch9Title}</h2>
<p>${L.ch9Intro}</p>
<div class="my-6 not-prose p-6 rounded-2xl bg-slate-900/90 border border-emerald-500/40 shadow-xl space-y-4">
  <div class="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">${L.shieldTitle}</div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">${shieldsHtml}</div>
</div>
<h3>${L.trackATitle}</h3>
<ul>${L.trackAItems.map((it) => `<li>${it}</li>`).join('')}</ul>
<h3>${L.trackBTitle}</h3>
<ol>${L.trackBItems.map((it) => `<li>${it}</li>`).join('')}</ol>
<p><strong>${L.radarLead}</strong></p>

<div id="arsenal-citoyen" class="my-12 not-prose rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-6 md:p-10 shadow-2xl relative overflow-hidden">
  <div class="space-y-3 mb-8">
    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold uppercase tracking-widest">${L.triptyqueTag}</span>
    <h3 class="text-2xl md:text-3xl font-black font-serif text-slate-100">${L.triptyqueTitle}</h3>
    <p class="font-serif text-sm text-slate-300">${L.triptyqueSub}</p>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">${tripHtml}</div>
</div>

<div class="text-center font-serif italic text-amber-400 text-sm mt-8 border-t border-slate-800 pt-6">
  <strong>${L.motto}</strong><br><br><span class="text-xs text-slate-400 font-sans opacity-75">${L.authorSig}</span>
</div>
`.trim();
}
