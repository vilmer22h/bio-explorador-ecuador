const CATALOGO_DATA = [
    {
        "id": "1",
        "parent_id": "0",
        "name": "Animalia",
        "rank": "kingdom"
    },
    {
        "id": "47491",
        "parent_id": "1",
        "name": "Annelida",
        "rank": "phylum"
    },
    {
        "id": "63089",
        "parent_id": "47491",
        "name": "Clitellata",
        "rank": "class"
    },
    {
        "id": "333586",
        "parent_id": "63089",
        "name": "Oligochaeta",
        "rank": "subclass"
    },
    {
        "id": "152943",
        "parent_id": "333586",
        "name": "Crassiclitellata",
        "rank": "order"
    },
    {
        "id": "47120",
        "parent_id": "1",
        "name": "Arthropoda",
        "rank": "phylum"
    },
    {
        "id": "245097",
        "parent_id": "47120",
        "name": "Chelicerata",
        "rank": "subphylum"
    },
    {
        "id": "47119",
        "parent_id": "245097",
        "name": "Arachnida",
        "rank": "class"
    },
    {
        "id": "52788",
        "parent_id": "47119",
        "name": "Acari",
        "rank": "subclass"
    },
    {
        "id": "129763",
        "parent_id": "52788",
        "name": "Acariformes",
        "rank": "superorder"
    },
    {
        "id": "83740",
        "parent_id": "129763",
        "name": "Trombidiformes",
        "rank": "order"
    },
    {
        "id": "55597",
        "parent_id": "83740",
        "name": "Prostigmata",
        "rank": "suborder"
    },
    {
        "id": "490738",
        "parent_id": "55597",
        "name": "Parasitengona",
        "rank": "infraorder"
    },
    {
        "id": "635761",
        "parent_id": "490738",
        "name": "Trombidia",
        "rank": "parvorder"
    },
    {
        "id": "504310",
        "parent_id": "635761",
        "name": "Erythraeoidea",
        "rank": "superfamily"
    },
    {
        "id": "121478",
        "parent_id": "504310",
        "name": "Erythraeidae",
        "rank": "family"
    },
    {
        "id": "129762",
        "parent_id": "52788",
        "name": "Parasitiformes",
        "rank": "superorder"
    },
    {
        "id": "51672",
        "parent_id": "129762",
        "name": "Ixodida",
        "rank": "order"
    },
    {
        "id": "51673",
        "parent_id": "51672",
        "name": "Ixodidae",
        "rank": "family"
    },
    {
        "id": "56757095",
        "parent_id": "51673",
        "name": "Amblyomma",
        "rank": "genus"
    },
    {
        "id": "15817038",
        "parent_id": "51673",
        "name": "Amblyomma",
        "rank": "genus"
    },
    {
        "id": "314428343",
        "parent_id": "51673",
        "name": "Amblyomma cajennense",
        "rank": "species"
    },
    {
        "id": "16776136",
        "parent_id": "51673",
        "name": "Amblyomma rotundatum",
        "rank": "species"
    },
    {
        "id": "289695643",
        "parent_id": "51673",
        "name": "Rhipicephalus",
        "rank": "genus"
    },
    {
        "id": "47118",
        "parent_id": "47119",
        "name": "Araneae",
        "rank": "order"
    },
    {
        "id": "120474",
        "parent_id": "47118",
        "name": "Araneomorphae",
        "rank": "suborder"
    },
    {
        "id": "342614",
        "parent_id": "120474",
        "name": "Entelegynae",
        "rank": "infraorder"
    },
    {
        "id": "319384",
        "parent_id": "342614",
        "name": "Araneoidea",
        "rank": "superfamily"
    },
    {
        "id": "47535",
        "parent_id": "319384",
        "name": "Araneidae",
        "rank": "family"
    },
    {
        "id": "417879",
        "parent_id": "47535",
        "name": "Araneinae",
        "rank": "subfamily"
    },
    {
        "id": "39888034",
        "parent_id": "417879",
        "name": "Alpaida bicornuta",
        "rank": "species"
    },
    {
        "id": "54216605",
        "parent_id": "417879",
        "name": "Alpaida leucogramma",
        "rank": "species"
    },
    {
        "id": "270536960",
        "parent_id": "417879",
        "name": "Alpaida leucogramma",
        "rank": "species"
    },
    {
        "id": "28445588",
        "parent_id": "417879",
        "name": "Alpaida leucogramma",
        "rank": "species"
    },
    {
        "id": "321141532",
        "parent_id": "417879",
        "name": "Alpaida truncata",
        "rank": "species"
    },
    {
        "id": "413278257",
        "parent_id": "417879",
        "name": "Alpaida truncata",
        "rank": "species"
    },
    {
        "id": "268617218",
        "parent_id": "417879",
        "name": "Eriophora",
        "rank": "genus"
    },
    {
        "id": "316357639",
        "parent_id": "417879",
        "name": "Eriophora",
        "rank": "genus"
    },
    {
        "id": "319490183",
        "parent_id": "417879",
        "name": "Eriophora",
        "rank": "genus"
    },
    {
        "id": "335661034",
        "parent_id": "417879",
        "name": "Eriophora edax",
        "rank": "species"
    },
    {
        "id": "20831578",
        "parent_id": "417879",
        "name": "Eriophora edax",
        "rank": "species"
    },
    {
        "id": "54948622",
        "parent_id": "417879",
        "name": "Mangora",
        "rank": "genus"
    },
    {
        "id": "26570495",
        "parent_id": "417879",
        "name": "Metazygia",
        "rank": "genus"
    },
    {
        "id": "268831188",
        "parent_id": "417879",
        "name": "Verrucosa",
        "rank": "genus"
    },
    {
        "id": "266817559",
        "parent_id": "417879",
        "name": "Verrucosa",
        "rank": "genus"
    },
    {
        "id": "268181622",
        "parent_id": "417879",
        "name": "Verrucosa",
        "rank": "genus"
    },
    {
        "id": "334538230",
        "parent_id": "417879",
        "name": "Verrucosa",
        "rank": "genus"
    },
    {
        "id": "1004912",
        "parent_id": "47535",
        "name": "Argiopinae",
        "rank": "subfamily"
    },
    {
        "id": "345334660",
        "parent_id": "1004912",
        "name": "Argiope",
        "rank": "genus"
    },
    {
        "id": "298014183",
        "parent_id": "1004912",
        "name": "Argiope argentata",
        "rank": "species"
    },
    {
        "id": "311363750",
        "parent_id": "1004912",
        "name": "Argiope argentata",
        "rank": "species"
    },
    {
        "id": "1004908",
        "parent_id": "47535",
        "name": "Cyrtophorinae",
        "rank": "subfamily"
    },
    {
        "id": "345335357",
        "parent_id": "1004908",
        "name": "Cyrtophora citricola",
        "rank": "species"
    },
    {
        "id": "388671297",
        "parent_id": "1004908",
        "name": "Cyrtophora citricola",
        "rank": "species"
    },
    {
        "id": "319000461",
        "parent_id": "1004908",
        "name": "Cyrtophora citricola",
        "rank": "species"
    },
    {
        "id": "56694663",
        "parent_id": "1004908",
        "name": "Cyrtophora citricola",
        "rank": "species"
    },
    {
        "id": "15997652",
        "parent_id": "47535",
        "name": "Edricus spiniger",
        "rank": "species"
    },
    {
        "id": "413276515",
        "parent_id": "47535",
        "name": "Gasteracanthinae",
        "rank": "subfamily"
    },
    {
        "id": "58861245",
        "parent_id": "1004909",
        "name": "Gasteracantha cancriformis",
        "rank": "species"
    },
    {
        "id": "58861245",
        "parent_id": "1004909",
        "name": "Gasteracantha cancriformis",
        "rank": "species"
    },
    {
        "id": "338784655",
        "parent_id": "1004909",
        "name": "Gasteracantha cancriformis",
        "rank": "species"
    },
    {
        "id": "1004910",
        "parent_id": "47535",
        "name": "Micratheninae",
        "rank": "subfamily"
    },
    {
        "id": "57415669",
        "parent_id": "1004910",
        "name": "Micrathena balzapamba",
        "rank": "species"
    },
    {
        "id": "315913890",
        "parent_id": "1004910",
        "name": "Micrathena flaveola",
        "rank": "species"
    },
    {
        "id": "358761714",
        "parent_id": "1004910",
        "name": "Micrathena",
        "rank": "genus"
    },
    {
        "id": "270546860",
        "parent_id": "1004910",
        "name": "Micrathena horrida",
        "rank": "species"
    },
    {
        "id": "315914410",
        "parent_id": "1004910",
        "name": "Micrathena horrida",
        "rank": "species"
    },
    {
        "id": "45404432",
        "parent_id": "1004910",
        "name": "Micrathena plana",
        "rank": "species"
    },
    {
        "id": "268483385",
        "parent_id": "1004910",
        "name": "Micrathena saccata",
        "rank": "species"
    },
    {
        "id": "57723226",
        "parent_id": "1004910",
        "name": "Micrathena triangularis",
        "rank": "species"
    },
    {
        "id": "47551",
        "parent_id": "319384",
        "name": "Tetragnathidae",
        "rank": "family"
    },
    {
        "id": "1569881",
        "parent_id": "47551",
        "name": "Leucauginae",
        "rank": "subfamily"
    },
    {
        "id": "42860208",
        "parent_id": "1569881",
        "name": "Leucauge",
        "rank": "genus"
    },
    {
        "id": "312569398",
        "parent_id": "1569881",
        "name": "Leucauge",
        "rank": "genus"
    },
    {
        "id": "343380415",
        "parent_id": "1569881",
        "name": "Leucauge argyra",
        "rank": "species"
    },
    {
        "id": "47371",
        "parent_id": "319384",
        "name": "Theridiidae",
        "rank": "family"
    },
    {
        "id": "1472157",
        "parent_id": "47371",
        "name": "Theridiinae",
        "rank": "subfamily"
    },
    {
        "id": "36235640",
        "parent_id": "1472157",
        "name": "Nesticodes rufipes",
        "rank": "species"
    },
    {
        "id": "50003",
        "parent_id": "342614",
        "name": "Deinopidae",
        "rank": "family"
    },
    {
        "id": "268458298",
        "parent_id": "50003",
        "name": "Deinopis",
        "rank": "genus"
    },
    {
        "id": "315913508",
        "parent_id": "50003",
        "name": "Deinopis",
        "rank": "genus"
    },
    {
        "id": "1529315",
        "parent_id": "342614",
        "name": "Rta clade",
        "rank": "zoosection"
    },
    {
        "id": "1529303",
        "parent_id": "1529315",
        "name": "Dionycha",
        "rank": "zoosubsection"
    },
    {
        "id": "367165",
        "parent_id": "1529303",
        "name": "Corinnoidea",
        "rank": "superfamily"
    },
    {
        "id": "808367",
        "parent_id": "367165",
        "name": "Cheiracanthiidae",
        "rank": "family"
    },
    {
        "id": "47487",
        "parent_id": "1529303",
        "name": "Selenopidae",
        "rank": "family"
    },
    {
        "id": "15728462",
        "parent_id": "47487",
        "name": "Selenops",
        "rank": "genus"
    },
    {
        "id": "1529320",
        "parent_id": "1529315",
        "name": "Oval calamistrum clade",
        "rank": "zoosubsection"
    },
    {
        "id": "367161",
        "parent_id": "1529320",
        "name": "Lycosoidea",
        "rank": "superfamily"
    },
    {
        "id": "53389",
        "parent_id": "367161",
        "name": "Ctenidae",
        "rank": "family"
    },
    {
        "id": "1364211",
        "parent_id": "53389",
        "name": "Acanthocteninae",
        "rank": "subfamily"
    },
    {
        "id": "321492989",
        "parent_id": "53389",
        "name": "Phoneutria depilata",
        "rank": "species"
    },
    {
        "id": "310054863",
        "parent_id": "53389",
        "name": "Phoneutria depilata",
        "rank": "species"
    },
    {
        "id": "292873901",
        "parent_id": "53389",
        "name": "Phoneutria depilata",
        "rank": "species"
    },
    {
        "id": "272857355",
        "parent_id": "53389",
        "name": "Phoneutria depilata",
        "rank": "species"
    },
    {
        "id": "47416",
        "parent_id": "367161",
        "name": "Lycosidae",
        "rank": "family"
    },
    {
        "id": "1235357",
        "parent_id": "47416",
        "name": "Lycosinae",
        "rank": "subfamily"
    },
  {
    "id": "315655686",
    "parent_id": "1235357",
    "name": "Schizocosa ocreata",
    "rank": "species"
  },
    {
        "id": "83843",
        "parent_id": "367161",
        "name": "Oxyopidae",
        "rank": "family"
    },
    {
        "id": "59406116",
        "parent_id": "83843",
        "name": "Peucetia",
        "rank": "genus"
    },
    {
        "id": "19647859",
        "parent_id": "83843",
        "name": "Peucetia",
        "rank": "genus"
    },
    {
        "id": "350247570",
        "parent_id": "83843",
        "name": "Peucetia",
        "rank": "genus"
    },
    {
        "id": "55300122",
        "parent_id": "83843",
        "name": "Peucetia",
        "rank": "genus"
    },
    {
        "id": "37781479",
        "parent_id": "83843",
        "name": "Peucetia rubrolineata",
        "rank": "species"
    },
    {
        "id": "271133532",
        "parent_id": "83843",
        "name": "Peucetia rubrolineata",
        "rank": "species"
    },
    {
        "id": "272858000",
        "parent_id": "83843",
        "name": "Peucetia rubrolineata",
        "rank": "species"
    },
    {
        "id": "55788",
        "parent_id": "367161",
        "name": "Pisauridae",
        "rank": "family"
    },
    {
        "id": "1599358",
        "parent_id": "55788",
        "name": "Thaumasiinae",
        "rank": "subfamily"
    },
    {
        "id": "286803643",
        "parent_id": "1599358",
        "name": "Thaumasia",
        "rank": "genus"
    },
    {
        "id": "269570692",
        "parent_id": "1599358",
        "name": "Thaumasia",
        "rank": "genus"
    },
    {
        "id": "57416507",
        "parent_id": "1599358",
        "name": "Thaumasia",
        "rank": "genus"
    },
    {
        "id": "286803364",
        "parent_id": "1599358",
        "name": "Thaumasia",
        "rank": "genus"
    },
    {
        "id": "142643",
        "parent_id": "367161",
        "name": "Trechaleidae",
        "rank": "family"
    },
    {
        "id": "40307307",
        "parent_id": "142643",
        "name": "Cupiennius",
        "rank": "genus"
    },
    {
        "id": "56746809",
        "parent_id": "142643",
        "name": "Cupiennius",
        "rank": "genus"
    },
    {
        "id": "267834831",
        "parent_id": "142643",
        "name": "Cupiennius",
        "rank": "genus"
    },
    {
        "id": "309106438",
        "parent_id": "142643",
        "name": "Cupiennius bimaculatus",
        "rank": "species"
    },
    {
        "id": "270934653",
        "parent_id": "142643",
        "name": "Trechalea",
        "rank": "genus"
    },
    {
        "id": "269880391",
        "parent_id": "142643",
        "name": "Trechalea",
        "rank": "genus"
    },
    {
        "id": "16293016",
        "parent_id": "142643",
        "name": "Trechalea",
        "rank": "genus"
    },
    {
        "id": "283473302",
        "parent_id": "142643",
        "name": "Trechalea",
        "rank": "genus"
    },
    {
        "id": "47867",
        "parent_id": "1529315",
        "name": "Sparassidae",
        "rank": "family"
    },
    {
        "id": "1387033",
        "parent_id": "47867",
        "name": "Heteropodinae",
        "rank": "subfamily"
    },
    {
        "id": "36875139",
        "parent_id": "1387033",
        "name": "Heteropoda venatoria",
        "rank": "species"
    },
    {
        "id": "367200",
        "parent_id": "342614",
        "name": "Salticoidea",
        "rank": "superfamily"
    },
    {
        "id": "48139",
        "parent_id": "367200",
        "name": "Salticidae",
        "rank": "family"
    },
    {
        "id": "704389",
        "parent_id": "48139",
        "name": "Lyssomaninae",
        "rank": "subfamily"
    },
    {
        "id": "42861538",
        "parent_id": "704389",
        "name": "Lyssomanes",
        "rank": "genus"
    },
    {
        "id": "55507359",
        "parent_id": "704389",
        "name": "Lyssomanes",
        "rank": "genus"
    },
    {
        "id": "335676605",
        "parent_id": "704389",
        "name": "Lyssomanes",
        "rank": "genus"
    },
    {
        "id": "336748728",
        "parent_id": "704389",
        "name": "Lyssomanes",
        "rank": "genus"
    },
    {
        "id": "606933",
        "parent_id": "48139",
        "name": "Salticinae",
        "rank": "subfamily"
    },
    {
        "id": "712084",
        "parent_id": "606933",
        "name": "Aelurillini",
        "rank": "tribe"
    },
    {
        "id": "1109151",
        "parent_id": "712084",
        "name": "Freyina",
        "rank": "subtribe"
    },
    {
        "id": "288036235",
        "parent_id": "1109151",
        "name": "Frigga",
        "rank": "genus"
    },
    {
        "id": "281059859",
        "parent_id": "1109151",
        "name": "Frigga",
        "rank": "genus"
    },
    {
        "id": "281060405",
        "parent_id": "1109151",
        "name": "Frigga",
        "rank": "genus"
    },
    {
        "id": "360776611",
        "parent_id": "1109151",
        "name": "Frigga",
        "rank": "genus"
    },
    {
        "id": "32794347",
        "parent_id": "1109151",
        "name": "Frigga crocuta",
        "rank": "species"
    },
    {
        "id": "35450643",
        "parent_id": "1109151",
        "name": "Frigga crocuta",
        "rank": "species"
    },
    {
        "id": "15503356",
        "parent_id": "1109151",
        "name": "Frigga crocuta",
        "rank": "species"
    },
    {
        "id": "335710648",
        "parent_id": "1109151",
        "name": "Frigga pratensis",
        "rank": "species"
    },
    {
        "id": "57412916",
        "parent_id": "1109151",
        "name": "Leptofreya",
        "rank": "genus"
    },
    {
        "id": "45619113",
        "parent_id": "1109151",
        "name": "Pachomius",
        "rank": "genus"
    },
    {
        "id": "712056",
        "parent_id": "606933",
        "name": "Amycini",
        "rank": "tribe"
    },
    {
        "id": "315719585",
        "parent_id": "712056",
        "name": "Acragas",
        "rank": "genus"
    },
    {
        "id": "712070",
        "parent_id": "606933",
        "name": "Chrysillini",
        "rank": "tribe"
    },
    {
        "id": "278037195",
        "parent_id": "712070",
        "name": "Menemerus",
        "rank": "genus"
    },
    {
        "id": "312326111",
        "parent_id": "712070",
        "name": "Menemerus bivittatus",
        "rank": "species"
    },
    {
        "id": "712034",
        "parent_id": "606933",
        "name": "Dendryphantini",
        "rank": "tribe"
    },
    {
        "id": "1109044",
        "parent_id": "712034",
        "name": "Dendryphantina",
        "rank": "subtribe"
    },
    {
        "id": "712073",
        "parent_id": "606933",
        "name": "Euophryini",
        "rank": "tribe"
    },
    {
        "id": "31738397",
        "parent_id": "712073",
        "name": "Corythalia",
        "rank": "genus"
    },
    {
        "id": "283705172",
        "parent_id": "712073",
        "name": "Corythalia",
        "rank": "genus"
    },
    {
        "id": "712043",
        "parent_id": "606933",
        "name": "Gophoini",
        "rank": "tribe"
    },
    {
        "id": "277589957",
        "parent_id": "712043",
        "name": "Ceriomura",
        "rank": "genus"
    },
    {
        "id": "315718059",
        "parent_id": "712043",
        "name": "Ceriomura",
        "rank": "genus"
    },
    {
        "id": "279604932",
        "parent_id": "712043",
        "name": "Colonus",
        "rank": "genus"
    },
    {
        "id": "267083862",
        "parent_id": "712043",
        "name": "Colonus",
        "rank": "genus"
    },
    {
        "id": "20927850",
        "parent_id": "712043",
        "name": "Colonus",
        "rank": "genus"
    },
    {
        "id": "367176",
        "parent_id": "342614",
        "name": "Thomisoidea",
        "rank": "superfamily"
    },
    {
        "id": "47866",
        "parent_id": "367176",
        "name": "Thomisidae",
        "rank": "family"
    },
    {
        "id": "1472437",
        "parent_id": "47866",
        "name": "Thomisinae",
        "rank": "subfamily"
    },
    {
        "id": "1472438",
        "parent_id": "1472437",
        "name": "Misumenini",
        "rank": "tribe"
    },
    {
        "id": "15363884",
        "parent_id": "1472438",
        "name": "Erissoides",
        "rank": "genus"
    },
    {
        "id": "121468",
        "parent_id": "342614",
        "name": "Uloboridae",
        "rank": "family"
    },
    {
        "id": "1569892",
        "parent_id": "121468",
        "name": "Uloborinae",
        "rank": "subfamily"
    },
    {
        "id": "38368324",
        "parent_id": "1569892",
        "name": "Zosis geniculata",
        "rank": "species"
    },
    {
        "id": "367158",
        "parent_id": "120474",
        "name": "Haplogynae",
        "rank": "infraorder"
    },
    {
        "id": "1528408",
        "parent_id": "367158",
        "name": "Synspermiata",
        "rank": "zoosection"
    },
    {
        "id": "367163",
        "parent_id": "1528408",
        "name": "Pholcoidea",
        "rank": "superfamily"
    },
    {
        "id": "47823",
        "parent_id": "367163",
        "name": "Pholcidae",
        "rank": "family"
    },
    {
        "id": "1471928",
        "parent_id": "47823",
        "name": "Smeringopinae",
        "rank": "subfamily"
    },
    {
        "id": "268666241",
        "parent_id": "1471928",
        "name": "Smeringopus pallidus",
        "rank": "species"
    },
    {
        "id": "367166",
        "parent_id": "1528408",
        "name": "Scytodoidea",
        "rank": "superfamily"
    },
    {
        "id": "47431",
        "parent_id": "367166",
        "name": "Scytodidae",
        "rank": "family"
    },
    {
        "id": "1544828",
        "parent_id": "47431",
        "name": "Scytodinae",
        "rank": "subfamily"
    },
    {
        "id": "269872773",
        "parent_id": "1544828",
        "name": "Scytodes",
        "rank": "genus"
    },
    {
        "id": "27081984",
        "parent_id": "1544828",
        "name": "Scytodes",
        "rank": "genus"
    },
    {
        "id": "22486775",
        "parent_id": "1544828",
        "name": "Scytodes",
        "rank": "genus"
    },
    {
        "id": "293586656",
        "parent_id": "1544828",
        "name": "Scytodes",
        "rank": "genus"
    },
    {
        "id": "269068910",
        "parent_id": "1544828",
        "name": "Scytodes fusca",
        "rank": "species"
    },
    {
        "id": "84719",
        "parent_id": "47118",
        "name": "Mygalomorphae",
        "rank": "suborder"
    },
    {
        "id": "1467321",
        "parent_id": "84719",
        "name": "Avicularioidea",
        "rank": "superfamily"
    },
    {
        "id": "1108906",
        "parent_id": "1467321",
        "name": "Ischnothelidae",
        "rank": "family"
    },
    {
        "id": "267989954",
        "parent_id": "1108906",
        "name": "Ischnothele caudata",
        "rank": "species"
    },
    {
        "id": "266492385",
        "parent_id": "1108906",
        "name": "Ischnothele caudata",
        "rank": "species"
    },
    {
        "id": "143551",
        "parent_id": "1467321",
        "name": "Paratropididae",
        "rank": "family"
    },
    {
        "id": "40229991",
        "parent_id": "143551",
        "name": "Paratropis",
        "rank": "genus"
    },
    {
        "id": "47424",
        "parent_id": "1467321",
        "name": "Theraphosidae",
        "rank": "family"
    },
    {
        "id": "808282",
        "parent_id": "47424",
        "name": "Theraphosinae",
        "rank": "subfamily"
    },
    {
        "id": "1496295",
        "parent_id": "808282",
        "name": "Theraphosini",
        "rank": "tribe"
    },
    {
        "id": "294610284",
        "parent_id": "1496295",
        "name": "Pamphobeteus",
        "rank": "genus"
    },
    {
        "id": "295099358",
        "parent_id": "1496295",
        "name": "Pamphobeteus",
        "rank": "genus"
    },
    {
        "id": "335672574",
        "parent_id": "1496295",
        "name": "Pamphobeteus",
        "rank": "genus"
    },
    {
        "id": "47367",
        "parent_id": "47119",
        "name": "Opiliones",
        "rank": "order"
    },
    {
        "id": "202277",
        "parent_id": "47367",
        "name": "Laniatores",
        "rank": "suborder"
    },
    {
        "id": "526082",
        "parent_id": "202277",
        "name": "Grassatores",
        "rank": "infraorder"
    },
    {
        "id": "534092",
        "parent_id": "526082",
        "name": "Gonyleptoidea",
        "rank": "superfamily"
    },
    {
        "id": "204982",
        "parent_id": "534092",
        "name": "Cosmetidae",
        "rank": "family"
    },
    {
        "id": "310399004",
        "parent_id": "204982",
        "name": "Cynortula limitata",
        "rank": "species"
    },
    {
        "id": "450503",
        "parent_id": "534092",
        "name": "Cranaidae",
        "rank": "family"
    },
    {
        "id": "48894",
        "parent_id": "47119",
        "name": "Scorpiones",
        "rank": "order"
    },
    {
        "id": "1323567",
        "parent_id": "48894",
        "name": "Neoscorpionina",
        "rank": "suborder"
    },
    {
        "id": "1323568",
        "parent_id": "1323567",
        "name": "Orthosterni",
        "rank": "infraorder"
    },
    {
        "id": "1323569",
        "parent_id": "1323568",
        "name": "Buthida",
        "rank": "parvorder"
    },
    {
        "id": "119057",
        "parent_id": "1323569",
        "name": "Buthoidea",
        "rank": "superfamily"
    },
    {
        "id": "119058",
        "parent_id": "119057",
        "name": "Buthidae",
        "rank": "family"
    },
    {
        "id": "37816174",
        "parent_id": "119058",
        "name": "Tityus",
        "rank": "genus"
    },
    {
        "id": "85493",
        "parent_id": "47120",
        "name": "Crustacea",
        "rank": "subphylum"
    },
    {
        "id": "473790",
        "parent_id": "85493",
        "name": "Multicrustacea",
        "rank": "superclass"
    },
    {
        "id": "47187",
        "parent_id": "473790",
        "name": "Malacostraca",
        "rank": "class"
    },
    {
        "id": "774775",
        "parent_id": "47187",
        "name": "Eumalacostraca",
        "rank": "subclass"
    },
    {
        "id": "144113",
        "parent_id": "774775",
        "name": "Eucarida",
        "rank": "superorder"
    },
    {
        "id": "47186",
        "parent_id": "144113",
        "name": "Decapoda",
        "rank": "order"
    },
    {
        "id": "342910",
        "parent_id": "47186",
        "name": "Dendrobranchiata",
        "rank": "suborder"
    },
    {
        "id": "51041",
        "parent_id": "342910",
        "name": "Penaeoidea",
        "rank": "superfamily"
    },
    {
        "id": "51042",
        "parent_id": "51041",
        "name": "Penaeidae",
        "rank": "family"
    },
    {
        "id": "52197",
        "parent_id": "51042",
        "name": "Penaeus",
        "rank": "genus"
    },
    {
        "id": "117327",
        "parent_id": "52197",
        "name": "Penaeus occidentalis",
        "rank": "species"
    },
    {
        "id": "118451",
        "parent_id": "47186",
        "name": "Pleocyemata",
        "rank": "suborder"
    },
    {
        "id": "123825",
        "parent_id": "118451",
        "name": "Anomura",
        "rank": "infraorder"
    },
    {
        "id": "47398",
        "parent_id": "123825",
        "name": "Paguroidea",
        "rank": "superfamily"
    },
    {
        "id": "51731",
        "parent_id": "47398",
        "name": "Coenobitidae",
        "rank": "family"
    },
    {
        "id": "123360",
        "parent_id": "51731",
        "name": "Coenobita",
        "rank": "genus"
    },
    {
        "id": "196626",
        "parent_id": "123360",
        "name": "Coenobita compressus",
        "rank": "species"
    },
    {
        "id": "311310",
        "parent_id": "118451",
        "name": "Astacidea",
        "rank": "infraorder"
    },
    {
        "id": "209360",
        "parent_id": "311310",
        "name": "Parastacoidea",
        "rank": "superfamily"
    },
    {
        "id": "85966",
        "parent_id": "209360",
        "name": "Parastacidae",
        "rank": "family"
    },
    {
        "id": "342670430",
        "parent_id": "85966",
        "name": "Cherax",
        "rank": "genus"
    },
    {
        "id": "25412744",
        "parent_id": "85966",
        "name": "Cherax quadricarinatus",
        "rank": "species"
    },
    {
        "id": "401272906",
        "parent_id": "85966",
        "name": "Cherax quadricarinatus",
        "rank": "species"
    },
    {
        "id": "121639",
        "parent_id": "118451",
        "name": "Brachyura",
        "rank": "infraorder"
    },
    {
        "id": "706185",
        "parent_id": "121639",
        "name": "Eubrachyura",
        "rank": "zoosection"
    },
    {
        "id": "447514",
        "parent_id": "706185",
        "name": "Heterotremata",
        "rank": "zoosubsection"
    },
    {
        "id": "49505",
        "parent_id": "447514",
        "name": "Portunoidea",
        "rank": "superfamily"
    },
    {
        "id": "49506",
        "parent_id": "49505",
        "name": "Portunidae",
        "rank": "family"
    },
    {
        "id": "773636",
        "parent_id": "49506",
        "name": "Portuninae",
        "rank": "subfamily"
    },
    {
        "id": "49507",
        "parent_id": "773636",
        "name": "Callinectes",
        "rank": "genus"
    },
    {
        "id": "195286",
        "parent_id": "49507",
        "name": "Callinectes arcuatus",
        "rank": "species"
    },
    {
        "id": "342941",
        "parent_id": "447514",
        "name": "Pseudothelphusoidea",
        "rank": "superfamily"
    },
    {
        "id": "86026",
        "parent_id": "342941",
        "name": "Pseudothelphusidae",
        "rank": "family"
    },
    {
        "id": "706188",
        "parent_id": "706185",
        "name": "Thoracotremata",
        "rank": "zoosubsection"
    },
    {
        "id": "51931",
        "parent_id": "706188",
        "name": "Ocypodoidea",
        "rank": "superfamily"
    },
    {
        "id": "51932",
        "parent_id": "51931",
        "name": "Ocypodidae",
        "rank": "family"
    },
    {
        "id": "447039",
        "parent_id": "51932",
        "name": "Ocypodinae",
        "rank": "subfamily"
    },
    {
        "id": "53738",
        "parent_id": "447039",
        "name": "Ocypode",
        "rank": "genus"
    },
    {
        "id": "53873",
        "parent_id": "53738",
        "name": "Ocypode gaudichaudii",
        "rank": "species"
    },
    {
        "id": "342912",
        "parent_id": "118451",
        "name": "Caridea",
        "rank": "infraorder"
    },
    {
        "id": "47843",
        "parent_id": "342912",
        "name": "Palaemonoidea",
        "rank": "superfamily"
    },
    {
        "id": "50928",
        "parent_id": "47843",
        "name": "Palaemonidae",
        "rank": "family"
    },
    {
        "id": "82088",
        "parent_id": "50928",
        "name": "Macrobrachium",
        "rank": "genus"
    },
    {
        "id": "180962",
        "parent_id": "82088",
        "name": "Macrobrachium americanum",
        "rank": "species"
    },
    {
        "id": "372739",
        "parent_id": "47120",
        "name": "Hexapoda",
        "rank": "subphylum"
    },
    {
        "id": "243773",
        "parent_id": "372739",
        "name": "Entognatha",
        "rank": "class"
    },
    {
        "id": "49470",
        "parent_id": "243773",
        "name": "Collembola",
        "rank": "subclass"
    },
    {
        "id": "83224",
        "parent_id": "49470",
        "name": "Entomobryomorpha",
        "rank": "order"
    },
    {
        "id": "47158",
        "parent_id": "372739",
        "name": "Insecta",
        "rank": "class"
    },
    {
        "id": "184884",
        "parent_id": "47158",
        "name": "Pterygota",
        "rank": "subclass"
    },
    {
        "id": "81769",
        "parent_id": "184884",
        "name": "Blattodea",
        "rank": "order"
    },
    {
        "id": "81770",
        "parent_id": "81769",
        "name": "Blaberoidea",
        "rank": "superfamily"
    },
    {
        "id": "84636",
        "parent_id": "81770",
        "name": "Blaberidae",
        "rank": "family"
    },
    {
        "id": "554635",
        "parent_id": "84636",
        "name": "Blaberinae",
        "rank": "subfamily"
    },
    {
        "id": "196432",
        "parent_id": "554635",
        "name": "Blaberus",
        "rank": "genus"
    },
    {
        "id": "1619958",
        "parent_id": "196432",
        "name": "Blaberus giganteus",
        "rank": "complex"
    },
    {
        "id": "311111",
        "parent_id": "1619958",
        "name": "Blaberus giganteus",
        "rank": "species"
    },
    {
        "id": "523125",
        "parent_id": "554635",
        "name": "Eublaberus",
        "rank": "genus"
    },
    {
        "id": "523124",
        "parent_id": "523125",
        "name": "Eublaberus posticus",
        "rank": "species"
    },
    {
        "id": "544535",
        "parent_id": "84636",
        "name": "Panchlorinae",
        "rank": "subfamily"
    },
    {
        "id": "244908",
        "parent_id": "544535",
        "name": "Panchlora",
        "rank": "genus"
    },
    {
        "id": "554684",
        "parent_id": "84636",
        "name": "Pycnoscelinae",
        "rank": "subfamily"
    },
    {
        "id": "84637",
        "parent_id": "554684",
        "name": "Pycnoscelus",
        "rank": "genus"
    },
    {
        "id": "84635",
        "parent_id": "84637",
        "name": "Pycnoscelus surinamensis",
        "rank": "species"
    },
    {
        "id": "1425421",
        "parent_id": "81770",
        "name": "Nyctiboridae",
        "rank": "family"
    },
    {
        "id": "1425426",
        "parent_id": "81770",
        "name": "Pseudophyllodromiidae",
        "rank": "family"
    },
    {
        "id": "1601808",
        "parent_id": "1425426",
        "name": "Pseudophyllodromiinae",
        "rank": "subfamily"
    },
    {
        "id": "1618601",
        "parent_id": "1601808",
        "name": "Plectopterini",
        "rank": "tribe"
    },
    {
        "id": "253245",
        "parent_id": "1618601",
        "name": "Plectoptera",
        "rank": "genus"
    },
    {
        "id": "129743",
        "parent_id": "81769",
        "name": "Blattoidea",
        "rank": "superfamily"
    },
    {
        "id": "709252",
        "parent_id": "129743",
        "name": "Blattoidae",
        "rank": "epifamily"
    },
    {
        "id": "1371377",
        "parent_id": "709252",
        "name": "Anaplectidae",
        "rank": "family"
    },
    {
        "id": "497026",
        "parent_id": "1371377",
        "name": "Anaplectinae",
        "rank": "subfamily"
    },
    {
        "id": "196433",
        "parent_id": "497026",
        "name": "Anaplecta",
        "rank": "genus"
    },
    {
        "id": "82232",
        "parent_id": "709252",
        "name": "Blattidae",
        "rank": "family"
    },
    {
        "id": "709237",
        "parent_id": "82232",
        "name": "Blattinae",
        "rank": "subfamily"
    },
    {
        "id": "82233",
        "parent_id": "709237",
        "name": "Periplaneta",
        "rank": "genus"
    },
    {
        "id": "82231",
        "parent_id": "82233",
        "name": "Periplaneta americana",
        "rank": "species"
    },
    {
        "id": "1649040",
        "parent_id": "709237",
        "name": "Validiblatta",
        "rank": "genus"
    },
    {
        "id": "1649046",
        "parent_id": "1649040",
        "name": "Validiblatta australasiae",
        "rank": "species"
    },
    {
        "id": "1425564",
        "parent_id": "82232",
        "name": "Eurycotiinae",
        "rank": "subfamily"
    },
    {
        "id": "253249",
        "parent_id": "1425564",
        "name": "Eurycotis",
        "rank": "genus"
    },
    {
        "id": "534225",
        "parent_id": "1425564",
        "name": "Pelmatosilpha",
        "rank": "genus"
    },
    {
        "id": "118903",
        "parent_id": "129743",
        "name": "Termitoidae",
        "rank": "epifamily"
    },
    {
        "id": "143496",
        "parent_id": "118903",
        "name": "Kalotermitidae",
        "rank": "family"
    },
    {
        "id": "118902",
        "parent_id": "118903",
        "name": "Termitidae",
        "rank": "family"
    },
    {
        "id": "553417",
        "parent_id": "118902",
        "name": "Nasutitermitinae",
        "rank": "subfamily"
    },
    {
        "id": "122702",
        "parent_id": "553417",
        "name": "Nasutitermes",
        "rank": "genus"
    },
    {
        "id": "47208",
        "parent_id": "184884",
        "name": "Coleoptera",
        "rank": "order"
    },
    {
        "id": "340471",
        "parent_id": "47208",
        "name": "Adephaga",
        "rank": "suborder"
    },
    {
        "id": "372884",
        "parent_id": "340471",
        "name": "Caraboidea",
        "rank": "superfamily"
    },
    {
        "id": "49567",
        "parent_id": "372884",
        "name": "Carabidae",
        "rank": "family"
    },
    {
        "id": "202104",
        "parent_id": "49567",
        "name": "Harpalinae",
        "rank": "subfamily"
    },
    {
        "id": "421865",
        "parent_id": "202104",
        "name": "Anisodactylini",
        "rank": "tribe"
    },
    {
        "id": "176642",
        "parent_id": "421865",
        "name": "Notiobia",
        "rank": "genus"
    },
    {
        "id": "333548",
        "parent_id": "49567",
        "name": "Lebiinae",
        "rank": "subfamily"
    },
    {
        "id": "366798",
        "parent_id": "333548",
        "name": "Lebiini",
        "rank": "tribe"
    },
    {
        "id": "373867",
        "parent_id": "366798",
        "name": "Calleidina",
        "rank": "subtribe"
    },
    {
        "id": "129882",
        "parent_id": "373867",
        "name": "Calleida",
        "rank": "genus"
    },
    {
        "id": "422254",
        "parent_id": "333548",
        "name": "Odacanthini",
        "rank": "tribe"
    },
    {
        "id": "422255",
        "parent_id": "422254",
        "name": "Calophaenina",
        "rank": "subtribe"
    },
    {
        "id": "338256065",
        "parent_id": "422255",
        "name": "Calophaena cincta",
        "rank": "species"
    },
    {
        "id": "422271",
        "parent_id": "422254",
        "name": "Odacanthina",
        "rank": "subtribe"
    },
    {
        "id": "174302",
        "parent_id": "422271",
        "name": "Colliuris",
        "rank": "genus"
    },
    {
        "id": "154730",
        "parent_id": "49567",
        "name": "Scaritinae",
        "rank": "subfamily"
    },
    {
        "id": "373664",
        "parent_id": "154730",
        "name": "Clivinini",
        "rank": "tribe"
    },
    {
        "id": "373869",
        "parent_id": "373664",
        "name": "Clivinina",
        "rank": "subtribe"
    },
    {
        "id": "344303460",
        "parent_id": "373869",
        "name": "Clivina",
        "rank": "genus"
    },
    {
        "id": "574051",
        "parent_id": "340471",
        "name": "Dytiscoidea",
        "rank": "superfamily"
    },
    {
        "id": "57659",
        "parent_id": "574051",
        "name": "Dytiscidae",
        "rank": "family"
    },
    {
        "id": "373398",
        "parent_id": "57659",
        "name": "Colymbetinae",
        "rank": "subfamily"
    },
    {
        "id": "373670",
        "parent_id": "373398",
        "name": "Colymbetini",
        "rank": "tribe"
    },
    {
        "id": "1156301",
        "parent_id": "373670",
        "name": "Meridiorhantus",
        "rank": "genus"
    },
    {
        "id": "1156302",
        "parent_id": "1156301",
        "name": "Meridiorhantus calidus",
        "rank": "species"
    },
    {
        "id": "373399",
        "parent_id": "57659",
        "name": "Copelatinae",
        "rank": "subfamily"
    },
    {
        "id": "373672",
        "parent_id": "373399",
        "name": "Copelatini",
        "rank": "tribe"
    },
    {
        "id": "515692",
        "parent_id": "57659",
        "name": "Cybistrinae",
        "rank": "subfamily"
    },
    {
        "id": "357293",
        "parent_id": "57659",
        "name": "Dytiscinae",
        "rank": "subfamily"
    },
    {
        "id": "520326",
        "parent_id": "357293",
        "name": "Aciliini",
        "rank": "tribe"
    },
    {
        "id": "126263",
        "parent_id": "520326",
        "name": "Thermonectus",
        "rank": "genus"
    },
    {
        "id": "71130",
        "parent_id": "47208",
        "name": "Polyphaga",
        "rank": "suborder"
    },
    {
        "id": "372844",
        "parent_id": "71130",
        "name": "Bostrichiformia",
        "rank": "infraorder"
    },
    {
        "id": "47496",
        "parent_id": "372844",
        "name": "Bostrichoidea",
        "rank": "superfamily"
    },
    {
        "id": "47625",
        "parent_id": "47496",
        "name": "Bostrichidae",
        "rank": "family"
    },
    {
        "id": "372852",
        "parent_id": "71130",
        "name": "Cucujiformia",
        "rank": "infraorder"
    },
    {
        "id": "963992",
        "parent_id": "372852",
        "name": "Cerambycoidea",
        "rank": "superfamily"
    },
    {
        "id": "47961",
        "parent_id": "963992",
        "name": "Cerambycidae",
        "rank": "family"
    },
    {
        "id": "321500",
        "parent_id": "47961",
        "name": "Cerambycinae",
        "rank": "subfamily"
    },
    {
        "id": "495706",
        "parent_id": "321500",
        "name": "Bothriospilini",
        "rank": "tribe"
    },
    {
        "id": "252277",
        "parent_id": "495706",
        "name": "Chlorida",
        "rank": "genus"
    },
    {
        "id": "491447",
        "parent_id": "252277",
        "name": "Chlorida festiva",
        "rank": "species"
    },
    {
        "id": "339434",
        "parent_id": "321500",
        "name": "Cerambycini",
        "rank": "tribe"
    },
    {
        "id": "519232",
        "parent_id": "339434",
        "name": "Criodion",
        "rank": "genus"
    },
    {
        "id": "129052",
        "parent_id": "339434",
        "name": "Jupoata",
        "rank": "genus"
    },
    {
        "id": "339436",
        "parent_id": "321500",
        "name": "Clytini",
        "rank": "tribe"
    },
    {
        "id": "252082",
        "parent_id": "339436",
        "name": "Mecometopus",
        "rank": "genus"
    },
    {
        "id": "1196481",
        "parent_id": "252082",
        "name": "Mecometopus riveti",
        "rank": "species"
    },
    {
        "id": "339439",
        "parent_id": "321500",
        "name": "Eburiini",
        "rank": "tribe"
    },
    {
        "id": "361847",
        "parent_id": "321500",
        "name": "Ibidionini",
        "rank": "tribe"
    },
    {
        "id": "50265",
        "parent_id": "47961",
        "name": "Lamiinae",
        "rank": "subfamily"
    },
    {
        "id": "50266",
        "parent_id": "50265",
        "name": "Acanthocinini",
        "rank": "tribe"
    },
    {
        "id": "252123",
        "parent_id": "50266",
        "name": "Alcidion",
        "rank": "genus"
    },
    {
        "id": "251875",
        "parent_id": "50266",
        "name": "Atrypanius",
        "rank": "genus"
    },
    {
        "id": "305918",
        "parent_id": "251875",
        "name": "Atrypanius conspersus",
        "rank": "species"
    },
    {
        "id": "252140",
        "parent_id": "50266",
        "name": "Lagocheirus",
        "rank": "genus"
    },
    {
        "id": "251999",
        "parent_id": "50266",
        "name": "Nealcidion",
        "rank": "genus"
    },
    {
        "id": "251874",
        "parent_id": "50266",
        "name": "Nyssodrysternum",
        "rank": "genus"
    },
    {
        "id": "508268",
        "parent_id": "251874",
        "name": "Nyssodrysternum cotopaxi",
        "rank": "species"
    },
    {
        "id": "251882",
        "parent_id": "50266",
        "name": "Oedopeza",
        "rank": "genus"
    },
    {
        "id": "339475",
        "parent_id": "50265",
        "name": "Acanthoderini",
        "rank": "tribe"
    },
    {
        "id": "172776",
        "parent_id": "339475",
        "name": "Aegomorphus",
        "rank": "genus"
    },
    {
        "id": "924361",
        "parent_id": "339475",
        "name": "Plistonax",
        "rank": "genus"
    },
    {
        "id": "1340230",
        "parent_id": "924361",
        "name": "Plistonax signatifrons",
        "rank": "species"
    },
    {
        "id": "252173",
        "parent_id": "339475",
        "name": "Steirastoma",
        "rank": "genus"
    },
    {
        "id": "704208",
        "parent_id": "50265",
        "name": "Acrocinini",
        "rank": "tribe"
    },
    {
        "id": "126924",
        "parent_id": "704208",
        "name": "Acrocinus",
        "rank": "genus"
    },
    {
        "id": "126923",
        "parent_id": "126924",
        "name": "Acrocinus longimanus",
        "rank": "species"
    },
    {
        "id": "504044",
        "parent_id": "50265",
        "name": "Agapanthiini",
        "rank": "tribe"
    },
    {
        "id": "736021",
        "parent_id": "504044",
        "name": "Grammopsoides",
        "rank": "genus"
    },
    {
        "id": "867989",
        "parent_id": "736021",
        "name": "Grammopsoides tenuicornis",
        "rank": "species"
    },
    {
        "id": "503998",
        "parent_id": "50265",
        "name": "Desmiphorini",
        "rank": "tribe"
    },
    {
        "id": "251978",
        "parent_id": "503998",
        "name": "Desmiphora",
        "rank": "genus"
    },
    {
        "id": "503968",
        "parent_id": "50265",
        "name": "Lamiini",
        "rank": "tribe"
    },
    {
        "id": "36715788",
        "parent_id": "503968",
        "name": "Taeniotes affinis",
        "rank": "species"
    },
    {
        "id": "37458798",
        "parent_id": "503968",
        "name": "Taeniotes affinis",
        "rank": "species"
    },
    {
        "id": "291831092",
        "parent_id": "503968",
        "name": "Taeniotes affinis",
        "rank": "species"
    },
    {
        "id": "38034350",
        "parent_id": "503968",
        "name": "Taeniotes relucens",
        "rank": "species"
    },
    {
        "id": "37342281",
        "parent_id": "503968",
        "name": "Taeniotes xanthostictus",
        "rank": "species"
    },
    {
        "id": "503965",
        "parent_id": "50265",
        "name": "Onciderini",
        "rank": "tribe"
    },
    {
        "id": "810052",
        "parent_id": "503965",
        "name": "Hypselomus",
        "rank": "genus"
    },
    {
        "id": "252009",
        "parent_id": "503965",
        "name": "Lochmaeocles",
        "rank": "genus"
    },
    {
        "id": "319102",
        "parent_id": "47961",
        "name": "Prioninae",
        "rank": "subfamily"
    },
    {
        "id": "563781",
        "parent_id": "319102",
        "name": "Macrodontiini",
        "rank": "tribe"
    },
    {
        "id": "274369727",
        "parent_id": "563781",
        "name": "Macrodontia dejeani",
        "rank": "species"
    },
    {
        "id": "318971",
        "parent_id": "319102",
        "name": "Macrotomini",
        "rank": "tribe"
    },
    {
        "id": "1671232",
        "parent_id": "318971",
        "name": "Mallodonina",
        "rank": "subtribe"
    },
    {
        "id": "252109",
        "parent_id": "1671232",
        "name": "Mallodon",
        "rank": "genus"
    },
    {
        "id": "528665",
        "parent_id": "319102",
        "name": "Prionini",
        "rank": "tribe"
    },
    {
        "id": "252004",
        "parent_id": "528665",
        "name": "Derobrachus",
        "rank": "genus"
    },
    {
        "id": "716935",
        "parent_id": "252004",
        "name": "Derobrachus agyleus",
        "rank": "species"
    },
    {
        "id": "779227",
        "parent_id": "963992",
        "name": "Disteniidae",
        "rank": "family"
    },
    {
        "id": "176269",
        "parent_id": "372852",
        "name": "Chrysomeloidea",
        "rank": "superfamily"
    },
    {
        "id": "51146",
        "parent_id": "176269",
        "name": "Chrysomelidae",
        "rank": "family"
    },
    {
        "id": "336037",
        "parent_id": "51146",
        "name": "Bruchinae",
        "rank": "subfamily"
    },
    {
        "id": "632722",
        "parent_id": "336037",
        "name": "Pachymerini",
        "rank": "tribe"
    },
    {
        "id": "251405",
        "parent_id": "632722",
        "name": "Caryobruchus",
        "rank": "genus"
    },
    {
        "id": "52064",
        "parent_id": "51146",
        "name": "Cassidinae",
        "rank": "subfamily"
    },
    {
        "id": "504401",
        "parent_id": "52064",
        "name": "Alurnini",
        "rank": "tribe"
    },
    {
        "id": "329008714",
        "parent_id": "504401",
        "name": "Alurnus humeralis",
        "rank": "species"
    },
    {
        "id": "373656",
        "parent_id": "52064",
        "name": "Cassidini",
        "rank": "tribe"
    },
    {
        "id": "172845",
        "parent_id": "373656",
        "name": "Agroiconota",
        "rank": "genus"
    },
    {
        "id": "857644",
        "parent_id": "172845",
        "name": "Agroiconota judaica",
        "rank": "species"
    },
    {
        "id": "132212",
        "parent_id": "373656",
        "name": "Deloyala",
        "rank": "genus"
    },
    {
        "id": "855988",
        "parent_id": "132212",
        "name": "Deloyala insubida",
        "rank": "species"
    },
    {
        "id": "132175",
        "parent_id": "373656",
        "name": "Ischnocodia",
        "rank": "genus"
    },
    {
        "id": "132174",
        "parent_id": "132175",
        "name": "Ischnocodia annulus",
        "rank": "species"
    },
    {
        "id": "199930",
        "parent_id": "373656",
        "name": "Plagiometriona",
        "rank": "genus"
    },
    {
        "id": "928145",
        "parent_id": "199930",
        "name": "Plagiometriona clarki",
        "rank": "species"
    },
    {
        "id": "364062",
        "parent_id": "52064",
        "name": "Chalepini",
        "rank": "tribe"
    },
    {
        "id": "253187",
        "parent_id": "364062",
        "name": "Heterispa",
        "rank": "genus"
    },
    {
        "id": "310763",
        "parent_id": "253187",
        "name": "Heterispa vinula",
        "rank": "species"
    },
    {
        "id": "503937",
        "parent_id": "52064",
        "name": "Mesomphaliini",
        "rank": "tribe"
    },
    {
        "id": "745707",
        "parent_id": "503937",
        "name": "Echoma",
        "rank": "genus"
    },
    {
        "id": "857034",
        "parent_id": "745707",
        "name": "Echoma bonfilsii",
        "rank": "species"
    },
    {
        "id": "253129",
        "parent_id": "503937",
        "name": "Stolas",
        "rank": "genus"
    },
    {
        "id": "857102",
        "parent_id": "253129",
        "name": "Stolas pertusa",
        "rank": "species"
    },
    {
        "id": "154472",
        "parent_id": "51146",
        "name": "Chrysomelinae",
        "rank": "subfamily"
    },
    {
        "id": "1162208",
        "parent_id": "154472",
        "name": "Doryphorini",
        "rank": "tribe"
    },
    {
        "id": "335544",
        "parent_id": "1162208",
        "name": "Doryphorina",
        "rank": "subtribe"
    },
    {
        "id": "84810",
        "parent_id": "335544",
        "name": "Calligrapha",
        "rank": "genus"
    },
    {
        "id": "935319",
        "parent_id": "84810",
        "name": "Calligrapha",
        "rank": "subgenus"
    },
    {
        "id": "310840",
        "parent_id": "935319",
        "name": "Calligrapha fulvipes",
        "rank": "species"
    },
    {
        "id": "253199",
        "parent_id": "335544",
        "name": "Platyphora",
        "rank": "genus"
    },
    {
        "id": "520786",
        "parent_id": "253199",
        "name": "Platyphora ligata",
        "rank": "species"
    },
    {
        "id": "373403",
        "parent_id": "51146",
        "name": "Criocerinae",
        "rank": "subfamily"
    },
    {
        "id": "541007",
        "parent_id": "373403",
        "name": "Lemini",
        "rank": "tribe"
    },
    {
        "id": "176752",
        "parent_id": "541007",
        "name": "Neolema",
        "rank": "genus"
    },
    {
        "id": "310337",
        "parent_id": "176752",
        "name": "Neolema dorsalis",
        "rank": "species"
    },
    {
        "id": "132465",
        "parent_id": "51146",
        "name": "Cryptocephalinae",
        "rank": "subfamily"
    },
    {
        "id": "1599953",
        "parent_id": "132465",
        "name": "Pachybrachini",
        "rank": "tribe"
    },
    {
        "id": "253136",
        "parent_id": "1599953",
        "name": "Griburius",
        "rank": "genus"
    },
    {
        "id": "357454",
        "parent_id": "51146",
        "name": "Eumolpinae",
        "rank": "subfamily"
    },
    {
        "id": "468345",
        "parent_id": "357454",
        "name": "Eumolpini",
        "rank": "tribe"
    },
    {
        "id": "468346",
        "parent_id": "468345",
        "name": "Iphimeites",
        "rank": "subtribe"
    },
    {
        "id": "174322",
        "parent_id": "468346",
        "name": "Colaspis",
        "rank": "genus"
    },
    {
        "id": "245843",
        "parent_id": "51146",
        "name": "Galerucinae",
        "rank": "subfamily"
    },
    {
        "id": "155185",
        "parent_id": "245843",
        "name": "Alticini",
        "rank": "tribe"
    },
    {
        "id": "1417622",
        "parent_id": "155185",
        "name": "Alticina",
        "rank": "subtribe"
    },
    {
        "id": "253043",
        "parent_id": "155185",
        "name": "Cacoscelis",
        "rank": "genus"
    },
    {
        "id": "860686",
        "parent_id": "253043",
        "name": "Cacoscelis marginata",
        "rank": "species"
    },
    {
        "id": "1413186",
        "parent_id": "860686",
        "name": "Cacoscelis marginata compta",
        "rank": "subspecies"
    },
    {
        "id": "1417629",
        "parent_id": "155185",
        "name": "Disonychina",
        "rank": "subtribe"
    },
    {
        "id": "43971376",
        "parent_id": "1417629",
        "name": "Disonycha glabrata",
        "rank": "species"
    },
    {
        "id": "253080",
        "parent_id": "1417629",
        "name": "Phenrica",
        "rank": "genus"
    },
    {
        "id": "700814",
        "parent_id": "155185",
        "name": "Monoplatina",
        "rank": "subtribe"
    },
    {
        "id": "1233348",
        "parent_id": "155185",
        "name": "Oedionychina",
        "rank": "subtribe"
    },
    {
        "id": "253038",
        "parent_id": "1233348",
        "name": "Alagoasa",
        "rank": "genus"
    },
    {
        "id": "253041",
        "parent_id": "1233348",
        "name": "Asphaera",
        "rank": "genus"
    },
    {
        "id": "309748",
        "parent_id": "253041",
        "name": "Asphaera nobilitata",
        "rank": "species"
    },
    {
        "id": "979269",
        "parent_id": "253041",
        "name": "Asphaera quadrifasciata",
        "rank": "species"
    },
    {
        "id": "141742",
        "parent_id": "1233348",
        "name": "Omophoita",
        "rank": "genus"
    },
    {
        "id": "790651",
        "parent_id": "141742",
        "name": "Omophoita albicollis",
        "rank": "species"
    },
    {
        "id": "358164",
        "parent_id": "141742",
        "name": "Omophoita cyanipennis",
        "rank": "species"
    },
    {
        "id": "253100",
        "parent_id": "1233348",
        "name": "Walterianella",
        "rank": "genus"
    },
    {
        "id": "1233484",
        "parent_id": "253100",
        "name": "Walterianella colombiana",
        "rank": "species"
    },
    {
        "id": "211254",
        "parent_id": "155185",
        "name": "Systena",
        "rank": "genus"
    },
    {
        "id": "272088",
        "parent_id": "211254",
        "name": "Systena s-littera",
        "rank": "species"
    },
    {
        "id": "373841",
        "parent_id": "245843",
        "name": "Luperini",
        "rank": "tribe"
    },
    {
        "id": "461899",
        "parent_id": "373841",
        "name": "Diabroticina",
        "rank": "subtribe"
    },
    {
        "id": "42241464",
        "parent_id": "461899",
        "name": "Acalymma",
        "rank": "genus"
    },
    {
        "id": "279040831",
        "parent_id": "461899",
        "name": "Acalymma",
        "rank": "genus"
    },
    {
        "id": "174393",
        "parent_id": "461899",
        "name": "Cerotoma",
        "rank": "genus"
    },
    {
        "id": "280825766",
        "parent_id": "461899",
        "name": "Diabrotica",
        "rank": "genus"
    },
    {
        "id": "279745648",
        "parent_id": "461899",
        "name": "Diabrotica",
        "rank": "genus"
    },
    {
        "id": "268937589",
        "parent_id": "461899",
        "name": "Diabrotica",
        "rank": "genus"
    },
    {
        "id": "16610496",
        "parent_id": "461899",
        "name": "Diabrotica",
        "rank": "genus"
    },
    {
        "id": "13286717",
        "parent_id": "461899",
        "name": "Diabrotica",
        "rank": "genus"
    },
    {
        "id": "24394298",
        "parent_id": "461899",
        "name": "Diabrotica adelpha",
        "rank": "species"
    },
    {
        "id": "13286648",
        "parent_id": "461899",
        "name": "Diabrotica bioculata",
        "rank": "species"
    },
    {
        "id": "253205",
        "parent_id": "461899",
        "name": "Gynandrobrotica",
        "rank": "genus"
    },
    {
        "id": "504685",
        "parent_id": "245843",
        "name": "Metacyclini",
        "rank": "tribe"
    },
    {
        "id": "334852929",
        "parent_id": "504685",
        "name": "Exora",
        "rank": "genus"
    },
    {
        "id": "347431194",
        "parent_id": "504685",
        "name": "Exora olivacea",
        "rank": "species"
    },
    {
        "id": "281315026",
        "parent_id": "504685",
        "name": "Exora olivacea",
        "rank": "species"
    },
    {
        "id": "471714",
        "parent_id": "372852",
        "name": "Coccinelloidea",
        "rank": "superfamily"
    },
    {
        "id": "48486",
        "parent_id": "471714",
        "name": "Coccinellidae",
        "rank": "family"
    },
    {
        "id": "333790",
        "parent_id": "48486",
        "name": "Coccinellinae",
        "rank": "subfamily"
    },
    {
        "id": "333796",
        "parent_id": "333790",
        "name": "Coccinellini",
        "rank": "tribe"
    },
    {
        "id": "283543775",
        "parent_id": "333796",
        "name": "Cheilomenes sexmaculata",
        "rank": "species"
    },
    {
        "id": "278630330",
        "parent_id": "333796",
        "name": "Cheilomenes sexmaculata",
        "rank": "species"
    },
    {
        "id": "278583627",
        "parent_id": "333796",
        "name": "Cheilomenes sexmaculata",
        "rank": "species"
    },
    {
        "id": "270934505",
        "parent_id": "333796",
        "name": "Cheilomenes sexmaculata",
        "rank": "species"
    },
    {
        "id": "278220998",
        "parent_id": "333796",
        "name": "Cheilomenes sexmaculata",
        "rank": "species"
    },
    {
        "id": "55490",
        "parent_id": "333796",
        "name": "Cycloneda",
        "rank": "genus"
    },
    {
        "id": "124431",
        "parent_id": "55490",
        "name": "Cycloneda sanguinea",
        "rank": "species"
    },
    {
        "id": "48487",
        "parent_id": "333796",
        "name": "Harmonia",
        "rank": "genus"
    },
    {
        "id": "48484",
        "parent_id": "48487",
        "name": "Harmonia axyridis",
        "rank": "species"
    },
    {
        "id": "473829",
        "parent_id": "333796",
        "name": "Paraneda",
        "rank": "genus"
    },
    {
        "id": "473830",
        "parent_id": "473829",
        "name": "Paraneda pallidula",
        "rank": "species"
    },
    {
        "id": "54467",
        "parent_id": "333796",
        "name": "Psyllobora",
        "rank": "genus"
    },
    {
        "id": "1570594",
        "parent_id": "54467",
        "name": "Psyllobora episticta",
        "rank": "species"
    },
    {
        "id": "354096",
        "parent_id": "48486",
        "name": "Scymninae",
        "rank": "subfamily"
    },
    {
        "id": "1038541",
        "parent_id": "354096",
        "name": "Brachiacanthini",
        "rank": "tribe"
    },
    {
        "id": "893283",
        "parent_id": "1038541",
        "name": "Cyrea",
        "rank": "genus"
    },
    {
        "id": "1079928",
        "parent_id": "893283",
        "name": "Cyrea tamara",
        "rank": "species"
    },
    {
        "id": "1117989",
        "parent_id": "893283",
        "name": "Cyrea tessulata",
        "rank": "species"
    },
    {
        "id": "475799",
        "parent_id": "354096",
        "name": "Hyperaspidini",
        "rank": "tribe"
    },
    {
        "id": "606184",
        "parent_id": "475799",
        "name": "Tenuisvalvae",
        "rank": "genus"
    },
    {
        "id": "1134983",
        "parent_id": "606184",
        "name": "Tenuisvalvae bromelicola",
        "rank": "species"
    },
    {
        "id": "779244",
        "parent_id": "354096",
        "name": "Pentiliini",
        "rank": "tribe"
    },
    {
        "id": "884219",
        "parent_id": "779244",
        "name": "Pentilia",
        "rank": "genus"
    },
    {
        "id": "1237958",
        "parent_id": "884219",
        "name": "Pentilia chelsea",
        "rank": "species"
    },
    {
        "id": "173237",
        "parent_id": "471714",
        "name": "Endomychidae",
        "rank": "family"
    },
    {
        "id": "735371",
        "parent_id": "173237",
        "name": "Lycoperdininae",
        "rank": "subfamily"
    },
    {
        "id": "464185",
        "parent_id": "735371",
        "name": "Corynomalus",
        "rank": "genus"
    },
    {
        "id": "1130168",
        "parent_id": "464185",
        "name": "Corynomalus dentatus",
        "rank": "species"
    },
    {
        "id": "48485",
        "parent_id": "372852",
        "name": "Cucujoidea",
        "rank": "superfamily"
    },
    {
        "id": "82103",
        "parent_id": "48485",
        "name": "Erotylidae",
        "rank": "family"
    },
    {
        "id": "373425",
        "parent_id": "82103",
        "name": "Erotylinae",
        "rank": "subfamily"
    },
    {
        "id": "736774",
        "parent_id": "373425",
        "name": "Erotylini",
        "rank": "tribe"
    },
    {
        "id": "251108",
        "parent_id": "736774",
        "name": "Aegithus",
        "rank": "genus"
    },
    {
        "id": "301827",
        "parent_id": "251108",
        "name": "Aegithus rufipennis",
        "rank": "species"
    },
    {
        "id": "251152",
        "parent_id": "736774",
        "name": "Iphiclus",
        "rank": "genus"
    },
    {
        "id": "1081074",
        "parent_id": "251152",
        "name": "Saccomorphus",
        "rank": "subgenus"
    },
    {
        "id": "918751",
        "parent_id": "1081074",
        "name": "Iphiclus glyptoderus",
        "rank": "species"
    },
    {
        "id": "1252369",
        "parent_id": "373425",
        "name": "Megalodacnini",
        "rank": "tribe"
    },
    {
        "id": "82102",
        "parent_id": "1252369",
        "name": "Megalodacne",
        "rank": "genus"
    },
    {
        "id": "1623412",
        "parent_id": "82102",
        "name": "Psephodacne",
        "rank": "subgenus"
    },
    {
        "id": "1571151",
        "parent_id": "1623412",
        "name": "Megalodacne batesi",
        "rank": "species"
    },
    {
        "id": "510907",
        "parent_id": "373425",
        "name": "Tritomini",
        "rank": "tribe"
    },
    {
        "id": "251118",
        "parent_id": "510907",
        "name": "Megischyrus",
        "rank": "genus"
    },
    {
        "id": "251121",
        "parent_id": "510907",
        "name": "Mycotretus",
        "rank": "genus"
    },
    {
        "id": "251122",
        "parent_id": "510907",
        "name": "Pselaphacus",
        "rank": "genus"
    },
    {
        "id": "956400",
        "parent_id": "251122",
        "name": "Pselaphacus signatus",
        "rank": "species"
    },
    {
        "id": "373462",
        "parent_id": "82103",
        "name": "Languriinae",
        "rank": "subfamily"
    },
    {
        "id": "126791",
        "parent_id": "48485",
        "name": "Nitidulidae",
        "rank": "family"
    },
    {
        "id": "373495",
        "parent_id": "126791",
        "name": "Nitidulinae",
        "rank": "subfamily"
    },
    {
        "id": "373753",
        "parent_id": "373495",
        "name": "Nitidulini",
        "rank": "tribe"
    },
    {
        "id": "177278",
        "parent_id": "373753",
        "name": "Lobiopa",
        "rank": "genus"
    },
    {
        "id": "172901",
        "parent_id": "48485",
        "name": "Silvanidae",
        "rank": "family"
    },
    {
        "id": "60473",
        "parent_id": "372852",
        "name": "Curculionoidea",
        "rank": "superfamily"
    },
    {
        "id": "172909",
        "parent_id": "60473",
        "name": "Anthribidae",
        "rank": "family"
    },
    {
        "id": "373375",
        "parent_id": "172909",
        "name": "Anthribinae",
        "rank": "subfamily"
    },
    {
        "id": "373674",
        "parent_id": "373375",
        "name": "Corrhecerini",
        "rank": "tribe"
    },
    {
        "id": "251647",
        "parent_id": "373674",
        "name": "Nemotrichus",
        "rank": "genus"
    },
    {
        "id": "775056",
        "parent_id": "373375",
        "name": "Ptychoderini",
        "rank": "tribe"
    },
    {
        "id": "251659",
        "parent_id": "775056",
        "name": "Ptychoderes",
        "rank": "genus"
    },
    {
        "id": "61949",
        "parent_id": "60473",
        "name": "Brentidae",
        "rank": "family"
    },
    {
        "id": "603512",
        "parent_id": "61949",
        "name": "Brentinae",
        "rank": "subfamily"
    },
    {
        "id": "899368",
        "parent_id": "603512",
        "name": "Acratini",
        "rank": "tribe"
    },
    {
        "id": "573568",
        "parent_id": "603512",
        "name": "Brentini",
        "rank": "tribe"
    },
    {
        "id": "199943",
        "parent_id": "573568",
        "name": "Brentus",
        "rank": "genus"
    },
    {
        "id": "48736",
        "parent_id": "60473",
        "name": "Curculionidae",
        "rank": "family"
    },
    {
        "id": "320800",
        "parent_id": "48736",
        "name": "Baridinae",
        "rank": "subfamily"
    },
    {
        "id": "606365",
        "parent_id": "320800",
        "name": "Pantotelini",
        "rank": "tribe"
    },
    {
        "id": "251686",
        "parent_id": "606365",
        "name": "Peridinetus",
        "rank": "genus"
    },
    {
        "id": "820770",
        "parent_id": "251686",
        "name": "Peridinetus irroratus",
        "rank": "species"
    },
    {
        "id": "450181",
        "parent_id": "48736",
        "name": "Conoderinae",
        "rank": "subfamily"
    },
    {
        "id": "606208",
        "parent_id": "450181",
        "name": "Piazurini",
        "rank": "tribe"
    },
    {
        "id": "251709",
        "parent_id": "606208",
        "name": "Cratosomus",
        "rank": "genus"
    },
    {
        "id": "373406",
        "parent_id": "48736",
        "name": "Cryptorhynchinae",
        "rank": "subfamily"
    },
    {
        "id": "373680",
        "parent_id": "373406",
        "name": "Cryptorhynchini",
        "rank": "tribe"
    },
    {
        "id": "518260",
        "parent_id": "373680",
        "name": "Cryptorhynchina",
        "rank": "subtribe"
    },
    {
        "id": "251568",
        "parent_id": "518260",
        "name": "Macromerus",
        "rank": "genus"
    },
    {
        "id": "178693",
        "parent_id": "518260",
        "name": "Tyloderma",
        "rank": "genus"
    },
    {
        "id": "373408",
        "parent_id": "48736",
        "name": "Curculioninae",
        "rank": "subfamily"
    },
    {
        "id": "575035",
        "parent_id": "373408",
        "name": "Otidocephalini",
        "rank": "tribe"
    },
    {
        "id": "142273",
        "parent_id": "575035",
        "name": "Myrmex",
        "rank": "genus"
    },
    {
        "id": "367389",
        "parent_id": "48736",
        "name": "Dryophthorinae",
        "rank": "subfamily"
    },
    {
        "id": "1100887",
        "parent_id": "367389",
        "name": "Orthognathini",
        "rank": "tribe"
    },
    {
        "id": "1108256",
        "parent_id": "1100887",
        "name": "Rhinostomina",
        "rank": "subtribe"
    },
    {
        "id": "146639",
        "parent_id": "1108256",
        "name": "Rhinostomus",
        "rank": "genus"
    },
    {
        "id": "146638",
        "parent_id": "146639",
        "name": "Rhinostomus barbirostris",
        "rank": "species"
    },
    {
        "id": "508027",
        "parent_id": "367389",
        "name": "Rhynchophorini",
        "rank": "tribe"
    },
    {
        "id": "1100884",
        "parent_id": "508027",
        "name": "Litosomina",
        "rank": "subtribe"
    },
    {
        "id": "63711",
        "parent_id": "1100884",
        "name": "Sitophilus",
        "rank": "genus"
    },
    {
        "id": "1100881",
        "parent_id": "508027",
        "name": "Rhynchophorina",
        "rank": "subtribe"
    },
    {
        "id": "773712",
        "parent_id": "1100881",
        "name": "Dynamis",
        "rank": "genus"
    },
    {
        "id": "854983",
        "parent_id": "773712",
        "name": "Dynamis borassi",
        "rank": "species"
    },
    {
        "id": "130307",
        "parent_id": "1100881",
        "name": "Rhynchophorus",
        "rank": "genus"
    },
    {
        "id": "304994",
        "parent_id": "130307",
        "name": "Rhynchophorus palmarum",
        "rank": "species"
    },
    {
        "id": "1100886",
        "parent_id": "508027",
        "name": "Sphenophorina",
        "rank": "subtribe"
    },
    {
        "id": "251863",
        "parent_id": "1100886",
        "name": "Cosmopolites",
        "rank": "genus"
    },
    {
        "id": "305001",
        "parent_id": "251863",
        "name": "Cosmopolites sordidus",
        "rank": "species"
    },
    {
        "id": "251865",
        "parent_id": "1100886",
        "name": "Metamasius",
        "rank": "genus"
    },
    {
        "id": "1447222",
        "parent_id": "251865",
        "name": "Metamasius sericeus",
        "rank": "species"
    },
    {
        "id": "211720",
        "parent_id": "1100886",
        "name": "Rhodobaenus",
        "rank": "genus"
    },
    {
        "id": "739569",
        "parent_id": "211720",
        "name": "Rhodobaenus apicalis",
        "rank": "species"
    },
    {
        "id": "203294",
        "parent_id": "48736",
        "name": "Entiminae",
        "rank": "subfamily"
    },
    {
        "id": "518273",
        "parent_id": "203294",
        "name": "Eustylini",
        "rank": "tribe"
    },
    {
        "id": "251780",
        "parent_id": "518273",
        "name": "Exophthalmus",
        "rank": "genus"
    },
    {
        "id": "872449",
        "parent_id": "251780",
        "name": "Exophthalmus parentheticus",
        "rank": "species"
    },
    {
        "id": "373747",
        "parent_id": "203294",
        "name": "Naupactini",
        "rank": "tribe"
    },
    {
        "id": "329621",
        "parent_id": "373747",
        "name": "Galapaganus",
        "rank": "genus"
    },
    {
        "id": "329627",
        "parent_id": "329621",
        "name": "Galapaganus howdenae",
        "rank": "species"
    },
    {
        "id": "373574",
        "parent_id": "48736",
        "name": "Molytinae",
        "rank": "subfamily"
    },
    {
        "id": "603132",
        "parent_id": "373574",
        "name": "Conotrachelini",
        "rank": "tribe"
    },
    {
        "id": "278240530",
        "parent_id": "603132",
        "name": "Conotrachelus",
        "rank": "genus"
    },
    {
        "id": "492592",
        "parent_id": "373574",
        "name": "Hylobiini",
        "rank": "tribe"
    },
    {
        "id": "492593",
        "parent_id": "492592",
        "name": "Hylobiina",
        "rank": "subtribe"
    },
    {
        "id": "43977787",
        "parent_id": "492593",
        "name": "Heilipus",
        "rank": "genus"
    },
    {
        "id": "26993813",
        "parent_id": "492593",
        "name": "Heilipus",
        "rank": "genus"
    },
    {
        "id": "38277983",
        "parent_id": "492593",
        "name": "Heilipus",
        "rank": "genus"
    },
    {
        "id": "56249900",
        "parent_id": "492593",
        "name": "Heilipus guttiger",
        "rank": "species"
    },
    {
        "id": "40331641",
        "parent_id": "492593",
        "name": "Marshallius",
        "rank": "genus"
    },
    {
        "id": "39458477",
        "parent_id": "492593",
        "name": "Rhineilipus gyllenhalii",
        "rank": "species"
    },
    {
        "id": "39458596",
        "parent_id": "492593",
        "name": "Rhineilipus",
        "rank": "genus"
    },
    {
        "id": "246113",
        "parent_id": "372852",
        "name": "Lymexyloidea",
        "rank": "superfamily"
    },
    {
        "id": "246114",
        "parent_id": "246113",
        "name": "Lymexylidae",
        "rank": "family"
    },
    {
        "id": "1277494",
        "parent_id": "246114",
        "name": "Atractocerinae",
        "rank": "subfamily"
    },
    {
        "id": "246112",
        "parent_id": "1277494",
        "name": "Atractocerus",
        "rank": "genus"
    },
    {
        "id": "557210",
        "parent_id": "246112",
        "name": "Atractocerus brasiliensis",
        "rank": "species"
    },
    {
        "id": "47593",
        "parent_id": "372852",
        "name": "Tenebrionoidea",
        "rank": "superfamily"
    },
    {
        "id": "85586",
        "parent_id": "47593",
        "name": "Anthicidae",
        "rank": "family"
    },
    {
        "id": "59510",
        "parent_id": "47593",
        "name": "Meloidae",
        "rank": "family"
    },
    {
        "id": "127903",
        "parent_id": "59510",
        "name": "Nemognathinae",
        "rank": "subfamily"
    },
    {
        "id": "524599",
        "parent_id": "127903",
        "name": "Horiini",
        "rank": "tribe"
    },
    {
        "id": "154942",
        "parent_id": "524599",
        "name": "Cissites",
        "rank": "genus"
    },
    {
        "id": "53816",
        "parent_id": "47593",
        "name": "Tenebrionidae",
        "rank": "family"
    },
    {
        "id": "319005",
        "parent_id": "53816",
        "name": "Alleculinae",
        "rank": "subfamily"
    },
    {
        "id": "519246",
        "parent_id": "319005",
        "name": "Alleculini",
        "rank": "tribe"
    },
    {
        "id": "519242",
        "parent_id": "519246",
        "name": "Alleculina",
        "rank": "subtribe"
    },
    {
        "id": "1501780",
        "parent_id": "53816",
        "name": "Blaptinae",
        "rank": "subfamily"
    },
    {
        "id": "1501992",
        "parent_id": "1501780",
        "name": "Platynotini",
        "rank": "tribe"
    },
    {
        "id": "1422375",
        "parent_id": "1501992",
        "name": "Asiopus",
        "rank": "genus"
    },
    {
        "id": "334693",
        "parent_id": "53816",
        "name": "Lagriinae",
        "rank": "subfamily"
    },
    {
        "id": "510302",
        "parent_id": "334693",
        "name": "Goniaderini",
        "rank": "tribe"
    },
    {
        "id": "173190",
        "parent_id": "510302",
        "name": "Anaedus",
        "rank": "genus"
    },
    {
        "id": "510301",
        "parent_id": "334693",
        "name": "Lagriini",
        "rank": "tribe"
    },
    {
        "id": "896012",
        "parent_id": "510301",
        "name": "Statirina",
        "rank": "subtribe"
    },
    {
        "id": "179330",
        "parent_id": "896012",
        "name": "Statira",
        "rank": "genus"
    },
    {
        "id": "428654",
        "parent_id": "53816",
        "name": "Stenochiinae",
        "rank": "subfamily"
    },
    {
        "id": "373666",
        "parent_id": "428654",
        "name": "Cnodalonini",
        "rank": "tribe"
    },
    {
        "id": "546717",
        "parent_id": "373666",
        "name": "Cyrtosoma",
        "rank": "genus"
    },
    {
        "id": "319025",
        "parent_id": "53816",
        "name": "Tenebrioninae",
        "rank": "subfamily"
    },
    {
        "id": "373839",
        "parent_id": "319025",
        "name": "Tenebrionini",
        "rank": "tribe"
    },
    {
        "id": "329756",
        "parent_id": "373839",
        "name": "Zophobas",
        "rank": "genus"
    },
    {
        "id": "889234",
        "parent_id": "329756",
        "name": "Macrozophobas",
        "rank": "subgenus"
    },
    {
        "id": "889239",
        "parent_id": "889234",
        "name": "Zophobas maculicollis",
        "rank": "species"
    },
    {
        "id": "372854",
        "parent_id": "71130",
        "name": "Elateriformia",
        "rank": "infraorder"
    },
    {
        "id": "54965",
        "parent_id": "372854",
        "name": "Buprestoidea",
        "rank": "superfamily"
    },
    {
        "id": "54964",
        "parent_id": "54965",
        "name": "Buprestidae",
        "rank": "family"
    },
    {
        "id": "510063",
        "parent_id": "54964",
        "name": "Agrilinae",
        "rank": "subfamily"
    },
    {
        "id": "510064",
        "parent_id": "510063",
        "name": "Tracheini",
        "rank": "tribe"
    },
    {
        "id": "176337",
        "parent_id": "510064",
        "name": "Pachyschelus",
        "rank": "genus"
    },
    {
        "id": "471331",
        "parent_id": "54964",
        "name": "Buprestinae",
        "rank": "subfamily"
    },
    {
        "id": "510084",
        "parent_id": "471331",
        "name": "Chrysobothrini",
        "rank": "tribe"
    },
    {
        "id": "253013",
        "parent_id": "510084",
        "name": "Colobogaster",
        "rank": "genus"
    },
    {
        "id": "333626",
        "parent_id": "54964",
        "name": "Chrysochroinae",
        "rank": "subfamily"
    },
    {
        "id": "566030",
        "parent_id": "333626",
        "name": "Paraleptodemini",
        "rank": "tribe"
    },
    {
        "id": "54958",
        "parent_id": "566030",
        "name": "Euchroma",
        "rank": "genus"
    },
    {
        "id": "311087",
        "parent_id": "54958",
        "name": "Euchroma giganteum",
        "rank": "species"
    },
    {
        "id": "130839",
        "parent_id": "372854",
        "name": "Byrrhoidea",
        "rank": "superfamily"
    },
    {
        "id": "272574",
        "parent_id": "130839",
        "name": "Callirhipidae",
        "rank": "family"
    },
    {
        "id": "272571",
        "parent_id": "272574",
        "name": "Callirhipis",
        "rank": "genus"
    },
    {
        "id": "342445",
        "parent_id": "130839",
        "name": "Chelonariidae",
        "rank": "family"
    },
    {
        "id": "363816",
        "parent_id": "342445",
        "name": "Chelonarium",
        "rank": "genus"
    },
    {
        "id": "173240",
        "parent_id": "130839",
        "name": "Ptilodactylidae",
        "rank": "family"
    },
    {
        "id": "128709",
        "parent_id": "372854",
        "name": "Dascilloidea",
        "rank": "superfamily"
    },
    {
        "id": "154331",
        "parent_id": "128709",
        "name": "Rhipiceridae",
        "rank": "family"
    },
    {
        "id": "154332",
        "parent_id": "154331",
        "name": "Sandalus",
        "rank": "genus"
    },
    {
        "id": "47207",
        "parent_id": "372854",
        "name": "Elateroidea",
        "rank": "superfamily"
    },
    {
        "id": "176417",
        "parent_id": "47207",
        "name": "Artematopodidae",
        "rank": "family"
    },
    {
        "id": "929546",
        "parent_id": "176417",
        "name": "Artematopus",
        "rank": "genus"
    },
    {
        "id": "52932",
        "parent_id": "47207",
        "name": "Cantharidae",
        "rank": "family"
    },
    {
        "id": "529316",
        "parent_id": "52932",
        "name": "Chauliognathinae",
        "rank": "subfamily"
    },
    {
        "id": "529318",
        "parent_id": "529316",
        "name": "Chauliognathini",
        "rank": "tribe"
    },
    {
        "id": "52933",
        "parent_id": "529318",
        "name": "Chauliognathus",
        "rank": "genus"
    },
    {
        "id": "53248",
        "parent_id": "47207",
        "name": "Elateridae",
        "rank": "family"
    },
    {
        "id": "425228",
        "parent_id": "53248",
        "name": "Agrypninae",
        "rank": "subfamily"
    },
    {
        "id": "373621",
        "parent_id": "425228",
        "name": "Agrypnini",
        "rank": "tribe"
    },
    {
        "id": "177576",
        "parent_id": "373621",
        "name": "Lacon",
        "rank": "genus"
    },
    {
        "id": "1176352",
        "parent_id": "177576",
        "name": "Lacon pollinaria",
        "rank": "species"
    },
    {
        "id": "373595",
        "parent_id": "425228",
        "name": "Hemirhipini",
        "rank": "tribe"
    },
    {
        "id": "388670999",
        "parent_id": "373595",
        "name": "Chalcolepidius",
        "rank": "genus"
    },
    {
        "id": "42859405",
        "parent_id": "373595",
        "name": "Chalcolepidius",
        "rank": "genus"
    },
    {
        "id": "31679633",
        "parent_id": "373595",
        "name": "Chalcolepidius erythroloma",
        "rank": "species"
    },
    {
        "id": "1117130",
        "parent_id": "425228",
        "name": "Platycrepidiini",
        "rank": "tribe"
    },
    {
        "id": "545071",
        "parent_id": "1117130",
        "name": "Platycrepidius",
        "rank": "genus"
    },
    {
        "id": "496965",
        "parent_id": "425228",
        "name": "Pyrophorini",
        "rank": "tribe"
    },
    {
        "id": "253230",
        "parent_id": "496965",
        "name": "Pyrophorus",
        "rank": "genus"
    },
    {
        "id": "367025",
        "parent_id": "53248",
        "name": "Elaterinae",
        "rank": "subfamily"
    },
    {
        "id": "367026",
        "parent_id": "367025",
        "name": "Ampedini",
        "rank": "tribe"
    },
    {
        "id": "520489",
        "parent_id": "367026",
        "name": "Dicrepidiina",
        "rank": "subtribe"
    },
    {
        "id": "509690",
        "parent_id": "53248",
        "name": "Semiotinae",
        "rank": "subfamily"
    },
    {
        "id": "326246",
        "parent_id": "509690",
        "name": "Semiotus",
        "rank": "genus"
    },
    {
        "id": "490132",
        "parent_id": "326246",
        "name": "Semiotus ligneus",
        "rank": "species"
    },
    {
        "id": "47731",
        "parent_id": "47207",
        "name": "Lampyridae",
        "rank": "family"
    },
    {
        "id": "460312",
        "parent_id": "47731",
        "name": "Lampyrinae",
        "rank": "subfamily"
    },
    {
        "id": "529300",
        "parent_id": "460312",
        "name": "Cratomorphini",
        "rank": "tribe"
    },
    {
        "id": "322952",
        "parent_id": "529300",
        "name": "Aspisoma",
        "rank": "genus"
    },
    {
        "id": "870691",
        "parent_id": "322952",
        "name": "Aspisoma physonotum",
        "rank": "species"
    },
    {
        "id": "529304",
        "parent_id": "47731",
        "name": "Photurinae",
        "rank": "subfamily"
    },
    {
        "id": "49360",
        "parent_id": "47207",
        "name": "Lycidae",
        "rank": "family"
    },
    {
        "id": "529311",
        "parent_id": "49360",
        "name": "Lycinae",
        "rank": "subfamily"
    },
    {
        "id": "529312",
        "parent_id": "529311",
        "name": "Calopterini",
        "rank": "tribe"
    },
    {
        "id": "84614",
        "parent_id": "529312",
        "name": "Calopteron",
        "rank": "genus"
    },
    {
        "id": "47206",
        "parent_id": "47207",
        "name": "Phengodidae",
        "rank": "family"
    },
    {
        "id": "1251187",
        "parent_id": "47206",
        "name": "Phengodinae",
        "rank": "subfamily"
    },
    {
        "id": "145633",
        "parent_id": "1251187",
        "name": "Pseudophengodes",
        "rank": "genus"
    },
    {
        "id": "702480",
        "parent_id": "71130",
        "name": "Scarabaeiformia",
        "rank": "infraorder"
    },
    {
        "id": "48202",
        "parent_id": "702480",
        "name": "Scarabaeoidea",
        "rank": "superfamily"
    },
    {
        "id": "84443",
        "parent_id": "48202",
        "name": "Passalidae",
        "rank": "family"
    },
    {
        "id": "564948",
        "parent_id": "84443",
        "name": "Passalinae",
        "rank": "subfamily"
    },
    {
        "id": "773548",
        "parent_id": "564948",
        "name": "Proculini",
        "rank": "tribe"
    },
    {
        "id": "252369",
        "parent_id": "773548",
        "name": "Veturius",
        "rank": "genus"
    },
    {
        "id": "48201",
        "parent_id": "48202",
        "name": "Scarabaeidae",
        "rank": "family"
    },
    {
        "id": "51977",
        "parent_id": "48201",
        "name": "Aphodiinae",
        "rank": "subfamily"
    },
    {
        "id": "373640",
        "parent_id": "51977",
        "name": "Aphodiini",
        "rank": "tribe"
    },
    {
        "id": "127588",
        "parent_id": "48201",
        "name": "Cetoniinae",
        "rank": "subfamily"
    },
    {
        "id": "244822",
        "parent_id": "127588",
        "name": "Gymnetini",
        "rank": "tribe"
    },
    {
        "id": "1583205",
        "parent_id": "244822",
        "name": "Gymnetina",
        "rank": "subtribe"
    },
    {
        "id": "204574",
        "parent_id": "1583205",
        "name": "Gymnetis",
        "rank": "genus"
    },
    {
        "id": "1248755",
        "parent_id": "204574",
        "name": "Gymnetis balzarica",
        "rank": "species"
    },
    {
        "id": "136361",
        "parent_id": "48201",
        "name": "Dynastinae",
        "rank": "subfamily"
    },
    {
        "id": "502785",
        "parent_id": "136361",
        "name": "Cyclocephalini",
        "rank": "tribe"
    },
    {
        "id": "250990",
        "parent_id": "502785",
        "name": "Ancognatha",
        "rank": "genus"
    },
    {
        "id": "1514306",
        "parent_id": "250990",
        "name": "Ancognatha atacazo",
        "rank": "species"
    },
    {
        "id": "250991",
        "parent_id": "502785",
        "name": "Aspidolea",
        "rank": "genus"
    },
    {
        "id": "266983",
        "parent_id": "250991",
        "name": "Aspidolea fuliginea",
        "rank": "species"
    },
    {
        "id": "301476",
        "parent_id": "250991",
        "name": "Aspidolea singularis",
        "rank": "species"
    },
    {
        "id": "20832753",
        "parent_id": "502785",
        "name": "Cyclocephala",
        "rank": "genus"
    },
    {
        "id": "19335356",
        "parent_id": "502785",
        "name": "Cyclocephala",
        "rank": "genus"
    },
    {
        "id": "19272770",
        "parent_id": "502785",
        "name": "Cyclocephala",
        "rank": "genus"
    },
    {
        "id": "19335342",
        "parent_id": "502785",
        "name": "Cyclocephala amazona",
        "rank": "species"
    },
    {
        "id": "19419413",
        "parent_id": "502785",
        "name": "Cyclocephala amazona",
        "rank": "species"
    },
    {
        "id": "349441315",
        "parent_id": "502785",
        "name": "Cyclocephala lunulata",
        "rank": "species"
    },
    {
        "id": "347437035",
        "parent_id": "502785",
        "name": "Cyclocephala lunulata",
        "rank": "species"
    },
    {
        "id": "16119364",
        "parent_id": "502785",
        "name": "Cyclocephala lunulata",
        "rank": "species"
    },
    {
        "id": "20066761",
        "parent_id": "502785",
    "name": "Cyclocephala mafaffa",
    "rank": "species"
    },
    {
        "id": "335675101",
        "parent_id": "502785",
        "name": "Cyclocephala melanocephala",
        "rank": "species"
    },
    {
        "id": "274657821",
        "parent_id": "502785",
        "name": "Cyclocephala sexpunctata",
        "rank": "species"
    },
    {
        "id": "424298",
        "parent_id": "136361",
        "name": "Oryctini",
        "rank": "tribe"
    },
    {
        "id": "13419662",
        "parent_id": "424298",
        "name": "Coelosis biloba",
        "rank": "species"
    },
    {
        "id": "37897550",
        "parent_id": "424298",
        "name": "Coelosis biloba",
        "rank": "species"
    },
    {
        "id": "347092819",
        "parent_id": "424298",
        "name": "Coelosis biloba",
        "rank": "species"
    },
    {
        "id": "14295034",
        "parent_id": "424298",
        "name": "Coelosis biloba",
        "rank": "species"
    },
    {
        "id": "252368",
        "parent_id": "424298",
        "name": "Heterogomphus",
        "rank": "genus"
    },
    {
        "id": "636409",
        "parent_id": "252368",
        "name": "Heterogomphus bourcieri",
        "rank": "species"
    },
    {
        "id": "196310",
        "parent_id": "424298",
        "name": "Strategus",
        "rank": "genus"
    },
    {
        "id": "48200",
        "parent_id": "48201",
        "name": "Melolonthinae",
        "rank": "subfamily"
    },
    {
        "id": "520064",
        "parent_id": "48200",
        "name": "Macrodactylini",
        "rank": "tribe"
    },
    {
        "id": "984783",
        "parent_id": "520064",
        "name": "Faula",
        "rank": "genus"
    },
    {
        "id": "984791",
        "parent_id": "984783",
        "name": "Faula squamulifera",
        "rank": "species"
    },
    {
        "id": "528051",
        "parent_id": "48200",
        "name": "Rhizotrogini",
        "rank": "tribe"
    },
    {
        "id": "84629",
        "parent_id": "528051",
        "name": "Phyllophaga",
        "rank": "genus"
    },
    {
        "id": "48857",
        "parent_id": "48201",
        "name": "Rutelinae",
        "rank": "subfamily"
    },
    {
        "id": "805257",
        "parent_id": "48857",
        "name": "Anatistini",
        "rank": "tribe"
    },
    {
        "id": "346931890",
        "parent_id": "805257",
        "name": "Spodochlamys",
        "rank": "genus"
    },
    {
        "id": "291829615",
        "parent_id": "805257",
        "name": "Spodochlamys",
        "rank": "genus"
    },
    {
        "id": "805256",
        "parent_id": "805257",
        "name": "Spodochlamys",
        "rank": "genus"
    },
    {
        "id": "15368833",
        "parent_id": "48857",
        "name": "Anomalini",
        "rank": "tribe"
    },
    {
        "id": "1582187",
        "parent_id": "425997",
        "name": "Anomalina",
        "rank": "subtribe"
    },
    {
        "id": "344303120",
        "parent_id": "1582187",
        "name": "Anomala",
        "rank": "genus"
    },
    {
        "id": "528311",
        "parent_id": "48857",
        "name": "Geniatini",
        "rank": "tribe"
    },
    {
        "id": "554348",
        "parent_id": "528311",
        "name": "Trizogeniates",
        "rank": "genus"
    },
    {
        "id": "520047",
        "parent_id": "48857",
        "name": "Rutelini",
        "rank": "tribe"
    },
    {
        "id": "1150576",
        "parent_id": "520047",
        "name": "Anticheirina",
        "rank": "subtribe"
    },
    {
        "id": "121725",
        "parent_id": "1150576",
        "name": "Macraspis",
        "rank": "genus"
    },
    {
        "id": "944022",
        "parent_id": "520047",
        "name": "Pelidnotina",
        "rank": "subtribe"
    },
    {
        "id": "48850",
        "parent_id": "944022",
        "name": "Pelidnota",
        "rank": "genus"
    },
    {
        "id": "125819",
        "parent_id": "48201",
        "name": "Scarabaeinae",
        "rank": "subfamily"
    },
    {
        "id": "362585",
        "parent_id": "125819",
        "name": "Coprini",
        "rank": "tribe"
    },
    {
        "id": "784708",
        "parent_id": "125819",
        "name": "Deltochilini",
        "rank": "tribe"
    },
    {
        "id": "42335042",
        "parent_id": "784708",
        "name": "Canthon angustatus",
        "rank": "species"
    },
    {
        "id": "365267890",
        "parent_id": "784708",
        "name": "Canthon angustatus",
        "rank": "species"
    },
    {
        "id": "1657492",
        "parent_id": "125819",
        "name": "Dichotomiini",
        "rank": "tribe"
    },
    {
        "id": "129578",
        "parent_id": "1657492",
        "name": "Dichotomius",
        "rank": "genus"
    },
    {
        "id": "1133075",
        "parent_id": "129578",
        "name": "Dichotomius reclinatus",
        "rank": "species"
    },
    {
        "id": "373755",
        "parent_id": "125819",
        "name": "Onthophagini",
        "rank": "tribe"
    },
    {
        "id": "120366",
        "parent_id": "373755",
        "name": "Onthophagus",
        "rank": "genus"
    },
    {
        "id": "372870",
        "parent_id": "71130",
        "name": "Staphyliniformia",
        "rank": "infraorder"
    },
    {
        "id": "68870",
        "parent_id": "372870",
        "name": "Histeroidea",
        "rank": "superfamily"
    },
    {
        "id": "68869",
        "parent_id": "68870",
        "name": "Histeridae",
        "rank": "family"
    },
    {
        "id": "373450",
        "parent_id": "68869",
        "name": "Histerinae",
        "rank": "subfamily"
    },
    {
        "id": "534896",
        "parent_id": "373450",
        "name": "Histerini",
        "rank": "tribe"
    },
    {
        "id": "534883",
        "parent_id": "373450",
        "name": "Hololeptini",
        "rank": "tribe"
    },
    {
        "id": "177803",
        "parent_id": "534883",
        "name": "Hololepta",
        "rank": "genus"
    },
    {
        "id": "127445",
        "parent_id": "372870",
        "name": "Hydrophiloidea",
        "rank": "superfamily"
    },
    {
        "id": "127444",
        "parent_id": "127445",
        "name": "Hydrophilidae",
        "rank": "family"
    },
    {
        "id": "465808",
        "parent_id": "127444",
        "name": "Hydrophilinae",
        "rank": "subfamily"
    },
    {
        "id": "373716",
        "parent_id": "465808",
        "name": "Hydrophilini",
        "rank": "tribe"
    },
    {
        "id": "133623",
        "parent_id": "373716",
        "name": "Tropisternus",
        "rank": "genus"
    },
    {
        "id": "366992",
        "parent_id": "133623",
        "name": "Tropisternus collaris",
        "rank": "species"
    },
    {
        "id": "48311",
        "parent_id": "372870",
        "name": "Staphylinoidea",
        "rank": "superfamily"
    },
    {
        "id": "47951",
        "parent_id": "48311",
        "name": "Staphylinidae",
        "rank": "family"
    },
    {
        "id": "373437",
        "parent_id": "47951",
        "name": "Paederinae",
        "rank": "subfamily"
    },
    {
        "id": "774081",
        "parent_id": "373437",
        "name": "Lathrobiini",
        "rank": "tribe"
    },
    {
        "id": "373888",
        "parent_id": "774081",
        "name": "Medonina",
        "rank": "subtribe"
    },
    {
        "id": "172695",
        "parent_id": "373888",
        "name": "Achenomorphus",
        "rank": "genus"
    },
    {
        "id": "373766",
        "parent_id": "373437",
        "name": "Paederini",
        "rank": "tribe"
    },
    {
        "id": "510499",
        "parent_id": "373766",
        "name": "Paederina",
        "rank": "subtribe"
    },
    {
        "id": "132026",
        "parent_id": "510499",
        "name": "Paederus",
        "rank": "genus"
    },
    {
        "id": "847568",
        "parent_id": "132026",
        "name": "Paederus ornaticornis",
        "rank": "species"
    },
    {
        "id": "510500",
        "parent_id": "373437",
        "name": "Pinophilini",
        "rank": "tribe"
    },
    {
        "id": "776031",
        "parent_id": "510500",
        "name": "Pinophilina",
        "rank": "subtribe"
    },
    {
        "id": "359911",
        "parent_id": "47951",
        "name": "Staphylininae",
        "rank": "subfamily"
    },
    {
        "id": "359910",
        "parent_id": "359911",
        "name": "Staphylinini",
        "rank": "tribe"
    },
    {
        "id": "511340",
        "parent_id": "359910",
        "name": "Xanthopygina",
        "rank": "subtribe"
    },
    {
        "id": "251230",
        "parent_id": "511340",
        "name": "Nordus",
        "rank": "genus"
    },
    {
        "id": "1431701",
        "parent_id": "511340",
        "name": "Photinopygus",
        "rank": "genus"
    },
    {
        "id": "497498",
        "parent_id": "47951",
        "name": "Steninae",
        "rank": "subfamily"
    },
    {
        "id": "131962",
        "parent_id": "497498",
        "name": "Stenus",
        "rank": "genus"
    },
    {
        "id": "47793",
        "parent_id": "184884",
        "name": "Dermaptera",
        "rank": "order"
    },
    {
        "id": "713334",
        "parent_id": "47793",
        "name": "Neodermaptera",
        "rank": "suborder"
    },
    {
        "id": "713335",
        "parent_id": "713334",
        "name": "Epidermaptera",
        "rank": "infraorder"
    },
    {
        "id": "949881",
        "parent_id": "713335",
        "name": "Eteodermaptera",
        "rank": "parvorder"
    },
    {
        "id": "713337",
        "parent_id": "949881",
        "name": "Forficuloidea",
        "rank": "superfamily"
    },
    {
        "id": "49528",
        "parent_id": "713337",
        "name": "Forficulidae",
        "rank": "family"
    },
    {
        "id": "713362",
        "parent_id": "49528",
        "name": "Skendylinae",
        "rank": "subfamily"
    },
    {
        "id": "196496",
        "parent_id": "713337",
        "name": "Spongiphoridae",
        "rank": "family"
    },
    {
        "id": "713380",
        "parent_id": "196496",
        "name": "Spongiphorinae",
        "rank": "subfamily"
    },
    {
        "id": "252387",
        "parent_id": "713380",
        "name": "Purex",
        "rank": "genus"
    },
    {
        "id": "949883",
        "parent_id": "713335",
        "name": "Metadermaptera",
        "rank": "parvorder"
    },
    {
        "id": "713340",
        "parent_id": "949883",
        "name": "Anisolabidoidea",
        "rank": "superfamily"
    },
    {
        "id": "245158",
        "parent_id": "713340",
        "name": "Anisolabididae",
        "rank": "family"
    },
    {
        "id": "713398",
        "parent_id": "245158",
        "name": "Anisolabidinae",
        "rank": "subfamily"
    },
    {
        "id": "345792630",
        "parent_id": "713398",
        "name": "Carcinophora",
        "rank": "genus"
    },
    {
        "id": "268835753",
        "parent_id": "713398",
        "name": "Carcinophora",
        "rank": "genus"
    },
    {
        "id": "268835467",
        "parent_id": "713398",
        "name": "Carcinophora",
        "rank": "genus"
    },
    {
        "id": "303250479",
        "parent_id": "713398",
        "name": "Carcinophora americana",
        "rank": "species"
    },
    {
        "id": "17744498",
        "parent_id": "713398",
        "name": "Carcinophora americana",
        "rank": "species"
    },
    {
        "id": "47822",
        "parent_id": "184884",
        "name": "Diptera",
        "rank": "order"
    },
    {
        "id": "48091",
        "parent_id": "47822",
        "name": "Brachycera",
        "rank": "suborder"
    },
    {
        "id": "372853",
        "parent_id": "48091",
        "name": "Cyclorrhapha",
        "rank": "infraorder"
    },
    {
        "id": "414448",
        "parent_id": "372853",
        "name": "Aschiza",
        "rank": "zoosection"
    },
    {
        "id": "55351",
        "parent_id": "414448",
        "name": "Phoridae",
        "rank": "family"
    },
    {
        "id": "49995",
        "parent_id": "414448",
        "name": "Syrphidae",
        "rank": "family"
    },
    {
        "id": "326181",
        "parent_id": "49995",
        "name": "Eristalinae",
        "rank": "subfamily"
    },
    {
        "id": "364082",
        "parent_id": "326181",
        "name": "Eristalini",
        "rank": "tribe"
    },
    {
        "id": "520020",
        "parent_id": "364082",
        "name": "Eristalina",
        "rank": "subtribe"
    },
    {
        "id": "55265",
        "parent_id": "520020",
        "name": "Palpada",
        "rank": "genus"
    },
    {
        "id": "479390",
        "parent_id": "326181",
        "name": "Volucellini",
        "rank": "tribe"
    },
    {
        "id": "128846",
        "parent_id": "479390",
        "name": "Copestylum",
        "rank": "genus"
    },
    {
        "id": "1340369",
        "parent_id": "128846",
        "name": "Phalacromya",
        "rank": "subgenus"
    },
    {
        "id": "1357053",
        "parent_id": "1340369",
        "name": "Copestylum vagum",
        "rank": "complex"
    },
    {
        "id": "322891",
        "parent_id": "479390",
        "name": "Ornidia",
        "rank": "genus"
    },
    {
        "id": "186841",
        "parent_id": "49995",
        "name": "Syrphinae",
        "rank": "subfamily"
    },
    {
        "id": "121991",
        "parent_id": "186841",
        "name": "Syrphini",
        "rank": "tribe"
    },
    {
        "id": "267572267",
        "parent_id": "121991",
        "name": "Toxomerus",
        "rank": "genus"
    },
    {
        "id": "261413361",
        "parent_id": "121991",
        "name": "Toxomerus",
        "rank": "genus"
    },
    {
        "id": "28510652",
        "parent_id": "121991",
        "name": "Toxomerus",
        "rank": "genus"
    },
    {
        "id": "42427859",
        "parent_id": "121991",
        "name": "Toxomerus",
        "rank": "genus"
    },
    {
        "id": "28530783",
        "parent_id": "121991",
        "name": "Toxomerus",
        "rank": "genus"
    },
    {
        "id": "57347623",
        "parent_id": "121991",
        "name": "Toxomerus virgulatus",
        "rank": "species"
    },
    {
        "id": "48089",
        "parent_id": "372853",
        "name": "Schizophora",
        "rank": "zoosection"
    },
    {
        "id": "48088",
        "parent_id": "48089",
        "name": "Acalyptratae",
        "rank": "zoosubsection"
    },
    {
        "id": "555548",
        "parent_id": "48088",
        "name": "Ephydroidea",
        "rank": "superfamily"
    },
    {
        "id": "67742",
        "parent_id": "555548",
        "name": "Drosophilidae",
        "rank": "family"
    },
    {
        "id": "544543",
        "parent_id": "67742",
        "name": "Drosophilinae",
        "rank": "subfamily"
    },
    {
        "id": "84670",
        "parent_id": "555548",
        "name": "Ephydridae",
        "rank": "family"
    },
    {
        "id": "774561",
        "parent_id": "48088",
        "name": "Lauxanioidea",
        "rank": "superfamily"
    },
    {
        "id": "118991",
        "parent_id": "774561",
        "name": "Lauxaniidae",
        "rank": "family"
    },
    {
        "id": "516071",
        "parent_id": "118991",
        "name": "Lauxaniinae",
        "rank": "subfamily"
    },
    {
        "id": "603713",
        "parent_id": "48088",
        "name": "Nerioidea",
        "rank": "superfamily"
    },
    {
        "id": "132187",
        "parent_id": "603713",
        "name": "Micropezidae",
        "rank": "family"
    },
    {
        "id": "488802",
        "parent_id": "132187",
        "name": "Taeniapterinae",
        "rank": "subfamily"
    },
    {
        "id": "553930",
        "parent_id": "488802",
        "name": "Scipopus",
        "rank": "genus"
    },
    {
        "id": "132101",
        "parent_id": "603713",
        "name": "Neriidae",
        "rank": "family"
    },
    {
        "id": "134126",
        "parent_id": "132101",
        "name": "Glyphidops",
        "rank": "genus"
    },
    {
        "id": "908812",
        "parent_id": "132101",
        "name": "Nerius",
        "rank": "genus"
    },
    {
        "id": "70139",
        "parent_id": "48088",
        "name": "Sciomyzoidea",
        "rank": "superfamily"
    },
    {
        "id": "133915",
        "parent_id": "70139",
        "name": "Ropalomeridae",
        "rank": "family"
    },
    {
        "id": "70140",
        "parent_id": "70139",
        "name": "Sepsidae",
        "rank": "family"
    },
    {
        "id": "129432",
        "parent_id": "70140",
        "name": "Sepsis",
        "rank": "genus"
    },
    {
        "id": "62006",
        "parent_id": "48088",
        "name": "Tephritoidea",
        "rank": "superfamily"
    },
    {
        "id": "122133",
        "parent_id": "62006",
        "name": "Pyrgotidae",
        "rank": "family"
    },
    {
        "id": "475027",
        "parent_id": "62006",
        "name": "Richardiidae",
        "rank": "family"
    },
    {
        "id": "500745",
        "parent_id": "475027",
        "name": "Richardia",
        "rank": "genus"
    },
    {
        "id": "47990",
        "parent_id": "62006",
        "name": "Tephritidae",
        "rank": "family"
    },
    {
        "id": "357366",
        "parent_id": "47990",
        "name": "Trypetinae",
        "rank": "subfamily"
    },
    {
        "id": "546034",
        "parent_id": "357366",
        "name": "Toxotrypanini",
        "rank": "tribe"
    },
    {
        "id": "209117",
        "parent_id": "546034",
        "name": "Anastrepha",
        "rank": "genus"
    },
    {
        "id": "125458",
        "parent_id": "62006",
        "name": "Ulidiidae",
        "rank": "family"
    },
    {
        "id": "490989",
        "parent_id": "125458",
        "name": "Ulidiinae",
        "rank": "subfamily"
    },
    {
        "id": "1068747",
        "parent_id": "490989",
        "name": "Pterocallini",
        "rank": "tribe"
    },
    {
        "id": "500786",
        "parent_id": "1068747",
        "name": "Pterocalla",
        "rank": "genus"
    },
    {
        "id": "342767",
        "parent_id": "48089",
        "name": "Calyptratae",
        "rank": "zoosubsection"
    },
    {
        "id": "54992",
        "parent_id": "342767",
        "name": "Muscoidea",
        "rank": "superfamily"
    },
    {
        "id": "70144",
        "parent_id": "54992",
        "name": "Muscidae",
        "rank": "family"
    },
    {
        "id": "622795",
        "parent_id": "70144",
        "name": "Muscinae",
        "rank": "subfamily"
    },
    {
        "id": "645308",
        "parent_id": "622795",
        "name": "Muscini",
        "rank": "tribe"
    },
    {
        "id": "329903",
        "parent_id": "645308",
        "name": "Morellia",
        "rank": "genus"
    },
    {
        "id": "120157",
        "parent_id": "645308",
        "name": "Musca",
        "rank": "genus"
    },
    {
        "id": "356157",
        "parent_id": "342767",
        "name": "Oestroidea",
        "rank": "superfamily"
    },
    {
        "id": "61860",
        "parent_id": "356157",
        "name": "Calliphoridae",
        "rank": "family"
    },
    {
        "id": "337742",
        "parent_id": "61860",
        "name": "Chrysomyinae",
        "rank": "subfamily"
    },
    {
        "id": "201283",
        "parent_id": "337742",
        "name": "Chrysomya",
        "rank": "genus"
    },
    {
        "id": "202179",
        "parent_id": "61860",
        "name": "Luciliinae",
        "rank": "subfamily"
    },
    {
        "id": "1239927",
        "parent_id": "202179",
        "name": "Luciliini",
        "rank": "tribe"
    },
    {
        "id": "61858",
        "parent_id": "1239927",
        "name": "Lucilia",
        "rank": "genus"
    },
    {
        "id": "154882",
        "parent_id": "356157",
        "name": "Oestridae",
        "rank": "family"
    },
    {
        "id": "627002",
        "parent_id": "154882",
        "name": "Cuterebrinae",
        "rank": "subfamily"
    },
    {
        "id": "346226",
        "parent_id": "627002",
        "name": "Dermatobia",
        "rank": "genus"
    },
    {
        "id": "346227",
        "parent_id": "346226",
        "name": "Dermatobia hominis",
        "rank": "species"
    },
    {
        "id": "52910",
        "parent_id": "356157",
        "name": "Sarcophagidae",
        "rank": "family"
    },
    {
        "id": "358525",
        "parent_id": "52910",
        "name": "Sarcophaginae",
        "rank": "subfamily"
    },
    {
        "id": "120489",
        "parent_id": "358525",
        "name": "Sarcophaga",
        "rank": "genus"
    },
    {
        "id": "51953",
        "parent_id": "356157",
        "name": "Tachinidae",
        "rank": "family"
    },
    {
        "id": "367245",
        "parent_id": "51953",
        "name": "Dexiinae",
        "rank": "subfamily"
    },
    {
        "id": "447066",
        "parent_id": "367245",
        "name": "Sophiini",
        "rank": "tribe"
    },
    {
        "id": "85355",
        "parent_id": "447066",
        "name": "Cordyligaster",
        "rank": "genus"
    },
    {
        "id": "469709",
        "parent_id": "367245",
        "name": "Thelairini",
        "rank": "tribe"
    },
    {
        "id": "950452",
        "parent_id": "469709",
        "name": "Xanthodexia",
        "rank": "genus"
    },
    {
        "id": "950451",
        "parent_id": "950452",
        "name": "Xanthodexia sericea",
        "rank": "species"
    },
    {
        "id": "481485",
        "parent_id": "51953",
        "name": "Exoristinae",
        "rank": "subfamily"
    },
    {
        "id": "336739",
        "parent_id": "481485",
        "name": "Goniini",
        "rank": "tribe"
    },
    {
        "id": "336738",
        "parent_id": "336739",
        "name": "Leschenaultia",
        "rank": "genus"
    },
    {
        "id": "487997",
        "parent_id": "481485",
        "name": "Winthemiini",
        "rank": "tribe"
    },
    {
        "id": "120537",
        "parent_id": "487997",
        "name": "Winthemia",
        "rank": "genus"
    },
    {
        "id": "147945",
        "parent_id": "51953",
        "name": "Tachininae",
        "rank": "subfamily"
    },
    {
        "id": "467324",
        "parent_id": "147945",
        "name": "Leskiini",
        "rank": "tribe"
    },
    {
        "id": "477507",
        "parent_id": "467324",
        "name": "Leskia",
        "rank": "genus"
    },
    {
        "id": "147946",
        "parent_id": "147945",
        "name": "Tachinini",
        "rank": "tribe"
    },
    {
        "id": "372865",
        "parent_id": "48091",
        "name": "Orthorrhapha",
        "rank": "infraorder"
    },
    {
        "id": "354603",
        "parent_id": "372865",
        "name": "Asiloidea",
        "rank": "superfamily"
    },
    {
        "id": "47982",
        "parent_id": "354603",
        "name": "Asilidae",
        "rank": "family"
    },
    {
        "id": "326683",
        "parent_id": "47982",
        "name": "Asilinae",
        "rank": "subfamily"
    },
    {
        "id": "639522",
        "parent_id": "326683",
        "name": "Apocleini",
        "rank": "tribe"
    },
    {
        "id": "61636",
        "parent_id": "639522",
        "name": "Mallophora",
        "rank": "genus"
    },
    {
        "id": "366385",
        "parent_id": "47982",
        "name": "Dasypogoninae",
        "rank": "subfamily"
    },
    {
        "id": "1080082",
        "parent_id": "366385",
        "name": "Lastaurini",
        "rank": "tribe"
    },
    {
        "id": "57404857",
        "parent_id": "1080082",
        "name": "Diogmites",
        "rank": "genus"
    },
    {
        "id": "84433",
        "parent_id": "47982",
        "name": "Laphriinae",
        "rank": "subfamily"
    },
    {
        "id": "639844",
        "parent_id": "84433",
        "name": "Atomosiini",
        "rank": "tribe"
    },
    {
        "id": "61566",
        "parent_id": "639844",
        "name": "Atomosia",
        "rank": "genus"
    },
    {
        "id": "861838",
        "parent_id": "639844",
        "name": "Eumecosoma",
        "rank": "genus"
    },
    {
        "id": "318504",
        "parent_id": "372865",
        "name": "Empidoidea",
        "rank": "superfamily"
    },
    {
        "id": "68020",
        "parent_id": "318504",
        "name": "Dolichopodidae",
        "rank": "family"
    },
    {
        "id": "321397",
        "parent_id": "68020",
        "name": "Sciapodinae",
        "rank": "subfamily"
    },
    {
        "id": "1309118",
        "parent_id": "321397",
        "name": "Sciapodini",
        "rank": "tribe"
    },
    {
        "id": "122222",
        "parent_id": "1309118",
        "name": "Condylostylus",
        "rank": "genus"
    },
    {
        "id": "564285",
        "parent_id": "372865",
        "name": "Stratiomyomorpha",
        "rank": "parvorder"
    },
    {
        "id": "245352",
        "parent_id": "564285",
        "name": "Pantophthalmidae",
        "rank": "family"
    },
    {
        "id": "248134",
        "parent_id": "245352",
        "name": "Pantophthalmus",
        "rank": "genus"
    },
    {
        "id": "70127",
        "parent_id": "564285",
        "name": "Stratiomyidae",
        "rank": "family"
    },
    {
        "id": "711638",
        "parent_id": "70127",
        "name": "Hermetiinae",
        "rank": "subfamily"
    },
    {
        "id": "82178",
        "parent_id": "711638",
        "name": "Hermetia",
        "rank": "genus"
    },
    {
        "id": "82177",
        "parent_id": "82178",
        "name": "Hermetia illucens",
        "rank": "species"
    },
    {
        "id": "467635",
        "parent_id": "70127",
        "name": "Sarginae",
        "rank": "subfamily"
    },
    {
        "id": "248143",
        "parent_id": "467635",
        "name": "Merosargus",
        "rank": "genus"
    },
    {
        "id": "211700",
        "parent_id": "467635",
        "name": "Sargus",
        "rank": "genus"
    },
    {
        "id": "342679",
        "parent_id": "372865",
        "name": "Tabanomorpha",
        "rank": "parvorder"
    },
    {
        "id": "47821",
        "parent_id": "342679",
        "name": "Tabanidae",
        "rank": "family"
    },
    {
        "id": "332389",
        "parent_id": "47821",
        "name": "Tabaninae",
        "rank": "subfamily"
    },
    {
        "id": "487467",
        "parent_id": "332389",
        "name": "Tabanini",
        "rank": "tribe"
    },
    {
        "id": "49704",
        "parent_id": "487467",
        "name": "Tabanus",
        "rank": "genus"
    },
    {
        "id": "154259",
        "parent_id": "47822",
        "name": "Nematocera",
        "rank": "suborder"
    },
    {
        "id": "489328",
        "parent_id": "154259",
        "name": "Bibionomorpha",
        "rank": "infraorder"
    },
    {
        "id": "493389",
        "parent_id": "489328",
        "name": "Sciaroidea",
        "rank": "superfamily"
    },
    {
        "id": "85259",
        "parent_id": "493389",
        "name": "Sciaridae",
        "rank": "family"
    },
    {
        "id": "1621452",
        "parent_id": "85259",
        "name": "Sciarinae",
        "rank": "subfamily"
    },
    {
        "id": "248010",
        "parent_id": "1621452",
        "name": "Sciara",
        "rank": "genus"
    },
    {
        "id": "153429",
        "parent_id": "154259",
        "name": "Culicomorpha",
        "rank": "infraorder"
    },
    {
        "id": "509764",
        "parent_id": "153429",
        "name": "Chironomoidea",
        "rank": "superfamily"
    },
    {
        "id": "69803",
        "parent_id": "509764",
        "name": "Ceratopogonidae",
        "rank": "family"
    },
    {
        "id": "366240",
        "parent_id": "69803",
        "name": "Ceratopogoninae",
        "rank": "subfamily"
    },
    {
        "id": "528189",
        "parent_id": "366240",
        "name": "Ceratopogonini",
        "rank": "tribe"
    },
    {
        "id": "248047",
        "parent_id": "528189",
        "name": "Stilobezzia",
        "rank": "genus"
    },
    {
        "id": "558050",
        "parent_id": "248047",
        "name": "Stilobezzia viridis",
        "rank": "species"
    },
    {
        "id": "53275",
        "parent_id": "509764",
        "name": "Chironomidae",
        "rank": "family"
    },
    {
        "id": "319399",
        "parent_id": "53275",
        "name": "Chironominae",
        "rank": "subfamily"
    },
    {
        "id": "129408",
        "parent_id": "319399",
        "name": "Chironomini",
        "rank": "tribe"
    },
    {
        "id": "1559294",
        "parent_id": "129408",
        "name": "Stenochironomus group",
        "rank": "subtribe"
    },
    {
        "id": "247662",
        "parent_id": "1559294",
        "name": "Stenochironomus",
        "rank": "genus"
    },
    {
        "id": "130031",
        "parent_id": "53275",
        "name": "Tanypodinae",
        "rank": "subfamily"
    },
    {
        "id": "1370486",
        "parent_id": "130031",
        "name": "Tanypodini",
        "rank": "tribe"
    },
    {
        "id": "247742",
        "parent_id": "1370486",
        "name": "Tanypus",
        "rank": "genus"
    },
    {
        "id": "63164",
        "parent_id": "509764",
        "name": "Simuliidae",
        "rank": "family"
    },
    {
        "id": "1612007",
        "parent_id": "63164",
        "name": "Simuliinae",
        "rank": "subfamily"
    },
    {
        "id": "1612010",
        "parent_id": "1612007",
        "name": "Simuliini",
        "rank": "tribe"
    },
    {
        "id": "63165",
        "parent_id": "1612010",
        "name": "Simulium",
        "rank": "genus"
    },
    {
        "id": "1458534",
        "parent_id": "63165",
        "name": "Psilopelmia",
        "rank": "subgenus"
    },
    {
        "id": "1668043",
        "parent_id": "1458534",
        "name": "Simulium ochraceum",
        "rank": "complex"
    },
    {
        "id": "513826",
        "parent_id": "153429",
        "name": "Culicoidea",
        "rank": "superfamily"
    },
    {
        "id": "52134",
        "parent_id": "513826",
        "name": "Culicidae",
        "rank": "family"
    },
    {
        "id": "357355",
        "parent_id": "52134",
        "name": "Culicinae",
        "rank": "subfamily"
    },
    {
        "id": "505234",
        "parent_id": "357355",
        "name": "Aedini",
        "rank": "tribe"
    },
    {
        "id": "62989",
        "parent_id": "505234",
        "name": "Aedes",
        "rank": "genus"
    },
    {
        "id": "132757",
        "parent_id": "505234",
        "name": "Psorophora",
        "rank": "genus"
    },
    {
        "id": "552502",
        "parent_id": "357355",
        "name": "Culicini",
        "rank": "tribe"
    },
    {
        "id": "130033",
        "parent_id": "552502",
        "name": "Culex",
        "rank": "genus"
    },
    {
        "id": "552505",
        "parent_id": "357355",
        "name": "Sabethini",
        "rank": "tribe"
    },
    {
        "id": "247988",
        "parent_id": "552505",
        "name": "Trichoprosopon",
        "rank": "genus"
    },
    {
        "id": "774833",
        "parent_id": "154259",
        "name": "Psychodomorpha",
        "rank": "infraorder"
    },
    {
        "id": "52071",
        "parent_id": "774833",
        "name": "Psychodidae",
        "rank": "family"
    },
    {
        "id": "326684",
        "parent_id": "52071",
        "name": "Psychodinae",
        "rank": "subfamily"
    },
    {
        "id": "521655",
        "parent_id": "326684",
        "name": "Paramormiini",
        "rank": "tribe"
    },
    {
        "id": "247953",
        "parent_id": "521655",
        "name": "Clogmia",
        "rank": "genus"
    },
    {
        "id": "179916",
        "parent_id": "154259",
        "name": "Tipulomorpha",
        "rank": "infraorder"
    },
    {
        "id": "51226",
        "parent_id": "179916",
        "name": "Tipuloidea",
        "rank": "superfamily"
    },
    {
        "id": "47992",
        "parent_id": "51226",
        "name": "Limoniidae",
        "rank": "family"
    },
    {
        "id": "547088",
        "parent_id": "47992",
        "name": "Chioneinae",
        "rank": "subfamily"
    },
    {
        "id": "489802",
        "parent_id": "547088",
        "name": "Eriopterini",
        "rank": "tribe"
    },
    {
        "id": "47991",
        "parent_id": "489802",
        "name": "Gonomyia",
        "rank": "genus"
    },
    {
        "id": "247945",
        "parent_id": "489802",
        "name": "Teucholabis",
        "rank": "genus"
    },
    {
        "id": "363484",
        "parent_id": "547088",
        "name": "Styringomyia",
        "rank": "genus"
    },
    {
        "id": "489803",
        "parent_id": "47992",
        "name": "Limnophilinae",
        "rank": "subfamily"
    },
    {
        "id": "489804",
        "parent_id": "489803",
        "name": "Hexatomini",
        "rank": "tribe"
    },
    {
        "id": "247968",
        "parent_id": "489804",
        "name": "Hexatoma",
        "rank": "genus"
    },
    {
        "id": "547089",
        "parent_id": "47992",
        "name": "Limoniinae",
        "rank": "subfamily"
    },
    {
        "id": "489801",
        "parent_id": "547089",
        "name": "Limoniini",
        "rank": "tribe"
    },
    {
        "id": "178126",
        "parent_id": "489801",
        "name": "Geranomyia",
        "rank": "genus"
    },
    {
        "id": "479752",
        "parent_id": "489801",
        "name": "Rhipidia",
        "rank": "genus"
    },
    {
        "id": "51225",
        "parent_id": "51226",
        "name": "Tipulidae",
        "rank": "family"
    },
    {
        "id": "466643",
        "parent_id": "51225",
        "name": "Tipulinae",
        "rank": "subfamily"
    },
    {
        "id": "60393",
        "parent_id": "466643",
        "name": "Tipula",
        "rank": "genus"
    },
    {
        "id": "48011",
        "parent_id": "184884",
        "name": "Ephemeroptera",
        "rank": "order"
    },
    {
        "id": "1659197",
        "parent_id": "48011",
        "name": "Furcatergalia",
        "rank": "suborder"
    },
    {
        "id": "1659198",
        "parent_id": "1659197",
        "name": "Lanceolata",
        "rank": "infraorder"
    },
    {
        "id": "81975",
        "parent_id": "1659198",
        "name": "Leptophlebiidae",
        "rank": "family"
    },
    {
        "id": "1659201",
        "parent_id": "1659197",
        "name": "Scapphodonta",
        "rank": "infraorder"
    },
    {
        "id": "48012",
        "parent_id": "1659201",
        "name": "Ephemeroidea",
        "rank": "superfamily"
    },
    {
        "id": "48008",
        "parent_id": "48012",
        "name": "Ephemeridae",
        "rank": "family"
    },
    {
        "id": "1659205",
        "parent_id": "48008",
        "name": "Hexageniinae",
        "rank": "subfamily"
    },
    {
        "id": "31745013",
        "parent_id": "1659205",
        "name": "Hexagenia albivitta",
        "rank": "species"
    },
    {
        "id": "278081638",
        "parent_id": "1659205",
        "name": "Hexagenia albivitta",
        "rank": "species"
    },
    {
        "id": "1659202",
        "parent_id": "48011",
        "name": "Pisciforma",
        "rank": "suborder"
    },
    {
        "id": "48009",
        "parent_id": "1659202",
        "name": "Baetidae",
        "rank": "family"
    },
    {
        "id": "47744",
        "parent_id": "184884",
        "name": "Hemiptera",
        "rank": "order"
    },
    {
        "id": "125816",
        "parent_id": "47744",
        "name": "Auchenorrhyncha",
        "rank": "suborder"
    },
    {
        "id": "372849",
        "parent_id": "125816",
        "name": "Cicadomorpha",
        "rank": "infraorder"
    },
    {
        "id": "56194",
        "parent_id": "372849",
        "name": "Cercopoidea",
        "rank": "superfamily"
    },
    {
        "id": "1606768",
        "parent_id": "56194",
        "name": "Ischnorhinidae",
        "rank": "family"
    },
    {
        "id": "787216",
        "parent_id": "1606768",
        "name": "Ischnorhininae",
        "rank": "subfamily"
    },
    {
        "id": "787217",
        "parent_id": "787216",
        "name": "Tomaspidini",
        "rank": "tribe"
    },
    {
        "id": "84454",
        "parent_id": "787217",
        "name": "Mahanarva",
        "rank": "genus"
    },
    {
        "id": "498338",
        "parent_id": "787217",
        "name": "Sphenorhina",
        "rank": "genus"
    },
    {
        "id": "847518",
        "parent_id": "498338",
        "name": "Sphenorhina nigricephala",
        "rank": "species"
    },
    {
        "id": "554500",
        "parent_id": "787217",
        "name": "Zulia",
        "rank": "genus"
    },
    {
        "id": "50190",
        "parent_id": "372849",
        "name": "Cicadoidea",
        "rank": "superfamily"
    },
    {
        "id": "50186",
        "parent_id": "50190",
        "name": "Cicadidae",
        "rank": "family"
    },
    {
        "id": "361915",
        "parent_id": "50186",
        "name": "Cicadettinae",
        "rank": "subfamily"
    },
    {
        "id": "556889",
        "parent_id": "361915",
        "name": "Carinetini",
        "rank": "tribe"
    },
    {
        "id": "423961",
        "parent_id": "556889",
        "name": "Carineta",
        "rank": "genus"
    },
    {
        "id": "1617794",
        "parent_id": "423961",
        "name": "Carineta tiarata",
        "rank": "species"
    },
    {
        "id": "209685",
        "parent_id": "50186",
        "name": "Cicadinae",
        "rank": "subfamily"
    },
    {
        "id": "740548",
        "parent_id": "209685",
        "name": "Durangonini",
        "rank": "tribe"
    },
    {
        "id": "40231797",
        "parent_id": "740548",
        "name": "Durangona exechopyga",
        "rank": "species"
    },
    {
        "id": "605029",
        "parent_id": "209685",
        "name": "Fidicinini",
        "rank": "tribe"
    },
    {
        "id": "1595365",
        "parent_id": "605029",
        "name": "Guyalnina",
        "rank": "subtribe"
    },
    {
        "id": "342814927",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "414284334",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "283047271",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "274746705",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "42337015",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "268180525",
        "parent_id": "1595365",
        "name": "Proarna",
        "rank": "genus"
    },
    {
        "id": "44630154",
        "parent_id": "1595365",
        "name": "Proarna insignis",
        "rank": "species"
    },
    {
        "id": "605068",
        "parent_id": "209685",
        "name": "Zammarini",
        "rank": "tribe"
    },
    {
        "id": "1617972",
        "parent_id": "605068",
        "name": "Zammarina",
        "rank": "subtribe"
    },
    {
        "id": "347092510",
        "parent_id": "1617972",
        "name": "Zammara",
        "rank": "genus"
    },
    {
        "id": "40751112",
        "parent_id": "1617972",
        "name": "Zammara",
        "rank": "genus"
    },
    {
        "id": "21457569",
        "parent_id": "1617972",
        "name": "Zammara",
        "rank": "genus"
    },
    {
        "id": "346301430",
        "parent_id": "1617972",
        "name": "Zammara intricata",
        "rank": "species"
    },
    {
        "id": "42507230",
        "parent_id": "1617972",
        "name": "Zammara intricata",
        "rank": "species"
    },
    {
        "id": "347538855",
        "parent_id": "1617972",
        "name": "Zammara intricata",
        "rank": "species"
    },
    {
        "id": "49025",
        "parent_id": "372849",
        "name": "Membracoidea",
        "rank": "superfamily"
    },
    {
        "id": "53237",
        "parent_id": "49025",
        "name": "Cicadellidae",
        "rank": "family"
    },
    {
        "id": "244341",
        "parent_id": "53237",
        "name": "Cicadellinae",
        "rank": "subfamily"
    },
    {
        "id": "153379",
        "parent_id": "244341",
        "name": "Cicadellini",
        "rank": "tribe"
    },
    {
        "id": "321544",
        "parent_id": "153379",
        "name": "Agrosoma",
        "rank": "genus"
    },
    {
        "id": "744219",
        "parent_id": "153379",
        "name": "Baleja",
        "rank": "genus"
    },
    {
        "id": "856201",
        "parent_id": "744219",
        "name": "Baleja serratula",
        "rank": "species"
    },
    {
        "id": "1075004",
        "parent_id": "153379",
        "name": "Caldwelliola",
        "rank": "genus"
    },
    {
        "id": "537641",
        "parent_id": "153379",
        "name": "Coronigoniella",
        "rank": "genus"
    },
    {
        "id": "1276482",
        "parent_id": "537641",
        "name": "Coronigoniella partita",
        "rank": "species"
    },
    {
        "id": "343727047",
        "parent_id": "153379",
        "name": "Erythrogonia quissota",
        "rank": "species"
    },
    {
        "id": "1528151",
        "parent_id": "153379",
        "name": "Erythrogonia quissota",
        "rank": "species"
    },
    {
        "id": "479875",
        "parent_id": "153379",
        "name": "Hortensia",
        "rank": "genus"
    },
    {
        "id": "479876",
        "parent_id": "479875",
        "name": "Hortensia similis",
        "rank": "species"
    },
    {
        "id": "340416",
        "parent_id": "153379",
        "name": "Ladoffa",
        "rank": "genus"
    },
    {
        "id": "940668",
        "parent_id": "340416",
        "name": "Ladoffa sannionis",
        "rank": "species"
    },
    {
        "id": "476063",
        "parent_id": "153379",
        "name": "Macunolla",
        "rank": "genus"
    },
    {
        "id": "476062",
        "parent_id": "476063",
        "name": "Macunolla ventralis",
        "rank": "species"
    },
    {
        "id": "633186",
        "parent_id": "153379",
        "name": "Microgoniella",
        "rank": "genus"
    },
    {
        "id": "851607",
        "parent_id": "633186",
        "name": "Microgoniella quevedoensis",
        "rank": "species"
    },
    {
        "id": "1666263",
        "parent_id": "153379",
        "name": "Provancherana",
        "rank": "genus"
    },
    {
        "id": "344308309",
        "parent_id": "153379",
        "name": "Sibovia",
        "rank": "genus"
    },
    {
        "id": "416159",
        "parent_id": "153379",
        "name": "Sibovia festana",
        "rank": "species"
    },
    {
        "id": "545299",
        "parent_id": "153379",
        "name": "Sibovia nielsoni",
        "rank": "species"
    },
    {
        "id": "482086",
        "parent_id": "153379",
        "name": "Tettisama",
        "rank": "genus"
    },
    {
        "id": "482085",
        "parent_id": "482086",
        "name": "Tettisama bisellata",
        "rank": "species"
    },
    {
        "id": "67375",
        "parent_id": "153379",
        "name": "Tylozygus",
        "rank": "genus"
    },
    {
        "id": "1528851",
        "parent_id": "67375",
        "name": "Tylozygus fuscolineellus",
        "rank": "species"
    },
    {
        "id": "492220",
        "parent_id": "244341",
        "name": "Proconiini",
        "rank": "tribe"
    },
    {
        "id": "606229",
        "parent_id": "492220",
        "name": "Acrogonia",
        "rank": "genus"
    },
    {
        "id": "940639",
        "parent_id": "606229",
        "name": "Acrogonia flavoscutellata",
        "rank": "species"
    },
    {
        "id": "67377",
        "parent_id": "492220",
        "name": "Oncometopia",
        "rank": "genus"
    },
    {
        "id": "785391",
        "parent_id": "492220",
        "name": "Tretogonia",
        "rank": "genus"
    },
    {
        "id": "603814",
        "parent_id": "244341",
        "name": "Tungurahualini",
        "rank": "tribe"
    },
    {
        "id": "1206042",
        "parent_id": "603814",
        "name": "Ilyapa",
        "rank": "genus"
    },
    {
        "id": "516000",
        "parent_id": "53237",
        "name": "Coelidiinae",
        "rank": "subfamily"
    },
    {
        "id": "451363",
        "parent_id": "53237",
        "name": "Iassinae",
        "rank": "subfamily"
    },
    {
        "id": "603530",
        "parent_id": "451363",
        "name": "Gyponini",
        "rank": "tribe"
    },
    {
        "id": "603565",
        "parent_id": "53237",
        "name": "Neocoelidiinae",
        "rank": "subfamily"
    },
    {
        "id": "603566",
        "parent_id": "603565",
        "name": "Neocoelidiini",
        "rank": "tribe"
    },
    {
        "id": "743989",
        "parent_id": "603566",
        "name": "Chinaia",
        "rank": "genus"
    },
    {
        "id": "373577",
        "parent_id": "53237",
        "name": "Typhlocybinae",
        "rank": "subfamily"
    },
    {
        "id": "49024",
        "parent_id": "49025",
        "name": "Membracidae",
        "rank": "family"
    },
    {
        "id": "362469",
        "parent_id": "49024",
        "name": "Centrotinae",
        "rank": "subfamily"
    },
    {
        "id": "538595",
        "parent_id": "362469",
        "name": "Boocerini",
        "rank": "tribe"
    },
    {
        "id": "482599",
        "parent_id": "538595",
        "name": "Campylocentrus",
        "rank": "genus"
    },
    {
        "id": "362474",
        "parent_id": "49024",
        "name": "Membracinae",
        "rank": "subfamily"
    },
    {
        "id": "518505",
        "parent_id": "362474",
        "name": "Hypsoprorini",
        "rank": "tribe"
    },
    {
        "id": "55511351",
        "parent_id": "518505",
        "name": "Cladonota machinula",
        "rank": "species"
    },
    {
        "id": "518515",
        "parent_id": "362474",
        "name": "Membracini",
        "rank": "tribe"
    },
    {
        "id": "278073529",
        "parent_id": "518515",
        "name": "Membracis mexicana",
        "rank": "species"
    },
    {
        "id": "268825306",
        "parent_id": "518515",
        "name": "Membracis tectigera",
        "rank": "species"
    },
    {
        "id": "15997409",
        "parent_id": "518515",
        "name": "Membracis tectigera",
        "rank": "species"
    },
    {
        "id": "340683",
        "parent_id": "49024",
        "name": "Smiliinae",
        "rank": "subfamily"
    },
    {
        "id": "518519",
        "parent_id": "340683",
        "name": "Ceresini",
        "rank": "tribe"
    },
    {
        "id": "446948",
        "parent_id": "518519",
        "name": "Cyphonia",
        "rank": "genus"
    },
    {
        "id": "518287",
        "parent_id": "446948",
        "name": "Cyphonia clavata",
        "rank": "species"
    },
    {
        "id": "324411",
        "parent_id": "340683",
        "name": "Polyglyptini",
        "rank": "tribe"
    },
    {
        "id": "702604",
        "parent_id": "324411",
        "name": "Metheisa",
        "rank": "genus"
    },
    {
        "id": "372860",
        "parent_id": "125816",
        "name": "Fulgoromorpha",
        "rank": "infraorder"
    },
    {
        "id": "1473811",
        "parent_id": "372860",
        "name": "Delphacoidea",
        "rank": "superfamily"
    },
    {
        "id": "84074",
        "parent_id": "1473811",
        "name": "Cixiidae",
        "rank": "family"
    },
    {
        "id": "517752",
        "parent_id": "84074",
        "name": "Bothriocerinae",
        "rank": "subfamily"
    },
    {
        "id": "1179227",
        "parent_id": "517752",
        "name": "Bothriocerini",
        "rank": "tribe"
    },
    {
        "id": "347510041",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },
    {
        "id": "270353354",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },
    {
        "id": "26333495",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },

    {
        "id": "286949853",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },

    {
        "id": "57345623",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },
    {
        "id": "28530686",
        "parent_id": "1179227",
        "name": "Bothriocera",
        "rank": "genus"
    },
    {
        "id": "472483",
        "parent_id": "84074",
        "name": "Cixiinae",
        "rank": "subfamily"
    },
    {
        "id": "472491",
        "parent_id": "472483",
        "name": "Pintaliini",
        "rank": "tribe"
    },
    {
        "id": "964208",
        "parent_id": "472491",
        "name": "Muirolonia",
        "rank": "genus"
    },
    {
        "id": "123608",
        "parent_id": "1473811",
        "name": "Delphacidae",
        "rank": "family"
    },
    {
        "id": "460738",
        "parent_id": "123608",
        "name": "Delphacinae",
        "rank": "subfamily"
    },
    {
        "id": "518002",
        "parent_id": "460738",
        "name": "Delphacini",
        "rank": "tribe"
    },
    {
        "id": "974946",
        "parent_id": "518002",
        "name": "Tagosodes",
        "rank": "genus"
    },
    {
        "id": "52073",
        "parent_id": "372860",
        "name": "Fulgoroidea",
        "rank": "superfamily"
    },
    {
        "id": "84807",
        "parent_id": "52073",
        "name": "Acanaloniidae",
        "rank": "family"
    },
    {
        "id": "84808",
        "parent_id": "84807",
        "name": "Acanalonia",
        "rank": "genus"
    },
    {
        "id": "174056",
        "parent_id": "52073",
        "name": "Achilidae",
        "rank": "family"
    },
    {
        "id": "1179560",
        "parent_id": "174056",
        "name": "Myconinae",
        "rank": "subfamily"
    },
    {
        "id": "474805",
        "parent_id": "1179560",
        "name": "Plectoderini",
        "rank": "tribe"
    },
    {
        "id": "132158",
        "parent_id": "52073",
        "name": "Derbidae",
        "rank": "family"
    },
    {
        "id": "1410589",
        "parent_id": "132158",
        "name": "Breddiniolinae",
        "rank": "subfamily"
    },
    {
        "id": "517893",
        "parent_id": "1410589",
        "name": "Cedusini",
        "rank": "tribe"
    },
    {
        "id": "517897",
        "parent_id": "517893",
        "name": "Cedusina",
        "rank": "subtribe"
    },
    {
        "id": "322175",
        "parent_id": "517897",
        "name": "Cedusa",
        "rank": "genus"
    },
    {
        "id": "474075",
        "parent_id": "132158",
        "name": "Derbinae",
        "rank": "subfamily"
    },
    {
        "id": "474077",
        "parent_id": "474075",
        "name": "Cenchreini",
        "rank": "tribe"
    },
    {
        "id": "474080",
        "parent_id": "474077",
        "name": "Persis",
        "rank": "genus"
    },
    {
        "id": "474078",
        "parent_id": "474075",
        "name": "Derbini",
        "rank": "tribe"
    },
    {
        "id": "840035",
        "parent_id": "474078",
        "name": "Derbina",
        "rank": "subtribe"
    },
    {
        "id": "745741",
        "parent_id": "840035",
        "name": "Derbe",
        "rank": "genus"
    },
    {
        "id": "840036",
        "parent_id": "474078",
        "name": "Mysidiina",
        "rank": "subtribe"
    },
    {
        "id": "285819821",
        "parent_id": "840036",
        "name": "Mysidia",
        "rank": "genus"
    },
    {
        "id": "53509",
        "parent_id": "52073",
        "name": "Dictyopharidae",
        "rank": "family"
    },
    {
        "id": "416173",
        "parent_id": "53509",
        "name": "Dictyopharinae",
        "rank": "subfamily"
    },
    {
        "id": "474087",
        "parent_id": "416173",
        "name": "Nersiini",
        "rank": "tribe"
    },
    {
        "id": "1283807",
        "parent_id": "474087",
        "name": "Taosina",
        "rank": "subtribe"
    },
    {
        "id": "132084",
        "parent_id": "1283807",
        "name": "Cuernavaca",
        "rank": "genus"
    },
    {
        "id": "52074",
        "parent_id": "52073",
        "name": "Flatidae",
        "rank": "family"
    },
    {
        "id": "474067",
        "parent_id": "52074",
        "name": "Flatinae",
        "rank": "subfamily"
    },
    {
        "id": "708407",
        "parent_id": "474067",
        "name": "Ceryniini",
        "rank": "tribe"
    },
    {
        "id": "824472",
        "parent_id": "708407",
        "name": "Doriana",
        "rank": "genus"
    },
    {
        "id": "708427",
        "parent_id": "474067",
        "name": "Poekillopterini",
        "rank": "tribe"
    },
    {
        "id": "133451",
        "parent_id": "708427",
        "name": "Poekilloptera",
        "rank": "genus"
    },
    {
        "id": "466145",
        "parent_id": "133451",
        "name": "Poekilloptera phalaenoides",
        "rank": "species"
    },
    {
        "id": "54944",
        "parent_id": "52073",
        "name": "Fulgoridae",
        "rank": "family"
    },
    {
        "id": "708488",
        "parent_id": "54944",
        "name": "Aphaeninae",
        "rank": "subfamily"
    },
    {
        "id": "708530",
        "parent_id": "708488",
        "name": "Enchophorini",
        "rank": "tribe"
    },
    {
        "id": "344996",
        "parent_id": "708530",
        "name": "Enchophora",
        "rank": "genus"
    },
    {
        "id": "708511",
        "parent_id": "54944",
        "name": "Fulgorinae",
        "rank": "subfamily"
    },
    {
        "id": "708514",
        "parent_id": "708511",
        "name": "Fulgorini",
        "rank": "tribe"
    },
    {
        "id": "708515",
        "parent_id": "708514",
        "name": "Fulgorina",
        "rank": "subtribe"
    },
    {
        "id": "366763",
        "parent_id": "708515",
        "name": "Diareusa",
        "rank": "genus"
    },
    {
        "id": "83470",
        "parent_id": "708515",
        "name": "Fulgora",
        "rank": "genus"
    },
    {
        "id": "83469",
        "parent_id": "83470",
        "name": "Fulgora laternaria",
        "rank": "species"
    },
    {
        "id": "143606",
        "parent_id": "52073",
        "name": "Nogodinidae",
        "rank": "family"
    },
    {
        "id": "708589",
        "parent_id": "143606",
        "name": "Bladininae",
        "rank": "subfamily"
    },
    {
        "id": "708590",
        "parent_id": "708589",
        "name": "Bladinini",
        "rank": "tribe"
    },
    {
        "id": "743526",
        "parent_id": "708590",
        "name": "Bladina",
        "rank": "genus"
    },
    {
        "id": "517942",
        "parent_id": "143606",
        "name": "Nogodininae",
        "rank": "subfamily"
    },
    {
        "id": "517943",
        "parent_id": "517942",
        "name": "Nogodinini",
        "rank": "tribe"
    },
    {
        "id": "517944",
        "parent_id": "517943",
        "name": "Nogodinina",
        "rank": "subtribe"
    },
    {
        "id": "503252",
        "parent_id": "517944",
        "name": "Biolleyana",
        "rank": "genus"
    },
    {
        "id": "852543",
        "parent_id": "503252",
        "name": "Biolleyana costalis",
        "rank": "species"
    },
    {
        "id": "61267",
        "parent_id": "47744",
        "name": "Heteroptera",
        "rank": "suborder"
    },
    {
        "id": "372850",
        "parent_id": "61267",
        "name": "Cimicomorpha",
        "rank": "infraorder"
    },
    {
        "id": "53504",
        "parent_id": "372850",
        "name": "Miroidea",
        "rank": "superfamily"
    },
    {
        "id": "53505",
        "parent_id": "53504",
        "name": "Miridae",
        "rank": "family"
    },
    {
        "id": "373311",
        "parent_id": "53505",
        "name": "Bryocorinae",
        "rank": "subfamily"
    },
    {
        "id": "480904",
        "parent_id": "373311",
        "name": "Eccritotarsini",
        "rank": "tribe"
    },
    {
        "id": "644637",
        "parent_id": "480904",
        "name": "Eccritotarsus",
        "rank": "genus"
    },
    {
        "id": "1355218",
        "parent_id": "644637",
        "name": "Eccritotarsus ecuadorensis",
        "rank": "species"
    },
    {
        "id": "446705",
        "parent_id": "53505",
        "name": "Cylapinae",
        "rank": "subfamily"
    },
    {
        "id": "509146",
        "parent_id": "446705",
        "name": "Fulviini",
        "rank": "tribe"
    },
    {
        "id": "330146",
        "parent_id": "509146",
        "name": "Fulvius",
        "rank": "genus"
    },
    {
        "id": "480927",
        "parent_id": "53505",
        "name": "Isometopinae",
        "rank": "subfamily"
    },
    {
        "id": "538543",
        "parent_id": "480927",
        "name": "Diphlebini",
        "rank": "tribe"
    },
    {
        "id": "480912",
        "parent_id": "538543",
        "name": "Diphleps",
        "rank": "genus"
    },
    {
        "id": "334230",
        "parent_id": "53505",
        "name": "Mirinae",
        "rank": "subfamily"
    },
    {
        "id": "366575",
        "parent_id": "334230",
        "name": "Mirini",
        "rank": "tribe"
    },
    {
        "id": "769022",
        "parent_id": "366575",
        "name": "Calondas",
        "rank": "genus"
    },
    {
        "id": "769021",
        "parent_id": "769022",
        "name": "Calondas fasciatus",
        "rank": "species"
    },
    {
        "id": "330930",
        "parent_id": "366575",
        "name": "Horcias",
        "rank": "genus"
    },
    {
        "id": "878614",
        "parent_id": "366575",
        "name": "Horciasisca",
        "rank": "genus"
    },
    {
        "id": "330135",
        "parent_id": "366575",
        "name": "Polymerus",
        "rank": "genus"
    },
    {
        "id": "1027972",
        "parent_id": "330135",
        "name": "Polymerus testaceipes",
        "rank": "species"
    },
    {
        "id": "340529",
        "parent_id": "366575",
        "name": "Taedia",
        "rank": "genus"
    },
    {
        "id": "1351084",
        "parent_id": "340529",
        "name": "Taedia signata",
        "rank": "species"
    },
    {
        "id": "334226",
        "parent_id": "334230",
        "name": "Resthenini",
        "rank": "tribe"
    },
    {
        "id": "373846",
        "parent_id": "334230",
        "name": "Stenodemini",
        "rank": "tribe"
    },
    {
        "id": "480983",
        "parent_id": "373846",
        "name": "Collaria",
        "rank": "genus"
    },
    {
        "id": "53506",
        "parent_id": "53504",
        "name": "Tingidae",
        "rank": "family"
    },
    {
        "id": "630976",
        "parent_id": "53506",
        "name": "Tinginae",
        "rank": "subfamily"
    },
    {
        "id": "133754",
        "parent_id": "372850",
        "name": "Reduvioidea",
        "rank": "superfamily"
    },
    {
        "id": "48959",
        "parent_id": "133754",
        "name": "Reduviidae",
        "rank": "family"
    },
    {
        "id": "498535",
        "parent_id": "48959",
        "name": "Ectrichodiinae",
        "rank": "subfamily"
    },
    {
        "id": "952760",
        "parent_id": "498535",
        "name": "Ectrichodiini",
        "rank": "tribe"
    },
    {
        "id": "252837",
        "parent_id": "952760",
        "name": "Rhiginia",
        "rank": "genus"
    },
    {
        "id": "900443",
        "parent_id": "252837",
        "name": "Rhiginia bimaculata",
        "rank": "species"
    },
    {
        "id": "320199",
        "parent_id": "48959",
        "name": "Harpactorinae",
        "rank": "subfamily"
    },
    {
        "id": "482431",
        "parent_id": "320199",
        "name": "Harpactorini",
        "rank": "tribe"
    },
    {
        "id": "252456",
        "parent_id": "482431",
        "name": "Castolus",
        "rank": "genus"
    },
    {
        "id": "797992",
        "parent_id": "252456",
        "name": "Castolus lineatus",
        "rank": "species"
    },
    {
        "id": "252846",
        "parent_id": "482431",
        "name": "Ricolla",
        "rank": "genus"
    },
    {
        "id": "342606616",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "363835895",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "267575731",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "260844958",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "270931138",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "335710918",
        "parent_id": "482431",
        "name": "Zelus",
        "rank": "genus"
    },
    {
        "id": "471134",
        "parent_id": "48959",
        "name": "Peiratinae",
        "rank": "subfamily"
    },
    {
        "id": "55139",
        "parent_id": "471134",
        "name": "Rasahus",
        "rank": "genus"
    },
    {
        "id": "308324",
        "parent_id": "55139",
        "name": "Rasahus albomaculatus",
        "rank": "species"
    },
    {
        "id": "252870",
        "parent_id": "471134",
        "name": "Sirthenea",
        "rank": "genus"
    },
    {
        "id": "272534",
        "parent_id": "252870",
        "name": "Sirthenea stria",
        "rank": "species"
    },
    {
        "id": "252920",
        "parent_id": "471134",
        "name": "Tydides",
        "rank": "genus"
    },
    {
        "id": "326140",
        "parent_id": "48959",
        "name": "Stenopodainae",
        "rank": "subfamily"
    },
    {
        "id": "774838",
        "parent_id": "326140",
        "name": "Apronius",
        "rank": "genus"
    },
    {
        "id": "909776",
        "parent_id": "326140",
        "name": "Kodormus",
        "rank": "genus"
    },
    {
        "id": "252755",
        "parent_id": "326140",
        "name": "Stenopoda",
        "rank": "genus"
    },
    {
        "id": "1294180",
        "parent_id": "326140",
        "name": "Stenopodaini",
        "rank": "tribe"
    },
    {
        "id": "252733",
        "parent_id": "1294180",
        "name": "Oncocephalus",
        "rank": "genus"
    },
    {
        "id": "472290",
        "parent_id": "48959",
        "name": "Triatominae",
        "rank": "subfamily"
    },
    {
        "id": "1414525",
        "parent_id": "472290",
        "name": "Rhodniini",
        "rank": "tribe"
    },
    {
        "id": "252840",
        "parent_id": "1414525",
        "name": "Rhodnius",
        "rank": "genus"
    },
    {
        "id": "1121810",
        "parent_id": "252840",
        "name": "Rhodnius ecuadoriensis",
        "rank": "species"
    },
    {
        "id": "1413905",
        "parent_id": "472290",
        "name": "Triatomini",
        "rank": "tribe"
    },
    {
        "id": "556175",
        "parent_id": "1413905",
        "name": "Eratyrus",
        "rank": "genus"
    },
    {
        "id": "318783",
        "parent_id": "1413905",
        "name": "Panstrongylus",
        "rank": "genus"
    },
    {
        "id": "318787",
        "parent_id": "318783",
        "name": "Panstrongylus geniculatus",
        "rank": "species"
    },
    {
        "id": "1664037",
        "parent_id": "472290",
        "name": "Zelurini",
        "rank": "tribe"
    },
    {
        "id": "252934",
        "parent_id": "1664037",
        "name": "Zelurus",
        "rank": "genus"
    },
    {
        "id": "372861",
        "parent_id": "61267",
        "name": "Gerromorpha",
        "rank": "infraorder"
    },
    {
        "id": "59654",
        "parent_id": "372861",
        "name": "Gerroidea",
        "rank": "superfamily"
    },
    {
        "id": "59653",
        "parent_id": "59654",
        "name": "Gerridae",
        "rank": "family"
    },
    {
        "id": "116696",
        "parent_id": "61267",
        "name": "Nepomorpha",
        "rank": "infraorder"
    },
    {
        "id": "67616",
        "parent_id": "116696",
        "name": "Naucoroidea",
        "rank": "superfamily"
    },
    {
        "id": "67615",
        "parent_id": "67616",
        "name": "Naucoridae",
        "rank": "family"
    },
    {
        "id": "81569",
        "parent_id": "116696",
        "name": "Nepoidea",
        "rank": "superfamily"
    },
    {
        "id": "81570",
        "parent_id": "81569",
        "name": "Belostomatidae",
        "rank": "family"
    },
    {
        "id": "476217",
        "parent_id": "81570",
        "name": "Belostomatinae",
        "rank": "subfamily"
    },
    {
        "id": "1351586",
        "parent_id": "476217",
        "name": "Belostomatini",
        "rank": "tribe"
    },
    {
        "id": "81576",
        "parent_id": "1351586",
        "name": "Belostoma",
        "rank": "genus"
    },
    {
        "id": "372868",
        "parent_id": "61267",
        "name": "Pentatomomorpha",
        "rank": "infraorder"
    },
    {
        "id": "61255",
        "parent_id": "372868",
        "name": "Aradoidea",
        "rank": "superfamily"
    },
    {
        "id": "61254",
        "parent_id": "61255",
        "name": "Aradidae",
        "rank": "family"
    },
    {
        "id": "501174",
        "parent_id": "61254",
        "name": "Mezirinae",
        "rank": "subfamily"
    },
    {
        "id": "815866",
        "parent_id": "501174",
        "name": "Artagerus",
        "rank": "genus"
    },
    {
        "id": "51776",
        "parent_id": "372868",
        "name": "Coreoidea",
        "rank": "superfamily"
    },
    {
        "id": "62059",
        "parent_id": "51776",
        "name": "Alydidae",
        "rank": "family"
    },
    {
        "id": "334297",
        "parent_id": "62059",
        "name": "Alydinae",
        "rank": "subfamily"
    },
    {
        "id": "340814",
        "parent_id": "334297",
        "name": "Hyalymenus",
        "rank": "genus"
    },
    {
        "id": "330099",
        "parent_id": "334297",
        "name": "Neomegalotomus",
        "rank": "genus"
    },
    {
        "id": "482518",
        "parent_id": "62059",
        "name": "Micrelytrinae",
        "rank": "subfamily"
    },
    {
        "id": "556562",
        "parent_id": "482518",
        "name": "Leptocorisini",
        "rank": "tribe"
    },
    {
        "id": "68351",
        "parent_id": "556562",
        "name": "Stenocoris",
        "rank": "genus"
    },
    {
        "id": "51777",
        "parent_id": "51776",
        "name": "Coreidae",
        "rank": "family"
    },
    {
        "id": "319231",
        "parent_id": "51777",
        "name": "Coreinae",
        "rank": "subfamily"
    },
    {
        "id": "570423",
        "parent_id": "319231",
        "name": "Acanthocerini",
        "rank": "tribe"
    },
    {
        "id": "343916272",
        "parent_id": "570423",
        "name": "Camptischium",
        "rank": "genus"
    },
    {
        "id": "343916451",
        "parent_id": "570423",
        "name": "Camptischium",
        "rank": "genus"
    },
    {
        "id": "343915921",
        "parent_id": "570423",
        "name": "Camptischium",
        "rank": "genus"
    },
    {
        "id": "464228",
        "parent_id": "319231",
        "name": "Anisoscelini",
        "rank": "tribe"
    },
    {
        "id": "85473",
        "parent_id": "464228",
        "name": "Diactor",
        "rank": "genus"
    },
    {
        "id": "518514",
        "parent_id": "85473",
        "name": "Diactor bogotanus",
        "rank": "species"
    },
    {
        "id": "344303304",
        "parent_id": "464228",
        "name": "Leptoglossus",
        "rank": "genus"
    },
    {
        "id": "514958",
        "parent_id": "464228",
        "name": "Leptoglossus concolor",
        "rank": "species"
    },
    {
        "id": "605173",
        "parent_id": "464228",
        "name": "Phthiacnemia",
        "rank": "genus"
    },
    {
        "id": "605174",
        "parent_id": "605173",
        "name": "Phthiacnemia picta",
        "rank": "species"
    },
    {
        "id": "319230",
        "parent_id": "319231",
        "name": "Chariesterini",
        "rank": "tribe"
    },
    {
        "id": "363215",
        "parent_id": "319230",
        "name": "Chariesterus",
        "rank": "genus"
    },
    {
        "id": "874133",
        "parent_id": "319231",
        "name": "Hypselonotini",
        "rank": "tribe"
    },
    {
        "id": "631541",
        "parent_id": "874133",
        "name": "Cebrenis",
        "rank": "genus"
    },
    {
        "id": "345023081",
        "parent_id": "874133",
        "name": "Hypselonotus",
        "rank": "genus"
    },
    {
        "id": "512434",
        "parent_id": "874133",
        "name": "Hypselonotus interruptus",
        "rank": "species"
    },
    {
        "id": "489170",
        "parent_id": "874133",
        "name": "Hypselonotus linea",
        "rank": "species"
    },
    {
        "id": "501337",
        "parent_id": "874133",
        "name": "Hypselonotus lineatus",
        "rank": "species"
    },
    {
        "id": "500689",
        "parent_id": "874133",
        "name": "Sphictyrtus",
        "rank": "genus"
    },
    {
        "id": "415319",
        "parent_id": "874133",
        "name": "Zicca",
        "rank": "genus"
    },
    {
        "id": "1007009",
        "parent_id": "415319",
        "name": "Zicca commaculata",
        "rank": "species"
    },
    {
        "id": "415303",
        "parent_id": "415319",
        "name": "Zicca taeniola",
        "rank": "species"
    },
    {
        "id": "626989",
        "parent_id": "51777",
        "name": "Hydarinae",
        "rank": "subfamily"
    },
    {
        "id": "358104",
        "parent_id": "626989",
        "name": "Madura",
        "rank": "genus"
    },
    {
        "id": "53225",
        "parent_id": "51776",
        "name": "Rhopalidae",
        "rank": "family"
    },
    {
        "id": "364125",
        "parent_id": "53225",
        "name": "Rhopalinae",
        "rank": "subfamily"
    },
    {
        "id": "785260",
        "parent_id": "364125",
        "name": "Niesthreini",
        "rank": "tribe"
    },
    {
        "id": "330104",
        "parent_id": "785260",
        "name": "Niesthrea",
        "rank": "genus"
    },
    {
        "id": "450173",
        "parent_id": "53225",
        "name": "Serinethinae",
        "rank": "subfamily"
    },
    {
        "id": "127670",
        "parent_id": "450173",
        "name": "Jadera",
        "rank": "genus"
    },
    {
        "id": "466233",
        "parent_id": "372868",
        "name": "Lygaeoidea",
        "rank": "superfamily"
    },
    {
        "id": "57804",
        "parent_id": "466233",
        "name": "Berytidae",
        "rank": "family"
    },
    {
        "id": "518719",
        "parent_id": "57804",
        "name": "Metacanthinae",
        "rank": "subfamily"
    },
    {
        "id": "957436",
        "parent_id": "518719",
        "name": "Metacanthini",
        "rank": "tribe"
    },
    {
        "id": "321511",
        "parent_id": "957436",
        "name": "Jalysus",
        "rank": "genus"
    },
    {
        "id": "55558",
        "parent_id": "466233",
        "name": "Lygaeidae",
        "rank": "family"
    },
    {
        "id": "130314",
        "parent_id": "55558",
        "name": "Lygaeinae",
        "rank": "subfamily"
    },
    {
        "id": "55559",
        "parent_id": "130314",
        "name": "Oncopeltus",
        "rank": "genus"
    },
    {
        "id": "888838",
        "parent_id": "55559",
        "name": "Erythrischius",
        "rank": "subgenus"
    },
    {
        "id": "261475",
        "parent_id": "888838",
        "name": "Oncopeltus cingulifer",
        "rank": "species"
    },
    {
        "id": "1136170",
        "parent_id": "888838",
        "name": "Oncopeltus zonatus",
        "rank": "species"
    },
    {
        "id": "141732",
        "parent_id": "466233",
        "name": "Rhyparochromidae",
        "rank": "family"
    },
    {
        "id": "318457",
        "parent_id": "141732",
        "name": "Rhyparochrominae",
        "rank": "subfamily"
    },
    {
        "id": "464156",
        "parent_id": "318457",
        "name": "Lethaeini",
        "rank": "tribe"
    },
    {
        "id": "362729",
        "parent_id": "318457",
        "name": "Myodochini",
        "rank": "tribe"
    },
    {
        "id": "142784",
        "parent_id": "362729",
        "name": "Myodocha",
        "rank": "genus"
    },
    {
        "id": "153415",
        "parent_id": "362729",
        "name": "Neopamera",
        "rank": "genus"
    },
    {
        "id": "47743",
        "parent_id": "372868",
        "name": "Pentatomoidea",
        "rank": "superfamily"
    },
    {
        "id": "57843",
        "parent_id": "47743",
        "name": "Cydnidae",
        "rank": "family"
    },
    {
        "id": "464867",
        "parent_id": "57843",
        "name": "Cydninae",
        "rank": "subfamily"
    },
    {
        "id": "464868",
        "parent_id": "464867",
        "name": "Geotomini",
        "rank": "tribe"
    },
    {
        "id": "47742",
        "parent_id": "47743",
        "name": "Pentatomidae",
        "rank": "family"
    },
    {
        "id": "321782",
        "parent_id": "47742",
        "name": "Asopinae",
        "rank": "subfamily"
    },
    {
        "id": "142278",
        "parent_id": "321782",
        "name": "Podisus",
        "rank": "genus"
    },
    {
        "id": "261443",
        "parent_id": "142278",
        "name": "Podisus aenescens",
        "rank": "species"
    },
    {
        "id": "518720",
        "parent_id": "47742",
        "name": "Discocephalinae",
        "rank": "subfamily"
    },
    {
        "id": "715174",
        "parent_id": "518720",
        "name": "Ochlerini",
        "rank": "tribe"
    },
    {
        "id": "494196",
        "parent_id": "47742",
        "name": "Edessinae",
        "rank": "subfamily"
    },
    {
        "id": "638042",
        "parent_id": "494196",
        "name": "Hypoxys",
        "rank": "genus"
    },
    {
        "id": "638041",
        "parent_id": "494196",
        "name": "Pygoda",
        "rank": "genus"
    },
    {
        "id": "51276",
        "parent_id": "47742",
        "name": "Pentatominae",
        "rank": "subfamily"
    },
    {
        "id": "194651",
        "parent_id": "51276",
        "name": "Carpocorini",
        "rank": "tribe"
    },
    {
        "id": "248947",
        "parent_id": "194651",
        "name": "Berecynthus",
        "rank": "genus"
    },
    {
        "id": "261343",
        "parent_id": "248947",
        "name": "Berecynthus hastator",
        "rank": "species"
    },
    {
        "id": "70076",
        "parent_id": "194651",
        "name": "Euschistus",
        "rank": "genus"
    },
    {
        "id": "133747",
        "parent_id": "194651",
        "name": "Mormidea",
        "rank": "genus"
    },
    {
        "id": "296290",
        "parent_id": "133747",
        "name": "Mormidea ypsilon",
        "rank": "species"
    },
    {
        "id": "55266",
        "parent_id": "194651",
        "name": "Proxys",
        "rank": "genus"
    },
    {
        "id": "261450",
        "parent_id": "55266",
        "name": "Proxys victor",
        "rank": "species"
    },
    {
        "id": "631911",
        "parent_id": "51276",
        "name": "Catacanthini",
        "rank": "tribe"
    },
    {
        "id": "248945",
        "parent_id": "631911",
        "name": "Arocera",
        "rank": "genus"
    },
    {
        "id": "603931",
        "parent_id": "248945",
        "name": "Arocera apta",
        "rank": "species"
    },
    {
        "id": "795143",
        "parent_id": "248945",
        "name": "Arocera sexpunctata",
        "rank": "species"
    },
    {
        "id": "714427",
        "parent_id": "51276",
        "name": "Chlorocorini",
        "rank": "tribe"
    },
    {
        "id": "248950",
        "parent_id": "714427",
        "name": "Chlorocoris",
        "rank": "genus"
    },
    {
        "id": "127915",
        "parent_id": "714427",
        "name": "Loxa",
        "rank": "genus"
    },
    {
        "id": "296279",
        "parent_id": "127915",
        "name": "Loxa viridis",
        "rank": "species"
    },
    {
        "id": "49525",
        "parent_id": "47743",
        "name": "Scutelleridae",
        "rank": "family"
    },
    {
        "id": "555768",
        "parent_id": "49525",
        "name": "Scutellerinae",
        "rank": "subfamily"
    },
    {
        "id": "750928",
        "parent_id": "555768",
        "name": "Scutellerini",
        "rank": "tribe"
    },
    {
        "id": "199536",
        "parent_id": "750928",
        "name": "Augocoris",
        "rank": "genus"
    },
    {
        "id": "143913",
        "parent_id": "47743",
        "name": "Tessaratomidae",
        "rank": "family"
    },
    {
        "id": "768868",
        "parent_id": "143913",
        "name": "Oncomerinae",
        "rank": "subfamily"
    },
    {
        "id": "248980",
        "parent_id": "768868",
        "name": "Piezosternum",
        "rank": "genus"
    },
    {
        "id": "296303",
        "parent_id": "248980",
        "name": "Piezosternum subulatum",
        "rank": "species"
    },
    {
        "id": "52983",
        "parent_id": "372868",
        "name": "Pyrrhocoroidea",
        "rank": "superfamily"
    },
    {
        "id": "55612",
        "parent_id": "52983",
        "name": "Pyrrhocoridae",
        "rank": "family"
    },
    {
        "id": "180035",
        "parent_id": "55612",
        "name": "Dysdercus",
        "rank": "genus"
    },
    {
        "id": "519388",
        "parent_id": "180035",
        "name": "Dysdercus mimus",
        "rank": "species"
    },
    {
        "id": "334037",
        "parent_id": "47744",
        "name": "Sternorrhyncha",
        "rank": "suborder"
    },
    {
        "id": "901813",
        "parent_id": "334037",
        "name": "Aphidomorpha",
        "rank": "infraorder"
    },
    {
        "id": "52380",
        "parent_id": "901813",
        "name": "Aphidoidea",
        "rank": "superfamily"
    },
    {
        "id": "52381",
        "parent_id": "52380",
        "name": "Aphididae",
        "rank": "family"
    },
    {
        "id": "194066",
        "parent_id": "52381",
        "name": "Aphidinae",
        "rank": "subfamily"
    },
    {
        "id": "373639",
        "parent_id": "194066",
        "name": "Aphidini",
        "rank": "tribe"
    },
    {
        "id": "517607",
        "parent_id": "373639",
        "name": "Aphidina",
        "rank": "subtribe"
    },
    {
        "id": "388672901",
        "parent_id": "517607",
        "name": "Aphis",
        "rank": "genus"
    },
    {
        "id": "18355911",
        "parent_id": "517607",
        "name": "Aphis nerii",
        "rank": "species"
    },
    {
        "id": "517614",
        "parent_id": "52381",
        "name": "Greenideinae",
        "rank": "subfamily"
    },
    {
        "id": "517616",
        "parent_id": "517614",
        "name": "Greenideini",
        "rank": "tribe"
    },
    {
        "id": "60922",
        "parent_id": "334037",
        "name": "Coccoidea",
        "rank": "superfamily"
    },
    {
        "id": "49576",
        "parent_id": "60922",
        "name": "Ortheziidae",
        "rank": "family"
    },
    {
        "id": "49574",
        "parent_id": "60922",
        "name": "Pseudococcidae",
        "rank": "family"
    },
    {
        "id": "341771",
        "parent_id": "49574",
        "name": "Dysmicoccus",
        "rank": "genus"
    },
    {
        "id": "47201",
        "parent_id": "184884",
        "name": "Hymenoptera",
        "rank": "order"
    },
    {
        "id": "124417",
        "parent_id": "47201",
        "name": "Apocrita",
        "rank": "suborder"
    },
    {
        "id": "326777",
        "parent_id": "124417",
        "name": "Aculeata",
        "rank": "infraorder"
    },
    {
        "id": "47222",
        "parent_id": "326777",
        "name": "Apoidea",
        "rank": "superfamily"
    },
    {
        "id": "630955",
        "parent_id": "47222",
        "name": "Anthophila",
        "rank": "epifamily"
    },
    {
        "id": "47221",
        "parent_id": "630955",
        "name": "Apidae",
        "rank": "family"
    },
    {
        "id": "199939",
        "parent_id": "47221",
        "name": "Apinae",
        "rank": "subfamily"
    },
    {
        "id": "538904",
        "parent_id": "199939",
        "name": "Apini",
        "rank": "tribe"
    },
    {
        "id": "13374074",
        "parent_id": "538904",
        "name": "Apis mellifera",
        "rank": "species"
    },
    {
        "id": "278219097",
        "parent_id": "538904",
        "name": "Apis mellifera",
        "rank": "species"
    },
    {
        "id": "538883",
        "parent_id": "199939",
        "name": "Bombini",
        "rank": "tribe"
    },
    {
        "id": "52775",
        "parent_id": "538883",
        "name": "Bombus",
        "rank": "genus"
    },
    {
        "id": "538890",
        "parent_id": "52775",
        "name": "Cullumanobombus",
        "rank": "subgenus"
    },
    {
        "id": "703453",
        "parent_id": "538890",
        "name": "Bombus robustus",
        "rank": "species"
    },
    {
        "id": "416582",
        "parent_id": "199939",
        "name": "Euglossini",
        "rank": "tribe"
    },
    {
        "id": "252560",
        "parent_id": "416582",
        "name": "Eufriesea",
        "rank": "genus"
    },
    {
        "id": "84751",
        "parent_id": "416582",
        "name": "Eulaema",
        "rank": "genus"
    },
    {
        "id": "578251",
        "parent_id": "84751",
        "name": "Apeulaema",
        "rank": "subgenus"
    },
    {
        "id": "308728",
        "parent_id": "578251",
        "name": "Eulaema cingulata",
        "rank": "species"
    },
    {
        "id": "578252",
        "parent_id": "84751",
        "name": "Eulaema",
        "rank": "subgenus"
    },
    {
        "id": "200106",
        "parent_id": "199939",
        "name": "Meliponini",
        "rank": "tribe"
    },
    {
        "id": "252699",
        "parent_id": "200106",
        "name": "Nannotrigona",
        "rank": "genus"
    },
    {
        "id": "344448",
        "parent_id": "200106",
        "name": "Tetragonisca",
        "rank": "genus"
    },
    {
        "id": "1449239",
        "parent_id": "344448",
        "name": "Tetragonisca angustula",
        "rank": "complex"
    },
    {
        "id": "344445",
        "parent_id": "1449239",
        "name": "Tetragonisca angustula",
        "rank": "species"
    },
    {
        "id": "180367",
        "parent_id": "200106",
        "name": "Trigona",
        "rank": "genus"
    },
    {
        "id": "244505",
        "parent_id": "47221",
        "name": "Xylocopinae",
        "rank": "subfamily"
    },
    {
        "id": "543234",
        "parent_id": "244505",
        "name": "Ceratinini",
        "rank": "tribe"
    },
    {
        "id": "155108",
        "parent_id": "543234",
        "name": "Ceratina",
        "rank": "genus"
    },
    {
        "id": "572872",
        "parent_id": "155108",
        "name": "Calloceratina",
        "rank": "subgenus"
    },
    {
        "id": "574159",
        "parent_id": "244505",
        "name": "Xylocopini",
        "rank": "tribe"
    },
    {
        "id": "51111",
        "parent_id": "574159",
        "name": "Xylocopa",
        "rank": "genus"
    },
    {
        "id": "1657854",
        "parent_id": "51111",
        "name": "Megaxylocopa",
        "rank": "subgenus"
    },
    {
        "id": "628238",
        "parent_id": "1657854",
        "name": "Xylocopa frontalis",
        "rank": "species"
    },
    {
        "id": "49707",
        "parent_id": "630955",
        "name": "Halictidae",
        "rank": "family"
    },
    {
        "id": "134106",
        "parent_id": "49707",
        "name": "Halictinae",
        "rank": "subfamily"
    },
    {
        "id": "203037",
        "parent_id": "134106",
        "name": "Augochlorini",
        "rank": "tribe"
    },
    {
        "id": "281599042",
        "parent_id": "203037",
        "name": "Augochloropsis",
        "rank": "genus"
    },
    {
        "id": "282653860",
        "parent_id": "203037",
        "name": "Megalopta",
        "rank": "genus"
    },
    {
        "id": "41473895",
        "parent_id": "203037",
        "name": "Megalopta",
        "rank": "genus"
    },
    {
        "id": "282153182",
        "parent_id": "203037",
        "name": "Pseudaugochlora",
        "rank": "genus"
    },
    {
        "id": "335597",
        "parent_id": "134106",
        "name": "Halictini",
        "rank": "tribe"
    },
    {
        "id": "1597677",
        "parent_id": "335597",
        "name": "Caenohalictina",
        "rank": "subtribe"
    },
    {
        "id": "310398292",
        "parent_id": "1597677",
        "name": "Agapostemon",
        "rank": "genus"
    },
    {
        "id": "15728638",
        "parent_id": "1597677",
        "name": "Agapostemon nasutus",
        "rank": "species"
    },
    {
        "id": "1597678",
        "parent_id": "335597",
        "name": "Halictina",
        "rank": "subtribe"
    },
    {
        "id": "57678",
        "parent_id": "1597678",
        "name": "Lasioglossum",
        "rank": "genus"
    },
    {
        "id": "51955",
        "parent_id": "47222",
        "name": "Crabronidae",
        "rank": "family"
    },
    {
        "id": "337421",
        "parent_id": "51955",
        "name": "Crabroninae",
        "rank": "subfamily"
    },
    {
        "id": "416784",
        "parent_id": "337421",
        "name": "Crabronini",
        "rank": "tribe"
    },
    {
        "id": "574827",
        "parent_id": "416784",
        "name": "Crabronina",
        "rank": "subtribe"
    },
    {
        "id": "130131",
        "parent_id": "574827",
        "name": "Ectemnius",
        "rank": "genus"
    },
    {
        "id": "542647",
        "parent_id": "337421",
        "name": "Trypoxylini",
        "rank": "tribe"
    },
    {
        "id": "84854",
        "parent_id": "542647",
        "name": "Trypoxylon",
        "rank": "genus"
    },
    {
        "id": "571474",
        "parent_id": "84854",
        "name": "Trypargilum",
        "rank": "subgenus"
    },
    {
        "id": "119289",
        "parent_id": "51955",
        "name": "Philanthinae",
        "rank": "subfamily"
    },
    {
        "id": "575005",
        "parent_id": "119289",
        "name": "Philanthini",
        "rank": "tribe"
    },
    {
        "id": "575003",
        "parent_id": "575005",
        "name": "Philanthina",
        "rank": "subtribe"
    },
    {
        "id": "250764",
        "parent_id": "575003",
        "name": "Trachypus",
        "rank": "genus"
    },
    {
        "id": "203212",
        "parent_id": "326777",
        "name": "Chrysidoidea",
        "rank": "superfamily"
    },
    {
        "id": "126149",
        "parent_id": "203212",
        "name": "Chrysididae",
        "rank": "family"
    },
    {
        "id": "604856",
        "parent_id": "126149",
        "name": "Cleptinae",
        "rank": "subfamily"
    },
    {
        "id": "250816",
        "parent_id": "604856",
        "name": "Cleptidea",
        "rank": "genus"
    },
    {
        "id": "1269340",
        "parent_id": "326777",
        "name": "Formicoidea",
        "rank": "superfamily"
    },
    {
        "id": "47336",
        "parent_id": "1269340",
        "name": "Formicidae",
        "rank": "family"
    },
    {
        "id": "244394",
        "parent_id": "47336",
        "name": "Dolichoderinae",
        "rank": "subfamily"
    },
    {
        "id": "1028078",
        "parent_id": "244394",
        "name": "Dolichoderini",
        "rank": "tribe"
    },
    {
        "id": "120029",
        "parent_id": "1028078",
        "name": "Dolichoderus",
        "rank": "genus"
    },
    {
        "id": "1434556",
        "parent_id": "120029",
        "name": "Dolichoderus diversus",
        "rank": "complex"
    },
    {
        "id": "1116110",
        "parent_id": "1434556",
        "name": "Dolichoderus laurae",
        "rank": "species"
    },
    {
        "id": "519188",
        "parent_id": "244394",
        "name": "Leptomyrmecini",
        "rank": "tribe"
    },
    {
        "id": "357549504",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "317160392",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "316357371",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "37496136",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "36787968",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "36422529",
        "parent_id": "519188",
        "name": "Azteca",
        "rank": "genus"
    },
    {
        "id": "519189",
        "parent_id": "244394",
        "name": "Tapinomini",
        "rank": "tribe"
    },
    {
        "id": "47341",
        "parent_id": "519189",
        "name": "Tapinoma",
        "rank": "genus"
    },
    {
        "id": "69122",
        "parent_id": "47341",
        "name": "Tapinoma melanocephalum",
        "rank": "species"
    },
    {
        "id": "428216",
        "parent_id": "47336",
        "name": "Dorylinae",
        "rank": "subfamily"
    },
    {
        "id": "126834",
        "parent_id": "428216",
        "name": "Eciton",
        "rank": "genus"
    },
    {
        "id": "69105",
        "parent_id": "428216",
        "name": "Neivamyrmex",
        "rank": "genus"
    },
    {
        "id": "20345854",
        "parent_id": "428216",
        "name": "Nomamyrmex esenbeckii",
        "rank": "species"
    },
    {
        "id": "343366",
        "parent_id": "47336",
        "name": "Ectatomminae",
        "rank": "subfamily"
    },
    {
        "id": "1189910",
        "parent_id": "343366",
        "name": "Ectatommini",
        "rank": "tribe"
    },
    {
        "id": "344308180",
        "parent_id": "1189910",
        "name": "Ectatomma",
        "rank": "genus"
    },
    {
        "id": "265978",
        "parent_id": "1189910",
        "name": "Ectatomma ruidum",
        "rank": "species"
    },
    {
        "id": "244834",
        "parent_id": "47336",
        "name": "Formicinae",
        "rank": "subfamily"
    },
    {
        "id": "334375",
        "parent_id": "244834",
        "name": "Camponotini",
        "rank": "tribe"
    },
    {
        "id": "62781",
        "parent_id": "334375",
        "name": "Camponotus",
        "rank": "genus"
    },
    {
        "id": "519195",
        "parent_id": "62781",
        "name": "Myrmobrachys",
        "rank": "subgenus"
    },
    {
        "id": "519194",
        "parent_id": "62781",
        "name": "Myrmothrix",
        "rank": "subgenus"
    },
    {
        "id": "69143",
        "parent_id": "47336",
        "name": "Myrmicinae",
        "rank": "subfamily"
    },
    {
        "id": "322028",
        "parent_id": "69143",
        "name": "Attini",
        "rank": "tribe"
    },
    {
        "id": "891179",
        "parent_id": "322028",
        "name": "Attina",
        "rank": "subtribe"
    },
    {
        "id": "61284",
        "parent_id": "891179",
        "name": "Atta",
        "rank": "genus"
    },
    {
        "id": "153974",
        "parent_id": "61284",
        "name": "Atta cephalotes",
        "rank": "species"
    },
    {
        "id": "363835521",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "269570244",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "268330827",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "268330158",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "28052486",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "268328327",
        "parent_id": "322028",
        "name": "Pheidole",
        "rank": "genus"
    },
    {
        "id": "551967",
        "parent_id": "322028",
        "name": "Tranopelta",
        "rank": "genus"
    },
    {
        "id": "551966",
        "parent_id": "551967",
        "name": "Tranopelta gilva",
        "rank": "species"
    },
    {
        "id": "469107",
        "parent_id": "69143",
        "name": "Crematogastrini",
        "rank": "tribe"
    },
    {
        "id": "47342",
        "parent_id": "469107",
        "name": "Crematogaster",
        "rank": "genus"
    },
    {
        "id": "932251",
        "parent_id": "47342",
        "name": "Orthocrema",
        "rank": "subgenus"
    },
    {
        "id": "469106",
        "parent_id": "69143",
        "name": "Solenopsidini",
        "rank": "tribe"
    },
    {
        "id": "36874570",
        "parent_id": "469106",
        "name": "Monomorium floricola",
        "rank": "species"
    },
    {
        "id": "280648524",
        "parent_id": "469106",
        "name": "Monomorium floricola",
        "rank": "species"
    },
    {
        "id": "36656173",
        "parent_id": "469106",
        "name": "Monomorium pharaonis",
        "rank": "species"
    },
    {
        "id": "67597",
        "parent_id": "469106",
        "name": "Solenopsis",
        "rank": "genus"
    },
    {
        "id": "1373017",
        "parent_id": "67597",
        "name": "Solenopsis geminata",
        "rank": "complex"
    },
    {
        "id": "67596",
        "parent_id": "1373017",
        "name": "Solenopsis geminata",
        "rank": "species"
    },
    {
        "id": "428225",
        "parent_id": "47336",
        "name": "Paraponerinae",
        "rank": "subfamily"
    },
    {
        "id": "67987",
        "parent_id": "428225",
        "name": "Paraponera",
        "rank": "genus"
    },
    {
        "id": "67986",
        "parent_id": "67987",
        "name": "Paraponera clavata",
        "rank": "species"
    },
    {
        "id": "338275",
        "parent_id": "47336",
        "name": "Ponerinae",
        "rank": "subfamily"
    },
    {
        "id": "637438",
        "parent_id": "338275",
        "name": "Ponerini",
        "rank": "tribe"
    },
    {
        "id": "423660",
        "parent_id": "637438",
        "name": "Neoponera",
        "rank": "genus"
    },
    {
        "id": "1348786",
        "parent_id": "423660",
        "name": "Neoponera apicalis",
        "rank": "complex"
    },
    {
        "id": "1319102",
        "parent_id": "423660",
        "name": "Neoponera foetida",
        "rank": "complex"
    },
    {
        "id": "132200",
        "parent_id": "637438",
        "name": "Odontomachus",
        "rank": "genus"
    },
    {
        "id": "1418851",
        "parent_id": "132200",
        "name": "Odontomachus haematodus",
        "rank": "complex"
    },
    {
        "id": "1418886",
        "parent_id": "132200",
        "name": "Odontomachus hastatus",
        "rank": "complex"
    },
    {
        "id": "1238912",
        "parent_id": "1418886",
        "name": "Odontomachus davidsoni",
        "rank": "species"
    },
    {
        "id": "343353",
        "parent_id": "47336",
        "name": "Pseudomyrmecinae",
        "rank": "subfamily"
    },
    {
        "id": "69000",
        "parent_id": "343353",
        "name": "Pseudomyrmex",
        "rank": "genus"
    },
    {
        "id": "1418419",
        "parent_id": "69000",
        "name": "Pseudomyrmex gracilis",
        "rank": "complex"
    },
    {
        "id": "300301",
        "parent_id": "1418419",
        "name": "Pseudomyrmex gracilis",
        "rank": "species"
    },
    {
        "id": "1418448",
        "parent_id": "69000",
        "name": "Pseudomyrmex pallidus",
        "rank": "complex"
    },
    {
        "id": "1269342",
        "parent_id": "326777",
        "name": "Pompiloidea",
        "rank": "superfamily"
    },
    {
        "id": "48511",
        "parent_id": "1269342",
        "name": "Mutillidae",
        "rank": "family"
    },
    {
        "id": "629101",
        "parent_id": "48511",
        "name": "Mutillinae",
        "rank": "subfamily"
    },
    {
        "id": "785596",
        "parent_id": "629101",
        "name": "Mutillini",
        "rank": "tribe"
    },
    {
        "id": "250727",
        "parent_id": "785596",
        "name": "Ephuta",
        "rank": "genus"
    },
    {
        "id": "751613",
        "parent_id": "629101",
        "name": "Trogaspidiini",
        "rank": "tribe"
    },
    {
        "id": "202540",
        "parent_id": "751613",
        "name": "Timulla",
        "rank": "genus"
    },
    {
        "id": "54028",
        "parent_id": "1269342",
        "name": "Pompilidae",
        "rank": "family"
    },
    {
        "id": "1269344",
        "parent_id": "326777",
        "name": "Scolioidea",
        "rank": "superfamily"
    },
    {
        "id": "51967",
        "parent_id": "1269344",
        "name": "Scoliidae",
        "rank": "family"
    },
    {
        "id": "48740",
        "parent_id": "326777",
        "name": "Vespoidea",
        "rank": "superfamily"
    },
    {
        "id": "52747",
        "parent_id": "48740",
        "name": "Vespidae",
        "rank": "family"
    },
    {
        "id": "119344",
        "parent_id": "52747",
        "name": "Eumeninae",
        "rank": "subfamily"
    },
    {
        "id": "250845",
        "parent_id": "119344",
        "name": "Pachodynerus",
        "rank": "genus"
    },
    {
        "id": "343248",
        "parent_id": "52747",
        "name": "Polistinae",
        "rank": "subfamily"
    },
    {
        "id": "531700",
        "parent_id": "343248",
        "name": "Epiponini",
        "rank": "tribe"
    },
    {
        "id": "250869",
        "parent_id": "531700",
        "name": "Agelaia",
        "rank": "genus"
    },
    {
        "id": "194057",
        "parent_id": "531700",
        "name": "Apoica",
        "rank": "genus"
    },
    {
        "id": "1375242",
        "parent_id": "194057",
        "name": "Apoica",
        "rank": "subgenus"
    },
    {
        "id": "244232",
        "parent_id": "1375242",
        "name": "Apoica pallens",
        "rank": "species"
    },
    {
        "id": "636779",
        "parent_id": "1375242",
        "name": "Apoica pallida",
        "rank": "species"
    },
    {
        "id": "424265",
        "parent_id": "531700",
        "name": "Chartergus",
        "rank": "genus"
    },
    {
        "id": "12993374",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "388672006",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "358762084",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "279527120",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "278581103",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "293571651",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "268459929",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "266820275",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "260403627",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "58214521",
        "parent_id": "531700",
        "name": "Polybia",
        "rank": "genus"
    },
    {
        "id": "280648880",
        "parent_id": "531700",
        "name": "Polybia simillima",
        "rank": "species"
    },
    {
        "id": "284422523",
        "parent_id": "531700",
        "name": "Polybia rejecta",
        "rank": "species"
    },
    {
        "id": "336747097",
        "parent_id": "531700",
        "name": "Polybia rejecta",
        "rank": "species"
    },
    {
        "id": "278624636",
        "parent_id": "531700",
        "name": "Polybia occidentalis",
        "rank": "species"
    },
    {
        "id": "250875",
        "parent_id": "531700",
        "name": "Synoeca",
        "rank": "genus"
    },
    {
        "id": "509033",
        "parent_id": "250875",
        "name": "Synoeca septentrionalis",
        "rank": "species"
    },
    {
        "id": "638568",
        "parent_id": "343248",
        "name": "Mischocyttarini",
        "rank": "tribe"
    },
    {
        "id": "68864",
        "parent_id": "638568",
        "name": "Mischocyttarus",
        "rank": "genus"
    },
    {
        "id": "145377",
        "parent_id": "124417",
        "name": "Evanioidea",
        "rank": "superfamily"
    },
    {
        "id": "199595",
        "parent_id": "145377",
        "name": "Evaniidae",
        "rank": "family"
    },
    {
        "id": "250306",
        "parent_id": "199595",
        "name": "Evania",
        "rank": "genus"
    },
    {
        "id": "264674",
        "parent_id": "250306",
        "name": "Evania appendigaster",
        "rank": "species"
    },
    {
        "id": "47200",
        "parent_id": "124417",
        "name": "Ichneumonoidea",
        "rank": "superfamily"
    },
    {
        "id": "63187",
        "parent_id": "47200",
        "name": "Braconidae",
        "rank": "family"
    },
    {
        "id": "47199",
        "parent_id": "47200",
        "name": "Ichneumonidae",
        "rank": "family"
    },
    {
        "id": "360366",
        "parent_id": "47199",
        "name": "Cryptinae",
        "rank": "subfamily"
    },
    {
        "id": "143195",
        "parent_id": "47199",
        "name": "Ophioninae",
        "rank": "subfamily"
    },
    {
        "id": "639357",
        "parent_id": "143195",
        "name": "Enicospilini",
        "rank": "tribe"
    },
    {
        "id": "143968",
        "parent_id": "639357",
        "name": "Enicospilus",
        "rank": "genus"
    },
    {
        "id": "981280",
        "parent_id": "124417",
        "name": "Proctotrupomorpha",
        "rank": "infraorder"
    },
    {
        "id": "69750",
        "parent_id": "981280",
        "name": "Chalcidoidea",
        "rank": "superfamily"
    },
    {
        "id": "121516",
        "parent_id": "69750",
        "name": "Chalcididae",
        "rank": "family"
    },
    {
        "id": "56809",
        "parent_id": "121516",
        "name": "Chalcidinae",
        "rank": "subfamily"
    },
    {
        "id": "1243264",
        "parent_id": "56809",
        "name": "Chalcidini",
        "rank": "tribe"
    },
    {
        "id": "250160",
        "parent_id": "1243264",
        "name": "Conura",
        "rank": "genus"
    },
    {
        "id": "245001",
        "parent_id": "69750",
        "name": "Eucharitidae",
        "rank": "family"
    },
    {
        "id": "518874",
        "parent_id": "245001",
        "name": "Eucharitinae",
        "rank": "subfamily"
    },
    {
        "id": "1500535",
        "parent_id": "518874",
        "name": "Eucharitini",
        "rank": "tribe"
    },
    {
        "id": "250329",
        "parent_id": "1500535",
        "name": "Kapala",
        "rank": "genus"
    },
    {
        "id": "125448",
        "parent_id": "69750",
        "name": "Pteromalidae",
        "rank": "family"
    },
    {
        "id": "84643",
        "parent_id": "47201",
        "name": "Symphyta",
        "rank": "suborder"
    },
    {
        "id": "49452",
        "parent_id": "84643",
        "name": "Tenthredinoidea",
        "rank": "superfamily"
    },
    {
        "id": "47157",
        "parent_id": "184884",
        "name": "Lepidoptera",
        "rank": "order"
    },
    {
        "id": "47214",
        "parent_id": "47157",
        "name": "Bombycoidea",
        "rank": "superfamily"
    },
    {
        "id": "783235",
        "parent_id": "47214",
        "name": "Apatelodidae",
        "rank": "family"
    },
    {
        "id": "289435436",
        "parent_id": "783235",
        "name": "Apatelodes",
        "rank": "genus"
    },
    {
        "id": "260469135",
        "parent_id": "783235",
        "name": "Apatelodes",
        "rank": "genus"
    },
    {
        "id": "57404901",
        "parent_id": "783235",
        "name": "Apatelodes",
        "rank": "genus"
    },
    {
        "id": "40981241",
        "parent_id": "783235",
        "name": "Apatelodes",
        "rank": "genus"
    },
    {
        "id": "22336002",
        "parent_id": "783235",
        "name": "Apatelodes",
        "rank": "genus"
    },
    {
        "id": "38153371",
        "parent_id": "783235",
        "name": "Apatelodes palma",
        "rank": "species"
    },
    {
        "id": "46132438",
        "parent_id": "783235",
        "name": "Campesina paratima",
        "rank": "species"
    },
    {
        "id": "283821822",
        "parent_id": "783235",
        "name": "Cecile",
        "rank": "genus"
    },
    {
        "id": "283201717",
        "parent_id": "783235",
        "name": "Cecile",
        "rank": "genus"
    },
    {
        "id": "38677567",
        "parent_id": "783235",
        "name": "Cecile pandarioides",
        "rank": "species"
    },
    {
        "id": "342662532",
        "parent_id": "783235",
        "name": "Cecile",
        "rank": "genus"
    },
    {
        "id": "15847730",
        "parent_id": "783235",
        "name": "Cecile pithala",
        "rank": "species"
    },
    {
        "id": "284450185",
        "parent_id": "783235",
        "name": "Crastolliana",
        "rank": "genus"
    },
    {
        "id": "19646099",
        "parent_id": "783235",
        "name": "Ephoria lybia",
        "rank": "species"
    },
    {
        "id": "21457644",
        "parent_id": "783235",
        "name": "Olceclostera",
        "rank": "genus"
    },
    {
        "id": "26570806",
        "parent_id": "783235",
        "name": "Olceclostera",
        "rank": "genus"
    },
    {
        "id": "274365105",
        "parent_id": "783235",
        "name": "Prothysana felderi",
        "rank": "species"
    },
    {
        "id": "21482488",
        "parent_id": "783235",
        "name": "Tupac bombycina",
        "rank": "species"
    },
    {
        "id": "19771930",
        "parent_id": "783235",
        "name": "Zanola verago",
        "rank": "species"
    },
    {
        "id": "83861",
        "parent_id": "47214",
        "name": "Bombycidae",
        "rank": "family"
    },
    {
        "id": "752821",
        "parent_id": "83861",
        "name": "Epiinae",
        "rank": "subfamily"
    },
    {
        "id": "293184281",
        "parent_id": "752821",
        "name": "Anticla",
        "rank": "genus"
    },
    {
        "id": "296676062",
        "parent_id": "752821",
        "name": "Anticla antica",
        "rank": "species"
    },
    {
        "id": "24593774",
        "parent_id": "752821",
        "name": "Anticla antica",
        "rank": "species"
    },
    {
        "id": "13171421",
        "parent_id": "752821",
        "name": "Anticla ortygia",
        "rank": "species"
    },
    {
        "id": "37896682",
        "parent_id": "752821",
        "name": "Colla",
        "rank": "genus"
    },
    {
        "id": "289684710",
        "parent_id": "752821",
        "name": "Colla rhodope",
        "rank": "species"
    },
    {
        "id": "36727171",
        "parent_id": "752821",
        "name": "Epia",
        "rank": "genus"
    },
    {
        "id": "20132409",
        "parent_id": "752821",
        "name": "Quentalia",
        "rank": "genus"
    },
    {
        "id": "293185196",
        "parent_id": "752821",
        "name": "Quentalia",
        "rank": "genus"
    },
    {
        "id": "22891534",
        "parent_id": "752821",
        "name": "Quentalia",
        "rank": "genus"
    },
    {
        "id": "24676197",
        "parent_id": "752821",
        "name": "Quentalia",
        "rank": "genus"
    },
    {
        "id": "38775985",
        "parent_id": "752821",
        "name": "Quentalia",
        "rank": "genus"
    },
    {
        "id": "47918",
        "parent_id": "47214",
        "name": "Saturniidae",
        "rank": "family"
    },
    {
        "id": "125067",
        "parent_id": "47918",
        "name": "Arsenurinae",
        "rank": "subfamily"
    },
    {
        "id": "20910240",
        "parent_id": "125067",
        "name": "Arsenura",
        "rank": "genus"
    },
    {
        "id": "292192495",
        "parent_id": "125067",
        "name": "Arsenura",
        "rank": "genus"
    },
    {
        "id": "43969990",
        "parent_id": "125067",
        "name": "Arsenura archianassa",
        "rank": "species"
    },
    {
        "id": "14082872",
        "parent_id": "125067",
        "name": "Arsenura armida",
        "rank": "species"
    },
    {
        "id": "280455378",
        "parent_id": "125067",
        "name": "Arsenura armida",
        "rank": "species"
    },
    {
        "id": "286654663",
        "parent_id": "125067",
        "name": "Arsenura batesii",
        "rank": "species"
    },
    {
        "id": "37345932",
        "parent_id": "125067",
        "name": "Arsenura batesii arcaei",
        "rank": "subspecies"
    },
    {
        "id": "39428986",
        "parent_id": "125067",
        "name": "Copiopteryx semiramis andensis",
        "rank": "subspecies"
    },
    {
        "id": "24394388",
        "parent_id": "125067",
        "name": "Rhescyntis",
        "rank": "genus"
    },
    {
        "id": "39320687",
        "parent_id": "125067",
        "name": "Rhescyntis",
        "rank": "genus"
    },
    {
        "id": "125085",
        "parent_id": "47918",
        "name": "Ceratocampinae",
        "rank": "subfamily"
    },
    {
        "id": "44243810",
        "parent_id": "125085",
        "name": "Adeloneivaia",
        "rank": "genus"
    },
    {
        "id": "39320692",
        "parent_id": "125085",
        "name": "Adeloneivaia boisduvalii",
        "rank": "species"
    },
    {
        "id": "19314543",
        "parent_id": "125085",
        "name": "Adeloneivaia boisduvalii",
        "rank": "species"
    },
    {
        "id": "38153742",
        "parent_id": "125085",
        "name": "Citheronia bellavista cinerea",
        "rank": "subspecies"
    },
    {
        "id": "39149463",
        "parent_id": "125085",
        "name": "Citheronioides collaris",
        "rank": "species"
    },
    {
        "id": "40904917",
        "parent_id": "125085",
        "name": "Eacles",
        "rank": "genus"
    },
    {
        "id": "24383227",
        "parent_id": "125085",
        "name": "Eacles imperialis",
        "rank": "species"
    },
    {
        "id": "262608902",
        "parent_id": "125085",
        "name": "Eacles imperialis anchicayensis",
        "rank": "subspecies"
    },
    {
        "id": "38153214",
        "parent_id": "125085",
        "name": "Eacles imperialis",
        "rank": "species"
    },
    {
        "id": "39458531",
        "parent_id": "125085",
        "name": "Eacles imperialis anchicayensis",
        "rank": "subspecies"
    },
    {
        "id": "19933704",
        "parent_id": "125085",
        "name": "Eacles imperialis hallwachsae",
        "rank": "subspecies"
    },
    {
        "id": "38193356",
        "parent_id": "125085",
        "name": "Eacles tyrannus",
        "rank": "species"
    },
    {
        "id": "46682034",
        "parent_id": "125085",
        "name": "Eacles tyrannus",
        "rank": "species"
    },
    {
        "id": "413277015",
        "parent_id": "125085",
        "name": "Syssphinx molina",
        "rank": "species"
    },
    {
        "id": "291393081",
        "parent_id": "125085",
        "name": "Syssphinx",
        "rank": "genus"
    },
    {
        "id": "22754669",
        "parent_id": "125085",
        "name": "Syssphinx molina",
        "rank": "species"
    },
    {
        "id": "125084",
        "parent_id": "47918",
        "name": "Hemileucinae",
        "rank": "subfamily"
    },
    {
        "id": "475374",
        "parent_id": "125084",
        "name": "Hemileucini",
        "rank": "tribe"
    },
    {
        "id": "23049600",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "34758648",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "40905445",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "40905349",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "290808813",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "19313722",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "37816522",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "43973081",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "22248792",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "21879768",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "37897343",
        "parent_id": "475374",
        "name": "Automeris",
        "rank": "genus"
    },
    {
        "id": "21879616",
        "parent_id": "475374",
        "name": "Automeris argentifera",
        "rank": "species"
    },
    {
        "id": "40305061",
        "parent_id": "475374",
        "name": "Automeris banus",
        "rank": "species"
    },
    {
        "id": "48032577",
        "parent_id": "475374",
        "name": "Automeris boops",
        "rank": "species"
    },
    {
        "id": "40752069",
        "parent_id": "475374",
        "name": "Automeris godartii",
        "rank": "species"
    },
    {
        "id": "291677641",
        "parent_id": "475374",
        "name": "Automeris hamata",
        "rank": "species"
    },
    {
        "id": "22754738",
        "parent_id": "475374",
        "name": "Automeris metzli",
        "rank": "species"
    },
    {
        "id": "16229248",
        "parent_id": "475374",
        "name": "Automeris zaruma",
        "rank": "species"
    },
    {
        "id": "291677087",
        "parent_id": "475374",
        "name": "Automeris zaruma",
        "rank": "species"
    },
    {
        "id": "21990649",
        "parent_id": "475374",
        "name": "Automeris zugana",
        "rank": "species"
    },
    {
        "id": "291677277",
        "parent_id": "475374",
        "name": "Automeris zugana",
        "rank": "species"
    },
    {
        "id": "21025762",
        "parent_id": "475374",
        "name": "Automeris zugana",
        "rank": "species"
    },
    {
        "id": "37587061",
        "parent_id": "475374",
        "name": "Cerodirphia",
        "rank": "genus"
    },
    {
        "id": "44146482",
        "parent_id": "475374",
        "name": "Dirphiopsis flora",
        "rank": "species"
    },
    {
        "id": "37687422",
        "parent_id": "475374",
        "name": "Dirphiopsis flora",
        "rank": "species"
    },
    {
        "id": "24675972",
        "parent_id": "475374",
        "name": "Gamelia",
        "rank": "genus"
    },
    {
        "id": "41837796",
        "parent_id": "475374",
        "name": "Gamelia abasia",
        "rank": "species"
    },
    {
        "id": "321143472",
        "parent_id": "475374",
        "name": "Gamelia abasia",
        "rank": "species"
    },
    {
        "id": "316356358",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "53086021",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "15817293",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "289700373",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "315634128",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "289716489",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "283686037",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "41848357",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "57152444",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "40332149",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "37234834",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "36873703",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "23050263",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "21561480",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "347442154",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "347511132",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "14295149",
        "parent_id": "475374",
        "name": "Hylesia",
        "rank": "genus"
    },
    {
        "id": "37137159",
        "parent_id": "475374",
        "name": "Hylesia acuta",
        "rank": "species"
    },
    {
        "id": "41780375",
        "parent_id": "475374",
        "name": "Hylesia aeneides",
        "rank": "species"
    },
    {
        "id": "37236498",
        "parent_id": "475374",
        "name": "Hylesia annulata",
        "rank": "species"
    },
    {
        "id": "21639993",
        "parent_id": "475374",
        "name": "Hylesia continua",
        "rank": "species"
    },
    {
        "id": "41837854",
        "parent_id": "475374",
        "name": "Hylesia continua",
        "rank": "species"
    },
    {
        "id": "28529679",
        "parent_id": "475374",
        "name": "Hylesia continua",
        "rank": "species"
    },
    {
        "id": "38158055",
        "parent_id": "475374",
        "name": "Hylesia maurex",
        "rank": "species"
    },
    {
        "id": "42337646",
        "parent_id": "475374",
        "name": "Hylesia rufipes",
        "rank": "species"
    },
    {
        "id": "37917507",
        "parent_id": "475374",
        "name": "Hyperchiria",
        "rank": "genus"
    },
    {
        "id": "37917482",
        "parent_id": "475374",
        "name": "Hyperchiria nausica",
        "rank": "species"
    },
    {
        "id": "287880777",
        "parent_id": "475374",
        "name": "Molippa",
        "rank": "genus"
    },
    {
        "id": "13372109",
        "parent_id": "475374",
        "name": "Molippa",
        "rank": "genus"
    },
    {
        "id": "21457110",
        "parent_id": "475374",
        "name": "Molippa",
        "rank": "genus"
    },
    {
        "id": "28493836",
        "parent_id": "475374",
        "name": "Molippa",
        "rank": "genus"
    },
    {
        "id": "19500588",
        "parent_id": "475374",
        "name": "Pseudodirphia agis",
        "rank": "species"
    },
    {
        "id": "125087",
        "parent_id": "47918",
        "name": "Oxyteninae",
        "rank": "subfamily"
    },
    {
        "id": "21749964",
        "parent_id": "125087",
        "name": "Oxytenis epsumacensis",
        "rank": "species"
    },
    {
        "id": "44146676",
        "parent_id": "125087",
        "name": "Oxytenis modoccidentalis",
        "rank": "species"
    },
    {
        "id": "45402736",
        "parent_id": "125087",
        "name": "Oxytenis modoccidentalis",
        "rank": "species"
    },
    {
        "id": "124126",
        "parent_id": "47918",
        "name": "Saturniinae",
        "rank": "subfamily"
    },
    {
        "id": "125063",
        "parent_id": "124126",
        "name": "Attacini",
        "rank": "tribe"
    },
    {
        "id": "292280314",
        "parent_id": "125063",
        "name": "Rothschildia",
        "rank": "genus"
    },
    {
        "id": "38142289",
        "parent_id": "125063",
        "name": "Rothschildia",
        "rank": "genus"
    },
    {
        "id": "40331905",
        "parent_id": "125063",
        "name": "Rothschildia hesperus",
        "rank": "species"
    },
    {
        "id": "22339041",
        "parent_id": "125063",
        "name": "Rothschildia lebeau",
        "rank": "species"
    },
    {
        "id": "125080",
        "parent_id": "124126",
        "name": "Saturniini",
        "rank": "tribe"
    },
    {
        "id": "290315115",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "38759493",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "38617601",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "38293429",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "38506752",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "37895797",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "21640008",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "24383164",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "21879472",
        "parent_id": "125080",
        "name": "Copaxa",
        "rank": "genus"
    },
    {
        "id": "20207931",
        "parent_id": "125080",
        "name": "Copaxa decrescens",
        "rank": "species"
    },
    {
        "id": "47213",
        "parent_id": "47214",
        "name": "Sphingidae",
        "rank": "family"
    },
    {
        "id": "124071",
        "parent_id": "47213",
        "name": "Macroglossinae",
        "rank": "subfamily"
    },
    {
        "id": "124080",
        "parent_id": "124071",
        "name": "Dilophonotini",
        "rank": "tribe"
    },
    {
        "id": "124070",
        "parent_id": "124080",
        "name": "Dilophonotina",
        "rank": "subtribe"
    },
    {
        "id": "21145265",
        "parent_id": "124070",
        "name": "Callionima denticulata",
        "rank": "species"
    },
    {
        "id": "22892874",
        "parent_id": "124070",
        "name": "Callionima falcifera",
        "rank": "species"
    },
    {
        "id": "341745844",
        "parent_id": "124070",
        "name": "Erinnyis",
        "rank": "genus"
    },
    {
        "id": "290325127",
        "parent_id": "124070",
        "name": "Erinnyis alope",
        "rank": "species"
    },
    {
        "id": "24387317",
        "parent_id": "124070",
        "name": "Erinnyis ello",
        "rank": "species"
    },
    {
        "id": "22567781",
        "parent_id": "124070",
        "name": "Erinnyis ello",
        "rank": "species"
    },
    {
        "id": "322126401",
        "parent_id": "124070",
        "name": "Erinnyis ello",
        "rank": "species"
    },
    {
        "id": "22567284",
        "parent_id": "124070",
        "name": "Erinnyis lassauxii",
        "rank": "species"
    },
    {
        "id": "31740805",
        "parent_id": "124070",
        "name": "Hemeroplanes triptolemus",
        "rank": "species"
    },
    {
        "id": "23048945",
        "parent_id": "124070",
        "name": "Nyceryx tacita",
        "rank": "species"
    },
    {
        "id": "57418787",
        "parent_id": "124070",
        "name": "Oryba kadeni",
        "rank": "species"
    },
    {
        "id": "292503951",
        "parent_id": "124070",
        "name": "Pachylia ficus",
        "rank": "species"
    },
    {
        "id": "290324602",
        "parent_id": "124070",
        "name": "Pachylia ficus",
        "rank": "species"
    },
    {
        "id": "291828683",
        "parent_id": "124070",
        "name": "Pachylioides resumens",
        "rank": "species"
    },
    {
        "id": "22567420",
        "parent_id": "124070",
        "name": "Perigonia ilus",
        "rank": "species"
    },
    {
        "id": "281164090",
        "parent_id": "124070",
        "name": "Pseudosphinx tetrio",
        "rank": "species"
    },
    {
        "id": "290321212",
        "parent_id": "124070",
        "name": "Pseudosphinx tetrio",
        "rank": "species"
    },
    {
        "id": "1583846",
        "parent_id": "124080",
        "name": "Philampelina",
        "rank": "subtribe"
    },
    {
        "id": "294609074",
        "parent_id": "1583846",
        "name": "Enyo",
        "rank": "genus"
    },
    {
        "id": "290320305",
        "parent_id": "1583846",
        "name": "Enyo cavifer",
        "rank": "species"
    },
    {
        "id": "26569551",
        "parent_id": "1583846",
        "name": "Enyo cavifer",
        "rank": "species"
    },
    {
        "id": "291830695",
        "parent_id": "1583846",
        "name": "Enyo lugubris",
        "rank": "species"
    },
    {
        "id": "22336410",
        "parent_id": "1583846",
        "name": "Enyo lugubris",
        "rank": "species"
    },
    {
        "id": "290311688",
        "parent_id": "1583846",
        "name": "Enyo ocypete",
        "rank": "species"
    },
    {
        "id": "290327547",
        "parent_id": "1583846",
        "name": "Enyo ocypete",
        "rank": "species"
    },
    {
        "id": "38307678",
        "parent_id": "1583846",
        "name": "Eumorpha analis",
        "rank": "species"
    },
    {
        "id": "413279528",
        "parent_id": "1583846",
        "name": "Eumorpha anchemolus",
        "rank": "species"
    },
    {
        "id": "20419022",
        "parent_id": "1583846",
        "name": "Eumorpha anchemolus",
        "rank": "species"
    },
    {
        "id": "272507165",
        "parent_id": "1583846",
        "name": "Eumorpha fasciatus",
        "rank": "species"
    },
    {
        "id": "19561204",
        "parent_id": "1583846",
        "name": "Eumorpha labruscae",
        "rank": "species"
    },
    {
        "id": "38916300",
        "parent_id": "1583846",
        "name": "Eumorpha satellitia",
        "rank": "species"
    },
    {
        "id": "124065",
        "parent_id": "124071",
        "name": "Macroglossini",
        "rank": "tribe"
    },
    {
        "id": "124055",
        "parent_id": "124065",
        "name": "Choerocampina",
        "rank": "subtribe"
    },
    {
        "id": "283827412",
        "parent_id": "124055",
        "name": "Xylophanes anubus",
        "rank": "species"
    },
    {
        "id": "22567226",
        "parent_id": "124055",
        "name": "Xylophanes ceratomioides",
        "rank": "species"
    },
    {
        "id": "290316727",
        "parent_id": "124055",
        "name": "Xylophanes chiron",
        "rank": "species"
    },
    {
        "id": "20419038",
        "parent_id": "124055",
        "name": "Xylophanes chiron",
        "rank": "species"
    },
    {
        "id": "22754629",
        "parent_id": "124055",
        "name": "Xylophanes pluto",
        "rank": "species"
    },
    {
        "id": "124130",
        "parent_id": "47213",
        "name": "Smerinthinae",
        "rank": "subfamily"
    },
    {
        "id": "124129",
        "parent_id": "124130",
        "name": "Ambulycini",
        "rank": "tribe"
    },
    {
        "id": "24382725",
        "parent_id": "124129",
        "name": "Adhemarius gannascus",
        "rank": "species"
    },
    {
        "id": "22948378",
        "parent_id": "124129",
        "name": "Protambulyx strigilis",
        "rank": "complex"
    },
    {
        "id": "130064",
        "parent_id": "1528669",
        "name": "Protambulyx strigilis",
        "rank": "species"
    },
    {
        "id": "124081",
        "parent_id": "47213",
        "name": "Sphinginae",
        "rank": "subfamily"
    },
    {
        "id": "124110",
        "parent_id": "124081",
        "name": "Sphingini",
        "rank": "tribe"
    },
    {
        "id": "1228736",
        "parent_id": "124110",
        "name": "Sphingina",
        "rank": "subtribe"
    },
    {
        "id": "22567393",
        "parent_id": "1228736",
        "name": "Lintneria",
        "rank": "genus"
    },
    {
        "id": "38618200",
        "parent_id": "1228736",
        "name": "Manduca albiplaga",
        "rank": "species"
    },
    {
        "id": "20418823",
        "parent_id": "1228736",
        "name": "Manduca albiplaga",
        "rank": "species"
    },
    {
        "id": "36103743",
        "parent_id": "1228736",
        "name": "Manduca diffissa",
        "rank": "species"
    },
    {
        "id": "38505399",
        "parent_id": "1228736",
        "name": "Manduca florestan",
        "rank": "species"
    },
    {
        "id": "22683256",
        "parent_id": "1228736",
        "name": "Manduca florestan",
        "rank": "species"
    },
    {
        "id": "268868944",
        "parent_id": "1228736",
        "name": "Manduca hannibal",
        "rank": "species"
    },
    {
        "id": "22567132",
        "parent_id": "1228736",
        "name": "Manduca pellenia",
        "rank": "species"
    },
    {
        "id": "1583869",
        "parent_id": "124110",
        "name": "Xanthopan genus-group",
        "rank": "subtribe"
    },
    {
        "id": "23050154",
        "parent_id": "1583869",
        "name": "Cocytius antaeus",
        "rank": "species"
    },
    {
        "id": "303428509",
        "parent_id": "1583869",
        "name": "Cocytius duponchel",
        "rank": "species"
    },
    {
        "id": "67431",
        "parent_id": "47157",
        "name": "Choreutoidea",
        "rank": "superfamily"
    },
    {
        "id": "67432",
        "parent_id": "67431",
        "name": "Choreutidae",
        "rank": "family"
    },
    {
        "id": "507926",
        "parent_id": "67432",
        "name": "Brenthiinae",
        "rank": "subfamily"
    },
    {
        "id": "56996473",
        "parent_id": "507926",
        "name": "Brenthia",
        "rank": "genus"
    },
    {
        "id": "283740112",
        "parent_id": "507926",
        "name": "Brenthia",
        "rank": "genus"
    },
    {
        "id": "60431194",
        "parent_id": "507926",
        "name": "Brenthia",
        "rank": "genus"
    },
    {
        "id": "507927",
        "parent_id": "67432",
        "name": "Choreutinae",
        "rank": "subfamily"
    },
    {
        "id": "280823719",
        "parent_id": "507927",
        "name": "Hemerophila houttuinialis",
        "rank": "species"
    },
    {
        "id": "23086786",
        "parent_id": "507927",
        "name": "Ornarantia ophiodesma",
        "rank": "species"
    },
    {
        "id": "40331603",
        "parent_id": "507927",
        "name": "Tebenna",
        "rank": "genus"
    },
    {
        "id": "37459867",
        "parent_id": "507927",
        "name": "Tebenna",
        "rank": "genus"
    },
    {
        "id": "122746",
        "parent_id": "47157",
        "name": "Cossoidea",
        "rank": "superfamily"
    },
    {
        "id": "199258",
        "parent_id": "122746",
        "name": "Castniidae",
        "rank": "family"
    },
    {
        "id": "622968",
        "parent_id": "199258",
        "name": "Castniinae",
        "rank": "subfamily"
    },
    {
        "id": "20132150",
        "parent_id": "622968",
        "name": "Amauta angusta",
        "rank": "species"
    },
    {
        "id": "1042977",
        "parent_id": "622968",
        "name": "Castniini",
        "rank": "tribe"
    },
    {
        "id": "20418455",
        "parent_id": "1042977",
        "name": "Telchin atymnius ecuadorensis",
        "rank": "subspecies"
    },
    {
        "id": "122745",
        "parent_id": "122746",
        "name": "Cossidae",
        "rank": "family"
    },
    {
        "id": "537687",
        "parent_id": "122745",
        "name": "Hypoptinae",
        "rank": "subfamily"
    },
    {
        "id": "16610640",
        "parent_id": "537687",
        "name": "Givira",
        "rank": "genus"
    },
    {
        "id": "36630931",
        "parent_id": "537687",
        "name": "Langsdorfia lunifera",
        "rank": "species"
    },
    {
        "id": "354818",
        "parent_id": "122745",
        "name": "Zeuzerinae",
        "rank": "subfamily"
    },
    {
        "id": "43966928",
        "parent_id": "354818",
        "name": "Morpheis",
        "rank": "genus"
    },
    {
        "id": "24458550",
        "parent_id": "354818",
        "name": "Morpheis pyracmon",
        "rank": "species"
    },
    {
        "id": "55518",
        "parent_id": "47157",
        "name": "Gelechioidea",
        "rank": "superfamily"
    },
    {
        "id": "82340",
        "parent_id": "55518",
        "name": "Cosmopterigidae",
        "rank": "family"
    },
    {
        "id": "423543",
        "parent_id": "55518",
        "name": "Depressariidae",
        "rank": "family"
    },
    {
        "id": "355080",
        "parent_id": "423543",
        "name": "Stenomatinae",
        "rank": "subfamily"
    },
    {
        "id": "40234676",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "38800879",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "17336095",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "36874426",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "40417281",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "58860122",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "56321074",
        "parent_id": "355080",
        "name": "Stenoma",
        "rank": "genus"
    },
    {
        "id": "1555070",
        "parent_id": "55518",
        "name": "Ethmiidae",
        "rank": "family"
    },
    {
        "id": "423545",
        "parent_id": "1555070",
        "name": "Ethmiinae",
        "rank": "subfamily"
    },
    {
        "id": "16610455",
        "parent_id": "423545",
        "name": "Ethmia",
        "rank": "genus"
    },
    {
        "id": "55519",
        "parent_id": "55518",
        "name": "Gelechiidae",
        "rank": "family"
    },
    {
        "id": "458039",
        "parent_id": "55519",
        "name": "Anacampsinae",
        "rank": "subfamily"
    },
    {
        "id": "81690",
        "parent_id": "55518",
        "name": "Oecophoridae",
        "rank": "family"
    },
    {
        "id": "205760",
        "parent_id": "81690",
        "name": "Oecophorinae",
        "rank": "subfamily"
    },
    {
        "id": "479704",
        "parent_id": "205760",
        "name": "Oecophorini",
        "rank": "tribe"
    },
    {
        "id": "38507348",
        "parent_id": "479704",
        "name": "Inga",
        "rank": "genus"
    },
    {
        "id": "43968573",
        "parent_id": "479704",
        "name": "Inga textrina",
        "rank": "species"
    },
    {
        "id": "49531",
        "parent_id": "47157",
        "name": "Geometroidea",
        "rank": "superfamily"
    },
    {
        "id": "49530",
        "parent_id": "49531",
        "name": "Geometridae",
        "rank": "family"
    },
    {
        "id": "123033",
        "parent_id": "49530",
        "name": "Ennominae",
        "rank": "subfamily"
    },
    {
        "id": "124047",
        "parent_id": "123033",
        "name": "Baptini",
        "rank": "tribe"
    },
    {
        "id": "290155466",
        "parent_id": "124047",
        "name": "Aplogompha",
        "rank": "genus"
    },
    {
        "id": "43968300",
        "parent_id": "124047",
        "name": "Aplogompha",
        "rank": "genus"
    },
    {
        "id": "124062",
        "parent_id": "123033",
        "name": "Boarmiini",
        "rank": "tribe"
    },
    {
        "id": "293597370",
        "parent_id": "124062",
        "name": "Epimecis",
        "rank": "genus"
    },
    {
        "id": "279297084",
        "parent_id": "124062",
        "name": "Epimecis",
        "rank": "genus"
    },
    {
        "id": "280455667",
        "parent_id": "124062",
        "name": "Epimecis",
        "rank": "genus"
    },
    {
        "id": "40601948",
        "parent_id": "124062",
        "name": "Epimecis matronaria",
        "rank": "species"
    },
    {
        "id": "289441959",
        "parent_id": "124062",
        "name": "Epimecis puellaria",
        "rank": "species"
    },
    {
        "id": "41780555",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "36873625",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "36039786",
        "parent_id": "124062",
        "name": "Hymenomima sp.",
        "rank": "genus"
    },
    {
        "id": "17744652",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "19317951",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "16727275",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "16437657",
        "parent_id": "124062",
        "name": "Hymenomima",
        "rank": "genus"
    },
    {
        "id": "37782537",
        "parent_id": "124062",
        "name": "Iridopsis",
        "rank": "genus"
    },
    {
        "id": "32864086",
        "parent_id": "124062",
        "name": "Iridopsis herse",
        "rank": "species"
    },
    {
        "id": "22377282",
        "parent_id": "124062",
        "name": "Iridopsis herse",
        "rank": "species"
    },
    {
        "id": "282766319",
        "parent_id": "124062",
        "name": "Melanchroia chephise",
        "rank": "species"
    },
    {
        "id": "272817703",
        "parent_id": "124062",
        "name": "Melanchroia chephise",
        "rank": "species"
    },
    {
        "id": "58499644",
        "parent_id": "123033",
        "name": "Bryoptera",
        "rank": "genus"
    },
    {
        "id": "46134594",
        "parent_id": "123033",
        "name": "Bryoptera",
        "rank": "genus"
    },
    {
        "id": "41390038",
        "parent_id": "123033",
        "name": "Bryoptera",
        "rank": "genus"
    },
    {
        "id": "289436160",
        "parent_id": "123033",
        "name": "Bryoptera",
        "rank": "genus"
    },
    {
        "id": "124052",
        "parent_id": "123033",
        "name": "Caberini",
        "rank": "tribe"
    },
    {
        "id": "61635092",
        "parent_id": "124052",
        "name": "Parilexia cermala",
        "rank": "species"
    },
    {
        "id": "40594690",
        "parent_id": "124052",
        "name": "Sphacelodes quadrilineata",
        "rank": "species"
    },
    {
        "id": "17324001",
        "parent_id": "124052",
        "name": "Sphacelodes vulneraria",
        "rank": "species"
    },
    {
        "id": "20132620",
        "parent_id": "124052",
        "name": "Sphacelodes vulneraria",
        "rank": "species"
    },
    {
        "id": "57605776",
        "parent_id": "124052",
        "name": "Thysanopyga",
        "rank": "genus"
    },
    {
        "id": "42334715",
        "parent_id": "124052",
        "name": "Thysanopyga",
        "rank": "genus"
    },
    {
        "id": "41124868",
        "parent_id": "124052",
        "name": "Thysanopyga",
        "rank": "genus"
    },
    {
        "id": "19561329",
        "parent_id": "124052",
        "name": "Thysanopyga",
        "rank": "genus"
    },
    {
        "id": "20832761",
        "parent_id": "124052",
        "name": "Thysanopyga abdominaria",
        "rank": "species"
    },
    {
        "id": "19640949",
        "parent_id": "124052",
        "name": "Thysanopyga amarantha",
        "rank": "species"
    },
    {
        "id": "123091",
        "parent_id": "123033",
        "name": "Ennomini",
        "rank": "tribe"
    },
    {
        "id": "59750107",
        "parent_id": "123091",
        "name": "Eusarca",
        "rank": "genus"
    },
    {
        "id": "19647293",
        "parent_id": "123091",
        "name": "Eusarca crameraria",
        "rank": "species"
    },
    {
        "id": "40754368",
        "parent_id": "123091",
        "name": "Eusarca fundaria",
        "rank": "species"
    },
    {
        "id": "13419703",
        "parent_id": "123091",
        "name": "Eusarca nemora",
        "rank": "species"
    },
    {
        "id": "36106734",
        "parent_id": "123091",
        "name": "Isochromodes",
        "rank": "genus"
    },
    {
        "id": "38438198",
        "parent_id": "123091",
        "name": "Isochromodes brumosa",
        "rank": "species"
    },
    {
        "id": "44627983",
        "parent_id": "123091",
        "name": "Isochromodes brumosa",
        "rank": "species"
    },
    {
        "id": "17114841",
        "parent_id": "123091",
        "name": "Leucula",
        "rank": "genus"
    },
    {
        "id": "46134947",
        "parent_id": "123091",
        "name": "Nematocampa arenosa",
        "rank": "species"
    },
    {
        "id": "285807019",
        "parent_id": "123091",
        "name": "Nematocampa completa",
        "rank": "species"
    },
    {
        "id": "38544642",
        "parent_id": "123091",
        "name": "Nematocampa completa",
        "rank": "species"
    },
    {
        "id": "20132492",
        "parent_id": "123091",
        "name": "Nematocampa reticulata",
        "rank": "species"
    },
    {
        "id": "16234448",
        "parent_id": "123091",
        "name": "Nematocampa reticulata",
        "rank": "species"
    },
    {
        "id": "279603841",
        "parent_id": "123091",
        "name": "Nepheloleuca",
        "rank": "genus"
    },
    {
        "id": "19646381",
        "parent_id": "123091",
        "name": "Nepheloleuca",
        "rank": "genus"
    },
    {
        "id": "57968732",
        "parent_id": "123091",
        "name": "Nepheloleuca complicata",
        "rank": "species"
    },
    {
        "id": "38760326",
        "parent_id": "123091",
        "name": "Nepheloleuca politia",
        "rank": "species"
    },
    {
        "id": "289701729",
        "parent_id": "123091",
        "name": "Nephodia",
        "rank": "genus"
    },
    {
        "id": "280750270",
        "parent_id": "123091",
        "name": "Oxydia",
        "rank": "genus"
    },
    {
        "id": "50254869",
        "parent_id": "123091",
        "name": "Oxydia",
        "rank": "genus"
    },
    {
        "id": "47770235",
        "parent_id": "123091",
        "name": "Oxydia",
        "rank": "genus"
    },
    {
        "id": "39758248",
        "parent_id": "123091",
        "name": "Oxydia",
        "rank": "genus"
    },
    {
        "id": "22572206",
        "parent_id": "123091",
        "name": "Oxydia",
        "rank": "genus"
    },
    {
        "id": "20209810",
        "parent_id": "123091",
        "name": "Oxydia agliata",
        "rank": "species"
    },
    {
        "id": "37460002",
        "parent_id": "123091",
        "name": "Oxydia agliata",
        "rank": "species"
    },
    {
        "id": "20132375",
        "parent_id": "123091",
        "name": "Oxydia apidania",
        "rank": "species"
    },
    {
        "id": "36715863",
        "parent_id": "123091",
        "name": "Oxydia vesulia",
        "rank": "species"
    },
    {
        "id": "32766965",
        "parent_id": "123091",
        "name": "Pantherodes conglomerata",
        "rank": "species"
    },
    {
        "id": "38640491",
        "parent_id": "123091",
        "name": "Paragonia",
        "rank": "genus"
    },
    {
        "id": "44511097",
        "parent_id": "123091",
        "name": "Patalene",
        "rank": "genus"
    },
    {
        "id": "38026869",
        "parent_id": "123091",
        "name": "Patalene",
        "rank": "genus"
    },
    {
        "id": "38507129",
        "parent_id": "123091",
        "name": "Patalene",
        "rank": "genus"
    },
    {
        "id": "20927423",
        "parent_id": "123091",
        "name": "Patalene hamulata",
        "rank": "species"
    },
    {
        "id": "45621358",
        "parent_id": "123091",
        "name": "Patalene luciata",
        "rank": "species"
    },
    {
        "id": "38761062",
        "parent_id": "123091",
        "name": "Patalene moneta",
        "rank": "species"
    },
    {
        "id": "289696440",
        "parent_id": "123091",
        "name": "Polla celeraria",
        "rank": "species"
    },
    {
        "id": "38544415",
        "parent_id": "123091",
        "name": "Prochoerodes",
        "rank": "genus"
    },
    {
        "id": "38027047",
        "parent_id": "123091",
        "name": "Prochoerodes",
        "rank": "genus"
    },
    {
        "id": "17752080",
        "parent_id": "123091",
        "name": "Prochoerodes",
        "rank": "genus"
    },
    {
        "id": "39493379",
        "parent_id": "123033",
        "name": "Erastria sp.",
        "rank": "genus"
    },
    {
        "id": "336286563",
        "parent_id": "123033",
        "name": "Erastria sp.",
        "rank": "genus"
    },
    {
        "id": "47312485",
        "parent_id": "123033",
        "name": "Herbita sp.",
        "rank": "genus"
    },
    {
        "id": "57154522",
        "parent_id": "123033",
        "name": "Herbita sp.",
        "rank": "genus"
    },
    {
        "id": "20066014",
        "parent_id": "123033",
        "name": "Herbita valtrudaria",
        "rank": "species"
    },
    {
        "id": "124041",
        "parent_id": "123033",
        "name": "Macariini",
        "rank": "tribe"
    },
    {
        "id": "52962291",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "45402981",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "42506986",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "42782494",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "38904195",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "38800983",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "16596992",
        "parent_id": "124041",
        "name": "Macaria",
        "rank": "genus"
    },
    {
        "id": "37459162",
        "parent_id": "124041",
        "name": "Macaria approximaria",
        "rank": "species"
    },
    {
        "id": "36875162",
        "parent_id": "124041",
        "name": "Macaria cardinea",
        "rank": "species"
    },
    {
        "id": "279519721",
        "parent_id": "124041",
        "name": "Macaria gambarina",
        "rank": "species"
    },
    {
        "id": "289718299",
        "parent_id": "123033",
        "name": "Microxydia sp.",
        "rank": "genus"
    },
    {
        "id": "202321",
        "parent_id": "123033",
        "name": "Nacophorini",
        "rank": "tribe"
    },
    {
        "id": "37146168",
        "parent_id": "202321",
        "name": "Ischnopteris",
        "rank": "genus"
    },
    {
        "id": "48030894",
        "parent_id": "202321",
        "name": "Ischnopteris bryifera",
        "rank": "species"
    },
    {
        "id": "26687856",
        "parent_id": "202321",
        "name": "Thyrinteina arnobia",
        "rank": "species"
    },
    {
        "id": "1138586",
        "parent_id": "123033",
        "name": "Odontoperini",
        "rank": "tribe"
    },
    {
        "id": "36166251",
        "parent_id": "1138586",
        "name": "Pero",
        "rank": "genus"
    },
    {
        "id": "19419463",
        "parent_id": "1138586",
        "name": "Pero",
        "rank": "genus"
    },
    {
        "id": "347431548",
        "parent_id": "1138586",
        "name": "Pero",
        "rank": "genus"
    },
    {
        "id": "16295673",
        "parent_id": "1138586",
        "name": "Pero",
        "rank": "genus"
    },
    {
        "id": "279223210",
        "parent_id": "1138586",
        "name": "Pero lignata",
        "rank": "species"
    },
    {
        "id": "28239247",
        "parent_id": "1138586",
        "name": "Pero dularia",
        "rank": "species"
    },
    {
        "id": "16533978",
        "parent_id": "1138586",
        "name": "Pero plagodiata",
        "rank": "species"
    },
    {
        "id": "338847",
        "parent_id": "123033",
        "name": "Palyadini",
        "rank": "tribe"
    },
    {
        "id": "37917517",
        "parent_id": "338847",
        "name": "Opisthoxia",
        "rank": "genus"
    },
    {
        "id": "37235943",
        "parent_id": "338847",
        "name": "Phrygionis privignaria",
        "rank": "species"
    },
    {
        "id": "123036",
        "parent_id": "49530",
        "name": "Geometrinae",
        "rank": "subfamily"
    },
    {
        "id": "123090",
        "parent_id": "123036",
        "name": "Hemitheini",
        "rank": "tribe"
    },
    {
        "id": "1518489",
        "parent_id": "123090",
        "name": "Hemitheina",
        "rank": "subtribe"
    },
    {
        "id": "57412308",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37816661",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37812672",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37497078",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37373998",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "36803117",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37146350",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "36200625",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "37145948",
        "parent_id": "1518489",
        "name": "Chloropteryx",
        "rank": "genus"
    },
    {
        "id": "44511907",
        "parent_id": "1518489",
        "name": "Chloropteryx opalaria",
        "rank": "species"
    },
    {
        "id": "37783389",
        "parent_id": "1518489",
        "name": "Chloropteryx opalaria",
        "rank": "species"
    },
    {
        "id": "478694",
        "parent_id": "123036",
        "name": "Lophochoristini",
        "rank": "tribe"
    },
    {
        "id": "20065796",
        "parent_id": "478694",
        "name": "Oospila",
        "rank": "genus"
    },
    {
        "id": "26561236",
        "parent_id": "123036",
        "name": "Neagathia corruptata",
        "rank": "species"
    },
    {
        "id": "123085",
        "parent_id": "123036",
        "name": "Nemoriini",
        "rank": "tribe"
    },
    {
        "id": "44511470",
        "parent_id": "123085",
        "name": "Hydata",
        "rank": "genus"
    },
    {
        "id": "351130496",
        "parent_id": "123085",
        "name": "Hydata",
        "rank": "genus"
    },
    {
        "id": "56756807",
        "parent_id": "123085",
        "name": "Hydata",
        "rank": "genus"
    },
    {
        "id": "56321409",
        "parent_id": "123085",
        "name": "Hydata alada",
        "rank": "species"
    },
    {
        "id": "42506190",
        "parent_id": "123085",
        "name": "Hydata busa",
        "rank": "species"
    },
    {
        "id": "26560999",
        "parent_id": "123085",
        "name": "Hydata translucidaria",
        "rank": "species"
    },
    {
        "id": "19253111",
        "parent_id": "123085",
        "name": "Lissochlora manostigma",
        "rank": "species"
    },
    {
        "id": "38506446",
        "parent_id": "123085",
        "name": "Nemoria",
        "rank": "genus"
    },
    {
        "id": "36167008",
        "parent_id": "123085",
        "name": "Nemoria",
        "rank": "genus"
    },
    {
        "id": "19406111",
        "parent_id": "123085",
        "name": "Nemoria",
        "rank": "genus"
    },
    {
        "id": "17336293",
        "parent_id": "123085",
        "name": "Nemoria",
        "rank": "genus"
    },
    {
        "id": "15828371",
        "parent_id": "123085",
        "name": "Nemoria",
        "rank": "genus"
    },
    {
        "id": "21236351",
        "parent_id": "123085",
        "name": "Nemoria adjunctaria",
        "rank": "species"
    },
    {
        "id": "40992167",
        "parent_id": "123085",
        "name": "Nemoria lixaria",
        "rank": "species"
    },
    {
        "id": "47771732",
        "parent_id": "123085",
        "name": "Nemoria punctilinea",
        "rank": "species"
    },
    {
        "id": "36630961",
        "parent_id": "123085",
        "name": "Nemoria scriptaria",
        "rank": "species"
    },
    {
        "id": "283206438",
        "parent_id": "123085",
        "name": "Phrudocentra",
        "rank": "genus"
    },
    {
        "id": "21557210",
        "parent_id": "123085",
        "name": "Pyrochlora motilonia",
        "rank": "species"
    },
    {
        "id": "346932328",
        "parent_id": "123085",
        "name": "Pyrochlora motilonia",
        "rank": "species"
    },
    {
        "id": "347441981",
        "parent_id": "123085",
        "name": "Pyrochlora motilonia",
        "rank": "species"
    },
    {
        "id": "37817391",
        "parent_id": "123085",
        "name": "Synchlora",
        "rank": "genus"
    },
    {
        "id": "36777532",
        "parent_id": "123085",
        "name": "Synchlora",
        "rank": "genus"
    },
    {
        "id": "36169750",
        "parent_id": "123085",
        "name": "Synchlora",
        "rank": "genus"
    },
    {
        "id": "289720700",
        "parent_id": "123085",
        "name": "Synchlora expulsata",
        "rank": "species"
    },
    {
        "id": "40648228",
        "parent_id": "123085",
        "name": "Synchlora gerularia",
        "rank": "species"
    },
    {
        "id": "123032",
        "parent_id": "49530",
        "name": "Larentiinae",
        "rank": "subfamily"
    },
    {
        "id": "123062",
        "parent_id": "123032",
        "name": "Asthenini",
        "rank": "tribe"
    },
    {
        "id": "289435230",
        "parent_id": "123062",
        "name": "Eois",
        "rank": "genus"
    },
    {
        "id": "287642462",
        "parent_id": "123062",
        "name": "Eois",
        "rank": "genus"
    },
    {
        "id": "47770139",
        "parent_id": "123062",
        "name": "Eois",
        "rank": "genus"
    },
    {
        "id": "38679843",
        "parent_id": "123062",
        "name": "Eois catana",
        "rank": "species"
    },
    {
        "id": "269901551",
        "parent_id": "123062",
        "name": "Eois contractata",
        "rank": "species"
    },
    {
        "id": "41125191",
        "parent_id": "123062",
        "name": "Eois delicatula",
        "rank": "species"
    },
    {
        "id": "58265100",
        "parent_id": "123062",
        "name": "Eois heliadaria",
        "rank": "species"
    },
    {
        "id": "38762579",
        "parent_id": "123032",
        "name": "Cidariini",
        "rank": "tribe"
    },
    {
        "id": "38752911",
        "parent_id": "123032",
        "name": "Disclisioprocta stellata",
        "rank": "species"
    },
    {
        "id": "1378160",
        "parent_id": "123032",
        "name": "Dyspteridini",
        "rank": "tribe"
    },
    {
        "id": "37440928",
        "parent_id": "1378160",
        "name": "Dyspteris",
        "rank": "genus"
    },
    {
        "id": "123057",
        "parent_id": "123032",
        "name": "Eudulini",
        "rank": "tribe"
    },
    {
        "id": "38008322",
        "parent_id": "123057",
        "name": "Eubaphe",
        "rank": "genus"
    },
    {
        "id": "36107606",
        "parent_id": "123057",
        "name": "Eubaphe unicolor",
        "rank": "species"
    },
    {
        "id": "123055",
        "parent_id": "123032",
        "name": "Euphyiini",
        "rank": "tribe"
    },
    {
        "id": "35182002",
        "parent_id": "123055",
        "name": "Euphyia",
        "rank": "genus"
    },
    {
        "id": "42336904",
        "parent_id": "123055",
        "name": "Hammaptera",
        "rank": "genus"
    },
    {
        "id": "38905911",
        "parent_id": "123055",
        "name": "Hammaptera",
        "rank": "genus"
    },
    {
        "id": "17105034",
        "parent_id": "123055",
        "name": "Hammaptera",
        "rank": "genus"
    },
    {
        "id": "123039",
        "parent_id": "123032",
        "name": "Eupitheciini",
        "rank": "tribe"
    },
    {
        "id": "41125072",
        "parent_id": "123039",
        "name": "Eupithecia",
        "rank": "genus"
    },
    {
        "id": "36874455",
        "parent_id": "123039",
        "name": "Eupithecia",
        "rank": "genus"
    },
    {
        "id": "36253415",
        "parent_id": "123039",
        "name": "Eupithecia",
        "rank": "genus"
    },
    {
        "id": "17114741",
        "parent_id": "123039",
        "name": "Eupithecia",
        "rank": "genus"
    },
    {
        "id": "20066029",
        "parent_id": "123032",
        "name": "Oligopleura malachitaria",
        "rank": "species"
    },
    {
        "id": "1378513",
        "parent_id": "123032",
        "name": "Psaliodini",
        "rank": "tribe"
    },
    {
        "id": "284567751",
        "parent_id": "1378513",
        "name": "Psaliodes",
        "rank": "genus"
    },
    {
        "id": "123052",
        "parent_id": "123032",
        "name": "Xanthorhoini",
        "rank": "tribe"
    },
    {
        "id": "38682893",
        "parent_id": "123052",
        "name": "Xanthorhoe",
        "rank": "genus"
    },
    {
        "id": "123037",
        "parent_id": "49530",
        "name": "Sterrhinae",
        "rank": "subfamily"
    },
    {
        "id": "123083",
        "parent_id": "123037",
        "name": "Cosymbiini",
        "rank": "tribe"
    },
    {
        "id": "290310666",
        "parent_id": "123083",
        "name": "Cyclophora",
        "rank": "genus"
    },
    {
        "id": "36189190",
        "parent_id": "123083",
        "name": "Cyclophora",
        "rank": "genus"
    },
    {
        "id": "38760237",
        "parent_id": "123083",
        "name": "Cyclophora nanaria",
        "rank": "species"
    },
    {
        "id": "37146415",
        "parent_id": "123083",
        "name": "Cyclophora nanaria",
        "rank": "species"
    },
    {
        "id": "44628252",
        "parent_id": "123083",
        "name": "Cyclophora nanaria",
        "rank": "species"
    },
    {
        "id": "21033232",
        "parent_id": "123083",
        "name": "Cyclophora nodigera",
        "rank": "species"
    },
    {
        "id": "36258791",
        "parent_id": "123083",
        "name": "Cyclophora proconcava",
        "rank": "species"
    },
    {
        "id": "37373657",
        "parent_id": "123083",
        "name": "Cyclophora urcearia",
        "rank": "species"
    },
    {
        "id": "291815789",
        "parent_id": "123083",
        "name": "Dithecodes",
        "rank": "genus"
    },
    {
        "id": "36324307",
        "parent_id": "123083",
        "name": "Dithecodes distracta",
        "rank": "species"
    },
    {
        "id": "61634867",
        "parent_id": "123083",
        "name": "Dithecodes",
        "rank": "genus"
    },
    {
        "id": "41125133",
        "parent_id": "123083",
        "name": "Pleuroprucha",
        "rank": "genus"
    },
    {
        "id": "22488593",
        "parent_id": "123083",
        "name": "Pleuroprucha",
        "rank": "genus"
    },
    {
        "id": "347430435",
        "parent_id": "123083",
        "name": "Pleuroprucha",
        "rank": "genus"
    },
    {
        "id": "45404072",
        "parent_id": "123083",
        "name": "Trygodes musivaria",
        "rank": "species"
    },
    {
        "id": "123075",
        "parent_id": "123037",
        "name": "Cyllopodini",
        "rank": "tribe"
    },
    {
        "id": "44512719",
        "parent_id": "123075",
        "name": "Semaeopus",
        "rank": "genus"
    },
    {
        "id": "38776231",
        "parent_id": "123075",
        "name": "Semaeopus",
        "rank": "genus"
    },
    {
        "id": "37342900",
        "parent_id": "123075",
        "name": "Semaeopus",
        "rank": "genus"
    },
    {
        "id": "27820272",
        "parent_id": "123075",
        "name": "Semaeopus peplumaria",
        "rank": "species"
    },
    {
        "id": "363836691",
        "parent_id": "123075",
        "name": "Tricentra",
        "rank": "genus"
    },
    {
        "id": "36812034",
        "parent_id": "123075",
        "name": "Tricentra",
        "rank": "genus"
    },
    {
        "id": "36164798",
        "parent_id": "123075",
        "name": "Tricentra quadrigata",
        "rank": "species"
    },
    {
        "id": "1409582",
        "parent_id": "123037",
        "name": "Haemaleini",
        "rank": "tribe"
    },
    {
        "id": "293591288",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "285447701",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "284568074",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "39219328",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "41125297",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "36258937",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "21533291",
        "parent_id": "1409582",
        "name": "Leptostales crossii",
        "rank": "species"
    },
    {
        "id": "50340862",
        "parent_id": "1409582",
        "name": "Leptostales terminata",
        "rank": "species"
    },
    {
        "id": "1378154",
        "parent_id": "123037",
        "name": "Mecoceratini",
        "rank": "tribe"
    },
    {
        "id": "44629776",
        "parent_id": "1378154",
        "name": "Ametris nitocris",
        "rank": "species"
    },
    {
        "id": "38540968",
        "parent_id": "1378154",
        "name": "Ametris nitocris",
        "rank": "species"
    },
    {
        "id": "31978754",
        "parent_id": "1378154",
        "name": "Macrotes commatica",
        "rank": "species"
    },
    {
        "id": "123077",
        "parent_id": "123037",
        "name": "Scopulini",
        "rank": "tribe"
    },
    {
        "id": "286445744",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "280911115",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "267579771",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "40657938",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "36782979",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "41125165",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "36331535",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "19253239",
        "parent_id": "123077",
        "name": "Scopula",
        "rank": "genus"
    },
    {
        "id": "123078",
        "parent_id": "123037",
        "name": "Sterrhini",
        "rank": "tribe"
    },
    {
        "id": "38640615",
        "parent_id": "123078",
        "name": "Euacidalia",
        "rank": "genus"
    },
    {
        "id": "289688200",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "289693920",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "58860026",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "41389858",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "37570150",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "36784432",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "36974108",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "36387412",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "36253394",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "17325365",
        "parent_id": "123078",
        "name": "Idaea",
        "rank": "genus"
    },
    {
        "id": "38640638",
        "parent_id": "123078",
        "name": "Idaea flavicosta",
        "rank": "species"
    },
    {
        "id": "32866491",
        "parent_id": "123078",
        "name": "Idaea gemma",
        "rank": "species"
    },
    {
        "id": "56320982",
        "parent_id": "123078",
        "name": "Idaea gemma",
        "rank": "species"
    },
    {
        "id": "39117001",
        "parent_id": "123078",
        "name": "Idaea similinea",
        "rank": "species"
    },
    {
        "id": "19647249",
        "parent_id": "123078",
        "name": "Idaea subcrinita",
        "rank": "species"
    },
    {
        "id": "19646555",
        "parent_id": "123078",
        "name": "Idaea triangulata",
        "rank": "species"
    },
    {
        "id": "288374226",
        "parent_id": "123078",
        "name": "Lobocleta",
        "rank": "genus"
    },
    {
        "id": "17325227",
        "parent_id": "123078",
        "name": "Lobocleta mutuataria",
        "rank": "species"
    },
    {
        "id": "36873955",
        "parent_id": "123078",
        "name": "Lobocleta subcincta",
        "rank": "species"
    },
    {
        "id": "41123908",
        "parent_id": "123078",
        "name": "Tricentrogyna",
        "rank": "genus"
    },
    {
        "id": "286956238",
        "parent_id": "123078",
        "name": "Tricentrogyna",
        "rank": "genus"
    },
    {
        "id": "284679175",
        "parent_id": "123078",
        "name": "Tricentrogyna colligata",
        "rank": "species"
    },
    {
        "id": "41474355",
        "parent_id": "123078",
        "name": "Tricentrogyna colligata",
        "rank": "species"
    },
    {
        "id": "292877026",
        "parent_id": "123078",
        "name": "Tricentrogyna deportata",
        "rank": "species"
    },
    {
        "id": "128646",
        "parent_id": "49531",
        "name": "Sematuridae",
        "rank": "family"
    },
    {
        "id": "22160687",
        "parent_id": "128646",
        "name": "Mania empedocles",
        "rank": "species"
    },
    {
        "id": "37682943",
        "parent_id": "128646",
        "name": "Mania lunus",
        "rank": "species"
    },
    {
        "id": "122401",
        "parent_id": "49531",
        "name": "Uraniidae",
        "rank": "family"
    },
    {
        "id": "123030",
        "parent_id": "122401",
        "name": "Epipleminae",
        "rank": "subfamily"
    },
    {
        "id": "32858001",
        "parent_id": "123030",
        "name": "Calledapteryx",
        "rank": "genus"
    },
    {
        "id": "41125282",
        "parent_id": "123030",
        "name": "Calledapteryx",
        "rank": "genus"
    }, 
    {
        "id": "50491938",
        "parent_id": "123030",
        "name": "Calledapteryx",
        "rank": "genus"
    },
    {
        "id": "44512771",
        "parent_id": "123030",
        "name": "Coelurotricha curvilinea",
        "rank": "species"
    },
    {
        "id": "21640042",
        "parent_id": "123030",
        "name": "Coelurotricha curvilinea",
        "rank": "species"
    },
    {
        "id": "278852337",
        "parent_id": "123030",
        "name": "Erosia",
        "rank": "genus"
    },
    {
        "id": "19640867",
        "parent_id": "123030",
        "name": "Erosia",
        "rank": "genus"
    },
    {
        "id": "345207264",
        "parent_id": "123030",
        "name": "Erosia",
        "rank": "genus"
    },
    {
        "id": "349440489",
        "parent_id": "123030",
        "name": "Erosia",
        "rank": "genus"
    },
    {
        "id": "20213440",
        "parent_id": "123030",
        "name": "Nedusia cuticulata",
        "rank": "species"
    },
    {
        "id": "44146586",
        "parent_id": "123030",
        "name": "Psamathia",
        "rank": "genus"
    },
    {
        "id": "40332205",
        "parent_id": "123030",
        "name": "Psamathia",
        "rank": "genus"
    },
    {
        "id": "37458772",
        "parent_id": "123030",
        "name": "Schidax",
        "rank": "genus"
    },
    {
        "id": "38027316",
        "parent_id": "123030",
        "name": "Schidax",
        "rank": "genus"
    },
    {
        "id": "283298591",
        "parent_id": "123030",
        "name": "Schidax coronaria",
        "rank": "species"
    },
    {
        "id": "38505207",
        "parent_id": "123030",
        "name": "Schidax squammaria",
        "rank": "species"
    },
    {
        "id": "37458751",
        "parent_id": "123030",
        "name": "Schidax squammaria",
        "rank": "species"
    },
    {
        "id": "37589160",
        "parent_id": "123030",
        "name": "Syngria",
        "rank": "genus"
    },
    {
        "id": "44513110",
        "parent_id": "123030",
        "name": "Syngria",
        "rank": "genus"
    },
    {
        "id": "37895716",
        "parent_id": "123030",
        "name": "Syngria druidaria",
        "rank": "species"
    },
    {
        "id": "25220105",
        "parent_id": "123030",
        "name": "Syngria druidaria",
        "rank": "species"
    },
    {
        "id": "123027",
        "parent_id": "122401",
        "name": "Uraniinae",
        "rank": "subfamily"
    },
    {
        "id": "22377632",
        "parent_id": "123027",
        "name": "Urania fulgens",
        "rank": "species"
    },
    {
        "id": "53784",
        "parent_id": "47157",
        "name": "Hepialoidea",
        "rank": "superfamily"
    },
    {
        "id": "53783",
        "parent_id": "53784",
        "name": "Hepialidae",
        "rank": "family"
    },
    {
        "id": "37144165",
        "parent_id": "53783",
        "name": "Pseudodalaca",
        "rank": "genus"
    },
    {
        "id": "37146091",
        "parent_id": "53783",
        "name": "Pseudodalaca",
        "rank": "genus"
    },
    {
        "id": "56583",
        "parent_id": "47157",
        "name": "Lasiocampoidea",
        "rank": "superfamily"
    },
    {
        "id": "56584",
        "parent_id": "56583",
        "name": "Lasiocampidae",
        "rank": "family"
    },
    {
        "id": "124919",
        "parent_id": "56584",
        "name": "Lasiocampinae",
        "rank": "subfamily"
    },
    {
        "id": "545123",
        "parent_id": "124919",
        "name": "Prorifrons",
        "rank": "genus"
    },
    {
        "id": "841934",
        "parent_id": "545123",
        "name": "Prorifrons lineata",
        "rank": "species"
    },
    {
        "id": "124583",
        "parent_id": "56584",
        "name": "Poecilocampinae",
        "rank": "subfamily"
    },
    {
        "id": "1523495",
        "parent_id": "124583",
        "name": "Macromphaliini",
        "rank": "tribe"
    },
    {
        "id": "125042",
        "parent_id": "1523495",
        "name": "Artace",
        "rank": "genus"
    },
    {
        "id": "17107881",
        "parent_id": "1523495",
        "name": "Trishulata marna",
        "rank": "species"
    },
    {
        "id": "490227",
        "parent_id": "1523495",
        "name": "Euglyphis",
        "rank": "genus"
    },
    {
        "id": "568406",
        "parent_id": "490227",
        "name": "Euglyphis amathuria",
        "rank": "species"
    },
    {
        "id": "551897",
        "parent_id": "490227",
        "name": "Euglyphis inflata",
        "rank": "species"
    },
    {
        "id": "1102300",
        "parent_id": "490227",
        "name": "Euglyphis lanea",
        "rank": "species"
    },
    {
        "id": "792756",
        "parent_id": "490227",
        "name": "Euglyphis libnites",
        "rank": "species"
    },
    {
        "id": "528618",
        "parent_id": "490227",
        "name": "Euglyphis rundala",
        "rank": "species"
    },
    {
        "id": "490226",
        "parent_id": "490227",
        "name": "Euglyphis submarginalis",
        "rank": "species"
    },
    {
        "id": "570653",
        "parent_id": "490227",
        "name": "Euglyphis taminata",
        "rank": "species"
    },
    {
        "id": "887339",
        "parent_id": "490227",
        "name": "Euglyphis thyatira",
        "rank": "species"
    },
    {
        "id": "870067",
        "parent_id": "1523495",
        "name": "Labedera",
        "rank": "genus"
    },
    {
        "id": "961760",
        "parent_id": "870067",
        "name": "Labedera fuscicaudata",
        "rank": "species"
    },
    {
        "id": "521313",
        "parent_id": "1523495",
        "name": "Nesara",
        "rank": "genus"
    },
    {
        "id": "568574",
        "parent_id": "521313",
        "name": "Nesara dalceroides",
        "rank": "species"
    },
    {
        "id": "955459",
        "parent_id": "1523495",
        "name": "Titya",
        "rank": "genus"
    },
    {
        "id": "125031",
        "parent_id": "1523495",
        "name": "Tolype",
        "rank": "genus"
    },
    {
        "id": "965561",
        "parent_id": "125031",
        "name": "Tolype flexivia",
        "rank": "species"
    },
    {
        "id": "119526",
        "parent_id": "47157",
        "name": "Mimallonoidea",
        "rank": "superfamily"
    },
    {
        "id": "119527",
        "parent_id": "119526",
        "name": "Mimallonidae",
        "rank": "family"
    },
    {
        "id": "872459",
        "parent_id": "119527",
        "name": "Mimalloninae",
        "rank": "subfamily"
    },
    {
        "id": "281952568",
        "parent_id": "872459",
        "name": "Mimallo amilia",
        "rank": "species"
    },
    {
        "id": "176535",
        "parent_id": "47157",
        "name": "Nepticuloidea",
        "rank": "superfamily"
    },
    {
        "id": "176537",
        "parent_id": "176535",
        "name": "Opostegidae",
        "rank": "family"
    },
    {
        "id": "330940",
        "parent_id": "176537",
        "name": "Pseudopostega",
        "rank": "genus"
    },
    {
        "id": "47607",
        "parent_id": "47157",
        "name": "Noctuoidea",
        "rank": "superfamily"
    },
    {
        "id": "121850",
        "parent_id": "47607",
        "name": "Erebidae",
        "rank": "family"
    },
    {
        "id": "47606",
        "parent_id": "121850",
        "name": "Arctiinae",
        "rank": "subfamily"
    },
    {
        "id": "82089",
        "parent_id": "47606",
        "name": "Arctiini",
        "rank": "tribe"
    },
    {
        "id": "82099",
        "parent_id": "82089",
        "name": "Callimorphina",
        "rank": "subtribe"
    },
    {
        "id": "67441",
        "parent_id": "82099",
        "name": "Utetheisa",
        "rank": "genus"
    },
    {
        "id": "1522883",
        "parent_id": "67441",
        "name": "Utetheisa",
        "rank": "subgenus"
    },
    {
        "id": "67440",
        "parent_id": "1522883",
        "name": "Utetheisa ornatrix",
        "rank": "species"
    },
    {
        "id": "82101",
        "parent_id": "82089",
        "name": "Ctenuchina",
        "rank": "subtribe"
    },
    {
        "id": "423805",
        "parent_id": "82101",
        "name": "Aclytia",
        "rank": "genus"
    },
    {
        "id": "423804",
        "parent_id": "423805",
        "name": "Aclytia heber",
        "rank": "species"
    },
    {
        "id": "1072335",
        "parent_id": "82101",
        "name": "Atyphopsis",
        "rank": "genus"
    },
    {
        "id": "323788",
        "parent_id": "82101",
        "name": "Correbidia",
        "rank": "genus"
    },
    {
        "id": "360775950",
        "parent_id": "82101",
        "name": "Dinia",
        "rank": "genus"
    },
    {
        "id": "272860145",
        "parent_id": "82101",
        "name": "Dinia",
        "rank": "genus"
    },
    {
        "id": "268324040",
        "parent_id": "82101",
        "name": "Dinia",
        "rank": "genus"
    },
    {
        "id": "518648",
        "parent_id": "82101",
        "name": "Episcepsis",
        "rank": "genus"
    },
    {
        "id": "925397",
        "parent_id": "518648",
        "name": "Episcepsis venata",
        "rank": "species"
    },
    {
        "id": "289717328",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "282627513",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "281062854",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "280910761",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "58265378",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "44628118",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "42506793",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "42506771",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "41849424",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "40648488",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "40332097",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "38750563",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "38008388",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "36970084",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "21991725",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "20927055",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "16597651",
        "parent_id": "82101",
        "name": "Eucereon",
        "rank": "genus"
    },
    {
        "id": "25139269",
        "parent_id": "82101",
        "name": "Eucereon aeolum",
        "rank": "species"
    },
    {
        "id": "22892579",
        "parent_id": "82101",
        "name": "Eucereon patrona",
        "rank": "species"
    },
    {
        "id": "17440011",
        "parent_id": "82101",
        "name": "Eucereon tarona",
        "rank": "species"
    },
    {
        "id": "46017913",
        "parent_id": "82101",
        "name": "Pseudohyaleucerea vulnerata",
        "rank": "species"
    },
    {
        "id": "54262621",
        "parent_id": "82101",
        "name": "Pseudohyaleucerea vulnerata",
        "rank": "species"
    },
    {
        "id": "525873",
        "parent_id": "82101",
        "name": "Mydromera",
        "rank": "genus"
    },
    {
        "id": "523551",
        "parent_id": "82101",
        "name": "Nelphe",
        "rank": "genus"
    },
    {
        "id": "523550",
        "parent_id": "523551",
        "name": "Nelphe carolina",
        "rank": "species"
    },
    {
        "id": "492260",
        "parent_id": "82101",
        "name": "Syntrichura",
        "rank": "genus"
    },
    {
        "id": "1064791",
        "parent_id": "492260",
        "name": "Syntrichura reba",
        "rank": "species"
    },
    {
        "id": "270934074",
        "parent_id": "82101",
        "name": "Uranophora",
        "rank": "genus"
    },
    {
        "id": "276770041",
        "parent_id": "82101",
        "name": "Uranophora",
        "rank": "genus"
    },
    {
        "id": "123991",
        "parent_id": "82089",
        "name": "Euchromiina",
        "rank": "subtribe"
    },
    {
        "id": "174161",
        "parent_id": "123991",
        "name": "Cosmosoma",
        "rank": "genus"
    },
    {
        "id": "1145398",
        "parent_id": "174161",
        "name": "Cosmosoma brinkleyi",
        "rank": "species"
    },
    {
        "id": "628089",
        "parent_id": "123991",
        "name": "Ichoria",
        "rank": "genus"
    },
    {
        "id": "958201",
        "parent_id": "123991",
        "name": "Lepidoneiva",
        "rank": "genus"
    },
    {
        "id": "1472712",
        "parent_id": "958201",
        "name": "Lepidoneiva lignicolor",
        "rank": "species"
    },
    {
        "id": "318944",
        "parent_id": "123991",
        "name": "Macrocneme",
        "rank": "genus"
    },
    {
        "id": "605374",
        "parent_id": "123991",
        "name": "Pseudomya",
        "rank": "genus"
    },
    {
        "id": "1271361",
        "parent_id": "605374",
        "name": "Pseudomya afflicta",
        "rank": "species"
    },
    {
        "id": "374796889",
        "parent_id": "123991",
        "name": "Saurita",
        "rank": "genus"
    },
    {
        "id": "271603667",
        "parent_id": "123991",
        "name": "Saurita",
        "rank": "genus"
    },
    {
        "id": "268827619",
        "parent_id": "123991",
        "name": "Saurita",
        "rank": "genus"
    },
    {
        "id": "37372615",
        "parent_id": "123991",
        "name": "Saurita",
        "rank": "genus"
    },
    {
        "id": "21991785",
        "parent_id": "123991",
        "name": "Saurita",
        "rank": "genus"
    },
    {
        "id": "271603140",
        "parent_id": "123991",
        "name": "Saurita temenus",
        "rank": "species"
    },
    {
        "id": "1636885",
        "parent_id": "82089",
        "name": "Nyctemerina",
        "rank": "subtribe"
    },
    {
        "id": "247562",
        "parent_id": "1636885",
        "name": "Xenosoma",
        "rank": "genus"
    },
    {
        "id": "82098",
        "parent_id": "82089",
        "name": "Pericopina",
        "rank": "subtribe"
    },
    {
        "id": "53664",
        "parent_id": "82098",
        "name": "Dysschema",
        "rank": "genus"
    },
    {
        "id": "246108",
        "parent_id": "82098",
        "name": "Hyalurga",
        "rank": "genus"
    },
    {
        "id": "1669443",
        "parent_id": "82098",
        "name": "Seileria",
        "rank": "genus"
    },
    {
        "id": "82113",
        "parent_id": "82089",
        "name": "Phaegopterina",
        "rank": "subtribe"
    },
    {
        "id": "247496",
        "parent_id": "82113",
        "name": "Agaraea",
        "rank": "genus"
    },
    {
        "id": "246111",
        "parent_id": "247496",
        "name": "Agaraea semivitrea",
        "rank": "species"
    },
    {
        "id": "247466",
        "parent_id": "82113",
        "name": "Ammalo",
        "rank": "genus"
    },
    {
        "id": "569630",
        "parent_id": "82113",
        "name": "Baritius",
        "rank": "genus"
    },
    {
        "id": "173360",
        "parent_id": "82113",
        "name": "Bertholdia",
        "rank": "genus"
    },
    {
        "id": "36782862",
        "parent_id": "82113",
        "name": "Biturix",
        "rank": "genus"
    },
    {
        "id": "283126089",
        "parent_id": "82113",
        "name": "Biturix",
        "rank": "genus"
    },
    {
        "id": "283199104",
        "parent_id": "82113",
        "name": "Biturix",
        "rank": "genus"
    },
    {
        "id": "247470",
        "parent_id": "82113",
        "name": "Carales",
        "rank": "genus"
    },
    {
        "id": "256855",
        "parent_id": "247470",
        "name": "Carales astur",
        "rank": "species"
    },
    {
        "id": "247472",
        "parent_id": "82113",
        "name": "Castrica",
        "rank": "genus"
    },
    {
        "id": "256857",
        "parent_id": "247472",
        "name": "Castrica phalaenoides",
        "rank": "species"
    },
    {
        "id": "289714187",
        "parent_id": "82113",
        "name": "Cratoplastis diluta",
        "rank": "species"
    },
    {
        "id": "21879440",
        "parent_id": "82113",
        "name": "Cratoplastis diluta",
        "rank": "species"
    },
    {
        "id": "120218",
        "parent_id": "82113",
        "name": "Halysidota",
        "rank": "genus"
    },
    {
        "id": "629030",
        "parent_id": "120218",
        "name": "Halysidota fumosa",
        "rank": "species"
    },
    {
        "id": "247486",
        "parent_id": "82113",
        "name": "Idalus",
        "rank": "genus"
    },
    {
        "id": "487419",
        "parent_id": "247486",
        "name": "Idalus critheis",
        "rank": "species"
    },
    {
        "id": "500585",
        "parent_id": "247486",
        "name": "Idalus dorsalis",
        "rank": "species"
    },
    {
        "id": "177498",
        "parent_id": "82113",
        "name": "Leucanopsis",
        "rank": "genus"
    },
    {
        "id": "413690558",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "289720951",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "289694188",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "289692638",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "288074764",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "279525670",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "276250712",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "57405206",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "56120780",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "44628535",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "19646474",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "19646240",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "22339819",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "38034412",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "38681231",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "40982035",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "42335273",
        "parent_id": "82113",
        "name": "Lophocampa",
        "rank": "genus"
    },
    {
        "id": "46017744",
        "parent_id": "82113",
        "name": "Lophocampa distincta",
        "rank": "species"
    },
    {
        "id": "362355182",
        "parent_id": "82113",
        "name": "Melese",
        "rank": "genus"
    },
    {
        "id": "289715892",
        "parent_id": "82113",
        "name": "Melese",
        "rank": "genus"
    },
    {
        "id": "22892051",
        "parent_id": "82113",
        "name": "Melese",
        "rank": "genus"
    },
    {
        "id": "283685633",
        "parent_id": "82113",
        "name": "Melese laodamia",
        "rank": "species"
    },
    {
        "id": "556978",
        "parent_id": "82113",
        "name": "Munona",
        "rank": "genus"
    },
    {
        "id": "1086539",
        "parent_id": "556978",
        "name": "Munona iridescens",
        "rank": "complex"
    },
    {
        "id": "556977",
        "parent_id": "1086539",
        "name": "Munona iridescens",
        "rank": "species"
    },
    {
        "id": "247500",
        "parent_id": "82113",
        "name": "Ochrodota",
        "rank": "genus"
    },
    {
        "id": "256989",
        "parent_id": "247500",
        "name": "Ochrodota pronapides",
        "rank": "species"
    },
    {
        "id": "15846003",
        "parent_id": "82113",
        "name": "Opharus",
        "rank": "genus"
    },
    {
        "id": "286804261",
        "parent_id": "82113",
        "name": "Opharus",
        "rank": "genus"
    },
    {
        "id": "22339922",
        "parent_id": "82113",
        "name": "Opharus bimaculata",
        "rank": "species"
    },
    {
        "id": "247503",
        "parent_id": "82113",
        "name": "Ormetica",
        "rank": "genus"
    },
    {
        "id": "500570",
        "parent_id": "247503",
        "name": "Ormetica rosenbergi",
        "rank": "species"
    },
    {
        "id": "257003",
        "parent_id": "247503",
        "name": "Ormetica sicilia",
        "rank": "species"
    },
    {
        "id": "247504",
        "parent_id": "82113",
        "name": "Pachydota",
        "rank": "genus"
    },
    {
        "id": "1048815",
        "parent_id": "247504",
        "name": "Pachydota rosenbergi",
        "rank": "species"
    },
    {
        "id": "247506",
        "parent_id": "82113",
        "name": "Pareuchaetes",
        "rank": "genus"
    },
    {
        "id": "247508",
        "parent_id": "82113",
        "name": "Pelochyta",
        "rank": "genus"
    },
    {
        "id": "247514",
        "parent_id": "82113",
        "name": "Robinsonia",
        "rank": "genus"
    },
    {
        "id": "257024",
        "parent_id": "247514",
        "name": "Robinsonia deiopea",
        "rank": "species"
    },
    {
        "id": "462011",
        "parent_id": "82113",
        "name": "Trichromia",
        "rank": "genus"
    },
    {
        "id": "511552",
        "parent_id": "462011",
        "name": "Trichromia parnelli",
        "rank": "species"
    },
    {
        "id": "247521",
        "parent_id": "82113",
        "name": "Turuptiana",
        "rank": "genus"
    },
    {
        "id": "983549",
        "parent_id": "247521",
        "name": "Turuptiana obliqua",
        "rank": "complex"
    },
    {
        "id": "293736",
        "parent_id": "983549",
        "name": "Turuptiana obliqua",
        "rank": "species"
    },
    {
        "id": "123834",
        "parent_id": "82089",
        "name": "Spilosomina",
        "rank": "subtribe"
    },
    {
        "id": "1579409",
        "parent_id": "123834",
        "name": "Fulvocompe",
        "rank": "genus"
    },
    {
        "id": "63030",
        "parent_id": "123834",
        "name": "Hypercompe",
        "rank": "genus"
    },
    {
        "id": "1654580",
        "parent_id": "63030",
        "name": "Hypercompe",
        "rank": "subgenus"
    },
    {
        "id": "898664",
        "parent_id": "1654580",
        "name": "Hypercompe albicornis",
        "rank": "species"
    },
    {
        "id": "1605071",
        "parent_id": "123834",
        "name": "Oxyptera",
        "rank": "genus"
    },
    {
        "id": "1605077",
        "parent_id": "1605071",
        "name": "Oxyptera laeta",
        "rank": "species"
    },
    {
        "id": "1605080",
        "parent_id": "1605071",
        "name": "Oxyptera magdalenae",
        "rank": "species"
    },
    {
        "id": "82010",
        "parent_id": "123834",
        "name": "Virbia",
        "rank": "genus"
    },
    {
        "id": "82092",
        "parent_id": "47606",
        "name": "Lithosiini",
        "rank": "tribe"
    },
    {
        "id": "124000",
        "parent_id": "82092",
        "name": "Cisthenina",
        "rank": "subtribe"
    },
    {
        "id": "623655",
        "parent_id": "124000",
        "name": "Abrochocis",
        "rank": "genus"
    },
    {
        "id": "623654",
        "parent_id": "623655",
        "name": "Abrochocis esperanza",
        "rank": "species"
    },
    {
        "id": "247526",
        "parent_id": "124000",
        "name": "Balbura",
        "rank": "genus"
    },
    {
        "id": "257056",
        "parent_id": "247526",
        "name": "Balbura dorsisigna",
        "rank": "species"
    },
    {
        "id": "143997",
        "parent_id": "124000",
        "name": "Cisthene",
        "rank": "genus"
    },
    {
        "id": "1367113",
        "parent_id": "143997",
        "name": "Cisthene croesus",
        "rank": "species"
    },
    {
        "id": "247530",
        "parent_id": "124000",
        "name": "Dolichesia",
        "rank": "genus"
    },
    {
        "id": "257072",
        "parent_id": "247530",
        "name": "Dolichesia falsimonia",
        "rank": "species"
    },
    {
        "id": "247540",
        "parent_id": "124000",
        "name": "Lycomorphodes",
        "rank": "genus"
    },
    {
        "id": "247546",
        "parent_id": "124000",
        "name": "Rhabdatomis",
        "rank": "genus"
    },
    {
        "id": "257113",
        "parent_id": "247546",
        "name": "Rhabdatomis laudamia",
        "rank": "species"
    },
    {
        "id": "247547",
        "parent_id": "124000",
        "name": "Talara",
        "rank": "genus"
    },
    {
        "id": "1138559",
        "parent_id": "247547",
        "name": "Talara phaeella",
        "rank": "species"
    },
    {
        "id": "1644574",
        "parent_id": "82092",
        "name": "Clemensiina",
        "rank": "subtribe"
    },
    {
        "id": "81673",
        "parent_id": "1644574",
        "name": "Clemensia",
        "rank": "genus"
    },
    {
        "id": "507415",
        "parent_id": "81673",
        "name": "Clemensia leopardina",
        "rank": "species"
    },
    {
        "id": "247531",
        "parent_id": "82092",
        "name": "Epeiromulona",
        "rank": "genus"
    },
    {
        "id": "1022870",
        "parent_id": "82092",
        "name": "Eutelesia",
        "rank": "genus"
    },
    {
        "id": "1022875",
        "parent_id": "1022870",
        "name": "Eutelesia vulgaris",
        "rank": "species"
    },
    {
        "id": "123835",
        "parent_id": "82092",
        "name": "Lithosiina",
        "rank": "subtribe"
    },
    {
        "id": "125270",
        "parent_id": "123835",
        "name": "Agylla",
        "rank": "genus"
    },
    {
        "id": "247525",
        "parent_id": "123835",
        "name": "Areva",
        "rank": "genus"
    },
    {
        "id": "553998",
        "parent_id": "82092",
        "name": "Nodozana",
        "rank": "genus"
    },
    {
        "id": "1303061",
        "parent_id": "553998",
        "name": "Nodozana picturata",
        "rank": "species"
    },
    {
        "id": "546941",
        "parent_id": "82092",
        "name": "Prepiella",
        "rank": "genus"
    },
    {
        "id": "606340",
        "parent_id": "546941",
        "name": "Prepiella aurea",
        "rank": "species"
    },
    {
        "id": "82036",
        "parent_id": "121850",
        "name": "Boletobiinae",
        "rank": "subfamily"
    },
    {
        "id": "82207",
        "parent_id": "82036",
        "name": "Aventiini",
        "rank": "tribe"
    },
    {
        "id": "176176",
        "parent_id": "82207",
        "name": "Oruza",
        "rank": "genus"
    },
    {
        "id": "82209",
        "parent_id": "82036",
        "name": "Boletobiini",
        "rank": "tribe"
    },
    {
        "id": "153305",
        "parent_id": "82209",
        "name": "Metalectra",
        "rank": "genus"
    },
    {
        "id": "324828",
        "parent_id": "82036",
        "name": "Cecharismena",
        "rank": "genus"
    },
    {
        "id": "177643",
        "parent_id": "82036",
        "name": "Isogona",
        "rank": "genus"
    },
    {
        "id": "82112",
        "parent_id": "82036",
        "name": "Phytometrini",
        "rank": "tribe"
    },
    {
        "id": "177907",
        "parent_id": "82112",
        "name": "Hemeroplanis",
        "rank": "genus"
    },
    {
        "id": "221154",
        "parent_id": "177907",
        "name": "Hemeroplanis scopulepes",
        "rank": "species"
    },
    {
        "id": "321790",
        "parent_id": "82112",
        "name": "Mursa",
        "rank": "genus"
    },
    {
        "id": "549065",
        "parent_id": "321790",
        "name": "Mursa marica",
        "rank": "species"
    },
    {
        "id": "122490",
        "parent_id": "121850",
        "name": "Calpinae",
        "rank": "subfamily"
    },
    {
        "id": "85262",
        "parent_id": "122490",
        "name": "Calpini",
        "rank": "tribe"
    },
    {
        "id": "40332317",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "38543483",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "40989390",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "28225277",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "43969406",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "272504966",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "273405877",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "285527255",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "351128984",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "358761190",
        "parent_id": "85262",
        "name": "Gonodonta",
        "rank": "genus"
    },
    {
        "id": "39458662",
        "parent_id": "85262",
        "name": "Gonodonta sinaldus",
        "rank": "species"
    },
    {
        "id": "125273",
        "parent_id": "85262",
        "name": "Oraesia",
        "rank": "genus"
    },
    {
        "id": "950302",
        "parent_id": "125273",
        "name": "Oraesia nobilis",
        "rank": "species"
    },
    {
        "id": "874736",
        "parent_id": "122490",
        "name": "Ceromacra",
        "rank": "genus"
    },
    {
        "id": "1036216",
        "parent_id": "874736",
        "name": "Ceromacra tymber",
        "rank": "species"
    },
    {
        "id": "544708",
        "parent_id": "122490",
        "name": "Coenobela",
        "rank": "genus"
    },
    {
        "id": "1110812",
        "parent_id": "544708",
        "name": "Coenobela joha",
        "rank": "species"
    },
    {
        "id": "544707",
        "parent_id": "544708",
        "name": "Coenobela paucula",
        "rank": "species"
    },
    {
        "id": "500582",
        "parent_id": "122490",
        "name": "Dialithis",
        "rank": "genus"
    },
    {
        "id": "500581",
        "parent_id": "500582",
        "name": "Dialithis gemmifera",
        "rank": "species"
    },
    {
        "id": "622485",
        "parent_id": "122490",
        "name": "Gigia",
        "rank": "genus"
    },
    {
        "id": "841138",
        "parent_id": "622485",
        "name": "Gigia obliqua",
        "rank": "species"
    },
    {
        "id": "622484",
        "parent_id": "622485",
        "name": "Gigia stenogaster",
        "rank": "species"
    },
    {
        "id": "541718",
        "parent_id": "122490",
        "name": "Gorgone",
        "rank": "genus"
    },
    {
        "id": "541717",
        "parent_id": "541718",
        "name": "Gorgone augusta",
        "rank": "species"
    },
    {
        "id": "952650",
        "parent_id": "541718",
        "name": "Gorgone fellearis",
        "rank": "species"
    },
    {
        "id": "1067967",
        "parent_id": "541718",
        "name": "Gorgone macarea",
        "rank": "species"
    },
    {
        "id": "551864",
        "parent_id": "122490",
        "name": "Habershonia",
        "rank": "genus"
    },
    {
        "id": "551863",
        "parent_id": "551864",
        "name": "Habershonia areos",
        "rank": "species"
    },
    {
        "id": "519861",
        "parent_id": "122490",
        "name": "Macrodes",
        "rank": "genus"
    },
    {
        "id": "519860",
        "parent_id": "519861",
        "name": "Macrodes columbalis",
        "rank": "species"
    },
    {
        "id": "625894",
        "parent_id": "122490",
        "name": "Obroatis",
        "rank": "genus"
    },
    {
        "id": "708281",
        "parent_id": "625894",
        "name": "Obroatis distincta",
        "rank": "species"
    },
    {
        "id": "116698",
        "parent_id": "122490",
        "name": "Ophiderini",
        "rank": "tribe"
    },
    {
        "id": "38687639",
        "parent_id": "116698",
        "name": "Eudocima",
        "rank": "genus"
    },
    {
        "id": "37891551",
        "parent_id": "116698",
        "name": "Eudocima",
        "rank": "genus"
    },
    {
        "id": "38301574",
        "parent_id": "116698",
        "name": "Eudocima",
        "rank": "genus"
    },
    {
        "id": "548138",
        "parent_id": "122490",
        "name": "Oroscopa",
        "rank": "genus"
    },
    {
        "id": "1079710",
        "parent_id": "548138",
        "name": "Oroscopa belus",
        "rank": "species"
    },
    {
        "id": "536813",
        "parent_id": "122490",
        "name": "Orsa",
        "rank": "genus"
    },
    {
        "id": "544711",
        "parent_id": "122490",
        "name": "Oxidercia",
        "rank": "genus"
    },
    {
        "id": "1038831",
        "parent_id": "544711",
        "name": "Oxidercia thaumantis",
        "rank": "species"
    },
    {
        "id": "896804",
        "parent_id": "122490",
        "name": "Plynteria",
        "rank": "genus"
    },
    {
        "id": "122426",
        "parent_id": "121850",
        "name": "Erebinae",
        "rank": "subfamily"
    },
    {
        "id": "121541",
        "parent_id": "122426",
        "name": "Catocalini",
        "rank": "tribe"
    },
    {
        "id": "545632",
        "parent_id": "121541",
        "name": "Ramphia",
        "rank": "genus"
    },
    {
        "id": "545631",
        "parent_id": "545632",
        "name": "Ramphia albizona",
        "rank": "species"
    },
    {
        "id": "121535",
        "parent_id": "122426",
        "name": "Euclidiini",
        "rank": "tribe"
    },
    {
        "id": "174548",
        "parent_id": "121535",
        "name": "Celiptera",
        "rank": "genus"
    },
    {
        "id": "542316",
        "parent_id": "174548",
        "name": "Celiptera levina",
        "rank": "species"
    },
    {
        "id": "330382",
        "parent_id": "174548",
        "name": "Celiptera remigioides",
        "rank": "species"
    },
    {
        "id": "52145",
        "parent_id": "121535",
        "name": "Mocis",
        "rank": "genus"
    },
    {
        "id": "542177",
        "parent_id": "52145",
        "name": "Mocis diffluens",
        "rank": "species"
    },
    {
        "id": "199286",
        "parent_id": "52145",
        "name": "Mocis latipes",
        "rank": "species"
    },
    {
        "id": "347343",
        "parent_id": "121535",
        "name": "Perasia",
        "rank": "genus"
    },
    {
        "id": "603863",
        "parent_id": "347343",
        "name": "Perasia flexa",
        "rank": "species"
    },
    {
        "id": "546675",
        "parent_id": "347343",
        "name": "Perasia helvina",
        "rank": "species"
    },
    {
        "id": "121547",
        "parent_id": "122426",
        "name": "Melipotini",
        "rank": "tribe"
    },
    {
        "id": "177071",
        "parent_id": "121547",
        "name": "Melipotis",
        "rank": "genus"
    },
    {
        "id": "244524",
        "parent_id": "177071",
        "name": "Melipotis fasciolaris",
        "rank": "species"
    },
    {
        "id": "121568",
        "parent_id": "122426",
        "name": "Omopterini",
        "rank": "tribe"
    },
    {
        "id": "173208",
        "parent_id": "121568",
        "name": "Amolita",
        "rank": "genus"
    },
    {
        "id": "340644",
        "parent_id": "121568",
        "name": "Coenipeta",
        "rank": "genus"
    },
    {
        "id": "551251",
        "parent_id": "340644",
        "name": "Coenipeta damonia",
        "rank": "species"
    },
    {
        "id": "324641",
        "parent_id": "121568",
        "name": "Epidromia",
        "rank": "genus"
    },
    {
        "id": "474895",
        "parent_id": "324641",
        "name": "Epidromia lienaris",
        "rank": "species"
    },
    {
        "id": "330776",
        "parent_id": "121568",
        "name": "Euclystis",
        "rank": "genus"
    },
    {
        "id": "544764",
        "parent_id": "330776",
        "name": "Euclystis insana",
        "rank": "species"
    },
    {
        "id": "464571",
        "parent_id": "121568",
        "name": "Helia",
        "rank": "genus"
    },
    {
        "id": "306181748",
        "parent_id": "121568",
        "name": "Lesmone formularis",
        "rank": "species"
    },
    {
        "id": "46134729",
        "parent_id": "121568",
        "name": "Lesmone formularis",
        "rank": "species"
    },
    {
        "id": "49030",
        "parent_id": "121568",
        "name": "Metria",
        "rank": "genus"
    },
    {
        "id": "881816",
        "parent_id": "49030",
        "name": "Metria angulata",
        "rank": "species"
    },
    {
        "id": "325321",
        "parent_id": "121568",
        "name": "Selenisa",
        "rank": "genus"
    },
    {
        "id": "325320",
        "parent_id": "325321",
        "name": "Selenisa sueroides",
        "rank": "species"
    },
    {
        "id": "84603",
        "parent_id": "121568",
        "name": "Zale",
        "rank": "genus"
    },
    {
        "id": "121562",
        "parent_id": "122426",
        "name": "Thermesiini",
        "rank": "tribe"
    },
    {
        "id": "61504",
        "parent_id": "121562",
        "name": "Ascalapha",
        "rank": "genus"
    },
    {
        "id": "61503",
        "parent_id": "61504",
        "name": "Ascalapha odorata",
        "rank": "species"
    },
    {
        "id": "344073420",
        "parent_id": "121562",
        "name": "Feigeria buteo",
        "rank": "species"
    },
    {
        "id": "44509967",
        "parent_id": "121562",
        "name": "Feigeria buteo",
        "rank": "species"
    },
    {
        "id": "40985727",
        "parent_id": "121562",
        "name": "Feigeria buteo",
        "rank": "species"
    },
    {
        "id": "37542189",
        "parent_id": "121562",
        "name": "Feigeria buteo",
        "rank": "species"
    },
    {
        "id": "40234403",
        "parent_id": "121562",
        "name": "Feigeria herilia",
        "rank": "species"
    },

    {
        "id": "57404676",
        "parent_id": "121562",
        "name": "Feigeria buteo",
        "rank": "species"
    },
    {
        "id": "26561715",
        "parent_id": "121562",
        "name": "Feigeria magna",
        "rank": "species"
    },
    {
        "id": "19316974",
        "parent_id": "121562",
        "name": "Feigeria magna",
        "rank": "species"
    },
    {
        "id": "348626270",
        "parent_id": "121562",
        "name": "Feigeria mycerina",
        "rank": "species"
    },
    {
        "id": "291821295",
        "parent_id": "121562",
        "name": "Feigeria mycerina",
        "rank": "species"
    },
    {
        "id": "281942728",
        "parent_id": "121562",
        "name": "Feigeria mycerina",
        "rank": "species"
    },
    {
        "id": "24675632",
        "parent_id": "121562",
        "name": "Feigeria mycerina",
        "rank": "species"
    },
    {
        "id": "20024196",
        "parent_id": "121562",
        "name": "Feigeria xylia",
        "rank": "species"
    },
    {
        "id": "318963",
        "parent_id": "121562",
        "name": "Hemeroblemma",
        "rank": "genus"
    },
    {
        "id": "921278",
        "parent_id": "318963",
        "name": "Hemeroblemma numeria",
        "rank": "species"
    },
    {
        "id": "603835",
        "parent_id": "318963",
        "name": "Hemeroblemma scolopacea",
        "rank": "species"
    },
    {
        "id": "35628976",
        "parent_id": "121562",
        "name": "Latebraria amphipyroides",
        "rank": "species"
    },
    {
        "id": "346949664",
        "parent_id": "121562",
        "name": "Latebraria amphipyroides",
        "rank": "species"
    },
    {
        "id": "121565",
        "parent_id": "121562",
        "name": "Thysania",
        "rank": "genus"
    },
    {
        "id": "232597",
        "parent_id": "121565",
        "name": "Thysania zenobia",
        "rank": "species"
    },
    {
        "id": "122500",
        "parent_id": "121850",
        "name": "Eulepidotinae",
        "rank": "subfamily"
    },
    {
        "id": "424354",
        "parent_id": "122500",
        "name": "Antiblemma",
        "rank": "genus"
    },
    {
        "id": "551551",
        "parent_id": "424354",
        "name": "Antiblemma calais",
        "rank": "species"
    },
    {
        "id": "882495",
        "parent_id": "424354",
        "name": "Antiblemma rubida",
        "rank": "species"
    },
    {
        "id": "346772015",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "270538464",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "41473355",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "38905666",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "38027644",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "36657593",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "17091452",
        "parent_id": "122500",
        "name": "Azeta",
        "rank": "genus"
    },
    {
        "id": "17107196",
        "parent_id": "122500",
        "name": "Azeta repugnalis",
        "rank": "species"
    },
    {
        "id": "347427627",
        "parent_id": "289939920",
        "name": "Azeta rhodogaster",
        "rank": "species"
    },
    {
        "id": "475487",
        "parent_id": "289939920",
        "name": "Azeta rhodogaster",
        "rank": "species"
    },
    {
        "id": "332461",
        "parent_id": "122500",
        "name": "Eulepidotini",
        "rank": "tribe"
    },
    {
        "id": "319233",
        "parent_id": "332461",
        "name": "Dyomyx",
        "rank": "genus"
    },
    {
        "id": "311331",
        "parent_id": "332461",
        "name": "Eulepidotis",
        "rank": "genus"
    },
    {
        "id": "311330",
        "parent_id": "311331",
        "name": "Eulepidotis addens",
        "rank": "species"
    },
    {
        "id": "501142",
        "parent_id": "311331",
        "name": "Eulepidotis affinis",
        "rank": "species"
    },
    {
        "id": "546808",
        "parent_id": "311331",
        "name": "Eulepidotis delecta",
        "rank": "species"
    },
    {
        "id": "311336",
        "parent_id": "311331",
        "name": "Eulepidotis julianata",
        "rank": "species"
    },
    {
        "id": "311334",
        "parent_id": "311331",
        "name": "Eulepidotis modestula",
        "rank": "species"
    },
    {
        "id": "553959",
        "parent_id": "311331",
        "name": "Eulepidotis viridissima",
        "rank": "species"
    },
    {
        "id": "332470",
        "parent_id": "122500",
        "name": "Panopodini",
        "rank": "tribe"
    },
    {
        "id": "267294341",
        "parent_id": "332470",
        "name": "Anticarsia",
        "rank": "genus"
    },
    {
        "id": "42859630",
        "parent_id": "332470",
        "name": "Anticarsia",
        "rank": "genus"
    },
    {
        "id": "38293391",
        "parent_id": "332470",
        "name": "Anticarsia gemmatalis",
        "rank": "species"
    },
    {
        "id": "349416065",
        "parent_id": "332470",
        "name": "Anticarsia gemmatalis",
        "rank": "species"
    },
    {
        "id": "347511418",
        "parent_id": "332470",
        "name": "Anticarsia gemmatalis",
        "rank": "species"
    },
    {
        "id": "17103565",
        "parent_id": "332470",
        "name": "Anticarsia gemmatalis",
        "rank": "species"
    },
    {
        "id": "322864",
        "parent_id": "332470",
        "name": "Epitausa",
        "rank": "genus"
    },
    {
        "id": "516381",
        "parent_id": "122500",
        "name": "Syllectra",
        "rank": "genus"
    },
    {
        "id": "1040788",
        "parent_id": "516381",
        "name": "Syllectra congemmalis",
        "rank": "species"
    },
    {
        "id": "516380",
        "parent_id": "516381",
        "name": "Syllectra erycata",
        "rank": "species"
    },
    {
        "id": "870884",
        "parent_id": "122500",
        "name": "Tautobriga",
        "rank": "genus"
    },
    {
        "id": "870883",
        "parent_id": "870884",
        "name": "Tautobriga euspila",
        "rank": "species"
    },
    {
        "id": "122479",
        "parent_id": "121850",
        "name": "Herminiinae",
        "rank": "subfamily"
    },
    {
        "id": "735556",
        "parent_id": "122479",
        "name": "Aristaria",
        "rank": "genus"
    },
    {
        "id": "173334",
        "parent_id": "122479",
        "name": "Bleptina",
        "rank": "genus"
    },
    {
        "id": "325697",
        "parent_id": "122479",
        "name": "Carteris",
        "rank": "genus"
    },
    {
        "id": "1079089",
        "parent_id": "325697",
        "name": "Carteris lineata",
        "rank": "species"
    },
    {
        "id": "325696",
        "parent_id": "325697",
        "name": "Carteris oculatalis",
        "rank": "species"
    },
    {
        "id": "602920",
        "parent_id": "122479",
        "name": "Coremagnatha",
        "rank": "genus"
    },
    {
        "id": "602919",
        "parent_id": "602920",
        "name": "Coremagnatha orionalis",
        "rank": "species"
    },
    {
        "id": "146751",
        "parent_id": "122479",
        "name": "Lascoria",
        "rank": "genus"
    },
    {
        "id": "1554471",
        "parent_id": "146751",
        "name": "Lascoria leucorabdota",
        "rank": "species"
    },
    {
        "id": "487181",
        "parent_id": "146751",
        "name": "Lascoria orneodalis",
        "rank": "species"
    },
    {
        "id": "1284195",
        "parent_id": "146751",
        "name": "Lascoria phormisalis",
        "rank": "species"
    },
    {
        "id": "862141",
        "parent_id": "122479",
        "name": "Leucatomis",
        "rank": "genus"
    },
    {
        "id": "52903",
        "parent_id": "122479",
        "name": "Palthis",
        "rank": "genus"
    },
    {
        "id": "534608",
        "parent_id": "122479",
        "name": "Rejectaria",
        "rank": "genus"
    },
    {
        "id": "1362630",
        "parent_id": "534608",
        "name": "Rejectaria barbuti",
        "rank": "species"
    },
    {
        "id": "546747",
        "parent_id": "534608",
        "name": "Rejectaria cocytalis",
        "rank": "species"
    },
    {
        "id": "603905",
        "parent_id": "534608",
        "name": "Rejectaria lysandria",
        "rank": "species"
    },
    {
        "id": "603906",
        "parent_id": "534608",
        "name": "Rejectaria niciasalis",
        "rank": "species"
    },
    {
        "id": "602081",
        "parent_id": "534608",
        "name": "Rejectaria pharusalis",
        "rank": "species"
    },
    {
        "id": "1094151",
        "parent_id": "534608",
        "name": "Rejectaria villosa",
        "rank": "species"
    },
    {
        "id": "82230",
        "parent_id": "122479",
        "name": "Renia",
        "rank": "genus"
    },
    {
        "id": "525413",
        "parent_id": "122479",
        "name": "Salia",
        "rank": "genus"
    },
    {
        "id": "211029",
        "parent_id": "122479",
        "name": "Simplicia",
        "rank": "genus"
    },
    {
        "id": "154335",
        "parent_id": "122479",
        "name": "Tetanolita",
        "rank": "genus"
    },
    {
        "id": "122457",
        "parent_id": "121850",
        "name": "Hypeninae",
        "rank": "subfamily"
    },
    {
        "id": "293570137",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "268482954",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "51785217",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "50492231",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "46682188",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "44513297",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "41390843",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "41124194",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "40986990",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "38680483",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "38293296",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "38293093",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "37301339",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "20832703",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "28225340",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "20555625",
        "parent_id": "122457",
        "name": "Hypena",
        "rank": "genus"
    },
    {
        "id": "23086124",
        "parent_id": "122457",
        "name": "Hypena coatalis",
        "rank": "species"
    },
    {
        "id": "28208425",
        "parent_id": "122457",
        "name": "Hypena minualis",
        "rank": "species"
    },
    {
        "id": "20927199",
        "parent_id": "122457",
        "name": "Hypena minualis",
        "rank": "species"
    },
    {
        "id": "16526294",
        "parent_id": "122457",
        "name": "Hypena munda",
        "rank": "species"
    },
    {
        "id": "24673374",
        "parent_id": "122457",
        "name": "Hypena nualis",
        "rank": "species"
    },
    {
        "id": "21991615",
        "parent_id": "122457",
        "name": "Hypena perialis",
        "rank": "species"
    },
    {
        "id": "38294727",
        "parent_id": "122457",
        "name": "Hypena tithonalis",
        "rank": "species"
    },
    {
        "id": "41389487",
        "parent_id": "122457",
        "name": "Hypena zarabena",
        "rank": "species"
    },
    {
        "id": "82034",
        "parent_id": "121850",
        "name": "Hypenodinae",
        "rank": "subfamily"
    },
    {
        "id": "1514479",
        "parent_id": "82034",
        "name": "Hypenodini",
        "rank": "tribe"
    },
    {
        "id": "211275",
        "parent_id": "1514479",
        "name": "Schrankia",
        "rank": "genus"
    },
    {
        "id": "48847",
        "parent_id": "121850",
        "name": "Lymantriinae",
        "rank": "subfamily"
    },
    {
        "id": "82039",
        "parent_id": "48847",
        "name": "Lymantriini",
        "rank": "tribe"
    },
    {
        "id": "429221",
        "parent_id": "82039",
        "name": "Sarsina",
        "rank": "genus"
    },
    {
        "id": "82031",
        "parent_id": "121850",
        "name": "Scolecocampinae",
        "rank": "subfamily"
    },
    {
        "id": "484637",
        "parent_id": "82031",
        "name": "Herminodes",
        "rank": "genus"
    },
    {
        "id": "547952",
        "parent_id": "484637",
        "name": "Herminodes atrosignata",
        "rank": "species"
    },
    {
        "id": "574707",
        "parent_id": "484637",
        "name": "Herminodes partina",
        "rank": "species"
    },
    {
        "id": "324670",
        "parent_id": "82031",
        "name": "Sigela",
        "rank": "genus"
    },
    {
        "id": "122441",
        "parent_id": "121850",
        "name": "Scoliopteryginae",
        "rank": "subfamily"
    },
    {
        "id": "116697",
        "parent_id": "122441",
        "name": "Anomini",
        "rank": "tribe"
    },
    {
        "id": "119557",
        "parent_id": "116697",
        "name": "Anomis",
        "rank": "genus"
    },
    {
        "id": "118579",
        "parent_id": "116697",
        "name": "Rusicada",
        "rank": "genus"
    },
    {
        "id": "122126",
        "parent_id": "47607",
        "name": "Euteliidae",
        "rank": "family"
    },
    {
        "id": "122122",
        "parent_id": "122126",
        "name": "Euteliinae",
        "rank": "subfamily"
    },
    {
        "id": "71197",
        "parent_id": "122122",
        "name": "Eutelia",
        "rank": "genus"
    },
    {
        "id": "84001",
        "parent_id": "122122",
        "name": "Paectes",
        "rank": "genus"
    },
    {
        "id": "48670",
        "parent_id": "47607",
        "name": "Noctuidae",
        "rank": "family"
    },
    {
        "id": "122435",
        "parent_id": "48670",
        "name": "Acontiinae",
        "rank": "subfamily"
    },
    {
        "id": "499842",
        "parent_id": "122435",
        "name": "Acontiini",
        "rank": "tribe"
    },
    {
        "id": "710811",
        "parent_id": "499842",
        "name": "Eusceptis",
        "rank": "genus"
    },
    {
        "id": "984461",
        "parent_id": "710811",
        "name": "Eusceptis lelae",
        "rank": "species"
    },
    {
        "id": "143593",
        "parent_id": "499842",
        "name": "Spragueia",
        "rank": "genus"
    },
    {
        "id": "231434",
        "parent_id": "143593",
        "name": "Spragueia dama",
        "rank": "species"
    },
    {
        "id": "568325",
        "parent_id": "122435",
        "name": "Drobeta",
        "rank": "genus"
    },
    {
        "id": "622539",
        "parent_id": "568325",
        "name": "Drobeta melagonia",
        "rank": "species"
    },
    {
        "id": "122464",
        "parent_id": "48670",
        "name": "Agaristinae",
        "rank": "subfamily"
    },
    {
        "id": "487278",
        "parent_id": "122464",
        "name": "Darceta",
        "rank": "genus"
    },
    {
        "id": "841797",
        "parent_id": "487278",
        "name": "Darceta severa",
        "rank": "species"
    },
    {
        "id": "912487",
        "parent_id": "122464",
        "name": "Rhosus",
        "rank": "genus"
    },
    {
        "id": "1026822",
        "parent_id": "48670",
        "name": "Aprica",
        "rank": "genus"
    },
    {
        "id": "1026823",
        "parent_id": "1026822",
        "name": "Aprica patula",
        "rank": "species"
    },
    {
        "id": "122430",
        "parent_id": "48670",
        "name": "Bagisarinae",
        "rank": "subfamily"
    },
    {
        "id": "173186",
        "parent_id": "122430",
        "name": "Amyna",
        "rank": "genus"
    },
    {
        "id": "36409615",
        "parent_id": "122430",
        "name": "Bagisara",
        "rank": "genus"
    },
    {
        "id": "1245545",
        "parent_id": "48670",
        "name": "Cobubathinae",
        "rank": "subfamily"
    },
    {
        "id": "178721",
        "parent_id": "1245545",
        "name": "Tripudia",
        "rank": "genus"
    },
    {
        "id": "122463",
        "parent_id": "48670",
        "name": "Condicinae",
        "rank": "subfamily"
    },
    {
        "id": "122734",
        "parent_id": "122463",
        "name": "Condicini",
        "rank": "tribe"
    },
    {
        "id": "346932215",
        "parent_id": "122734",
        "name": "Perigea",
        "rank": "genus"
    },
    {
        "id": "339961212",
        "parent_id": "122734",
        "name": "Condica",
        "rank": "genus"
    },
    {
        "id": "268482552",
        "parent_id": "122734",
        "name": "Condica",
        "rank": "genus"
    },
    {
        "id": "56925190",
        "parent_id": "122734",
        "name": "Condica",
        "rank": "genus"
    },
    {
        "id": "43967707",
        "parent_id": "122734",
        "name": "Condica mobilis",
        "rank": "species"
    },
    {
        "id": "38027249",
        "parent_id": "122734",
        "name": "Condica",
        "rank": "genus"
    },
    {
        "id": "19419782",
        "parent_id": "122734",
        "name": "Condica",
        "rank": "genus"
    },
    {
        "id": "40754357",
        "parent_id": "122734",
        "name": "Condica cupentia",
        "rank": "species"
    },
    {
        "id": "57605801",
        "parent_id": "122734",
        "name": "Condica cupentia",
        "rank": "species"
    },
    {
        "id": "42782470",
        "parent_id": "122734",
        "name": "Condica imitata",
        "rank": "species"
    },
    {
        "id": "37146047",
        "parent_id": "122734",
        "name": "Condica mimica",
        "rank": "species"
    },
    {
        "id": "36407445",
        "parent_id": "122734",
        "name": "Condica mimica",
        "rank": "species"
    },
    {
        "id": "38155907",
        "parent_id": "122734",
        "name": "Condica mobilis",
        "rank": "species"
    },
    {
        "id": "178368",
        "parent_id": "122734",
        "name": "Perigea",
        "rank": "genus"
    },
    {
        "id": "290324026",
        "parent_id": "122734",
        "name": "Perigea lineata",
        "rank": "species"
    },
    {
        "id": "335674554",
        "parent_id": "122734",
        "name": "Perigea xanthioides",
        "rank": "species"
    },
    {
        "id": "498871",
        "parent_id": "122463",
        "name": "Hemicephalis",
        "rank": "genus"
    },
    {
        "id": "541943",
        "parent_id": "498871",
        "name": "Hemicephalis paulina",
        "rank": "species"
    },
    {
        "id": "122738",
        "parent_id": "122463",
        "name": "Leuconyctini",
        "rank": "tribe"
    },
    {
        "id": "333553",
        "parent_id": "122738",
        "name": "Micrathetis",
        "rank": "genus"
    },
    {
        "id": "549035",
        "parent_id": "333553",
        "name": "Micrathetis dasarada",
        "rank": "species"
    },
    {
        "id": "1245548",
        "parent_id": "48670",
        "name": "Cropiinae",
        "rank": "subfamily"
    },
    {
        "id": "330404",
        "parent_id": "1245548",
        "name": "Cropia",
        "rank": "genus"
    },
    {
        "id": "900675",
        "parent_id": "330404",
        "name": "Cropia cedica",
        "rank": "species"
    },
    {
        "id": "487404",
        "parent_id": "330404",
        "name": "Cropia connecta",
        "rank": "species"
    },
    {
        "id": "1162885",
        "parent_id": "330404",
        "name": "Cropia grandimacula",
        "rank": "species"
    },
    {
        "id": "475415",
        "parent_id": "48670",
        "name": "Dyopsinae",
        "rank": "subfamily"
    },
    {
        "id": "475418",
        "parent_id": "475415",
        "name": "Ceroctena",
        "rank": "genus"
    },
    {
        "id": "489585",
        "parent_id": "475418",
        "name": "Ceroctena amynta",
        "rank": "species"
    },
    {
        "id": "625409",
        "parent_id": "475415",
        "name": "Dyops",
        "rank": "genus"
    },
    {
        "id": "338599",
        "parent_id": "475415",
        "name": "Sosxetra",
        "rank": "genus"
    },
    {
        "id": "500368",
        "parent_id": "338599",
        "name": "Sosxetra grata",
        "rank": "species"
    },
    {
        "id": "122440",
        "parent_id": "48670",
        "name": "Eustrotiinae",
        "rank": "subfamily"
    },
    {
        "id": "143182",
        "parent_id": "122440",
        "name": "Marimatha",
        "rank": "genus"
    },
    {
        "id": "176293",
        "parent_id": "122440",
        "name": "Ozarba",
        "rank": "genus"
    },
    {
        "id": "122535",
        "parent_id": "48670",
        "name": "Heliothinae",
        "rank": "subfamily"
    },
    {
        "id": "83810",
        "parent_id": "122535",
        "name": "Helicoverpa",
        "rank": "genus"
    },
    {
        "id": "122489",
        "parent_id": "48670",
        "name": "Metoponiinae",
        "rank": "subfamily"
    },
    {
        "id": "143857",
        "parent_id": "122489",
        "name": "Cydosia",
        "rank": "genus"
    },
    {
        "id": "514014",
        "parent_id": "143857",
        "name": "Cydosia curvinella",
        "rank": "species"
    },
    {
        "id": "122224",
        "parent_id": "48670",
        "name": "Noctuinae",
        "rank": "subfamily"
    },
    {
        "id": "121663",
        "parent_id": "122224",
        "name": "Dypterygiini",
        "rank": "tribe"
    },
    {
        "id": "341543",
        "parent_id": "121663",
        "name": "Neophaenis",
        "rank": "genus"
    },
    {
        "id": "883790",
        "parent_id": "341543",
        "name": "Neophaenis respondens",
        "rank": "species"
    },
    {
        "id": "122730",
        "parent_id": "122224",
        "name": "Elaphriini",
        "rank": "tribe"
    },
    {
        "id": "173251",
        "parent_id": "122730",
        "name": "Bryolymnia",
        "rank": "genus"
    },
    {
        "id": "625217",
        "parent_id": "173251",
        "name": "Bryolymnia bicon",
        "rank": "species"
    },
    {
        "id": "735522",
        "parent_id": "173251",
        "name": "Bryolymnia roma",
        "rank": "species"
    },
    {
        "id": "52907",
        "parent_id": "122730",
        "name": "Chytonix",
        "rank": "genus"
    },
    {
        "id": "623657",
        "parent_id": "52907",
        "name": "Chytonix elegans",
        "rank": "species"
    },
    {
        "id": "146714",
        "parent_id": "122730",
        "name": "Elaphria",
        "rank": "genus"
    },
    {
        "id": "417183",
        "parent_id": "146714",
        "name": "Elaphria agrotina",
        "rank": "species"
    },
    {
        "id": "507665",
        "parent_id": "146714",
        "name": "Elaphria deltoides",
        "rank": "species"
    },
    {
        "id": "465211",
        "parent_id": "122730",
        "name": "Gonodes",
        "rank": "genus"
    },
    {
        "id": "501169",
        "parent_id": "122730",
        "name": "Hampsonodes",
        "rank": "genus"
    },
    {
        "id": "550162",
        "parent_id": "501169",
        "name": "Hampsonodes mastoides",
        "rank": "species"
    },
    {
        "id": "636551",
        "parent_id": "501169",
        "name": "Hampsonodes orbica",
        "rank": "species"
    },
    {
        "id": "1524091",
        "parent_id": "122224",
        "name": "Eriopini",
        "rank": "tribe"
    },
    {
        "id": "538950",
        "parent_id": "1524091",
        "name": "Argyrosticta",
        "rank": "genus"
    },
    {
        "id": "48669",
        "parent_id": "1524091",
        "name": "Callopistria",
        "rank": "genus"
    },
    {
        "id": "122735",
        "parent_id": "122224",
        "name": "Eriopygini",
        "rank": "tribe"
    },
    {
        "id": "143848",
        "parent_id": "122735",
        "name": "Orthodes",
        "rank": "genus"
    },
    {
        "id": "122736",
        "parent_id": "122224",
        "name": "Glottulini",
        "rank": "tribe"
    },
    {
        "id": "119055",
        "parent_id": "122736",
        "name": "Xanthopastis",
        "rank": "genus"
    },
    {
        "id": "1071140",
        "parent_id": "119055",
        "name": "Xanthopastis timais",
        "rank": "complex"
    },
    {
        "id": "876825",
        "parent_id": "1071140",
        "name": "Xanthopastis antillium",
        "rank": "species"
    },
    {
        "id": "122740",
        "parent_id": "122224",
        "name": "Hadenini",
        "rank": "tribe"
    },
    {
        "id": "338956",
        "parent_id": "122740",
        "name": "Heterochroma",
        "rank": "genus"
    },
    {
        "id": "542893",
        "parent_id": "122740",
        "name": "Stauropides",
        "rank": "genus"
    },
    {
        "id": "122731",
        "parent_id": "122224",
        "name": "Leucaniini",
        "rank": "tribe"
    },
    {
        "id": "124313",
        "parent_id": "122731",
        "name": "Leucania",
        "rank": "genus"
    },
    {
        "id": "117747",
        "parent_id": "122224",
        "name": "Noctuini",
        "rank": "tribe"
    },
    {
        "id": "210553",
        "parent_id": "117747",
        "name": "Agrotina",
        "rank": "subtribe"
    },
    {
        "id": "173138",
        "parent_id": "210553",
        "name": "Anicla",
        "rank": "genus"
    },
    {
        "id": "119124",
        "parent_id": "122224",
        "name": "Prodeniini",
        "rank": "tribe"
    },
    {
        "id": "343712365",
        "parent_id": "119124",
        "name": "Spodoptera",
        "rank": "genus"
    },
    {
        "id": "330412",
        "parent_id": "119124",
        "name": "Spodoptera cosmioides",
        "rank": "species"
    },
    {
        "id": "231423",
        "parent_id": "119124",
        "name": "Spodoptera dolichos",
        "rank": "species"
    },
    {
        "id": "122455",
        "parent_id": "48670",
        "name": "Plusiinae",
        "rank": "subfamily"
    },
    {
        "id": "122007",
        "parent_id": "122455",
        "name": "Argyrogrammatini",
        "rank": "tribe"
    },
    {
        "id": "52035",
        "parent_id": "122007",
        "name": "Chrysodeixis",
        "rank": "genus"
    },
    {
        "id": "52873",
        "parent_id": "47607",
        "name": "Nolidae",
        "rank": "family"
    },
    {
        "id": "122437",
        "parent_id": "52873",
        "name": "Afridinae",
        "rank": "subfamily"
    },
    {
        "id": "172820",
        "parent_id": "122437",
        "name": "Afrida",
        "rank": "genus"
    },
    {
        "id": "122499",
        "parent_id": "52873",
        "name": "Diphtherinae",
        "rank": "subfamily"
    },
    {
        "id": "173794",
        "parent_id": "122499",
        "name": "Diphthera",
        "rank": "genus"
    },
    {
        "id": "173793",
        "parent_id": "173794",
        "name": "Diphthera festiva",
        "rank": "species"
    },
    {
        "id": "537789",
        "parent_id": "122499",
        "name": "Lepidodes",
        "rank": "genus"
    },
    {
        "id": "537790",
        "parent_id": "537789",
        "name": "Lepidodes gallopavo",
        "rank": "species"
    },
    {
        "id": "122472",
        "parent_id": "52873",
        "name": "Nolinae",
        "rank": "subfamily"
    },
    {
        "id": "199533",
        "parent_id": "122472",
        "name": "Nolini",
        "rank": "tribe"
    },
    {
        "id": "1398074",
        "parent_id": "199533",
        "name": "Nolina",
        "rank": "subtribe"
    },
    {
        "id": "52872",
        "parent_id": "1398074",
        "name": "Nola",
        "rank": "genus"
    },
    {
        "id": "47718",
        "parent_id": "47607",
        "name": "Notodontidae",
        "rank": "family"
    },
    {
        "id": "1185181",
        "parent_id": "47718",
        "name": "Cerurinae",
        "rank": "subfamily"
    },
    {
        "id": "1462987",
        "parent_id": "1185181",
        "name": "Americerura",
        "rank": "genus"
    },
    {
        "id": "1463051",
        "parent_id": "1462987",
        "name": "Americerura rarata",
        "rank": "species"
    },
    {
        "id": "122443",
        "parent_id": "47718",
        "name": "Dioptinae",
        "rank": "subfamily"
    },
    {
        "id": "886935",
        "parent_id": "122443",
        "name": "Dioptini",
        "rank": "tribe"
    },
    {
        "id": "885795",
        "parent_id": "122443",
        "name": "Josiini",
        "rank": "tribe"
    },
    {
        "id": "279744998",
        "parent_id": "885795",
        "name": "Getta baetifica",
        "rank": "species"
    },
    {
        "id": "536515",
        "parent_id": "885795",
        "name": "Josia",
        "rank": "genus"
    },
    {
        "id": "122434",
        "parent_id": "47718",
        "name": "Dudusinae",
        "rank": "subfamily"
    },
    {
        "id": "174142",
        "parent_id": "122434",
        "name": "Crinodes",
        "rank": "genus"
    },
    {
        "id": "1621130",
        "parent_id": "47718",
        "name": "Hapigiinae",
        "rank": "subfamily"
    },
    {
        "id": "567996",
        "parent_id": "1621130",
        "name": "Antaea",
        "rank": "genus"
    },
    {
        "id": "537771",
        "parent_id": "1621130",
        "name": "Hapigia",
        "rank": "genus"
    },
    {
        "id": "511542",
        "parent_id": "1621130",
        "name": "Hapigiodes",
        "rank": "genus"
    },
    {
        "id": "344328",
        "parent_id": "47718",
        "name": "Hemiceratinae",
        "rank": "subfamily"
    },
    {
        "id": "622638",
        "parent_id": "344328",
        "name": "Apela",
        "rank": "genus"
    },
    {
        "id": "328097",
        "parent_id": "344328",
        "name": "Hemiceras",
        "rank": "genus"
    },
    {
        "id": "793409",
        "parent_id": "328097",
        "name": "Hemiceras constellata",
        "rank": "species"
    },
    {
        "id": "842282",
        "parent_id": "328097",
        "name": "Hemiceras pallidula",
        "rank": "species"
    },
    {
        "id": "958890",
        "parent_id": "328097",
        "name": "Hemiceras transducta",
        "rank": "species"
    },
    {
        "id": "429269",
        "parent_id": "344328",
        "name": "Rosema",
        "rank": "genus"
    },
    {
        "id": "1591736",
        "parent_id": "429269",
        "name": "Rosema deolis",
        "rank": "complex"
    },
    {
        "id": "461666",
        "parent_id": "1591736",
        "name": "Rosema deolis",
        "rank": "species"
    },
    {
        "id": "1591737",
        "parent_id": "429269",
        "name": "Rosema epigena",
        "rank": "complex"
    },
    {
        "id": "429268",
        "parent_id": "1591737",
        "name": "Rosema epigena",
        "rank": "species"
    },
    {
        "id": "122433",
        "parent_id": "47718",
        "name": "Heterocampinae",
        "rank": "subfamily"
    },
    {
        "id": "1372930",
        "parent_id": "122433",
        "name": "Disphragini",
        "rank": "tribe"
    },
    {
        "id": "173776",
        "parent_id": "1372930",
        "name": "Disphragis",
        "rank": "genus"
    },
    {
        "id": "1333399",
        "parent_id": "173776",
        "name": "Disphragis onerosa",
        "rank": "species"
    },
    {
        "id": "542974",
        "parent_id": "122433",
        "name": "Drugera",
        "rank": "genus"
    },
    {
        "id": "1391425",
        "parent_id": "122433",
        "name": "Heterocampini",
        "rank": "tribe"
    },
    {
        "id": "935354",
        "parent_id": "1391425",
        "name": "Cecrita",
        "rank": "genus"
    },
    {
        "id": "1589095",
        "parent_id": "935354",
        "name": "Cecrita vivida",
        "rank": "species"
    },
    {
        "id": "82211",
        "parent_id": "1391425",
        "name": "Heterocampa",
        "rank": "genus"
    },
    {
        "id": "543091",
        "parent_id": "122433",
        "name": "Malocampa",
        "rank": "genus"
    },
    {
        "id": "543090",
        "parent_id": "543091",
        "name": "Malocampa albolineata",
        "rank": "species"
    },
    {
        "id": "1333278",
        "parent_id": "543091",
        "name": "Malocampa matralis",
        "rank": "species"
    },
    {
        "id": "1123366",
        "parent_id": "543091",
        "name": "Malocampa piratica",
        "rank": "species"
    },
    {
        "id": "1188611",
        "parent_id": "543091",
        "name": "Malocampa subguttata",
        "rank": "species"
    },
    {
        "id": "548034",
        "parent_id": "122433",
        "name": "Sericochroa",
        "rank": "genus"
    },
    {
        "id": "1621128",
        "parent_id": "47718",
        "name": "Lusurinae",
        "rank": "subfamily"
    },
    {
        "id": "622569",
        "parent_id": "1621128",
        "name": "Lusura",
        "rank": "genus"
    },
    {
        "id": "1392972",
        "parent_id": "622569",
        "name": "Lusura chera",
        "rank": "species"
    },
    {
        "id": "344329",
        "parent_id": "47718",
        "name": "Nystaleinae",
        "rank": "subfamily"
    },
    {
        "id": "554051",
        "parent_id": "344329",
        "name": "Calledema",
        "rank": "genus"
    },
    {
        "id": "1584110",
        "parent_id": "554051",
        "name": "Calledema",
        "rank": "subgenus"
    },
    {
        "id": "958118",
        "parent_id": "1584110",
        "name": "Calledema marmorea",
        "rank": "species"
    },
    {
        "id": "1051316",
        "parent_id": "344329",
        "name": "Nycterotis",
        "rank": "genus"
    },
    {
        "id": "1467653",
        "parent_id": "1051316",
        "name": "Nycterotis inexpectata",
        "rank": "species"
    },
    {
        "id": "176622",
        "parent_id": "344329",
        "name": "Nystalea",
        "rank": "genus"
    },
    {
        "id": "972961",
        "parent_id": "176622",
        "name": "Nystalea aequipars",
        "rank": "complex"
    },
    {
        "id": "550163",
        "parent_id": "972961",
        "name": "Nystalea aequipars",
        "rank": "species"
    },
    {
        "id": "1621407",
        "parent_id": "47718",
        "name": "Stauropinae",
        "rank": "subfamily"
    },
    {
        "id": "871690",
        "parent_id": "1621407",
        "name": "Truncaptera",
        "rank": "genus"
    },
    {
        "id": "958749",
        "parent_id": "871690",
        "name": "Truncaptera truncata",
        "rank": "species"
    },
    {
        "id": "47224",
        "parent_id": "47157",
        "name": "Papilionoidea",
        "rank": "superfamily"
    },
    {
        "id": "325456",
        "parent_id": "47224",
        "name": "Hedylidae",
        "rank": "family"
    },
    {
        "id": "325457",
        "parent_id": "325456",
        "name": "Macrosoma",
        "rank": "genus"
    },
    {
        "id": "325454",
        "parent_id": "325457",
        "name": "Macrosoma rubedinaria",
        "rank": "species"
    },
    {
        "id": "47653",
        "parent_id": "47224",
        "name": "Hesperiidae",
        "rank": "family"
    },
    {
        "id": "320509",
        "parent_id": "47653",
        "name": "Eudaminae",
        "rank": "subfamily"
    },
    {
        "id": "1070950",
        "parent_id": "320509",
        "name": "Eudamini",
        "rank": "tribe"
    },
    {
        "id": "1456838",
        "parent_id": "1070950",
        "name": "Eudamina",
        "rank": "subtribe"
    },
    {
        "id": "1248761",
        "parent_id": "1456838",
        "name": "Cecropterus",
        "rank": "genus"
    },
    {
        "id": "1638432",
        "parent_id": "1248761",
        "name": "Cecropterus",
        "rank": "subgenus"
    },
    {
        "id": "1624279",
        "parent_id": "1638432",
        "name": "Cecropterus zarex",
        "rank": "complex"
    },
    {
        "id": "363836480",
        "parent_id": "1456838",
        "name": "Chioides",
        "rank": "genus"
    },
    {
        "id": "57156183",
        "parent_id": "1456838",
        "name": "Chioides catillus jethira",
        "rank": "subspecies"
    },
    {
        "id": "269383548",
        "parent_id": "1456838",
        "name": "Chioides catillus jethira",
        "rank": "subspecies"
    },
    {
        "id": "337144603",
        "parent_id": "1456838",
        "name": "Spicauda",
        "rank": "genus"
    },
    {
        "id": "282457989",
        "parent_id": "1456838",
        "name": "Spicauda",
        "rank": "genus"
    },
    {
        "id": "346932923",
        "parent_id": "1456838",
        "name": "Spicauda tanna",
        "rank": "species"
    },
    {
        "id": "1154108",
        "parent_id": "1456838",
        "name": "Telegonus",
        "rank": "genus"
    },
    {
        "id": "1243482",
        "parent_id": "1154108",
        "name": "Telegonus anausis",
        "rank": "species"
    },
    {
        "id": "1248720",
        "parent_id": "1456838",
        "name": "Urbanus",
        "rank": "genus"
    },
    {
        "id": "1456835",
        "parent_id": "1248720",
        "name": "Urbanus",
        "rank": "subgenus"
    },
    {
        "id": "67435",
        "parent_id": "1456835",
        "name": "Urbanus proteus",
        "rank": "species"
    },
    {
        "id": "122493",
        "parent_id": "47653",
        "name": "Hesperiinae",
        "rank": "subfamily"
    },
    {
        "id": "320552",
        "parent_id": "122493",
        "name": "Hesperiini",
        "rank": "tribe"
    },
    {
        "id": "1363198",
        "parent_id": "320552",
        "name": "Anthoptina",
        "rank": "subtribe"
    },
    {
        "id": "148699",
        "parent_id": "1363198",
        "name": "Anthoptus",
        "rank": "genus"
    },
    {
        "id": "148688",
        "parent_id": "148699",
        "name": "Anthoptus epictetus",
        "rank": "species"
    },
    {
        "id": "1363195",
        "parent_id": "320552",
        "name": "Apaustina",
        "rank": "subtribe"
    },
    {
        "id": "528138",
        "parent_id": "1363195",
        "name": "Apaustus",
        "rank": "genus"
    },
    {
        "id": "745904",
        "parent_id": "528138",
        "name": "Apaustus gracilis",
        "rank": "species"
    },
    {
        "id": "1363196",
        "parent_id": "320552",
        "name": "Calpodina",
        "rank": "subtribe"
    },
    {
        "id": "148715",
        "parent_id": "1363196",
        "name": "Aides",
        "rank": "genus"
    },
    {
        "id": "785553",
        "parent_id": "1363196",
        "name": "Aroma",
        "rank": "genus"
    },
    {
        "id": "53865",
        "parent_id": "1363196",
        "name": "Calpodes",
        "rank": "genus"
    },
    {
        "id": "1363159",
        "parent_id": "320552",
        "name": "Hesperiina",
        "rank": "subtribe"
    },
    {
        "id": "62973",
        "parent_id": "1363159",
        "name": "Anatrytone",
        "rank": "genus"
    },
    {
        "id": "58520",
        "parent_id": "1363159",
        "name": "Pompeius",
        "rank": "genus"
    },
    {
        "id": "148737",
        "parent_id": "58520",
        "name": "Pompeius pompeius",
        "rank": "species"
    },
    {
        "id": "1354723",
        "parent_id": "320552",
        "name": "Moncina",
        "rank": "subtribe"
    },
    {
        "id": "272855421",
        "parent_id": "1354723",
        "name": "Callimormus",
        "rank": "genus"
    },
    {
        "id": "347079305",
        "parent_id": "1354723",
        "name": "Callimormus radiola",
        "rank": "species"
    },
    {
        "id": "40990576",
        "parent_id": "1354723",
        "name": "Callimormus radiola",
        "rank": "species"
    },
    {
        "id": "148776",
        "parent_id": "1354723",
        "name": "Cymaenes",
        "rank": "genus"
    },
    {
        "id": "1595786",
        "parent_id": "148776",
        "name": "Cymaenes macintyrei",
        "rank": "species"
    },
    {
        "id": "59196",
        "parent_id": "1354723",
        "name": "Lerodea",
        "rank": "genus"
    },
    {
        "id": "247647",
        "parent_id": "1354723",
        "name": "Naevolus",
        "rank": "genus"
    },
    {
        "id": "1542818",
        "parent_id": "247647",
        "name": "Naevolus naevus",
        "rank": "species"
    },
    {
        "id": "148761",
        "parent_id": "1354723",
        "name": "Remella",
        "rank": "genus"
    },
    {
        "id": "1363166",
        "parent_id": "122493",
        "name": "Pericharini",
        "rank": "tribe"
    },
    {
        "id": "132126",
        "parent_id": "1363166",
        "name": "Perichares",
        "rank": "genus"
    },
    {
        "id": "51312",
        "parent_id": "47653",
        "name": "Pyrginae",
        "rank": "subfamily"
    },
    {
        "id": "320517",
        "parent_id": "51312",
        "name": "Achlyodini",
        "rank": "tribe"
    },
    {
        "id": "1456844",
        "parent_id": "320517",
        "name": "Achlyodina",
        "rank": "subtribe"
    },
    {
        "id": "130475",
        "parent_id": "1456844",
        "name": "Achlyodes",
        "rank": "genus"
    },
    {
        "id": "257621",
        "parent_id": "130475",
        "name": "Achlyodes busirus",
        "rank": "species"
    },
    {
        "id": "1456845",
        "parent_id": "320517",
        "name": "Pythonidina",
        "rank": "subtribe"
    },
    {
        "id": "148605",
        "parent_id": "1456845",
        "name": "Quadrus",
        "rank": "genus"
    },
    {
        "id": "320551",
        "parent_id": "51312",
        "name": "Erynnini",
        "rank": "tribe"
    },
    {
        "id": "247686",
        "parent_id": "320551",
        "name": "Anastrus",
        "rank": "genus"
    },
    {
        "id": "148635",
        "parent_id": "320551",
        "name": "Mylon",
        "rank": "genus"
    },
    {
        "id": "320554",
        "parent_id": "51312",
        "name": "Pyrgini",
        "rank": "tribe"
    },
    {
        "id": "1038402",
        "parent_id": "320554",
        "name": "Burnsius",
        "rank": "genus"
    },
    {
        "id": "1038410",
        "parent_id": "1038402",
        "name": "Burnsius orcus",
        "rank": "species"
    },
    {
        "id": "59191",
        "parent_id": "320554",
        "name": "Heliopetes",
        "rank": "genus"
    },
    {
        "id": "1038441",
        "parent_id": "59191",
        "name": "Heliopetes",
        "rank": "subgenus"
    },
    {
        "id": "824343",
        "parent_id": "1038441",
        "name": "Heliopetes chimbo",
        "rank": "species"
    },
    {
        "id": "779314",
        "parent_id": "1038441",
        "name": "Heliopetes marginata",
        "rank": "species"
    },
    {
        "id": "346933210",
        "parent_id": "320554",
        "name": "Xenophanes tryxus",
        "rank": "species"
    },
    {
        "id": "21557887",
        "parent_id": "320554",
        "name": "Xenophanes tryxus",
        "rank": "species"
    },
    {
        "id": "47923",
        "parent_id": "47224",
        "name": "Lycaenidae",
        "rank": "family"
    },
    {
        "id": "58558",
        "parent_id": "47923",
        "name": "Polyommatinae",
        "rank": "subfamily"
    },
    {
        "id": "125833",
        "parent_id": "58558",
        "name": "Polyommatini",
        "rank": "tribe"
    },
    {
        "id": "522676",
        "parent_id": "125833",
        "name": "Leptotina",
        "rank": "subtribe"
    },
    {
        "id": "51538",
        "parent_id": "522676",
        "name": "Leptotes",
        "rank": "genus"
    },
    {
        "id": "51534",
        "parent_id": "51538",
        "name": "Leptotes cassius",
        "rank": "species"
    },
    {
        "id": "971796",
        "parent_id": "51538",
        "name": "Leptotes delalande",
        "rank": "species"
    },
    {
        "id": "125830",
        "parent_id": "47923",
        "name": "Theclinae",
        "rank": "subfamily"
    },
    {
        "id": "125836",
        "parent_id": "125830",
        "name": "Eumaeini",
        "rank": "tribe"
    },
    {
        "id": "1456508",
        "parent_id": "125836",
        "name": "Atlidina",
        "rank": "subtribe"
    },
    {
        "id": "272796605",
        "parent_id": "1456508",
        "name": "Atlides polybe",
        "rank": "species"
    },
    {
        "id": "522888",
        "parent_id": "125836",
        "name": "Calycopidina",
        "rank": "subtribe"
    },
    {
        "id": "347083204",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "342606628",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "339961425",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "285530736",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "276770572",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "271580385",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    }, 
    {
        "id": "270544673",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "57977751",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "17013630",
        "parent_id": "522888",
        "name": "Calycopis",
        "rank": "genus"
    },
    {
        "id": "279763153",
        "parent_id": "522888",
        "name": "Calycopis demonassa",
        "rank": "species"
    },
    {
        "id": "36506007",
        "parent_id": "522888",
        "name": "Calycopis origo",
        "rank": "species"
    },
    {
        "id": "1456509",
        "parent_id": "125836",
        "name": "Jantheclina",
        "rank": "subtribe"
    },
    {
        "id": "247779",
        "parent_id": "1456509",
        "name": "Contrafacia",
        "rank": "genus"
    },
    {
        "id": "257991",
        "parent_id": "247779",
        "name": "Contrafacia ahola",
        "rank": "species"
    },
    {
        "id": "14295992",
        "parent_id": "1456509",
        "name": "Laothus gibberosa",
        "rank": "species"
    },
    {
        "id": "30697786",
        "parent_id": "1456509",
        "name": "Laothus gibberosa",
        "rank": "species"
    },
    {
        "id": "53001724",
        "parent_id": "1456509",
        "name": "Laothus gibberosa",
        "rank": "species"
    },
    {
        "id": "1456504",
        "parent_id": "125836",
        "name": "Strephonotina",
        "rank": "subtribe"
    },
    {
        "id": "19446515",
        "parent_id": "1456504",
        "name": "Terenthina bradyae",
        "rank": "species"
    },
    {
        "id": "346949438",
        "parent_id": "1456504",
        "name": "Tmolus echion",
        "rank": "species"
    },
    {
        "id": "335901747",
        "parent_id": "1456504",
        "name": "Tmolus echion",
        "rank": "species"
    },
    {
        "id": "278833582",
        "parent_id": "1456504",
        "name": "Tmolus echion",
        "rank": "species"
    },
    {
        "id": "1456505",
        "parent_id": "125836",
        "name": "Strymonina",
        "rank": "subtribe"
    },
    {
        "id": "365269991",
        "parent_id": "1456505",
        "name": "Arawacus lincoides",
        "rank": "species"
    },
    {
        "id": "310025640",
        "parent_id": "1456505",
        "name": "Arawacus lincoides",
        "rank": "species"
    },
    {
        "id": "50940",
        "parent_id": "1456505",
        "name": "Strymon",
        "rank": "genus"
    },
    {
        "id": "1032545",
        "parent_id": "50940",
        "name": "Strymon daraba",
        "rank": "species"
    },
    {
        "id": "258232",
        "parent_id": "50940",
        "name": "Strymon mulucha",
        "rank": "species"
    },
    {
        "id": "47922",
        "parent_id": "47224",
        "name": "Nymphalidae",
        "rank": "family"
    },
    {
        "id": "134159",
        "parent_id": "47922",
        "name": "Biblidinae",
        "rank": "subfamily"
    },
    {
        "id": "134160",
        "parent_id": "134159",
        "name": "Ageroniini",
        "rank": "tribe"
    },
    {
        "id": "247786",
        "parent_id": "134160",
        "name": "Ectima",
        "rank": "genus"
    },
    {
        "id": "258034",
        "parent_id": "247786",
        "name": "Ectima erycinoides",
        "rank": "species"
    },
    {
        "id": "83228",
        "parent_id": "134160",
        "name": "Hamadryas",
        "rank": "genus"
    },
    {
        "id": "85449",
        "parent_id": "83228",
        "name": "Hamadryas amphinome",
        "rank": "species"
    },
    {
        "id": "83227",
        "parent_id": "83228",
        "name": "Hamadryas feronia",
        "rank": "species"
    },
    {
        "id": "293991",
        "parent_id": "83228",
        "name": "Hamadryas laodamia",
        "rank": "species"
    },
    {
        "id": "207894",
        "parent_id": "134159",
        "name": "Callicorini",
        "rank": "tribe"
    },
    {
        "id": "69885",
        "parent_id": "207894",
        "name": "Diaethria",
        "rank": "genus"
    },
    {
        "id": "245957",
        "parent_id": "69885",
        "name": "Diaethria clymena",
        "rank": "species"
    },
    {
        "id": "741168",
        "parent_id": "245957",
        "name": "Diaethria clymena bourcieri",
        "rank": "subspecies"
    },
    {
        "id": "522908",
        "parent_id": "134159",
        "name": "Catonephelini",
        "rank": "tribe"
    },
    {
        "id": "57416931",
        "parent_id": "522908",
        "name": "Catonephele mexicana",
        "rank": "species"
    },
    {
        "id": "25132946",
        "parent_id": "522908",
        "name": "Catonephele nyctimus",
        "rank": "species"
    },
    {
        "id": "55051146",
        "parent_id": "522908",
        "name": "Catonephele nyctimus",
        "rank": "species"
    },
    {
        "id": "207893",
        "parent_id": "134159",
        "name": "Eubagini",
        "rank": "tribe"
    },
    {
        "id": "148678",
        "parent_id": "207893",
        "name": "Dynamine",
        "rank": "genus"
    },
    {
        "id": "148830",
        "parent_id": "148678",
        "name": "Dynamine postverta",
        "rank": "species"
    },
    {
        "id": "128814",
        "parent_id": "47922",
        "name": "Charaxinae",
        "rank": "subfamily"
    },
    {
        "id": "202102",
        "parent_id": "128814",
        "name": "Anaeini",
        "rank": "tribe"
    },
    {
        "id": "133726",
        "parent_id": "202102",
        "name": "Consul",
        "rank": "genus"
    },
    {
        "id": "133725",
        "parent_id": "133726",
        "name": "Consul fabius",
        "rank": "species"
    },
    {
        "id": "202071",
        "parent_id": "128814",
        "name": "Preponini",
        "rank": "tribe"
    },
    {
        "id": "148886",
        "parent_id": "202071",
        "name": "Prepona",
        "rank": "genus"
    },
    {
        "id": "148887",
        "parent_id": "148886",
        "name": "Prepona laertes",
        "rank": "species"
    },
    {
        "id": "1063933",
        "parent_id": "148887",
        "name": "Prepona laertes demodice",
        "rank": "subspecies"
    },
    {
        "id": "202095",
        "parent_id": "47922",
        "name": "Cyrestinae",
        "rank": "subfamily"
    },
    {
        "id": "208490",
        "parent_id": "202095",
        "name": "Cyrestini",
        "rank": "tribe"
    },
    {
        "id": "50284",
        "parent_id": "208490",
        "name": "Marpesia",
        "rank": "genus"
    },
    {
        "id": "488659",
        "parent_id": "50284",
        "name": "Marpesia berania",
        "rank": "species"
    },
    {
        "id": "61244",
        "parent_id": "47922",
        "name": "Danainae",
        "rank": "subfamily"
    },
    {
        "id": "134169",
        "parent_id": "61244",
        "name": "Danaini",
        "rank": "tribe"
    },
    {
        "id": "522900",
        "parent_id": "134169",
        "name": "Danaina",
        "rank": "subtribe"
    },
    {
        "id": "48663",
        "parent_id": "522900",
        "name": "Danaus",
        "rank": "genus"
    },
    {
        "id": "48662",
        "parent_id": "48663",
        "name": "Danaus plexippus",
        "rank": "species"
    },
    {
        "id": "134170",
        "parent_id": "61244",
        "name": "Ithomiini",
        "rank": "tribe"
    },
    {
        "id": "207878",
        "parent_id": "134170",
        "name": "Ithomia",
        "rank": "genus"
    },
    {
        "id": "81743",
        "parent_id": "134170",
        "name": "Mechanitis",
        "rank": "genus"
    },
    {
        "id": "81742",
        "parent_id": "81743",
        "name": "Mechanitis menapis",
        "rank": "species"
    },
    {
        "id": "771685",
        "parent_id": "81742",
        "name": "Mechanitis menapis mantineus",
        "rank": "subspecies"
    },
    {
        "id": "247811",
        "parent_id": "134170",
        "name": "Melinaea",
        "rank": "genus"
    },
    {
        "id": "708232",
        "parent_id": "247811",
        "name": "Melinaea idae",
        "rank": "species"
    },
    {
        "id": "1199794",
        "parent_id": "708232",
        "name": "Melinaea idae vespertina",
        "rank": "subspecies"
    },
    {
        "id": "148768",
        "parent_id": "134170",
        "name": "Oleria",
        "rank": "genus"
    },
    {
        "id": "700871",
        "parent_id": "148768",
        "name": "Oleria amalda",
        "rank": "species"
    },
    {
        "id": "700870",
        "parent_id": "700871",
        "name": "Oleria amalda modesta",
        "rank": "subspecies"
    },
    {
        "id": "557610",
        "parent_id": "134170",
        "name": "Scada",
        "rank": "genus"
    },
    {
        "id": "1031104",
        "parent_id": "557610",
        "name": "Scada zemira",
        "rank": "species"
    },
    {
        "id": "60854",
        "parent_id": "47922",
        "name": "Heliconiinae",
        "rank": "subfamily"
    },
    {
        "id": "134176",
        "parent_id": "60854",
        "name": "Acraeini",
        "rank": "tribe"
    },
    {
        "id": "134174",
        "parent_id": "134176",
        "name": "Actinote",
        "rank": "genus"
    },
    {
        "id": "209715",
        "parent_id": "134174",
        "name": "Actinote anteas",
        "rank": "species"
    },
    {
        "id": "134168",
        "parent_id": "60854",
        "name": "Argynnini",
        "rank": "tribe"
    },
    {
        "id": "278578834",
        "parent_id": "134168",
        "name": "Euptoieta",
        "rank": "genus"
    },
    {
        "id": "359051069",
        "parent_id": "134168",
        "name": "Euptoieta hegesia",
        "rank": "species"
    },
    {
        "id": "288034339",
        "parent_id": "134168",
        "name": "Euptoieta hegesia",
        "rank": "species"
    },
    {
        "id": "343713376",
        "parent_id": "134168",
        "name": "Euptoieta hegesia",
        "rank": "species"
    },
    {
        "id": "134173",
        "parent_id": "60854",
        "name": "Heliconiini",
        "rank": "tribe"
    },
    {
        "id": "130349",
        "parent_id": "134173",
        "name": "Dione",
        "rank": "genus"
    },
    {
        "id": "130451",
        "parent_id": "130349",
        "name": "Dione juno",
        "rank": "species"
    },
    {
        "id": "50074",
        "parent_id": "134173",
        "name": "Dryas",
        "rank": "genus"
    },
    {
        "id": "50073",
        "parent_id": "50074",
        "name": "Dryas iulia",
        "rank": "species"
    },
    {
        "id": "83835",
        "parent_id": "134173",
        "name": "Eueides",
        "rank": "genus"
    },
    {
        "id": "83834",
        "parent_id": "83835",
        "name": "Eueides isabella",
        "rank": "species"
    },
    {
        "id": "49767",
        "parent_id": "134173",
        "name": "Heliconius",
        "rank": "genus"
    },
    {
        "id": "780549",
        "parent_id": "49767",
        "name": "Heliconius atthis",
        "rank": "species"
    },
    {
        "id": "81744",
        "parent_id": "49767",
        "name": "Heliconius erato",
        "rank": "species"
    },
    {
        "id": "545847",
        "parent_id": "81744",
        "name": "Heliconius erato cyrbia",
        "rank": "subspecies"
    },
    {
        "id": "148676",
        "parent_id": "49767",
        "name": "Heliconius ismenius",
        "rank": "species"
    },
    {
        "id": "940935",
        "parent_id": "148676",
        "name": "Heliconius ismenius metaphorus",
        "rank": "subspecies"
    },
    {
        "id": "84115",
        "parent_id": "49767",
        "name": "Heliconius sara",
        "rank": "species"
    },
    {
        "id": "703608",
        "parent_id": "84115",
        "name": "Heliconius sara sprucei",
        "rank": "subspecies"
    },
    {
        "id": "134171",
        "parent_id": "47922",
        "name": "Limenitidinae",
        "rank": "subfamily"
    },
    {
        "id": "134175",
        "parent_id": "134171",
        "name": "Limenitidini",
        "rank": "tribe"
    },
    {
        "id": "350999088",
        "parent_id": "134175",
        "name": "Adelpha",
        "rank": "genus"
    },
    {
        "id": "34837784",
        "parent_id": "134175",
        "name": "Adelpha cytherea daguana",
        "rank": "subspecies"
    },
    {
        "id": "277560520",
        "parent_id": "134175",
        "name": "Adelpha cytherea",
        "rank": "species"
    },
    {
        "id": "292190592",
        "parent_id": "134175",
        "name": "Adelpha zina",
        "rank": "species"
    },
    {
        "id": "202067",
        "parent_id": "47922",
        "name": "Nymphalinae",
        "rank": "subfamily"
    },
    {
        "id": "202101",
        "parent_id": "202067",
        "name": "Coeini",
        "rank": "tribe"
    },
    {
        "id": "408185882",
        "parent_id": "202101",
        "name": "Historis",
        "rank": "genus"
    },
    {
        "id": "292418921",
        "parent_id": "202101",
        "name": "Historis odius",
        "rank": "species"
    },
    {
        "id": "202224",
        "parent_id": "202067",
        "name": "Junoniini",
        "rank": "tribe"
    },
    {
        "id": "342816032",
        "parent_id": "202224",
        "name": "Junonia",
        "rank": "genus"
    },
    {
        "id": "1040836",
        "parent_id": "202224",
        "name": "Junonia evarete",
        "rank": "species"
    },
    {
        "id": "1040809",
        "parent_id": "202224",
        "name": "Junonia genoveva",
        "rank": "species"
    },
    {
        "id": "130316",
        "parent_id": "202067",
        "name": "Melitaeini",
        "rank": "tribe"
    },
    {
        "id": "132340",
        "parent_id": "130316",
        "name": "Anthanassa",
        "rank": "genus"
    },
    {
        "id": "179272",
        "parent_id": "132340",
        "name": "Anthanassa drusilla",
        "rank": "species"
    },
    {
        "id": "490534",
        "parent_id": "132340",
        "name": "Anthanassa hermas",
        "rank": "species"
    },
    {
        "id": "280454491",
        "parent_id": "130316",
        "name": "Eresia clio",
        "rank": "species"
    },
    {
        "id": "40231363",
        "parent_id": "130316",
        "name": "Eresia eunice",
        "rank": "species"
    },
    {
        "id": "267996275",
        "parent_id": "130316",
        "name": "Eresia eunice",
        "rank": "species"
    },
    {
        "id": "266820866",
        "parent_id": "130316",
        "name": "Eresia eunice",
        "rank": "species"
    },
    {
        "id": "19639801",
        "parent_id": "130316",
        "name": "Eresia eunice drypetis",
        "rank": "subspecies"
    },
    {
        "id": "284675279",
        "parent_id": "130316",
        "name": "Eresia eunice drypetis",
        "rank": "subspecies"
    },
    {
        "id": "202066",
        "parent_id": "202067",
        "name": "Nymphalini",
        "rank": "tribe"
    },
    {
        "id": "397312019",
        "parent_id": "202066",
        "name": "Colobura",
        "rank": "genus"
    },
    {
        "id": "280651688",
        "parent_id": "202066",
        "name": "Colobura dirce",
        "rank": "species"
    },
    {
        "id": "55305058",
        "parent_id": "202066",
        "name": "Colobura dirce",
        "rank": "species"
    },
    {
        "id": "148586",
        "parent_id": "202066",
        "name": "Smyrna",
        "rank": "genus"
    },
    {
        "id": "148556",
        "parent_id": "148586",
        "name": "Smyrna blomfildia",
        "rank": "species"
    },
    {
        "id": "202068",
        "parent_id": "202067",
        "name": "Victorinini",
        "rank": "tribe"
    },
    {
        "id": "40984924",
        "parent_id": "202068",
        "name": "Anartia amathea",
        "rank": "species"
    },
    {
        "id": "24970308",
        "parent_id": "202068",
        "name": "Anartia jatrophae",
        "rank": "species"
    },
    {
        "id": "272854074",
        "parent_id": "202068",
        "name": "Siproeta stelenes",
        "rank": "species"
    },
    {
        "id": "58597",
        "parent_id": "47922",
        "name": "Satyrinae",
        "rank": "subfamily"
    },
    {
        "id": "202075",
        "parent_id": "58597",
        "name": "Brassolini",
        "rank": "tribe"
    },
    {
        "id": "30434372",
        "parent_id": "202075",
        "name": "Brassolis granadensis",
        "rank": "species"
    },
    {
        "id": "56048824",
        "parent_id": "202075",
        "name": "Caligo",
        "rank": "genus"
    },
    {
        "id": "267290577",
        "parent_id": "202075",
        "name": "Caligo",
        "rank": "genus"
    },
    {
        "id": "22349144",
        "parent_id": "202075",
        "name": "Caligo",
        "rank": "genus"
    },
    {
        "id": "31744559",
        "parent_id": "202075",
        "name": "Caligo",
        "rank": "genus"
    },
    {
        "id": "296672081",
        "parent_id": "202075",
        "name": "Caligo illioneus",
        "rank": "species"
    },
    {
        "id": "336515116",
        "parent_id": "202075",
        "name": "Caligo illioneus",
        "rank": "species"
    },
    {
        "id": "56680845",
        "parent_id": "202075",
        "name": "Caligo bellerophon",
        "rank": "species"
    },
    {
        "id": "338700049",
        "parent_id": "202075",
        "name": "Dynastor",
        "rank": "genus"
    },
    {
        "id": "28517707",
        "parent_id": "202075",
        "name": "Eryphanis automedon",
        "rank": "species"
    },
    {
        "id": "24592486",
        "parent_id": "202075",
        "name": "Opsiphanes",
        "rank": "genus"
    },
    {
        "id": "32419629",
        "parent_id": "202075",
        "name": "Opsiphanes",
        "rank": "genus"
    },
    {
        "id": "280826058",
        "parent_id": "202075",
        "name": "Opsiphanes",
        "rank": "genus"
    },
    {
        "id": "413710302",
        "parent_id": "202075",
        "name": "Opsiphanes cassiae tamarindi",
        "rank": "subspecies"
    },
    {
        "id": "205406",
        "parent_id": "58597",
        "name": "Haeterini",
        "rank": "tribe"
    },
    {
        "id": "61260",
        "parent_id": "205406",
        "name": "Pierella",
        "rank": "genus"
    },
    {
        "id": "142959",
        "parent_id": "61260",
        "name": "Pierella luna",
        "rank": "species"
    },
    {
        "id": "890030",
        "parent_id": "142959",
        "name": "Pierella luna lesbia",
        "rank": "subspecies"
    },
    {
        "id": "58598",
        "parent_id": "58597",
        "name": "Satyrini",
        "rank": "tribe"
    },
    {
        "id": "58605",
        "parent_id": "58598",
        "name": "Euptychiina",
        "rank": "subtribe"
    },
    {
        "id": "60753",
        "parent_id": "58605",
        "name": "Hermeuptychia",
        "rank": "genus"
    },
    {
        "id": "148729",
        "parent_id": "58605",
        "name": "Magneuptychia",
        "rank": "genus"
    },
    {
        "id": "148720",
        "parent_id": "148729",
        "name": "Magneuptychia libye",
        "rank": "species"
    },
    {
        "id": "343712627",
        "parent_id": "58605",
        "name": "Pareuptychia",
        "rank": "genus"
    },
    {
        "id": "258425",
        "parent_id": "58605",
        "name": "Pareuptychia metaleuca",
        "rank": "species"
    },
    {
        "id": "132123",
        "parent_id": "58605",
        "name": "Pareuptychia ocirrhoe",
        "rank": "species"
    },
    {
        "id": "338611",
        "parent_id": "58605",
        "name": "Paryphthimoides",
        "rank": "genus"
    },
    {
        "id": "1497596",
        "parent_id": "338611",
        "name": "Paryphthimoides pseudoconfusa",
        "rank": "species"
    },
    {
        "id": "365267427",
        "parent_id": "58605",
        "name": "Taygetis",
        "rank": "genus"
    },
    {
        "id": "314426949",
        "parent_id": "58605",
        "name": "Taygetis asterie",
        "rank": "species"
    },
    {
        "id": "292870400",
        "parent_id": "58605",
        "name": "Taygetis",
        "rank": "genus"
    },
    {
        "id": "281593478",
        "parent_id": "58605",
        "name": "Taygetis",
        "rank": "genus"
    },
    {
        "id": "35468829",
        "parent_id": "58605",
        "name": "Taygetis",
        "rank": "genus"
    },
    {
        "id": "32236114",
        "parent_id": "58605",
        "name": "Taygetis",
        "rank": "genus"
    },
    {
        "id": "336745940",
        "parent_id": "58605",
        "name": "Taygetis asterie",
        "rank": "species"
    },
    {
        "id": "13118479",
        "parent_id": "58605",
        "name": "Taygetis asterie",
        "rank": "species"
    },
    {
        "id": "22385384",
        "parent_id": "58605",
        "name": "Taygetis salvini",
        "rank": "species"
    },
    {
        "id": "247848",
        "parent_id": "58605",
        "name": "Yphthimoides",
        "rank": "genus"
    },
    {
        "id": "258263",
        "parent_id": "247848",
        "name": "Yphthimoides renata",
        "rank": "species"
    },
    {
        "id": "47223",
        "parent_id": "47224",
        "name": "Papilionidae",
        "rank": "family"
    },
    {
        "id": "49973",
        "parent_id": "47223",
        "name": "Papilioninae",
        "rank": "subfamily"
    },
    {
        "id": "207785",
        "parent_id": "49973",
        "name": "Papilionini",
        "rank": "tribe"
    },
    {
        "id": "40230591",
        "parent_id": "207785",
        "name": "Heraclides",
        "rank": "genus"
    },
    {
        "id": "293184020",
        "parent_id": "207785",
        "name": "Heraclides",
        "rank": "genus"
    },
    {
        "id": "289943775",
        "parent_id": "207785",
        "name": "Heraclides",
        "rank": "genus"
    },
    {
        "id": "33852596",
        "parent_id": "207785",
        "name": "Heraclides anchisiades idaeus",
        "rank": "subspecies"
    },
    {
        "id": "357480607",
        "parent_id": "207785",
        "name": "Heraclides thoas",
        "rank": "species"
    },
    {
        "id": "284415940",
        "parent_id": "207785",
        "name": "Heraclides thoas",
        "rank": "species"
    },
    {
        "id": "47225",
        "parent_id": "207785",
        "name": "Papilio",
        "rank": "genus"
    },
    {
        "id": "49974",
        "parent_id": "49973",
        "name": "Troidini",
        "rank": "tribe"
    },
    {
        "id": "522890",
        "parent_id": "49974",
        "name": "Troidina",
        "rank": "subtribe"
    },
    {
        "id": "90845",
        "parent_id": "522890",
        "name": "Parides",
        "rank": "genus"
    },
    {
        "id": "48508",
        "parent_id": "47224",
        "name": "Pieridae",
        "rank": "family"
    },
    {
        "id": "119556",
        "parent_id": "48508",
        "name": "Coliadinae",
        "rank": "subfamily"
    },
    {
        "id": "1609468",
        "parent_id": "119556",
        "name": "Coliadini",
        "rank": "tribe"
    },
    {
        "id": "1609477",
        "parent_id": "1609468",
        "name": "Callidryina",
        "rank": "subtribe"
    },
    {
        "id": "48551",
        "parent_id": "1609477",
        "name": "Phoebis",
        "rank": "genus"
    },
    {
        "id": "1609475",
        "parent_id": "1609468",
        "name": "Coliadina",
        "rank": "subtribe"
    },
    {
        "id": "48579",
        "parent_id": "1609475",
        "name": "Anteos",
        "rank": "genus"
    },
    {
        "id": "148856",
        "parent_id": "48579",
        "name": "Anteos clorinde",
        "rank": "species"
    },
    {
        "id": "1609467",
        "parent_id": "119556",
        "name": "Euremini",
        "rank": "tribe"
    },
    {
        "id": "1609472",
        "parent_id": "1609467",
        "name": "Euremina",
        "rank": "subtribe"
    },
    {
        "id": "51615",
        "parent_id": "1609472",
        "name": "Eurema",
        "rank": "genus"
    },
    {
        "id": "209720",
        "parent_id": "48508",
        "name": "Pierinae",
        "rank": "subfamily"
    },
    {
        "id": "321384",
        "parent_id": "209720",
        "name": "Pierini",
        "rank": "tribe"
    },
    {
        "id": "475032",
        "parent_id": "321384",
        "name": "Pierina",
        "rank": "subtribe"
    },
    {
        "id": "349416533",
        "parent_id": "475032",
        "name": "Ascia",
        "rank": "genus"
    },
    {
        "id": "287978188",
        "parent_id": "475032",
        "name": "Ascia monuste",
        "rank": "species"
    },
    {
        "id": "285215892",
        "parent_id": "475032",
        "name": "Ascia",
        "rank": "genus"
    },
    {
        "id": "46791982",
        "parent_id": "475032",
        "name": "Ascia",
        "rank": "genus"
    },
    {
        "id": "283232762",
        "parent_id": "475032",
        "name": "Ascia monuste",
        "rank": "species"
    },
    {
        "id": "39458494",
        "parent_id": "475032",
        "name": "Ascia monuste",
        "rank": "species"
    },
    {
        "id": "34545293",
        "parent_id": "475032",
        "name": "Ascia monuste",
        "rank": "species"
    },
    {
        "id": "59166",
        "parent_id": "47224",
        "name": "Riodinidae",
        "rank": "family"
    },
    {
        "id": "522808",
        "parent_id": "59166",
        "name": "Riodininae",
        "rank": "subfamily"
    },
    {
        "id": "784971",
        "parent_id": "522808",
        "name": "Emesidini",
        "rank": "tribe"
    },
    {
        "id": "148754",
        "parent_id": "784971",
        "name": "Emesis",
        "rank": "genus"
    },
    {
        "id": "1226089",
        "parent_id": "148754",
        "name": "Emesis",
        "rank": "subgenus"
    },
    {
        "id": "258037",
        "parent_id": "1226089",
        "name": "Emesis fatimella",
        "rank": "species"
    },
    {
        "id": "522814",
        "parent_id": "522808",
        "name": "Helicopini",
        "rank": "tribe"
    },
    {
        "id": "148822",
        "parent_id": "522814",
        "name": "Anteros",
        "rank": "genus"
    },
    {
        "id": "247835",
        "parent_id": "522814",
        "name": "Sarota",
        "rank": "genus"
    },
    {
        "id": "258218",
        "parent_id": "247835",
        "name": "Sarota chrysus",
        "rank": "species"
    },
    {
        "id": "489166",
        "parent_id": "247835",
        "name": "Sarota neglecta",
        "rank": "species"
    },
    {
        "id": "522819",
        "parent_id": "522808",
        "name": "Mesosemiini",
        "rank": "tribe"
    },
    {
        "id": "522836",
        "parent_id": "522819",
        "name": "Mesosemiina",
        "rank": "subtribe"
    },
    {
        "id": "148841",
        "parent_id": "522836",
        "name": "Leucochimona",
        "rank": "genus"
    },
    {
        "id": "148689",
        "parent_id": "522836",
        "name": "Perophthalma",
        "rank": "genus"
    },
    {
        "id": "702099",
        "parent_id": "148689",
        "name": "Perophthalma tullius",
        "rank": "species"
    },
    {
        "id": "522818",
        "parent_id": "522819",
        "name": "Napaeina",
        "rank": "subtribe"
    },
    {
        "id": "156734",
        "parent_id": "522818",
        "name": "Napaea",
        "rank": "genus"
    },
    {
        "id": "312081",
        "parent_id": "156734",
        "name": "Napaea eucharila",
        "rank": "species"
    },
    {
        "id": "522806",
        "parent_id": "522808",
        "name": "Nymphidiini",
        "rank": "tribe"
    },
    {
        "id": "522816",
        "parent_id": "522806",
        "name": "Theopina",
        "rank": "subtribe"
    },
    {
        "id": "247842",
        "parent_id": "522816",
        "name": "Theope",
        "rank": "genus"
    },
    {
        "id": "522809",
        "parent_id": "522808",
        "name": "Riodinini",
        "rank": "tribe"
    },
    {
        "id": "247770",
        "parent_id": "522809",
        "name": "Baeotis",
        "rank": "genus"
    },
    {
        "id": "35233796",
        "parent_id": "522809",
        "name": "Calephelis",
        "rank": "genus"
    },
    {
        "id": "35182191",
        "parent_id": "522809",
        "name": "Calephelis",
        "rank": "genus"
    },
    {
        "id": "28530129",
        "parent_id": "522809",
        "name": "Calephelis",
        "rank": "genus"
    },
    {
        "id": "247877",
        "parent_id": "522809",
        "name": "Detritivora",
        "rank": "genus"
    },
    {
        "id": "47405",
        "parent_id": "47157",
        "name": "Pterophoroidea",
        "rank": "superfamily"
    },
    {
        "id": "47404",
        "parent_id": "47405",
        "name": "Pterophoridae",
        "rank": "family"
    },
    {
        "id": "127452",
        "parent_id": "47404",
        "name": "Pterophorinae",
        "rank": "subfamily"
    },
    {
        "id": "211087",
        "parent_id": "127452",
        "name": "Oxyptilini",
        "rank": "tribe"
    },
    {
        "id": "134124",
        "parent_id": "211087",
        "name": "Sphenarches",
        "rank": "genus"
    },
    {
        "id": "211060",
        "parent_id": "127452",
        "name": "Pterophorini",
        "rank": "tribe"
    },
    {
        "id": "518288",
        "parent_id": "211060",
        "name": "Singularia",
        "rank": "genus"
    },
    {
        "id": "49682",
        "parent_id": "47157",
        "name": "Pyraloidea",
        "rank": "superfamily"
    },
    {
        "id": "52002",
        "parent_id": "49682",
        "name": "Crambidae",
        "rank": "family"
    },
    {
        "id": "122480",
        "parent_id": "52002",
        "name": "Acentropinae",
        "rank": "subfamily"
    },
    {
        "id": "41932503",
        "parent_id": "122480",
        "name": "Aulacodes",
        "rank": "genus"
    },
    {
        "id": "286954502",
        "parent_id": "122480",
        "name": "Aulacodes",
        "rank": "genus"
    },
    {
        "id": "347066222",
        "parent_id": "122480",
        "name": "Aulacodes",
        "rank": "genus"
    },
    {
        "id": "199821",
        "parent_id": "122480",
        "name": "Elophila",
        "rank": "genus"
    },
    {
        "id": "178410",
        "parent_id": "122480",
        "name": "Petrophila",
        "rank": "genus"
    },
    {
        "id": "338669",
        "parent_id": "122480",
        "name": "Usingeriessa",
        "rank": "genus"
    },
    {
        "id": "122538",
        "parent_id": "52002",
        "name": "Crambinae",
        "rank": "subfamily"
    },
    {
        "id": "349053",
        "parent_id": "122538",
        "name": "Argyriini",
        "rank": "tribe"
    },
    {
        "id": "347441863",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "283720949",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "280454124",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "268854032",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "19645771",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "32861629",
        "parent_id": "349053",
        "name": "Argyria centrifugens",
        "rank": "species"
    },
    {
        "id": "272864550",
        "parent_id": "349053",
        "name": "Argyria quevedella",
        "rank": "species"
    },
    {
        "id": "122946",
        "parent_id": "122538",
        "name": "Crambini",
        "rank": "tribe"
    },
    {
        "id": "41474770",
        "parent_id": "349053",
        "name": "Argyria",
        "rank": "genus"
    },
    {
        "id": "344304142",
        "parent_id": "122946",
        "name": "Microcrambus",
        "rank": "genus"
    },
    {
        "id": "122952",
        "parent_id": "52002",
        "name": "Glaphyriinae",
        "rank": "subfamily"
    },
    {
        "id": "173878",
        "parent_id": "122952",
        "name": "Dicymolomia",
        "rank": "genus"
    },
    {
        "id": "928027",
        "parent_id": "122952",
        "name": "Glaphyriini",
        "rank": "tribe"
    },
    {
        "id": "90425",
        "parent_id": "122952",
        "name": "Hellula",
        "rank": "genus"
    },
    {
        "id": "122950",
        "parent_id": "52002",
        "name": "Midilinae",
        "rank": "subfamily"
    },
    {
        "id": "500859",
        "parent_id": "122950",
        "name": "Midila",
        "rank": "genus"
    },
    {
        "id": "122947",
        "parent_id": "52002",
        "name": "Musotiminae",
        "rank": "subfamily"
    },
    {
        "id": "499850",
        "parent_id": "122947",
        "name": "Neurophyseta",
        "rank": "genus"
    },
    {
        "id": "122491",
        "parent_id": "52002",
        "name": "Pyraustinae",
        "rank": "subfamily"
    },
    {
        "id": "892830",
        "parent_id": "122491",
        "name": "Portentomorphini",
        "rank": "tribe"
    },
    {
        "id": "322698",
        "parent_id": "892830",
        "name": "Portentomorpha",
        "rank": "genus"
    },
    {
        "id": "322699",
        "parent_id": "322698",
        "name": "Portentomorpha xanthialis",
        "rank": "species"
    },
    {
        "id": "892833",
        "parent_id": "122491",
        "name": "Pyraustini",
        "rank": "tribe"
    },
    {
        "id": "126994",
        "parent_id": "892833",
        "name": "Loxostege",
        "rank": "genus"
    },
    {
        "id": "1284978",
        "parent_id": "126994",
        "name": "Loxostege galbula",
        "rank": "species"
    },
    {
        "id": "55659",
        "parent_id": "892833",
        "name": "Pyrausta",
        "rank": "genus"
    },
    {
        "id": "122943",
        "parent_id": "52002",
        "name": "Schoenobiinae",
        "rank": "subfamily"
    },
    {
        "id": "173754",
        "parent_id": "122943",
        "name": "Donacaula",
        "rank": "genus"
    },
    {
        "id": "122945",
        "parent_id": "52002",
        "name": "Scopariinae",
        "rank": "subfamily"
    },
    {
        "id": "122486",
        "parent_id": "52002",
        "name": "Spilomelinae",
        "rank": "subfamily"
    },
    {
        "id": "892352",
        "parent_id": "122486",
        "name": "Agroterini",
        "rank": "tribe"
    },
    {
        "id": "892359",
        "parent_id": "892352",
        "name": "Coenostolopsis",
        "rank": "genus"
    },
    {
        "id": "968510",
        "parent_id": "892359",
        "name": "Coenostolopsis apicalis",
        "rank": "species"
    },
    {
        "id": "203094",
        "parent_id": "892352",
        "name": "Haritalodes",
        "rank": "genus"
    },
    {
        "id": "1453096",
        "parent_id": "203094",
        "name": "Haritalodes pharaxalis",
        "rank": "species"
    },
    {
        "id": "325462",
        "parent_id": "892352",
        "name": "Microthyris",
        "rank": "genus"
    },
    {
        "id": "1240211",
        "parent_id": "325462",
        "name": "Microthyris asadias",
        "rank": "species"
    },
    {
        "id": "325461",
        "parent_id": "325462",
        "name": "Microthyris prolongalis",
        "rank": "species"
    },
    {
        "id": "130016",
        "parent_id": "892352",
        "name": "Pantographa",
        "rank": "genus"
    },
    {
        "id": "528507",
        "parent_id": "130016",
        "name": "Pantographa expansalis",
        "rank": "species"
    },
    {
        "id": "521427",
        "parent_id": "892352",
        "name": "Patania",
        "rank": "genus"
    },
    {
        "id": "486844",
        "parent_id": "892352",
        "name": "Phaedropsis",
        "rank": "genus"
    },
    {
        "id": "1368844",
        "parent_id": "486844",
        "name": "Phaedropsis chromalis",
        "rank": "species"
    },
    {
        "id": "321678",
        "parent_id": "892352",
        "name": "Phostria",
        "rank": "genus"
    },
    {
        "id": "548055",
        "parent_id": "321678",
        "name": "Phostria temira",
        "rank": "species"
    },
    {
        "id": "892486",
        "parent_id": "122486",
        "name": "Asciodini",
        "rank": "tribe"
    },
    {
        "id": "20066712",
        "parent_id": "892486",
        "name": "Arthromastix pactolalis",
        "rank": "species"
    },
    {
        "id": "284276010",
        "parent_id": "892486",
        "name": "Arthromastix pactolalis",
        "rank": "species"
    },
    {
        "id": "321785",
        "parent_id": "122486",
        "name": "Eulepte",
        "rank": "genus"
    },
    {
        "id": "568559",
        "parent_id": "321785",
        "name": "Eulepte concordalis",
        "rank": "species"
    },
    {
        "id": "556096",
        "parent_id": "122486",
        "name": "Goniorhynchus",
        "rank": "genus"
    },
    {
        "id": "556983",
        "parent_id": "556096",
        "name": "Goniorhynchus hampsoni",
        "rank": "species"
    },
    {
        "id": "892485",
        "parent_id": "122486",
        "name": "Herpetogrammatini",
        "rank": "tribe"
    },
    {
        "id": "37342070",
        "parent_id": "892485",
        "name": "Blepharomastix",
        "rank": "genus"
    },
    {
        "id": "47310325",
        "parent_id": "892485",
        "name": "Blepharomastix saurialis",
        "rank": "species"
    },
    {
        "id": "36531591",
        "parent_id": "892485",
        "name": "Blepharomastix saurialis",
        "rank": "species"
    },
    {
        "id": "17326928",
        "parent_id": "892485",
        "name": "Blepharomastix saurialis",
        "rank": "species"
    },
    {
        "id": "199440",
        "parent_id": "892485",
        "name": "Eurrhyparodes",
        "rank": "genus"
    },
    {
        "id": "505527",
        "parent_id": "199440",
        "name": "Eurrhyparodes lygdamis",
        "rank": "species"
    },
    {
        "id": "346719588",
        "parent_id": "892485",
        "name": "Herpetogramma",
        "rank": "genus"
    },
    {
        "id": "286955382",
        "parent_id": "892485",
        "name": "Herpetogramma",
        "rank": "genus"
    },
    {
        "id": "41125085",
        "parent_id": "892485",
        "name": "Herpetogramma",
        "rank": "genus"
    },
    {
        "id": "39458548",
        "parent_id": "892485",
        "name": "Herpetogramma",
        "rank": "genus"
    },
    {
        "id": "354641",
        "parent_id": "892485",
        "name": "Hileithia",
        "rank": "genus"
    },
    {
        "id": "623648",
        "parent_id": "354641",
        "name": "Hileithia approprialis",
        "rank": "species"
    },
    {
        "id": "211523",
        "parent_id": "892485",
        "name": "Pilocrocis",
        "rank": "genus"
    },
    {
        "id": "892291",
        "parent_id": "122486",
        "name": "Hydririni",
        "rank": "tribe"
    },
    {
        "id": "346225",
        "parent_id": "892291",
        "name": "Gonocausta",
        "rank": "genus"
    },
    {
        "id": "125247",
        "parent_id": "892291",
        "name": "Lamprosema",
        "rank": "genus"
    },
    {
        "id": "324708",
        "parent_id": "125247",
        "name": "Lamprosema victoriae",
        "rank": "species"
    },
    {
        "id": "318983",
        "parent_id": "892291",
        "name": "Syllepis",
        "rank": "genus"
    },
    {
        "id": "318982",
        "parent_id": "318983",
        "name": "Syllepis hortalis",
        "rank": "species"
    },
    {
        "id": "892294",
        "parent_id": "122486",
        "name": "Hymeniini",
        "rank": "tribe"
    },
    {
        "id": "177722",
        "parent_id": "892294",
        "name": "Hymenia",
        "rank": "genus"
    },
    {
        "id": "142995",
        "parent_id": "177722",
        "name": "Hymenia perspectalis",
        "rank": "species"
    },
    {
        "id": "52044",
        "parent_id": "892294",
        "name": "Spoladea",
        "rank": "genus"
    },
    {
        "id": "52043",
        "parent_id": "52044",
        "name": "Spoladea recurvalis",
        "rank": "species"
    },
    {
        "id": "928023",
        "parent_id": "122486",
        "name": "Lineodini",
        "rank": "tribe"
    },
    {
        "id": "143038",
        "parent_id": "928023",
        "name": "Lineodes",
        "rank": "genus"
    },
    {
        "id": "910892",
        "parent_id": "143038",
        "name": "Lineodes vulnifica",
        "rank": "species"
    },
    {
        "id": "892367",
        "parent_id": "122486",
        "name": "Margaroniini",
        "rank": "tribe"
    },
    {
        "id": "124867",
        "parent_id": "892367",
        "name": "Agathodes",
        "rank": "genus"
    },
    {
        "id": "324817",
        "parent_id": "124867",
        "name": "Agathodes designalis",
        "rank": "species"
    },
    {
        "id": "318978",
        "parent_id": "892367",
        "name": "Asturodes",
        "rank": "genus"
    },
    {
        "id": "1142818",
        "parent_id": "318978",
        "name": "Asturodes bioalfae",
        "rank": "species"
    },
    {
        "id": "474117",
        "parent_id": "892367",
        "name": "Azochis",
        "rank": "genus"
    },
    {
        "id": "905066",
        "parent_id": "474117",
        "name": "Azochis curvilinealis",
        "rank": "species"
    },
    {
        "id": "417202",
        "parent_id": "892367",
        "name": "Compacta",
        "rank": "genus"
    },
    {
        "id": "417094",
        "parent_id": "417202",
        "name": "Compacta capitalis",
        "rank": "species"
    },
    {
        "id": "318990",
        "parent_id": "892367",
        "name": "Condylorrhiza",
        "rank": "genus"
    },
    {
        "id": "318989",
        "parent_id": "318990",
        "name": "Condylorrhiza vestigialis",
        "rank": "species"
    },
    {
        "id": "293587638",
        "parent_id": "892367",
        "name": "Diaphania superalis",
        "rank": "species"
    },
    {
        "id": "281943358",
        "parent_id": "892367",
        "name": "Diaphania elegans",
        "rank": "species"
    },
    {
        "id": "40982221",
        "parent_id": "892367",
        "name": "Diaphania beckeri",
        "rank": "species"
    },
    {
        "id": "38763758",
        "parent_id": "892367",
        "name": "Diaphania",
        "rank": "genus"
    },
    {
        "id": "40648557",
        "parent_id": "892367",
        "name": "Diaphania elegans",
        "rank": "species"
    },
    {
        "id": "40594494",
        "parent_id": "892367",
        "name": "Diaphania",
        "rank": "genus"
    },
    {
        "id": "37897273",
        "parent_id": "892367",
        "name": "Diaphania",
        "rank": "genus"
    },
    {
        "id": "20065851",
        "parent_id": "892367",
        "name": "Diaphania",
        "rank": "genus"
    },
    {
        "id": "273468801",
        "parent_id": "892367",
        "name": "Diaphania arguta",
        "rank": "species"
    },
    {
        "id": "37889682",
        "parent_id": "892367",
        "name": "Diaphania arguta",
        "rank": "species"
    },
    {
        "id": "38937946",
        "parent_id": "892367",
        "name": "Diaphania beckeri",
        "rank": "species"
    },
    {
        "id": "22377231",
        "parent_id": "892367",
        "name": "Diaphania costata",
        "rank": "species"
    },
    {
        "id": "37782643",
        "parent_id": "892367",
        "name": "Diaphania elegans",
        "rank": "species"
    },
    {
        "id": "40982161",
        "parent_id": "892367",
        "name": "Diaphania nitidalis",
        "rank": "species"
    },
    {
        "id": "16598077",
        "parent_id": "892367",
        "name": "Diaphania nitidalis",
        "rank": "species"
    },
    {
        "id": "38755819",
        "parent_id": "892367",
        "name": "Diaphania superalis",
        "rank": "species"
    },
    {
        "id": "124281",
        "parent_id": "892367",
        "name": "Glyphodes",
        "rank": "genus"
    },
    {
        "id": "324816",
        "parent_id": "124281",
        "name": "Glyphodes sibillalis",
        "rank": "species"
    },
    {
        "id": "491656",
        "parent_id": "892367",
        "name": "Liopasia",
        "rank": "genus"
    },
    {
        "id": "125292",
        "parent_id": "892367",
        "name": "Maruca",
        "rank": "genus"
    },
    {
        "id": "122668",
        "parent_id": "125292",
        "name": "Maruca vitrata",
        "rank": "species"
    },
    {
        "id": "474118",
        "parent_id": "892367",
        "name": "Megastes",
        "rank": "genus"
    },
    {
        "id": "90453",
        "parent_id": "892367",
        "name": "Omiodes",
        "rank": "genus"
    },
    {
        "id": "1228660",
        "parent_id": "90453",
        "name": "Omiodes insolutalis",
        "rank": "species"
    },
    {
        "id": "607123",
        "parent_id": "90453",
        "name": "Omiodes simialis",
        "rank": "species"
    },
    {
        "id": "37896793",
        "parent_id": "892367",
        "name": "Palpita glauculalis",
        "rank": "genus"
    },
    {
        "id": "143018",
        "parent_id": "892367",
        "name": "Polygrammodes",
        "rank": "genus"
    },
    {
        "id": "494027",
        "parent_id": "143018",
        "name": "Polygrammodes hercules",
        "rank": "species"
    },
    {
        "id": "1284889",
        "parent_id": "143018",
        "name": "Polygrammodes ostrealis",
        "rank": "species"
    },
    {
        "id": "520438",
        "parent_id": "892367",
        "name": "Prenesta",
        "rank": "genus"
    },
    {
        "id": "520437",
        "parent_id": "520438",
        "name": "Prenesta fenestrinalis",
        "rank": "species"
    },
    {
        "id": "542426",
        "parent_id": "520438",
        "name": "Prenesta scyllalis",
        "rank": "species"
    },
    {
        "id": "475443",
        "parent_id": "892367",
        "name": "Syngamilyta",
        "rank": "genus"
    },
    {
        "id": "44628830",
        "parent_id": "892367",
        "name": "Terastia meticulosalis",
        "rank": "species"
    },
    {
        "id": "316357962",
        "parent_id": "892367",
        "name": "Terastia meticulosalis",
        "rank": "species"
    },
    {
        "id": "707824",
        "parent_id": "122486",
        "name": "Massepha",
        "rank": "genus"
    },
    {
        "id": "1579170",
        "parent_id": "707824",
        "name": "Massepha asiusalis",
        "rank": "species"
    },
    {
        "id": "199311",
        "parent_id": "122486",
        "name": "Metoeca",
        "rank": "genus"
    },
    {
        "id": "199205",
        "parent_id": "199311",
        "name": "Metoeca foedalis",
        "rank": "species"
    },
    {
        "id": "928021",
        "parent_id": "122486",
        "name": "Nomophilini",
        "rank": "tribe"
    },
    {
        "id": "340648",
        "parent_id": "928021",
        "name": "Ategumia",
        "rank": "genus"
    },
    {
        "id": "325285",
        "parent_id": "340648",
        "name": "Ategumia ebulealis",
        "rank": "species"
    },
    {
        "id": "283201300",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "287641903",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "57405117",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "40406317",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "40234889",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "39493343",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "38679325",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "37784388",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "37783641",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "36730795",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "36253641",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "35258282",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "25139313",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "24475087",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "19419451",
        "parent_id": "928021",
        "name": "Desmia",
        "rank": "genus"
    },
    {
        "id": "22340402",
        "parent_id": "928021",
        "name": "Desmia albisectalis",
        "rank": "species"
    },
    {
        "id": "22339112",
        "parent_id": "928021",
        "name": "Desmia flavalis",
        "rank": "species"
    },
    {
        "id": "37784751",
        "parent_id": "928021",
        "name": "Desmia validalis",
        "rank": "species"
    },
    {
        "id": "173922",
        "parent_id": "928021",
        "name": "Diacme",
        "rank": "genus"
    },
    {
        "id": "244418",
        "parent_id": "928021",
        "name": "Diasemiopsis",
        "rank": "genus"
    },
    {
        "id": "488822",
        "parent_id": "244418",
        "name": "Diasemiopsis leodocusalis",
        "rank": "species"
    },
    {
        "id": "173917",
        "parent_id": "928021",
        "name": "Diathrausta",
        "rank": "genus"
    },
    {
        "id": "318988",
        "parent_id": "928021",
        "name": "Samea",
        "rank": "genus"
    },
    {
        "id": "318987",
        "parent_id": "318988",
        "name": "Samea ecclesialis",
        "rank": "species"
    },
    {
        "id": "82176",
        "parent_id": "928021",
        "name": "Syngamia",
        "rank": "genus"
    },
    {
        "id": "82175",
        "parent_id": "82176",
        "name": "Syngamia florella",
        "rank": "species"
    },
    {
        "id": "779306",
        "parent_id": "122486",
        "name": "Praeacrospila",
        "rank": "genus"
    },
    {
        "id": "203105",
        "parent_id": "122486",
        "name": "Pycnarmon",
        "rank": "genus"
    },
    {
        "id": "1228831",
        "parent_id": "203105",
        "name": "Pycnarmon levinia",
        "rank": "species"
    },
    {
        "id": "892460",
        "parent_id": "122486",
        "name": "Spilomelini",
        "rank": "tribe"
    },
    {
        "id": "325289",
        "parent_id": "892460",
        "name": "Marasmia",
        "rank": "genus"
    },
    {
        "id": "330490",
        "parent_id": "325289",
        "name": "Marasmia trapezalis",
        "rank": "species"
    },
    {
        "id": "335203",
        "parent_id": "892460",
        "name": "Orphanostigma",
        "rank": "genus"
    },
    {
        "id": "1074014",
        "parent_id": "335203",
        "name": "Orphanostigma haemorrhoidalis",
        "rank": "species"
    },
    {
        "id": "525832",
        "parent_id": "892460",
        "name": "Siga",
        "rank": "genus"
    },
    {
        "id": "525831",
        "parent_id": "525832",
        "name": "Siga pyronia",
        "rank": "species"
    },
    {
        "id": "500486",
        "parent_id": "892460",
        "name": "Spilomela",
        "rank": "genus"
    },
    {
        "id": "1023167",
        "parent_id": "500486",
        "name": "Spilomela pantheralis",
        "rank": "species"
    },
    {
        "id": "500396",
        "parent_id": "500486",
        "name": "Spilomela perspicata",
        "rank": "species"
    },
    {
        "id": "892563",
        "parent_id": "122486",
        "name": "Steniini",
        "rank": "tribe"
    },
    {
        "id": "321800",
        "parent_id": "892563",
        "name": "Apogeshna",
        "rank": "genus"
    },
    {
        "id": "321799",
        "parent_id": "321800",
        "name": "Apogeshna stenialis",
        "rank": "species"
    },
    {
        "id": "205307",
        "parent_id": "122486",
        "name": "Syllepte",
        "rank": "genus"
    },
    {
        "id": "1285088",
        "parent_id": "205307",
        "name": "Syllepte dialis",
        "rank": "species"
    },
    {
        "id": "892505",
        "parent_id": "122486",
        "name": "Trichaeini",
        "rank": "tribe"
    },
    {
        "id": "784474",
        "parent_id": "892505",
        "name": "Trichaea",
        "rank": "genus"
    },
    {
        "id": "892508",
        "parent_id": "892505",
        "name": "Zenamorpha discophoralis",
        "rank": "species"
    },
    {
        "id": "40992087",
        "parent_id": "892505",
        "name": "Zenamorpha discophoralis",
        "rank": "species"
    },
    {
        "id": "374796221",
        "parent_id": "122486",
        "name": "Udeini",
        "rank": "tribe"
    },
    {
        "id": "132446",
        "parent_id": "928024",
        "name": "Conchylodes",
        "rank": "genus"
    },
    {
        "id": "479083",
        "parent_id": "132446",
        "name": "Conchylodes nolckenialis",
        "rank": "species"
    },
    {
        "id": "132445",
        "parent_id": "132446",
        "name": "Conchylodes ovulalis",
        "rank": "species"
    },
    {
        "id": "555943",
        "parent_id": "132446",
        "name": "Conchylodes platinalis",
        "rank": "species"
    },
    {
        "id": "892300",
        "parent_id": "122486",
        "name": "Wurthiini",
        "rank": "tribe"
    },
    {
        "id": "475377",
        "parent_id": "892300",
        "name": "Apilocrocis",
        "rank": "genus"
    },
    {
        "id": "966060",
        "parent_id": "475377",
        "name": "Apilocrocis excelsalis",
        "rank": "species"
    },
    {
        "id": "49683",
        "parent_id": "49682",
        "name": "Pyralidae",
        "rank": "family"
    },
    {
        "id": "122934",
        "parent_id": "49683",
        "name": "Chrysauginae",
        "rank": "subfamily"
    },
    {
        "id": "173022",
        "parent_id": "122934",
        "name": "Arta",
        "rank": "genus"
    },
    {
        "id": "324739",
        "parent_id": "122934",
        "name": "Clydonopteron",
        "rank": "genus"
    },
    {
        "id": "92958",
        "parent_id": "122934",
        "name": "Galasa",
        "rank": "genus"
    },
    {
        "id": "603147",
        "parent_id": "122934",
        "name": "Paramacna",
        "rank": "genus"
    },
    {
        "id": "544766",
        "parent_id": "122934",
        "name": "Semnia",
        "rank": "genus"
    },
    {
        "id": "544787",
        "parent_id": "544766",
        "name": "Semnia auritalis",
        "rank": "species"
    },
    {
        "id": "417208",
        "parent_id": "122934",
        "name": "Streptopalpia",
        "rank": "genus"
    },
    {
        "id": "417122",
        "parent_id": "417208",
        "name": "Streptopalpia minusculalis",
        "rank": "species"
    },
    {
        "id": "145535",
        "parent_id": "122934",
        "name": "Tosale",
        "rank": "genus"
    },
    {
        "id": "122930",
        "parent_id": "49683",
        "name": "Epipaschiinae",
        "rank": "subfamily"
    },
    {
        "id": "512531",
        "parent_id": "122930",
        "name": "Milgithea",
        "rank": "genus"
    },
    {
        "id": "512532",
        "parent_id": "512531",
        "name": "Milgithea suramisa",
        "rank": "species"
    },
    {
        "id": "321470",
        "parent_id": "122930",
        "name": "Pococera",
        "rank": "genus"
    },
    {
        "id": "122925",
        "parent_id": "49683",
        "name": "Phycitinae",
        "rank": "subfamily"
    },
    {
        "id": "122926",
        "parent_id": "122925",
        "name": "Phycitini",
        "rank": "tribe"
    },
    {
        "id": "173580",
        "parent_id": "122926",
        "name": "Ephestiodes",
        "rank": "genus"
    },
    {
        "id": "122739",
        "parent_id": "49683",
        "name": "Pyralinae",
        "rank": "subfamily"
    },
    {
        "id": "122928",
        "parent_id": "122739",
        "name": "Pyralini",
        "rank": "tribe"
    },
    {
        "id": "129150",
        "parent_id": "122928",
        "name": "Hypsopygia",
        "rank": "genus"
    },
    {
        "id": "751382",
        "parent_id": "129150",
        "name": "Hypsopygia amoenalis",
        "rank": "species"
    },
    {
        "id": "124622",
        "parent_id": "122928",
        "name": "Pyralis",
        "rank": "genus"
    },
    {
        "id": "330478",
        "parent_id": "124622",
        "name": "Pyralis manihotalis",
        "rank": "species"
    },
    {
        "id": "752400",
        "parent_id": "47157",
        "name": "Sesioidea",
        "rank": "superfamily"
    },
    {
        "id": "51573",
        "parent_id": "752400",
        "name": "Sesiidae",
        "rank": "family"
    },
    {
        "id": "456401",
        "parent_id": "51573",
        "name": "Sesiinae",
        "rank": "subfamily"
    },
    {
        "id": "366342",
        "parent_id": "456401",
        "name": "Synanthedonini",
        "rank": "tribe"
    },
    {
        "id": "1255131",
        "parent_id": "366342",
        "name": "Aegerina",
        "rank": "genus"
    },
    {
        "id": "82789",
        "parent_id": "47157",
        "name": "Thyridoidea",
        "rank": "superfamily"
    },
    {
        "id": "82790",
        "parent_id": "82789",
        "name": "Thyrididae",
        "rank": "family"
    },
    {
        "id": "548901",
        "parent_id": "82790",
        "name": "Thyridinae",
        "rank": "subfamily"
    },
    {
        "id": "121903",
        "parent_id": "548901",
        "name": "Dysodia",
        "rank": "genus"
    },
    {
        "id": "61414",
        "parent_id": "47157",
        "name": "Tineoidea",
        "rank": "superfamily"
    },
    {
        "id": "61415",
        "parent_id": "61414",
        "name": "Psychidae",
        "rank": "family"
    },
    {
        "id": "1589678",
        "parent_id": "61415",
        "name": "Arrhenophaninae",
        "rank": "subfamily"
    },
    {
        "id": "247598",
        "parent_id": "1589678",
        "name": "Arrhenophanes",
        "rank": "genus"
    },
    {
        "id": "257396",
        "parent_id": "247598",
        "name": "Arrhenophanes volcanica",
        "rank": "species"
    },
    {
        "id": "473082",
        "parent_id": "61415",
        "name": "Oiketicinae",
        "rank": "subfamily"
    },
    {
        "id": "1524910",
        "parent_id": "473082",
        "name": "Oiketicini",
        "rank": "tribe"
    },
    {
        "id": "247610",
        "parent_id": "1524910",
        "name": "Oiketicus",
        "rank": "genus"
    },
    {
        "id": "124262",
        "parent_id": "61414",
        "name": "Tineidae",
        "rank": "family"
    },
    {
        "id": "504114",
        "parent_id": "124262",
        "name": "Acrolophinae",
        "rank": "subfamily"
    },
    {
        "id": "37458695",
        "parent_id": "504114",
        "name": "Acrolophus",
        "rank": "genus"
    },

    {
        "id": "244643",
        "parent_id": "124262",
        "name": "Hapsiferinae",
        "rank": "subfamily"
    },
    {
        "id": "347510315",
        "parent_id": "244643",
        "name": "Tiquadra",
        "rank": "genus"
    },
    {
        "id": "278845642",
        "parent_id": "244643",
        "name": "Tiquadra",
        "rank": "genus"
    },
    {
        "id": "276206403",
        "parent_id": "244643",
        "name": "Tiquadra",
        "rank": "genus"
    },
    {
        "id": "269561457",
        "parent_id": "244643",
        "name": "Tiquadra",
        "rank": "genus"
    },
    {
        "id": "36107035",
        "parent_id": "244643",
        "name": "Tiquadra",
        "rank": "genus"
    },
    {
        "id": "489489",
        "parent_id": "124262",
        "name": "Tineinae",
        "rank": "subfamily"
    },
    {
        "id": "330506",
        "parent_id": "489489",
        "name": "Phereoeca",
        "rank": "genus"
    },
    {
        "id": "47156",
        "parent_id": "47157",
        "name": "Tortricoidea",
        "rank": "superfamily"
    },
    {
        "id": "47155",
        "parent_id": "47156",
        "name": "Tortricidae",
        "rank": "family"
    },
    {
        "id": "199538",
        "parent_id": "47155",
        "name": "Chlidanotinae",
        "rank": "subfamily"
    },
    {
        "id": "199550",
        "parent_id": "199538",
        "name": "Hilarographini",
        "rank": "tribe"
    },
    {
        "id": "607105",
        "parent_id": "199550",
        "name": "Hilarographa",
        "rank": "genus"
    },
    {
        "id": "868926",
        "parent_id": "607105",
        "name": "Hilarographa plectanodes",
        "rank": "species"
    },
    {
        "id": "124229",
        "parent_id": "47155",
        "name": "Olethreutinae",
        "rank": "subfamily"
    },
    {
        "id": "199554",
        "parent_id": "124229",
        "name": "Grapholitini",
        "rank": "tribe"
    },
    {
        "id": "124231",
        "parent_id": "124229",
        "name": "Olethreutini",
        "rank": "tribe"
    },
    {
        "id": "1027997",
        "parent_id": "124231",
        "name": "Cacocharis",
        "rank": "genus"
    },
    {
        "id": "124615",
        "parent_id": "47155",
        "name": "Tortricinae",
        "rank": "subfamily"
    },
    {
        "id": "199542",
        "parent_id": "124615",
        "name": "Archipini",
        "rank": "tribe"
    },
    {
        "id": "132791",
        "parent_id": "199542",
        "name": "Clepsis",
        "rank": "genus"
    },
    {
        "id": "199541",
        "parent_id": "124615",
        "name": "Cochylini",
        "rank": "tribe"
    },
    {
        "id": "531351",
        "parent_id": "199541",
        "name": "Euliina",
        "rank": "subtribe"
    },
    {
        "id": "247898",
        "parent_id": "531351",
        "name": "Cuproxena",
        "rank": "genus"
    },
    {
        "id": "791283",
        "parent_id": "199541",
        "name": "Icteralaria",
        "rank": "genus"
    },
    {
        "id": "199543",
        "parent_id": "124615",
        "name": "Sparganothini",
        "rank": "tribe"
    },
    {
        "id": "174284",
        "parent_id": "199543",
        "name": "Coelostathma",
        "rank": "genus"
    },
    {
        "id": "146798",
        "parent_id": "199543",
        "name": "Platynota",
        "rank": "genus"
    },
    {
        "id": "52029",
        "parent_id": "47157",
        "name": "Zygaenoidea",
        "rank": "superfamily"
    },
    {
        "id": "544895",
        "parent_id": "52029",
        "name": "Aididae",
        "rank": "family"
    },
    {
        "id": "544896",
        "parent_id": "544895",
        "name": "Aidos",
        "rank": "genus"
    },
    {
        "id": "544894",
        "parent_id": "544896",
        "name": "Aidos amanda",
        "rank": "species"
    },
    {
        "id": "793825",
        "parent_id": "544896",
        "name": "Aidos perfusa",
        "rank": "species"
    },
    {
        "id": "84165",
        "parent_id": "52029",
        "name": "Limacodidae",
        "rank": "family"
    },
    {
        "id": "1633602",
        "parent_id": "84165",
        "name": "Dalcerinae",
        "rank": "subfamily"
    },
    {
        "id": "1633604",
        "parent_id": "1633602",
        "name": "Acragini",
        "rank": "tribe"
    },
    {
        "id": "128164",
        "parent_id": "1633604",
        "name": "Acraga",
        "rank": "genus"
    },
    {
        "id": "1549959",
        "parent_id": "128164",
        "name": "Acraga infusa",
        "rank": "complex"
    },
    {
        "id": "500573",
        "parent_id": "1549959",
        "name": "Acraga infusa",
        "rank": "species"
    },
    {
        "id": "1072427",
        "parent_id": "84165",
        "name": "Limacodinae",
        "rank": "subfamily"
    },
    {
        "id": "1633597",
        "parent_id": "1072427",
        "name": "Eucleini",
        "rank": "tribe"
    },
    {
        "id": "347062309",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "296670689",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "290329122",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "284578390",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "282762753",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "269063518",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "59195227",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "56994871",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "34256207",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "27971340",
        "parent_id": "1633597",
        "name": "Acharia",
        "rank": "genus"
    },
    {
        "id": "336286972",
        "parent_id": "1633597",
        "name": "Acharia hyperoche",
        "rank": "species"
    },
    {
        "id": "37343033",
        "parent_id": "1633597",
        "name": "Acharia hyperoche",
        "rank": "species"
    },
    {
        "id": "267576323",
        "parent_id": "1633597",
        "name": "Acharia nesea",
        "rank": "species"
    },
    {
        "id": "384503161",
        "parent_id": "1633597",
        "name": "Euclea",
        "rank": "genus"
    },
    {
        "id": "36407487",
        "parent_id": "1633597",
        "name": "Euclea",
        "rank": "genus"
    },
    {
        "id": "39219315",
        "parent_id": "1633597",
        "name": "Euclea norba",
        "rank": "species"
    },
    {
        "id": "281942421",
        "parent_id": "1633597",
        "name": "Euclea norba",
        "rank": "species"
    },
    {
        "id": "56995052",
        "parent_id": "1633597",
        "name": "Euclea plugma",
        "rank": "species"
    },
    {
        "id": "177667",
        "parent_id": "1633597",
        "name": "Isa",
        "rank": "genus"
    },
    {
        "id": "124675",
        "parent_id": "1633597",
        "name": "Miresa",
        "rank": "genus"
    },
    {
        "id": "764661",
        "parent_id": "124675",
        "name": "Miresa clarissa",
        "rank": "species"
    },
    {
        "id": "346932443",
        "parent_id": "1633597",
        "name": "Natada",
        "rank": "genus"
    },
    {
        "id": "285985731",
        "parent_id": "1633597",
        "name": "Natada",
        "rank": "genus"
    },
    {
        "id": "41249952",
        "parent_id": "1633597",
        "name": "Natada",
        "rank": "genus"
    },
    {
        "id": "38216260",
        "parent_id": "1633597",
        "name": "Natada",
        "rank": "genus"
    },
    {
        "id": "148034",
        "parent_id": "1633597",
        "name": "Parasa",
        "rank": "genus"
    },
    {
        "id": "1610718",
        "parent_id": "148034",
        "name": "Parasa schausi",
        "rank": "complex"
    },
    {
        "id": "548759",
        "parent_id": "1633597",
        "name": "Talima",
        "rank": "genus"
    },
    {
        "id": "1633598",
        "parent_id": "1072427",
        "name": "Limacodini",
        "rank": "tribe"
    },
    {
        "id": "638493",
        "parent_id": "1633598",
        "name": "Euphobetron",
        "rank": "genus"
    },
    {
        "id": "638492",
        "parent_id": "638493",
        "name": "Euphobetron cypris",
        "rank": "species"
    },
    {
        "id": "447535",
        "parent_id": "1633598",
        "name": "Perola",
        "rank": "genus"
    },
    {
        "id": "554000",
        "parent_id": "447535",
        "name": "Perola villosipes",
        "rank": "species"
    },
    {
        "id": "342801553",
        "parent_id": "1633598",
        "name": "Phobetron",
        "rank": "genus"
    },
    {
        "id": "479975",
        "parent_id": "1633598",
        "name": "Phobetron hipparchia",
        "rank": "species"
    },
    {
        "id": "207604",
        "parent_id": "1633598",
        "name": "Prolimacodes",
        "rank": "genus"
    },
    {
        "id": "207603",
        "parent_id": "207604",
        "name": "Prolimacodes badia",
        "rank": "species"
    },
    {
        "id": "346720701",
        "parent_id": "1633598",
        "name": "Semyra",
        "rank": "genus"
    },
    {
        "id": "35233752",
        "parent_id": "1633598",
        "name": "Semyra irena",
        "rank": "species"
    },
    {
        "id": "19647757",
        "parent_id": "1633598",
        "name": "Semyra irena",
        "rank": "species"
    },
    {
        "id": "84186",
        "parent_id": "52029",
        "name": "Megalopygidae",
        "rank": "family"
    },
    {
        "id": "1043738",
        "parent_id": "84186",
        "name": "Megalopyginae",
        "rank": "subfamily"
    },
    {
        "id": "350246586",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "413277343",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "42336928",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "40955248",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "38153918",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "38153786",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "38034541",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "37584689",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "20554071",
        "parent_id": "1043738",
        "name": "Megalopyge",
        "rank": "genus"
    },
    {
        "id": "19646113",
        "parent_id": "1043738",
        "name": "Megalopyge albicollis",
        "rank": "species"
    },
    {
        "id": "36880503",
        "parent_id": "1043738",
        "name": "Megalopyge albicollis",
        "rank": "species"
    },
    {
        "id": "41251041",
        "parent_id": "1043738",
        "name": "Megalopyge lanata",
        "rank": "species"
    },
    {
        "id": "20056019",
        "parent_id": "1043738",
        "name": "Megalopyge lanata",
        "rank": "species"
    },
    {
        "id": "84951",
        "parent_id": "1043738",
        "name": "Podalia",
        "rank": "genus"
    },
    {
        "id": "955600",
        "parent_id": "84951",
        "name": "Podalia orsilochus",
        "rank": "species"
    },
    {
        "id": "541900",
        "parent_id": "84186",
        "name": "Trosiinae",
        "rank": "subfamily"
    },
    {
        "id": "511858",
        "parent_id": "541900",
        "name": "Aithorape",
        "rank": "genus"
    },
    {
        "id": "638594",
        "parent_id": "541900",
        "name": "Macara",
        "rank": "genus"
    },
    {
        "id": "1100895",
        "parent_id": "638594",
        "name": "Macara argentea",
        "rank": "species"
    },
    {
        "id": "511555",
        "parent_id": "541900",
        "name": "Mesoscia",
        "rank": "genus"
    },
    {
        "id": "955501",
        "parent_id": "511555",
        "name": "Mesoscia guttifascia",
        "rank": "species"
    },
    {
        "id": "176644",
        "parent_id": "541900",
        "name": "Norape",
        "rank": "genus"
    },
    {
        "id": "19254011",
        "parent_id": "541900",
        "name": "Thoscora ribbei",
        "rank": "species"
    },
    {
        "id": "48112",
        "parent_id": "184884",
        "name": "Mantodea",
        "rank": "order"
    },
    {
        "id": "1097011",
        "parent_id": "48112",
        "name": "Eumantodea",
        "rank": "suborder"
    },
    {
        "id": "1097013",
        "parent_id": "1097011",
        "name": "Schizomantodea",
        "rank": "infraorder"
    },
    {
        "id": "1097034",
        "parent_id": "1097013",
        "name": "Acanthopoidea",
        "rank": "superfamily"
    },
    {
        "id": "84581",
        "parent_id": "1097034",
        "name": "Acanthopidae",
        "rank": "family"
    },
    {
        "id": "1096997",
        "parent_id": "84581",
        "name": "Stenophyllinae",
        "rank": "subfamily"
    },
    {
        "id": "1097108",
        "parent_id": "1096997",
        "name": "Acontistini",
        "rank": "tribe"
    },
    {
        "id": "1097153",
        "parent_id": "1097108",
        "name": "Acontistina",
        "rank": "subtribe"
    },
    {
        "id": "84582",
        "parent_id": "1097153",
        "name": "Raptrix",
        "rank": "genus"
    },
    {
        "id": "51927",
        "parent_id": "1097034",
        "name": "Liturgusidae",
        "rank": "family"
    },
    {
        "id": "748265",
        "parent_id": "51927",
        "name": "Liturgusini",
        "rank": "tribe"
    },
    {
        "id": "322717",
        "parent_id": "748265",
        "name": "Liturgusa",
        "rank": "genus"
    },
    {
        "id": "1097016",
        "parent_id": "1097013",
        "name": "Mantoidea",
        "rank": "superfamily"
    },
    {
        "id": "48111",
        "parent_id": "1097016",
        "name": "Mantidae",
        "rank": "family"
    },
    {
        "id": "570070",
        "parent_id": "48111",
        "name": "Stagmomantinae",
        "rank": "subfamily"
    },
    {
        "id": "1097068",
        "parent_id": "570070",
        "name": "Stagmomantini",
        "rank": "tribe"
    },
    {
        "id": "281309238",
        "parent_id": "1097068",
        "name": "Stagmomantis theophila",
        "rank": "species"
    },
    {
        "id": "277007856",
        "parent_id": "1097068",
        "name": "Stagmomantis theophila",
        "rank": "species"
    },
    {
        "id": "37584502",
        "parent_id": "1097068",
        "name": "Stagmomantis theophila",
        "rank": "species"
    },
    {
        "id": "509376",
        "parent_id": "48111",
        "name": "Vatinae",
        "rank": "subfamily"
    },
    {
        "id": "570078",
        "parent_id": "509376",
        "name": "Vatini",
        "rank": "tribe"
    },
    {
        "id": "1097117",
        "parent_id": "570078",
        "name": "Vatina",
        "rank": "subtribe"
    },
    {
        "id": "335530",
        "parent_id": "1097117",
        "name": "Pseudovates",
        "rank": "genus"
    },
    {
        "id": "750348",
        "parent_id": "335530",
        "name": "Pseudovates brevicornis",
        "rank": "species"
    },
    {
        "id": "47864",
        "parent_id": "184884",
        "name": "Megaloptera",
        "rank": "order"
    },
    {
        "id": "47863",
        "parent_id": "47864",
        "name": "Corydalidae",
        "rank": "family"
    },
    {
        "id": "319152",
        "parent_id": "47863",
        "name": "Corydalinae",
        "rank": "subfamily"
    },
    {
        "id": "252472",
        "parent_id": "319152",
        "name": "Chloronia",
        "rank": "genus"
    },
    {
        "id": "270557",
        "parent_id": "319152",
        "name": "Chloronia mirifica",
        "rank": "species"
    },
    {
        "id": "267145046",
        "parent_id": "319152",
        "name": "Corydalus clauseni",
        "rank": "species"
    },
    {
        "id": "311156064",
        "parent_id": "319152",
        "name": "Corydalus",
        "rank": "genus"
    },
    {
        "id": "283821304",
        "parent_id": "319152",
        "name": "Corydalus flavicornis",
        "rank": "species"
    },
    {
        "id": "17336113",
        "parent_id": "319152",
        "name": "Corydalus flavicornis",
        "rank": "species"
    },
    {
        "id": "281953922",
        "parent_id": "319152",
        "name": "Corydalus flavicornis",
        "rank": "species"
    },
    {
        "id": "48763",
        "parent_id": "184884",
        "name": "Neuroptera",
        "rank": "order"
    },
    {
        "id": "483236",
        "parent_id": "48763",
        "name": "Hemerobiiformia",
        "rank": "suborder"
    },
    {
        "id": "52425",
        "parent_id": "483236",
        "name": "Chrysopidae",
        "rank": "family"
    },
    {
        "id": "550717",
        "parent_id": "52425",
        "name": "Apochrysinae",
        "rank": "subfamily"
    },
    {
        "id": "23048657",
        "parent_id": "550717",
        "name": "Loyola croesus",
        "rank": "species"
    },
    {
        "id": "338941",
        "parent_id": "52425",
        "name": "Chrysopinae",
        "rank": "subfamily"
    },
    {
        "id": "209849",
        "parent_id": "338941",
        "name": "Chrysopini",
        "rank": "tribe"
    },
    {
        "id": "627676",
        "parent_id": "338941",
        "name": "Leucochrysini",
        "rank": "tribe"
    },
    {
        "id": "252940",
        "parent_id": "627676",
        "name": "Leucochrysa",
        "rank": "genus"
    },
    {
        "id": "876512",
        "parent_id": "252940",
        "name": "Nodita",
        "rank": "subgenus"
    },
    {
        "id": "308673",
        "parent_id": "876512",
        "name": "Leucochrysa pavida",
        "rank": "species"
    },
    {
        "id": "118993",
        "parent_id": "483236",
        "name": "Hemerobiidae",
        "rank": "family"
    },
    {
        "id": "712316",
        "parent_id": "118993",
        "name": "Megalominae",
        "rank": "subfamily"
    },
    {
        "id": "196466",
        "parent_id": "712316",
        "name": "Megalomus",
        "rank": "genus"
    },
    {
        "id": "489592",
        "parent_id": "48763",
        "name": "Myrmeleontiformia",
        "rank": "suborder"
    },
    {
        "id": "49359",
        "parent_id": "489592",
        "name": "Myrmeleontoidea",
        "rank": "superfamily"
    },
    {
        "id": "49358",
        "parent_id": "49359",
        "name": "Myrmeleontidae",
        "rank": "family"
    },
    {
        "id": "153097",
        "parent_id": "49358",
        "name": "Ascalaphinae",
        "rank": "subfamily"
    },
    {
        "id": "713249",
        "parent_id": "153097",
        "name": "Ululodini",
        "rank": "tribe"
    },
    {
        "id": "178673",
        "parent_id": "713249",
        "name": "Ululodes",
        "rank": "genus"
    },
    {
        "id": "47792",
        "parent_id": "184884",
        "name": "Odonata",
        "rank": "order"
    },
    {
        "id": "47927",
        "parent_id": "47792",
        "name": "Anisoptera",
        "rank": "suborder"
    },
    {
        "id": "1317176",
        "parent_id": "47927",
        "name": "Libelluloidea",
        "rank": "superfamily"
    },
    {
        "id": "47819",
        "parent_id": "1317176",
        "name": "Libellulidae",
        "rank": "family"
    },
    {
        "id": "342811981",
        "parent_id": "47819",
        "name": "Dythemis",
        "rank": "genus"
    },
    {
        "id": "99646",
        "parent_id": "47819",
        "name": "Dythemis sterilis",
        "rank": "species"
    },
    {
        "id": "50343",
        "parent_id": "47819",
        "name": "Erythrodiplax",
        "rank": "genus"
    },
    {
        "id": "50342",
        "parent_id": "50343",
        "name": "Erythrodiplax umbrata",
        "rank": "species"
    },
    {
        "id": "68234",
        "parent_id": "47819",
        "name": "Orthemis",
        "rank": "genus"
    },
    {
        "id": "47928",
        "parent_id": "47792",
        "name": "Zygoptera",
        "rank": "suborder"
    },
    {
        "id": "1317181",
        "parent_id": "47928",
        "name": "Calopterygoidea",
        "rank": "superfamily"
    },
    {
        "id": "47929",
        "parent_id": "1317181",
        "name": "Calopterygidae",
        "rank": "family"
    },
    {
        "id": "51762",
        "parent_id": "47929",
        "name": "Hetaerina",
        "rank": "genus"
    },
    {
        "id": "426081",
        "parent_id": "47928",
        "name": "Coenagrionoidea",
        "rank": "superfamily"
    },
    {
        "id": "47925",
        "parent_id": "426081",
        "name": "Coenagrionidae",
        "rank": "family"
    },
    {
        "id": "47977",
        "parent_id": "47925",
        "name": "Argia",
        "rank": "genus"
    },
    {
        "id": "182604",
        "parent_id": "47977",
        "name": "Argia indicatrix",
        "rank": "species"
    },
    {
        "id": "94561",
        "parent_id": "47977",
        "name": "Argia oculata",
        "rank": "species"
    },
    {
        "id": "47651",
        "parent_id": "184884",
        "name": "Orthoptera",
        "rank": "order"
    },
    {
        "id": "67688",
        "parent_id": "47651",
        "name": "Caelifera",
        "rank": "suborder"
    },
    {
        "id": "700600",
        "parent_id": "67688",
        "name": "Acrididea",
        "rank": "infraorder"
    },
    {
        "id": "47650",
        "parent_id": "700600",
        "name": "Acridoidea",
        "rank": "superfamily"
    },
    {
        "id": "47649",
        "parent_id": "47650",
        "name": "Acrididae",
        "rank": "family"
    },
    {
        "id": "371916",
        "parent_id": "47649",
        "name": "Acridinae",
        "rank": "subfamily"
    },
    {
        "id": "523260",
        "parent_id": "371916",
        "name": "Hyalopterygini",
        "rank": "tribe"
    },
    {
        "id": "347091665",
        "parent_id": "523260",
        "name": "Metaleptea adspersa",
        "rank": "species"
    },
    {
        "id": "285820482",
        "parent_id": "523260",
        "name": "Metaleptea adspersa",
        "rank": "species"
    },
    {
        "id": "284577699",
        "parent_id": "523260",
        "name": "Metaleptea adspersa",
        "rank": "species"
    },
    {
        "id": "282151354",
        "parent_id": "523260",
        "name": "Metaleptea adspersa",
        "rank": "species"
    },
    {
        "id": "277589054",
        "parent_id": "523260",
        "name": "Metaleptea adspersa",
        "rank": "species"
    },
    {
        "id": "337688",
        "parent_id": "47649",
        "name": "Cyrtacanthacridinae",
        "rank": "subfamily"
    },
    {
        "id": "523283",
        "parent_id": "337688",
        "name": "Cyrtacanthacridini",
        "rank": "tribe"
    },
    {
        "id": "52159",
        "parent_id": "523283",
        "name": "Schistocerca",
        "rank": "genus"
    },
    {
        "id": "244406",
        "parent_id": "47649",
        "name": "Gomphocerinae",
        "rank": "subfamily"
    },
    {
        "id": "523310",
        "parent_id": "244406",
        "name": "Orphulellini",
        "rank": "tribe"
    },
    {
        "id": "344307977",
        "parent_id": "523310",
        "name": "Orphulella",
        "rank": "genus"
    },
    {
        "id": "367006",
        "parent_id": "47649",
        "name": "Leptysminae",
        "rank": "subfamily"
    },
    {
        "id": "523464",
        "parent_id": "367006",
        "name": "Tetrataeniini",
        "rank": "tribe"
    },
    {
        "id": "119637",
        "parent_id": "523464",
        "name": "Stenopola",
        "rank": "genus"
    },
    {
        "id": "510362",
        "parent_id": "47649",
        "name": "Ommatolampidinae",
        "rank": "subfamily"
    },
    {
        "id": "523507",
        "parent_id": "510362",
        "name": "Abracrini",
        "rank": "tribe"
    },
    {
        "id": "119628",
        "parent_id": "523507",
        "name": "Abracris",
        "rank": "genus"
    },
    {
        "id": "119627",
        "parent_id": "119628",
        "name": "Abracris flavolineata",
        "rank": "species"
    },
    {
        "id": "570145",
        "parent_id": "523507",
        "name": "Psiloscirtus",
        "rank": "genus"
    },
    {
        "id": "753964",
        "parent_id": "523507",
        "name": "Robustusacris",
        "rank": "genus"
    },
    {
        "id": "523504",
        "parent_id": "510362",
        "name": "Ommatolampidini",
        "rank": "tribe"
    },
    {
        "id": "523508",
        "parent_id": "523504",
        "name": "Vilernina",
        "rank": "subtribe"
    },
    {
        "id": "49817",
        "parent_id": "47650",
        "name": "Romaleidae",
        "rank": "family"
    },
    {
        "id": "510461",
        "parent_id": "49817",
        "name": "Bactrophorinae",
        "rank": "subfamily"
    },
    {
        "id": "524099",
        "parent_id": "510461",
        "name": "Taeniophorini",
        "rank": "tribe"
    },
    {
        "id": "119640",
        "parent_id": "524099",
        "name": "Taeniophora",
        "rank": "genus"
    },
    {
        "id": "760244",
        "parent_id": "119640",
        "name": "Taeniophora nitida",
        "rank": "species"
    },
    {
        "id": "320677",
        "parent_id": "49817",
        "name": "Romaleinae",
        "rank": "subfamily"
    },
    {
        "id": "524105",
        "parent_id": "320677",
        "name": "Elaeochlorini",
        "rank": "tribe"
    },
    {
        "id": "558158",
        "parent_id": "524105",
        "name": "Agriacris",
        "rank": "genus"
    },
    {
        "id": "760275",
        "parent_id": "558158",
        "name": "Agriacris magnifica",
        "rank": "species"
    },
    {
        "id": "524109",
        "parent_id": "320677",
        "name": "Phaeopariini",
        "rank": "tribe"
    },
    {
        "id": "119613",
        "parent_id": "524109",
        "name": "Maculiparia",
        "rank": "genus"
    },
    {
        "id": "1562984",
        "parent_id": "119613",
        "name": "Maculiparia annulicornis",
        "rank": "complex"
    },
    {
        "id": "119611",
        "parent_id": "1562984",
        "name": "Maculiparia rotundata",
        "rank": "species"
    },
    {
        "id": "524111",
        "parent_id": "320677",
        "name": "Romaleini",
        "rank": "tribe"
    },
    {
        "id": "119711",
        "parent_id": "524111",
        "name": "Chromacris",
        "rank": "genus"
    },
    {
        "id": "119712",
        "parent_id": "119711",
        "name": "Chromacris psittacus",
        "rank": "species"
    },
    {
        "id": "119710",
        "parent_id": "119712",
        "name": "Chromacris psittacus pacificus",
        "rank": "subspecies"
    },
    {
        "id": "524112",
        "parent_id": "320677",
        "name": "Tropidacrini",
        "rank": "tribe"
    },
    {
        "id": "342815722",
        "parent_id": "524112",
        "name": "Tropidacris",
        "rank": "genus"
    },
    {
        "id": "346500777",
        "parent_id": "524112",
        "name": "Tropidacris cristata",
        "rank": "species"
    },
    {
        "id": "13419697",
        "parent_id": "524112",
        "name": "Tropidacris cristata",
        "rank": "species"
    },
    {
        "id": "349420607",
        "parent_id": "524112",
        "name": "Tropidacris cristata",
        "rank": "species"
    },
    {
        "id": "57657",
        "parent_id": "700600",
        "name": "Tetrigoidea",
        "rank": "superfamily"
    },
    {
        "id": "57658",
        "parent_id": "57657",
        "name": "Tetrigidae",
        "rank": "family"
    },
    {
        "id": "473971",
        "parent_id": "57658",
        "name": "Batrachideinae",
        "rank": "subfamily"
    },
    {
        "id": "1211436",
        "parent_id": "473971",
        "name": "Batrachideini",
        "rank": "tribe"
    },
    {
        "id": "703291",
        "parent_id": "1211436",
        "name": "Batrachidea",
        "rank": "genus"
    },
    {
        "id": "705364",
        "parent_id": "67688",
        "name": "Tridactylidea",
        "rank": "infraorder"
    },
    {
        "id": "129280",
        "parent_id": "705364",
        "name": "Tridactyloidea",
        "rank": "superfamily"
    },
    {
        "id": "173724",
        "parent_id": "129280",
        "name": "Tridactylidae",
        "rank": "family"
    },
    {
        "id": "706456",
        "parent_id": "173724",
        "name": "Tridactylinae",
        "rank": "subfamily"
    },
    {
        "id": "176702",
        "parent_id": "706456",
        "name": "Neotridactylus",
        "rank": "genus"
    },
    {
        "id": "225791",
        "parent_id": "176702",
        "name": "Neotridactylus apicialis",
        "rank": "species"
    },
    {
        "id": "132694",
        "parent_id": "47651",
        "name": "Ensifera",
        "rank": "suborder"
    },
    {
        "id": "358855",
        "parent_id": "132694",
        "name": "Gryllidea",
        "rank": "infraorder"
    },
    {
        "id": "50158",
        "parent_id": "358855",
        "name": "Grylloidea",
        "rank": "superfamily"
    },
    {
        "id": "52884",
        "parent_id": "50158",
        "name": "Gryllidae",
        "rank": "family"
    },
    {
        "id": "122461",
        "parent_id": "52884",
        "name": "Gryllinae",
        "rank": "subfamily"
    },
    {
        "id": "523732",
        "parent_id": "50158",
        "name": "Phalangopsidae",
        "rank": "family"
    },
    {
        "id": "523975",
        "parent_id": "358855",
        "name": "Gryllotalpoidea",
        "rank": "superfamily"
    },
    {
        "id": "71220",
        "parent_id": "523975",
        "name": "Gryllotalpidae",
        "rank": "family"
    },
    {
        "id": "523961",
        "parent_id": "71220",
        "name": "Gryllotalpinae",
        "rank": "subfamily"
    },
    {
        "id": "523966",
        "parent_id": "523961",
        "name": "Neocurtillini",
        "rank": "tribe"
    },
    {
        "id": "176769",
        "parent_id": "523966",
        "name": "Neocurtilla",
        "rank": "genus"
    },
    {
        "id": "523960",
        "parent_id": "71220",
        "name": "Scapteriscinae",
        "rank": "subfamily"
    },
    {
        "id": "523968",
        "parent_id": "523960",
        "name": "Scapteriscini",
        "rank": "tribe"
    },
    {
        "id": "523705",
        "parent_id": "523968",
        "name": "Neoscapteriscus",
        "rank": "genus"
    },
    {
        "id": "488701",
        "parent_id": "132694",
        "name": "Tettigoniidea",
        "rank": "infraorder"
    },
    {
        "id": "48125",
        "parent_id": "488701",
        "name": "Tettigonioidea",
        "rank": "superfamily"
    },
    {
        "id": "48124",
        "parent_id": "48125",
        "name": "Tettigoniidae",
        "rank": "family"
    },
    {
        "id": "203979",
        "parent_id": "48124",
        "name": "Conocephalinae",
        "rank": "subfamily"
    },
    {
        "id": "523045",
        "parent_id": "203979",
        "name": "Agraeciini",
        "rank": "tribe"
    },
    {
        "id": "766291",
        "parent_id": "523045",
        "name": "Eppia",
        "rank": "genus"
    },
    {
        "id": "343714562",
        "parent_id": "523045",
        "name": "Eppia truncatipennis",
        "rank": "species"
    },
    {
        "id": "325335",
        "parent_id": "203979",
        "name": "Conocephalini",
        "rank": "tribe"
    },
    {
        "id": "118890",
        "parent_id": "325335",
        "name": "Conocephalus",
        "rank": "genus"
    },
    {
        "id": "516239",
        "parent_id": "203979",
        "name": "Copiphorini",
        "rank": "tribe"
    },
    {
        "id": "118950",
        "parent_id": "516239",
        "name": "Neoconocephalus",
        "rank": "genus"
    },
    {
        "id": "48128",
        "parent_id": "48124",
        "name": "Phaneropterinae",
        "rank": "subfamily"
    },
    {
        "id": "1561202",
        "parent_id": "48128",
        "name": "Aegimiini",
        "rank": "tribe"
    },
    {
        "id": "247374",
        "parent_id": "1561202",
        "name": "Aegimia",
        "rank": "genus"
    },
    {
        "id": "523089",
        "parent_id": "48128",
        "name": "Amblycoryphini",
        "rank": "tribe"
    },
    {
        "id": "119704",
        "parent_id": "523089",
        "name": "Orophus",
        "rank": "genus"
    },
    {
        "id": "1560770",
        "parent_id": "119704",
        "name": "Orophus tessellatus",
        "rank": "complex"
    },
    {
        "id": "119706",
        "parent_id": "1560770",
        "name": "Orophus tessellatus",
        "rank": "species"
    },
    {
        "id": "523120",
        "parent_id": "48128",
        "name": "Dysoniini",
        "rank": "tribe"
    },
    {
        "id": "1404925",
        "parent_id": "523120",
        "name": "Dysoniina",
        "rank": "subtribe"
    },
    {
        "id": "766915",
        "parent_id": "1404925",
        "name": "Anaphidna",
        "rank": "genus"
    },
    {
        "id": "1404990",
        "parent_id": "523120",
        "name": "Markiina",
        "rank": "subtribe"
    },
    {
        "id": "247388",
        "parent_id": "1404990",
        "name": "Markia",
        "rank": "genus"
    },
    {
        "id": "523091",
        "parent_id": "48128",
        "name": "Microcentrini",
        "rank": "tribe"
    },
    {
        "id": "48131",
        "parent_id": "523091",
        "name": "Microcentrum",
        "rank": "genus"
    },
    {
        "id": "523093",
        "parent_id": "48128",
        "name": "Phaneropterini",
        "rank": "tribe"
    },
    {
        "id": "523094",
        "parent_id": "523093",
        "name": "Anaulacomerina",
        "rank": "subtribe"
    },
    {
        "id": "247375",
        "parent_id": "523094",
        "name": "Anaulacomera",
        "rank": "genus"
    },
    {
        "id": "523100",
        "parent_id": "48128",
        "name": "Phyllopterini",
        "rank": "tribe"
    },
    {
        "id": "523101",
        "parent_id": "523100",
        "name": "Phyllopterina",
        "rank": "subtribe"
    },
    {
        "id": "247387",
        "parent_id": "523101",
        "name": "Itarissa",
        "rank": "genus"
    },
    {
        "id": "523188",
        "parent_id": "48128",
        "name": "Pycnopalpini",
        "rank": "tribe"
    },
    {
        "id": "523189",
        "parent_id": "523188",
        "name": "Pycnopalpina",
        "rank": "subtribe"
    },
    {
        "id": "247395",
        "parent_id": "523189",
        "name": "Pycnopalpa",
        "rank": "genus"
    },
    {
        "id": "767647",
        "parent_id": "247395",
        "name": "Pycnopalpa",
        "rank": "subgenus"
    },
    {
        "id": "256660",
        "parent_id": "767647",
        "name": "Pycnopalpa bicordata",
        "rank": "species"
    },
    {
        "id": "523087",
        "parent_id": "48128",
        "name": "Scudderiini",
        "rank": "tribe"
    },
    {
        "id": "481887",
        "parent_id": "523087",
        "name": "Aganacris",
        "rank": "genus"
    },
    {
        "id": "523095",
        "parent_id": "481887",
        "name": "Aganacris velutina",
        "rank": "species"
    },
    {
        "id": "359051572",
        "parent_id": "523087",
        "name": "Vellea",
        "rank": "genus"
    },
    {
        "id": "316136618",
        "parent_id": "523087",
        "name": "Vellea",
        "rank": "genus"
    },
    {
        "id": "49515730",
        "parent_id": "523087",
        "name": "Vellea",
        "rank": "genus"
    },
    {
        "id": "523202",
        "parent_id": "48128",
        "name": "Steirodontini",
        "rank": "tribe"
    },
    {
        "id": "146641",
        "parent_id": "523202",
        "name": "Steirodon",
        "rank": "genus"
    },
    {
        "id": "767494",
        "parent_id": "146641",
        "name": "Peucestes",
        "rank": "subgenus"
    },
    {
        "id": "635229",
        "parent_id": "767494",
        "name": "Steirodon careovirgulatum",
        "rank": "species"
    },
    {
        "id": "247396",
        "parent_id": "523202",
        "name": "Stilpnochlora",
        "rank": "genus"
    },
    {
        "id": "48132",
        "parent_id": "48124",
        "name": "Pseudophyllinae",
        "rank": "subfamily"
    },
    {
        "id": "523085",
        "parent_id": "48132",
        "name": "Pleminiiti",
        "rank": "supertribe"
    },
    {
        "id": "523086",
        "parent_id": "523085",
        "name": "Pleminiini",
        "rank": "tribe"
    },
    {
        "id": "767113",
        "parent_id": "523086",
        "name": "Balboana",
        "rank": "genus"
    },
    {
        "id": "864837",
        "parent_id": "767113",
        "name": "Balboana tibialis",
        "rank": "species"
    },
    {
        "id": "47198",
        "parent_id": "184884",
        "name": "Phasmida",
        "rank": "order"
    },
    {
        "id": "569714",
        "parent_id": "47198",
        "name": "Verophasmatodea",
        "rank": "suborder"
    },
    {
        "id": "569716",
        "parent_id": "569714",
        "name": "Anareolatae",
        "rank": "infraorder"
    },
    {
        "id": "47320",
        "parent_id": "569716",
        "name": "Diapheromeridae",
        "rank": "family"
    },
    {
        "id": "569717",
        "parent_id": "569714",
        "name": "Areolatae",
        "rank": "infraorder"
    },
    {
        "id": "134120",
        "parent_id": "569717",
        "name": "Pseudophasmatoidea",
        "rank": "superfamily"
    },
    {
        "id": "134121",
        "parent_id": "134120",
        "name": "Pseudophasmatidae",
        "rank": "family"
    },
    {
        "id": "536387",
        "parent_id": "134121",
        "name": "Xerosomatinae",
        "rank": "subfamily"
    },
    {
        "id": "569751",
        "parent_id": "536387",
        "name": "Prexaspini",
        "rank": "tribe"
    },
    {
        "id": "565989",
        "parent_id": "569751",
        "name": "Metriophasma",
        "rank": "genus"
    },
    {
        "id": "47504",
        "parent_id": "184884",
        "name": "Plecoptera",
        "rank": "order"
    },
    {
        "id": "372838",
        "parent_id": "47504",
        "name": "Arctoperlaria",
        "rank": "suborder"
    },
    {
        "id": "570128",
        "parent_id": "372838",
        "name": "Systellognatha",
        "rank": "infraorder"
    },
    {
        "id": "123941",
        "parent_id": "570128",
        "name": "Perloidea",
        "rank": "superfamily"
    },
    {
        "id": "154347",
        "parent_id": "123941",
        "name": "Perlidae",
        "rank": "family"
    },
    {
        "id": "83187",
        "parent_id": "184884",
        "name": "Psocodea",
        "rank": "order"
    },
    {
        "id": "144300",
        "parent_id": "83187",
        "name": "Psocomorpha",
        "rank": "suborder"
    },
    {
        "id": "474468",
        "parent_id": "144300",
        "name": "Psocetae",
        "rank": "infraorder"
    },
    {
        "id": "120991",
        "parent_id": "474468",
        "name": "Psocidae",
        "rank": "family"
    },
    {
        "id": "714492",
        "parent_id": "120991",
        "name": "Thyrsophorinae",
        "rank": "subfamily"
    },
    {
        "id": "1304369",
        "parent_id": "714492",
        "name": "Thyrsophorus",
        "rank": "genus"
    },
    {
        "id": "372873",
        "parent_id": "83187",
        "name": "Troctomorpha",
        "rank": "suborder"
    },
    {
        "id": "714496",
        "parent_id": "372873",
        "name": "Nanopsocetae",
        "rank": "infraorder"
    },
    {
        "id": "152843",
        "parent_id": "714496",
        "name": "Phthiraptera",
        "rank": "parvorder"
    },
    {
        "id": "85502",
        "parent_id": "152843",
        "name": "Anoplura",
        "rank": "superfamily"
    },
    {
        "id": "47438",
        "parent_id": "85502",
        "name": "Pediculidae",
        "rank": "family"
    },
    {
        "id": "47437",
        "parent_id": "47438",
        "name": "Pediculus",
        "rank": "genus"
    },
    {
        "id": "321532",
        "parent_id": "47437",
        "name": "Pediculus humanus",
        "rank": "species"
    },
    {
        "id": "83201",
        "parent_id": "184884",
        "name": "Thysanoptera",
        "rank": "order"
    },
    {
        "id": "464109",
        "parent_id": "83201",
        "name": "Tubulifera",
        "rank": "suborder"
    },
    {
        "id": "143336",
        "parent_id": "464109",
        "name": "Phlaeothripidae",
        "rank": "family"
    },
    {
        "id": "62164",
        "parent_id": "184884",
        "name": "Trichoptera",
        "rank": "order"
    },
    {
        "id": "372846",
        "parent_id": "62164",
        "name": "Annulipalpia",
        "rank": "suborder"
    },
    {
        "id": "62165",
        "parent_id": "372846",
        "name": "Hydropsychoidea",
        "rank": "superfamily"
    },
    {
        "id": "62163",
        "parent_id": "62165",
        "name": "Hydropsychidae",
        "rank": "family"
    },
    {
        "id": "606874",
        "parent_id": "62163",
        "name": "Macronematinae",
        "rank": "subfamily"
    },
    {
        "id": "177510",
        "parent_id": "606874",
        "name": "Leptonema",
        "rank": "genus"
    },
    {
        "id": "986433",
        "parent_id": "62163",
        "name": "Smicrideinae",
        "rank": "subfamily"
    },
    {
        "id": "211506",
        "parent_id": "986433",
        "name": "Smicridea",
        "rank": "genus"
    },
    {
        "id": "372875",
        "parent_id": "62164",
        "name": "Integripalpia",
        "rank": "suborder"
    },
    {
        "id": "173238",
        "parent_id": "372875",
        "name": "Leptoceroidea",
        "rank": "superfamily"
    },
    {
        "id": "173239",
        "parent_id": "173238",
        "name": "Calamoceratidae",
        "rank": "family"
    },
    {
        "id": "85862",
        "parent_id": "173238",
        "name": "Leptoceridae",
        "rank": "family"
    },
    {
        "id": "176822",
        "parent_id": "85862",
        "name": "Nectopsyche",
        "rank": "genus"
    },
    {
        "id": "1024524",
        "parent_id": "176822",
        "name": "Nectopsyche gemmoides",
        "rank": "species"
    },
    {
        "id": "176700",
        "parent_id": "173238",
        "name": "Odontoceridae",
        "rank": "family"
    },
    {
        "id": "177142",
        "parent_id": "176700",
        "name": "Marilia",
        "rank": "genus"
    },
    {
        "id": "372842",
        "parent_id": "62164",
        "name": "Spicipalpia",
        "rank": "suborder"
    },
    {
        "id": "172830",
        "parent_id": "372842",
        "name": "Glossosomatoidea",
        "rank": "superfamily"
    },
    {
        "id": "172831",
        "parent_id": "172830",
        "name": "Glossosomatidae",
        "rank": "family"
    },
    {
        "id": "745778",
        "parent_id": "172831",
        "name": "Protoptilinae",
        "rank": "subfamily"
    },
    {
        "id": "144128",
        "parent_id": "47120",
        "name": "Myriapoda",
        "rank": "subphylum"
    },
    {
        "id": "49556",
        "parent_id": "144128",
        "name": "Chilopoda",
        "rank": "class"
    },
    {
        "id": "67662",
        "parent_id": "49556",
        "name": "Geophilomorpha",
        "rank": "order"
    },
    {
        "id": "53763",
        "parent_id": "49556",
        "name": "Scolopendromorpha",
        "rank": "order"
    },
    {
        "id": "53764",
        "parent_id": "53763",
        "name": "Scolopendridae",
        "rank": "family"
    },
    {
        "id": "911860",
        "parent_id": "53764",
        "name": "Scolopendrinae",
        "rank": "subfamily"
    },
    {
        "id": "53765",
        "parent_id": "911860",
        "name": "Scolopendra",
        "rank": "genus"
    },
    {
        "id": "734768",
        "parent_id": "53765",
        "name": "Scolopendra angulata",
        "rank": "species"
    },
    {
        "id": "123664",
        "parent_id": "53763",
        "name": "Scolopocryptopidae",
        "rank": "family"
    },
    {
        "id": "123665",
        "parent_id": "123664",
        "name": "Scolopocryptops",
        "rank": "genus"
    },
    {
        "id": "47735",
        "parent_id": "144128",
        "name": "Diplopoda",
        "rank": "class"
    },
    {
        "id": "551278",
        "parent_id": "47735",
        "name": "Chilognatha",
        "rank": "subclass"
    },
    {
        "id": "372763",
        "parent_id": "551278",
        "name": "Helminthomorpha",
        "rank": "infraclass"
    },
    {
        "id": "997267",
        "parent_id": "372763",
        "name": "Eugnatha",
        "rank": "subterclass"
    },
    {
        "id": "372724",
        "parent_id": "997267",
        "name": "Juliformia",
        "rank": "superorder"
    },
    {
        "id": "51603",
        "parent_id": "372724",
        "name": "Spirobolida",
        "rank": "order"
    },
    {
        "id": "997641",
        "parent_id": "51603",
        "name": "Trigoniulidea",
        "rank": "suborder"
    },
    {
        "id": "126886",
        "parent_id": "997641",
        "name": "Pachybolidae",
        "rank": "family"
    },
    {
        "id": "415375348",
        "parent_id": "126886",
        "name": "Leptogoniulus",
        "rank": "genus"
    },
    {
        "id": "336286189",
        "parent_id": "126886",
        "name": "Leptogoniulus",
        "rank": "genus"
    },
    {
        "id": "276232145",
        "parent_id": "126886",
        "name": "Leptogoniulus",
        "rank": "genus"
    },
    {
        "id": "372784",
        "parent_id": "997267",
        "name": "Merocheta",
        "rank": "superorder"
    },
    {
        "id": "47734",
        "parent_id": "372784",
        "name": "Polydesmida",
        "rank": "order"
    },
    {
        "id": "841264",
        "parent_id": "47734",
        "name": "Leptodesmidea",
        "rank": "suborder"
    },
    {
        "id": "841267",
        "parent_id": "841264",
        "name": "Chelodesmoidea",
        "rank": "superfamily"
    },
    {
        "id": "83054",
        "parent_id": "841267",
        "name": "Chelodesmidae",
        "rank": "family"
    },
    {
        "id": "998060",
        "parent_id": "83054",
        "name": "Chelodesminae",
        "rank": "subfamily"
    },
    {
        "id": "841268",
        "parent_id": "841264",
        "name": "Platyrhacoidea",
        "rank": "superfamily"
    },
    {
        "id": "128045",
        "parent_id": "841268",
        "name": "Platyrhacidae",
        "rank": "family"
    },
    {
        "id": "998313",
        "parent_id": "128045",
        "name": "Barydesminae",
        "rank": "subfamily"
    },
    {
        "id": "322967",
        "parent_id": "998313",
        "name": "Barydesmus",
        "rank": "genus"
    },
    {
        "id": "998323",
        "parent_id": "128045",
        "name": "Psammodesminae",
        "rank": "subfamily"
    },
    {
        "id": "359899",
        "parent_id": "998323",
        "name": "Psammodesmus",
        "rank": "genus"
    },
    {
        "id": "2",
        "parent_id": "1",
        "name": "Chordata",
        "rank": "phylum"
    },
    {
        "id": "355675",
        "parent_id": "2",
        "name": "Vertebrata",
        "rank": "subphylum"
    },
    {
        "id": "47178",
        "parent_id": "355675",
        "name": "Actinopterygii",
        "rank": "class"
    },
    {
        "id": "1632273",
        "parent_id": "47178",
        "name": "Acanthomorpha",
        "rank": "superorder"
    },
    {
        "id": "1303736",
        "parent_id": "1632273",
        "name": "Cichliformes",
        "rank": "order"
    },
    {
        "id": "54196",
        "parent_id": "1303736",
        "name": "Cichlidae",
        "rank": "family"
    },
    {
        "id": "567544",
        "parent_id": "54196",
        "name": "Cichlinae",
        "rank": "subfamily"
    },
    {
        "id": "86466",
        "parent_id": "567544",
        "name": "Andinoacara",
        "rank": "genus"
    },
    {
        "id": "611194",
        "parent_id": "86466",
        "name": "Andinoacara blombergi",
        "rank": "species"
    },
    {
        "id": "556067",
        "parent_id": "86466",
        "name": "Andinoacara rivulatus",
        "rank": "species"
    },
    {
        "id": "503896",
        "parent_id": "54196",
        "name": "Pseudocrenilabrinae",
        "rank": "subfamily"
    },
    {
        "id": "90511",
        "parent_id": "503896",
        "name": "Oreochromis",
        "rank": "genus"
    },
    {
        "id": "1303739",
        "parent_id": "1632273",
        "name": "Scombriformes",
        "rank": "order"
    },
    {
        "id": "1303746",
        "parent_id": "1303739",
        "name": "Scombroidei",
        "rank": "suborder"
    },
    {
        "id": "47266",
        "parent_id": "1303746",
        "name": "Scombridae",
        "rank": "family"
    },
    {
        "id": "788501",
        "parent_id": "47266",
        "name": "Scombrinae",
        "rank": "subfamily"
    },
    {
        "id": "56939",
        "parent_id": "788501",
        "name": "Katsuwonus",
        "rank": "genus"
    },
    {
        "id": "56943",
        "parent_id": "56939",
        "name": "Katsuwonus pelamis",
        "rank": "species"
    },
    {
        "id": "1543570",
        "parent_id": "47178",
        "name": "Ostariophysi",
        "rank": "superorder"
    },
    {
        "id": "47388",
        "parent_id": "1543570",
        "name": "Characiformes",
        "rank": "order"
    },
    {
        "id": "1303576",
        "parent_id": "47388",
        "name": "Characoidei",
        "rank": "suborder"
    },
    {
        "id": "513668",
        "parent_id": "1303576",
        "name": "Bryconidae",
        "rank": "family"
    },
    {
        "id": "788670",
        "parent_id": "513668",
        "name": "Bryconinae",
        "rank": "subfamily"
    },
    {
        "id": "87107",
        "parent_id": "788670",
        "name": "Brycon",
        "rank": "genus"
    },
    {
        "id": "49216",
        "parent_id": "1543570",
        "name": "Cypriniformes",
        "rank": "order"
    },
    {
        "id": "1303592",
        "parent_id": "49216",
        "name": "Cyprinoidei",
        "rank": "suborder"
    },
    {
        "id": "49609",
        "parent_id": "1303592",
        "name": "Cyprinidae",
        "rank": "family"
    },
    {
        "id": "607661",
        "parent_id": "49609",
        "name": "Cyprininae",
        "rank": "subfamily"
    },
    {
        "id": "58617",
        "parent_id": "607661",
        "name": "Carassius",
        "rank": "genus"
    },
    {
        "id": "58612",
        "parent_id": "58617",
        "name": "Carassius auratus",
        "rank": "species"
    },
    {
        "id": "49175",
        "parent_id": "1543570",
        "name": "Siluriformes",
        "rank": "order"
    },
    {
        "id": "1303577",
        "parent_id": "49175",
        "name": "Loricarioidei",
        "rank": "suborder"
    },
    {
        "id": "85876",
        "parent_id": "1303577",
        "name": "Loricariidae",
        "rank": "family"
    },
    {
        "id": "788573",
        "parent_id": "85876",
        "name": "Hypostominae",
        "rank": "subfamily"
    },
    {
        "id": "87340",
        "parent_id": "788573",
        "name": "Chaetostoma",
        "rank": "genus"
    },
    {
        "id": "616185",
        "parent_id": "87340",
        "name": "Chaetostoma bifurcum",
        "rank": "species"
    },
    {
        "id": "86113",
        "parent_id": "1303577",
        "name": "Trichomycteridae",
        "rank": "family"
    },
    {
        "id": "20978",
        "parent_id": "355675",
        "name": "Amphibia",
        "rank": "class"
    },
    {
        "id": "20979",
        "parent_id": "20978",
        "name": "Anura",
        "rank": "order"
    },
    {
        "id": "787530",
        "parent_id": "20979",
        "name": "Brachycephaloidea",
        "rank": "superfamily"
    },
    {
        "id": "1628224",
        "parent_id": "787530",
        "name": "Craugastoridae",
        "rank": "family"
    },
    {
        "id": "1281789",
        "parent_id": "1628224",
        "name": "Pristimantinae",
        "rank": "subfamily"
    },
    {
        "id": "365266694",
        "parent_id": "1281789",
        "name": "Pristimantis",
        "rank": "genus"
    },
    {
        "id": "19620714",
        "parent_id": "1281789",
        "name": "Pristimantis",
        "rank": "genus"
    },
    {
        "id": "56175868",
        "parent_id": "1281789",
        "name": "Pristimantis achatinus",
        "rank": "species"
    },
    {
        "id": "1702532",
        "parent_id": "1281789",
        "name": "Pristimantis milpe",
        "rank": "species"
    },
    {
        "id": "40591381",
        "parent_id": "1281789",
        "name": "Pristimantis achatinus",
        "rank": "species"
    },
    {
        "id": "343379899",
        "parent_id": "1281789",
        "name": "Pristimantis achatinus",
        "rank": "species"
    },
    {
        "id": "16033315",
        "parent_id": "1281789",
        "name": "Pristimantis parvillus",
        "rank": "species"
    },
    {
        "id": "21359",
        "parent_id": "20979",
        "name": "Bufonidae",
        "rank": "family"
    },
    {
        "id": "64817",
        "parent_id": "21359",
        "name": "Rhaebo",
        "rank": "genus"
    },
    {
        "id": "67078",
        "parent_id": "64817",
        "name": "Rhaebo haematiticus",
        "rank": "species"
    },
    {
        "id": "64819",
        "parent_id": "21359",
        "name": "Rhinella",
        "rank": "genus"
    },
    {
        "id": "1541106",
        "parent_id": "64819",
        "name": "Rhinella bella",
        "rank": "species"
    },
    {
        "id": "713809",
        "parent_id": "20979",
        "name": "Dendrobatoidea",
        "rank": "superfamily"
    },
    {
        "id": "20980",
        "parent_id": "713809",
        "name": "Dendrobatidae",
        "rank": "family"
    },
    {
        "id": "787559",
        "parent_id": "20980",
        "name": "Hyloxalinae",
        "rank": "subfamily"
    },
    {
        "id": "64784",
        "parent_id": "787559",
        "name": "Hyloxalus",
        "rank": "genus"
    },
    {
        "id": "65694",
        "parent_id": "64784",
        "name": "Hyloxalus infraguttatus",
        "rank": "species"
    },
    {
        "id": "1658175",
        "parent_id": "20979",
        "name": "Hylidae",
        "rank": "family"
    },
    {
        "id": "316356763",
        "parent_id": "1658175",
        "name": "Boana",
        "rank": "genus"
    },
    {
        "id": "413282791",
        "parent_id": "1658175",
        "name": "Boana",
        "rank": "genus"
    },
    {
        "id": "311595162",
        "parent_id": "1658175",
        "name": "Boana",
        "rank": "genus"
    },
    {
        "id": "309105668",
        "parent_id": "1658175",
        "name": "Boana",
        "rank": "genus"
    },
    {
        "id": "67688631",
        "parent_id": "1658175",
        "name": "Boana pellucens",
        "rank": "species"
    },
    {
        "id": "278278594",
        "parent_id": "1658175",
        "name": "Boana pellucens",
        "rank": "species"
    },
    {
        "id": "283045918",
        "parent_id": "1658175",
        "name": "Boana pellucens",
        "rank": "species"
    },
    {
        "id": "347509917",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "341746842",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "338390617",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "338389991",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "335674447",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "276828377",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "267145904",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "267143056",
        "parent_id": "1658175",
        "name": "Boana rosenbergi",
        "rank": "species"
    },
    {
        "id": "267143524",
        "parent_id": "1658175",
        "name": "Scinax",
        "rank": "genus"
    },
    {
        "id": "267144583",
        "parent_id": "1658175",
        "name": "Scinax",
        "rank": "genus"
    },
    {
        "id": "267144225",
        "parent_id": "1658175",
        "name": "Scinax",
        "rank": "genus"
    },
    {
        "id": "335677070",
        "parent_id": "1658175",
        "name": "Scinax quinquefasciatus",
        "rank": "species"
    },
    {
        "id": "282765938",
        "parent_id": "1658175",
        "name": "Scinax quinquefasciatus",
        "rank": "species"
    },
    {
        "id": "267143680",
        "parent_id": "1658175",
        "name": "Scinax quinquefasciatus",
        "rank": "species"
    },
    {
        "id": "17103102",
        "parent_id": "1658175",
        "name": "Scinax quinquefasciatus",
        "rank": "species"
    },
    {
        "id": "24247",
        "parent_id": "1658175",
        "name": "Trachycephalus",
        "rank": "genus"
    },
    {
        "id": "24250",
        "parent_id": "24247",
        "name": "Trachycephalus jordani",
        "rank": "species"
    },
    {
        "id": "22085",
        "parent_id": "20979",
        "name": "Leptodactylidae",
        "rank": "family"
    },
    {
        "id": "787574",
        "parent_id": "22085",
        "name": "Leptodactylinae",
        "rank": "subfamily"
    },
    {
        "id": "22923",
        "parent_id": "787574",
        "name": "Leptodactylus",
        "rank": "genus"
    },
    {
        "id": "27880",
        "parent_id": "20978",
        "name": "Gymnophiona",
        "rank": "order"
    },
    {
        "id": "27882",
        "parent_id": "27880",
        "name": "Caeciliidae",
        "rank": "family"
    },
    {
        "id": "42478911",
        "parent_id": "27882",
        "name": "Caecilia tesoro",
        "rank": "species"
    },
    {
        "id": "3",
        "parent_id": "355675",
        "name": "Aves",
        "rank": "class"
    },
    {
        "id": "71261",
        "parent_id": "3",
        "name": "Accipitriformes",
        "rank": "order"
    },
    {
        "id": "5067",
        "parent_id": "71261",
        "name": "Accipitridae",
        "rank": "family"
    },
    {
        "id": "1542783",
        "parent_id": "5067",
        "name": "Buteoninae",
        "rank": "subfamily"
    },
    {
        "id": "57417011",
        "parent_id": "1542783",
        "name": "Rupornis magnirostris",
        "rank": "species"
    },
    {
        "id": "56048037",
        "parent_id": "1542783",
        "name": "Rupornis magnirostris",
        "rank": "species"
    },
    {
        "id": "1541531",
        "parent_id": "5067",
        "name": "Perninae",
        "rank": "subfamily"
    },
    {
        "id": "5328",
        "parent_id": "1541531",
        "name": "Chondrohierax",
        "rank": "genus"
    },
    {
        "id": "5329",
        "parent_id": "5328",
        "name": "Chondrohierax uncinatus",
        "rank": "species"
    },
    {
        "id": "6888",
        "parent_id": "3",
        "name": "Anseriformes",
        "rank": "order"
    },
    {
        "id": "6912",
        "parent_id": "6888",
        "name": "Anatidae",
        "rank": "family"
    },
    {
        "id": "6922",
        "parent_id": "6912",
        "name": "Anas",
        "rank": "genus"
    },
    {
        "id": "6930",
        "parent_id": "6922",
        "name": "Anas platyrhynchos",
        "rank": "species"
    },
    {
        "id": "236935",
        "parent_id": "6930",
        "name": "Anas platyrhynchos domesticus",
        "rank": "variety"
    },
    {
        "id": "7118",
        "parent_id": "6912",
        "name": "Cairina",
        "rank": "genus"
    },
    {
        "id": "7120",
        "parent_id": "7118",
        "name": "Cairina moschata",
        "rank": "species"
    },
    {
        "id": "1583761",
        "parent_id": "3",
        "name": "Apodiformes",
        "rank": "order"
    },
    {
        "id": "5562",
        "parent_id": "1583761",
        "name": "Trochilidae",
        "rank": "family"
    },
    {
        "id": "67573",
        "parent_id": "3",
        "name": "Caprimulgiformes",
        "rank": "order"
    },
    {
        "id": "19376",
        "parent_id": "67573",
        "name": "Caprimulgidae",
        "rank": "family"
    },
    {
        "id": "324238772",
        "parent_id": "19376",
        "name": "Nyctidromus",
        "rank": "genus"
    },
    {
        "id": "384488367",
        "parent_id": "19376",
        "name": "Nyctidromus",
        "rank": "genus"
    },
    {
        "id": "559244",
        "parent_id": "3",
        "name": "Cathartiformes",
        "rank": "order"
    },
    {
        "id": "71306",
        "parent_id": "559244",
        "name": "Cathartidae",
        "rank": "family"
    },
    {
        "id": "42860303",
        "parent_id": "71306",
        "name": "Coragyps atratus",
        "rank": "species"
    },
    {
        "id": "402000115",
        "parent_id": "71306",
        "name": "Coragyps atratus",
        "rank": "species"
    },
    {
        "id": "2708",
        "parent_id": "3",
        "name": "Columbiformes",
        "rank": "order"
    },
    {
        "id": "2715",
        "parent_id": "2708",
        "name": "Columbidae",
        "rank": "family"
    },
    {
        "id": "3000",
        "parent_id": "2715",
        "name": "Columba",
        "rank": "genus"
    },
    {
        "id": "3017",
        "parent_id": "3000",
        "name": "Columba livia",
        "rank": "species"
    },
    {
        "id": "122767",
        "parent_id": "3017",
        "name": "Columba livia domestica",
        "rank": "variety"
    },
    {
        "id": "3543",
        "parent_id": "2715",
        "name": "Columbina",
        "rank": "genus"
    },
    {
        "id": "3580",
        "parent_id": "3543",
        "name": "Columbina talpacoti",
        "rank": "species"
    },
    {
        "id": "3267",
        "parent_id": "2715",
        "name": "Leptotila",
        "rank": "genus"
    },
    {
        "id": "3078",
        "parent_id": "2715",
        "name": "Patagioenas",
        "rank": "genus"
    },
    {
        "id": "3095",
        "parent_id": "3078",
        "name": "Patagioenas subvinacea",
        "rank": "species"
    },
    {
        "id": "3438",
        "parent_id": "2715",
        "name": "Zenaida",
        "rank": "genus"
    },
    {
        "id": "3439",
        "parent_id": "3438",
        "name": "Zenaida auriculata",
        "rank": "species"
    },
    {
        "id": "2114",
        "parent_id": "3",
        "name": "Coraciiformes",
        "rank": "order"
    },
    {
        "id": "2314",
        "parent_id": "2114",
        "name": "Alcedinidae",
        "rank": "family"
    },
    {
        "id": "1542374",
        "parent_id": "2314",
        "name": "Cerylinae",
        "rank": "subfamily"
    },
    {
        "id": "2668",
        "parent_id": "1542374",
        "name": "Chloroceryle",
        "rank": "genus"
    },
    {
        "id": "2669",
        "parent_id": "2668",
        "name": "Chloroceryle americana",
        "rank": "species"
    },
    {
        "id": "2122",
        "parent_id": "2114",
        "name": "Momotidae",
        "rank": "family"
    },
    {
        "id": "36039619",
        "parent_id": "2122",
        "name": "Momotus subrufescens",
        "rank": "species"
    },
    {
        "id": "1623",
        "parent_id": "3",
        "name": "Cuculiformes",
        "rank": "order"
    },
    {
        "id": "1627",
        "parent_id": "1623",
        "name": "Cuculidae",
        "rank": "family"
    },
    {
        "id": "1541350",
        "parent_id": "1627",
        "name": "Crotophaginae",
        "rank": "subfamily"
    },
    {
        "id": "1969",
        "parent_id": "1541350",
        "name": "Crotophaga",
        "rank": "genus"
    },
    {
        "id": "1971",
        "parent_id": "1969",
        "name": "Crotophaga ani",
        "rank": "species"
    },
    {
        "id": "1541355",
        "parent_id": "1627",
        "name": "Cuculinae",
        "rank": "subfamily"
    },
    {
        "id": "1757",
        "parent_id": "1541355",
        "name": "Piaya",
        "rank": "genus"
    },
    {
        "id": "1758",
        "parent_id": "1757",
        "name": "Piaya cayana",
        "rank": "species"
    },
    {
        "id": "1541351",
        "parent_id": "1627",
        "name": "Neomorphinae",
        "rank": "subfamily"
    },
    {
        "id": "1988",
        "parent_id": "1541351",
        "name": "Tapera",
        "rank": "genus"
    },
    {
        "id": "1989",
        "parent_id": "1988",
        "name": "Tapera naevia",
        "rank": "species"
    },
    {
        "id": "67570",
        "parent_id": "3",
        "name": "Falconiformes",
        "rank": "order"
    },
    {
        "id": "4637",
        "parent_id": "67570",
        "name": "Falconidae",
        "rank": "family"
    },
    {
        "id": "4638",
        "parent_id": "4637",
        "name": "Falco",
        "rank": "genus"
    },
    {
        "id": "4664",
        "parent_id": "4638",
        "name": "Falco rufigularis",
        "rank": "species"
    },
    {
        "id": "4718",
        "parent_id": "4637",
        "name": "Herpetotheres",
        "rank": "genus"
    },
    {
        "id": "4719",
        "parent_id": "4718",
        "name": "Herpetotheres cachinnans",
        "rank": "species"
    },
    {
        "id": "573",
        "parent_id": "3",
        "name": "Galliformes",
        "rank": "order"
    },
    {
        "id": "2043",
        "parent_id": "573",
        "name": "Cracidae",
        "rank": "family"
    },
    {
        "id": "2078",
        "parent_id": "2043",
        "name": "Ortalis",
        "rank": "genus"
    },
    {
        "id": "2086",
        "parent_id": "2078",
        "name": "Ortalis erythroptera",
        "rank": "species"
    },
    {
        "id": "1426",
        "parent_id": "573",
        "name": "Numididae",
        "rank": "family"
    },
    {
        "id": "1427",
        "parent_id": "1426",
        "name": "Numida",
        "rank": "genus"
    },
    {
        "id": "1428",
        "parent_id": "1427",
        "name": "Numida meleagris",
        "rank": "species"
    },
    {
        "id": "524795",
        "parent_id": "1428",
        "name": "Numida meleagris domesticus",
        "rank": "variety"
    },
    {
        "id": "574",
        "parent_id": "573",
        "name": "Phasianidae",
        "rank": "family"
    },
    {
        "id": "879",
        "parent_id": "574",
        "name": "Gallus",
        "rank": "genus"
    },
    {
        "id": "882",
        "parent_id": "879",
        "name": "Gallus gallus",
        "rank": "species"
    },
    {
        "id": "505478",
        "parent_id": "882",
        "name": "Gallus gallus domesticus",
        "rank": "variety"
    },
    {
        "id": "905",
        "parent_id": "574",
        "name": "Meleagris",
        "rank": "genus"
    },
    {
        "id": "906",
        "parent_id": "905",
        "name": "Meleagris gallopavo",
        "rank": "species"
    },
    {
        "id": "524794",
        "parent_id": "906",
        "name": "Meleagris gallopavo domesticus",
        "rank": "variety"
    },
    {
        "id": "4",
        "parent_id": "3",
        "name": "Gruiformes",
        "rank": "order"
    },
    {
        "id": "5",
        "parent_id": "4",
        "name": "Aramidae",
        "rank": "family"
    },
    {
        "id": "6",
        "parent_id": "5",
        "name": "Aramus",
        "rank": "genus"
    },
    {
        "id": "7",
        "parent_id": "6",
        "name": "Aramus guarauna",
        "rank": "species"
    },
    {
        "id": "154",
        "parent_id": "4",
        "name": "Rallidae",
        "rank": "family"
    },
    {
        "id": "502",
        "parent_id": "154",
        "name": "Porphyrio",
        "rank": "genus"
    },
    {
        "id": "519",
        "parent_id": "502",
        "name": "Porphyrio martinica",
        "rank": "species"
    },
    {
        "id": "7251",
        "parent_id": "3",
        "name": "Passeriformes",
        "rank": "order"
    },
    {
        "id": "7823",
        "parent_id": "7251",
        "name": "Corvidae",
        "rank": "family"
    },
    {
        "id": "9079",
        "parent_id": "7251",
        "name": "Fringillidae",
        "rank": "family"
    },
    {
        "id": "9283",
        "parent_id": "9079",
        "name": "Euphonia",
        "rank": "genus"
    },
    {
        "id": "9308",
        "parent_id": "9283",
        "name": "Euphonia laniirostris",
        "rank": "species"
    },
    {
        "id": "144410",
        "parent_id": "9079",
        "name": "Spinus",
        "rank": "genus"
    },
    {
        "id": "145313",
        "parent_id": "144410",
        "name": "Spinus xanthogastrus",
        "rank": "species"
    },
    {
        "id": "10732",
        "parent_id": "7251",
        "name": "Furnariidae",
        "rank": "family"
    },
    {
        "id": "559713",
        "parent_id": "10732",
        "name": "Dendrocolaptinae",
        "rank": "subfamily"
    },
    {
        "id": "11552",
        "parent_id": "559713",
        "name": "Lepidocolaptes",
        "rank": "genus"
    },
    {
        "id": "11553",
        "parent_id": "11552",
        "name": "Lepidocolaptes souleyetii",
        "rank": "species"
    },
    {
        "id": "559715",
        "parent_id": "10732",
        "name": "Furnariinae",
        "rank": "subfamily"
    },
    {
        "id": "11270",
        "parent_id": "559715",
        "name": "Furnarius",
        "rank": "genus"
    },
    {
        "id": "1507412",
        "parent_id": "11270",
        "name": "Furnarius cinnamomeus",
        "rank": "species"
    },
    {
        "id": "11853",
        "parent_id": "7251",
        "name": "Hirundinidae",
        "rank": "family"
    },
    {
        "id": "979618",
        "parent_id": "11853",
        "name": "Petrochelidon",
        "rank": "genus"
    },
    {
        "id": "62557",
        "parent_id": "979618",
        "name": "Petrochelidon rufocollaris",
        "rank": "species"
    },
    {
        "id": "68827",
        "parent_id": "11853",
        "name": "Pygochelidon",
        "rank": "genus"
    },
    {
        "id": "68826",
        "parent_id": "68827",
        "name": "Pygochelidon cyanoleuca",
        "rank": "species"
    },
    {
        "id": "11989",
        "parent_id": "7251",
        "name": "Icteridae",
        "rank": "family"
    },
    {
        "id": "9999",
        "parent_id": "11989",
        "name": "Dives",
        "rank": "genus"
    },
    {
        "id": "509028",
        "parent_id": "9999",
        "name": "Dives warczewiczi",
        "rank": "species"
    },
    {
        "id": "9315",
        "parent_id": "11989",
        "name": "Icterus",
        "rank": "genus"
    },
    {
        "id": "9350",
        "parent_id": "9315",
        "name": "Icterus mesomelas",
        "rank": "species"
    },
    {
        "id": "10124",
        "parent_id": "11989",
        "name": "Psarocolius",
        "rank": "genus"
    },
    {
        "id": "10125",
        "parent_id": "10124",
        "name": "Psarocolius wagleri",
        "rank": "species"
    },
    {
        "id": "559248",
        "parent_id": "7251",
        "name": "Passerellidae",
        "rank": "family"
    },
    {
        "id": "9175",
        "parent_id": "559248",
        "name": "Zonotrichia",
        "rank": "genus"
    },
    {
        "id": "9183",
        "parent_id": "9175",
        "name": "Zonotrichia capensis",
        "rank": "species"
    },
    {
        "id": "71369",
        "parent_id": "7251",
        "name": "Thraupidae",
        "rank": "family"
    },
    {
        "id": "10198",
        "parent_id": "71369",
        "name": "Coereba",
        "rank": "genus"
    },
    {
        "id": "10199",
        "parent_id": "10198",
        "name": "Coereba flaveola",
        "rank": "species"
    },
    {
        "id": "10052",
        "parent_id": "71369",
        "name": "Ramphocelus",
        "rank": "genus"
    },
    {
        "id": "10058",
        "parent_id": "10052",
        "name": "Ramphocelus flammigerus",
        "rank": "species"
    },
    {
        "id": "202297",
        "parent_id": "10058",
        "name": "Ramphocelus flammigerus icteronotus",
        "rank": "subspecies"
    },
    {
        "id": "9862",
        "parent_id": "71369",
        "name": "Sicalis",
        "rank": "genus"
    },
    {
        "id": "9864",
        "parent_id": "9862",
        "name": "Sicalis flaveola",
        "rank": "species"
    },
    {
        "id": "9483",
        "parent_id": "71369",
        "name": "Sporophila",
        "rank": "genus"
    },
    {
        "id": "54980",
        "parent_id": "9483",
        "name": "Sporophila corvina",
        "rank": "species"
    },
    {
        "id": "367681",
        "parent_id": "9483",
        "name": "Sporophila funerea",
        "rank": "species"
    },
    {
        "id": "9515",
        "parent_id": "9483",
        "name": "Sporophila nigricollis",
        "rank": "species"
    },
    {
        "id": "979961",
        "parent_id": "71369",
        "name": "Stilpnia",
        "rank": "genus"
    },
    {
        "id": "979976",
        "parent_id": "979961",
        "name": "Stilpnia cyanicollis",
        "rank": "species"
    },
    {
        "id": "10292",
        "parent_id": "71369",
        "name": "Thraupis",
        "rank": "genus"
    },
    {
        "id": "10295",
        "parent_id": "10292",
        "name": "Thraupis episcopus",
        "rank": "species"
    },
    {
        "id": "10297",
        "parent_id": "10292",
        "name": "Thraupis palmarum",
        "rank": "species"
    },
    {
        "id": "10287",
        "parent_id": "71369",
        "name": "Volatinia",
        "rank": "genus"
    },
    {
        "id": "10288",
        "parent_id": "10287",
        "name": "Volatinia jacarina",
        "rank": "species"
    },
    {
        "id": "15964",
        "parent_id": "7251",
        "name": "Troglodytidae",
        "rank": "family"
    },
    {
        "id": "349421284",
        "parent_id": "15964",
        "name": "Troglodytes",
        "rank": "genus"
    },
    {
        "id": "38968154",
        "parent_id": "15964",
        "name": "Troglodytes musculus",
        "rank": "species"
    },
    {
        "id": "15977",
        "parent_id": "7251",
        "name": "Turdidae",
        "rank": "family"
    },
    {
        "id": "12705",
        "parent_id": "15977",
        "name": "Turdus",
        "rank": "genus"
    },
    {
        "id": "980017",
        "parent_id": "7251",
        "name": "Tyrannidae",
        "rank": "family"
    },
    {
        "id": "42861643",
        "parent_id": "980017",
        "name": "Fluvicola nengeta atripennis",
        "rank": "subspecies"
    },
    {
        "id": "16829",
        "parent_id": "980017",
        "name": "Myiozetetes",
        "rank": "genus"
    },
    {
        "id": "16842",
        "parent_id": "16829",
        "name": "Myiozetetes similis",
        "rank": "species"
    },
    {
        "id": "67566",
        "parent_id": "3",
        "name": "Pelecaniformes",
        "rank": "order"
    },
    {
        "id": "4929",
        "parent_id": "67566",
        "name": "Ardeidae",
        "rank": "family"
    },
    {
        "id": "597395",
        "parent_id": "4929",
        "name": "Ardeinae",
        "rank": "subfamily"
    },
    {
        "id": "4950",
        "parent_id": "597395",
        "name": "Ardea",
        "rank": "genus"
    },
    {
        "id": "144455",
        "parent_id": "4950",
        "name": "Ardea alba",
        "rank": "species"
    },
    {
        "id": "5019",
        "parent_id": "597395",
        "name": "Butorides",
        "rank": "genus"
    },
    {
        "id": "62528",
        "parent_id": "5019",
        "name": "Butorides striata",
        "rank": "species"
    },
    {
        "id": "4933",
        "parent_id": "597395",
        "name": "Egretta",
        "rank": "genus"
    },
    {
        "id": "4937",
        "parent_id": "4933",
        "name": "Egretta caerulea",
        "rank": "species"
    },
    {
        "id": "1008364",
        "parent_id": "4929",
        "name": "Tigriornithinae",
        "rank": "subfamily"
    },
    {
        "id": "5047",
        "parent_id": "1008364",
        "name": "Tigrisoma",
        "rank": "genus"
    },
    {
        "id": "5048",
        "parent_id": "5047",
        "name": "Tigrisoma lineatum",
        "rank": "species"
    },
    {
        "id": "17550",
        "parent_id": "3",
        "name": "Piciformes",
        "rank": "order"
    },
    {
        "id": "17599",
        "parent_id": "17550",
        "name": "Picidae",
        "rank": "family"
    },
    {
        "id": "1653299",
        "parent_id": "17599",
        "name": "Picinae",
        "rank": "subfamily"
    },
    {
        "id": "1653311",
        "parent_id": "1653299",
        "name": "Melanerpini",
        "rank": "tribe"
    },
    {
        "id": "18158",
        "parent_id": "1653311",
        "name": "Melanerpes",
        "rank": "genus"
    },
    {
        "id": "18181",
        "parent_id": "18158",
        "name": "Melanerpes pucherani",
        "rank": "species"
    },
    {
        "id": "1653312",
        "parent_id": "1653299",
        "name": "Picini",
        "rank": "tribe"
    },
    {
        "id": "17834",
        "parent_id": "1653312",
        "name": "Dryocopus",
        "rank": "genus"
    },
    {
        "id": "17858",
        "parent_id": "17834",
        "name": "Dryocopus lineatus",
        "rank": "species"
    },
    {
        "id": "603940",
        "parent_id": "17858",
        "name": "Dryocopus lineatus fuscipennis",
        "rank": "subspecies"
    },
    {
        "id": "18485",
        "parent_id": "17550",
        "name": "Ramphastidae",
        "rank": "family"
    },
    {
        "id": "18792",
        "parent_id": "18485",
        "name": "Ramphastos",
        "rank": "genus"
    },
    {
        "id": "339907",
        "parent_id": "18792",
        "name": "Ramphastos ambiguus",
        "rank": "species"
    },
    {
        "id": "509433",
        "parent_id": "339907",
        "name": "Ramphastos ambiguus swainsonii",
        "rank": "subspecies"
    },
    {
        "id": "18874",
        "parent_id": "3",
        "name": "Psittaciformes",
        "rank": "order"
    },
    {
        "id": "18875",
        "parent_id": "18874",
        "name": "Psittacidae",
        "rank": "family"
    },
    {
        "id": "19062",
        "parent_id": "18875",
        "name": "Forpus",
        "rank": "genus"
    },
    {
        "id": "19066",
        "parent_id": "19062",
        "name": "Forpus coelestis",
        "rank": "species"
    },
    {
        "id": "283827115",
        "parent_id": "18875",
        "name": "Pionus chalcopterus",
        "rank": "species"
    },
    {
        "id": "357544861",
        "parent_id": "18875",
        "name": "Pionus chalcopterus",
        "rank": "species"
    },
    {
        "id": "367567",
        "parent_id": "18875",
        "name": "Psittacara",
        "rank": "genus"
    },
    {
        "id": "367572",
        "parent_id": "367567",
        "name": "Psittacara erythrogenys",
        "rank": "species"
    },
    {
        "id": "71268",
        "parent_id": "3",
        "name": "Suliformes",
        "rank": "order"
    },
    {
        "id": "4262",
        "parent_id": "71268",
        "name": "Phalacrocoracidae",
        "rank": "family"
    },
    {
        "id": "20715",
        "parent_id": "3",
        "name": "Trogoniformes",
        "rank": "order"
    },
    {
        "id": "20716",
        "parent_id": "20715",
        "name": "Trogonidae",
        "rank": "family"
    },
    {
        "id": "348588602",
        "parent_id": "20716",
        "name": "Trogon",
        "rank": "genus"
    },
    {
        "id": "57069210",
        "parent_id": "20716",
        "name": "Trogon mesurus",
        "rank": "species"
    },
    {
        "id": "40151",
        "parent_id": "355675",
        "name": "Mammalia",
        "rank": "class"
    },
    {
        "id": "848317",
        "parent_id": "40151",
        "name": "Theria",
        "rank": "subclass"
    },
    {
        "id": "848319",
        "parent_id": "848317",
        "name": "Marsupialia",
        "rank": "infraclass"
    },
    {
        "id": "42540",
        "parent_id": "848319",
        "name": "Didelphimorphia",
        "rank": "order"
    },
    {
        "id": "42541",
        "parent_id": "42540",
        "name": "Didelphidae",
        "rank": "family"
    },
    {
        "id": "846207",
        "parent_id": "42541",
        "name": "Caluromyinae",
        "rank": "subfamily"
    },
    {
        "id": "42542",
        "parent_id": "846207",
        "name": "Caluromys",
        "rank": "genus"
    },
    {
        "id": "1431547",
        "parent_id": "42542",
        "name": "Mallodelphys",
        "rank": "subgenus"
    },
    {
        "id": "42550",
        "parent_id": "1431547",
        "name": "Caluromys derbianus",
        "rank": "species"
    },
    {
        "id": "846215",
        "parent_id": "42541",
        "name": "Didelphinae",
        "rank": "subfamily"
    },
    {
        "id": "846338",
        "parent_id": "846215",
        "name": "Didelphini",
        "rank": "tribe"
    },
    {
        "id": "42646",
        "parent_id": "846338",
        "name": "Didelphis",
        "rank": "genus"
    },
    {
        "id": "42649",
        "parent_id": "42646",
        "name": "Didelphis marsupialis",
        "rank": "species"
    },
    {
        "id": "846372",
        "parent_id": "846215",
        "name": "Marmosini",
        "rank": "tribe"
    },
    {
        "id": "42663",
        "parent_id": "846372",
        "name": "Marmosa",
        "rank": "genus"
    },
    {
        "id": "1431543",
        "parent_id": "42663",
        "name": "Exulomarmosa",
        "rank": "subgenus"
    },
    {
        "id": "1370669",
        "parent_id": "1431543",
        "name": "Marmosa isthmica",
        "rank": "species"
    },
    {
        "id": "848320",
        "parent_id": "848317",
        "name": "Placentalia",
        "rank": "infraclass"
    },
    {
        "id": "848323",
        "parent_id": "848320",
        "name": "Euarchontoglires",
        "rank": "superorder"
    },
    {
        "id": "43094",
        "parent_id": "848323",
        "name": "Lagomorpha",
        "rank": "order"
    },
    {
        "id": "43095",
        "parent_id": "43094",
        "name": "Leporidae",
        "rank": "family"
    },
    {
        "id": "43150",
        "parent_id": "43095",
        "name": "Oryctolagus",
        "rank": "genus"
    },
    {
        "id": "43151",
        "parent_id": "43150",
        "name": "Oryctolagus cuniculus",
        "rank": "species"
    },
    {
        "id": "334341",
        "parent_id": "43151",
        "name": "Oryctolagus cuniculus domesticus",
        "rank": "subspecies"
    },
    {
        "id": "43367",
        "parent_id": "848323",
        "name": "Primates",
        "rank": "order"
    },
    {
        "id": "786045",
        "parent_id": "43367",
        "name": "Haplorhini",
        "rank": "suborder"
    },
    {
        "id": "936377",
        "parent_id": "786045",
        "name": "Simiiformes",
        "rank": "infraorder"
    },
    {
        "id": "554251",
        "parent_id": "936377",
        "name": "Platyrrhini",
        "rank": "parvorder"
    },
    {
        "id": "71377",
        "parent_id": "554251",
        "name": "Atelidae",
        "rank": "family"
    },
    {
        "id": "633090",
        "parent_id": "71377",
        "name": "Alouattinae",
        "rank": "subfamily"
    },
    {
        "id": "44510124",
        "parent_id": "633090",
        "name": "Alouatta palliata aequatorialis",
        "rank": "subspecies"
    },
    {
        "id": "43698",
        "parent_id": "848323",
        "name": "Rodentia",
        "rank": "order"
    },
    {
        "id": "870765",
        "parent_id": "43698",
        "name": "Hystricomorpha",
        "rank": "suborder"
    },
    {
        "id": "870767",
        "parent_id": "870765",
        "name": "Hystricognathi",
        "rank": "infraorder"
    },
    {
        "id": "870769",
        "parent_id": "870767",
        "name": "Cavioidea",
        "rank": "superfamily"
    },
    {
        "id": "43795",
        "parent_id": "870769",
        "name": "Caviidae",
        "rank": "family"
    },
    {
        "id": "846214",
        "parent_id": "43795",
        "name": "Caviinae",
        "rank": "subfamily"
    },
    {
        "id": "43809",
        "parent_id": "846214",
        "name": "Cavia",
        "rank": "genus"
    },
    {
        "id": "119405",
        "parent_id": "43809",
        "name": "Cavia porcellus",
        "rank": "species"
    },
    {
        "id": "870778",
        "parent_id": "43698",
        "name": "Myomorpha",
        "rank": "suborder"
    },
    {
        "id": "488924",
        "parent_id": "870778",
        "name": "Muroidea",
        "rank": "superfamily"
    },
    {
        "id": "44185",
        "parent_id": "488924",
        "name": "Muridae",
        "rank": "family"
    },
    {
        "id": "735171",
        "parent_id": "44185",
        "name": "Murinae",
        "rank": "subfamily"
    },
    {
        "id": "846293",
        "parent_id": "735171",
        "name": "Rattini",
        "rank": "tribe"
    },
    {
        "id": "44540",
        "parent_id": "846293",
        "name": "Rattus",
        "rank": "genus"
    },
    {
        "id": "44575",
        "parent_id": "44540",
        "name": "Rattus rattus",
        "rank": "species"
    },
    {
        "id": "848324",
        "parent_id": "848320",
        "name": "Laurasiatheria",
        "rank": "superorder"
    },
    {
        "id": "152870",
        "parent_id": "848324",
        "name": "Artiodactyla",
        "rank": "order"
    },
    {
        "id": "424850",
        "parent_id": "152870",
        "name": "Ruminantia",
        "rank": "suborder"
    },
    {
        "id": "42241",
        "parent_id": "424850",
        "name": "Bovidae",
        "rank": "family"
    },
    {
        "id": "568847",
        "parent_id": "42241",
        "name": "Antilopinae",
        "rank": "subfamily"
    },
    {
        "id": "846307",
        "parent_id": "568847",
        "name": "Caprini",
        "rank": "tribe"
    },
    {
        "id": "42348",
        "parent_id": "846307",
        "name": "Capra",
        "rank": "genus"
    },
    {
        "id": "123070",
        "parent_id": "42348",
        "name": "Capra hircus",
        "rank": "species"
    },
    {
        "id": "568826",
        "parent_id": "42241",
        "name": "Bovinae",
        "rank": "subfamily"
    },
    {
        "id": "846321",
        "parent_id": "568826",
        "name": "Bovini",
        "rank": "tribe"
    },
    {
        "id": "42396",
        "parent_id": "846321",
        "name": "Bos",
        "rank": "genus"
    },
    {
        "id": "74113",
        "parent_id": "42396",
        "name": "Bos taurus",
        "rank": "species"
    },
    {
        "id": "848343",
        "parent_id": "152870",
        "name": "Suina",
        "rank": "suborder"
    },
    {
        "id": "42118",
        "parent_id": "848343",
        "name": "Suidae",
        "rank": "family"
    },
    {
        "id": "1365630",
        "parent_id": "42118",
        "name": "Suinae",
        "rank": "subfamily"
    },
    {
        "id": "1365636",
        "parent_id": "1365630",
        "name": "Suini",
        "rank": "tribe"
    },
    {
        "id": "42126",
        "parent_id": "1365636",
        "name": "Sus",
        "rank": "genus"
    },
    {
        "id": "42134",
        "parent_id": "42126",
        "name": "Sus scrofa",
        "rank": "species"
    },
    {
        "id": "324492",
        "parent_id": "42134",
        "name": "Sus scrofa domesticus",
        "rank": "subspecies"
    },
    {
        "id": "42111",
        "parent_id": "848343",
        "name": "Tayassuidae",
        "rank": "family"
    },
    {
        "id": "42112",
        "parent_id": "42111",
        "name": "Pecari",
        "rank": "genus"
    },
    {
        "id": "42113",
        "parent_id": "42112",
        "name": "Pecari tajacu",
        "rank": "species"
    },
    {
        "id": "41573",
        "parent_id": "848324",
        "name": "Carnivora",
        "rank": "order"
    },
    {
        "id": "42043",
        "parent_id": "41573",
        "name": "Canidae",
        "rank": "family"
    },
    {
        "id": "42044",
        "parent_id": "42043",
        "name": "Canis",
        "rank": "genus"
    },
    {
        "id": "47144",
        "parent_id": "42044",
        "name": "Canis familiaris",
        "rank": "species"
    },
    {
        "id": "41944",
        "parent_id": "41573",
        "name": "Felidae",
        "rank": "family"
    },
    {
        "id": "846179",
        "parent_id": "41944",
        "name": "Felinae",
        "rank": "subfamily"
    },
    {
        "id": "41956",
        "parent_id": "846179",
        "name": "Felis",
        "rank": "genus"
    },
    {
        "id": "118552",
        "parent_id": "41956",
        "name": "Felis catus",
        "rank": "species"
    },
    {
        "id": "40268",
        "parent_id": "848324",
        "name": "Chiroptera",
        "rank": "order"
    },
    {
        "id": "446946",
        "parent_id": "40268",
        "name": "Yangochiroptera",
        "rank": "suborder"
    },
    {
        "id": "446960",
        "parent_id": "446946",
        "name": "Noctilionoidea",
        "rank": "superfamily"
    },
    {
        "id": "40991",
        "parent_id": "446960",
        "name": "Phyllostomidae",
        "rank": "family"
    },
    {
        "id": "1719507",
        "parent_id": "40991",
        "name": "Carolliinae",
        "rank": "subfamily"
    },
    {
        "id": "342664931",
        "parent_id": "1719507",
        "name": "Carollia",
        "rank": "genus"
    },
    {
        "id": "39928877",
        "parent_id": "1719507",
        "name": "Carollia",
        "rank": "genus"
    },
    {
        "id": "207845",
        "parent_id": "40991",
        "name": "Stenodermatinae",
        "rank": "subfamily"
    },
    {
        "id": "846304",
        "parent_id": "207845",
        "name": "Stenodermatini",
        "rank": "tribe"
    },
    {
        "id": "40992",
        "parent_id": "846304",
        "name": "Artibeus",
        "rank": "genus"
    },
    {
        "id": "446959",
        "parent_id": "446946",
        "name": "Vespertilionoidea",
        "rank": "superfamily"
    },
    {
        "id": "40269",
        "parent_id": "446959",
        "name": "Vespertilionidae",
        "rank": "family"
    },
    {
        "id": "846269",
        "parent_id": "40269",
        "name": "Myotinae",
        "rank": "subfamily"
    },
    {
        "id": "40270",
        "parent_id": "846269",
        "name": "Myotis",
        "rank": "genus"
    },
    {
        "id": "43327",
        "parent_id": "848324",
        "name": "Perissodactyla",
        "rank": "order"
    },
    {
        "id": "43328",
        "parent_id": "43327",
        "name": "Equidae",
        "rank": "family"
    },
    {
        "id": "43329",
        "parent_id": "43328",
        "name": "Equus",
        "rank": "genus"
    },
    {
        "id": "148030",
        "parent_id": "43329",
        "name": "Equus asinus",
        "rank": "species"
    },
    {
        "id": "568873",
        "parent_id": "43329",
        "name": "Equus asinus × caballus",
        "rank": "hybrid"
    },
    {
        "id": "209233",
        "parent_id": "43329",
        "name": "Equus caballus",
        "rank": "species"
    },
    {
        "id": "848322",
        "parent_id": "848320",
        "name": "Xenarthra",
        "rank": "superorder"
    },
    {
        "id": "67639",
        "parent_id": "848322",
        "name": "Cingulata",
        "rank": "order"
    },
    {
        "id": "47069",
        "parent_id": "67639",
        "name": "Dasypodidae",
        "rank": "family"
    },
    {
        "id": "47070",
        "parent_id": "47069",
        "name": "Dasypus",
        "rank": "genus"
    },
    {
        "id": "1431530",
        "parent_id": "47070",
        "name": "Dasypus",
        "rank": "subgenus"
    },
    {
        "id": "1647420",
        "parent_id": "1431530",
        "name": "Dasypus fenestratus",
        "rank": "species"
    },
    {
        "id": "53537",
        "parent_id": "848322",
        "name": "Pilosa",
        "rank": "order"
    },
    {
        "id": "1317251",
        "parent_id": "53537",
        "name": "Folivora",
        "rank": "suborder"
    },
    {
        "id": "47064",
        "parent_id": "1317251",
        "name": "Bradypodidae",
        "rank": "family"
    },
    {
        "id": "335672014",
        "parent_id": "47064",
        "name": "Bradypus variegatus",
        "rank": "species"
    },
    {
        "id": "58995497",
        "parent_id": "47064",
        "name": "Bradypus variegatus ephippiger",
        "rank": "subspecies"
    },
    {
        "id": "1317250",
        "parent_id": "53537",
        "name": "Vermilingua",
        "rank": "suborder"
    },
    {
        "id": "47102",
        "parent_id": "1317250",
        "name": "Myrmecophagidae",
        "rank": "family"
    },
    {
        "id": "57966790",
        "parent_id": "47102",
        "name": "Tamandua mexicana punensis",
        "rank": "subspecies"
    },
    {
        "id": "26036",
        "parent_id": "355675",
        "name": "Reptilia",
        "rank": "class"
    },
    {
        "id": "26172",
        "parent_id": "26036",
        "name": "Squamata",
        "rank": "order"
    },
    {
        "id": "85552",
        "parent_id": "26172",
        "name": "Sauria",
        "rank": "suborder"
    },
    {
        "id": "371057",
        "parent_id": "85552",
        "name": "Gekkota",
        "rank": "infraorder"
    },
    {
        "id": "33177",
        "parent_id": "371057",
        "name": "Gekkonidae",
        "rank": "family"
    },
    {
        "id": "34434",
        "parent_id": "33177",
        "name": "Hemidactylus",
        "rank": "genus"
    },
    {
        "id": "51940",
        "parent_id": "34434",
        "name": "Hemidactylus frenatus",
        "rank": "species"
    },
    {
        "id": "85988",
        "parent_id": "371057",
        "name": "Phyllodactylidae",
        "rank": "family"
    },
    {
        "id": "380644280",
        "parent_id": "85988",
        "name": "Thecadactylus rapicauda",
        "rank": "species"
    },
    {
        "id": "53748587",
        "parent_id": "85988",
        "name": "Thecadactylus rapicauda",
        "rank": "species"
    },
    {
        "id": "86075",
        "parent_id": "371057",
        "name": "Sphaerodactylidae",
        "rank": "family"
    },
    {
        "id": "34562",
        "parent_id": "86075",
        "name": "Gonatodes",
        "rank": "genus"
    },
    {
        "id": "34576",
        "parent_id": "34562",
        "name": "Gonatodes caudiscutatus",
        "rank": "species"
    },
    {
        "id": "1563907",
        "parent_id": "85552",
        "name": "Iguania",
        "rank": "infraorder"
    },
    {
        "id": "1567779",
        "parent_id": "1563907",
        "name": "Pleurodonta",
        "rank": "parvorder"
    },
    {
        "id": "200152",
        "parent_id": "1567779",
        "name": "Anolidae",
        "rank": "family"
    },
    {
        "id": "36362",
        "parent_id": "200152",
        "name": "Anolis",
        "rank": "genus"
    },
    {
        "id": "36507",
        "parent_id": "36362",
        "name": "Anolis chloris",
        "rank": "species"
    },
    {
        "id": "606442",
        "parent_id": "36362",
        "name": "Anolis parvauritus",
        "rank": "species"
    },
    {
        "id": "36736",
        "parent_id": "36362",
        "name": "Anolis peraccae",
        "rank": "species"
    },
    {
        "id": "33113",
        "parent_id": "1567779",
        "name": "Corytophanidae",
        "rank": "family"
    },
    {
        "id": "33117",
        "parent_id": "33113",
        "name": "Basiliscus",
        "rank": "genus"
    },
    {
        "id": "33120",
        "parent_id": "33117",
        "name": "Basiliscus galeritus",
        "rank": "species"
    },
    {
        "id": "35278",
        "parent_id": "1567779",
        "name": "Iguanidae",
        "rank": "family"
    },
    {
        "id": "35341",
        "parent_id": "35278",
        "name": "Iguana",
        "rank": "genus"
    },
    {
        "id": "35342",
        "parent_id": "35341",
        "name": "Iguana iguana",
        "rank": "species"
    },
    {
        "id": "38950",
        "parent_id": "1567779",
        "name": "Tropiduridae",
        "rank": "family"
    },
    {
        "id": "38999",
        "parent_id": "38950",
        "name": "Stenocercus",
        "rank": "genus"
    },
    {
        "id": "39026",
        "parent_id": "38999",
        "name": "Stenocercus iridescens",
        "rank": "species"
    },
    {
        "id": "1567777",
        "parent_id": "85552",
        "name": "Lacertoidea",
        "rank": "infraorder"
    },
    {
        "id": "85550",
        "parent_id": "1567777",
        "name": "Amphisbaenia",
        "rank": "parvorder"
    },
    {
        "id": "31680",
        "parent_id": "85550",
        "name": "Amphisbaenidae",
        "rank": "family"
    },
    {
        "id": "31790",
        "parent_id": "31680",
        "name": "Amphisbaena",
        "rank": "genus"
    },
    {
        "id": "31842",
        "parent_id": "31790",
        "name": "Amphisbaena fuliginosa",
        "rank": "species"
    },
    {
        "id": "717853",
        "parent_id": "31842",
        "name": "Amphisbaena fuliginosa varia",
        "rank": "subspecies"
    },
    {
        "id": "34742",
        "parent_id": "1567777",
        "name": "Gymnophthalmidae",
        "rank": "family"
    },
    {
        "id": "797519",
        "parent_id": "34742",
        "name": "Cercosaurinae",
        "rank": "subfamily"
    },
    {
        "id": "34924",
        "parent_id": "797519",
        "name": "Anadia",
        "rank": "genus"
    },
    {
        "id": "34927",
        "parent_id": "34924",
        "name": "Anadia rhombifera",
        "rank": "species"
    },
    {
        "id": "38634",
        "parent_id": "1567777",
        "name": "Teiidae",
        "rank": "family"
    },
    {
        "id": "797524",
        "parent_id": "38634",
        "name": "Teiinae",
        "rank": "subfamily"
    },
    {
        "id": "318358",
        "parent_id": "797524",
        "name": "Holcosus",
        "rank": "genus"
    },
    {
        "id": "318695",
        "parent_id": "318358",
        "name": "Holcosus septemlineatus",
        "rank": "species"
    },
    {
        "id": "85553",
        "parent_id": "26172",
        "name": "Serpentes",
        "rank": "suborder"
    },
    {
        "id": "32080",
        "parent_id": "85553",
        "name": "Boidae",
        "rank": "family"
    },
    {
        "id": "797534",
        "parent_id": "32080",
        "name": "Boinae",
        "rank": "subfamily"
    },
    {
        "id": "32092",
        "parent_id": "797534",
        "name": "Boa",
        "rank": "genus"
    },
    {
        "id": "539399",
        "parent_id": "32092",
        "name": "Boa imperator",
        "rank": "species"
    },
    {
        "id": "26504",
        "parent_id": "85553",
        "name": "Colubridae",
        "rank": "family"
    },
    {
        "id": "797520",
        "parent_id": "26504",
        "name": "Colubrinae",
        "rank": "subfamily"
    },
    {
        "id": "27227",
        "parent_id": "797520",
        "name": "Chironius",
        "rank": "genus"
    },
    {
        "id": "539467",
        "parent_id": "27227",
        "name": "Chironius flavopictus",
        "rank": "species"
    },
    {
        "id": "28765",
        "parent_id": "797520",
        "name": "Rhinobothryum",
        "rank": "genus"
    },
    {
        "id": "28767",
        "parent_id": "28765",
        "name": "Rhinobothryum bovallii",
        "rank": "species"
    },
    {
        "id": "268475636",
        "parent_id": "797520",
        "name": "Spilotes megalolepis",
        "rank": "species"
    },
    {
        "id": "28576",
        "parent_id": "797520",
        "name": "Stenorrhina",
        "rank": "genus"
    },
    {
        "id": "64079",
        "parent_id": "28576",
        "name": "Stenorrhina degenhardtii",
        "rank": "species"
    },
    {
        "id": "28465",
        "parent_id": "797520",
        "name": "Tantilla",
        "rank": "genus"
    },
    {
        "id": "28527",
        "parent_id": "28465",
        "name": "Tantilla alticola",
        "rank": "species"
    },
    {
        "id": "28498",
        "parent_id": "28465",
        "name": "Tantilla melanocephala",
        "rank": "species"
    },
    {
        "id": "28481",
        "parent_id": "28465",
        "name": "Tantilla supracincta",
        "rank": "species"
    },
    {
        "id": "797518",
        "parent_id": "26504",
        "name": "Dipsadinae",
        "rank": "subfamily"
    },
    {
        "id": "27751",
        "parent_id": "797518",
        "name": "Atractus",
        "rank": "genus"
    },
    {
        "id": "27821",
        "parent_id": "27751",
        "name": "Atractus paucidens",
        "rank": "species"
    },
    {
        "id": "14992470",
        "parent_id": "797518",
        "name": "Dipsas andiana",
        "rank": "species"
    },
    {
        "id": "269562472",
        "parent_id": "797518",
        "name": "Dipsas andiana",
        "rank": "species"
    },
    {
        "id": "329620530",
        "parent_id": "797518",
        "name": "Dipsas gracilis",
        "rank": "species"
    },
    {
        "id": "29717",
        "parent_id": "797518",
        "name": "Leptodeira",
        "rank": "genus"
    },
    {
        "id": "1250197",
        "parent_id": "29717",
        "name": "Leptodeira ornata",
        "rank": "species"
    },
    {
        "id": "325538498",
        "parent_id": "797518",
        "name": "Oxyrhopus petolarius",
        "rank": "species"
    },
    {
        "id": "413281085",
        "parent_id": "797518",
        "name": "Oxyrhopus petolarius",
        "rank": "species"
    },
    {
        "id": "44508185",
        "parent_id": "797518",
        "name": "Oxyrhopus petolarius sebae",
        "rank": "subspecies"
    },
    {
        "id": "28693",
        "parent_id": "797518",
        "name": "Sibon",
        "rank": "genus"
    },
    {
        "id": "28697",
        "parent_id": "28693",
        "name": "Sibon nebulatus",
        "rank": "species"
    },
    {
        "id": "28023",
        "parent_id": "797518",
        "name": "Xenodon",
        "rank": "genus"
    },
    {
        "id": "28031",
        "parent_id": "28023",
        "name": "Xenodon rabdocephalus",
        "rank": "species"
    },
    {
        "id": "30403",
        "parent_id": "85553",
        "name": "Elapidae",
        "rank": "family"
    },
    {
        "id": "30493",
        "parent_id": "30403",
        "name": "Micrurus",
        "rank": "genus"
    },
    {
        "id": "30577",
        "parent_id": "30493",
        "name": "Micrurus dumerilii",
        "rank": "species"
    },
    {
        "id": "115849",
        "parent_id": "30577",
        "name": "Micrurus dumerilii transandinus",
        "rank": "subspecies"
    },
    {
        "id": "32291",
        "parent_id": "85553",
        "name": "Tropidophiidae",
        "rank": "family"
    },
    {
        "id": "32298",
        "parent_id": "32291",
        "name": "Tropidophis",
        "rank": "genus"
    },
    {
        "id": "1603741",
        "parent_id": "32298",
        "name": "Tropidophis boulengeri",
        "rank": "species"
    },
    {
        "id": "30667",
        "parent_id": "85553",
        "name": "Viperidae",
        "rank": "family"
    },
    {
        "id": "797576",
        "parent_id": "30667",
        "name": "Crotalinae",
        "rank": "subfamily"
    },
    {
        "id": "30767",
        "parent_id": "797576",
        "name": "Bothrops",
        "rank": "genus"
    },
    {
        "id": "30798",
        "parent_id": "30767",
        "name": "Bothrops asper",
        "rank": "species"
    },
    {
        "id": "39532",
        "parent_id": "26036",
        "name": "Testudines",
        "rank": "order"
    },
    {
        "id": "39680",
        "parent_id": "39532",
        "name": "Chelydridae",
        "rank": "family"
    },
    {
        "id": "39681",
        "parent_id": "39680",
        "name": "Chelydra",
        "rank": "genus"
    },
    {
        "id": "97346",
        "parent_id": "39681",
        "name": "Chelydra acutirostris",
        "rank": "species"
    },
    {
        "id": "39886",
        "parent_id": "39532",
        "name": "Geoemydidae",
        "rank": "family"
    },
    {
        "id": "797569",
        "parent_id": "39886",
        "name": "Rhinoclemmydinae",
        "rank": "subfamily"
    },
    {
        "id": "39924",
        "parent_id": "797569",
        "name": "Rhinoclemmys",
        "rank": "genus"
    },
    {
        "id": "39942",
        "parent_id": "39924",
        "name": "Rhinoclemmys annulata",
        "rank": "species"
    },
    {
        "id": "47534",
        "parent_id": "1",
        "name": "Cnidaria",
        "rank": "phylum"
    },
    {
        "id": "48332",
        "parent_id": "47534",
        "name": "Scyphozoa",
        "rank": "class"
    },
    {
        "id": "551480",
        "parent_id": "48332",
        "name": "Discomedusae",
        "rank": "subclass"
    },
    {
        "id": "69831",
        "parent_id": "551480",
        "name": "Rhizostomeae",
        "rank": "order"
    },
    {
        "id": "764918",
        "parent_id": "69831",
        "name": "Dactyliophorae",
        "rank": "suborder"
    },
    {
        "id": "995117",
        "parent_id": "764918",
        "name": "Rhizostomatoidea",
        "rank": "superfamily"
    },
    {
        "id": "126394",
        "parent_id": "995117",
        "name": "Stomolophidae",
        "rank": "family"
    },
    {
        "id": "126395",
        "parent_id": "126394",
        "name": "Stomolophus",
        "rank": "genus"
    },
    {
        "id": "47549",
        "parent_id": "1",
        "name": "Echinodermata",
        "rank": "phylum"
    },
    {
        "id": "481959",
        "parent_id": "47549",
        "name": "Asterozoa",
        "rank": "subphylum"
    },
    {
        "id": "47668",
        "parent_id": "481959",
        "name": "Asteroidea",
        "rank": "class"
    },
    {
        "id": "533710",
        "parent_id": "47668",
        "name": "Valvatacea",
        "rank": "superorder"
    },
    {
        "id": "49501",
        "parent_id": "533710",
        "name": "Valvatida",
        "rank": "order"
    },
    {
        "id": "49502",
        "parent_id": "49501",
        "name": "Oreasteridae",
        "rank": "family"
    },
    {
        "id": "50409",
        "parent_id": "49502",
        "name": "Pentaceraster",
        "rank": "genus"
    },
    {
        "id": "56775",
        "parent_id": "50409",
        "name": "Pentaceraster cumingi",
        "rank": "species"
    },
    {
        "id": "47115",
        "parent_id": "1",
        "name": "Mollusca",
        "rank": "phylum"
    },
    {
        "id": "47584",
        "parent_id": "47115",
        "name": "Bivalvia",
        "rank": "class"
    },
    {
        "id": "1051154",
        "parent_id": "47584",
        "name": "Autobranchia",
        "rank": "subclass"
    },
    {
        "id": "1051155",
        "parent_id": "1051154",
        "name": "Heteroconchia",
        "rank": "infraclass"
    },
    {
        "id": "551314",
        "parent_id": "1051155",
        "name": "Archiheterodonta",
        "rank": "subterclass"
    },
    {
        "id": "775852",
        "parent_id": "551314",
        "name": "Carditida",
        "rank": "order"
    },
    {
        "id": "196257",
        "parent_id": "775852",
        "name": "Carditoidea",
        "rank": "superfamily"
    },
    {
        "id": "51983",
        "parent_id": "196257",
        "name": "Carditidae",
        "rank": "family"
    },
    {
        "id": "996814",
        "parent_id": "51983",
        "name": "Carditamerinae",
        "rank": "subfamily"
    },
    {
        "id": "336859968",
        "parent_id": "996814",
        "name": "Carditamera affinis",
        "rank": "species"
    },
    {
        "id": "551316",
        "parent_id": "1051155",
        "name": "Euheterodonta",
        "rank": "subterclass"
    },
    {
        "id": "551317",
        "parent_id": "551316",
        "name": "Imparidentia",
        "rank": "superorder"
    },
    {
        "id": "488959",
        "parent_id": "551317",
        "name": "Cardiida",
        "rank": "order"
    },
    {
        "id": "59394",
        "parent_id": "488959",
        "name": "Tellinoidea",
        "rank": "superfamily"
    },
    {
        "id": "59395",
        "parent_id": "59394",
        "name": "Donacidae",
        "rank": "family"
    },
    {
        "id": "336882694",
        "parent_id": "59395",
        "name": "Donax asper",
        "rank": "species"
    },
    {
        "id": "50586",
        "parent_id": "551317",
        "name": "Venerida",
        "rank": "order"
    },
    {
        "id": "534851",
        "parent_id": "50586",
        "name": "Cyrenoidea",
        "rank": "superfamily"
    },
    {
        "id": "534850",
        "parent_id": "534851",
        "name": "Cyrenidae",
        "rank": "family"
    },
    {
        "id": "64009",
        "parent_id": "534850",
        "name": "Corbicula",
        "rank": "genus"
    },
    {
        "id": "171887",
        "parent_id": "50586",
        "name": "Veneroidea",
        "rank": "superfamily"
    },
    {
        "id": "50588",
        "parent_id": "171887",
        "name": "Veneridae",
        "rank": "family"
    },
    {
        "id": "1363929",
        "parent_id": "50588",
        "name": "Callocardiinae",
        "rank": "subfamily"
    },
    {
        "id": "336881287",
        "parent_id": "1363929",
        "name": "Hysteroconcha lupanaria",
        "rank": "species"
    },
    {
        "id": "336885031",
        "parent_id": "1363929",
        "name": "Lamelliconcha unicolor",
        "rank": "species"
    },
    {
        "id": "336880357",
        "parent_id": "1363929",
        "name": "Lamelliconcha unicolor",
        "rank": "species"
    },
    {
        "id": "1363930",
        "parent_id": "50588",
        "name": "Venerinae",
        "rank": "subfamily"
    },
    {
        "id": "337142150",
        "parent_id": "1363930",
        "name": "Chionopsis amathusia",
        "rank": "species"
    },
    {
        "id": "337142034",
        "parent_id": "1363930",
        "name": "Chionopsis amathusia",
        "rank": "species"
    },
    {
        "id": "336885787",
        "parent_id": "1363930",
        "name": "Chionopsis amathusia",
        "rank": "species"
    },
    {
        "id": "336883562",
        "parent_id": "1363930",
        "name": "Chionopsis amathusia",
        "rank": "species"
    },
    {
        "id": "336881809",
        "parent_id": "1363930",
        "name": "Chionopsis amathusia",
        "rank": "species"
    },
    {
        "id": "336884401",
        "parent_id": "1363930",
        "name": "Iliochione",
        "rank": "genus"
    },
    {
        "id": "336884528",
        "parent_id": "1363930",
        "name": "Iliochione subrugosa",
        "rank": "species"
    },
    {
        "id": "336880872",
        "parent_id": "1363930",
        "name": "Iliochione subrugosa",
        "rank": "species"
    },
    {
        "id": "372769",
        "parent_id": "1051154",
        "name": "Pteriomorphia",
        "rank": "infraclass"
    },
    {
        "id": "85503",
        "parent_id": "372769",
        "name": "Arcida",
        "rank": "order"
    },
    {
        "id": "710396",
        "parent_id": "85503",
        "name": "Arcoidea",
        "rank": "superfamily"
    },
    {
        "id": "171915",
        "parent_id": "710396",
        "name": "Noetiidae",
        "rank": "family"
    },
    {
        "id": "336881559",
        "parent_id": "171915",
        "name": "Noetia reversa",
        "rank": "species"
    },
    {
        "id": "337141811",
        "parent_id": "171915",
        "name": "Noetia reversa",
        "rank": "species"
    },
    {
        "id": "47583",
        "parent_id": "372769",
        "name": "Ostreida",
        "rank": "order"
    },
    {
        "id": "196208",
        "parent_id": "47583",
        "name": "Ostreoidea",
        "rank": "superfamily"
    },
    {
        "id": "47582",
        "parent_id": "196208",
        "name": "Ostreidae",
        "rank": "family"
    },
    {
        "id": "871444",
        "parent_id": "47582",
        "name": "Striostreinae",
        "rank": "subfamily"
    },
    {
        "id": "328501",
        "parent_id": "871444",
        "name": "Striostrea",
        "rank": "genus"
    },
    {
        "id": "47114",
        "parent_id": "47115",
        "name": "Gastropoda",
        "rank": "class"
    },
    {
        "id": "246139",
        "parent_id": "47114",
        "name": "Caenogastropoda",
        "rank": "subclass"
    },
    {
        "id": "83796",
        "parent_id": "246139",
        "name": "Architaenioglossa",
        "rank": "order"
    },
    {
        "id": "372889",
        "parent_id": "83796",
        "name": "Cyclophoroidea",
        "rank": "superfamily"
    },
    {
        "id": "85525",
        "parent_id": "246139",
        "name": "Littorinimorpha",
        "rank": "order"
    },
    {
        "id": "551420",
        "parent_id": "85525",
        "name": "Calyptraeoidea",
        "rank": "superfamily"
    },
    {
        "id": "81643",
        "parent_id": "551420",
        "name": "Calyptraeidae",
        "rank": "family"
    },
    {
        "id": "336883931",
        "parent_id": "81643",
        "name": "Crucibulum scutellatum",
        "rank": "species"
    },
    {
        "id": "48289",
        "parent_id": "246139",
        "name": "Neogastropoda",
        "rank": "order"
    },
    {
        "id": "480704",
        "parent_id": "48289",
        "name": "Conoidea",
        "rank": "superfamily"
    },
    {
        "id": "55743",
        "parent_id": "480704",
        "name": "Conidae",
        "rank": "family"
    },
    {
        "id": "56715",
        "parent_id": "55743",
        "name": "Conus",
        "rank": "genus"
    },
    {
        "id": "775579",
        "parent_id": "48289",
        "name": "Olivoidea",
        "rank": "superfamily"
    },
    {
        "id": "61805",
        "parent_id": "775579",
        "name": "Olividae",
        "rank": "family"
    },
    {
        "id": "804867",
        "parent_id": "61805",
        "name": "Olivellinae",
        "rank": "subfamily"
    },
    {
        "id": "337141420",
        "parent_id": "804867",
        "name": "Pachyoliva semistriata",
        "rank": "species"
    },
    {
        "id": "551391",
        "parent_id": "47114",
        "name": "Heterobranchia",
        "rank": "subclass"
    },
    {
        "id": "775797",
        "parent_id": "551391",
        "name": "Euthyneura",
        "rank": "infraclass"
    },
    {
        "id": "775800",
        "parent_id": "775797",
        "name": "Tectipleura",
        "rank": "subterclass"
    },
    {
        "id": "775812",
        "parent_id": "775800",
        "name": "Eupulmonata",
        "rank": "superorder"
    },
    {
        "id": "47485",
        "parent_id": "775812",
        "name": "Stylommatophora",
        "rank": "order"
    },
    {
        "id": "781366",
        "parent_id": "47485",
        "name": "Achatinina",
        "rank": "suborder"
    },
    {
        "id": "781368",
        "parent_id": "781366",
        "name": "Achatinoidea",
        "rank": "superfamily"
    },
    {
        "id": "68421",
        "parent_id": "781368",
        "name": "Achatinidae",
        "rank": "family"
    },
    {
        "id": "829419",
        "parent_id": "68421",
        "name": "Achatininae",
        "rank": "subfamily"
    },
    {
        "id": "1366715",
        "parent_id": "829419",
        "name": "Achatinini",
        "rank": "tribe"
    },
    {
        "id": "502884",
        "parent_id": "1366715",
        "name": "Lissachatina",
        "rank": "genus"
    },
    {
        "id": "502885",
        "parent_id": "502884",
        "name": "Lissachatina fulica",
        "rank": "species"
    },
    {
        "id": "781370",
        "parent_id": "68421",
        "name": "Subulininae",
        "rank": "subfamily"
    },
    {
        "id": "89436",
        "parent_id": "781370",
        "name": "Leptinaria",
        "rank": "genus"
    },
    {
        "id": "781349",
        "parent_id": "47485",
        "name": "Helicina",
        "rank": "suborder"
    },
    {
        "id": "781350",
        "parent_id": "781349",
        "name": "Arionoidei",
        "rank": "infraorder"
    },
    {
        "id": "487049",
        "parent_id": "781350",
        "name": "Arionoidea",
        "rank": "superfamily"
    },
    {
        "id": "143303",
        "parent_id": "487049",
        "name": "Philomycidae",
        "rank": "family"
    },
    {
        "id": "171886",
        "parent_id": "143303",
        "name": "Pallifera",
        "rank": "genus"
    },
    {
        "id": "52319",
        "parent_id": "1",
        "name": "Platyhelminthes",
        "rank": "phylum"
    },
    {
        "id": "152105",
        "parent_id": "52319",
        "name": "Rhabditophora",
        "rank": "subphylum"
    },
    {
        "id": "64222",
        "parent_id": "152105",
        "name": "Tricladida",
        "rank": "order"
    },
    {
        "id": "475824",
        "parent_id": "64222",
        "name": "Continenticola",
        "rank": "suborder"
    },
    {
        "id": "475828",
        "parent_id": "475824",
        "name": "Geoplanoidea",
        "rank": "superfamily"
    },
    {
        "id": "84642",
        "parent_id": "475828",
        "name": "Geoplanidae",
        "rank": "family"
    },
    {
        "id": "475765",
        "parent_id": "84642",
        "name": "Bipaliinae",
        "rank": "subfamily"
    },
    {
        "id": "36728154",
        "parent_id": "475765",
        "name": "Bipalium kewense",
        "rank": "species"
    },
    {
        "id": "408186162",
        "parent_id": "475765",
        "name": "Bipalium kewense",
        "rank": "species"
    },
    {
        "id": "334538540",
        "parent_id": "475765",
        "name": "Bipalium vagum",
        "rank": "species"
    },
    {
        "id": "124337",
        "parent_id": "1",
        "name": "Tardigrada",
        "rank": "phylum"
    },
    {
        "id": "67333",
        "parent_id": "0",
        "name": "Bacteria",
        "rank": "kingdom"
    },
    {
        "id": "83702",
        "parent_id": "67333",
        "name": "Proteobacteria",
        "rank": "phylum"
    },
    {
        "id": "126705",
        "parent_id": "83702",
        "name": "Gammaproteobacteria",
        "rank": "class"
    },
    {
        "id": "152368",
        "parent_id": "126705",
        "name": "Pasteurellales",
        "rank": "order"
    },
    {
        "id": "356883",
        "parent_id": "152368",
        "name": "Pasteurellaceae",
        "rank": "family"
    },
    {
        "id": "854688",
        "parent_id": "356883",
        "name": "Actinobacillus",
        "rank": "genus"
    },
    {
        "id": "1122209",
        "parent_id": "854688",
        "name": "Actinobacillus pleuropneumoniae",
        "rank": "species"
    },
    {
        "id": "47170",
        "parent_id": "0",
        "name": "Fungi",
        "rank": "kingdom"
    },
    {
        "id": "48250",
        "parent_id": "47170",
        "name": "Ascomycota",
        "rank": "phylum"
    },
    {
        "id": "372740",
        "parent_id": "48250",
        "name": "Pezizomycotina",
        "rank": "subphylum"
    },
    {
        "id": "55174",
        "parent_id": "372740",
        "name": "Dothideomycetes",
        "rank": "class"
    },
    {
        "id": "1037788",
        "parent_id": "55174",
        "name": "Dothideomycetidae",
        "rank": "subclass"
    },
    {
        "id": "1520268",
        "parent_id": "1037788",
        "name": "Mycosphaerellales",
        "rank": "order"
    },
    {
        "id": "153031",
        "parent_id": "1520268",
        "name": "Mycosphaerellaceae",
        "rank": "family"
    },
    {
        "id": "327969",
        "parent_id": "153031",
        "name": "Pseudocercospora",
        "rank": "genus"
    },
    {
        "id": "1096194",
        "parent_id": "327969",
        "name": "Pseudocercospora fijiensis",
        "rank": "species"
    },
    {
        "id": "54743",
        "parent_id": "372740",
        "name": "Lecanoromycetes",
        "rank": "class"
    },
    {
        "id": "952186",
        "parent_id": "54743",
        "name": "Lecanoromycetidae",
        "rank": "subclass"
    },
    {
        "id": "48327",
        "parent_id": "952186",
        "name": "Lecanorales",
        "rank": "order"
    },
    {
        "id": "54321",
        "parent_id": "48327",
        "name": "Parmeliaceae",
        "rank": "family"
    },
    {
        "id": "1094690",
        "parent_id": "54321",
        "name": "Parmelioideae",
        "rank": "subfamily"
    },
    {
        "id": "69437",
        "parent_id": "1094690",
        "name": "Flavopunctelia",
        "rank": "genus"
    },
    {
        "id": "69436",
        "parent_id": "69437",
        "name": "Flavopunctelia flaventior",
        "rank": "species"
    },
    {
        "id": "117867",
        "parent_id": "1094690",
        "name": "Parmotrema",
        "rank": "genus"
    },
    {
        "id": "48326",
        "parent_id": "48327",
        "name": "Ramalinaceae",
        "rank": "family"
    },
    {
        "id": "48325",
        "parent_id": "48326",
        "name": "Ramalina",
        "rank": "genus"
    },
    {
        "id": "48712",
        "parent_id": "952186",
        "name": "Peltigerales",
        "rank": "order"
    },
    {
        "id": "117961",
        "parent_id": "48712",
        "name": "Collemataceae",
        "rank": "family"
    },
    {
        "id": "123114",
        "parent_id": "117961",
        "name": "Leptogium",
        "rank": "genus"
    },
    {
        "id": "54755",
        "parent_id": "952186",
        "name": "Teloschistales",
        "rank": "order"
    },
    {
        "id": "54756",
        "parent_id": "54755",
        "name": "Teloschistaceae",
        "rank": "family"
    },
    {
        "id": "1232043",
        "parent_id": "54756",
        "name": "Teloschistoideae",
        "rank": "subfamily"
    },
    {
        "id": "55554",
        "parent_id": "1232043",
        "name": "Teloschistes",
        "rank": "genus"
    },
    {
        "id": "793487",
        "parent_id": "54743",
        "name": "Ostropomycetidae",
        "rank": "subclass"
    },
    {
        "id": "117956",
        "parent_id": "793487",
        "name": "Ostropales",
        "rank": "order"
    },
    {
        "id": "117959",
        "parent_id": "117956",
        "name": "Coenogoniaceae",
        "rank": "family"
    },
    {
        "id": "132205",
        "parent_id": "117959",
        "name": "Coenogonium",
        "rank": "genus"
    },
    {
        "id": "152032",
        "parent_id": "372740",
        "name": "Pezizomycetes",
        "rank": "class"
    },
    {
        "id": "48717",
        "parent_id": "152032",
        "name": "Pezizales",
        "rank": "order"
    },
    {
        "id": "49135",
        "parent_id": "48717",
        "name": "Sarcoscyphaceae",
        "rank": "family"
    },
    {
        "id": "122523",
        "parent_id": "49135",
        "name": "Cookeina",
        "rank": "genus"
    },
    {
        "id": "1644626",
        "parent_id": "122523",
        "name": "Cookeina speciosa",
        "rank": "complex"
    },
    {
        "id": "325847",
        "parent_id": "1644626",
        "name": "Cookeina speciosa",
        "rank": "species"
    },
    {
        "id": "204575",
        "parent_id": "122523",
        "name": "Cookeina tricholoma",
        "rank": "species"
    },
    {
        "id": "202407",
        "parent_id": "49135",
        "name": "Phillipsia",
        "rank": "genus"
    },
    {
        "id": "202398",
        "parent_id": "202407",
        "name": "Phillipsia domingensis",
        "rank": "species"
    },
    {
        "id": "53539",
        "parent_id": "372740",
        "name": "Sordariomycetes",
        "rank": "class"
    },
    {
        "id": "794115",
        "parent_id": "53539",
        "name": "Hypocreomycetidae",
        "rank": "subclass"
    },
    {
        "id": "48248",
        "parent_id": "794115",
        "name": "Hypocreales",
        "rank": "order"
    },
    {
        "id": "123254",
        "parent_id": "48248",
        "name": "Clavicipitaceae",
        "rank": "family"
    },
    {
        "id": "330805",
        "parent_id": "123254",
        "name": "Moelleriella",
        "rank": "genus"
    },
    {
        "id": "792674",
        "parent_id": "53539",
        "name": "Xylariomycetidae",
        "rank": "subclass"
    },
    {
        "id": "48805",
        "parent_id": "792674",
        "name": "Xylariales",
        "rank": "order"
    },
    {
        "id": "785476",
        "parent_id": "48805",
        "name": "Hypoxylaceae",
        "rank": "family"
    },
    {
        "id": "85433",
        "parent_id": "785476",
        "name": "Daldinia",
        "rank": "genus"
    },
    {
        "id": "48806",
        "parent_id": "48805",
        "name": "Xylariaceae",
        "rank": "family"
    },
    {
        "id": "55268",
        "parent_id": "48806",
        "name": "Xylaria",
        "rank": "genus"
    },
    {
        "id": "47169",
        "parent_id": "47170",
        "name": "Basidiomycota",
        "rank": "phylum"
    },
    {
        "id": "492000",
        "parent_id": "47169",
        "name": "Agaricomycotina",
        "rank": "subphylum"
    },
    {
        "id": "50814",
        "parent_id": "492000",
        "name": "Agaricomycetes",
        "rank": "class"
    },
    {
        "id": "1094814",
        "parent_id": "50814",
        "name": "Agaricomycetidae",
        "rank": "subclass"
    },
    {
        "id": "47167",
        "parent_id": "1094814",
        "name": "Agaricales",
        "rank": "order"
    },
    {
        "id": "785517",
        "parent_id": "47167",
        "name": "Agaricineae",
        "rank": "suborder"
    },
    {
        "id": "47394",
        "parent_id": "785517",
        "name": "Agaricaceae",
        "rank": "family"
    },
    {
        "id": "1641203",
        "parent_id": "47394",
        "name": "Leucocoprineae",
        "rank": "tribe"
    },
    {
        "id": "335675716",
        "parent_id": "1641203",
        "name": "Leucocoprinus",
        "rank": "genus"
    },
    {
        "id": "55472",
        "parent_id": "785517",
        "name": "Bolbitiaceae",
        "rank": "family"
    },
    {
        "id": "117228",
        "parent_id": "55472",
        "name": "Conocybe",
        "rank": "genus"
    },
    {
        "id": "416512",
        "parent_id": "785517",
        "name": "Hymenogastraceae",
        "rank": "family"
    },
    {
        "id": "83198",
        "parent_id": "416512",
        "name": "Gymnopilus",
        "rank": "genus"
    },
    {
        "id": "54026",
        "parent_id": "416512",
        "name": "Psilocybe",
        "rank": "genus"
    },
    {
        "id": "1542371",
        "parent_id": "54026",
        "name": "Caerulescentes",
        "rank": "section"
    },
    {
        "id": "328244",
        "parent_id": "1542371",
        "name": "Psilocybe cubensis",
        "rank": "species"
    },
    {
        "id": "121439",
        "parent_id": "785517",
        "name": "Nidulariaceae",
        "rank": "family"
    },
    {
        "id": "68301",
        "parent_id": "121439",
        "name": "Cyathus",
        "rank": "genus"
    },
    {
        "id": "56310",
        "parent_id": "785517",
        "name": "Psathyrellaceae",
        "rank": "family"
    },
    {
        "id": "56315",
        "parent_id": "56310",
        "name": "Coprinellus",
        "rank": "genus"
    },
    {
        "id": "947428",
        "parent_id": "56315",
        "name": "Domestici",
        "rank": "section"
    },
    {
        "id": "48522",
        "parent_id": "56310",
        "name": "Coprinopsis",
        "rank": "genus"
    },
    {
        "id": "56311",
        "parent_id": "56310",
        "name": "Parasola",
        "rank": "genus"
    },
    {
        "id": "785516",
        "parent_id": "47167",
        "name": "Marasmiineae",
        "rank": "suborder"
    },
    {
        "id": "49545",
        "parent_id": "785516",
        "name": "Marasmiaceae",
        "rank": "family"
    },
    {
        "id": "1565333",
        "parent_id": "49545",
        "name": "Crinipellieae",
        "rank": "subfamily"
    },
    {
        "id": "118284",
        "parent_id": "1565333",
        "name": "Crinipellis",
        "rank": "genus"
    },
    {
        "id": "1101292",
        "parent_id": "118284",
        "name": "Iodopinae",
        "rank": "section"
    },
    {
        "id": "473396",
        "parent_id": "1565333",
        "name": "Moniliophthora",
        "rank": "genus"
    },
    {
        "id": "473395",
        "parent_id": "473396",
        "name": "Moniliophthora perniciosa",
        "rank": "species"
    },
    {
        "id": "980747",
        "parent_id": "473396",
        "name": "Moniliophthora roreri",
        "rank": "species"
    },
    {
        "id": "1565334",
        "parent_id": "49545",
        "name": "Marasmieae",
        "rank": "subfamily"
    },
    {
        "id": "54067",
        "parent_id": "1565334",
        "name": "Marasmius",
        "rank": "genus"
    },
    {
        "id": "64013",
        "parent_id": "785516",
        "name": "Omphalotaceae",
        "rank": "family"
    },
    {
        "id": "374622",
        "parent_id": "64013",
        "name": "Collybiopsis",
        "rank": "genus"
    },
    {
        "id": "905657",
        "parent_id": "47167",
        "name": "Pleurotineae",
        "rank": "suborder"
    },
    {
        "id": "48495",
        "parent_id": "905657",
        "name": "Pleurotaceae",
        "rank": "family"
    },
    {
        "id": "48496",
        "parent_id": "48495",
        "name": "Pleurotus",
        "rank": "genus"
    },
    {
        "id": "1622282",
        "parent_id": "905657",
        "name": "Resupinataceae",
        "rank": "family"
    },
    {
        "id": "203715",
        "parent_id": "1622282",
        "name": "Resupinatus",
        "rank": "genus"
    },
    {
        "id": "785522",
        "parent_id": "47167",
        "name": "Pluteineae",
        "rank": "suborder"
    },
    {
        "id": "48420",
        "parent_id": "785522",
        "name": "Pluteaceae",
        "rank": "family"
    },
    {
        "id": "60783",
        "parent_id": "48420",
        "name": "Pluteus",
        "rank": "genus"
    },
    {
        "id": "1366820",
        "parent_id": "60783",
        "name": "Hispidoderma",
        "rank": "section"
    },
    {
        "id": "1529302",
        "parent_id": "785522",
        "name": "Volvariellaceae",
        "rank": "family"
    },
    {
        "id": "63421",
        "parent_id": "1529302",
        "name": "Volvariella",
        "rank": "genus"
    },
    {
        "id": "905658",
        "parent_id": "47167",
        "name": "Schizophyllineae",
        "rank": "suborder"
    },
    {
        "id": "54574",
        "parent_id": "905658",
        "name": "Schizophyllaceae",
        "rank": "family"
    },
    {
        "id": "54575",
        "parent_id": "54574",
        "name": "Schizophyllum",
        "rank": "genus"
    },
    {
        "id": "50815",
        "parent_id": "50814",
        "name": "Auriculariales",
        "rank": "order"
    },
    {
        "id": "50816",
        "parent_id": "50815",
        "name": "Auriculariaceae",
        "rank": "family"
    },
    {
        "id": "50817",
        "parent_id": "50816",
        "name": "Auricularia",
        "rank": "genus"
    },
    {
        "id": "1138427",
        "parent_id": "50817",
        "name": "Auricularia auricula-judae",
        "rank": "complex"
    },
    {
        "id": "57519",
        "parent_id": "50814",
        "name": "Hymenochaetales",
        "rank": "order"
    },
    {
        "id": "541370",
        "parent_id": "57519",
        "name": "Rickenellaceae",
        "rank": "family"
    },
    {
        "id": "342590",
        "parent_id": "541370",
        "name": "Cotylidia",
        "rank": "genus"
    },
    {
        "id": "350507",
        "parent_id": "342590",
        "name": "Cotylidia aurantiaca",
        "rank": "species"
    },
    {
        "id": "1468078",
        "parent_id": "57519",
        "name": "Rigidoporaceae",
        "rank": "family"
    },
    {
        "id": "179075",
        "parent_id": "1468078",
        "name": "Rigidoporus",
        "rank": "genus"
    },
    {
        "id": "47380",
        "parent_id": "50814",
        "name": "Polyporales",
        "rank": "order"
    },
    {
        "id": "964622",
        "parent_id": "47380",
        "name": "Irpicaceae",
        "rank": "family"
    },
    {
        "id": "352301",
        "parent_id": "964622",
        "name": "Flavodon",
        "rank": "genus"
    },
    {
        "id": "47379",
        "parent_id": "47380",
        "name": "Polyporaceae",
        "rank": "family"
    },
    {
        "id": "851500",
        "parent_id": "47379",
        "name": "Bresadolia",
        "rank": "genus"
    },
    {
        "id": "179186",
        "parent_id": "47379",
        "name": "Earliella",
        "rank": "genus"
    },
    {
        "id": "179185",
        "parent_id": "179186",
        "name": "Earliella scabrosa",
        "rank": "species"
    },
    {
        "id": "202467",
        "parent_id": "47379",
        "name": "Favolus",
        "rank": "genus"
    },
    {
        "id": "365265653",
        "parent_id": "47379",
        "name": "Ganoderma",
        "rank": "genus"
    },
    {
        "id": "57119397",
        "parent_id": "47379",
        "name": "Ganoderma",
        "rank": "genus"
    },
    {
        "id": "68311",
        "parent_id": "47379",
        "name": "Lentinus",
        "rank": "genus"
    },
    {
        "id": "1203422",
        "parent_id": "68311",
        "name": "Lentinus",
        "rank": "section"
    },
    {
        "id": "44511043",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "261398170",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "268306842",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "268459175",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "268459702",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "270011410",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "270012037",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "278607427",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "284654923",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "361444761",
        "parent_id": "47379",
        "name": "Trametes",
        "rank": "genus"
    },
    {
        "id": "272818282",
        "parent_id": "47379",
        "name": "Trametes sanguinea",
        "rank": "species"
    },
    {
        "id": "40057987",
        "parent_id": "47379",
        "name": "Trametes gibbosa",
        "rank": "species"
    },
    {
        "id": "40057311",
        "parent_id": "47379",
        "name": "Trametes hirsuta",
        "rank": "species"
    },
    {
        "id": "47126",
        "parent_id": "0",
        "name": "Plantae",
        "rank": "kingdom"
    },
    {
        "id": "311249",
        "parent_id": "47126",
        "name": "Bryophyta",
        "rank": "phylum"
    },
    {
        "id": "48372",
        "parent_id": "311249",
        "name": "Bryopsida",
        "rank": "class"
    },
    {
        "id": "67877",
        "parent_id": "48372",
        "name": "Dicranales",
        "rank": "order"
    },
    {
        "id": "982040",
        "parent_id": "67877",
        "name": "Octoblepharaceae",
        "rank": "family"
    },
    {
        "id": "156696",
        "parent_id": "982040",
        "name": "Octoblepharum",
        "rank": "genus"
    },
    {
        "id": "67858",
        "parent_id": "48372",
        "name": "Hypnales",
        "rank": "order"
    },
    {
        "id": "52341",
        "parent_id": "67858",
        "name": "Meteoriaceae",
        "rank": "family"
    },
    {
        "id": "156661",
        "parent_id": "52341",
        "name": "Papillaria",
        "rank": "genus"
    },
    {
        "id": "69910",
        "parent_id": "67858",
        "name": "Neckeraceae",
        "rank": "family"
    },
    {
        "id": "69913",
        "parent_id": "69910",
        "name": "Neckera",
        "rank": "genus"
    },
    {
        "id": "64085",
        "parent_id": "48372",
        "name": "Orthotrichales",
        "rank": "order"
    },
    {
        "id": "64086",
        "parent_id": "64085",
        "name": "Orthotrichaceae",
        "rank": "family"
    },
    {
        "id": "64084",
        "parent_id": "64086",
        "name": "Macromitrium",
        "rank": "genus"
    },
    {
        "id": "50863",
        "parent_id": "47126",
        "name": "Chlorophyta",
        "rank": "phylum"
    },
    {
        "id": "51429",
        "parent_id": "50863",
        "name": "Ulvophyceae",
        "rank": "class"
    },
    {
        "id": "68609",
        "parent_id": "51429",
        "name": "Trentepohliales",
        "rank": "order"
    },
    {
        "id": "68610",
        "parent_id": "68609",
        "name": "Trentepohliaceae",
        "rank": "family"
    },
    {
        "id": "68611",
        "parent_id": "68610",
        "name": "Trentepohlia",
        "rank": "genus"
    },
    {
        "id": "64615",
        "parent_id": "47126",
        "name": "Marchantiophyta",
        "rank": "phylum"
    },
    {
        "id": "152080",
        "parent_id": "64615",
        "name": "Marchantiopsida",
        "rank": "class"
    },
    {
        "id": "1458852",
        "parent_id": "152080",
        "name": "Marchantiidae",
        "rank": "subclass"
    },
    {
        "id": "152699",
        "parent_id": "1458852",
        "name": "Marchantiales",
        "rank": "order"
    },
    {
        "id": "56402",
        "parent_id": "152699",
        "name": "Conocephalaceae",
        "rank": "family"
    },
    {
        "id": "56403",
        "parent_id": "56402",
        "name": "Conocephalum",
        "rank": "genus"
    },
    {
        "id": "211194",
        "parent_id": "47126",
        "name": "Tracheophyta",
        "rank": "phylum"
    },
    {
        "id": "47125",
        "parent_id": "211194",
        "name": "Angiospermae",
        "rank": "subphylum"
    },
    {
        "id": "47163",
        "parent_id": "47125",
        "name": "Liliopsida",
        "rank": "class"
    },
    {
        "id": "48073",
        "parent_id": "47163",
        "name": "Alismatales",
        "rank": "order"
    },
    {
        "id": "48072",
        "parent_id": "48073",
        "name": "Alismataceae",
        "rank": "family"
    },
    {
        "id": "310020834",
        "parent_id": "48072",
        "name": "Limnocharis",
        "rank": "genus"
    },
    {
        "id": "48536",
        "parent_id": "48073",
        "name": "Araceae",
        "rank": "family"
    },
    {
        "id": "467650",
        "parent_id": "48536",
        "name": "Aroideae",
        "rank": "subfamily"
    },
    {
        "id": "937795",
        "parent_id": "467650",
        "name": "Aglaonemateae",
        "rank": "tribe"
    },
    {
        "id": "141512",
        "parent_id": "937795",
        "name": "Aglaonema",
        "rank": "genus"
    },
    {
        "id": "706190",
        "parent_id": "467650",
        "name": "Caladieae",
        "rank": "tribe"
    },
    {
        "id": "312567017",
        "parent_id": "706190",
        "name": "Caladium",
        "rank": "genus"
    },
    {
        "id": "267615235",
        "parent_id": "706190",
        "name": "Caladium",
        "rank": "genus"
    },
    {
        "id": "264711766",
        "parent_id": "706190",
        "name": "Caladium",
        "rank": "genus"
    },
    {
        "id": "267614651",
        "parent_id": "706190",
        "name": "Caladium",
        "rank": "genus"
    },
    {
        "id": "37372822",
        "parent_id": "706190",
        "name": "Caladium",
        "rank": "genus"
    },
    {
        "id": "317617856",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "289575431",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "284673693",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "279041595",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "267615014",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "267614864",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "55091120",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "37786262",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "36515844",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "36514927",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "36514893",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "36514130",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "22568029",
        "parent_id": "706190",
        "name": "Caladium bicolor",
        "rank": "species"
    },
    {
        "id": "143209",
        "parent_id": "706190",
        "name": "Syngonium",
        "rank": "genus"
    },
    {
        "id": "143208",
        "parent_id": "143209",
        "name": "Syngonium podophyllum",
        "rank": "species"
    },
    {
        "id": "141449",
        "parent_id": "706190",
        "name": "Xanthosoma",
        "rank": "genus"
    },
    {
        "id": "937796",
        "parent_id": "467650",
        "name": "Colocasieae",
        "rank": "tribe"
    },
    {
        "id": "272864373",
        "parent_id": "937796",
        "name": "Colocasia esculenta",
        "rank": "species"
    },
    {
        "id": "21879523",
        "parent_id": "937796",
        "name": "Colocasia esculenta",
        "rank": "species"
    },
    {
        "id": "55506931",
        "parent_id": "937796",
        "name": "Colocasia esculenta",
        "rank": "species"
    },
    {
        "id": "398074054",
        "parent_id": "937796",
        "name": "Colocasia esculenta",
        "rank": "species"
    },
    {
        "id": "1356025",
        "parent_id": "467650",
        "name": "Homalomeneae",
        "rank": "tribe"
    },
    {
        "id": "55510556",
        "parent_id": "1356025",
        "name": "Adelonema peltatum",
        "rank": "species"
    },
    {
        "id": "1356024",
        "parent_id": "467650",
        "name": "Philodendreae",
        "rank": "tribe"
    },
    {
        "id": "36511762",
        "parent_id": "1356024",
        "name": "Philodendron subhastatum",
        "rank": "species"
    },
    {
        "id": "347063641",
        "parent_id": "1356024",
        "name": "Philodendron verrucosum",
        "rank": "species"
    },
    {
        "id": "35129517",
        "parent_id": "1356024",
        "name": "Philodendron verrucosum",
        "rank": "species"
    },
    {
        "id": "937802",
        "parent_id": "467650",
        "name": "Pistieae",
        "rank": "tribe"
    },
    {
        "id": "338848511",
        "parent_id": "937802",
        "name": "Pistia stratiotes",
        "rank": "species"
    },
    {
        "id": "706192",
        "parent_id": "467650",
        "name": "Spathicarpeae",
        "rank": "tribe"
    },
    {
        "id": "147272",
        "parent_id": "706192",
        "name": "Dieffenbachia",
        "rank": "genus"
    },
    {
        "id": "869675",
        "parent_id": "48536",
        "name": "Monsteroideae",
        "rank": "subfamily"
    },
    {
        "id": "1356104",
        "parent_id": "869675",
        "name": "Monstereae",
        "rank": "tribe"
    },
    {
        "id": "122522",
        "parent_id": "1356104",
        "name": "Monstera",
        "rank": "genus"
    },
    {
        "id": "132173",
        "parent_id": "122522",
        "name": "Monstera dubia",
        "rank": "species"
    },
    {
        "id": "1356103",
        "parent_id": "869675",
        "name": "Spathiphylleae",
        "rank": "tribe"
    },
    {
        "id": "338849388",
        "parent_id": "1356103",
        "name": "Spathiphyllum",
        "rank": "genus"
    },
    {
        "id": "706189",
        "parent_id": "48536",
        "name": "Pothoideae",
        "rank": "subfamily"
    },
    {
        "id": "1356039",
        "parent_id": "706189",
        "name": "Anthurieae",
        "rank": "tribe"
    },
    {
        "id": "49181",
        "parent_id": "1356039",
        "name": "Anthurium",
        "rank": "genus"
    },
    {
        "id": "1650995",
        "parent_id": "49181",
        "name": "Calomystrium",
        "rank": "section"
    },
    {
        "id": "69235",
        "parent_id": "1650995",
        "name": "Anthurium andraeanum",
        "rank": "species"
    },
    {
        "id": "48866",
        "parent_id": "47163",
        "name": "Arecales",
        "rank": "order"
    },
    {
        "id": "48867",
        "parent_id": "48866",
        "name": "Arecaceae",
        "rank": "family"
    },
    {
        "id": "154972",
        "parent_id": "48867",
        "name": "Arecoideae",
        "rank": "subfamily"
    },
    {
        "id": "1470417",
        "parent_id": "154972",
        "name": "Areceae",
        "rank": "tribe"
    },
    {
        "id": "1535341",
        "parent_id": "1470417",
        "name": "Dypsidinae",
        "rank": "subtribe"
    },
    {
        "id": "272897",
        "parent_id": "1535341",
        "name": "Chrysalidocarpus",
        "rank": "genus"
    },
    {
        "id": "276548",
        "parent_id": "272897",
        "name": "Chrysalidocarpus lutescens",
        "rank": "species"
    },
    {
        "id": "55269",
        "parent_id": "1535341",
        "name": "Dypsis",
        "rank": "genus"
    },
    {
        "id": "1535481",
        "parent_id": "154972",
        "name": "Chamaedoreeae",
        "rank": "tribe"
    },
    {
        "id": "335673352",
        "parent_id": "1535481",
        "name": "Synechanthus warscewiczianus",
        "rank": "species"
    },
    {
        "id": "544534",
        "parent_id": "154972",
        "name": "Cocoseae",
        "rank": "tribe"
    },
    {
        "id": "1535490",
        "parent_id": "544534",
        "name": "Attaleinae",
        "rank": "subtribe"
    },
    {
        "id": "67512",
        "parent_id": "1535490",
        "name": "Attalea",
        "rank": "genus"
    },
    {
        "id": "364316",
        "parent_id": "67512",
        "name": "Attalea colenda",
        "rank": "species"
    },
    {
        "id": "785230",
        "parent_id": "544534",
        "name": "Bactridinae",
        "rank": "subtribe"
    },
    {
        "id": "82541",
        "parent_id": "785230",
        "name": "Astrocaryum",
        "rank": "genus"
    },
    {
        "id": "785925",
        "parent_id": "154972",
        "name": "Iriarteeae",
        "rank": "tribe"
    },
    {
        "id": "141385",
        "parent_id": "785925",
        "name": "Iriartea",
        "rank": "genus"
    },
    {
        "id": "141379",
        "parent_id": "141385",
        "name": "Iriartea deltoidea",
        "rank": "species"
    },
    {
        "id": "776360",
        "parent_id": "48867",
        "name": "Calamoideae",
        "rank": "subfamily"
    },
    {
        "id": "82472",
        "parent_id": "776360",
        "name": "Calameae",
        "rank": "tribe"
    },
    {
        "id": "320010",
        "parent_id": "82472",
        "name": "Salacca",
        "rank": "genus"
    },
    {
        "id": "348724",
        "parent_id": "320010",
        "name": "Salacca zalacca",
        "rank": "species"
    },
    {
        "id": "776554",
        "parent_id": "48867",
        "name": "Ceroxyloideae",
        "rank": "subfamily"
    },
    {
        "id": "180118",
        "parent_id": "776554",
        "name": "Phytelephas",
        "rank": "genus"
    },
    {
        "id": "327363",
        "parent_id": "180118",
        "name": "Phytelephas aequatorialis",
        "rank": "species"
    },
    {
        "id": "475433",
        "parent_id": "48867",
        "name": "Coryphoideae",
        "rank": "subfamily"
    },
    {
        "id": "785994",
        "parent_id": "475433",
        "name": "Livistoneae",
        "rank": "tribe"
    },
    {
        "id": "785766",
        "parent_id": "785994",
        "name": "Livistoninae",
        "rank": "subtribe"
    },
    {
        "id": "129539",
        "parent_id": "785766",
        "name": "Licuala",
        "rank": "genus"
    },
    {
        "id": "785812",
        "parent_id": "475433",
        "name": "Phoeniceae",
        "rank": "tribe"
    },
    {
        "id": "378131676",
        "parent_id": "785812",
        "name": "Phoenix",
        "rank": "genus"
    },
    {
        "id": "414282080",
        "parent_id": "785812",
        "name": "Phoenix",
        "rank": "genus"
    },
    {
        "id": "270339073",
        "parent_id": "785812",
        "name": "Phoenix",
        "rank": "genus"
    },
    {
        "id": "324240361",
        "parent_id": "785812",
        "name": "Phoenix roebelenii",
        "rank": "species"
    },
    {
        "id": "785799",
        "parent_id": "475433",
        "name": "Trachycarpeae",
        "rank": "tribe"
    },
    {
        "id": "50185",
        "parent_id": "785799",
        "name": "Washingtonia",
        "rank": "genus"
    },
    {
        "id": "79521",
        "parent_id": "50185",
        "name": "Washingtonia robusta",
        "rank": "species"
    },
    {
        "id": "47218",
        "parent_id": "47163",
        "name": "Asparagales",
        "rank": "order"
    },
    {
        "id": "55849",
        "parent_id": "47218",
        "name": "Amaryllidaceae",
        "rank": "family"
    },
    {
        "id": "924654",
        "parent_id": "55849",
        "name": "Amaryllidoideae",
        "rank": "subfamily"
    },
    {
        "id": "924785",
        "parent_id": "924654",
        "name": "Hippeastreae",
        "rank": "tribe"
    },
    {
        "id": "924787",
        "parent_id": "924785",
        "name": "Hippeastrinae",
        "rank": "subtribe"
    },
    {
        "id": "51833",
        "parent_id": "924787",
        "name": "Hippeastrum",
        "rank": "genus"
    },
    {
        "id": "163810",
        "parent_id": "51833",
        "name": "Hippeastrum puniceum",
        "rank": "species"
    },
    {
        "id": "47599",
        "parent_id": "47218",
        "name": "Asparagaceae",
        "rank": "family"
    },
    {
        "id": "194780",
        "parent_id": "47599",
        "name": "Agavoideae",
        "rank": "subfamily"
    },
    {
        "id": "339252117",
        "parent_id": "194780",
        "name": "Agave americana",
        "rank": "species"
    },
    {
        "id": "339377971",
        "parent_id": "194780",
        "name": "Agave americana",
        "rank": "species"
    },
    {
        "id": "508840",
        "parent_id": "47599",
        "name": "Asparagoideae",
        "rank": "subfamily"
    },
    {
        "id": "398073776",
        "parent_id": "508840",
        "name": "Asparagus",
        "rank": "genus"
    },
    {
        "id": "274043554",
        "parent_id": "508840",
        "name": "Asparagus",
        "rank": "genus"
    },
    {
        "id": "56243913",
        "parent_id": "508840",
        "name": "Asparagus",
        "rank": "genus"
    },
    {
        "id": "338970746",
        "parent_id": "508840",
        "name": "Asparagus setaceus",
        "rank": "species"
    },
    {
        "id": "475455",
        "parent_id": "47599",
        "name": "Lomandroideae",
        "rank": "subfamily"
    },
    {
        "id": "343378190",
        "parent_id": "475455",
        "name": "Cordyline",
        "rank": "genus"
    },
    {
        "id": "123572",
        "parent_id": "475455",
        "name": "Cordyline fruticosa",
        "rank": "species"
    },
    {
        "id": "508722",
        "parent_id": "47599",
        "name": "Nolinoideae",
        "rank": "subfamily"
    },
    {
        "id": "1426969",
        "parent_id": "508722",
        "name": "Dracaeneae",
        "rank": "tribe"
    },
    {
        "id": "124826",
        "parent_id": "1426969",
        "name": "Dracaena",
        "rank": "genus"
    },
    {
        "id": "126515",
        "parent_id": "124826",
        "name": "Dracaena fragrans",
        "rank": "species"
    },
    {
        "id": "67711",
        "parent_id": "1426969",
        "name": "Sansevieria",
        "rank": "genus"
    },
    {
        "id": "67710",
        "parent_id": "67711",
        "name": "Sansevieria trifasciata",
        "rank": "species"
    },
    {
        "id": "1415175",
        "parent_id": "508722",
        "name": "Ophiopogoneae",
        "rank": "tribe"
    },
    {
        "id": "156681",
        "parent_id": "1415175",
        "name": "Ophiopogon",
        "rank": "genus"
    },
    {
        "id": "507998",
        "parent_id": "47599",
        "name": "Scilloideae",
        "rank": "subfamily"
    },
    {
        "id": "1427976",
        "parent_id": "507998",
        "name": "Hyacintheae",
        "rank": "tribe"
    },
    {
        "id": "400821111",
        "parent_id": "1427976",
        "name": "Ledebouria",
        "rank": "genus"
    },
    {
        "id": "338784977",
        "parent_id": "1427976",
        "name": "Ledebouria",
        "rank": "genus"
    },
    {
        "id": "71400",
        "parent_id": "47218",
        "name": "Asphodelaceae",
        "rank": "family"
    },
    {
        "id": "465618",
        "parent_id": "71400",
        "name": "Asphodeloideae",
        "rank": "subfamily"
    },
    {
        "id": "71956",
        "parent_id": "465618",
        "name": "Aloe",
        "rank": "genus"
    },
    {
        "id": "126882",
        "parent_id": "71956",
        "name": "Aloe vera",
        "rank": "species"
    },
    {
        "id": "576770",
        "parent_id": "465618",
        "name": "Aristaloe",
        "rank": "genus"
    },
    {
        "id": "272914",
        "parent_id": "465618",
        "name": "Haworthia",
        "rank": "genus"
    },
    {
        "id": "576771",
        "parent_id": "465618",
        "name": "Haworthiopsis",
        "rank": "genus"
    },
    {
        "id": "476088",
        "parent_id": "71400",
        "name": "Hemerocallidoideae",
        "rank": "subfamily"
    },
    {
        "id": "82826",
        "parent_id": "476088",
        "name": "Hemerocallis",
        "rank": "genus"
    },
    {
        "id": "47781",
        "parent_id": "47218",
        "name": "Iridaceae",
        "rank": "family"
    },
    {
        "id": "790617",
        "parent_id": "47781",
        "name": "Iridoideae",
        "rank": "subfamily"
    },
    {
        "id": "790636",
        "parent_id": "790617",
        "name": "Trimezieae",
        "rank": "tribe"
    },
    {
        "id": "343377552",
        "parent_id": "790636",
        "name": "Trimezia",
        "rank": "genus"
    },
    {
        "id": "977763",
        "parent_id": "790636",
        "name": "Trimezia candida",
        "rank": "species"
    },
    {
        "id": "284175",
        "parent_id": "790636",
        "name": "Trimezia steyermarkii",
        "rank": "species"
    },
    {
        "id": "47217",
        "parent_id": "47218",
        "name": "Orchidaceae",
        "rank": "family"
    },
    {
        "id": "211065",
        "parent_id": "47217",
        "name": "Cypripedioideae",
        "rank": "subfamily"
    },
    {
        "id": "140381",
        "parent_id": "211065",
        "name": "Phragmipedium",
        "rank": "genus"
    },
    {
        "id": "882554",
        "parent_id": "140381",
        "name": "Lorifolia",
        "rank": "section"
    },
    {
        "id": "501340",
        "parent_id": "882554",
        "name": "Phragmipedium longifolium",
        "rank": "species"
    },
    {
        "id": "738346",
        "parent_id": "47217",
        "name": "Epidendroideae",
        "rank": "subfamily"
    },
    {
        "id": "790382",
        "parent_id": "738346",
        "name": "Arethuseae",
        "rank": "tribe"
    },
    {
        "id": "790385",
        "parent_id": "790382",
        "name": "Sobraliinae",
        "rank": "subtribe"
    },
    {
        "id": "117507",
        "parent_id": "790385",
        "name": "Sobralia",
        "rank": "genus"
    },
    {
        "id": "790381",
        "parent_id": "738346",
        "name": "Collabieae",
        "rank": "tribe"
    },
    {
        "id": "338787754",
        "parent_id": "790381",
        "name": "Spathoglottis",
        "rank": "genus"
    },
    {
        "id": "384498966",
        "parent_id": "790381",
        "name": "Spathoglottis",
        "rank": "genus"
    },
    {
        "id": "546957",
        "parent_id": "738346",
        "name": "Epidendreae",
        "rank": "tribe"
    },
    {
        "id": "601907",
        "parent_id": "546957",
        "name": "Laeliinae",
        "rank": "subtribe"
    },
    {
        "id": "272906",
        "parent_id": "601907",
        "name": "Dimerandra",
        "rank": "genus"
    },
    {
        "id": "933537",
        "parent_id": "272906",
        "name": "Dimerandra rimbachii",
        "rank": "species"
    },
    {
        "id": "54884",
        "parent_id": "601907",
        "name": "Epidendrum",
        "rank": "genus"
    },
    {
        "id": "970386",
        "parent_id": "54884",
        "name": "Epidendrum baumannianum",
        "rank": "species"
    },
    {
        "id": "888423",
        "parent_id": "54884",
        "name": "Epidendrum littorale",
        "rank": "species"
    },
    {
        "id": "1484554",
        "parent_id": "54884",
        "name": "Epidendrum secundum",
        "rank": "complex"
    },
    {
        "id": "633407",
        "parent_id": "1484554",
        "name": "Epidendrum jamiesonis",
        "rank": "species"
    },
    {
        "id": "522537",
        "parent_id": "546957",
        "name": "Pleurothallidinae",
        "rank": "subtribe"
    },
    {
        "id": "140925",
        "parent_id": "522537",
        "name": "Acianthera",
        "rank": "genus"
    },
    {
        "id": "285962",
        "parent_id": "140925",
        "name": "Acianthera angustifolia",
        "rank": "species"
    },
    {
        "id": "117506",
        "parent_id": "522537",
        "name": "Pleurothallis",
        "rank": "genus"
    },
    {
        "id": "141523",
        "parent_id": "522537",
        "name": "Stelis",
        "rank": "genus"
    },
    {
        "id": "291812",
        "parent_id": "141523",
        "name": "Stelis argentata",
        "rank": "species"
    },
    {
        "id": "738348",
        "parent_id": "47217",
        "name": "Orchidoideae",
        "rank": "subfamily"
    },
    {
        "id": "544791",
        "parent_id": "738348",
        "name": "Cranichideae",
        "rank": "tribe"
    },
    {
        "id": "788256",
        "parent_id": "544791",
        "name": "Spiranthinae",
        "rank": "subtribe"
    },
    {
        "id": "335660633",
        "parent_id": "788256",
        "name": "Sacoila",
        "rank": "genus"
    },
    {
        "id": "738347",
        "parent_id": "47217",
        "name": "Vandoideae",
        "rank": "subfamily"
    },
    {
        "id": "606169",
        "parent_id": "738347",
        "name": "Cymbidieae",
        "rank": "tribe"
    },
    {
        "id": "788263",
        "parent_id": "606169",
        "name": "Catasetinae",
        "rank": "subtribe"
    },
    {
        "id": "273408749",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "273411130",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "273419561",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "273420085",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "268939186",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "268939336",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "270536278",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "272325872",
        "parent_id": "788263",
        "name": "Catasetum",
        "rank": "genus"
    },
    {
        "id": "36422746",
        "parent_id": "1645543",
        "name": "Catasetum expansum",
        "rank": "species"
    },
    {
        "id": "21231358",
        "parent_id": "1645543",
        "name": "Catasetum pileatum",
        "rank": "species"
    },
    {
        "id": "268631083",
        "parent_id": "1645545",
        "name": "Catasetum × sodiroi",
        "rank": "hybrid"
    },
    {
        "id": "204930",
        "parent_id": "788263",
        "name": "Clowesia",
        "rank": "genus"
    },
    {
        "id": "380648447",
        "parent_id": "788263",
        "name": "Cycnoches",
        "rank": "genus"
    },
    {
        "id": "273417572",
        "parent_id": "788263",
        "name": "Cycnoches lehmannii",
        "rank": "species"
    },
    {
        "id": "638271",
        "parent_id": "606169",
        "name": "Maxillariinae",
        "rank": "subtribe"
    },
    {
        "id": "117454",
        "parent_id": "638271",
        "name": "Maxillaria",
        "rank": "genus"
    },
    {
        "id": "207024",
        "parent_id": "117454",
        "name": "Maxillaria alba",
        "rank": "species"
    },
    {
        "id": "423895",
        "parent_id": "606169",
        "name": "Oncidiinae",
        "rank": "subtribe"
    },
    {
        "id": "140934",
        "parent_id": "423895",
        "name": "Brassia",
        "rank": "genus"
    },
    {
        "id": "522583",
        "parent_id": "140934",
        "name": "Brassia arcuigera",
        "rank": "species"
    },
    {
        "id": "206247",
        "parent_id": "423895",
        "name": "Cyrtochiloides",
        "rank": "genus"
    },
    {
        "id": "956263",
        "parent_id": "206247",
        "name": "Cyrtochiloides riopalenqueana",
        "rank": "species"
    },
    {
        "id": "317747",
        "parent_id": "423895",
        "name": "Erycina",
        "rank": "genus"
    },
    {
        "id": "317973",
        "parent_id": "317747",
        "name": "Erycina pusilla",
        "rank": "species"
    },
    {
        "id": "140827",
        "parent_id": "423895",
        "name": "Ionopsis",
        "rank": "genus"
    },
    {
        "id": "140822",
        "parent_id": "140827",
        "name": "Ionopsis utricularioides",
        "rank": "species"
    },
    {
        "id": "34709157",
        "parent_id": "423895",
        "name": "Oncidium",
        "rank": "genus"
    },
    {
        "id": "338849620",
        "parent_id": "423895",
        "name": "Oncidium hallii",
        "rank": "species"
    },
    {
        "id": "338828066",
        "parent_id": "423895",
        "name": "Oncidium cirrhosum",
        "rank": "species"
    },
    {
        "id": "140522",
        "parent_id": "423895",
        "name": "Ornithocephalus",
        "rank": "genus"
    },
    {
        "id": "276972",
        "parent_id": "140522",
        "name": "Ornithocephalus bicornis",
        "rank": "species"
    },
    {
        "id": "431511",
        "parent_id": "423895",
        "name": "Psychopsis",
        "rank": "genus"
    },
    {
        "id": "541712",
        "parent_id": "606169",
        "name": "Stanhopeinae",
        "rank": "subtribe"
    },
    {
        "id": "83870",
        "parent_id": "541712",
        "name": "Gongora",
        "rank": "genus"
    },
    {
        "id": "206219",
        "parent_id": "541712",
        "name": "Stanhopea",
        "rank": "genus"
    },
    {
        "id": "738357",
        "parent_id": "738347",
        "name": "Vandeae",
        "rank": "tribe"
    },
    {
        "id": "790410",
        "parent_id": "738357",
        "name": "Polystachyinae",
        "rank": "subtribe"
    },
    {
        "id": "130059",
        "parent_id": "790410",
        "name": "Polystachya",
        "rank": "genus"
    },
    {
        "id": "49146",
        "parent_id": "47163",
        "name": "Commelinales",
        "rank": "order"
    },
    {
        "id": "49147",
        "parent_id": "49146",
        "name": "Commelinaceae",
        "rank": "family"
    },
    {
        "id": "1432346",
        "parent_id": "49147",
        "name": "Commelinoideae",
        "rank": "subfamily"
    },
    {
        "id": "1432348",
        "parent_id": "1432346",
        "name": "Commelineae",
        "rank": "tribe"
    },
    {
        "id": "141203",
        "parent_id": "1432348",
        "name": "Aneilema",
        "rank": "genus"
    },
    {
        "id": "504549",
        "parent_id": "141203",
        "name": "Aneilema umbrosum",
        "rank": "species"
    },
    {
        "id": "881267",
        "parent_id": "504549",
        "name": "Aneilema umbrosum ovato-oblongum",
        "rank": "variety"
    },
    {
        "id": "52893",
        "parent_id": "1432348",
        "name": "Commelina",
        "rank": "genus"
    },
    {
        "id": "1276252",
        "parent_id": "1432346",
        "name": "Tradescantieae",
        "rank": "tribe"
    },
    {
        "id": "49145",
        "parent_id": "1276252",
        "name": "Tradescantia",
        "rank": "genus"
    },
    {
        "id": "52601",
        "parent_id": "49146",
        "name": "Pontederiaceae",
        "rank": "family"
    },
    {
        "id": "71244",
        "parent_id": "52601",
        "name": "Heteranthera",
        "rank": "genus"
    },
    {
        "id": "52602",
        "parent_id": "52601",
        "name": "Pontederia",
        "rank": "genus"
    },
    {
        "id": "62488",
        "parent_id": "47163",
        "name": "Pandanales",
        "rank": "order"
    },
    {
        "id": "71489",
        "parent_id": "62488",
        "name": "Cyclanthaceae",
        "rank": "family"
    },
    {
        "id": "1521966",
        "parent_id": "71489",
        "name": "Carludovicoideae",
        "rank": "subfamily"
    },
    {
        "id": "120241",
        "parent_id": "1521966",
        "name": "Carludovica",
        "rank": "genus"
    },
    {
        "id": "120240",
        "parent_id": "120241",
        "name": "Carludovica palmata",
        "rank": "species"
    },
    {
        "id": "47162",
        "parent_id": "47163",
        "name": "Poales",
        "rank": "order"
    },
    {
        "id": "49570",
        "parent_id": "47162",
        "name": "Bromeliaceae",
        "rank": "family"
    },
    {
        "id": "474338",
        "parent_id": "49570",
        "name": "Bromelioideae",
        "rank": "subfamily"
    },
    {
        "id": "83927",
        "parent_id": "474338",
        "name": "Aechmea",
        "rank": "genus"
    },
    {
        "id": "870147",
        "parent_id": "83927",
        "name": "Aechmea angustifolia",
        "rank": "species"
    },
    {
        "id": "416202",
        "parent_id": "83927",
        "name": "Aechmea fasciata",
        "rank": "species"
    },
    {
        "id": "1431894",
        "parent_id": "83927",
        "name": "Ortgiesia",
        "rank": "subgenus"
    },
    {
        "id": "410766",
        "parent_id": "1431894",
        "name": "Aechmea gamosepala",
        "rank": "species"
    },
    {
        "id": "122967",
        "parent_id": "474338",
        "name": "Ananas",
        "rank": "genus"
    },
    {
        "id": "122965",
        "parent_id": "122967",
        "name": "Ananas comosus",
        "rank": "species"
    },
    {
        "id": "142340",
        "parent_id": "474338",
        "name": "Billbergia",
        "rank": "genus"
    },
    {
        "id": "159269",
        "parent_id": "142340",
        "name": "Billbergia pyramidalis",
        "rank": "species"
    },
    {
        "id": "1585678",
        "parent_id": "142340",
        "name": "Billbergia × windii",
        "rank": "hybrid"
    },
    {
        "id": "141327",
        "parent_id": "474338",
        "name": "Bromelia",
        "rank": "genus"
    },
    {
        "id": "154798",
        "parent_id": "141327",
        "name": "Bromelia pinguin",
        "rank": "species"
    },
    {
        "id": "785852",
        "parent_id": "49570",
        "name": "Pitcairnioideae",
        "rank": "subfamily"
    },
    {
        "id": "141298",
        "parent_id": "785852",
        "name": "Pitcairnia",
        "rank": "genus"
    },
    {
        "id": "273835",
        "parent_id": "141298",
        "name": "Pitcairnia heterophylla",
        "rank": "species"
    },
    {
        "id": "785848",
        "parent_id": "49570",
        "name": "Tillandsioideae",
        "rank": "subfamily"
    },
    {
        "id": "338850566",
        "parent_id": "785848",
        "name": "Guzmania",
        "rank": "genus"
    },
    {
        "id": "338852799",
        "parent_id": "785848",
        "name": "Guzmania",
        "rank": "genus"
    },
    {
        "id": "56686666",
        "parent_id": "785848",
        "name": "Guzmania",
        "rank": "genus"
    },
    {
        "id": "338850023",
        "parent_id": "785848",
        "name": "Guzmania lingulata",
        "rank": "species"
    },
    {
        "id": "16773084",
        "parent_id": "785848",
        "name": "Guzmania monostachia",
        "rank": "species"
    },
    {
        "id": "15997345",
        "parent_id": "785848",
        "name": "Guzmania monostachia",
        "rank": "species"
    },
    {
        "id": "338850802",
        "parent_id": "785848",
        "name": "Guzmania wittmackii",
        "rank": "species"
    },
    {
        "id": "142307",
        "parent_id": "785848",
        "name": "Racinaea",
        "rank": "genus"
    },
    {
        "id": "847409",
        "parent_id": "142307",
        "name": "Racinaea fraseri",
        "rank": "species"
    },
    {
        "id": "339962289",
        "parent_id": "785848",
        "name": "Tillandsia",
        "rank": "genus"
    },
    {
        "id": "56681048",
        "parent_id": "785848",
        "name": "Tillandsia",
        "rank": "genus"
    },
    {
        "id": "56408522",
        "parent_id": "785848",
        "name": "Tillandsia",
        "rank": "genus"
    },
    {
        "id": "414282531",
        "parent_id": "785848",
        "name": "Tillandsia recurvata",
        "rank": "species"
    },
    {
        "id": "339371447",
        "parent_id": "785848",
        "name": "Tillandsia recurvata",
        "rank": "species"
    },
    {
        "id": "339961862",
        "parent_id": "785848",
        "name": "Tillandsia complanata",
        "rank": "species"
    },
    {
        "id": "284672999",
        "parent_id": "785848",
        "name": "Tillandsia complanata",
        "rank": "species"
    },
    {
        "id": "318878049",
        "parent_id": "785848",
        "name": "Tillandsia complanata",
        "rank": "species"
    },
    {
        "id": "44511238",
        "parent_id": "785848",
        "name": "Tillandsia complanata",
        "rank": "species"
    },
    {
        "id": "339256672",
        "parent_id": "956350",
        "name": "Tillandsia incarnata",
        "rank": "species"
    },
    {
        "id": "179348",
        "parent_id": "785848",
        "name": "Werauhia",
        "rank": "genus"
    },
    {
        "id": "47161",
        "parent_id": "47162",
        "name": "Cyperaceae",
        "rank": "family"
    },
    {
        "id": "873509",
        "parent_id": "47161",
        "name": "Cyperoideae",
        "rank": "subfamily"
    },
    {
        "id": "873534",
        "parent_id": "873509",
        "name": "Abildgaardieae",
        "rank": "tribe"
    },
    {
        "id": "72136",
        "parent_id": "873534",
        "name": "Fimbristylis",
        "rank": "genus"
    },
    {
        "id": "924234",
        "parent_id": "873509",
        "name": "Cypereae",
        "rank": "tribe"
    },
    {
        "id": "347433695",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "347092103",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "347067060",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "339257685",
        "parent_id": "924234",
        "name": "Cyperus papyrus",
        "rank": "species"
    },
    {
        "id": "268851107",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "57416462",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "37785489",
        "parent_id": "924234",
        "name": "Cyperus",
        "rank": "genus"
    },
    {
        "id": "47434",
        "parent_id": "47162",
        "name": "Poaceae",
        "rank": "family"
    },
    {
        "id": "201656",
        "parent_id": "47434",
        "name": "Bambusoideae",
        "rank": "subfamily"
    },
    {
        "id": "132112",
        "parent_id": "201656",
        "name": "Bambuseae",
        "rank": "tribe"
    },
    {
        "id": "1136658",
        "parent_id": "132112",
        "name": "Bambusinae",
        "rank": "subtribe"
    },
    {
        "id": "273478931",
        "parent_id": "1136658",
        "name": "Bambusa",
        "rank": "genus"
    },
    {
        "id": "1136660",
        "parent_id": "132112",
        "name": "Guaduinae",
        "rank": "subtribe"
    },
    {
        "id": "42422922",
        "parent_id": "1136660",
        "name": "Guadua",
        "rank": "genus"
    },
    {
        "id": "975051",
        "parent_id": "47434",
        "name": "Chloridoideae",
        "rank": "subfamily"
    },
    {
        "id": "1136703",
        "parent_id": "975051",
        "name": "Zoysieae",
        "rank": "tribe"
    },
    {
        "id": "1136778",
        "parent_id": "1136703",
        "name": "Zoysiinae",
        "rank": "subtribe"
    },
    {
        "id": "41250546",
        "parent_id": "1136778",
        "name": "Zoysia",
        "rank": "genus"
    },
    {
        "id": "35820186",
        "parent_id": "1136778",
        "name": "Zoysia",
        "rank": "genus"
    },
    {
        "id": "326013",
        "parent_id": "47434",
        "name": "Panicoideae",
        "rank": "subfamily"
    },
    {
        "id": "635417",
        "parent_id": "326013",
        "name": "Andropogoneae",
        "rank": "tribe"
    },
    {
        "id": "1138097",
        "parent_id": "635417",
        "name": "Andropogoninae",
        "rank": "subtribe"
    },
    {
        "id": "58356619",
        "parent_id": "1138097",
        "name": "Anatherum",
        "rank": "genus"
    },
    {
        "id": "1138103",
        "parent_id": "635417",
        "name": "Anthistiriinae",
        "rank": "subtribe"
    },
    {
        "id": "56244173",
        "parent_id": "1138103",
        "name": "Cymbopogon citratus",
        "rank": "species"
    },
    {
        "id": "1138112",
        "parent_id": "635417",
        "name": "Saccharinae",
        "rank": "subtribe"
    },
    {
        "id": "16722397",
        "parent_id": "1138112",
        "name": "Saccharum officinarum",
        "rank": "species"
    },
    {
        "id": "1138114",
        "parent_id": "635417",
        "name": "Tripsacinae",
        "rank": "subtribe"
    },
    {
        "id": "37195801",
        "parent_id": "1138114",
        "name": "Zea",
        "rank": "genus"
    },
    {
        "id": "41389882",
        "parent_id": "1138114",
        "name": "Zea mays",
        "rank": "species"
    },
    {
        "id": "325977",
        "parent_id": "326013",
        "name": "Paniceae",
        "rank": "tribe"
    },
    {
        "id": "1138116",
        "parent_id": "325977",
        "name": "Boivinellinae",
        "rank": "subtribe"
    },
    {
        "id": "266819349",
        "parent_id": "1138116",
        "name": "Oplismenus",
        "rank": "genus"
    },
    {
        "id": "40767372",
        "parent_id": "1138116",
        "name": "Oplismenus",
        "rank": "genus"
    },
    {
        "id": "1138117",
        "parent_id": "325977",
        "name": "Cenchrinae",
        "rank": "subtribe"
    },
    {
        "id": "1138119",
        "parent_id": "325977",
        "name": "Melinidinae",
        "rank": "subtribe"
    },
    {
        "id": "42424415",
        "parent_id": "1138119",
        "name": "Urochloa",
        "rank": "genus"
    },
    {
        "id": "956888",
        "parent_id": "326013",
        "name": "Paspaleae",
        "rank": "tribe"
    },
    {
        "id": "1138125",
        "parent_id": "956888",
        "name": "Paspalinae",
        "rank": "subtribe"
    },
    {
        "id": "268325601",
        "parent_id": "1138125",
        "name": "Paspalum",
        "rank": "genus"
    },
    {
        "id": "514989",
        "parent_id": "47434",
        "name": "Pooideae",
        "rank": "subfamily"
    },
    {
        "id": "552962",
        "parent_id": "514989",
        "name": "Poeae",
        "rank": "tribe"
    },
    {
        "id": "1138145",
        "parent_id": "552962",
        "name": "Poinae",
        "rank": "subtribe"
    },
    {
        "id": "339370052",
        "parent_id": "1138145",
        "name": "Poa",
        "rank": "genus"
    },
    {
        "id": "48318",
        "parent_id": "47163",
        "name": "Zingiberales",
        "rank": "order"
    },
    {
        "id": "52343",
        "parent_id": "48318",
        "name": "Cannaceae",
        "rank": "family"
    },
    {
        "id": "127280",
        "parent_id": "52343",
        "name": "Canna",
        "rank": "genus"
    },
    {
        "id": "1535043",
        "parent_id": "127280",
        "name": "Canna × hybrida",
        "rank": "hybrid"
    },
    {
        "id": "71483",
        "parent_id": "48318",
        "name": "Costaceae",
        "rank": "family"
    },
    {
        "id": "132202",
        "parent_id": "71483",
        "name": "Costus",
        "rank": "genus"
    },
    {
        "id": "71532",
        "parent_id": "48318",
        "name": "Heliconiaceae",
        "rank": "family"
    },
    {
        "id": "343714242",
        "parent_id": "71532",
        "name": "Heliconia",
        "rank": "genus"
    },
    {
        "id": "314687516",
        "parent_id": "71532",
        "name": "Heliconia",
        "rank": "genus"
    },
    {
        "id": "57413413",
        "parent_id": "71532",
        "name": "Heliconia",
        "rank": "genus"
    },
    {
        "id": "293173823",
        "parent_id": "71532",
        "name": "Heliconia",
        "rank": "genus"
    },
    {
        "id": "23086306",
        "parent_id": "71532",
        "name": "Heliconia psittacorum",
        "rank": "species"
    },
    {
        "id": "34334642",
        "parent_id": "71532",
        "name": "Heliconia latispatha",
        "rank": "species"
    },
    {
        "id": "68038",
        "parent_id": "48318",
        "name": "Marantaceae",
        "rank": "family"
    },
    {
        "id": "61535070",
        "parent_id": "68038",
        "name": "Calathea",
        "rank": "genus"
    },
    {
        "id": "40981295",
        "parent_id": "68038",
        "name": "Calathea",
        "rank": "genus"
    },
    {
        "id": "34334545",
        "parent_id": "68038",
        "name": "Calathea lutea",
        "rank": "species"
    },
    {
        "id": "341761494",
        "parent_id": "68038",
        "name": "Calathea lutea",
        "rank": "species"
    },
    {
        "id": "338256984",
        "parent_id": "68038",
        "name": "Goeppertia",
        "rank": "genus"
    },
    {
        "id": "42335158",
        "parent_id": "68038",
        "name": "Goeppertia metallica",
        "rank": "species"
    },
    {
        "id": "40985649",
        "parent_id": "68038",
        "name": "Goeppertia metallica",
        "rank": "species"
    },
    {
        "id": "338849715",
        "parent_id": "68038",
        "name": "Goeppertia zebrina",
        "rank": "species"
    },
    {
        "id": "126246",
        "parent_id": "68038",
        "name": "Maranta",
        "rank": "genus"
    },
    {
        "id": "366346",
        "parent_id": "126246",
        "name": "Maranta leuconeura",
        "rank": "species"
    },
    {
        "id": "180080",
        "parent_id": "68038",
        "name": "Stromanthe",
        "rank": "genus"
    },
    {
        "id": "62910",
        "parent_id": "48318",
        "name": "Musaceae",
        "rank": "family"
    },
    {
        "id": "281592107",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "44510488",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "57416958",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "58137000",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "45619482",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "56996618",
        "parent_id": "62910",
        "name": "Musa acuminata",
        "rank": "species"
    },
    {
        "id": "285984385",
        "parent_id": "62910",
        "name": "Musa velutina",
        "rank": "species"
    },
    {
        "id": "380650623",
        "parent_id": "62910",
        "name": "Musa × paradisiaca",
        "rank": "hybrid"
    },
    {
        "id": "40906315",
        "parent_id": "62910",
        "name": "Musa × paradisiaca",
        "rank": "hybrid"
    },
    {
        "id": "48317",
        "parent_id": "48318",
        "name": "Strelitziaceae",
        "rank": "family"
    },
    {
        "id": "68066",
        "parent_id": "48317",
        "name": "Ravenala",
        "rank": "genus"
    },
    {
        "id": "52496",
        "parent_id": "48318",
        "name": "Zingiberaceae",
        "rank": "family"
    },
    {
        "id": "1074960",
        "parent_id": "52496",
        "name": "Alpinioideae",
        "rank": "subfamily"
    },
    {
        "id": "1074961",
        "parent_id": "1074960",
        "name": "Alpinieae",
        "rank": "tribe"
    },
    {
        "id": "123736",
        "parent_id": "1074961",
        "name": "Alpinia",
        "rank": "genus"
    },
    {
        "id": "154466",
        "parent_id": "123736",
        "name": "Alpinia purpurata",
        "rank": "species"
    },
    {
        "id": "1074962",
        "parent_id": "52496",
        "name": "Zingiberoideae",
        "rank": "subfamily"
    },
    {
        "id": "1255099",
        "parent_id": "1074962",
        "name": "Zingibereae",
        "rank": "tribe"
    },
    {
        "id": "119267",
        "parent_id": "1255099",
        "name": "Curcuma",
        "rank": "genus"
    },
    {
        "id": "1036566",
        "parent_id": "119267",
        "name": "Curcuma",
        "rank": "subgenus"
    },
    {
        "id": "119386",
        "parent_id": "1036566",
        "name": "Curcuma longa",
        "rank": "species"
    },
    {
        "id": "47124",
        "parent_id": "47125",
        "name": "Magnoliopsida",
        "rank": "class"
    },
    {
        "id": "48700",
        "parent_id": "47124",
        "name": "Apiales",
        "rank": "order"
    },
    {
        "id": "48699",
        "parent_id": "48700",
        "name": "Apiaceae",
        "rank": "family"
    },
    {
        "id": "790553",
        "parent_id": "48699",
        "name": "Apioideae",
        "rank": "subfamily"
    },
    {
        "id": "525432",
        "parent_id": "48699",
        "name": "Saniculoideae",
        "rank": "subfamily"
    },
    {
        "id": "790556",
        "parent_id": "525432",
        "name": "Saniculeae",
        "rank": "tribe"
    },
    {
        "id": "57628",
        "parent_id": "790556",
        "name": "Eryngium",
        "rank": "genus"
    },
    {
        "id": "162702",
        "parent_id": "57628",
        "name": "Eryngium foetidum",
        "rank": "species"
    },
    {
        "id": "52849",
        "parent_id": "48700",
        "name": "Araliaceae",
        "rank": "family"
    },
    {
        "id": "525719",
        "parent_id": "52849",
        "name": "Aralioideae",
        "rank": "subfamily"
    },
    {
        "id": "133457",
        "parent_id": "525719",
        "name": "Polyscias",
        "rank": "genus"
    },
    {
        "id": "525720",
        "parent_id": "52849",
        "name": "Hydrocotyloideae",
        "rank": "subfamily"
    },
    {
        "id": "56917",
        "parent_id": "525720",
        "name": "Hydrocotyle",
        "rank": "genus"
    },
    {
        "id": "47605",
        "parent_id": "47124",
        "name": "Asterales",
        "rank": "order"
    },
    {
        "id": "47604",
        "parent_id": "47605",
        "name": "Asteraceae",
        "rank": "family"
    },
    {
        "id": "632790",
        "parent_id": "47604",
        "name": "Asteroideae",
        "rank": "subfamily"
    },
    {
        "id": "373844",
        "parent_id": "632790",
        "name": "Anthemideae",
        "rank": "tribe"
    },
    {
        "id": "900983",
        "parent_id": "373844",
        "name": "Artemisiinae",
        "rank": "subtribe"
    },
    {
        "id": "53808",
        "parent_id": "900983",
        "name": "Chrysanthemum",
        "rank": "genus"
    },
    {
        "id": "900988",
        "parent_id": "373844",
        "name": "Matricariinae",
        "rank": "subtribe"
    },
    {
        "id": "52845",
        "parent_id": "900988",
        "name": "Matricaria",
        "rank": "genus"
    },
    {
        "id": "77965",
        "parent_id": "52845",
        "name": "Matricaria chamomilla",
        "rank": "species"
    },
    {
        "id": "461542",
        "parent_id": "632790",
        "name": "Astereae",
        "rank": "tribe"
    },
    {
        "id": "902614",
        "parent_id": "461542",
        "name": "Baccharidinae",
        "rank": "subtribe"
    },
    {
        "id": "52111",
        "parent_id": "902614",
        "name": "Baccharis",
        "rank": "genus"
    },
    {
        "id": "972882",
        "parent_id": "461542",
        "name": "Conyzinae",
        "rank": "subtribe"
    },
    {
        "id": "50879",
        "parent_id": "972882",
        "name": "Erigeron",
        "rank": "genus"
    },
    {
        "id": "1608015",
        "parent_id": "50879",
        "name": "Conyza",
        "rank": "section"
    },
    {
        "id": "76904",
        "parent_id": "1608015",
        "name": "Erigeron bonariensis",
        "rank": "species"
    },
    {
        "id": "1265662",
        "parent_id": "461542",
        "name": "Homochrominae",
        "rank": "subtribe"
    },
    {
        "id": "61758",
        "parent_id": "1265662",
        "name": "Felicia",
        "rank": "genus"
    },
    {
        "id": "972608",
        "parent_id": "461542",
        "name": "Symphyotrichinae",
        "rank": "subtribe"
    },
    {
        "id": "56112",
        "parent_id": "972608",
        "name": "Symphyotrichum",
        "rank": "genus"
    },
    {
        "id": "568277",
        "parent_id": "632790",
        "name": "Coreopsideae",
        "rank": "tribe"
    },
    {
        "id": "50204",
        "parent_id": "568277",
        "name": "Bidens",
        "rank": "genus"
    },
    {
        "id": "68563",
        "parent_id": "568277",
        "name": "Cosmos",
        "rank": "genus"
    },
    {
        "id": "160941",
        "parent_id": "68563",
        "name": "Cosmos caudatus",
        "rank": "species"
    },
    {
        "id": "347000404",
        "parent_id": "568277",
        "name": "Dahlia",
        "rank": "genus"
    },
    {
        "id": "34261175",
        "parent_id": "568277",
        "name": "Dahlia",
        "rank": "genus"
    },
    {
        "id": "41388852",
        "parent_id": "568277",
        "name": "Dahlia pinnata",
        "rank": "species"
    },
    {
        "id": "153419",
        "parent_id": "632790",
        "name": "Eupatorieae",
        "rank": "tribe"
    },
    {
        "id": "901042",
        "parent_id": "153419",
        "name": "Adenostemmatinae",
        "rank": "subtribe"
    },
    {
        "id": "142034",
        "parent_id": "901042",
        "name": "Adenostemma",
        "rank": "genus"
    },
    {
        "id": "901044",
        "parent_id": "153419",
        "name": "Ageratinae",
        "rank": "subtribe"
    },
    {
        "id": "40332557",
        "parent_id": "901044",
        "name": "Ageratum conyzoides",
        "rank": "species"
    },
    {
        "id": "901068",
        "parent_id": "153419",
        "name": "Praxelinae",
        "rank": "subtribe"
    },
    {
        "id": "154029",
        "parent_id": "901068",
        "name": "Chromolaena",
        "rank": "genus"
    },
    {
        "id": "288987",
        "parent_id": "154029",
        "name": "Chromolaena laevigata",
        "rank": "species"
    },
    {
        "id": "324787",
        "parent_id": "632790",
        "name": "Gnaphalieae",
        "rank": "tribe"
    },
    {
        "id": "1410494",
        "parent_id": "324787",
        "name": "Gnaphaliinae",
        "rank": "subtribe"
    },
    {
        "id": "338976711",
        "parent_id": "1410494",
        "name": "Pseudognaphalium",
        "rank": "genus"
    },
    {
        "id": "605446",
        "parent_id": "632790",
        "name": "Heliantheae",
        "rank": "tribe"
    },
    {
        "id": "639448",
        "parent_id": "605446",
        "name": "Ecliptinae",
        "rank": "subtribe"
    },
    {
        "id": "72110",
        "parent_id": "639448",
        "name": "Eclipta",
        "rank": "genus"
    },
    {
        "id": "76765",
        "parent_id": "72110",
        "name": "Eclipta prostrata",
        "rank": "species"
    },
    {
        "id": "246103",
        "parent_id": "639448",
        "name": "Sphagneticola",
        "rank": "genus"
    },
    {
        "id": "901801",
        "parent_id": "605446",
        "name": "Helianthinae",
        "rank": "subtribe"
    },
    {
        "id": "290309163",
        "parent_id": "901801",
        "name": "Tithonia diversifolia",
        "rank": "species"
    },
    {
        "id": "960960",
        "parent_id": "605446",
        "name": "Spilanthinae",
        "rank": "subtribe"
    },
    {
        "id": "121286",
        "parent_id": "960960",
        "name": "Acmella",
        "rank": "genus"
    },
    {
        "id": "960953",
        "parent_id": "605446",
        "name": "Zinniinae",
        "rank": "subtribe"
    },
    {
        "id": "132450",
        "parent_id": "960953",
        "name": "Zinnia",
        "rank": "genus"
    },
    {
        "id": "546205",
        "parent_id": "632790",
        "name": "Millerieae",
        "rank": "tribe"
    },
    {
        "id": "977736",
        "parent_id": "546205",
        "name": "Galinsoginae",
        "rank": "subtribe"
    },
    {
        "id": "338980759",
        "parent_id": "977736",
        "name": "Galinsoga quadriradiata",
        "rank": "species"
    },
    {
        "id": "272632",
        "parent_id": "977736",
        "name": "Schistocarpha",
        "rank": "genus"
    },
    {
        "id": "288693",
        "parent_id": "272632",
        "name": "Schistocarpha eupatorioides",
        "rank": "species"
    },
    {
        "id": "632796",
        "parent_id": "632790",
        "name": "Neurolaeneae",
        "rank": "tribe"
    },
    {
        "id": "1652309",
        "parent_id": "632796",
        "name": "Neurolaeninae",
        "rank": "subtribe"
    },
    {
        "id": "156704",
        "parent_id": "1652309",
        "name": "Neurolaena",
        "rank": "genus"
    },
    {
        "id": "1652310",
        "parent_id": "156704",
        "name": "Neurolaena",
        "rank": "section"
    },
    {
        "id": "165697",
        "parent_id": "1652310",
        "name": "Neurolaena lobata",
        "rank": "species"
    },
    {
        "id": "568270",
        "parent_id": "632790",
        "name": "Senecioneae",
        "rank": "tribe"
    },
    {
        "id": "901794",
        "parent_id": "568270",
        "name": "Senecioninae",
        "rank": "subtribe"
    },
    {
        "id": "121288",
        "parent_id": "901794",
        "name": "Emilia",
        "rank": "genus"
    },
    {
        "id": "129103",
        "parent_id": "121288",
        "name": "Emilia fosbergii",
        "rank": "species"
    },
    {
        "id": "704278",
        "parent_id": "121288",
        "name": "Emilia praetermissa",
        "rank": "species"
    },
    {
        "id": "156464",
        "parent_id": "901794",
        "name": "Pseudogynoxys",
        "rank": "genus"
    },
    {
        "id": "442685",
        "parent_id": "156464",
        "name": "Pseudogynoxys engleri",
        "rank": "species"
    },
    {
        "id": "53207",
        "parent_id": "901794",
        "name": "Senecio",
        "rank": "genus"
    },
    {
        "id": "1027368",
        "parent_id": "53207",
        "name": "Senecio leucostachys",
        "rank": "species"
    },
    {
        "id": "627061",
        "parent_id": "632790",
        "name": "Tageteae",
        "rank": "tribe"
    },
    {
        "id": "72389",
        "parent_id": "627061",
        "name": "Tagetes",
        "rank": "genus"
    },
    {
        "id": "447425",
        "parent_id": "47604",
        "name": "Cichorioideae",
        "rank": "subfamily"
    },
    {
        "id": "359450",
        "parent_id": "447425",
        "name": "Cichorieae",
        "rank": "tribe"
    },
    {
        "id": "632703",
        "parent_id": "359450",
        "name": "Hyoseridinae",
        "rank": "subtribe"
    },
    {
        "id": "414274914",
        "parent_id": "632703",
        "name": "Sonchus oleraceus",
        "rank": "species"
    },
    {
        "id": "59536293",
        "parent_id": "632703",
        "name": "Sonchus oleraceus",
        "rank": "species"
    },
    {
        "id": "632704",
        "parent_id": "359450",
        "name": "Lactucinae",
        "rank": "subtribe"
    },
    {
        "id": "53106",
        "parent_id": "632704",
        "name": "Lactuca",
        "rank": "genus"
    },
    {
        "id": "627051",
        "parent_id": "47604",
        "name": "Mutisioideae",
        "rank": "subfamily"
    },
    {
        "id": "632768",
        "parent_id": "627051",
        "name": "Mutisieae",
        "rank": "tribe"
    },
    {
        "id": "121997",
        "parent_id": "632768",
        "name": "Chaptalia",
        "rank": "genus"
    },
    {
        "id": "1442431",
        "parent_id": "47604",
        "name": "Vernonioideae",
        "rank": "subfamily"
    },
    {
        "id": "632785",
        "parent_id": "1442431",
        "name": "Arctotideae",
        "rank": "tribe"
    },
    {
        "id": "632806",
        "parent_id": "632785",
        "name": "Gorteriinae",
        "rank": "subtribe"
    },
    {
        "id": "56151",
        "parent_id": "632806",
        "name": "Gazania",
        "rank": "genus"
    },
    {
        "id": "632786",
        "parent_id": "1442431",
        "name": "Liabeae",
        "rank": "tribe"
    },
    {
        "id": "938488",
        "parent_id": "632786",
        "name": "Liabinae",
        "rank": "subtribe"
    },
    {
        "id": "186113",
        "parent_id": "938488",
        "name": "Liabum",
        "rank": "genus"
    },
    {
        "id": "361887",
        "parent_id": "1442431",
        "name": "Vernonieae",
        "rank": "tribe"
    },
    {
        "id": "939481",
        "parent_id": "361887",
        "name": "Lychnophorinae",
        "rank": "subtribe"
    },
    {
        "id": "156987",
        "parent_id": "939481",
        "name": "Centratherum",
        "rank": "genus"
    },
    {
        "id": "160297",
        "parent_id": "156987",
        "name": "Centratherum punctatum",
        "rank": "species"
    },
    {
        "id": "48040",
        "parent_id": "47605",
        "name": "Campanulaceae",
        "rank": "family"
    },
    {
        "id": "850993",
        "parent_id": "48040",
        "name": "Lobelioideae",
        "rank": "subfamily"
    },
    {
        "id": "154830",
        "parent_id": "850993",
        "name": "Hippobroma",
        "rank": "genus"
    },
    {
        "id": "154827",
        "parent_id": "154830",
        "name": "Hippobroma longiflora",
        "rank": "species"
    },
    {
        "id": "523723",
        "parent_id": "47124",
        "name": "Boraginales",
        "rank": "order"
    },
    {
        "id": "48150",
        "parent_id": "523723",
        "name": "Boraginaceae",
        "rank": "family"
    },
    {
        "id": "795676",
        "parent_id": "48150",
        "name": "Cordioideae",
        "rank": "subfamily"
    },
    {
        "id": "62841",
        "parent_id": "795676",
        "name": "Cordia",
        "rank": "genus"
    },
    {
        "id": "209896",
        "parent_id": "62841",
        "name": "Cordia alliodora",
        "rank": "species"
    },
    {
        "id": "795679",
        "parent_id": "48150",
        "name": "Heliotropioideae",
        "rank": "subfamily"
    },
    {
        "id": "48896",
        "parent_id": "795679",
        "name": "Heliotropium",
        "rank": "genus"
    },
    {
        "id": "71275",
        "parent_id": "47124",
        "name": "Brassicales",
        "rank": "order"
    },
    {
        "id": "47204",
        "parent_id": "71275",
        "name": "Brassicaceae",
        "rank": "family"
    },
    {
        "id": "1473853",
        "parent_id": "47204",
        "name": "Brassicoideae",
        "rank": "subfamily"
    },
    {
        "id": "1473859",
        "parent_id": "1473853",
        "name": "Camelinodae",
        "rank": "supertribe"
    },
    {
        "id": "792444",
        "parent_id": "1473859",
        "name": "Lepidieae",
        "rank": "tribe"
    },
    {
        "id": "47203",
        "parent_id": "792444",
        "name": "Lepidium",
        "rank": "genus"
    },
    {
        "id": "62822",
        "parent_id": "71275",
        "name": "Caricaceae",
        "rank": "family"
    },
    {
        "id": "62823",
        "parent_id": "62822",
        "name": "Carica",
        "rank": "genus"
    },
    {
        "id": "62811",
        "parent_id": "62823",
        "name": "Carica papaya",
        "rank": "species"
    },
    {
        "id": "71409",
        "parent_id": "71275",
        "name": "Cleomaceae",
        "rank": "family"
    },
    {
        "id": "56751",
        "parent_id": "71409",
        "name": "Cleome",
        "rank": "genus"
    },
    {
        "id": "54330",
        "parent_id": "71275",
        "name": "Tropaeolaceae",
        "rank": "family"
    },
    {
        "id": "54331",
        "parent_id": "54330",
        "name": "Tropaeolum",
        "rank": "genus"
    },
    {
        "id": "54329",
        "parent_id": "54331",
        "name": "Tropaeolum majus",
        "rank": "species"
    },
    {
        "id": "47366",
        "parent_id": "47124",
        "name": "Caryophyllales",
        "rank": "order"
    },
    {
        "id": "49320",
        "parent_id": "47366",
        "name": "Aizoaceae",
        "rank": "family"
    },
    {
        "id": "624228",
        "parent_id": "49320",
        "name": "Ruschioideae",
        "rank": "subfamily"
    },
    {
        "id": "624231",
        "parent_id": "624228",
        "name": "Ruschieae",
        "rank": "tribe"
    },
    {
        "id": "49323",
        "parent_id": "624231",
        "name": "Carpobrotus",
        "rank": "genus"
    },
    {
        "id": "52327",
        "parent_id": "47366",
        "name": "Amaranthaceae",
        "rank": "family"
    },
    {
        "id": "929251",
        "parent_id": "52327",
        "name": "Amaranthoideae",
        "rank": "subfamily"
    },
    {
        "id": "52326",
        "parent_id": "929251",
        "name": "Amaranthus",
        "rank": "genus"
    },
    {
        "id": "127364",
        "parent_id": "929251",
        "name": "Celosia",
        "rank": "genus"
    },
    {
        "id": "466451",
        "parent_id": "127364",
        "name": "Celosia spicata",
        "rank": "species"
    },
    {
        "id": "929252",
        "parent_id": "52327",
        "name": "Betoideae",
        "rank": "subfamily"
    },
    {
        "id": "931352",
        "parent_id": "929252",
        "name": "Beteae",
        "rank": "tribe"
    },
    {
        "id": "54499",
        "parent_id": "931352",
        "name": "Beta",
        "rank": "genus"
    },
    {
        "id": "929250",
        "parent_id": "52327",
        "name": "Gomphrenoideae",
        "rank": "subfamily"
    },
    {
        "id": "62885",
        "parent_id": "929250",
        "name": "Alternanthera",
        "rank": "genus"
    },
    {
        "id": "47903",
        "parent_id": "47366",
        "name": "Cactaceae",
        "rank": "family"
    },
    {
        "id": "335455",
        "parent_id": "47903",
        "name": "Cactoideae",
        "rank": "subfamily"
    },
    {
        "id": "514201",
        "parent_id": "335455",
        "name": "Cacteae",
        "rank": "tribe"
    },
    {
        "id": "68192",
        "parent_id": "514201",
        "name": "Mammillaria",
        "rank": "genus"
    },
    {
        "id": "207136",
        "parent_id": "68192",
        "name": "Mammillaria decipiens",
        "rank": "species"
    },
    {
        "id": "273594",
        "parent_id": "68192",
        "name": "Mammillaria elongata",
        "rank": "species"
    },
    {
        "id": "273629",
        "parent_id": "68192",
        "name": "Mammillaria vetula",
        "rank": "species"
    },
    {
        "id": "354647",
        "parent_id": "273629",
        "name": "Mammillaria vetula gracilis",
        "rank": "subspecies"
    },
    {
        "id": "471788",
        "parent_id": "335455",
        "name": "Hylocereeae",
        "rank": "tribe"
    },
    {
        "id": "156122",
        "parent_id": "471788",
        "name": "Selenicereus",
        "rank": "genus"
    },
    {
        "id": "328112",
        "parent_id": "156122",
        "name": "Selenicereus megalanthus",
        "rank": "species"
    },
    {
        "id": "543210",
        "parent_id": "335455",
        "name": "Notocacteae",
        "rank": "tribe"
    },
    {
        "id": "346008",
        "parent_id": "543210",
        "name": "Parodia",
        "rank": "genus"
    },
    {
        "id": "347903",
        "parent_id": "346008",
        "name": "Parodia magnifica",
        "rank": "species"
    },
    {
        "id": "441727",
        "parent_id": "346008",
        "name": "Parodia scopa",
        "rank": "species"
    },
    {
        "id": "871625",
        "parent_id": "335455",
        "name": "Rhipsalideae",
        "rank": "tribe"
    },
    {
        "id": "51224",
        "parent_id": "871625",
        "name": "Schlumbergera",
        "rank": "genus"
    },
    {
        "id": "51223",
        "parent_id": "51224",
        "name": "Schlumbergera truncata",
        "rank": "species"
    },
    {
        "id": "714036",
        "parent_id": "335455",
        "name": "Trichocereeae",
        "rank": "tribe"
    },
    {
        "id": "355509",
        "parent_id": "714036",
        "name": "Cleistocactus",
        "rank": "genus"
    },
    {
        "id": "355508",
        "parent_id": "355509",
        "name": "Cleistocactus winteri",
        "rank": "species"
    },
    {
        "id": "63213",
        "parent_id": "714036",
        "name": "Echinopsis",
        "rank": "genus"
    },
    {
        "id": "438589",
        "parent_id": "63213",
        "name": "Echinopsis oxygona",
        "rank": "species"
    },
    {
        "id": "429186",
        "parent_id": "714036",
        "name": "Lobivia",
        "rank": "genus"
    },
    {
        "id": "870020",
        "parent_id": "429186",
        "name": "Lobivia maximiliana",
        "rank": "species"
    },
    {
        "id": "870021",
        "parent_id": "870020",
        "name": "Lobivia maximiliana caespitosa",
        "rank": "subspecies"
    },
    {
        "id": "461783",
        "parent_id": "47903",
        "name": "Opuntioideae",
        "rank": "subfamily"
    },
    {
        "id": "871622",
        "parent_id": "461783",
        "name": "Opuntieae",
        "rank": "tribe"
    },
    {
        "id": "47902",
        "parent_id": "871622",
        "name": "Opuntia",
        "rank": "genus"
    },
    {
        "id": "1491691",
        "parent_id": "47902",
        "name": "Nopalea",
        "rank": "subgenus"
    },
    {
        "id": "165876",
        "parent_id": "1491691",
        "name": "Opuntia cochenillifera",
        "rank": "species"
    },
    {
        "id": "48567",
        "parent_id": "47366",
        "name": "Caryophyllaceae",
        "rank": "family"
    },
    {
        "id": "791473",
        "parent_id": "48567",
        "name": "Caryophylloideae",
        "rank": "subfamily"
    },
    {
        "id": "791474",
        "parent_id": "791473",
        "name": "Caryophylleae",
        "rank": "tribe"
    },
    {
        "id": "415690241",
        "parent_id": "791474",
        "name": "Dianthus",
        "rank": "genus"
    },
    {
        "id": "18355891",
        "parent_id": "791474",
        "name": "Dianthus barbatus",
        "rank": "species"
    },
    {
        "id": "791433",
        "parent_id": "48567",
        "name": "Polycarpeae",
        "rank": "tribe"
    },
    {
        "id": "48568",
        "parent_id": "791433",
        "name": "Drymaria",
        "rank": "genus"
    },
    {
        "id": "48556",
        "parent_id": "48568",
        "name": "Drymaria cordata",
        "rank": "species"
    },
    {
        "id": "50256",
        "parent_id": "47366",
        "name": "Nyctaginaceae",
        "rank": "family"
    },
    {
        "id": "347434863",
        "parent_id": "50256",
        "name": "Bougainvillea",
        "rank": "genus"
    },
    {
        "id": "270338740",
        "parent_id": "50256",
        "name": "Bougainvillea",
        "rank": "genus"
    },
    {
        "id": "16227874",
        "parent_id": "50256",
        "name": "Bougainvillea",
        "rank": "genus"
    },
    {
        "id": "317286771",
        "parent_id": "50256",
        "name": "Bougainvillea spectabilis",
        "rank": "species"
    },
    {
        "id": "402002778",
        "parent_id": "50256",
        "name": "Mirabilis jalapa",
        "rank": "species"
    },
    {
        "id": "269870417",
        "parent_id": "50256",
        "name": "Mirabilis jalapa",
        "rank": "species"
    },
    {
        "id": "40331802",
        "parent_id": "50256",
        "name": "Mirabilis jalapa",
        "rank": "species"
    },
    {
        "id": "16977855",
        "parent_id": "50256",
        "name": "Mirabilis jalapa",
        "rank": "species"
    },
    {
        "id": "576365",
        "parent_id": "47366",
        "name": "Petiveriaceae",
        "rank": "family"
    },
    {
        "id": "156625",
        "parent_id": "576365",
        "name": "Petiveria",
        "rank": "genus"
    },
    {
        "id": "166545",
        "parent_id": "156625",
        "name": "Petiveria alliacea",
        "rank": "species"
    },
    {
        "id": "48382",
        "parent_id": "47366",
        "name": "Polygonaceae",
        "rank": "family"
    },
    {
        "id": "922207",
        "parent_id": "48382",
        "name": "Eriogonoideae",
        "rank": "subfamily"
    },
    {
        "id": "48381",
        "parent_id": "922207",
        "name": "Antigonon",
        "rank": "genus"
    },
    {
        "id": "922214",
        "parent_id": "922207",
        "name": "Triplarideae",
        "rank": "tribe"
    },
    {
        "id": "186648",
        "parent_id": "922214",
        "name": "Triplaris",
        "rank": "genus"
    },
    {
        "id": "922206",
        "parent_id": "48382",
        "name": "Polygonoideae",
        "rank": "subfamily"
    },
    {
        "id": "922225",
        "parent_id": "922206",
        "name": "Persicarieae",
        "rank": "tribe"
    },
    {
        "id": "922227",
        "parent_id": "922225",
        "name": "Persicariinae",
        "rank": "subtribe"
    },
    {
        "id": "61787",
        "parent_id": "922227",
        "name": "Persicaria",
        "rank": "genus"
    },
    {
        "id": "78451",
        "parent_id": "61787",
        "name": "Persicaria capitata",
        "rank": "species"
    },
    {
        "id": "922242",
        "parent_id": "922206",
        "name": "Rumiceae",
        "rank": "tribe"
    },
    {
        "id": "53196",
        "parent_id": "922242",
        "name": "Rumex",
        "rank": "genus"
    },
    {
        "id": "47365",
        "parent_id": "47366",
        "name": "Portulacaceae",
        "rank": "family"
    },
    {
        "id": "346305255",
        "parent_id": "47365",
        "name": "Portulaca",
        "rank": "genus"
    },
    {
        "id": "17001103",
        "parent_id": "47365",
        "name": "Portulaca",
        "rank": "genus"
    },
    {
        "id": "413689708",
        "parent_id": "47365",
        "name": "Portulaca",
        "rank": "genus"
    },
    {
        "id": "40332011",
        "parent_id": "47365",
        "name": "Portulaca grandiflora",
        "rank": "species"
    },
    {
        "id": "327290558",
        "parent_id": "47365",
        "name": "Portulaca umbraticola",
        "rank": "species"
    },
    {
        "id": "270309835",
        "parent_id": "47365",
        "name": "Portulaca umbraticola",
        "rank": "species"
    },
    {
        "id": "57967002",
        "parent_id": "47365",
        "name": "Portulaca umbraticola",
        "rank": "species"
    },
    {
        "id": "16977337",
        "parent_id": "47365",
        "name": "Portulaca umbraticola",
        "rank": "species"
    },
    {
        "id": "16301892",
        "parent_id": "47365",
        "name": "Portulaca umbraticola",
        "rank": "species"
    },
    {
        "id": "71639",
        "parent_id": "47366",
        "name": "Talinaceae",
        "rank": "family"
    },
    {
        "id": "149000",
        "parent_id": "71639",
        "name": "Talinum",
        "rank": "genus"
    },
    {
        "id": "361866",
        "parent_id": "149000",
        "name": "Talinum fruticosum",
        "rank": "species"
    },
    {
        "id": "71281",
        "parent_id": "47124",
        "name": "Cucurbitales",
        "rank": "order"
    },
    {
        "id": "71453",
        "parent_id": "71281",
        "name": "Begoniaceae",
        "rank": "family"
    },
    {
        "id": "126405",
        "parent_id": "71453",
        "name": "Begonia",
        "rank": "genus"
    },
    {
        "id": "533390",
        "parent_id": "126405",
        "name": "Begonia rex-cultorum",
        "rank": "hybrid"
    },
    {
        "id": "1013161",
        "parent_id": "126405",
        "name": "Doratometra",
        "rank": "section"
    },
    {
        "id": "496668",
        "parent_id": "1013161",
        "name": "Begonia semiovata",
        "rank": "species"
    },
    {
        "id": "48620",
        "parent_id": "71281",
        "name": "Cucurbitaceae",
        "rank": "family"
    },
    {
        "id": "1335676",
        "parent_id": "48620",
        "name": "Benincaseae",
        "rank": "tribe"
    },
    {
        "id": "70055",
        "parent_id": "1335676",
        "name": "Citrullus",
        "rank": "genus"
    },
    {
        "id": "70054",
        "parent_id": "70055",
        "name": "Citrullus lanatus",
        "rank": "species"
    },
    {
        "id": "54916",
        "parent_id": "1335676",
        "name": "Cucumis",
        "rank": "genus"
    },
    {
        "id": "76538",
        "parent_id": "54916",
        "name": "Cucumis melo",
        "rank": "species"
    },
    {
        "id": "126427",
        "parent_id": "1335676",
        "name": "Melothria",
        "rank": "genus"
    },
    {
        "id": "131557",
        "parent_id": "126427",
        "name": "Melothria pendula",
        "rank": "species"
    },
    {
        "id": "1335670",
        "parent_id": "48620",
        "name": "Cucurbiteae",
        "rank": "tribe"
    },
    {
        "id": "55425",
        "parent_id": "1335670",
        "name": "Cucurbita",
        "rank": "genus"
    },
    {
        "id": "1599236",
        "parent_id": "55425",
        "name": "Cucurbita pepo",
        "rank": "complex"
    },
    {
        "id": "122869",
        "parent_id": "1599236",
        "name": "Cucurbita moschata",
        "rank": "species"
    },
    {
        "id": "272869",
        "parent_id": "1335670",
        "name": "Sicana",
        "rank": "genus"
    },
    {
        "id": "276268",
        "parent_id": "272869",
        "name": "Sicana odorifera",
        "rank": "species"
    },
    {
        "id": "1340053",
        "parent_id": "48620",
        "name": "Momordiceae",
        "rank": "tribe"
    },
    {
        "id": "61370",
        "parent_id": "1340053",
        "name": "Momordica",
        "rank": "genus"
    },
    {
        "id": "61369",
        "parent_id": "61370",
        "name": "Momordica charantia",
        "rank": "species"
    },
    {
        "id": "1335673",
        "parent_id": "48620",
        "name": "Sicyoeae",
        "rank": "tribe"
    },
    {
        "id": "338852936",
        "parent_id": "1335673",
        "name": "Cyclanthera pedata",
        "rank": "species"
    },
    {
        "id": "401149484",
        "parent_id": "1335673",
        "name": "Cyclanthera pedata",
        "rank": "species"
    },
    {
        "id": "156830",
        "parent_id": "1335673",
        "name": "Luffa",
        "rank": "genus"
    },
    {
        "id": "1004655",
        "parent_id": "156830",
        "name": "Luffa aegyptiaca",
        "rank": "species"
    },
    {
        "id": "47181",
        "parent_id": "47124",
        "name": "Ericales",
        "rank": "order"
    },
    {
        "id": "47890",
        "parent_id": "47181",
        "name": "Balsaminaceae",
        "rank": "family"
    },
    {
        "id": "292873224",
        "parent_id": "47890",
        "name": "Impatiens balsamina",
        "rank": "species"
    },
    {
        "id": "16775796",
        "parent_id": "47890",
        "name": "Impatiens balsamina",
        "rank": "species"
    },
    {
        "id": "402000968",
        "parent_id": "47890",
        "name": "Impatiens walleriana",
        "rank": "species"
    },
    {
        "id": "16775819",
        "parent_id": "47890",
        "name": "Impatiens walleriana",
        "rank": "species"
    },
    {
        "id": "16767212",
        "parent_id": "47890",
        "name": "Impatiens walleriana",
        "rank": "species"
    },
    {
        "id": "40417567",
        "parent_id": "47890",
        "name": "Impatiens hawkeri",
        "rank": "species"
    },
    {
        "id": "16767689",
        "parent_id": "47890",
        "name": "Impatiens hawkeri",
        "rank": "species"
    },
    {
        "id": "16766503",
        "parent_id": "47890",
        "name": "Impatiens hawkeri",
        "rank": "species"
    },
    {
        "id": "48165",
        "parent_id": "47181",
        "name": "Lecythidaceae",
        "rank": "family"
    },
    {
        "id": "185502",
        "parent_id": "48165",
        "name": "Grias",
        "rank": "genus"
    },
    {
        "id": "185569",
        "parent_id": "48165",
        "name": "Gustavia",
        "rank": "genus"
    },
    {
        "id": "48064",
        "parent_id": "47181",
        "name": "Primulaceae",
        "rank": "family"
    },
    {
        "id": "791932",
        "parent_id": "48064",
        "name": "Myrsinoideae",
        "rank": "subfamily"
    },
    {
        "id": "48063",
        "parent_id": "791932",
        "name": "Lysimachia",
        "rank": "genus"
    },
    {
        "id": "791935",
        "parent_id": "48064",
        "name": "Theophrastoideae",
        "rank": "subfamily"
    },
    {
        "id": "791940",
        "parent_id": "791935",
        "name": "Theophrasteae",
        "rank": "tribe"
    },
    {
        "id": "184117",
        "parent_id": "791940",
        "name": "Clavija",
        "rank": "genus"
    },
    {
        "id": "48877",
        "parent_id": "47181",
        "name": "Sapotaceae",
        "rank": "family"
    },
    {
        "id": "281061976",
        "parent_id": "48877",
        "name": "Pouteria",
        "rank": "genus"
    },
    {
        "id": "417064819",
        "parent_id": "48877",
        "name": "Pouteria sapota",
        "rank": "species"
    },
    {
        "id": "47123",
        "parent_id": "47124",
        "name": "Fabales",
        "rank": "order"
    },
    {
        "id": "47122",
        "parent_id": "47123",
        "name": "Fabaceae",
        "rank": "family"
    },
    {
        "id": "324170",
        "parent_id": "47122",
        "name": "Caesalpinioideae",
        "rank": "subfamily"
    },
    {
        "id": "747312",
        "parent_id": "324170",
        "name": "Caesalpinieae",
        "rank": "tribe"
    },
    {
        "id": "1065446",
        "parent_id": "747312",
        "name": "Caesalpinia",
        "rank": "genus"
    },
    {
        "id": "60439",
        "parent_id": "1065446",
        "name": "Caesalpinia pulcherrima",
        "rank": "species"
    },
    {
        "id": "542136",
        "parent_id": "324170",
        "name": "Cassieae",
        "rank": "tribe"
    },
    {
        "id": "1076875",
        "parent_id": "542136",
        "name": "Cassiinae",
        "rank": "subtribe"
    },
    {
        "id": "52348",
        "parent_id": "1076875",
        "name": "Senna",
        "rank": "genus"
    },
    {
        "id": "168847",
        "parent_id": "52348",
        "name": "Senna occidentalis",
        "rank": "species"
    },
    {
        "id": "746804",
        "parent_id": "47122",
        "name": "Cercidoideae",
        "rank": "subfamily"
    },
    {
        "id": "746815",
        "parent_id": "746804",
        "name": "Bauhinieae",
        "rank": "tribe"
    },
    {
        "id": "337143318",
        "parent_id": "746815",
        "name": "Bauhinia",
        "rank": "genus"
    },
    {
        "id": "413690335",
        "parent_id": "746815",
        "name": "Bauhinia",
        "rank": "genus"
    },
    {
        "id": "746801",
        "parent_id": "47122",
        "name": "Detarioideae",
        "rank": "subfamily"
    },
    {
        "id": "746996",
        "parent_id": "746801",
        "name": "Amherstieae",
        "rank": "tribe"
    },
    {
        "id": "62855",
        "parent_id": "746996",
        "name": "Tamarindus",
        "rank": "genus"
    },
    {
        "id": "62844",
        "parent_id": "62855",
        "name": "Tamarindus indica",
        "rank": "species"
    },
    {
        "id": "507502",
        "parent_id": "47122",
        "name": "Faboideae",
        "rank": "subfamily"
    },
    {
        "id": "737817",
        "parent_id": "507502",
        "name": "Amorpheae",
        "rank": "tribe"
    },
    {
        "id": "63552",
        "parent_id": "737817",
        "name": "Dalea",
        "rank": "genus"
    },
    {
        "id": "429041",
        "parent_id": "63552",
        "name": "Dalea coerulea",
        "rank": "species"
    },
    {
        "id": "569328",
        "parent_id": "507502",
        "name": "Crotalarieae",
        "rank": "tribe"
    },
    {
        "id": "347435896",
        "parent_id": "569328",
        "name": "Crotalaria",
        "rank": "genus"
    },
    {
        "id": "57967179",
        "parent_id": "569328",
        "name": "Crotalaria",
        "rank": "genus"
    },
    {
        "id": "746872",
        "parent_id": "507502",
        "name": "Dalbergieae",
        "rank": "tribe"
    },
    {
        "id": "83029",
        "parent_id": "746872",
        "name": "Andira",
        "rank": "genus"
    },
    {
        "id": "398074317",
        "parent_id": "746872",
        "name": "Arachis",
        "rank": "genus"
    },
    {
        "id": "60461377",
        "parent_id": "746872",
        "name": "Arachis hypogaea",
        "rank": "species"
    },
    {
        "id": "83977",
        "parent_id": "746872",
        "name": "Zornia",
        "rank": "genus"
    },
    {
        "id": "550521",
        "parent_id": "507502",
        "name": "Desmodieae",
        "rank": "tribe"
    },
    {
        "id": "972773",
        "parent_id": "550521",
        "name": "Desmodiinae",
        "rank": "subtribe"
    },
    {
        "id": "85324",
        "parent_id": "972773",
        "name": "Desmodium",
        "rank": "genus"
    },
    {
        "id": "507503",
        "parent_id": "507502",
        "name": "Phaseoleae",
        "rank": "tribe"
    },
    {
        "id": "974274",
        "parent_id": "507503",
        "name": "Cajaninae",
        "rank": "subtribe"
    },
    {
        "id": "139447",
        "parent_id": "974274",
        "name": "Cajanus",
        "rank": "genus"
    },
    {
        "id": "139444",
        "parent_id": "139447",
        "name": "Cajanus cajan",
        "rank": "species"
    },
    {
        "id": "974273",
        "parent_id": "507503",
        "name": "Clitoriinae",
        "rank": "subtribe"
    },
    {
        "id": "127683",
        "parent_id": "974273",
        "name": "Centrosema",
        "rank": "genus"
    },
    {
        "id": "82771",
        "parent_id": "507503",
        "name": "Erythrina",
        "rank": "genus"
    },
    {
        "id": "327718",
        "parent_id": "82771",
        "name": "Erythrina poeppigiana",
        "rank": "species"
    },
    {
        "id": "974270",
        "parent_id": "507503",
        "name": "Glycininae",
        "rank": "subtribe"
    },
    {
        "id": "1069590",
        "parent_id": "974270",
        "name": "Neustanthus",
        "rank": "genus"
    },
    {
        "id": "533399",
        "parent_id": "507503",
        "name": "Phaseolinae",
        "rank": "subtribe"
    },
    {
        "id": "59940443",
        "parent_id": "533399",
        "name": "Macroptilium",
        "rank": "genus"
    },
    {
        "id": "402005368",
        "parent_id": "533399",
        "name": "Macroptilium lathyroides",
        "rank": "species"
    },
    {
        "id": "72293",
        "parent_id": "533399",
        "name": "Phaseolus",
        "rank": "genus"
    },
    {
        "id": "122849",
        "parent_id": "72293",
        "name": "Phaseolus lunatus",
        "rank": "species"
    },
    {
        "id": "346171",
        "parent_id": "533399",
        "name": "Psophocarpus",
        "rank": "genus"
    },
    {
        "id": "346168",
        "parent_id": "346171",
        "name": "Psophocarpus tetragonolobus",
        "rank": "species"
    },
    {
        "id": "122888",
        "parent_id": "533399",
        "name": "Vigna",
        "rank": "genus"
    },
    {
        "id": "746912",
        "parent_id": "507502",
        "name": "Robinieae",
        "rank": "tribe"
    },
    {
        "id": "157317",
        "parent_id": "746912",
        "name": "Gliricidia",
        "rank": "genus"
    },
    {
        "id": "163327",
        "parent_id": "157317",
        "name": "Gliricidia sepium",
        "rank": "species"
    },
    {
        "id": "512504",
        "parent_id": "507502",
        "name": "Trifolieae",
        "rank": "tribe"
    },
    {
        "id": "347540396",
        "parent_id": "512504",
        "name": "Trifolium pratense",
        "rank": "species"
    },
    {
        "id": "339377622",
        "parent_id": "512504",
        "name": "Trifolium pratense",
        "rank": "species"
    },
    {
        "id": "338975474",
        "parent_id": "512504",
        "name": "Trifolium repens",
        "rank": "species"
    },
    {
        "id": "415697230",
        "parent_id": "512504",
        "name": "Trifolium",
        "rank": "genus"
    },
    {
        "id": "373578",
        "parent_id": "47122",
        "name": "Mimosoideae",
        "rank": "subfamily"
    },
    {
        "id": "521661",
        "parent_id": "373578",
        "name": "Ingeae",
        "rank": "tribe"
    },
    {
        "id": "47442",
        "parent_id": "521661",
        "name": "Calliandra",
        "rank": "genus"
    },
    {
        "id": "48871",
        "parent_id": "521661",
        "name": "Inga",
        "rank": "genus"
    },
    {
        "id": "327730",
        "parent_id": "48871",
        "name": "Inga insignis",
        "rank": "species"
    },
    {
        "id": "287653",
        "parent_id": "48871",
        "name": "Inga spectabilis",
        "rank": "species"
    },
    {
        "id": "138599",
        "parent_id": "521661",
        "name": "Samanea",
        "rank": "genus"
    },
    {
        "id": "479698",
        "parent_id": "373578",
        "name": "Mimoseae",
        "rank": "tribe"
    },
    {
        "id": "47450",
        "parent_id": "479698",
        "name": "Mimosa",
        "rank": "genus"
    },
    {
        "id": "51921",
        "parent_id": "47450",
        "name": "Mimosa pudica",
        "rank": "species"
    },
    {
        "id": "61207",
        "parent_id": "47123",
        "name": "Polygalaceae",
        "rank": "family"
    },
    {
        "id": "1072654",
        "parent_id": "61207",
        "name": "Polygaleae",
        "rank": "tribe"
    },
    {
        "id": "1553544",
        "parent_id": "1072654",
        "name": "Senega",
        "rank": "genus"
    },
    {
        "id": "1557493",
        "parent_id": "1553544",
        "name": "Senega",
        "rank": "subgenus"
    },
    {
        "id": "1569099",
        "parent_id": "1557493",
        "name": "Tenues",
        "rank": "section"
    },
    {
        "id": "1569127",
        "parent_id": "1569099",
        "name": "Senega paniculata",
        "rank": "species"
    },
    {
        "id": "47363",
        "parent_id": "47124",
        "name": "Gentianales",
        "rank": "order"
    },
    {
        "id": "47362",
        "parent_id": "47363",
        "name": "Apocynaceae",
        "rank": "family"
    },
    {
        "id": "373579",
        "parent_id": "47362",
        "name": "Asclepiadoideae",
        "rank": "subfamily"
    },
    {
        "id": "632307",
        "parent_id": "373579",
        "name": "Asclepiadeae",
        "rank": "tribe"
    },
    {
        "id": "632069",
        "parent_id": "632307",
        "name": "Asclepiadinae",
        "rank": "subtribe"
    },
    {
        "id": "47906",
        "parent_id": "632069",
        "name": "Asclepias",
        "rank": "genus"
    },
    {
        "id": "75602",
        "parent_id": "47906",
        "name": "Asclepias curassavica",
        "rank": "species"
    },
    {
        "id": "632318",
        "parent_id": "632307",
        "name": "Oxypetalinae",
        "rank": "subtribe"
    },
    {
        "id": "83147",
        "parent_id": "632318",
        "name": "Oxypetalum",
        "rank": "genus"
    },
    {
        "id": "577567",
        "parent_id": "373579",
        "name": "Ceropegieae",
        "rank": "tribe"
    },
    {
        "id": "632325",
        "parent_id": "577567",
        "name": "Stapeliinae",
        "rank": "subtribe"
    },
    {
        "id": "632310",
        "parent_id": "373579",
        "name": "Marsdenieae",
        "rank": "tribe"
    },
    {
        "id": "129527",
        "parent_id": "632310",
        "name": "Hoya",
        "rank": "genus"
    },
    {
        "id": "129523",
        "parent_id": "129527",
        "name": "Hoya carnosa",
        "rank": "species"
    },
    {
        "id": "487323",
        "parent_id": "47362",
        "name": "Rauvolfioideae",
        "rank": "subfamily"
    },
    {
        "id": "632405",
        "parent_id": "487323",
        "name": "Plumerieae",
        "rank": "tribe"
    },
    {
        "id": "632675",
        "parent_id": "632405",
        "name": "Allamandinae",
        "rank": "subtribe"
    },
    {
        "id": "274033127",
        "parent_id": "632675",
        "name": "Allamanda blanchetii",
        "rank": "species"
    },
    {
        "id": "34502577",
        "parent_id": "632675",
        "name": "Allamanda cathartica",
        "rank": "species"
    },
    {
        "id": "632676",
        "parent_id": "632405",
        "name": "Plumeriinae",
        "rank": "subtribe"
    },
    {
        "id": "48319",
        "parent_id": "632676",
        "name": "Plumeria",
        "rank": "genus"
    },
    {
        "id": "632406",
        "parent_id": "487323",
        "name": "Tabernaemontaneae",
        "rank": "tribe"
    },
    {
        "id": "632431",
        "parent_id": "632406",
        "name": "Tabernaemontaninae",
        "rank": "subtribe"
    },
    {
        "id": "132896",
        "parent_id": "632431",
        "name": "Tabernaemontana",
        "rank": "genus"
    },
    {
        "id": "169521",
        "parent_id": "132896",
        "name": "Tabernaemontana divaricata",
        "rank": "species"
    },
    {
        "id": "632390",
        "parent_id": "487323",
        "name": "Vinceae",
        "rank": "tribe"
    },
    {
        "id": "632395",
        "parent_id": "632390",
        "name": "Catharanthinae",
        "rank": "subtribe"
    },
    {
        "id": "41250429",
        "parent_id": "632395",
        "name": "Catharanthus roseus",
        "rank": "species"
    },
    {
        "id": "414267477",
        "parent_id": "632395",
        "name": "Catharanthus roseus",
        "rank": "species"
    },
    {
        "id": "313985125",
        "parent_id": "632395",
        "name": "Catharanthus roseus",
        "rank": "species"
    },
    {
        "id": "632394",
        "parent_id": "632390",
        "name": "Vincinae",
        "rank": "subtribe"
    },
    {
        "id": "53327",
        "parent_id": "632394",
        "name": "Vinca",
        "rank": "genus"
    },
    {
        "id": "47693",
        "parent_id": "47363",
        "name": "Rubiaceae",
        "rank": "family"
    },
    {
        "id": "788062",
        "parent_id": "47693",
        "name": "Cinchonoideae",
        "rank": "subfamily"
    },
    {
        "id": "788055",
        "parent_id": "788062",
        "name": "Hamelieae",
        "rank": "tribe"
    },
    {
        "id": "126306",
        "parent_id": "788055",
        "name": "Hamelia",
        "rank": "genus"
    },
    {
        "id": "788092",
        "parent_id": "47693",
        "name": "Ixoroideae",
        "rank": "subfamily"
    },
    {
        "id": "788097",
        "parent_id": "788092",
        "name": "Coffeeae",
        "rank": "tribe"
    },
    {
        "id": "64343",
        "parent_id": "788097",
        "name": "Coffea",
        "rank": "genus"
    },
    {
        "id": "64342",
        "parent_id": "64343",
        "name": "Coffea arabica",
        "rank": "species"
    },
    {
        "id": "788099",
        "parent_id": "788092",
        "name": "Cordiereae",
        "rank": "tribe"
    },
    {
        "id": "85011",
        "parent_id": "788099",
        "name": "Alibertia",
        "rank": "genus"
    },
    {
        "id": "788105",
        "parent_id": "788092",
        "name": "Ixoreae",
        "rank": "tribe"
    },
    {
        "id": "346999528",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "288037018",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "270341432",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "270341289",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "270341031",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "274737023",
        "parent_id": "788105",
        "name": "Ixora",
        "rank": "genus"
    },
    {
        "id": "788107",
        "parent_id": "788092",
        "name": "Mussaendeae",
        "rank": "tribe"
    },
    {
        "id": "317288970",
        "parent_id": "788107",
        "name": "Mussaenda philippica",
        "rank": "species"
    },
    {
        "id": "274739077",
        "parent_id": "788107",
        "name": "Mussaenda philippica",
        "rank": "species"
    },
    {
        "id": "37570385",
        "parent_id": "788107",
        "name": "Mussaenda philippica",
        "rank": "species"
    },
    {
        "id": "788115",
        "parent_id": "788092",
        "name": "Sabiceeae",
        "rank": "tribe"
    },
    {
        "id": "83129",
        "parent_id": "788115",
        "name": "Sabicea",
        "rank": "genus"
    },
    {
        "id": "788064",
        "parent_id": "47693",
        "name": "Rubioideae",
        "rank": "subfamily"
    },
    {
        "id": "788075",
        "parent_id": "788064",
        "name": "Morindeae",
        "rank": "tribe"
    },
    {
        "id": "121024",
        "parent_id": "788075",
        "name": "Morinda",
        "rank": "genus"
    },
    {
        "id": "121022",
        "parent_id": "121024",
        "name": "Morinda citrifolia",
        "rank": "species"
    },
    {
        "id": "788078",
        "parent_id": "788064",
        "name": "Palicoureeae",
        "rank": "tribe"
    },
    {
        "id": "273141",
        "parent_id": "788078",
        "name": "Geophila",
        "rank": "genus"
    },
    {
        "id": "551062",
        "parent_id": "273141",
        "name": "Geophila macropoda",
        "rank": "species"
    },
    {
        "id": "788088",
        "parent_id": "788064",
        "name": "Spermacoceae",
        "rank": "tribe"
    },
    {
        "id": "156770",
        "parent_id": "788088",
        "name": "Mitracarpus",
        "rank": "genus"
    },
    {
        "id": "47690",
        "parent_id": "47124",
        "name": "Geraniales",
        "rank": "order"
    },
    {
        "id": "47689",
        "parent_id": "47690",
        "name": "Geraniaceae",
        "rank": "family"
    },
    {
        "id": "414282859",
        "parent_id": "47689",
        "name": "Pelargonium × domesticum",
        "rank": "species"
    },
    {
        "id": "414277024",
        "parent_id": "47689",
        "name": "Pelargonium × domesticum",
        "rank": "species"
    },
    {
        "id": "339161478",
        "parent_id": "47689",
        "name": "Pelargonium × hybridum",
        "rank": "species"
    },
    {
        "id": "16774025",
        "parent_id": "47689",
        "name": "Pelargonium × hybridum",
        "rank": "species"
    },
    {
        "id": "415688975",
        "parent_id": "47689",
        "name": "Pelargonium × hybridum",
        "rank": "species"
    },
    {
        "id": "415691160",
        "parent_id": "47689",
        "name": "Pelargonium × domesticum",
        "rank": "species"
    },
    {
        "id": "415697322",
        "parent_id": "47689",
        "name": "Pelargonium × hybridum",
        "rank": "species"
    },
    {
        "id": "414283398",
        "parent_id": "47689",
        "name": "Pelargonium × domesticum",
        "rank": "species"
    },
    {
        "id": "265551009",
        "parent_id": "47689",
        "name": "Pelargonium × hybridum",
        "rank": "species"
    },
    {
        "id": "48151",
        "parent_id": "47124",
        "name": "Lamiales",
        "rank": "order"
    },
    {
        "id": "50151",
        "parent_id": "48151",
        "name": "Acanthaceae",
        "rank": "family"
    },
    {
        "id": "851875",
        "parent_id": "50151",
        "name": "Acanthoideae",
        "rank": "subfamily"
    },
    {
        "id": "1369779",
        "parent_id": "851875",
        "name": "Acantheae",
        "rank": "tribe"
    },
    {
        "id": "1369781",
        "parent_id": "1369779",
        "name": "Aphelandrinae",
        "rank": "subtribe"
    },
    {
        "id": "184152",
        "parent_id": "1369781",
        "name": "Aphelandra",
        "rank": "genus"
    },
    {
        "id": "940801",
        "parent_id": "851875",
        "name": "Justicieae",
        "rank": "tribe"
    },
    {
        "id": "1371009",
        "parent_id": "940801",
        "name": "Graptophyllinae",
        "rank": "subtribe"
    },
    {
        "id": "384499250",
        "parent_id": "1371009",
        "name": "Asystasia",
        "rank": "genus"
    },
    {
        "id": "266999777",
        "parent_id": "1371009",
        "name": "Asystasia intrusa",
        "rank": "species"
    },
    {
        "id": "157213",
        "parent_id": "1371009",
        "name": "Graptophyllum",
        "rank": "genus"
    },
    {
        "id": "163363",
        "parent_id": "157213",
        "name": "Graptophyllum pictum",
        "rank": "species"
    },
    {
        "id": "156695",
        "parent_id": "1371009",
        "name": "Odontonema",
        "rank": "genus"
    },
    {
        "id": "281140",
        "parent_id": "156695",
        "name": "Odontonema tubaeforme",
        "rank": "species"
    },
    {
        "id": "1371949",
        "parent_id": "940801",
        "name": "Justiciinae",
        "rank": "subtribe"
    },
    {
        "id": "273507",
        "parent_id": "1371949",
        "name": "Dianthera",
        "rank": "genus"
    },
    {
        "id": "942468",
        "parent_id": "273507",
        "name": "Dianthera secunda",
        "rank": "species"
    },
    {
        "id": "146771",
        "parent_id": "1371949",
        "name": "Hypoestes",
        "rank": "genus"
    },
    {
        "id": "164011",
        "parent_id": "146771",
        "name": "Hypoestes phyllostachya",
        "rank": "species"
    },
    {
        "id": "50152",
        "parent_id": "1371949",
        "name": "Justicia",
        "rank": "genus"
    },
    {
        "id": "290915",
        "parent_id": "50152",
        "name": "Justicia aurea",
        "rank": "species"
    },
    {
        "id": "327856",
        "parent_id": "50152",
        "name": "Justicia carnea",
        "rank": "species"
    },
    {
        "id": "945590",
        "parent_id": "50152",
        "name": "Justicia croceochlamys",
        "rank": "species"
    },
    {
        "id": "142286",
        "parent_id": "1371949",
        "name": "Megaskepasma",
        "rank": "genus"
    },
    {
        "id": "142283",
        "parent_id": "142286",
        "name": "Megaskepasma erythrochlamys",
        "rank": "species"
    },
    {
        "id": "1371017",
        "parent_id": "940801",
        "name": "Tetrameriinae",
        "rank": "subtribe"
    },
    {
        "id": "41388272",
        "parent_id": "1371017",
        "name": "Pachystachys lutea",
        "rank": "species"
    },
    {
        "id": "1369796",
        "parent_id": "851875",
        "name": "Ruellieae",
        "rank": "tribe"
    },
    {
        "id": "1369803",
        "parent_id": "1369796",
        "name": "Hygrophilinae",
        "rank": "subtribe"
    },
    {
        "id": "157630",
        "parent_id": "1369803",
        "name": "Hygrophila",
        "rank": "genus"
    },
    {
        "id": "1369799",
        "parent_id": "1369796",
        "name": "Ruelliinae",
        "rank": "subtribe"
    },
    {
        "id": "83892",
        "parent_id": "1369799",
        "name": "Ruellia",
        "rank": "genus"
    },
    {
        "id": "345206405",
        "parent_id": "1369799",
        "name": "Ruellia chartacea",
        "rank": "species"
    },
    {
        "id": "851878",
        "parent_id": "50151",
        "name": "Thunbergioideae",
        "rank": "subfamily"
    },
    {
        "id": "1369778",
        "parent_id": "851878",
        "name": "Thunbergieae",
        "rank": "tribe"
    },
    {
        "id": "129035",
        "parent_id": "1369778",
        "name": "Thunbergia",
        "rank": "genus"
    },
    {
        "id": "132458",
        "parent_id": "129035",
        "name": "Thunbergia alata",
        "rank": "species"
    },
    {
        "id": "332253",
        "parent_id": "129035",
        "name": "Thunbergia mysorensis",
        "rank": "species"
    },
    {
        "id": "48377",
        "parent_id": "48151",
        "name": "Bignoniaceae",
        "rank": "family"
    },
    {
        "id": "859993",
        "parent_id": "48377",
        "name": "Bignonieae",
        "rank": "tribe"
    },
    {
        "id": "338788092",
        "parent_id": "859993",
        "name": "Pyrostegia venusta",
        "rank": "species"
    },
    {
        "id": "909758",
        "parent_id": "48377",
        "name": "Crescentieae",
        "rank": "tribe"
    },
    {
        "id": "313861121",
        "parent_id": "909758",
        "name": "Crescentia",
        "rank": "genus"
    },
    {
        "id": "35182128",
        "parent_id": "909758",
        "name": "Crescentia cujete",
        "rank": "species"
    },
    {
        "id": "273537",
        "parent_id": "48377",
        "name": "Handroanthus",
        "rank": "genus"
    },
    {
        "id": "291423",
        "parent_id": "273537",
        "name": "Handroanthus chrysanthus",
        "rank": "species"
    },
    {
        "id": "604091",
        "parent_id": "48377",
        "name": "Tecomeae",
        "rank": "tribe"
    },
    {
        "id": "48376",
        "parent_id": "604091",
        "name": "Tecoma",
        "rank": "genus"
    },
    {
        "id": "71520",
        "parent_id": "48151",
        "name": "Gesneriaceae",
        "rank": "family"
    },
    {
        "id": "923167",
        "parent_id": "71520",
        "name": "Gesnerioideae",
        "rank": "subfamily"
    },
    {
        "id": "927132",
        "parent_id": "923167",
        "name": "Beslerieae",
        "rank": "tribe"
    },
    {
        "id": "380649244",
        "parent_id": "927132",
        "name": "Gasteranthus",
        "rank": "genus"
    },
    {
        "id": "40232466",
        "parent_id": "927132",
        "name": "Gasteranthus",
        "rank": "genus"
    },
    {
        "id": "35132757",
        "parent_id": "927132",
        "name": "Gasteranthus",
        "rank": "genus"
    },
    {
        "id": "927131",
        "parent_id": "923167",
        "name": "Gesnerieae",
        "rank": "tribe"
    },
    {
        "id": "927165",
        "parent_id": "927131",
        "name": "Columneinae",
        "rank": "subtribe"
    },
    {
        "id": "402001847",
        "parent_id": "927165",
        "name": "Chrysothemis",
        "rank": "genus"
    },
    {
        "id": "35757525",
        "parent_id": "927165",
        "name": "Chrysothemis pulchella",
        "rank": "species"
    },
    {
        "id": "859021",
        "parent_id": "927165",
        "name": "Codonanthopsis",
        "rank": "genus"
    },
    {
        "id": "927647",
        "parent_id": "859021",
        "name": "Codonanthopsis crassifolia",
        "rank": "species"
    },
    {
        "id": "402004699",
        "parent_id": "927165",
        "name": "Columnea",
        "rank": "genus"
    },
    {
        "id": "38267700",
        "parent_id": "927165",
        "name": "Columnea",
        "rank": "genus"
    },
    {
        "id": "128028",
        "parent_id": "927165",
        "name": "Drymonia",
        "rank": "genus"
    },
    {
        "id": "273038",
        "parent_id": "927165",
        "name": "Episcia",
        "rank": "genus"
    },
    {
        "id": "286913",
        "parent_id": "273038",
        "name": "Episcia cupreata",
        "rank": "species"
    },
    {
        "id": "927173",
        "parent_id": "927131",
        "name": "Gloxiniinae",
        "rank": "subtribe"
    },
    {
        "id": "183897",
        "parent_id": "927173",
        "name": "Diastema",
        "rank": "genus"
    },
    {
        "id": "316891",
        "parent_id": "183897",
        "name": "Diastema racemiferum",
        "rank": "species"
    },
    {
        "id": "133426",
        "parent_id": "927173",
        "name": "Kohleria",
        "rank": "genus"
    },
    {
        "id": "327863",
        "parent_id": "133426",
        "name": "Kohleria amabilis",
        "rank": "species"
    },
    {
        "id": "281616",
        "parent_id": "133426",
        "name": "Kohleria spicata",
        "rank": "species"
    },
    {
        "id": "927175",
        "parent_id": "927131",
        "name": "Ligeriinae",
        "rank": "subtribe"
    },
    {
        "id": "272606",
        "parent_id": "927175",
        "name": "Sinningia",
        "rank": "genus"
    },
    {
        "id": "48623",
        "parent_id": "48151",
        "name": "Lamiaceae",
        "rank": "family"
    },
    {
        "id": "918904",
        "parent_id": "48623",
        "name": "Ajugoideae",
        "rank": "subfamily"
    },
    {
        "id": "317285408",
        "parent_id": "918904",
        "name": "Clerodendrum",
        "rank": "genus"
    },
    {
        "id": "21557440",
        "parent_id": "918904",
        "name": "Clerodendrum paniculatum",
        "rank": "species"
    },
    {
        "id": "15635180",
        "parent_id": "918904",
        "name": "Clerodendrum thomsoniae",
        "rank": "species"
    },
    {
        "id": "520502",
        "parent_id": "48623",
        "name": "Nepetoideae",
        "rank": "subfamily"
    },
    {
        "id": "918917",
        "parent_id": "520502",
        "name": "Mentheae",
        "rank": "tribe"
    },
    {
        "id": "919182",
        "parent_id": "918917",
        "name": "Salviinae",
        "rank": "subtribe"
    },
    {
        "id": "414275704",
        "parent_id": "919182",
        "name": "Salvia",
        "rank": "genus"
    },
    {
        "id": "338826944",
        "parent_id": "919182",
        "name": "Salvia",
        "rank": "genus"
    },
    {
        "id": "339378625",
        "parent_id": "919182",
        "name": "Salvia microphylla",
        "rank": "species"
    },
    {
        "id": "520501",
        "parent_id": "520502",
        "name": "Ocimeae",
        "rank": "tribe"
    },
    {
        "id": "919161",
        "parent_id": "520501",
        "name": "Ociminae",
        "rank": "subtribe"
    },
    {
        "id": "284652837",
        "parent_id": "919161",
        "name": "Ocimum",
        "rank": "genus"
    },
    {
        "id": "26334856",
        "parent_id": "919161",
        "name": "Ocimum",
        "rank": "genus"
    },
    {
        "id": "919164",
        "parent_id": "520501",
        "name": "Plectranthinae",
        "rank": "subtribe"
    },
    {
        "id": "338826011",
        "parent_id": "919164",
        "name": "Coleus",
        "rank": "genus"
    },
    {
        "id": "289575910",
        "parent_id": "919164",
        "name": "Coleus scutellarioides",
        "rank": "species"
    },
    {
        "id": "400819040",
        "parent_id": "919164",
        "name": "Coleus scutellarioides",
        "rank": "species"
    },
    {
        "id": "269493796",
        "parent_id": "919164",
        "name": "Coleus scutellarioides",
        "rank": "species"
    },
    {
        "id": "285451795",
        "parent_id": "919164",
        "name": "Plectranthus",
        "rank": "genus"
    },
    {
        "id": "16075313",
        "parent_id": "919164",
        "name": "Plectranthus",
        "rank": "genus"
    },
    {
        "id": "71556",
        "parent_id": "48151",
        "name": "Linderniaceae",
        "rank": "family"
    },
    {
        "id": "344823650",
        "parent_id": "71556",
        "name": "Torenia fournieri",
        "rank": "species"
    },
    {
        "id": "329007889",
        "parent_id": "71556",
        "name": "Torenia fournieri",
        "rank": "species"
    },
    {
        "id": "265552106",
        "parent_id": "71556",
        "name": "Torenia fournieri",
        "rank": "species"
    },
    {
        "id": "40418293",
        "parent_id": "71556",
        "name": "Torenia fournieri",
        "rank": "species"
    },
    {
        "id": "47733",
        "parent_id": "48151",
        "name": "Oleaceae",
        "rank": "family"
    },
    {
        "id": "69819",
        "parent_id": "47733",
        "name": "Ligustrum",
        "rank": "genus"
    },
    {
        "id": "50638",
        "parent_id": "48151",
        "name": "Plantaginaceae",
        "rank": "family"
    },
    {
        "id": "840983",
        "parent_id": "50638",
        "name": "Plantagineae",
        "rank": "tribe"
    },
    {
        "id": "50636",
        "parent_id": "840983",
        "name": "Plantago",
        "rank": "genus"
    },
    {
        "id": "1045683",
        "parent_id": "50636",
        "name": "Plantago",
        "rank": "subgenus"
    },
    {
        "id": "1421895",
        "parent_id": "1045683",
        "name": "Plantago",
        "rank": "section"
    },
    {
        "id": "58961",
        "parent_id": "1421895",
        "name": "Plantago major",
        "rank": "species"
    },
    {
        "id": "840955",
        "parent_id": "50638",
        "name": "Veroniceae",
        "rank": "tribe"
    },
    {
        "id": "51611",
        "parent_id": "840955",
        "name": "Veronica",
        "rank": "genus"
    },
    {
        "id": "738398",
        "parent_id": "51611",
        "name": "Pocilla",
        "rank": "subgenus"
    },
    {
        "id": "1450375",
        "parent_id": "738398",
        "name": "Agrestes",
        "rank": "subsection"
    },
    {
        "id": "55666",
        "parent_id": "1450375",
        "name": "Veronica persica",
        "rank": "species"
    },
    {
        "id": "738628",
        "parent_id": "51611",
        "name": "Pseudoveronica",
        "rank": "subgenus"
    },
    {
        "id": "939982",
        "parent_id": "738628",
        "name": "Hebe",
        "rank": "section"
    },
    {
        "id": "738785",
        "parent_id": "939982",
        "name": "Veronica × franciscana",
        "rank": "hybrid"
    },
    {
        "id": "49194",
        "parent_id": "48151",
        "name": "Verbenaceae",
        "rank": "family"
    },
    {
        "id": "936165",
        "parent_id": "49194",
        "name": "Duranteae",
        "rank": "tribe"
    },
    {
        "id": "343259481",
        "parent_id": "936165",
        "name": "Duranta",
        "rank": "genus"
    },
    {
        "id": "414278271",
        "parent_id": "936165",
        "name": "Duranta erecta",
        "rank": "species"
    },
    {
        "id": "415693804",
        "parent_id": "936165",
        "name": "Duranta erecta",
        "rank": "species"
    },
    {
        "id": "83139",
        "parent_id": "936165",
        "name": "Stachytarpheta",
        "rank": "genus"
    },
    {
        "id": "936164",
        "parent_id": "49194",
        "name": "Lantaneae",
        "rank": "tribe"
    },
    {
        "id": "50334",
        "parent_id": "936164",
        "name": "Lantana",
        "rank": "genus"
    },
    {
        "id": "1478390",
        "parent_id": "50334",
        "name": "Callioreas",
        "rank": "section"
    },
    {
        "id": "164424",
        "parent_id": "1478390",
        "name": "Lantana trifolia",
        "rank": "species"
    },
    {
        "id": "936161",
        "parent_id": "49194",
        "name": "Priveae",
        "rank": "tribe"
    },
    {
        "id": "51905",
        "parent_id": "936161",
        "name": "Priva",
        "rank": "genus"
    },
    {
        "id": "48808",
        "parent_id": "47124",
        "name": "Laurales",
        "rank": "order"
    },
    {
        "id": "48809",
        "parent_id": "48808",
        "name": "Lauraceae",
        "rank": "family"
    },
    {
        "id": "183532",
        "parent_id": "48809",
        "name": "Endlicheria",
        "rank": "genus"
    },
    {
        "id": "62848",
        "parent_id": "48809",
        "name": "Persea",
        "rank": "genus"
    },
    {
        "id": "62831",
        "parent_id": "62848",
        "name": "Persea americana",
        "rank": "species"
    },
    {
        "id": "50898",
        "parent_id": "47124",
        "name": "Magnoliales",
        "rank": "order"
    },
    {
        "id": "50899",
        "parent_id": "50898",
        "name": "Annonaceae",
        "rank": "family"
    },
    {
        "id": "1669377",
        "parent_id": "50899",
        "name": "Annonoideae",
        "rank": "subfamily"
    },
    {
        "id": "1669363",
        "parent_id": "1669377",
        "name": "Annoneae",
        "rank": "tribe"
    },
    {
        "id": "69974",
        "parent_id": "1669363",
        "name": "Annona",
        "rank": "genus"
    },
    {
        "id": "69972",
        "parent_id": "69974",
        "name": "Annona glabra",
        "rank": "species"
    },
    {
        "id": "332442",
        "parent_id": "69974",
        "name": "Annona mucosa",
        "rank": "species"
    },
    {
        "id": "284503",
        "parent_id": "69974",
        "name": "Annona muricata",
        "rank": "species"
    },
    {
        "id": "284506",
        "parent_id": "69974",
        "name": "Annona reticulata",
        "rank": "species"
    },
    {
        "id": "69973",
        "parent_id": "69974",
        "name": "Annona squamosa",
        "rank": "species"
    },
    {
        "id": "53581",
        "parent_id": "50898",
        "name": "Magnoliaceae",
        "rank": "family"
    },
    {
        "id": "1529505",
        "parent_id": "53581",
        "name": "Magnolioideae",
        "rank": "subfamily"
    },
    {
        "id": "82096",
        "parent_id": "1529505",
        "name": "Magnolia",
        "rank": "genus"
    },
    {
        "id": "51820",
        "parent_id": "47124",
        "name": "Malpighiales",
        "rank": "order"
    },
    {
        "id": "49585",
        "parent_id": "51820",
        "name": "Clusiaceae",
        "rank": "family"
    },
    {
        "id": "51821",
        "parent_id": "51820",
        "name": "Euphorbiaceae",
        "rank": "family"
    },
    {
        "id": "1244596",
        "parent_id": "51821",
        "name": "Acalyphoideae",
        "rank": "subfamily"
    },
    {
        "id": "1405234",
        "parent_id": "1244596",
        "name": "Acalypheae",
        "rank": "tribe"
    },
    {
        "id": "1405255",
        "parent_id": "1405234",
        "name": "Acalyphinae",
        "rank": "subtribe"
    },
    {
        "id": "71940",
        "parent_id": "1405255",
        "name": "Acalypha",
        "rank": "genus"
    },
    {
        "id": "1405233",
        "parent_id": "1244596",
        "name": "Ricineae",
        "rank": "tribe"
    },
    {
        "id": "56740",
        "parent_id": "1405233",
        "name": "Ricinus",
        "rank": "genus"
    },
    {
        "id": "56739",
        "parent_id": "56740",
        "name": "Ricinus communis",
        "rank": "species"
    },
    {
        "id": "1244599",
        "parent_id": "51821",
        "name": "Crotonoideae",
        "rank": "subfamily"
    },
    {
        "id": "1259673",
        "parent_id": "1244599",
        "name": "Codiaeae",
        "rank": "tribe"
    },
    {
        "id": "1259685",
        "parent_id": "1259673",
        "name": "Codiaeinae",
        "rank": "subtribe"
    },
    {
        "id": "127389",
        "parent_id": "1259685",
        "name": "Codiaeum",
        "rank": "genus"
    },
    {
        "id": "127387",
        "parent_id": "127389",
        "name": "Codiaeum variegatum",
        "rank": "species"
    },
    {
        "id": "1259659",
        "parent_id": "1244599",
        "name": "Heveae",
        "rank": "tribe"
    },
    {
        "id": "53955",
        "parent_id": "1259659",
        "name": "Hevea",
        "rank": "genus"
    },
    {
        "id": "53940",
        "parent_id": "53955",
        "name": "Hevea brasiliensis",
        "rank": "species"
    },
    {
        "id": "1259660",
        "parent_id": "1244599",
        "name": "Jatropheae",
        "rank": "tribe"
    },
    {
        "id": "37142292",
        "parent_id": "1259660",
        "name": "Jatropha curcas",
        "rank": "species"
    },
    {
        "id": "276771615",
        "parent_id": "1259660",
        "name": "Jatropha curcas",
        "rank": "species"
    },
    {
        "id": "285530455",
        "parent_id": "1259660",
        "name": "Jatropha gossypiifolia",
        "rank": "species"
    },
    {
        "id": "329007071",
        "parent_id": "1259660",
        "name": "Jatropha integerrima",
        "rank": "species"
    },
    {
        "id": "413278684",
        "parent_id": "1259660",
        "name": "Jatropha integerrima",
        "rank": "species"
    },
    {
        "id": "1259656",
        "parent_id": "1244599",
        "name": "Manihoteae",
        "rank": "tribe"
    },
    {
        "id": "156788",
        "parent_id": "1259656",
        "name": "Manihot",
        "rank": "genus"
    },
    {
        "id": "165138",
        "parent_id": "156788",
        "name": "Manihot esculenta",
        "rank": "species"
    },
    {
        "id": "779191",
        "parent_id": "51821",
        "name": "Euphorbioideae",
        "rank": "subfamily"
    },
    {
        "id": "1244656",
        "parent_id": "779191",
        "name": "Euphorbieae",
        "rank": "tribe"
    },
    {
        "id": "1244731",
        "parent_id": "1244656",
        "name": "Euphorbiinae",
        "rank": "subtribe"
    },
    {
        "id": "345006278",
        "parent_id": "1244731",
        "name": "Euphorbia",
        "rank": "genus"
    },
    {
        "id": "270340557",
        "parent_id": "1244731",
        "name": "Euphorbia",
        "rank": "genus"
    },
    {
        "id": "35182445",
        "parent_id": "1244731",
        "name": "Euphorbia",
        "rank": "genus"
    },
    {
        "id": "35628217",
        "parent_id": "1244731",
        "name": "Euphorbia cotinifolia",
        "rank": "species"
    },
    {
        "id": "37591753",
        "parent_id": "1244731",
        "name": "Euphorbia thymifolia",
        "rank": "species"
    },
    {
        "id": "270546030",
        "parent_id": "1244731",
        "name": "Euphorbia heterophylla",
        "rank": "species"
    },
    {
        "id": "57725615",
        "parent_id": "1244731",
        "name": "Euphorbia pulcherrima",
        "rank": "species"
    },
    {
        "id": "274744284",
        "parent_id": "1244731",
        "name": "Euphorbia milii",
        "rank": "species"
    },
    {
        "id": "71412",
        "parent_id": "51820",
        "name": "Hypericaceae",
        "rank": "family"
    },
    {
        "id": "858903",
        "parent_id": "71412",
        "name": "Vismieae",
        "rank": "tribe"
    },
    {
        "id": "51451",
        "parent_id": "51820",
        "name": "Passifloraceae",
        "rank": "family"
    },
    {
        "id": "853017",
        "parent_id": "51451",
        "name": "Passifloroideae",
        "rank": "subfamily"
    },
    {
        "id": "853019",
        "parent_id": "853017",
        "name": "Passifloreae",
        "rank": "tribe"
    },
    {
        "id": "37763683",
        "parent_id": "853019",
        "name": "Passiflora cisnana",
        "rank": "species"
    },
    {
        "id": "417064079",
        "parent_id": "853019",
        "name": "Passiflora cisnana",
        "rank": "species"
    },
    {
        "id": "36969760",
        "parent_id": "853019",
        "name": "Passiflora foetida",
        "rank": "species"
    },
    {
        "id": "38156690",
        "parent_id": "853019",
        "name": "Passiflora edulis",
        "rank": "species"
    },
    {
        "id": "315686638",
        "parent_id": "853019",
        "name": "Passiflora ligularis",
        "rank": "species"
    },
    {
        "id": "21986958",
        "parent_id": "853019",
        "name": "Passiflora maliformis",
        "rank": "species"
    },
    {
        "id": "58564474",
        "parent_id": "853019",
        "name": "Passiflora maliformis",
        "rank": "species"
    },
    {
        "id": "853016",
        "parent_id": "51451",
        "name": "Turneroideae",
        "rank": "subfamily"
    },
    {
        "id": "402001491",
        "parent_id": "853016",
        "name": "Turnera",
        "rank": "genus"
    },
    {
        "id": "16722588",
        "parent_id": "853016",
        "name": "Turnera subulata",
        "rank": "species"
    },
    {
        "id": "337143724",
        "parent_id": "853016",
        "name": "Turnera ulmifolia",
        "rank": "species"
    },
    {
        "id": "53825",
        "parent_id": "51820",
        "name": "Phyllanthaceae",
        "rank": "family"
    },
    {
        "id": "1363473",
        "parent_id": "53825",
        "name": "Phyllanthoideae",
        "rank": "subfamily"
    },
    {
        "id": "1363504",
        "parent_id": "1363473",
        "name": "Phyllantheae",
        "rank": "tribe"
    },
    {
        "id": "68702",
        "parent_id": "1363504",
        "name": "Phyllanthus",
        "rank": "genus"
    },
    {
        "id": "166746",
        "parent_id": "68702",
        "name": "Phyllanthus acidus",
        "rank": "species"
    },
    {
        "id": "47567",
        "parent_id": "51820",
        "name": "Salicaceae",
        "rank": "family"
    },
    {
        "id": "183669",
        "parent_id": "47567",
        "name": "Dovyalis",
        "rank": "genus"
    },
    {
        "id": "53453",
        "parent_id": "47567",
        "name": "Salix",
        "rank": "genus"
    },
    {
        "id": "48796",
        "parent_id": "47124",
        "name": "Malvales",
        "rank": "order"
    },
    {
        "id": "71456",
        "parent_id": "48796",
        "name": "Bixaceae",
        "rank": "family"
    },
    {
        "id": "127679",
        "parent_id": "71456",
        "name": "Bixa",
        "rank": "genus"
    },
    {
        "id": "127676",
        "parent_id": "127679",
        "name": "Bixa orellana",
        "rank": "species"
    },
    {
        "id": "48797",
        "parent_id": "48796",
        "name": "Malvaceae",
        "rank": "family"
    },
    {
        "id": "520305",
        "parent_id": "48797",
        "name": "Bombacoideae",
        "rank": "subfamily"
    },
    {
        "id": "62819",
        "parent_id": "520305",
        "name": "Ceiba",
        "rank": "genus"
    },
    {
        "id": "601774",
        "parent_id": "62819",
        "name": "Ceiba trischistandra",
        "rank": "species"
    },
    {
        "id": "62820",
        "parent_id": "520305",
        "name": "Ochroma",
        "rank": "genus"
    },
    {
        "id": "62810",
        "parent_id": "62820",
        "name": "Ochroma pyramidale",
        "rank": "species"
    },
    {
        "id": "133423",
        "parent_id": "520305",
        "name": "Pseudobombax",
        "rank": "genus"
    },
    {
        "id": "442681",
        "parent_id": "133423",
        "name": "Pseudobombax millei",
        "rank": "species"
    },
    {
        "id": "911348",
        "parent_id": "48797",
        "name": "Byttnerioideae",
        "rank": "subfamily"
    },
    {
        "id": "154540",
        "parent_id": "911348",
        "name": "Guazuma",
        "rank": "genus"
    },
    {
        "id": "154538",
        "parent_id": "154540",
        "name": "Guazuma ulmifolia",
        "rank": "species"
    },
    {
        "id": "64341",
        "parent_id": "911348",
        "name": "Theobroma",
        "rank": "genus"
    },
    {
        "id": "286418",
        "parent_id": "64341",
        "name": "Theobroma bicolor",
        "rank": "species"
    },
    {
        "id": "64340",
        "parent_id": "64341",
        "name": "Theobroma cacao",
        "rank": "species"
    },
    {
        "id": "860115",
        "parent_id": "48797",
        "name": "Malvoideae",
        "rank": "subfamily"
    },
    {
        "id": "860844",
        "parent_id": "860115",
        "name": "Gossypieae",
        "rank": "tribe"
    },
    {
        "id": "72151",
        "parent_id": "860844",
        "name": "Gossypium",
        "rank": "genus"
    },
    {
        "id": "860846",
        "parent_id": "860115",
        "name": "Hibisceae",
        "rank": "tribe"
    },
    {
        "id": "155571",
        "parent_id": "860846",
        "name": "Abelmoschus",
        "rank": "genus"
    },
    {
        "id": "157767",
        "parent_id": "155571",
        "name": "Abelmoschus moschatus",
        "rank": "species"
    },
    {
        "id": "336887111",
        "parent_id": "860846",
        "name": "Hibiscus",
        "rank": "genus"
    },
    {
        "id": "414281134",
        "parent_id": "860846",
        "name": "Hibiscus",
        "rank": "genus"
    },
    {
        "id": "336887027",
        "parent_id": "860846",
        "name": "Hibiscus",
        "rank": "genus"
    },
    {
        "id": "41388734",
        "parent_id": "860846",
        "name": "Sabdariffa",
        "rank": "genus"
    },
    {
        "id": "315714738",
        "parent_id": "860846",
        "name": "Sabdariffa gossypiifolia",
        "rank": "species"
    },
    {
        "id": "321977703",
        "parent_id": "860846",
        "name": "Hibiscus mutabilis",
        "rank": "species"
    },
    {
        "id": "283043566",
        "parent_id": "860846",
        "name": "Hibiscus × archeri",
        "rank": "hybrid"
    },
    {
        "id": "16295684",
        "parent_id": "860846",
        "name": "Hibiscus × rosa-sinensis",
        "rank": "hybrid"
    },
    {
        "id": "417164118",
        "parent_id": "860846",
        "name": "Hibiscus × rosa-sinensis",
        "rank": "hybrid"
    },
    {
        "id": "417164320",
        "parent_id": "860846",
        "name": "Hibiscus × rosa-sinensis",
        "rank": "hybrid"
    },
    {
        "id": "41769259",
        "parent_id": "860846",
        "name": "Hibiscus × rosa-sinensis",
        "rank": "hybrid"
    },
    {
        "id": "127639",
        "parent_id": "860846",
        "name": "Urena",
        "rank": "genus"
    },
    {
        "id": "127638",
        "parent_id": "127639",
        "name": "Urena lobata",
        "rank": "species"
    },
    {
        "id": "860842",
        "parent_id": "860115",
        "name": "Malveae",
        "rank": "tribe"
    },
    {
        "id": "508220",
        "parent_id": "860842",
        "name": "Callianthe",
        "rank": "genus"
    },
    {
        "id": "570676",
        "parent_id": "508220",
        "name": "Callianthe picta",
        "rank": "species"
    },
    {
        "id": "54996",
        "parent_id": "860842",
        "name": "Sida",
        "rank": "genus"
    },
    {
        "id": "71573",
        "parent_id": "48796",
        "name": "Muntingiaceae",
        "rank": "family"
    },
    {
        "id": "156745",
        "parent_id": "71573",
        "name": "Muntingia",
        "rank": "genus"
    },
    {
        "id": "165586",
        "parent_id": "156745",
        "name": "Muntingia calabura",
        "rank": "species"
    },
    {
        "id": "47791",
        "parent_id": "47124",
        "name": "Myrtales",
        "rank": "order"
    },
    {
        "id": "62825",
        "parent_id": "47791",
        "name": "Combretaceae",
        "rank": "family"
    },
    {
        "id": "62826",
        "parent_id": "62825",
        "name": "Terminalia",
        "rank": "genus"
    },
    {
        "id": "867073",
        "parent_id": "62826",
        "name": "Terminalia buceras",
        "rank": "species"
    },
    {
        "id": "62821",
        "parent_id": "62826",
        "name": "Terminalia catappa",
        "rank": "species"
    },
    {
        "id": "58935",
        "parent_id": "47791",
        "name": "Lythraceae",
        "rank": "family"
    },
    {
        "id": "153022",
        "parent_id": "58935",
        "name": "Cuphea",
        "rank": "genus"
    },
    {
        "id": "48889",
        "parent_id": "47791",
        "name": "Melastomataceae",
        "rank": "family"
    },
    {
        "id": "920772",
        "parent_id": "48889",
        "name": "Melastomatoideae",
        "rank": "subfamily"
    },
    {
        "id": "920786",
        "parent_id": "920772",
        "name": "Bertolonieae",
        "rank": "tribe"
    },
    {
        "id": "186643",
        "parent_id": "920786",
        "name": "Triolena",
        "rank": "genus"
    },
    {
        "id": "920934",
        "parent_id": "186643",
        "name": "Triolena barbeyana",
        "rank": "species"
    },
    {
        "id": "920780",
        "parent_id": "920772",
        "name": "Melastomeae",
        "rank": "tribe"
    },
    {
        "id": "37373539",
        "parent_id": "920780",
        "name": "Arthrostemma",
        "rank": "genus"
    },
    {
        "id": "57882418",
        "parent_id": "920780",
        "name": "Arthrostemma ciliatum",
        "rank": "species"
    },
    {
        "id": "157526",
        "parent_id": "920780",
        "name": "Heterocentron",
        "rank": "genus"
    },
    {
        "id": "823397",
        "parent_id": "920780",
        "name": "Pleroma",
        "rank": "genus"
    },
    {
        "id": "1263850",
        "parent_id": "823397",
        "name": "Pleroma urvilleanum",
        "rank": "species"
    },
    {
        "id": "920777",
        "parent_id": "920772",
        "name": "Miconieae",
        "rank": "tribe"
    },
    {
        "id": "347065621",
        "parent_id": "920777",
        "name": "Miconia rubescens",
        "rank": "species"
    },
    {
        "id": "42860831",
        "parent_id": "920777",
        "name": "Miconia",
        "rank": "genus"
    },
    {
        "id": "41838326",
        "parent_id": "920777",
        "name": "Miconia",
        "rank": "genus"
    },
    {
        "id": "41780620",
        "parent_id": "920777",
        "name": "Miconia",
        "rank": "genus"
    },
    {
        "id": "41391613",
        "parent_id": "920777",
        "name": "Miconia",
        "rank": "genus"
    },
    {
        "id": "40231843",
        "parent_id": "920777",
        "name": "Miconia",
        "rank": "genus"
    },
    {
        "id": "51816",
        "parent_id": "47791",
        "name": "Myrtaceae",
        "rank": "family"
    },
    {
        "id": "468848",
        "parent_id": "51816",
        "name": "Myrtoideae",
        "rank": "subfamily"
    },
    {
        "id": "921781",
        "parent_id": "468848",
        "name": "Melaleuceae",
        "rank": "tribe"
    },
    {
        "id": "339024394",
        "parent_id": "921781",
        "name": "Melaleuca armillaris",
        "rank": "species"
    },
    {
        "id": "921783",
        "parent_id": "468848",
        "name": "Myrteae",
        "rank": "tribe"
    },
    {
        "id": "1341077",
        "parent_id": "921783",
        "name": "Eugeniinae",
        "rank": "subtribe"
    },
    {
        "id": "83080",
        "parent_id": "1341077",
        "name": "Eugenia",
        "rank": "genus"
    },
    {
        "id": "1643418",
        "parent_id": "83080",
        "name": "Eugenia",
        "rank": "subgenus"
    },
    {
        "id": "1645109",
        "parent_id": "1643418",
        "name": "Pilothecium",
        "rank": "section"
    },
    {
        "id": "327819",
        "parent_id": "1645109",
        "name": "Eugenia stipitata",
        "rank": "species"
    },
    {
        "id": "1341086",
        "parent_id": "921783",
        "name": "Pimentinae",
        "rank": "subtribe"
    },
    {
        "id": "62867",
        "parent_id": "1341086",
        "name": "Psidium",
        "rank": "genus"
    },
    {
        "id": "62859",
        "parent_id": "62867",
        "name": "Psidium guajava",
        "rank": "species"
    },
    {
        "id": "47790",
        "parent_id": "47791",
        "name": "Onagraceae",
        "rank": "family"
    },
    {
        "id": "414280233",
        "parent_id": "47790",
        "name": "Fuchsia × hybrida",
        "rank": "species"
    },
    {
        "id": "414280579",
        "parent_id": "47790",
        "name": "Fuchsia × hybrida",
        "rank": "species"
    },
    {
        "id": "50339",
        "parent_id": "47790",
        "name": "Ludwigia",
        "rank": "genus"
    },
    {
        "id": "70233",
        "parent_id": "47124",
        "name": "Oxalidales",
        "rank": "order"
    },
    {
        "id": "47759",
        "parent_id": "70233",
        "name": "Oxalidaceae",
        "rank": "family"
    },
    {
        "id": "146978",
        "parent_id": "47759",
        "name": "Averrhoa",
        "rank": "genus"
    },
    {
        "id": "319218",
        "parent_id": "146978",
        "name": "Averrhoa bilimbi",
        "rank": "species"
    },
    {
        "id": "415699358",
        "parent_id": "47759",
        "name": "Oxalis",
        "rank": "genus"
    },
    {
        "id": "338982249",
        "parent_id": "47759",
        "name": "Oxalis",
        "rank": "genus"
    },
    {
        "id": "338981075",
        "parent_id": "47759",
        "name": "Oxalis",
        "rank": "genus"
    },
    {
        "id": "15361530",
        "parent_id": "47759",
        "name": "Oxalis debilis",
        "rank": "species"
    },
    {
        "id": "318999387",
        "parent_id": "47759",
        "name": "Oxalis barrelieri",
        "rank": "species"
    },
    {
        "id": "311362963",
        "parent_id": "47759",
        "name": "Oxalis barrelieri",
        "rank": "species"
    },
    {
        "id": "60244",
        "parent_id": "47124",
        "name": "Piperales",
        "rank": "order"
    },
    {
        "id": "71604",
        "parent_id": "60244",
        "name": "Piperaceae",
        "rank": "family"
    },
    {
        "id": "347002061",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "338825121",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "62262963",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "57124408",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "38273420",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "16772104",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "414273184",
        "parent_id": "71604",
        "name": "Peperomia",
        "rank": "genus"
    },
    {
        "id": "57414099",
        "parent_id": "71604",
        "name": "Peperomia glabella",
        "rank": "species"
    },
    {
        "id": "36875117",
        "parent_id": "71604",
        "name": "Peperomia versicolor",
        "rank": "species"
    },
    {
        "id": "40332260",
        "parent_id": "71604",
        "name": "Peperomia obtusifolia",
        "rank": "species"
    },
    {
        "id": "83584",
        "parent_id": "71604",
        "name": "Piper",
        "rank": "genus"
    },
    {
        "id": "166894",
        "parent_id": "83584",
        "name": "Piper aduncum",
        "rank": "species"
    },
    {
        "id": "132874",
        "parent_id": "83584",
        "name": "Piper peltatum",
        "rank": "species"
    },
    {
        "id": "48232",
        "parent_id": "47124",
        "name": "Ranunculales",
        "rank": "order"
    },
    {
        "id": "48231",
        "parent_id": "48232",
        "name": "Ranunculaceae",
        "rank": "family"
    },
    {
        "id": "746709",
        "parent_id": "48231",
        "name": "Ranunculoideae",
        "rank": "subfamily"
    },
    {
        "id": "746724",
        "parent_id": "746709",
        "name": "Anemoneae",
        "rank": "tribe"
    },
    {
        "id": "36515828",
        "parent_id": "746724",
        "name": "Clematis haenkeana",
        "rank": "species"
    },
    {
        "id": "47132",
        "parent_id": "47124",
        "name": "Rosales",
        "rank": "order"
    },
    {
        "id": "50998",
        "parent_id": "47132",
        "name": "Moraceae",
        "rank": "family"
    },
    {
        "id": "1529477",
        "parent_id": "50998",
        "name": "Artocarpeae",
        "rank": "tribe"
    },
    {
        "id": "70029",
        "parent_id": "1529477",
        "name": "Artocarpus",
        "rank": "genus"
    },
    {
        "id": "70027",
        "parent_id": "70029",
        "name": "Artocarpus altilis",
        "rank": "species"
    },
    {
        "id": "123003",
        "parent_id": "70029",
        "name": "Artocarpus heterophyllus",
        "rank": "species"
    },
    {
        "id": "1529470",
        "parent_id": "50998",
        "name": "Ficeae",
        "rank": "tribe"
    },
    {
        "id": "347433203",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "42422104",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "42421721",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "36194007",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "42421259",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "42421636",
        "parent_id": "1529470",
        "name": "Ficus",
        "rank": "genus"
    },
    {
        "id": "377255727",
        "parent_id": "1529470",
        "name": "Ficus pumila",
        "rank": "species"
    },
    {
        "id": "310018950",
        "parent_id": "1529470",
        "name": "Ficus maxima",
        "rank": "species"
    },
    {
        "id": "47148",
        "parent_id": "47132",
        "name": "Rosaceae",
        "rank": "family"
    },
    {
        "id": "415343",
        "parent_id": "47148",
        "name": "Rosoideae",
        "rank": "subfamily"
    },
    {
        "id": "885411",
        "parent_id": "415343",
        "name": "Potentilleae",
        "rank": "tribe"
    },
    {
        "id": "975959",
        "parent_id": "885411",
        "name": "Fragariinae",
        "rank": "subtribe"
    },
    {
        "id": "50299",
        "parent_id": "975959",
        "name": "Fragaria",
        "rank": "genus"
    },
    {
        "id": "55366",
        "parent_id": "50299",
        "name": "Fragaria × ananassa",
        "rank": "hybrid"
    },
    {
        "id": "922173",
        "parent_id": "415343",
        "name": "Roseae",
        "rank": "tribe"
    },
    {
        "id": "347427967",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "329008420",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "284585365",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "270340773",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "270337822",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "270309267",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "40986135",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "51885",
        "parent_id": "47132",
        "name": "Urticaceae",
        "rank": "family"
    },
    {
        "id": "270338270",
        "parent_id": "922173",
        "name": "Rosa",
        "rank": "genus"
    },
    {
        "id": "83989",
        "parent_id": "51885",
        "name": "Cecropia",
        "rank": "genus"
    },
    {
        "id": "273163",
        "parent_id": "51885",
        "name": "Myriocarpa",
        "rank": "genus"
    },
    {
        "id": "273164",
        "parent_id": "51885",
        "name": "Phenax",
        "rank": "genus"
    },
    {
        "id": "15366243",
        "parent_id": "51885",
        "name": "Pilea",
        "rank": "genus"
    },
    {
        "id": "347089913",
        "parent_id": "51885",
        "name": "Pilea microphylla",
        "rank": "species"
    },
    {
        "id": "46284315",
        "parent_id": "51885",
        "name": "Pilea microphylla",
        "rank": "species"
    },
    {
        "id": "1618284",
        "parent_id": "51885",
        "name": "Urticeae",
        "rank": "tribe"
    },
    {
        "id": "119803",
        "parent_id": "1618284",
        "name": "Laportea",
        "rank": "genus"
    },
    {
        "id": "155710",
        "parent_id": "1618284",
        "name": "Urera",
        "rank": "genus"
    },
    {
        "id": "49669",
        "parent_id": "47124",
        "name": "Santalales",
        "rank": "order"
    },
    {
        "id": "59831",
        "parent_id": "49669",
        "name": "Loranthaceae",
        "rank": "family"
    },
    {
        "id": "333769",
        "parent_id": "59831",
        "name": "Psittacantheae",
        "rank": "tribe"
    },
    {
        "id": "333770",
        "parent_id": "333769",
        "name": "Psittacanthinae",
        "rank": "subtribe"
    },
    {
        "id": "57792955",
        "parent_id": "333770",
        "name": "Oryctanthus callicarpus",
        "rank": "species"
    },
    {
        "id": "47729",
        "parent_id": "47124",
        "name": "Sapindales",
        "rank": "order"
    },
    {
        "id": "48874",
        "parent_id": "47729",
        "name": "Anacardiaceae",
        "rank": "family"
    },
    {
        "id": "707807",
        "parent_id": "48874",
        "name": "Anacardioideae",
        "rank": "subfamily"
    },
    {
        "id": "346770505",
        "parent_id": "707807",
        "name": "Anacardium occidentale",
        "rank": "species"
    },
    {
        "id": "48875",
        "parent_id": "707807",
        "name": "Mangifera",
        "rank": "genus"
    },
    {
        "id": "48872",
        "parent_id": "48875",
        "name": "Mangifera indica",
        "rank": "species"
    },
    {
        "id": "636125",
        "parent_id": "48874",
        "name": "Spondiadoideae",
        "rank": "subfamily"
    },
    {
        "id": "85036",
        "parent_id": "636125",
        "name": "Spondias",
        "rank": "genus"
    },
    {
        "id": "169286",
        "parent_id": "85036",
        "name": "Spondias purpurea",
        "rank": "species"
    },
    {
        "id": "53724",
        "parent_id": "47729",
        "name": "Meliaceae",
        "rank": "family"
    },
    {
        "id": "1510860",
        "parent_id": "53724",
        "name": "Melioideae",
        "rank": "subfamily"
    },
    {
        "id": "1510861",
        "parent_id": "1510860",
        "name": "Melieae",
        "rank": "tribe"
    },
    {
        "id": "319141",
        "parent_id": "1510861",
        "name": "Azadirachta",
        "rank": "genus"
    },
    {
        "id": "319135",
        "parent_id": "319141",
        "name": "Azadirachta indica",
        "rank": "species"
    },
    {
        "id": "50623",
        "parent_id": "47729",
        "name": "Rutaceae",
        "rank": "family"
    },
    {
        "id": "1363283",
        "parent_id": "50623",
        "name": "Aurantioideae",
        "rank": "subfamily"
    },
    {
        "id": "54297",
        "parent_id": "1363283",
        "name": "Citrus",
        "rank": "genus"
    },
    {
        "id": "765426",
        "parent_id": "54297",
        "name": "Citrus deliciosa",
        "rank": "species"
    },
    {
        "id": "331122",
        "parent_id": "54297",
        "name": "Citrus × aurantium",
        "rank": "hybrid"
    },
    {
        "id": "331124",
        "parent_id": "54297",
        "name": "Citrus × limon",
        "rank": "hybrid"
    },
    {
        "id": "58321",
        "parent_id": "47729",
        "name": "Sapindaceae",
        "rank": "family"
    },
    {
        "id": "185646",
        "parent_id": "58321",
        "name": "Nephelium",
        "rank": "genus"
    },
    {
        "id": "278605",
        "parent_id": "185646",
        "name": "Nephelium lappaceum",
        "rank": "species"
    },
    {
        "id": "71289",
        "parent_id": "47124",
        "name": "Saxifragales",
        "rank": "order"
    },
    {
        "id": "51890",
        "parent_id": "71289",
        "name": "Crassulaceae",
        "rank": "family"
    },
    {
        "id": "884712",
        "parent_id": "51890",
        "name": "Crassuloideae",
        "rank": "subfamily"
    },
    {
        "id": "57017",
        "parent_id": "884712",
        "name": "Crassula",
        "rank": "genus"
    },
    {
        "id": "884703",
        "parent_id": "51890",
        "name": "Kalanchoideae",
        "rank": "subfamily"
    },
    {
        "id": "52627751",
        "parent_id": "884703",
        "name": "Kalanchoe gastonis-bonnieri",
        "rank": "species"
    },
    {
        "id": "293573456",
        "parent_id": "884703",
        "name": "Kalanchoe pinnata",
        "rank": "species"
    },
    {
        "id": "264710335",
        "parent_id": "884703",
        "name": "Kalanchoe pinnata",
        "rank": "species"
    },
    {
        "id": "40331830",
        "parent_id": "884703",
        "name": "Kalanchoe blossfeldiana",
        "rank": "species"
    },
    {
        "id": "56681252",
        "parent_id": "884703",
        "name": "Kalanchoe blossfeldiana",
        "rank": "species"
    },
    {
        "id": "40331932",
        "parent_id": "884703",
        "name": "Kalanchoe blossfeldiana",
        "rank": "species"
    },
    {
        "id": "316362237",
        "parent_id": "884703",
        "name": "Kalanchoe sexangularis",
        "rank": "species"
    },
    {
        "id": "303437172",
        "parent_id": "884703",
        "name": "Kalanchoe tomentosa",
        "rank": "species"
    },
    {
        "id": "347002432",
        "parent_id": "884703",
        "name": "Kalanchoe laetivirens",
        "rank": "species"
    },
    {
        "id": "889256",
        "parent_id": "51890",
        "name": "Sempervivoideae",
        "rank": "subfamily"
    },
    {
        "id": "1092926",
        "parent_id": "889256",
        "name": "Sedeae",
        "rank": "tribe"
    },
    {
        "id": "157228",
        "parent_id": "1092926",
        "name": "Graptopetalum",
        "rank": "genus"
    },
    {
        "id": "273763",
        "parent_id": "157228",
        "name": "Graptopetalum paraguayense",
        "rank": "species"
    },
    {
        "id": "339161710",
        "parent_id": "1092926",
        "name": "Sedum",
        "rank": "genus"
    },
    {
        "id": "338821260",
        "parent_id": "1092926",
        "name": "Sedum",
        "rank": "genus"
    },
    {
        "id": "338827643",
        "parent_id": "1092926",
        "name": "Sedum hemsleyanum",
        "rank": "species"
    },
    {
        "id": "40654568",
        "parent_id": "1092926",
        "name": "Sedum burrito",
        "rank": "species"
    },
    {
        "id": "40986930",
        "parent_id": "1092926",
        "name": "Sedum potosinum",
        "rank": "species"
    },
    {
        "id": "1092927",
        "parent_id": "889256",
        "name": "Semperviveae",
        "rank": "tribe"
    },
    {
        "id": "62379",
        "parent_id": "1092927",
        "name": "Sempervivum",
        "rank": "genus"
    },
    {
        "id": "1228501",
        "parent_id": "62379",
        "name": "Sempervivum",
        "rank": "section"
    },
    {
        "id": "468152",
        "parent_id": "1228501",
        "name": "Sempervivum calcareum",
        "rank": "species"
    },
    {
        "id": "60205",
        "parent_id": "71289",
        "name": "Haloragaceae",
        "rank": "family"
    },
    {
        "id": "60207",
        "parent_id": "60205",
        "name": "Myriophyllum",
        "rank": "genus"
    },
    {
        "id": "60202",
        "parent_id": "60207",
        "name": "Myriophyllum aquaticum",
        "rank": "species"
    },
    {
        "id": "48386",
        "parent_id": "71289",
        "name": "Saxifragaceae",
        "rank": "family"
    },
    {
        "id": "1424208",
        "parent_id": "48386",
        "name": "Darmereae",
        "rank": "tribe"
    },
    {
        "id": "127229",
        "parent_id": "1424208",
        "name": "Bergenia",
        "rank": "genus"
    },
    {
        "id": "48515",
        "parent_id": "47124",
        "name": "Solanales",
        "rank": "order"
    },
    {
        "id": "52345",
        "parent_id": "48515",
        "name": "Convolvulaceae",
        "rank": "family"
    },
    {
        "id": "1395312",
        "parent_id": "52345",
        "name": "Convolvuloideae",
        "rank": "subfamily"
    },
    {
        "id": "993824",
        "parent_id": "1395312",
        "name": "Ipomoeeae",
        "rank": "tribe"
    },
    {
        "id": "342931648",
        "parent_id": "993824",
        "name": "Ipomoea",
        "rank": "genus"
    },
    {
        "id": "26335890",
        "parent_id": "993824",
        "name": "Ipomoea",
        "rank": "genus"
    },
    {
        "id": "414159983",
        "parent_id": "993824",
        "name": "Ipomoea batatas",
        "rank": "species"
    },
    {
        "id": "34261328",
        "parent_id": "993824",
        "name": "Ipomoea batatas",
        "rank": "species"
    },
    {
        "id": "317285918",
        "parent_id": "993824",
        "name": "Ipomoea carnea",
        "rank": "species"
    },
    {
        "id": "288274328",
        "parent_id": "993824",
        "name": "Ipomoea quamoclit",
        "rank": "species"
    },
    {
        "id": "993823",
        "parent_id": "1395312",
        "name": "Merremieae",
        "rank": "tribe"
    },
    {
        "id": "881473",
        "parent_id": "993823",
        "name": "Camonea",
        "rank": "genus"
    },
    {
        "id": "1395431",
        "parent_id": "52345",
        "name": "Dichondroideae",
        "rank": "subfamily"
    },
    {
        "id": "993828",
        "parent_id": "1395431",
        "name": "Cresseae",
        "rank": "tribe"
    },
    {
        "id": "83418",
        "parent_id": "993828",
        "name": "Evolvulus",
        "rank": "genus"
    },
    {
        "id": "83417",
        "parent_id": "83418",
        "name": "Evolvulus nummularius",
        "rank": "species"
    },
    {
        "id": "993830",
        "parent_id": "1395431",
        "name": "Dichondreae",
        "rank": "tribe"
    },
    {
        "id": "61178",
        "parent_id": "993830",
        "name": "Dichondra",
        "rank": "genus"
    },
    {
        "id": "48516",
        "parent_id": "48515",
        "name": "Solanaceae",
        "rank": "family"
    },
    {
        "id": "634917",
        "parent_id": "48516",
        "name": "Cestroideae",
        "rank": "subfamily"
    },
    {
        "id": "1189991",
        "parent_id": "634917",
        "name": "Browallieae",
        "rank": "tribe"
    },
    {
        "id": "156929",
        "parent_id": "1189991",
        "name": "Browallia",
        "rank": "genus"
    },
    {
        "id": "159483",
        "parent_id": "156929",
        "name": "Browallia americana",
        "rank": "species"
    },
    {
        "id": "1189994",
        "parent_id": "634917",
        "name": "Cestreae",
        "rank": "tribe"
    },
    {
        "id": "388671716",
        "parent_id": "1189994",
        "name": "Cestrum",
        "rank": "genus"
    },
    {
        "id": "267083439",
        "parent_id": "1189994",
        "name": "Cestrum",
        "rank": "genus"
    },
    {
        "id": "634932",
        "parent_id": "48516",
        "name": "Nicotianoideae",
        "rank": "subfamily"
    },
    {
        "id": "58335",
        "parent_id": "634932",
        "name": "Nicotiana",
        "rank": "genus"
    },
    {
        "id": "1362536",
        "parent_id": "58335",
        "name": "Nicotiana",
        "rank": "section"
    },
    {
        "id": "873768",
        "parent_id": "1362536",
        "name": "Nicotiana tabacum",
        "rank": "species"
    },
    {
        "id": "634933",
        "parent_id": "48516",
        "name": "Petunioideae",
        "rank": "subfamily"
    },
    {
        "id": "184500",
        "parent_id": "634933",
        "name": "Brunfelsia",
        "rank": "genus"
    },
    {
        "id": "634936",
        "parent_id": "48516",
        "name": "Solanoideae",
        "rank": "subfamily"
    },
    {
        "id": "634937",
        "parent_id": "634936",
        "name": "Capsiceae",
        "rank": "tribe"
    },
    {
        "id": "48517",
        "parent_id": "634937",
        "name": "Capsicum",
        "rank": "genus"
    },
    {
        "id": "48514",
        "parent_id": "48517",
        "name": "Capsicum annuum",
        "rank": "species"
    },
    {
        "id": "634938",
        "parent_id": "634936",
        "name": "Datureae",
        "rank": "tribe"
    },
    {
        "id": "402002266",
        "parent_id": "634938",
        "name": "Brugmansia",
        "rank": "genus"
    },
    {
        "id": "59803993",
        "parent_id": "634938",
        "name": "Brugmansia insignis",
        "rank": "species"
    },
    {
        "id": "634948",
        "parent_id": "634936",
        "name": "Physaleae",
        "rank": "tribe"
    },
    {
        "id": "186382",
        "parent_id": "634948",
        "name": "Iochroma",
        "rank": "genus"
    },
    {
        "id": "1422719",
        "parent_id": "186382",
        "name": "Iochroma arborescens",
        "rank": "species"
    },
    {
        "id": "51733",
        "parent_id": "634948",
        "name": "Physalis",
        "rank": "genus"
    },
    {
        "id": "61374",
        "parent_id": "51733",
        "name": "Physalis angulata",
        "rank": "species"
    },
    {
        "id": "273482",
        "parent_id": "634948",
        "name": "Witheringia",
        "rank": "genus"
    },
    {
        "id": "634950",
        "parent_id": "634936",
        "name": "Solaneae",
        "rank": "tribe"
    },
    {
        "id": "57156017",
        "parent_id": "634950",
        "name": "Solanum",
        "rank": "genus"
    },
    {
        "id": "60481428",
        "parent_id": "634950",
        "name": "Solanum",
        "rank": "genus"
    },
    {
        "id": "337362996",
        "parent_id": "634950",
        "name": "Solanum jamaicense",
        "rank": "species"
    },
    {
        "id": "40981441",
        "parent_id": "634950",
        "name": "Solanum jamaicense",
        "rank": "species"
    },
    {
        "id": "338789476",
        "parent_id": "634950",
        "name": "Solanum quitoense",
        "rank": "species"
    },
    {
        "id": "15635661",
        "parent_id": "634950",
        "name": "Solanum sessiliflorum",
        "rank": "species"
    },
    {
        "id": "351324276",
        "parent_id": "634950",
        "name": "Solanum viarum",
        "rank": "species"
    },
    {
        "id": "41838076",
        "parent_id": "634950",
        "name": "Solanum viarum",
        "rank": "species"
    },
    {
        "id": "327289901",
        "parent_id": "634950",
        "name": "Solanum viarum",
        "rank": "species"
    },
    {
        "id": "313987011",
        "parent_id": "634950",
        "name": "Solanum betaceum",
        "rank": "species"
    },
    {
        "id": "311157568",
        "parent_id": "634950",
        "name": "Solanum lycopersicum",
        "rank": "species"
    },
    {
        "id": "289680711",
        "parent_id": "634950",
        "name": "Solanum lycopersicum var. cerasiforme",
        "rank": "species"
    },
    {
        "id": "36788284",
        "parent_id": "634950",
        "name": "Solanum lycopersicum var. cerasiforme",
        "rank": "species"
    },
    {
        "id": "264709806",
        "parent_id": "634950",
        "name": "Solanum americanum",
        "rank": "species"
    },
    {
        "id": "339377250",
        "parent_id": "634950",
        "name": "Solanum nigrescens",
        "rank": "species"
    },
    {
        "id": "313986237",
        "parent_id": "634950",
        "name": "Solanum tuberosum",
        "rank": "species"
    },
    {
        "id": "71291",
        "parent_id": "47124",
        "name": "Vitales",
        "rank": "order"
    },
    {
        "id": "50279",
        "parent_id": "71291",
        "name": "Vitaceae",
        "rank": "family"
    },
    {
        "id": "59940357",
        "parent_id": "50279",
        "name": "Cissus",
        "rank": "genus"
    },
    {
        "id": "267614433",
        "parent_id": "50279",
        "name": "Cissus verticillata",
        "rank": "species"
    },
    {
        "id": "414268476",
        "parent_id": "50279",
        "name": "Cissus verticillata",
        "rank": "species"
    },
    {
        "id": "47623",
        "parent_id": "211194",
        "name": "Lycopodiopsida",
        "rank": "class"
    },
    {
        "id": "58769",
        "parent_id": "47623",
        "name": "Selaginellales",
        "rank": "order"
    },
    {
        "id": "58770",
        "parent_id": "58769",
        "name": "Selaginellaceae",
        "rank": "family"
    },
    {
        "id": "58771",
        "parent_id": "58770",
        "name": "Selaginella",
        "rank": "genus"
    },
    {
        "id": "136329",
        "parent_id": "211194",
        "name": "Pinopsida",
        "rank": "class"
    },
    {
        "id": "47375",
        "parent_id": "136329",
        "name": "Pinales",
        "rank": "order"
    },
    {
        "id": "49382",
        "parent_id": "47375",
        "name": "Araucariaceae",
        "rank": "family"
    },
    {
        "id": "347432652",
        "parent_id": "49382",
        "name": "Araucaria",
        "rank": "genus"
    },
    {
        "id": "309635495",
        "parent_id": "49382",
        "name": "Araucaria columnaris",
        "rank": "species"
    },
    {
        "id": "47374",
        "parent_id": "47375",
        "name": "Cupressaceae",
        "rank": "family"
    },
    {
        "id": "1150915",
        "parent_id": "47374",
        "name": "Cupressoideae",
        "rank": "subfamily"
    },
    {
        "id": "129799",
        "parent_id": "1150915",
        "name": "Platycladus",
        "rank": "genus"
    },
    {
        "id": "135659",
        "parent_id": "129799",
        "name": "Platycladus orientalis",
        "rank": "species"
    },
    {
        "id": "121943",
        "parent_id": "211194",
        "name": "Polypodiopsida",
        "rank": "class"
    },
    {
        "id": "764796",
        "parent_id": "121943",
        "name": "Polypodiidae",
        "rank": "subclass"
    },
    {
        "id": "332903",
        "parent_id": "764796",
        "name": "Gleicheniales",
        "rank": "order"
    },
    {
        "id": "52493",
        "parent_id": "332903",
        "name": "Gleicheniaceae",
        "rank": "family"
    },
    {
        "id": "272831",
        "parent_id": "52493",
        "name": "Gleichenella",
        "rank": "genus"
    },
    {
        "id": "282672",
        "parent_id": "272831",
        "name": "Gleichenella pectinata",
        "rank": "species"
    },
    {
        "id": "47754",
        "parent_id": "764796",
        "name": "Polypodiales",
        "rank": "order"
    },
    {
        "id": "1224540",
        "parent_id": "47754",
        "name": "Aspleniinae",
        "rank": "suborder"
    },
    {
        "id": "48434",
        "parent_id": "1224540",
        "name": "Blechnaceae",
        "rank": "family"
    },
    {
        "id": "48433",
        "parent_id": "48434",
        "name": "Blechnum",
        "rank": "genus"
    },
    {
        "id": "56184",
        "parent_id": "1224540",
        "name": "Thelypteridaceae",
        "rank": "family"
    },
    {
        "id": "867528",
        "parent_id": "56184",
        "name": "Thelypteridoideae",
        "rank": "subfamily"
    },
    {
        "id": "867559",
        "parent_id": "867528",
        "name": "Amblovenatum",
        "rank": "genus"
    },
    {
        "id": "867557",
        "parent_id": "867559",
        "name": "Amblovenatum opulentum",
        "rank": "species"
    },
    {
        "id": "1224539",
        "parent_id": "47754",
        "name": "Dennstaedtiineae",
        "rank": "suborder"
    },
    {
        "id": "52682",
        "parent_id": "1224539",
        "name": "Dennstaedtiaceae",
        "rank": "family"
    },
    {
        "id": "961001",
        "parent_id": "47754",
        "name": "Polypodiineae",
        "rank": "suborder"
    },
    {
        "id": "332939",
        "parent_id": "961001",
        "name": "Nephrolepidaceae",
        "rank": "family"
    },
    {
        "id": "48234",
        "parent_id": "332939",
        "name": "Nephrolepis",
        "rank": "genus"
    },
    {
        "id": "52679",
        "parent_id": "961001",
        "name": "Polypodiaceae",
        "rank": "family"
    },
    {
        "id": "332945",
        "parent_id": "52679",
        "name": "Polypodioideae",
        "rank": "subfamily"
    },
    {
        "id": "137311",
        "parent_id": "332945",
        "name": "Microgramma",
        "rank": "genus"
    },
    {
        "id": "127909",
        "parent_id": "332945",
        "name": "Phlebodium",
        "rank": "genus"
    },
    {
        "id": "84021",
        "parent_id": "332945",
        "name": "Pleopeltis",
        "rank": "genus"
    },
    {
        "id": "1224538",
        "parent_id": "47754",
        "name": "Pteridineae",
        "rank": "suborder"
    },
    {
        "id": "48437",
        "parent_id": "1224538",
        "name": "Pteridaceae",
        "rank": "family"
    },
    {
        "id": "545727",
        "parent_id": "48437",
        "name": "Pteridoideae",
        "rank": "subfamily"
    },
    {
        "id": "57137482",
        "parent_id": "545727",
        "name": "Pteris",
        "rank": "genus"
    },
    {
        "id": "288273730",
        "parent_id": "545727",
        "name": "Pteris",
        "rank": "genus"
    },
    {
        "id": "414268350",
        "parent_id": "545727",
        "name": "Pteris",
        "rank": "genus"
    },
    {
        "id": "54296136",
        "parent_id": "545727",
        "name": "Pteris ensiformis victoriae",
        "rank": "variety"
    },
    {
        "id": "545735",
        "parent_id": "48437",
        "name": "Vittarioideae",
        "rank": "subfamily"
    },
    {
        "id": "48436",
        "parent_id": "545735",
        "name": "Adiantum",
        "rank": "genus"
    },
    {
        "id": "1619487",
        "parent_id": "48436",
        "name": "Formosum clade",
        "rank": "complex"
    },
    {
        "id": "275606",
        "parent_id": "1619487",
        "name": "Adiantum concinnum",
        "rank": "species"
    },
    {
        "id": "332904",
        "parent_id": "764796",
        "name": "Schizaeales",
        "rank": "order"
    },
    {
        "id": "64683",
        "parent_id": "332904",
        "name": "Anemiaceae",
        "rank": "family"
    },
{
    "id": "338256693",
    "parent_id": "475374",
    "name": "Hylesia umbrata",
    "rank": "species"
},
{
    "id": "341330438",
    "parent_id": "475374",
    "name": "Automeris",
    "rank": "genus"
},
  {
    id: "489558",
    parent_id: "201656",
    name: "Olyreae",
    rank: "tribe"
  },
  {
    id: "1136666",
    parent_id: "489558",
    name: "Olyrinae",
    rank: "subtribe"
  },
  {
    id: "341760883",
    parent_id: "1136666",
    name: "Olyra latifolia",
    rank: "species"
  },
  {
    id: "918901",
    parent_id: "48623",
    name: "Scutellarioideae",
    rank: "subfamily"
  },
    {
        "id": "138191",
        "parent_id": "64683",
        "name": "Anemia",
        "rank": "genus"
    },
  {
    id: "341612158",
    parent_id: "918901",
    name: "Scutellaria coccinea",
    rank: "species"
  },
  {
    id: "475031",
    parent_id: "321384",
    name: "Aporiina",
    rank: "subtribe"
  },
  {
    id: "341624936",
    parent_id: "475031",
    name: "Archonias brassolis",
    rank: "species"
  },
  {
    id: "341623619",
    parent_id: "122934",
    name: "Caphys",
    rank: "genus"
  },
  {
    id: "341626121",
    parent_id: "1472157",
    name: "Theridula gonygaster",
    rank: "species"
  },
  {
    id: "341759760",
    parent_id: "48891",
    name: "Hibiscus schizopetalus",
    rank: "species"
  },
  {
    id: "341760242",
    parent_id: "18875",
    name: "Ara severus",
    rank: "species"
  },
  {
    id: "341744652",
    parent_id: "488802",
    name: "Cardiacephala",
    rank: "genus"
  },
  {
    id: "310014106",
    parent_id: "1138117",
    name: "Cenchrus purpureus",
    rank: "species"
  },
  {
    id: "342664528",
    parent_id: "1472438",
    name: "Misumenops",
    rank: "genus"
  },
  {
    id: "342612270",
    parent_id: "522809",
    name: "Lasaia agesilas",
    rank: "species"
  },
{
    "id": "343727321",
    "parent_id": "475374",
    "name": "Hylesia",
    "rank": "genus"
},
  {
    id: "343379407",
    parent_id: "122430",
    name: "Vespola",
    rank: "genus"
  },
{
    "id": "343378981",
    "parent_id": "919164",
    "name": "Coleus",
    "rank": "genus"
},
{
    "id": "339158063",
    "parent_id": "919164",
    "name": "Coleus",
    "rank": "genus"
},
  {
    id: "790384",
    parent_id: "790382",
    name: "Arethusinae",
    rank: "subtribe"
  },
  {
    id: "343378612",
    parent_id: "790384",
    name: "Arundina graminifolia",
    rank: "species"
  },
  {
    id: "207790",
    parent_id: "49973",
    name: "Leptocircini",
    rank: "tribe"
  },
  {
    id: "343376043",
    parent_id: "207790",
    name: "Eurytides earis",
    rank: "species"
  },
  {
    id: "347066521",
    parent_id: "207790",
    name: "Eurytides earis",
    rank: "species"
  },
  {
    id: "60478",
    parent_id: "47366",
    name: "Plumbaginaceae",
    rank: "family"
  },
  {
    id: "1571172",
    parent_id: "60478",
    name: "Plumbagineae",
    rank: "tribe"
  },
  {
    id: "343258954",
    parent_id: "1571172",
    name: "Plumbago",
    rank: "genus"
  },
  {
    id: "427366",
    parent_id: "47362",
    name: "Apocynoideae",
    rank: "subfamily"
  },
  {
    id: "632351",
    parent_id: "427366",
    name: "Nerieae",
    rank: "tribe"
  },
  {
    id: "632352",
    parent_id: "632351",
    name: "Neriinae",
    rank: "subtribe"
  },
  {
    id: "343258388",
    parent_id: "632352",
    name: "Nerium",
    rank: "genus"
  },
  {
    id: "48932",
    parent_id: "47181",
    name: "Polemoniaceae",
    rank: "family"
  },
  {
    id: "343126790",
    parent_id: "48932",
    name: "Phlox",
    rank: "genus"
  },
  {
    id: "342932165",
    parent_id: "47365",
    name: "Portulaca oleracea",
    rank: "species"
  },
  {
    id: "871628",
    parent_id: "47903",
    name: "Pereskioideae",
    rank: "subfamily"
  },
  {
    id: "342930905",
    parent_id: "871628",
    name: "Leuenbergeria bleo",
    rank: "species"
  },
    {
        "id": "342812418",
        "parent_id": "518505",
        "name": "Cladonota machinula",
        "rank": "species"
    },
  {
    id: "522893",
    parent_id: "49974",
    name: "Battina",
    rank: "subtribe"
  },
  {
    id: "342810860",
    parent_id: "522893",
    name: "Battus polydamas",
    rank: "species"
  },
  {
    id: "342807376",
    parent_id: "634950",
    name: "Solanum umbellatum",
    rank: "species"
  },
{
    "id": "342805968",
    "parent_id": "475374",
    "name": "Automeris",
    "rank": "genus"
},
{
    "id": "362354944",
    "parent_id": "475374",
    "name": "Automeris",
    "rank": "genus"
},
  {
    id: "342804859",
    parent_id: "522809",
    name: "Calephelis laverna",
    rank: "species"
  },
  {
    id: "343377288",
    parent_id: "715174",
    name: "Macropygium",
    rank: "genus"
  },
  {
    id: "56235",
    parent_id: "47363",
    name: "Gentianaceae",
    rank: "family"
  },
  {
    id: "625946",
    parent_id: "56235",
    name: "Helieae",
    rank: "tribe"
  },
  {
    id: "342800377",
    parent_id: "625946",
    name: "Helia alata",
    rank: "species"
  },
  {
    id: "343747692",
    parent_id: "124231",
    name: "Endothenia",
    rank: "genus"
  },
  {
    id: "343916604",
    parent_id: "528311",
    name: "Leucothyreus",
    rank: "genus"
  },
  {
    id: "823705",
    parent_id: "70127",
    name: "Clitellariinae",
    rank: "subfamily"
  },
  {
    id: "343916812",
    parent_id: "823705",
    name: "Cyphomyia dispar",
    rank: "species"
  },
  {
    id: "523036",
    parent_id: "48124",
    name: "Meconematinae",
    rank: "subfamily"
  },
  {
    id: "523037",
    parent_id: "523036",
    name: "Phlugidini",
    rank: "tribe"
  },
  {
    id: "572895",
    parent_id: "173240",
    name: "Ptilodactylinae",
    rank: "subfamily"
  },
  {
    id: "344275719",
    parent_id: "572895",
    name: "Ptilodactyla",
    rank: "genus"
  },
  {
    id: "371108",
    parent_id: "326777",
    name: "Tiphioidea",
    rank: "superfamily"
  },
  {
    id: "132105",
    parent_id: "371108",
    name: "Tiphiidae",
    rank: "family"
  },
  {
    id: "415201",
    parent_id: "132105",
    name: "Tiphiinae",
    rank: "subfamily"
  },
  {
    id: "82167",
    parent_id: "47496",
    name: "Ptinidae",
    rank: "family"
  },
  {
    id: "373416",
    parent_id: "82167",
    name: "Dorcatominae",
    rank: "subfamily"
  },
  {
    id: "1189159",
    parent_id: "373416",
    name: "Calymmaderini",
    rank: "tribe"
  },
  {
    id: "344338749",
    parent_id: "1189159",
    name: "Calymmaderus",
    rank: "genus"
  },
  {
    id: "344405927",
    parent_id: "1341086",
    name: "Campomanesia lineatifolia",
    rank: "species"
  },
    {
        "id": "345005971",
        "parent_id": "1228736",
        "name": "Manduca rustica",
        "rank": "species"
    },
  {
    id: "23049723",
    parent_id: "82101",
    name: "Flammeus walkeri",
    rank: "species"
  },
  {
    id: "38506967",
    parent_id: "339439",
    name: "Coeleburia",
    rank: "genus"
  },
  {
    id: "39458570",
    parent_id: "339439",
    name: "Coeleburia",
    rank: "genus"
  },
  {
    id: "37459722",
    parent_id: "339439",
    name: "Coeleburia",
    rank: "genus"
  },
  {
    id: "37145976",
    parent_id: "339439",
    name: "Coeleburia cacapyra",
    rank: "species"
  },
    {
        "id": "345023052",
        "parent_id": "119124",
        "name": "Spodoptera",
        "rank": "genus"
    },
    {
        "id": "345206936",
        "parent_id": "1409582",
        "name": "Leptostales",
        "rank": "genus"
    },
    {
        "id": "345336273",
        "parent_id": "119124",
        "name": "Spodoptera",
        "rank": "genus"
    },
  {
    id: "924653",
    parent_id: "55849",
    name: "Allioideae",
    rank: "subfamily"
  },
  {
    id: "924696",
    parent_id: "924653",
    name: "Allieae",
    rank: "tribe"
  },
  {
    id: "345389031",
    parent_id: "924696",
    name: "Allium",
    rank: "genus"
  },
  {
    id: "345682672",
    parent_id: "927173",
    name: "Gloxinia",
    rank: "genus"
  },
    {
        "id": "345793116",
        "parent_id": "1658175",
        "name": "Boana boans",
        "rank": "species"
    },
  {
    id: "773635",
    parent_id: "49506",
    name: "Podophthalminae",
    rank: "subfamily"
  },
  {
    id: "325788684",
    parent_id: "773635",
    name: "Euphylax",
    rank: "genus"
  },
  {
    id: "542123",
    parent_id: "738357",
    name: "Aeridinae",
    rank: "subtribe"
  },
  {
    id: "345682484",
    parent_id: "542123",
    name: "Phalaenopsis",
    rank: "genus"
  },
    {
        "id": "347442440",
        "parent_id": "1617972",
        "name": "Zammara olivacea",
        "rank": "species"
    },
  {
    id: "56430761",
    parent_id: "122007",
    name: "Argyrogramma verruca",
    rank: "species"
  },
    {
        "id": "346500246",
        "parent_id": "116698",
        "name": "Eudocima procus",
        "rank": "species"
    },
    {
        "id": "346501994",
        "parent_id": "522809",
        "name": "Calephelis iris",
        "rank": "species"
    },
  {
    id: "48742",
    parent_id: "47222",
    name: "Sphecidae",
    rank: "family"
  },
  {
    id: "556007",
    parent_id: "51932",
    name: "Ucidinae",
    rank: "subfamily"
  },
  {
    id: "346948100",
    parent_id: "556007",
    name: "Ucides occidentalis",
    rank: "species"
  },
  {
    id: "347009104",
    parent_id: "556007",
    name: "Ucides occidentalis",
    rank: "species"
  },
  {
    id: "518499",
    parent_id: "49024",
    name: "Darninae",
    rank: "subfamily"
  },
  {
    id: "604936",
    parent_id: "518499",
    name: "Hyphinoini",
    rank: "tribe"
  },
  {
    id: "346949045",
    parent_id: "604936",
    name: "Hyphinoe inermis",
    rank: "species"
  },
  {
    id: "56195",
    parent_id: "56194",
    name: "Aphrophoridae",
    rank: "family"
  },
  {
    id: "787243",
    parent_id: "56195",
    name: "Aphrophorinae",
    rank: "subfamily"
  },
  {
    id: "787320",
    parent_id: "787243",
    name: "Microsarganini",
    rank: "tribe"
  },
  {
    id: "346949272",
    parent_id: "787320",
    name: "Microsargane",
    rank: "genus"
  },
  {
    id: "272109048",
    parent_id: "82101",
    name: "Moeschlerius obscurus",
    rank: "species"
  },
  {
    id: "64690",
    parent_id: "961001",
    name: "Tectariaceae",
    rank: "family"
  },
  {
    id: "347065134",
    parent_id: "64690",
    name: "Tectaria",
    rank: "genus"
  },
  {
    id: "347080563",
    parent_id: "785848",
    name: "Lemeltonia narthecioides",
    rank: "species"
  },
  {
    id: "473370",
    parent_id: "458039",
    name: "Anacampsini",
    rank: "tribe"
  },
  {
    id: "347082169",
    parent_id: "473370",
    name: "Anacampsis",
    rank: "genus"
  },
  {
    id: "347431693",
    parent_id: "124062",
    name: "Physocleora",
    rank: "genus"
  },
  {
    id: "347435521",
    parent_id: "972773",
    name: "Grona",
    rank: "genus"
  },
  {
    id: "347436488",
    parent_id: "517616",
    name: "Greenidea",
    rank: "genus"
  },
  {
    id: "507510",
    parent_id: "50623",
    name: "Rutoideae",
    rank: "subfamily"
  },
  {
    id: "347509305",
    parent_id: "507510",
    name: "Ruta graveolens",
    rank: "species"
  },
  {
    id: "69751",
    parent_id: "69750",
    name: "Eurytomidae",
    rank: "family"
  },
  {
    id: "836522",
    parent_id: "69751",
    name: "Eurytominae",
    rank: "subfamily"
  },
    {
        "id": "346948192",
        "parent_id": "563781",
        "name": "Macrodontia mathani",
        rank: "species"
    },
  {
    id: "924655",
    parent_id: "55849",
    name: "Agapanthoideae",
    rank: "subfamily"
  },
  {
    id: "347539751",
    parent_id: "924655",
    name: "Agapanthus",
    rank: "genus"
  },
  {
    id: "415697539",
    parent_id: "924655",
    name: "Agapanthus",
    rank: "genus"
  },
  {
    id: "200971",
    parent_id: "7251",
    name: "Tityridae",
    rank: "family"
  },
  {
    id: "348627469",
    parent_id: "200971",
    name: "Tityra semifasciata",
    rank: "species"
  },
    {
        "id": "348641724",
        "parent_id": "1244731",
        "name": "Euphorbia hirta",
        "rank": "species"
    },
  {
    id: "348870656",
    parent_id: "123030",
    name: "Trotorhombia metachromata",
    rank: "species"
  },
  {
    id: "60539",
    parent_id: "48202",
    name: "Geotrupidae",
    rank: "family"
  },
  {
    id: "468019",
    parent_id: "60539",
    name: "Bolboceratinae",
    rank: "subfamily"
  },
  {
    id: "338524",
    parent_id: "468019",
    name: "Athyreini",
    rank: "tribe"
  },
  {
    id: "348871818",
    parent_id: "338524",
    name: "Neoathyreus lyriferus",
    rank: "species"
  },
  {
    id: "349418112",
    parent_id: "520305",
    name: "Matisia cordata",
    rank: "species"
  },
    {
        "id": "349418820",
        "parent_id": "746815",
        "name": "Bauhinia monandra",
        rank: "species"
    },
  {
    id: "349440867",
    parent_id: "475374",
    name: "Dirphia",
    rank: "genus"
  },
  {
    id: "349447774",
    parent_id: "523101",
    name: "Hyperphrona",
    rank: "genus"
  },
  {
    id: "460156",
    parent_id: "122538",
    name: "Chiloini",
    rank: "tribe"
  },
  {
    id: "349666627",
    parent_id: "460156",
    name: "Diatraea saccharalis",
    rank: "species"
  },
  {
    id: "134161",
    parent_id: "134159",
    name: "Biblidini",
    rank: "tribe"
  },
  {
    id: "349856377",
    parent_id: "134161",
    name: "Mestra hersilia",
    rank: "species"
  },
  {
    id: "373855",
    parent_id: "373766",
    name: "Cryptobiina",
    rank: "subtribe"
  },
  {
    id: "38760620",
    parent_id: "373855",
    name: "Homaeotarsus",
    rank: "genus"
  },
  {
    id: "1067776",
    parent_id: "152943",
    name: "Megascolecida",
    rank: "suborder"
  },
  {
    id: "85887",
    parent_id: "1067776",
    name: "Megascolecidae",
    rank: "family"
  },
  {
    id: "71255",
    parent_id: "59394",
    name: "Solecurtidae",
    rank: "family"
  },
  {
    id: "336883055",
    parent_id: "71255",
    name: "Tagelus affinis",
    rank: "species"
  },
    {
        "id": "336882251",
        "parent_id": "59395",
        "name": "Donax dentifer",
        "rank": "species"
    },
  {
    id: "481443",
    parent_id: "85525",
    name: "Tonnoidea",
    rank: "superfamily"
  },
  {
    id: "50658",
    parent_id: "481443",
    name: "Bursidae",
    rank: "family"
  },
  {
    id: "336883763",
    parent_id: "81643",
    name: "Calyptraea mamillaris",
    rank: "species"
  },
 {
    id: "499859",
    parent_id: "48289",
    name: "Buccinoidea",
    rank: "superfamily"
  },
  {
    id: "50764",
    parent_id: "499859",
    name: "Nassariidae",
    rank: "family"
  },
  {
    id: "1067132",
    parent_id: "50764",
    name: "Photinae",
    rank: "subfamily"
  },
  {
    id: "337142481",
    parent_id: "1067132",
    name: "Northia northiae",
    rank: "species"
  },
  {
    id: "466564",
    parent_id: "125819",
    name: "Ateuchini",
    rank: "tribe"
  },
  {
    id: "56247753",
    parent_id: "466564",
    name: "Canthidium",
    rank: "genus"
  },
  {
    id: "16727806",
    parent_id: "122486",
    name: "Syntrita",
    rank: "genus"
  },
  {
    id: "349856863",
    parent_id: "781370",
    name: "Subulina octona",
    rank: "species"
  },
  {
    id: "373906",
    parent_id: "359910",
    name: "Staphylinina",
    rank: "subtribe"
  },
  {
    id: "349858632",
    parent_id: "373906",
    name: "Leistotrophus versicolor",
    rank: "species"
  },
  {
    id: "57515832",
    parent_id: "746996",
    name: "Browneopsis disepala",
    rank: "species"
  },
    {
        "id": "269385921",
        "parent_id": "121991",
        "name": "Toxomerus pulchellus",
        "rank": "species"
    },
  {
    id: "517603",
    parent_id: "373639",
    name: "Rhopalosiphina",
    rank: "subtribe"
  },
  {
    id: "350403123",
    parent_id: "517603",
    name: "Rhopalosiphum maidis",
    rank: "species"
  },
  {
    id: "37470549",
    parent_id: "892486",
    name: "Sathria internitalis",
    rank: "species"
  },
  {
    id: "35053034",
    parent_id: "928023",
    name: "Rhectosemia",
    rank: "genus"
  },
  {
    id: "315225599",
    parent_id: "859993",
    name: "Amphilophium",
    rank: "genus"
  },
  {
    id: "48222",
    parent_id: "0",
    name: "Chromista",
    rank: "kingdom"
  },
  {
    id: "52595",
    parent_id: "48222",
    name: "Oomycota",
    rank: "phylum"
  },
  {
    id: "1273102",
    parent_id: "52595",
    name: "Peronosporomycetes",
    rank: "class"
  },
  {
    id: "52597",
    parent_id: "1273102",
    name: "Peronosporales",
    rank: "order"
  },
  {
    id: "52598",
    parent_id: "52597",
    name: "Peronosporaceae",
    rank: "family"
  },
  {
    id: "388672765",
    parent_id: "52598",
    name: "Phytophthora",
    rank: "genus"
  },
  {
    id: "85543",
    parent_id: "372724",
    name: "Spirostreptida",
    rank: "order"
  },
  {
    id: "872460",
    parent_id: "119527",
    name: "Lacosominae",
    rank: "subfamily"
  },
  {
    id: "872464",
    parent_id: "872460",
    name: "Lacosomini",
    rank: "tribe"
  },
  {
    id: "408184821",
    parent_id: "872464",
    name: "Citralla rumina",
    rank: "species"
  },
  {
    id: "1317180",
    parent_id: "47927",
    name: "Aeshnoidea",
    rank: "superfamily"
  },
  {
    id: "51469",
    parent_id: "1317180",
    name: "Aeshnidae",
    rank: "family"
  },
  {
    id: "404084430",
    parent_id: "51469",
    name: "Triacanthagyna septima",
    rank: "species"
  },
  {
    id: "25139332",
    parent_id: "82101",
    name: "Aderithales atrigutta",
    rank: "species"
  },
  {
    id: "280317303",
    parent_id: "82101",
    name: "Hermierius",
    rank: "genus"
  },
  {
    id: "1563906",
    parent_id: "85552",
    name: "Anguimorpha",
    rank: "infraorder"
  },
  {
    id: "538158",
    parent_id: "1563906",
    name: "Diploglossidae",
    rank: "family"
  },
  {
    id: "398609801",
    parent_id: "538158",
    name: "Diploglossus monotropis",
    rank: "species"
  },
  {
    id: "278610270",
    parent_id: "1097117",
    name: "Vates",
    rank: "genus"
  },
    {
        "id": "27343222",
        "parent_id": "518515",
        "name": "Membracis dorsata",
        "rank": "species"
    },
  {
    id: "372765",
    parent_id: "1051155",
    name: "Palaeoheterodonta",
    rank: "subterclass"
  },
  {
    id: "775841",
    parent_id: "372765",
    name: "Unionida",
    rank: "order"
  },
    {
        "id": "56123070",
        "parent_id": "338847",
        "name": "Corrosia micacearia",
        "rank": "species"
    },
  {
    id: "286161787",
    parent_id: "82101",
    name: "Laguerreius pseudarchias",
    rank: "species"
  },
  {
    id: "404080081",
    parent_id: "836522",
    name: "Bephratelloides",
    rank: "genus"
  },
  {
    id: "26561770",
    parent_id: "82098",
    name: "Thyrgis",
    rank: "genus"
  },
    {
        "id": "38507510",
        "parent_id": "928021",
        "name": "Desmia angustalis",
        "rank": "species"
    },
    {
        "id": "37142231",
        "parent_id": "892485",
        "name": "Blepharomastix cirrosalis",
        "rank": "species"
    },
    {
        "id": "343711573",
        "parent_id": "18875",
        "name": "Pionus menstruus",
        "rank": "species"
    },
  {
    id: "378130378",
    parent_id: "604091",
    name: "Spathodea campanulata",
    rank: "species"
  },
    {
        "id": "409101512",
        "parent_id": "122457",
        "name": "Hypena lividalis",
        "rank": "species"
    },
  {
    id: "49456",
    parent_id: "60922",
    name: "Coccidae",
    rank: "family"
  },
  {
    id: "1376421",
    parent_id: "49456",
    name: "Ceroplastinae",
    rank: "subfamily"
  },
  {
    id: "404082360",
    parent_id: "1376421",
    name: "Ceroplastes",
    rank: "genus"
  },
  {
    id: "622775",
    parent_id: "475433",
    name: "Borasseae",
    rank: "tribe"
  },
    {
        "id": "410892922",
        "parent_id": "1004912",
        "name": "Argiope submaronica",
        "rank": "species"
    },
  {
    id: "47151",
    parent_id: "48151",
    name: "Scrophulariaceae",
    rank: "family"
  },
  {
    id: "941837",
    parent_id: "47151",
    name: "Limoselleae",
    rank: "tribe"
  },
  {
    id: "410892420",
    parent_id: "941837",
    name: "Chaenostoma",
    rank: "genus"
  },
  {
    id: "997741",
    parent_id: "85543",
    name: "Spirostreptidea",
    rank: "suborder"
  },
  {
    id: "997782",
    parent_id: "997741",
    name: "Spirostreptoidea",
    rank: "superfamily"
  },
  {
    id: "86076",
    parent_id: "997782",
    name: "Spirostreptidae",
    rank: "family"
  },
  {
    id: "997901",
    parent_id: "86076",
    name: "Spirostreptinae",
    rank: "subfamily"
  },
  {
    id: "997913",
    parent_id: "997901",
    name: "Spirostreptini",
    rank: "tribe"
  },
  {
    id: "411421313",
    parent_id: "997913",
    name: "Nanostreptus geayi",
    rank: "species"
  },
    {
        "id": "57416550",
        "parent_id": "68038",
        "name": "Goeppertia pachystachya",
        "rank": "species"
    },
  {
    id: "293597942",
    parent_id: "124231",
    name: "Bactra",
    rank: "genus"
  },
  {
    id: "936162",
    parent_id: "49194",
    name: "Petreeae",
    rank: "tribe"
  },
  {
    id: "398073560",
    parent_id: "936162",
    name: "Petrea",
    rank: "genus"
  },
  {
    id: "397429078",
    parent_id: "6912",
    name: "Dendrocygna autumnalis",
    rank: "species"
  },
  {
    id: "49722",
    parent_id: "47119",
    name: "Amblypygi",
    rank: "order"
  },
  {
    id: "133708",
    parent_id: "49722",
    name: "Phrynoidea",
    rank: "superfamily"
  },
  {
    id: "133709",
    parent_id: "133708",
    name: "Phrynidae",
    rank: "family"
  },
  {
    id: "390130279",
    parent_id: "133709",
    name: "Heterophrynus",
    rank: "genus"
  },
    {
        "id": "413277788",
        "parent_id": "423895",
        "name": "Oncidium lineoligerum",
        "rank": "species"
    },
  {
    id: "523105",
    parent_id: "523085",
    name: "Teleutiini",
    rank: "tribe"
  },
    {
        "id": "341325508",
        "parent_id": "123085",
        "name": "Synchlora pulchrifimbria",
        "rank": "species"
    },
  {
    id: "414266734",
    parent_id: "58935",
    name: "Lagerstroemia",
    rank: "genus"
  },
  {
    id: "841008",
    parent_id: "50638",
    name: "Angelonieae",
    rank: "tribe"
  },
  {
    id: "414267825",
    parent_id: "841008",
    name: "Angelonia",
    rank: "genus"
  },
  {
    id: "414271123",
    parent_id: "1138117",
    name: "Cenchrus clandestinus",
    rank: "species"
  }, 
  {
    id: "437599",
    parent_id: "246139",
    name: "Cerithioidea",
    rank: "superfamily"
  },
  {
    id: "322126753",
    parent_id: "4262",
    name: "Nannopterum brasilianum",
    rank: "species"
  },
  {
    id: "632701",
    parent_id: "359450",
    name: "Crepidinae",
    rank: "subtribe"
  },
  {
    id: "414273565",
    parent_id: "632701",
    name: "Taraxacum officinale",
    rank: "species"
  },
    {
        "id": "414273939",
        "parent_id": "977736",
        "name": "Galinsoga parviflora",
        "rank": "species"
    },
    {
        "id": "414274493",
        "parent_id": "853019",
        "name": "Passiflora tarminiana",
        "rank": "species"
    },
  {
    id: "414276259",
    parent_id: "624231",
    name: "Lampranthus",
    rank: "genus"
  },
  {
    id: "415696101",
    parent_id: "624231",
    name: "Lampranthus",
    rank: "genus"
  },
  {
    id: "414277372",
    parent_id: "624231",
    name: "Lampranthus aureus",
    rank: "species"
  },
    {
        "id": "414278006",
        "parent_id": "194780",
        "name": "Agave attenuata",
        "rank": "species"
    },
    {
        "id": "414281654",
        "parent_id": "921781",
        "name": "Melaleuca viminalis",
        "rank": "species"
    },
  {
    id: "415471063",
    parent_id: "1456505",
    name: "Rekoa marius",
    rank: "species"
  },
  {
    id: "51878",
    parent_id: "47163",
    name: "Dioscoreales",
    rank: "order"
  },
  {
    id: "71501",
    parent_id: "51878",
    name: "Dioscoreaceae",
    rank: "family"
  },
  {
    id: "378127975",
    parent_id: "71501",
    name: "Dioscorea bulbifera",
    rank: "species"
  },
  {
    id: "374796779",
    parent_id: "423895",
    name: "Leochilus scriptus",
    rank: "species"
  },
    {
        "id": "377256433",
        "parent_id": "1529470",
        "name": "Ficus pumila",
        "rank": "species"
    },
  {
    id: "1136675",
    parent_id: "47434",
    name: "Pharoideae",
    rank: "subfamily"
  },
  {
    id: "1136676",
    parent_id: "1136675",
    name: "Phareae",
    rank: "tribe"
  },
  {
    id: "377254916",
    parent_id: "1136676",
    name: "Pharus latifolius",
    rank: "species"
  },
  {
    id: "374795953",
    parent_id: "6912",
    name: "Anser anser",
    rank: "species"
  },
{
    id: "804798",
    parent_id: "49358",
    name: "Nemoleontinae",
    rank: "subfamily"
  },
  {
    id: "805361",
    parent_id: "804798",
    name: "Glenurini",
    rank: "tribe"
  },
  {
    id: "362356145",
    parent_id: "805361",
    name: "Elachyleon punctipennis",
    rank: "species"
  },
    {
        "id": "20067284",
        "parent_id": "82113",
        "name": "Melese incertus",
        "rank": "species"
    },
    {
        "id": "38443684",
        "parent_id": "82113",
        "name": "Melese flavimaculata",
        "rank": "species"
    },
  {
    id: "338970476",
    parent_id: "194780",
    name: "Yucca gigantea",
    rank: "species"
  },
  {
    id: "361449392",
    parent_id: "892485",
    name: "Cryptobotys",
    rank: "genus"
  },
  {
    id: "357515359",
    parent_id: "124070",
    name: "Isognathus",
    rank: "genus"
  },
    {
        "id": "357479255",
        "parent_id": "1456508",
        "name": "Atlides rustan",
        "rank": "species"
    },
  {
    id: "1369780",
    parent_id: "1369779",
    name: "Acanthinae",
    rank: "subtribe"
  },
  {
    id: "354979292",
    parent_id: "1369780",
    name: "Crossandra",
    rank: "genus"
  },
    {
        "id": "337315652",
        "parent_id": "634950",
        "name": "Solanum hirtum",
        "rank": "species"
    },
  {
    id: "790397",
    parent_id: "738357",
    name: "Angraecinae",
    rank: "subtribe"
  },
  {
    id: "351129781",
    parent_id: "790397",
    name: "Campylocentrum",
    rank: "genus"
  },
  {
    id: "268836646",
    parent_id: "790397",
    name: "Campylocentrum",
    rank: "genus"
  },
  {
    id: "266541440",
    parent_id: "790397",
    name: "Campylocentrum",
    rank: "genus"
  },
  {
    id: "632791",
    parent_id: "632790",
    name: "Calenduleae",
    rank: "tribe"
  },
  {
    id: "415693879",
    parent_id: "632791",
    name: "Dimorphotheca",
    rank: "genus"
  },
  {
    id: "415699127",
    parent_id: "604091",
    name: "Delostoma",
    rank: "genus"
  },
  {
    id: "489559",
    parent_id: "201656",
    name: "Arundinarieae",
    rank: "tribe"
  },
  {
    id: "415768212",
    parent_id: "489559",
    name: "Phyllostachys",
    rank: "genus"
  },
    {
        "id": "308290374",
        "parent_id": "50279",
        "name": "Cissus erosa",
        "rank": "species"
    },
    {
        "id": "338848927",
        "parent_id": "47790",
        "name": "Fuchsia magellanica",
        "rank": "species"
    },
  {
    id: "402004445",
    parent_id: "871625",
    name: "Hatiora salicornoides",
    rank: "species"
  },
  {
    id: "286810817",
    parent_id: "51821",
    name: "Aleurites moluccanus",
    rank: "species"
  },
  {
    id: "791934",
    parent_id: "48064",
    name: "Primuloideae",
    rank: "subfamily"
  },
  {
    id: "791968",
    parent_id: "791934",
    name: "Primuleae",
    rank: "tribe"
  },
  {
    id: "337144260",
    parent_id: "791968",
    name: "Primula obconica",
    rank: "species"
  },
  {
    id: "338825551",
    parent_id: "474338",
    name: "Cryptanthus",
    rank: "genus"
  },
    {
        "id": "414280060",
        "parent_id": "47689",
        "name": "Pelargonium peltatum",
        "rank": "species"
    },
  {
    id: "339161651",
    parent_id: "901794",
    name: "Curio rowleyanus",
    rank: "species"
  },
  {
    id: "41249547",
    parent_id: "333770",
    name: "Struthanthus",
    rank: "genus"
  },
  {
    id: "1092925",
    parent_id: "889256",
    name: "Aeonieae",
    rank: "tribe"
  },
  {
    id: "317300904",
    parent_id: "1092925",
    name: "Aeonium",
    rank: "genus"
  },
  {
    id: "70279",
    parent_id: "47375",
    name: "Podocarpaceae",
    rank: "family"
  },
  {
    id: "339258255",
    parent_id: "70279",
    name: "Podocarpus",
    rank: "genus"
  },
  {
    id: "37372417",
    parent_id: "333770",
    name: "Passovia pyrifolia",
    rank: "species"
  },
  {
    id: "67561",
    parent_id: "3",
    name: "Charadriiformes",
    rank: "order"
  },
  {
    id: "3835",
    parent_id: "67561",
    name: "Scolopacidae",
    rank: "family"
  },
  {
    id: "417040839",
    parent_id: "3835",
    name: "Tringa",
    rank: "genus"
  },
  {
    id: "71464",
    parent_id: "51820",
    name: "Calophyllaceae",
    rank: "family"
  },
  {
    id: "417064548",
    parent_id: "71464",
    name: "Mammea americana",
    rank: "species"
  },
  {
    id: "53277",
    parent_id: "492000",
    name: "Dacrymycetes",
    rank: "class"
  },
  {
    id: "53278",
    parent_id: "53277",
    name: "Dacrymycetales",
    rank: "order"
  },
  {
    id: "53279",
    parent_id: "53278",
    name: "Dacrymycetaceae",
    rank: "family"
  },
  {
    id: "417164616",
    parent_id: "53279",
    name: "Dacrymyces",
    rank: "genus"
  },
    {
        "id": "267997110",
        "parent_id": "1244731",
        "name": "Euphorbia tithymaloides",
        "rank": "species"
    },
    {
        "id": "312568494",
        "parent_id": "1244731",
        "name": "Euphorbia hypericifolia",
        "rank": "species"
    },
];