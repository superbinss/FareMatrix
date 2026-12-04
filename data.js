/* Geographic point markers: representative city/municipal town centers, not surveyed street addresses.
   Source coordinates: https://en.wikipedia.org/wiki/Batangas#Administrative_divisions
   Name/count cross-check: https://psa.gov.ph/classification/psgc/citimuni/0401000000
   34 PSGC cities/municipalities in Batangas as of 2025/2026. */
window.FM_PLACES = [
  {name:'Agoncillo',lat:13.9348,lon:120.9285,type:'municipality'},
  {name:'Alitagtag',lat:13.8653,lon:121.0046,type:'municipality'},
  {name:'Balayan',lat:13.9503,lon:120.7334,type:'municipality'},
  {name:'Balete',lat:14.0168,lon:121.0998,type:'municipality'},
  {name:'Batangas City',lat:13.7561,lon:121.0577,type:'city'},
  {name:'Bauan',lat:13.7925,lon:121.0076,type:'municipality'},
  {name:'Calaca City',lat:13.9304,lon:120.8128,type:'city'},
  {name:'Calatagan',lat:13.8329,lon:120.6322,type:'municipality'},
  {name:'Cuenca',lat:13.9015,lon:121.0492,type:'municipality'},
  {name:'Ibaan',lat:13.8196,lon:121.1358,type:'municipality'},
  {name:'Laurel',lat:14.0504,lon:120.9332,type:'municipality'},
  {name:'Lemery',lat:13.8837,lon:120.9132,type:'municipality'},
  {name:'Lian',lat:14.0357,lon:120.6534,type:'municipality'},
  {name:'Lipa City',lat:13.9414,lon:121.1642,type:'city'},
  {name:'Lobo',lat:13.6473,lon:121.2100,type:'municipality'},
  {name:'Mabini',lat:13.7476,lon:120.9412,type:'municipality'},
  {name:'Malvar',lat:14.0542,lon:121.1548,type:'municipality'},
  {name:'Mataas na Kahoy',lat:13.9625,lon:121.1137,type:'municipality'},
  {name:'Nasugbu',lat:14.0734,lon:120.6322,type:'municipality'},
  {name:'Padre Garcia',lat:13.8777,lon:121.2116,type:'municipality'},
  {name:'Rosario',lat:13.8442,lon:121.2035,type:'municipality'},
  {name:'San Jose',lat:13.8802,lon:121.1019,type:'municipality'},
  {name:'San Juan',lat:13.8246,lon:121.3962,type:'municipality'},
  {name:'San Luis',lat:13.8585,lon:120.9163,type:'municipality'},
  {name:'San Nicolas',lat:13.9302,lon:120.9521,type:'municipality'},
  {name:'San Pascual',lat:13.7844,lon:121.0302,type:'municipality'},
  {name:'Santa Teresita',lat:13.8698,lon:120.9769,type:'municipality'},
  {name:'Santo Tomas City',lat:14.1068,lon:121.1616,type:'city'},
  {name:'Taal',lat:13.8803,lon:120.9238,type:'municipality'},
  {name:'Talisay',lat:14.0944,lon:121.0219,type:'municipality'},
  {name:'Tanauan City',lat:14.0853,lon:121.1528,type:'city'},
  {name:'Taysan',lat:13.7968,lon:121.1885,type:'municipality'},
  {name:'Tingloy',lat:13.6592,lon:120.8734,type:'municipality',island:true},
  {name:'Tuy',lat:14.0219,lon:120.7299,type:'municipality'},
  {name:'Levitown (Balete transfer)',lat:13.97053,lon:121.16571,type:'terminal'}
];


;

/* Selected town-level listings, not live timetables. Historic and community reports require local confirmation. */
window.FM_TRANSIT = [
  {
    "name": "Talisay–Tanauan jeepney",
    "mode": "jeepney",
    "stops": [
      "Talisay",
      "Tanauan City"
    ],
    "source": "https://sites.google.com/talisaybatangas.gov.ph/talisaybatangas/about-us/town-profile",
    "level": "Municipal profile",
    "note": "Talisay public market / Sampaloc terminals are listed. Confirm exact drop-off."
  },
  {
    "name": "Tanauan–Lipa jeepney",
    "mode": "jeepney",
    "stops": [
      "Tanauan City",
      "Lipa City"
    ],
    "source": "https://calabarzon.dole.gov.ph/default.php?resource=993959ddf8308b5a7b13f5d2b52f3755&retsamlakygee=2039",
    "level": "DOLE 2026 route report",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Lipa–Lemery jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Cuenca",
      "Alitagtag",
      "Taal",
      "Lemery"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/calamba-laguna/",
    "level": "Terminal directory / listed corridor",
    "note": "Intermediate stops listed; confirm boarding point and whether the service enters town proper."
  },
  {
    "name": "Batangas–Bauan jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "San Pascual",
      "Bauan"
    ],
    "source": "https://cualbondi.com/ph/r/w10755763/jeepney-bw-02-batangas-grand-terminal-bauan/",
    "level": "Mapped jeepney service",
    "note": "Check both directions and boarding location."
  },
  {
    "name": "Lipa–Batangas jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Batangas City"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/sm-lipa-grand-terminal/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Lipa–Batangas bus",
    "mode": "bus",
    "stops": [
      "Lipa City",
      "Batangas City"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/sm-lipa-grand-terminal/",
    "level": "Listed route",
    "note": "Bus listed; ordinary-bus estimate only, confirm bus class and boarding."
  },
  {
    "name": "BSC Batangas–Nasugbu bus",
    "mode": "bus",
    "stops": [
      "Batangas City",
      "Lemery",
      "Calaca City",
      "Balayan",
      "Tuy",
      "Lian",
      "Nasugbu"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/tuy/",
    "level": "Terminal directory",
    "note": "One bus ride along listed towns; actual pickup points and bus class must be confirmed."
  },
  {
    "name": "BSC Lemery–Lian bus",
    "mode": "bus",
    "stops": [
      "Lemery",
      "Lian"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/lemery-batangas/",
    "level": "Listed route",
    "note": "Listed intermediate journey; confirm pickup and drop-off."
  },
  {
    "name": "Lipa–Mataas na Kahoy jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Mataas na Kahoy"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/sm-lipa-grand-terminal/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Lipa–Rosario jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Rosario"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/sm-lipa-grand-terminal/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Lipa–San Jose jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "San Jose"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/sm-lipa-grand-terminal/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Lipa–San Juan jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Rosario",
      "San Juan"
    ],
    "source": "https://rosariobatangas.weebly.com/information.html",
    "level": "Local travel guide / SM Lipa listing",
    "note": "Passes Rosario; check current boarding and exact drop-off."
  },
  {
    "name": "Lipa–Malvar jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Malvar"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/lemery-batangas/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Batangas–Mabini jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "Mabini"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/batangas-city-grand-terminal/",
    "level": "Listed route",
    "note": "Confirm boarding point and current service."
  },
  {
    "name": "Batangas–Bauan modern jeepney",
    "mode": "modern",
    "stops": [
      "Batangas City",
      "Bauan"
    ],
    "source": "https://www.batangascity.gov.ph/web/current-news/8497-sangguniang-panlungsod-inaprubahan-sa-ikalawang-pagbasa-ang-panukalang-ruta-ng-modernized-jeepneys-sa-poblacion",
    "level": "LGU route report",
    "note": "City reported proposed street-routing amendment; confirm operating unit and vehicle type.",
    "auto": false
  },
  {
    "name": "Tanauan City–Laurel modern PUV",
    "mode": "modern",
    "stops": [
      "Tanauan City",
      "Laurel"
    ],
    "source": "https://beep.com.ph/beep-continued-expansion-in-south-luzon/",
    "level": "2023 transport partner announcement",
    "note": "Modernized PUV route reported in 2023; confirm current service, vehicle class, and fare. Modern-jeepney formula is a provisional estimate."
  },
  {
    "name": "Talisay–Laurel modern PUV",
    "mode": "modern",
    "stops": [
      "Talisay",
      "Laurel"
    ],
    "source": "https://beep.com.ph/beep-continued-expansion-in-south-luzon/",
    "level": "2023 transport partner announcement",
    "note": "Modernized PUV route reported in 2023; confirm current service, vehicle class, and fare. Modern-jeepney formula is a provisional estimate."
  },
  {
    "name": "Laurel–Lemery modern PUV",
    "mode": "modern",
    "stops": [
      "Laurel",
      "Lemery"
    ],
    "source": "https://beep.com.ph/beep-continued-expansion-in-south-luzon/",
    "level": "2023 transport partner announcement",
    "note": "Modernized PUV route reported in 2023; confirm current service, vehicle class, and fare. Modern-jeepney formula is a provisional estimate."
  },
  {
    "name": "Lemery–Agoncillo modern PUV",
    "mode": "modern",
    "stops": [
      "Lemery",
      "Agoncillo"
    ],
    "source": "https://beep.com.ph/beep-continued-expansion-in-south-luzon/",
    "level": "2023 transport partner announcement",
    "note": "Modernized PUV route reported in 2023; confirm current service, vehicle class, and fare. Modern-jeepney formula is a provisional estimate."
  },
  {
    "name": "San Luis–Lemery modern PUV",
    "mode": "modern",
    "stops": [
      "San Luis",
      "Lemery"
    ],
    "source": "https://beep.com.ph/beep-continued-expansion-in-south-luzon/",
    "level": "2023 transport partner announcement",
    "note": "Modernized PUV route reported in 2023; confirm current service, vehicle class, and fare. Modern-jeepney formula is a provisional estimate."
  },
  {
    "name": "Batangas–Lobo jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "Lobo"
    ],
    "source": "https://www.batangascity.gov.ph/web/images/Ordinances2019/ORDINANCENO.23S.2019.pdf",
    "level": "2019 city ordinance route listing",
    "note": "Historical route allocation; confirm present operation, exact terminal and fare."
  },
  {
    "name": "Batangas–Taysan jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "Taysan"
    ],
    "source": "https://www.batangascity.gov.ph/web/images/Ordinances2019/ORDINANCENO.23S.2019.pdf",
    "level": "2019 city ordinance route listing",
    "note": "Taysan/Dagatan route listed; verify town-center drop-off and any local connection."
  },
  {
    "name": "Batangas–Rosario jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "Rosario"
    ],
    "source": "https://www.batangascity.gov.ph/web/images/Ordinances2019/ORDINANCENO.23S.2019.pdf",
    "level": "2019 city ordinance route listing",
    "note": "Historical route allocation; confirm present operation, exact terminal and fare."
  },
  {
    "name": "Batangas–Lemery jeepney",
    "mode": "jeepney",
    "stops": [
      "Batangas City",
      "Lemery"
    ],
    "source": "https://www.batangascity.gov.ph/web/images/Ordinances2019/ORDINANCENO.23S.2019.pdf",
    "level": "2019 city ordinance route listing",
    "note": "Historical route allocation; confirm present operation, exact terminal and fare."
  },
  {
    "name": "Supreme bus eastern corridor",
    "mode": "bus",
    "stops": [
      "Batangas City",
      "Ibaan",
      "Rosario",
      "San Juan"
    ],
    "source": "https://ph.commutetour.com/ph/terminal/batangas-city-grand-terminal/",
    "level": "Terminal directory",
    "note": "Through bus toward Lucena; confirm local boarding/drop-off, bus class and fare."
  },
  {
    "name": "Tanauan–Santo Tomas jeepney",
    "mode": "jeepney",
    "stops": [
      "Tanauan City",
      "Santo Tomas City"
    ],
    "source": "https://en.wikivoyage.org/wiki/Santo_Tomas_%28Batangas%29",
    "level": "Travel guide",
    "note": "Town-level connection; confirm present service and terminal."
  },
  {
    "name": "Nasugbu–Calatagan jeepney",
    "mode": "jeepney",
    "stops": [
      "Nasugbu",
      "Calatagan"
    ],
    "source": "https://www.thepoortraveler.net/cocoons-casobe-calatagan",
    "level": "Travel guide",
    "note": "Reported town-proper jeepney; check terminal and actual fare."
  },
  {
    "name": "Lipa–Padre Garcia jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Padre Garcia"
    ],
    "source": "https://www.reddit.com/r/HowToGetTherePH/comments/12tw84k",
    "level": "Community-reported route",
    "note": "Lipa–Tiaong jeepney reported to pass Padre Garcia. Community report only; verify before travel."
  },
  {
    "name": "Lemery–San Nicolas jeepney",
    "mode": "jeepney",
    "stops": [
      "Lemery",
      "San Nicolas"
    ],
    "source": "https://batangasphilippines.org/batangas-church-san-nicolas-de-tolentino-parish-church-mass-schedule-how-to-get-there/",
    "level": "Older local travel guide",
    "note": "Historic jeepney listing; present operation and terminal require confirmation."
  },
  {
    "name": "Lemery–Santa Teresita bus corridor",
    "mode": "bus",
    "stops": [
      "Lemery",
      "Santa Teresita"
    ],
    "source": "https://busmaps.com/fil/philippines/public_transit-stop-Santa-Teresita-11132911120187506077",
    "level": "Mapped GTFS stop",
    "note": "Listed bus corridor; confirm short-distance boarding permission, direction, and bus class."
  },
  {
    "name": "Lipa–Levitown jeepney",
    "mode": "jeepney",
    "stops": [
      "Lipa City",
      "Levitown (Balete transfer)"
    ],
    "source": "https://www.baletebatangas.gov.ph/about/frequently-asked-questions",
    "level": "Municipal travel guide",
    "note": "Tanauan/LIMA-bound jeepney; alight at Levitown and cross to the Balete-bound terminal."
  },
  {
    "name": "Levitown–Balete jeepney",
    "mode": "jeepney",
    "stops": [
      "Levitown (Balete transfer)",
      "Balete"
    ],
    "source": "https://www.baletebatangas.gov.ph/about/frequently-asked-questions",
    "level": "Municipal travel guide",
    "note": "Balete-bound jeepney near Levitown; verify exact terminal and current service."
  }
];


;

// Demonstration-only connectors; NOT surveyed roads or official routing.
window.FM_DEMO_ROADS = {"source":"demo","ways":[{"name":"Nasugbu–Lian corridor sketch","kind":"regional_connector","nodes":[[120.6322,14.0734],[120.6534,14.0357]]},{"name":"Lian–Tuy corridor sketch","kind":"regional_connector","nodes":[[120.6534,14.0357],[120.7299,14.0219]]},{"name":"Tuy–Balayan corridor sketch","kind":"regional_connector","nodes":[[120.7299,14.0219],[120.7334,13.9503]]},{"name":"Balayan–Calaca City corridor sketch","kind":"regional_connector","nodes":[[120.7334,13.9503],[120.8128,13.9304]]},{"name":"Calaca City–Lemery corridor sketch","kind":"regional_connector","nodes":[[120.8128,13.9304],[120.9132,13.8837]]},{"name":"Lemery–Taal corridor sketch","kind":"regional_connector","nodes":[[120.9132,13.8837],[120.9238,13.8803]]},{"name":"Taal–San Luis corridor sketch","kind":"regional_connector","nodes":[[120.9238,13.8803],[120.9163,13.8585]]},{"name":"San Luis–Bauan corridor sketch","kind":"regional_connector","nodes":[[120.9163,13.8585],[121.0076,13.7925]]},{"name":"Bauan–Batangas City corridor sketch","kind":"regional_connector","nodes":[[121.0076,13.7925],[121.0577,13.7561]]},{"name":"Batangas City–Ibaan corridor sketch","kind":"regional_connector","nodes":[[121.0577,13.7561],[121.1358,13.8196]]},{"name":"Ibaan–Rosario corridor sketch","kind":"regional_connector","nodes":[[121.1358,13.8196],[121.2035,13.8442]]},{"name":"Rosario–San Juan corridor sketch","kind":"regional_connector","nodes":[[121.2035,13.8442],[121.3962,13.8246]]},{"name":"Tuy–Calaca City corridor sketch","kind":"regional_connector","nodes":[[120.7299,14.0219],[120.8128,13.9304]]},{"name":"Balayan–Calatagan corridor sketch","kind":"regional_connector","nodes":[[120.7334,13.9503],[120.6322,13.8329]]},{"name":"Calatagan–Lian corridor sketch","kind":"regional_connector","nodes":[[120.6322,13.8329],[120.6534,14.0357]]},{"name":"Calaca City–Agoncillo corridor sketch","kind":"regional_connector","nodes":[[120.8128,13.9304],[120.9285,13.9348]]},{"name":"Agoncillo–San Nicolas corridor sketch","kind":"regional_connector","nodes":[[120.9285,13.9348],[120.9521,13.9302]]},{"name":"San Nicolas–Taal corridor sketch","kind":"regional_connector","nodes":[[120.9521,13.9302],[120.9238,13.8803]]},{"name":"Agoncillo–Laurel corridor sketch","kind":"regional_connector","nodes":[[120.9285,13.9348],[120.9332,14.0504]]},{"name":"Laurel–Talisay corridor sketch","kind":"regional_connector","nodes":[[120.9332,14.0504],[121.0219,14.0944]]},{"name":"Talisay–Tanauan City corridor sketch","kind":"regional_connector","nodes":[[121.0219,14.0944],[121.1528,14.0853]]},{"name":"Tanauan City–Santo Tomas City corridor sketch","kind":"regional_connector","nodes":[[121.1528,14.0853],[121.1616,14.1068]]},{"name":"Talisay–Tanauan City corridor sketch","kind":"regional_connector","nodes":[[121.0219,14.0944],[121.1528,14.0853]]},{"name":"Talisay–Laurel corridor sketch","kind":"regional_connector","nodes":[[121.0219,14.0944],[120.9332,14.0504]]},{"name":"Laurel–Talisay corridor sketch","kind":"regional_connector","nodes":[[120.9332,14.0504],[121.0219,14.0944]]},{"name":"Laurel–Agoncillo corridor sketch","kind":"regional_connector","nodes":[[120.9332,14.0504],[120.9285,13.9348]]},{"name":"Laurel–Nasugbu corridor sketch","kind":"regional_connector","nodes":[[120.9332,14.0504],[120.6322,14.0734]]},{"name":"Laurel–Lian corridor sketch","kind":"regional_connector","nodes":[[120.9332,14.0504],[120.6534,14.0357]]},{"name":"Taal–San Nicolas corridor sketch","kind":"regional_connector","nodes":[[120.9238,13.8803],[120.9521,13.9302]]},{"name":"San Nicolas–Santa Teresita corridor sketch","kind":"regional_connector","nodes":[[120.9521,13.9302],[120.9769,13.8698]]},{"name":"Santa Teresita–Alitagtag corridor sketch","kind":"regional_connector","nodes":[[120.9769,13.8698],[121.0046,13.8653]]},{"name":"Alitagtag–Cuenca corridor sketch","kind":"regional_connector","nodes":[[121.0046,13.8653],[121.0492,13.9015]]},{"name":"Cuenca–Mataas na Kahoy corridor sketch","kind":"regional_connector","nodes":[[121.0492,13.9015],[121.1137,13.9625]]},{"name":"Mataas na Kahoy–Lipa City corridor sketch","kind":"regional_connector","nodes":[[121.1137,13.9625],[121.1642,13.9414]]},{"name":"Lipa City–Malvar corridor sketch","kind":"regional_connector","nodes":[[121.1642,13.9414],[121.1548,14.0542]]},{"name":"Malvar–Santo Tomas City corridor sketch","kind":"regional_connector","nodes":[[121.1548,14.0542],[121.1616,14.1068]]},{"name":"Lemery–Agoncillo corridor sketch","kind":"regional_connector","nodes":[[120.9132,13.8837],[120.9285,13.9348]]},{"name":"Lemery–San Luis corridor sketch","kind":"regional_connector","nodes":[[120.9132,13.8837],[120.9163,13.8585]]},{"name":"San Luis–Santa Teresita corridor sketch","kind":"regional_connector","nodes":[[120.9163,13.8585],[120.9769,13.8698]]},{"name":"Taal–Santa Teresita corridor sketch","kind":"regional_connector","nodes":[[120.9238,13.8803],[120.9769,13.8698]]},{"name":"San Nicolas–Santa Teresita corridor sketch","kind":"regional_connector","nodes":[[120.9521,13.9302],[120.9769,13.8698]]},{"name":"Taal–San Pascual corridor sketch","kind":"regional_connector","nodes":[[120.9238,13.8803],[121.0302,13.7844]]},{"name":"San Pascual–Batangas City corridor sketch","kind":"regional_connector","nodes":[[121.0302,13.7844],[121.0577,13.7561]]},{"name":"San Luis–San Pascual corridor sketch","kind":"regional_connector","nodes":[[120.9163,13.8585],[121.0302,13.7844]]},{"name":"Bauan–Mabini corridor sketch","kind":"regional_connector","nodes":[[121.0076,13.7925],[120.9412,13.7476]]},{"name":"Bauan–San Pascual corridor sketch","kind":"regional_connector","nodes":[[121.0076,13.7925],[121.0302,13.7844]]},{"name":"Alitagtag–Bauan corridor sketch","kind":"regional_connector","nodes":[[121.0046,13.8653],[121.0076,13.7925]]},{"name":"Cuenca–San Jose corridor sketch","kind":"regional_connector","nodes":[[121.0492,13.9015],[121.1019,13.8802]]},{"name":"San Jose–Lipa City corridor sketch","kind":"regional_connector","nodes":[[121.1019,13.8802],[121.1642,13.9414]]},{"name":"Lipa City–Balete corridor sketch","kind":"regional_connector","nodes":[[121.1642,13.9414],[121.0998,14.0168]]},{"name":"Balete–Tanauan City corridor sketch","kind":"regional_connector","nodes":[[121.0998,14.0168],[121.1528,14.0853]]},{"name":"Balete–Malvar corridor sketch","kind":"regional_connector","nodes":[[121.0998,14.0168],[121.1548,14.0542]]},{"name":"Malvar–Tanauan City corridor sketch","kind":"regional_connector","nodes":[[121.1548,14.0542],[121.1528,14.0853]]},{"name":"Lipa City–Rosario corridor sketch","kind":"regional_connector","nodes":[[121.1642,13.9414],[121.2035,13.8442]]},{"name":"Rosario–Padre Garcia corridor sketch","kind":"regional_connector","nodes":[[121.2035,13.8442],[121.2116,13.8777]]},{"name":"Padre Garcia–San Juan corridor sketch","kind":"regional_connector","nodes":[[121.2116,13.8777],[121.3962,13.8246]]},{"name":"Lipa City–San Jose corridor sketch","kind":"regional_connector","nodes":[[121.1642,13.9414],[121.1019,13.8802]]},{"name":"San Jose–Ibaan corridor sketch","kind":"regional_connector","nodes":[[121.1019,13.8802],[121.1358,13.8196]]},{"name":"Ibaan–Batangas City corridor sketch","kind":"regional_connector","nodes":[[121.1358,13.8196],[121.0577,13.7561]]},{"name":"Rosario–Taysan corridor sketch","kind":"regional_connector","nodes":[[121.2035,13.8442],[121.1885,13.7968]]},{"name":"Taysan–Lobo corridor sketch","kind":"regional_connector","nodes":[[121.1885,13.7968],[121.21,13.6473]]},{"name":"Batangas City–Taysan corridor sketch","kind":"regional_connector","nodes":[[121.0577,13.7561],[121.1885,13.7968]]},{"name":"Taysan–Rosario corridor sketch","kind":"regional_connector","nodes":[[121.1885,13.7968],[121.2035,13.8442]]},{"name":"Batangas City–Lobo corridor sketch","kind":"regional_connector","nodes":[[121.0577,13.7561],[121.21,13.6473]]},{"name":"San Jose–Alitagtag corridor sketch","kind":"regional_connector","nodes":[[121.1019,13.8802],[121.0046,13.8653]]},{"name":"San Juan–Lobo corridor sketch","kind":"regional_connector","nodes":[[121.3962,13.8246],[121.21,13.6473]]},{"name":"Rosario–Ibaan corridor sketch","kind":"regional_connector","nodes":[[121.2035,13.8442],[121.1358,13.8196]]},{"name":"Taysan–Ibaan corridor sketch","kind":"regional_connector","nodes":[[121.1885,13.7968],[121.1358,13.8196]]},{"name":"Mataas na Kahoy–Balete corridor sketch","kind":"regional_connector","nodes":[[121.1137,13.9625],[121.0998,14.0168]]},{"name":"Calaca City–Tuy corridor sketch","kind":"regional_connector","nodes":[[120.8128,13.9304],[120.7299,14.0219]]},{"name":"Lipa–Levitown illustrative connector","kind":"regional_connector","nodes":[[121.1642,13.9414],[121.16571,13.97053]]},{"name":"Levitown–Balete illustrative connector","kind":"regional_connector","nodes":[[121.16571,13.97053],[121.0998,14.0168]]}]};


;

/* Empty until an actual OSM export is converted with tools/build_osm_graph.py.
 * The starter automatically falls back to clearly labeled illustrative road corridors. */
window.FM_REAL_ROADS = null;
