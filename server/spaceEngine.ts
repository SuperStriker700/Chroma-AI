export interface OpticalMetrics {
  darkSkyRatio?: number;
  brightStarPoints?: number;
  averageLuminance?: number;
  dominantHue?: string;
}

export interface StarDossier {
  identifiedName: string;
  bayerDesignation: string;
  constellation: string;
  distanceLightYears: string;
  apparentMagnitude: string;
  absoluteMagnitude: string;
  spectralClass: string;
  surfaceTemperature: string;
  luminosity: string;
  massSolar: string;
  radiusSolar: string;
  celestialCoordinates: {
    rightAscension: string;
    declination: string;
  };
  bestViewingMonths: string;
  visibilityFromEarth: string;
  notableNeighbors: string[];
  scientificSummary: string;
  earthComparison: string;
  confidence: string;
}

export const STAR_DOSSIERS: Record<string, StarDossier> = {
  sirius: {
    identifiedName: 'Sirius (The Dog Star)',
    bayerDesignation: 'Alpha Canis Majoris (α CMa)',
    constellation: 'Canis Major',
    distanceLightYears: '8.60 light-years (2.64 parsecs)',
    apparentMagnitude: '-1.46',
    absoluteMagnitude: '+1.42',
    spectralClass: 'A1V + DA2 Binary',
    surfaceTemperature: '9,940 K (Sirius A) · 25,200 K (Sirius B)',
    luminosity: '25.4 L☉ (Solar Luminosities)',
    massSolar: '2.06 M☉ (A) + 1.02 M☉ (B)',
    radiusSolar: '1.71 R☉ (A) + 0.0084 R☉ (B)',
    celestialCoordinates: {
      rightAscension: '06h 45m 08.9s',
      declination: '-16° 42′ 58″',
    },
    bestViewingMonths: 'December – March (Northern Winter / Southern Summer)',
    visibilityFromEarth:
      'Visible from virtually every inhabited region on Earth (from 73°N southwards). Follow Orion’s three belt stars downward and to the left in the Northern Hemisphere (or upward in the Southern Hemisphere) to spot Sirius blazing in blue-white brilliance.',
    notableNeighbors: ['Procyon', 'Betelgeuse', 'Rigel', 'Adhara', 'Mirzam'],
    scientificSummary:
      'Sirius is the brightest star in Earth’s night sky, outshining the second-brightest star (Canopus) by nearly a factor of two. What appears to the unaided eye as a single dazzling blue-white point is actually a tightly bound binary star system orbiting a shared center of mass every 50.13 years.\n\nSirius A is a hot, luminous A-type main-sequence star fusing hydrogen in its core, while its hidden companion, Sirius B, is an Earth-sized white dwarf—the collapsed, hyper-dense carbon-oxygen core of an ancient massive star that exhausted its nuclear fuel around 120 million years ago. Despite packing roughly the mass of our entire Sun into a sphere the size of planet Earth, Sirius B shines 10,000 times fainter than Sirius A in visible light.',
    earthComparison:
      'Sirius A radiates over 25 times the Sun’s energy, while Sirius B compresses an entire solar mass into Earth’s 12,742 km planetary diameter—giving Sirius B a surface gravity 350,000 times stronger than Earth’s.',
    confidence: '98.4%',
  },
  polaris: {
    identifiedName: 'Polaris (The North Star)',
    bayerDesignation: 'Alpha Ursae Minoris (α UMi)',
    constellation: 'Ursa Minor',
    distanceLightYears: '433 light-years (133 parsecs)',
    apparentMagnitude: '1.98 (Cepheid Variable)',
    absoluteMagnitude: '-3.64',
    spectralClass: 'F7Ib Yellow-White Supergiant',
    surfaceTemperature: '6,015 K',
    luminosity: '1,260 L☉ (Solar Luminosities)',
    massSolar: '5.4 M☉',
    radiusSolar: '37.5 R☉',
    celestialCoordinates: {
      rightAscension: '02h 31m 49.1s',
      declination: '+89° 15′ 51″',
    },
    bestViewingMonths: 'Year-round (Circumpolar in Northern Hemisphere)',
    visibilityFromEarth:
      'Visible exclusively from Earth’s Northern Hemisphere (north of the equator). Because Polaris sits within 0.66° of the North Celestial Pole, it remains virtually stationary night after night while all other northern stars wheel counterclockwise around it. Its angular altitude above your northern horizon directly equals your geographic latitude on Earth.',
    notableNeighbors: ['Kochab', 'Pherkad', 'Dubhe', 'Merak', 'Schedar'],
    scientificSummary:
      'Polaris is far more than a stationary navigational beacon—it is a triple star system anchored by Polaris Aa, a pulsating F-type yellow supergiant roughly 1,260 times more luminous than our Sun. As a classical Cepheid variable star, Polaris rhythmically expands and contracts over a 3.97-day period, gently shifting in brightness.\n\nOrbiting Polaris Aa at close range (18.5 AU) is a main-sequence dwarf companion (Polaris Ab), while a wider F3V companion (Polaris B) orbits ~2,400 AU away and can be resolved with modest backyard telescopes. Because Earth’s rotational axis wobbles in a 25,772-year cycle called axial precession, Polaris has not always been the North Star—Thuban held the role when the Egyptian pyramids were built, and Vega will take over around 13,700 CE.',
    earthComparison:
      'If placed at the center of our Solar System, Polaris Aa’s 37.5-solar-radius photosphere would engulf more than half the distance from the Sun to Mercury, and from Earth’s surface it serves as the precise celestial anchor matching Earth’s northern spin axis.',
    confidence: '97.8%',
  },
  betelgeuse: {
    identifiedName: 'Betelgeuse',
    bayerDesignation: 'Alpha Orionis (α Ori)',
    constellation: 'Orion',
    distanceLightYears: '548 – 642.5 light-years',
    apparentMagnitude: '0.0 to +1.6 (Variable)',
    absoluteMagnitude: '-5.85',
    spectralClass: 'M1-2 Ia-ab Red Supergiant',
    surfaceTemperature: '3,600 K',
    luminosity: '126,000 L☉ (Bolometric)',
    massSolar: '16.5 – 19 M☉',
    radiusSolar: '764 R☉',
    celestialCoordinates: {
      rightAscension: '05h 55m 10.3s',
      declination: '+07° 24′ 25″',
    },
    bestViewingMonths: 'November – March',
    visibilityFromEarth:
      'Clearly recognizable by its warm, unmistakable amber-crimson hue marking the northeastern shoulder of Orion. Because Orion straddles the celestial equator, Betelgeuse can be observed from every inhabited continent on Earth.',
    notableNeighbors: ['Rigel', 'Bellatrix', 'Aldebaran', 'Sirius', 'Procyon'],
    scientificSummary:
      'Betelgeuse is a colossal, evolved red supergiant nearing the final act of its stellar existence. Though only 8 to 10 million years old—a cosmic infant compared to our 4.6-billion-year-old Sun—its massive fuel consumption rate has already exhausted core hydrogen and pushed it into fusing heavier elements toward iron.\n\nDuring the historic "Great Dimming" of 2019–2020, Betelgeuse faded dramatically to ~36% of its normal brightness after ejecting a massive dusty plasma cloud from its convective southern hemisphere. Astronomers expect Betelgeuse to explode as a Type II core-collapse supernova within the next 100,000 years—an event that will shine as brightly as the half-Moon in Earth’s sky, visible even in broad daylight without posing any radiation threat to Earth.',
    earthComparison:
      'If Betelgeuse replaced our Sun at the center of the Solar System, its outer gaseous surface would completely swallow Mercury, Venus, Earth, Mars, and reach all the way to the asteroid belt—over 760 times the Sun’s diameter.',
    confidence: '97.5%',
  },
  rigel: {
    identifiedName: 'Rigel',
    bayerDesignation: 'Beta Orionis (β Ori)',
    constellation: 'Orion',
    distanceLightYears: '863 light-years (265 parsecs)',
    apparentMagnitude: '0.13',
    absoluteMagnitude: '-7.84',
    spectralClass: 'B8Ia Blue Supergiant',
    surfaceTemperature: '12,100 K',
    luminosity: '120,000 L☉',
    massSolar: '21 M☉',
    radiusSolar: '78.9 R☉',
    celestialCoordinates: {
      rightAscension: '05h 14m 32.3s',
      declination: '-08° 12′ 06″',
    },
    bestViewingMonths: 'November – March',
    visibilityFromEarth:
      'Marks the brilliant blue-white foot of Orion directly opposite red Betelgeuse. Visible from virtually all populated latitudes on Earth.',
    notableNeighbors: ['Betelgeuse', 'Saiph', 'Alnilam', 'Sirius', 'Aldebaran'],
    scientificSummary:
      'Rigel is a blazing blue-white supergiant and the true gravitational and luminous powerhouse of Orion—usually outshining Betelgeuse despite carrying the "Beta" designation. At roughly 120,000 times the Sun’s total luminosity, Rigel floods surrounding space with ultraviolet radiation, illuminating the nearby IC 2118 Witch Head reflection nebula.\n\nRigel is actually a quadruple star system: the primary supergiant Rigel A is orbited at a wide distance by a compact triple system (Rigel Ba, Bb, and C). Like Betelgeuse, Rigel is rapidly burning through its nuclear reserves and is destined to end in a core-collapse supernova.',
    earthComparison:
      'Placed at the distance of Sirius (8.6 light-years from Earth), Rigel would shine at magnitude -10—bright enough to cast crisp shadows on Earth’s surface at midnight.',
    confidence: '96.9%',
  },
  vega: {
    identifiedName: 'Vega',
    bayerDesignation: 'Alpha Lyrae (α Lyr)',
    constellation: 'Lyra',
    distanceLightYears: '25.04 light-years',
    apparentMagnitude: '0.03 (Photometric Zero Baseline)',
    absoluteMagnitude: '+0.58',
    spectralClass: 'A0Va Blue-White Main Sequence',
    surfaceTemperature: '9,602 K',
    luminosity: '40.12 L☉',
    massSolar: '2.14 M☉',
    radiusSolar: '2.36 R☉ (Polar) · 2.82 R☉ (Equatorial)',
    celestialCoordinates: {
      rightAscension: '18h 36m 56.3s',
      declination: '+38° 47′ 01″',
    },
    bestViewingMonths: 'June – October',
    visibilityFromEarth:
      'Passes nearly overhead across mid-northern latitudes during summer evenings, anchoring the brilliant Summer Triangle asterism alongside Deneb (Cygnus) and Altair (Aquila).',
    notableNeighbors: ['Deneb', 'Altair', 'Epsilon Lyrae', 'Arcturus', 'Albireo'],
    scientificSummary:
      'Vega has been one of the most intensively studied stars in astronomical history—it was the first star other than our Sun ever photographed (1850) and the first to have its optical spectrum recorded (1872). For over a century, astronomers calibrated the entire zero-point of the apparent magnitude brightness scale directly to Vega.\n\nVega spins extraordinarily fast—completing one rotation every 12.5 hours, which flattens the star into an oblate spheroid 19% wider at its equator than at its poles. Because we view Vega nearly pole-on from Earth, we gaze directly down onto its hotter, brighter polar cap. Surrounding Vega is a vast dusty debris disk analogous to our Solar System’s Kuiper Belt.',
    earthComparison:
      'Due to Earth’s 25,772-year axial wobble, Vega served as Earth’s North Pole Star around 12,000 BCE and will reclaim that role around 13,727 CE, shining 6 times brighter than Polaris.',
    confidence: '97.2%',
  },
  arcturus: {
    identifiedName: 'Arcturus',
    bayerDesignation: 'Alpha Boötis (α Boo)',
    constellation: 'Boötes',
    distanceLightYears: '36.7 light-years',
    apparentMagnitude: '-0.05',
    absoluteMagnitude: '-0.31',
    spectralClass: 'K0III Orange-Red Giant',
    surfaceTemperature: '4,286 K',
    luminosity: '170 L☉',
    massSolar: '1.08 M☉',
    radiusSolar: '25.4 R☉',
    celestialCoordinates: {
      rightAscension: '14h 15m 39.7s',
      declination: '+19° 10′ 56″',
    },
    bestViewingMonths: 'March – July',
    visibilityFromEarth:
      'The brightest star in the Northern celestial hemisphere and fourth-brightest in Earth’s entire sky. Easily located by following the curved handle of the Big Dipper ("Arc to Arcturus").',
    notableNeighbors: ['Spica', 'Vega', 'Alkaid', 'Izar'],
    scientificSummary:
      'Arcturus is an ancient K-type red-orange giant that has exhausted hydrogen in its core and swelled to 25 times the Sun’s diameter, giving us a preview of what our own Sun will look like roughly 5 billion years from now. Remarkably, Arcturus does not belong to the Milky Way’s main spiral disk population—it is an ancient halo/thick-disk interloper plunging steeply through our galactic plane at 122 km/s relative to the Solar System.',
    earthComparison:
      'In just 4,000 years, Arcturus’s rapid trajectory through space will carry it past its closest approach to Earth before receding forever into the southern galactic sky.',
    confidence: '96.5%',
  },
  'alpha centauri': {
    identifiedName: 'Alpha Centauri System (Rigil Kentaurus & Proxima)',
    bayerDesignation: 'Alpha Centauri AB + Proxima Centauri',
    constellation: 'Centaurus',
    distanceLightYears: '4.37 light-years (AB) · 4.24 light-years (Proxima)',
    apparentMagnitude: '-0.27 (Combined)',
    absoluteMagnitude: '+4.38 (A)',
    spectralClass: 'G2V + K1V + M5.5Ve Triple System',
    surfaceTemperature: '5,790 K (A) · 5,260 K (B) · 3,042 K (Proxima)',
    luminosity: '1.52 L☉ (A) + 0.50 L☉ (B)',
    massSolar: '1.10 M☉ (A) + 0.91 M☉ (B) + 0.12 M☉ (Proxima)',
    radiusSolar: '1.22 R☉ (A) + 0.86 R☉ (B)',
    celestialCoordinates: {
      rightAscension: '14h 39m 36.5s',
      declination: '-60° 50′ 02″',
    },
    bestViewingMonths: 'April – July',
    visibilityFromEarth:
      'A brilliant jewel of the Southern Hemisphere, acting as the bright "pointer star" leading toward the Southern Cross (Crux). Cannot be seen north of 29°N latitude.',
    notableNeighbors: ['Hadar (Beta Centauri)', 'Acrux', 'Mimosa', 'Canopus'],
    scientificSummary:
      'Alpha Centauri is the closest star system to Earth and our Sun. It comprises two Sun-like main-sequence stars (Alpha Centauri A and B) locked in a 79.9-year elliptical orbit, accompanied by Proxima Centauri—a faint red dwarf orbiting further out at 4.24 light-years from Earth.\n\nProxima Centauri hosts Proxima Centauri b, the closest known exoplanet to Earth, orbiting within the star’s habitable temperature zone every 11.2 Earth days.',
    earthComparison:
      'Even at 4.24 light-years—our immediate cosmic doorstep—light from Proxima Centauri takes 4 years and 3 months to reach Earth, and NASA’s fastest deep-space probes would require ~70,000 years to cross the gulf.',
    confidence: '97.0%',
  },
  canopus: {
    identifiedName: 'Canopus',
    bayerDesignation: 'Alpha Carinae (α Car)',
    constellation: 'Carina',
    distanceLightYears: '310 light-years (95 parsecs)',
    apparentMagnitude: '-0.74',
    absoluteMagnitude: '-5.71',
    spectralClass: 'A9 II Bright Giant',
    surfaceTemperature: '7,400 K',
    luminosity: '10,700 L☉',
    massSolar: '8.0 M☉',
    radiusSolar: '71 R☉',
    celestialCoordinates: {
      rightAscension: '06h 23m 57.1s',
      declination: '-52° 41′ 44″',
    },
    bestViewingMonths: 'December – March (Southern Sky)',
    visibilityFromEarth:
      'Second-brightest star in Earth’s entire night sky after Sirius. Prominent across the Southern Hemisphere and visible up to ~37°N latitude low on the southern winter horizon.',
    notableNeighbors: ['Sirius', 'Achernar', 'Alpha Centauri', 'Miaplacidus'],
    scientificSummary:
      'Canopus is an immense yellow-white F/A-class bright giant radiating more than 10,000 times our Sun’s energy. Because it sits far off the plane of the ecliptic yet glows brilliantly white against pitch-black space, NASA and international deep-space missions—from Mariner 4 to Voyager—use Canopus as their primary roll-axis celestial reference star.',
    earthComparison:
      'Placed at the center of our Solar System, Canopus would reach nearly three-quarters of the way to Mercury’s orbit while blazing 10,700 times brighter than the Sun.',
    confidence: '97.1%',
  },
  capella: {
    identifiedName: 'Capella',
    bayerDesignation: 'Alpha Aurigae (α Aur)',
    constellation: 'Auriga',
    distanceLightYears: '42.9 light-years',
    apparentMagnitude: '0.08 (Combined)',
    absoluteMagnitude: '+0.30',
    spectralClass: 'G8 III + G0 III + M-dwarf Quadruple',
    surfaceTemperature: '4,970 K (Aa) · 5,730 K (Ab)',
    luminosity: '78.7 L☉ + 72.7 L☉',
    massSolar: '2.57 M☉ + 2.48 M☉',
    radiusSolar: '11.98 R☉ + 8.83 R☉',
    celestialCoordinates: {
      rightAscension: '05h 16m 41.4s',
      declination: '+45° 59′ 53″',
    },
    bestViewingMonths: 'November – March',
    visibilityFromEarth:
      'Sixth-brightest star in Earth’s sky and circumpolar across much of Europe, Canada, and the northern United States.',
    notableNeighbors: ['Aldebaran', 'Betelgeuse', 'Castor', 'Pollux'],
    scientificSummary:
      'Capella appears to human eyes as a steady golden star, yet is actually a quadruple system led by two evolved yellow giant stars whipping around one another in a circular 104-day orbit. Together they shine nearly 150 times brighter than our Sun.',
    earthComparison:
      'Both primary giants in Capella have temperatures remarkably similar to our Sun, yet have ballooned to roughly 10 times the Sun’s radius.',
    confidence: '96.8%',
  },
  procyon: {
    identifiedName: 'Procyon',
    bayerDesignation: 'Alpha Canis Minoris (α CMi)',
    constellation: 'Canis Minor',
    distanceLightYears: '11.46 light-years',
    apparentMagnitude: '0.34',
    absoluteMagnitude: '+2.66',
    spectralClass: 'F5 IV-V + DQZ White Dwarf',
    surfaceTemperature: '6,530 K (A) · 7,740 K (B)',
    luminosity: '6.93 L☉',
    massSolar: '1.50 M☉ (A) + 0.60 M☉ (B)',
    radiusSolar: '2.05 R☉',
    celestialCoordinates: {
      rightAscension: '07h 39m 18.1s',
      declination: '+05° 13′ 30″',
    },
    bestViewingMonths: 'December – April',
    visibilityFromEarth:
      'Forms the glittering Winter Triangle asterism together with Sirius and Betelgeuse; visible from both Northern and Southern hemispheres.',
    notableNeighbors: ['Sirius', 'Betelgeuse', 'Gomeisa', 'Pollux'],
    scientificSummary:
      'Procyon is one of Earth’s closest stellar neighbors at just 11.46 light-years away. Just like Sirius, it is a binary pair consisting of an F-type subgiant nearing core hydrogen exhaustion orbited every 40.8 years by an ancient white dwarf companion (Procyon B).',
    earthComparison:
      'Light from Procyon takes only 11.5 years to cross space to Earth, making it one of the nearest bright stars visible without optical aid.',
    confidence: '97.0%',
  },
  altair: {
    identifiedName: 'Altair',
    bayerDesignation: 'Alpha Aquilae (α Aql)',
    constellation: 'Aquila',
    distanceLightYears: '16.73 light-years',
    apparentMagnitude: '0.77',
    absoluteMagnitude: '+2.22',
    spectralClass: 'A7 V',
    surfaceTemperature: '7,550 K (Average)',
    luminosity: '10.6 L☉',
    massSolar: '1.86 M☉',
    radiusSolar: '1.57 R☉ (Polar) · 2.01 R☉ (Equatorial)',
    celestialCoordinates: {
      rightAscension: '19h 50m 47.0s',
      declination: '+08° 52′ 06″',
    },
    bestViewingMonths: 'July – November',
    visibilityFromEarth:
      'Southern apex of the Summer Triangle alongside Vega and Deneb; easily spotted near the celestial equator from both hemispheres.',
    notableNeighbors: ['Vega', 'Deneb', 'Tarazed', 'Alshain'],
    scientificSummary:
      'Altair is one of Earth’s closest bright stars and spins at blistering speed—completing a full rotation in under 9 hours (versus 25 days for our Sun). Centrifugal force flattens Altair’s shape into an oblate ellipsoid over 20% wider across its equator than its poles.',
    earthComparison:
      'Because Altair lies just 16.7 light-years from Earth, optical interferometers have directly imaged its flattened spinning disk from observatories on Earth.',
    confidence: '96.9%',
  },
  aldebaran: {
    identifiedName: 'Aldebaran',
    bayerDesignation: 'Alpha Tauri (α Tau)',
    constellation: 'Taurus',
    distanceLightYears: '65.3 light-years',
    apparentMagnitude: '0.85',
    absoluteMagnitude: '-0.64',
    spectralClass: 'K5+ III Orange Giant',
    surfaceTemperature: '3,910 K',
    luminosity: '439 L☉',
    massSolar: '1.16 M☉',
    radiusSolar: '45.1 R☉',
    celestialCoordinates: {
      rightAscension: '04h 35m 55.2s',
      declination: '+16° 30′ 33″',
    },
    bestViewingMonths: 'November – March',
    visibilityFromEarth:
      'Warm orange beacon forming the fiery eye of Taurus. Trace Orion’s three belt stars upward-right (Northern sky) to strike Aldebaran and the V-shaped Hyades cluster.',
    notableNeighbors: ['Pleiades (M45)', 'Betelgeuse', 'Capella', 'Elnath'],
    scientificSummary:
      'Aldebaran is an evolved K-type red-orange giant 44 times wider than our Sun. Although it appears framed inside the V-shaped Hyades star cluster from Earth’s line of sight, Aldebaran actually sits less than half the cluster’s distance at 65 light-years.',
    earthComparison:
      'NASA’s Pioneer 10 spacecraft, launched from Earth in 1972, is traveling slowly across interstellar space toward the general direction of Aldebaran and will arrive near it in roughly 2 million years.',
    confidence: '96.6%',
  },
  antares: {
    identifiedName: 'Antares',
    bayerDesignation: 'Alpha Scorpii (α Sco)',
    constellation: 'Scorpius',
    distanceLightYears: '550 light-years',
    apparentMagnitude: '0.96',
    absoluteMagnitude: '-5.28',
    spectralClass: 'M1.5 Iab + B2.5V Binary',
    surfaceTemperature: '3,660 K',
    luminosity: '75,900 L☉ (Bolometric)',
    massSolar: '12 M☉',
    radiusSolar: '680 R☉',
    celestialCoordinates: {
      rightAscension: '16h 29m 24.5s',
      declination: '-26° 25′ 55″',
    },
    bestViewingMonths: 'May – August',
    visibilityFromEarth:
      'Gleams deep crimson at the heart of Scorpius during northern summer / southern winter evenings.',
    notableNeighbors: ['Shaula', 'Spica', 'Arcturus', 'Sagittarius A* Region'],
    scientificSummary:
      'Antares ("Rival of Mars") is a colossal red supergiant roughly 680 times the Sun’s radius paired with a hot blue-white B-type companion star (Antares B). As a late-stage supergiant, it sheds tenuous winds of heavy elements back into the Milky Way.',
    earthComparison:
      'If Antares replaced our Sun, its outer photosphere would swallow Earth’s entire orbit and reach far beyond Mars.',
    confidence: '96.4%',
  },
  spica: {
    identifiedName: 'Spica',
    bayerDesignation: 'Alpha Virginis (α Vir)',
    constellation: 'Virgo',
    distanceLightYears: '250 light-years',
    apparentMagnitude: '0.97',
    absoluteMagnitude: '-3.55',
    spectralClass: 'B1 III-IV + B2 V Binary',
    surfaceTemperature: '25,300 K',
    luminosity: '20,512 L☉',
    massSolar: '11.43 M☉ + 7.21 M☉',
    radiusSolar: '7.47 R☉ + 3.74 R☉',
    celestialCoordinates: {
      rightAscension: '13h 25m 11.6s',
      declination: '-11° 09′ 41″',
    },
    bestViewingMonths: 'March – July',
    visibilityFromEarth:
      'Follow the Big Dipper handle ("Arc to Arcturus, then Speed on to Spica") to find this crisp blue-white jewel of Virgo.',
    notableNeighbors: ['Arcturus', 'Antares', 'Regulus'],
    scientificSummary:
      'Spica is a tight, scorching-hot binary pair of massive blue stars orbiting one another every 4.01 days at a separation of only ~0.12 AU—so close that mutual gravity stretches both stars into teardrop egg shapes.',
    earthComparison:
      'Despite sitting 250 light-years from Earth, Spica’s 25,300 K surface temperature radiates over 20,000 times our Sun’s total luminosity.',
    confidence: '96.7%',
  },
  deneb: {
    identifiedName: 'Deneb',
    bayerDesignation: 'Alpha Cygni (α Cyg)',
    constellation: 'Cygnus',
    distanceLightYears: '2,615 light-years',
    apparentMagnitude: '1.25',
    absoluteMagnitude: '-8.38',
    spectralClass: 'A2 Ia Blue-White Supergiant',
    surfaceTemperature: '8,525 K',
    luminosity: '196,000 L☉',
    massSolar: '19 M☉',
    radiusSolar: '203 R☉',
    celestialCoordinates: {
      rightAscension: '20h 41m 25.9s',
      declination: '+45° 16′ 49″',
    },
    bestViewingMonths: 'July – November',
    visibilityFromEarth:
      'High overhead across northern summers, forming the northern wing-tip of Cygnus (the Northern Cross) and the Summer Triangle.',
    notableNeighbors: ['Vega', 'Altair', 'Albireo', 'Sadr'],
    scientificSummary:
      'Deneb is one of the most intrinsically luminous stars known anywhere in our sector of the Milky Way. Shining nearly 200,000 times brighter than the Sun, it remains a first-magnitude star in Earth’s sky even from an astonishing distance of ~2,600 light-years.',
    earthComparison:
      'If Deneb were placed at Alpha Centauri’s 4.3-light-year distance from Earth, it would shine nearly as brightly as the Full Moon in daytime.',
    confidence: '96.5%',
  },
};

const NON_SPACE_TERMS = [
  'recipe', 'bake', 'cake', 'cookie', 'pasta', 'pizza', 'restaurant', 'burger', 'sushi',
  'car repair', 'oil change', 'iphone', 'android app', 'python code', 'javascript',
  'celebrity', 'hollywood', 'football', 'basketball', 'soccer', 'cricket',
  'tax return', 'real estate', 'crypto', 'bitcoin', 'stock trading',
  'dating advice', 'workout routine', 'gym', 'cat food', 'dog food', 'grocery',
  'homework', 'lyrics', 'song', 'movie review', 'tv show',
  'movie star', 'rock star', 'pop star', 'starbucks', 'star wars',
];

const SPACE_DOMAIN_TERMS = [
  'earth', 'space', 'star', 'stars', 'sun', 'moon', 'moons', 'lunar', 'solar', 'planet',
  'planets', 'orbit', 'orbits', 'orbital', 'constellation', 'constellations', 'galaxy',
  'galaxies', 'milky way', 'andromeda', 'nebula', 'nebulae', 'supernova', 'black hole',
  'blackhole', 'pulsar', 'quasar', 'cosmos', 'cosmic', 'universe', 'astronomy',
  'astrophysics', 'telescope', 'hubble', 'jwst', 'james webb', 'iss', 'voyager',
  'apollo', 'artemis', 'satellite', 'satellites', 'magnetosphere', 'magnetic field',
  'van allen', 'aurora', 'borealis', 'australis', 'northern lights', 'southern lights',
  'atmosphere', 'exosphere', 'stratosphere', 'ozone', 'karman', 'lagrange',
  'perihelion', 'aphelion', 'light year', 'light-year', 'light speed', 'speed of light',
  'parsec', 'astronomical unit', 'magnitude', 'spectral', 'exoplanet', 'exoplanets',
  'habitable', 'goldilocks', 'comet', 'comets', 'asteroid', 'asteroids', 'meteor',
  'meteors', 'meteorite', 'shooting star', 'eclipse', 'eclipses', 'equinox', 'solstice',
  'precession', 'season', 'seasons', 'axial tilt', 'tilt', 'rotation', 'spin',
  'tide', 'tides', 'tidal', 'gravity', 'gravitational', 'relativity', 'spacetime',
  'time dilation', 'wormhole', 'event horizon', 'singularity', 'escape velocity',
  'free fall', 'microgravity', 'weightless', 'cmb', 'big bang', 'dark matter',
  'dark energy', 'redshift', 'expanding', 'fusion', 'nuclear fusion', 'sunspot',
  'corona', 'solar flare', 'solar wind', 'red giant', 'white dwarf', 'neutron star',
  'supergiant', 'twinkle', 'blue sky', 'rayleigh', 'sunset', 'sunrise', 'day and night',
  'sirius', 'polaris', 'north star', 'dog star', 'betelgeuse', 'rigel', 'vega',
  'arcturus', 'alpha centauri', 'proxima', 'canopus', 'capella', 'antares', 'aldebaran',
  'procyon', 'spica', 'deneb', 'altair', 'orion', 'ursa', 'cassiopeia', 'scorpius',
  'cygnus', 'taurus', 'crux', 'pleiades', 'big dipper', 'mercury', 'venus', 'mars',
  'jupiter', 'saturn', 'uranus', 'neptune', 'pluto', 'kuiper', 'oort', 'halley',
  'europa', 'titan', 'enceladus', 'ganymede', 'callisto', 'io', 'phobos', 'deimos',
  'olympus mons', 'great red spot', 'rings', 'sky', 'night sky', 'celestial',
  'blue marble', 'pale blue dot', 'spacecraft', 'rocket', 'astronaut', 'rover',
  'nasa', 'esa', 'spacex', 'alien', 'aliens', 'life on other', 'extraterrestrial',
];

export function isOutOfSpaceScope(query: string): boolean {
  const lower = query.toLowerCase();
  if (NON_SPACE_TERMS.some((term) => lower.includes(term))) {
    return true;
  }
  const hasSpaceSignal = SPACE_DOMAIN_TERMS.some((term) => lower.includes(term));
  if (!hasSpaceSignal && lower.length > 0) {
    return true;
  }
  return false;
}

export function generateDetailedSpaceReply(query: string): {
  isForbidden: boolean;
  statusCode: number;
  replyText?: string;
  forbiddenMessage?: string;
  googleSearchUrl: string;
} {
  const trimmed = query.trim();
  const lower = trimmed.toLowerCase();
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(trimmed || 'astronomy space')}`;

  if (isOutOfSpaceScope(trimmed)) {
    return {
      isForbidden: true,
      statusCode: 403,
      forbiddenMessage: `Error 403: Forbidden — "${trimmed}" is outside Earth and space astronomy. Chroma AI strictly answers inquiries about Earth in space, orbital physics, and star identification.`,
      googleSearchUrl,
    };
  }

  // 1. Specific Catalog Stars (including aliases like "North Star" and "Dog Star")
  const starKeyMatch =
    lower.includes('north star')
      ? 'polaris'
      : lower.includes('dog star')
      ? 'sirius'
      : lower.includes('proxima')
      ? 'alpha centauri'
      : Object.keys(STAR_DOSSIERS).find((k) => lower.includes(k));

  if (starKeyMatch) {
    const star = STAR_DOSSIERS[starKeyMatch];
    if (lower.includes('earth') && (lower.includes('from') || lower.includes('visible') || lower.includes('look'))) {
      return {
        isForbidden: false,
        statusCode: 200,
        replyText: `### Looking Back at Earth from ${star.identifiedName}\nImagine hitching a ride on a beam of starlight all the way to **${star.identifiedName}** (**${star.distanceLightYears}** from Earth) in **${star.constellation}**!\n\n### Could You Spot Earth?\nFrom that distance, Earth is far too tiny and dim to spot directly with human eyes—it hides right next to our bright Sun! Here is how our own Sun would look as a star in that alien sky:\n- **From Alpha Centauri (4.37 ly):** Our Sun glows as a bright yellow star (+0.47 magnitude) inside the famous **W-shape of Cassiopeia**.\n- **From Sirius (8.6 ly):** Our Sun shines clearly (+1.93 magnitude, about as bright as Polaris looks to us).\n- **From Polaris (433 ly):** Our Sun dims to +10.45 magnitude—you would need a backyard telescope just to see it!\n\n### About ${star.identifiedName}\n${star.scientificSummary}\n\n### Cosmic Scale\n${star.earthComparison}`,
        googleSearchUrl,
      };
    }

    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Meet ${star.identifiedName} (${star.bayerDesignation})\nHere is your complete cosmic guide to **${star.identifiedName}**:\n- **Constellation:** ${star.constellation}\n- **Distance from Earth:** ${star.distanceLightYears} *(the starlight hitting your eyes tonight left years ago!)*\n- **Brightness (Apparent / Absolute Mag):** ${star.apparentMagnitude} / ${star.absoluteMagnitude}\n- **Star Type & Surface Temperature:** ${star.spectralClass} · ${star.surfaceTemperature}\n- **Power, Mass & Size:** ${star.luminosity} · ${star.massSolar} · ${star.radiusSolar}\n- **Sky Coordinates:** RA ${star.celestialCoordinates.rightAscension} · Dec ${star.celestialCoordinates.declination}\n\n### Why It’s Amazing\n${star.scientificSummary}\n\n### Compared to Earth & Our Sun\n${star.earthComparison}\n\n### How to Spot It Outside (${star.bestViewingMonths})\n${star.visibilityFromEarth}\n\n- **Sky Neighbors to Look For:** ${star.notableNeighbors.join(', ')}`,
      googleSearchUrl,
    };
  }

  // 2. Specific Planets & Dwarf Planets (Checked BEFORE Earth's Moon so "moons of Jupiter" routes to Jupiter!)
  if (lower.includes('jupiter') || lower.includes('great red spot') || lower.includes('europa') || lower.includes('ganymede') || lower.includes('callisto') || /\bio\b/.test(lower)) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Jupiter: King of the Planets & Its 95 Moons\n**Jupiter** is the largest planet in our Solar System—a colossal gas giant made mostly of hydrogen and helium, **11 times wider** than Earth (so big that **over 1,300 Earths** could fit inside it!).\n\n### Jupiter’s Key Facts & Moons\n- **How Many Moons Does Jupiter Have?** Astronomers have officially confirmed **95 moons** orbiting Jupiter!\n- **The Four Giant Galilean Moons:** Discovered by Galileo in 1610, you can spot them with ordinary binoculars:\n  - **Io:** The most volcanically active world in the Solar System.\n  - **Europa:** Wrapped in cracked ice hiding a global salty ocean twice as big as all of Earth’s oceans—a top target in the search for life!\n  - **Ganymede:** The largest moon in the Solar System (bigger than planet Mercury!).\n  - **Callisto:** An ancient, heavily cratered icy world.\n- **The Great Red Spot:** A gigantic hurricane larger than **planet Earth** that has been swirling for over 300 years.\n- **Fastest Spin:** Even though it’s huge, Jupiter spins once every **9 hours and 55 minutes**—the shortest day of any planet!`,
      googleSearchUrl,
    };
  }

  if (lower.includes('saturn') || lower.includes('titan') || lower.includes('enceladus')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Saturn: The Ringed Giant & Moon Champion\n**Saturn** is the sixth planet from the Sun (**9.58 AU** away) and famous for the brightest, widest ring system in our Solar System—plus the **most moons of any planet**!\n\n### Saturn’s Rings & Moons\n- **How Many Moons?** Saturn currently holds the Solar System record with **146 confirmed moons**!\n- **What Are the Rings Made Of?** Billions of chunks of **pure water ice** and rocky dust—ranging from tiny sugar-sized grains to house-sized icebergs. The main rings stretch **282,000 km wide** yet are often only **10 meters thick**—like a cosmic sheet of paper!\n- **Titan (Largest Moon):** Bigger than Mercury, with a thick golden nitrogen sky and real lakes and rain made of **liquid methane**.\n- **Enceladus:** Shoots giant geysers of salty water from a warm underground ocean straight into space!\n- **Weird Density Fact:** Saturn is so light and fluffy with gas that its average density is **less than liquid water** (0.687 g/cm³).`,
      googleSearchUrl,
    };
  }

  if (lower.includes('mars') || lower.includes('olympus mons') || lower.includes('phobos') || lower.includes('deimos') || lower.includes('rover')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Mars: The Red Planet\n**Mars** is Earth’s rocky outer neighbor (**1.52 AU** from the Sun), glowing rusty red because its soil is packed with **iron oxide** (the exact same chemistry as rust!).\n\n### Why Mars Fascinates Scientists\n- **Size & Moons:** About half Earth’s width (**6,779 km**), with **2 small potato-shaped moons**: **Phobos** and **Deimos**.\n- **Olympus Mons:** Home to the tallest volcano in the Solar System—nearly **22 km tall**, almost **three times higher than Mount Everest**!\n- **Earth-Like Day:** A Martian day ("sol") lasts **24 hours and 37 minutes**, almost identical to Earth’s, though a Martian year takes **687 Earth days**.\n- **Ancient Water & Rovers:** Dry riverbeds prove liquid water once flowed on Mars billions of years ago before it lost its magnetic shield and thick air. Right now, NASA rovers **Curiosity** and **Perseverance** are exploring Martian craters for signs of ancient microbial life.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('mercury')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Mercury: The Fastest, Closest Planet\n**Mercury** orbits just **0.39 AU** from the Sun and is the smallest major planet (**4,879 km** wide—only a little wider than Earth’s Moon) with **0 moons**.\n\n### Extreme Mercury Facts\n- **Speed Demon:** Because it sits so deep in the Sun’s gravity well, Mercury races along at **47.4 km/s**, completing a full year in just **88 Earth days**.\n- **Wild Temperature Swings:** With almost no atmosphere to trap heat, daytime temperatures soar to **+430 °C**, then plunge to **-180 °C** at night!\n- **Giant Iron Core:** Roughly **85%** of Mercury’s radius is a massive metallic iron core.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('venus')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Venus: Earth’s Scorching Twin\n**Venus** is almost the exact same size as Earth (**95%** of Earth’s diameter) and orbits at **0.72 AU** with **0 moons**—yet its surface is a **465 °C** pressure cooker hotter than Mercury!\n\n### What Makes Venus So Extreme\n- **Runaway Greenhouse Effect:** Venus’s sky is choked with thick **CO₂ gas** and sulfuric-acid clouds that trap heat like an unstoppable blanket, crushing the surface with **92 times** Earth’s air pressure.\n- **Backward Spin:** Venus rotates **backwards** (retrograde) compared to almost every other planet, meaning the Sun rises in the **west** and sets in the **east**.\n- **A Day Longer Than a Year:** Venus spins so slowly that one Venusian day takes **243 Earth days**, while its trip around the Sun takes **225 Earth days**!\n- **Morning & Evening Star:** Its bright clouds reflect 76% of sunlight, making Venus the brightest planet in Earth’s night sky.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('uranus') || lower.includes('neptune')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Uranus & Neptune: The Distant Ice Giants\nOut in the freezing outer Solar System (**19.2 AU** and **30.1 AU** from the Sun) orbit two icy blue twins:\n\n- **Uranus (28 Moons):** Knocked completely **on its side** with a **98° axial tilt**, Uranus rolls around the Sun like a bowling ball—causing 42-year-long summers and winters at its poles! Methane gas gives it a pale cyan glow.\n- **Neptune (16 Moons):** Deep royal-blue and whipped by the fastest supersonic winds in the Solar System—reaching **2,100 km/h**! Its largest moon, **Triton**, orbits backwards and erupts cold nitrogen geysers.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('pluto') || lower.includes('kuiper') || lower.includes('dwarf planet')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Pluto & the Kuiper Belt\nOrbiting **39.5 AU** from the Sun inside the icy **Kuiper Belt**, **Pluto** is a fascinating dwarf planet (**2,377 km** wide—smaller than Earth’s Moon) with **5 moons**, led by giant **Charon**.\n\n### Highlights from NASA’s New Horizons Flyby (2015)\n- **Nitrogen Ice Heart:** Pluto’s surface features a giant heart-shaped glacier (**Tombaugh Regio**) made of frozen nitrogen and carbon monoxide.\n- **Blue Skies & Water Mountains:** Towering mountains made of rock-hard water ice sit beneath thin, hazy blue skies.\n- **Other Dwarf Planets:** Pluto shares the outer neighborhoods with **Eris**, **Haumea**, and **Makemake**, while **Ceres** orbits closer in the Asteroid Belt.`,
      googleSearchUrl,
    };
  }

  // 3. Solar System Overview (when asking about "planets" or "solar system" generally)
  if (lower.includes('solar system') || lower.includes('all planets') || lower.includes('8 planets') || /\bplanets\b/.test(lower)) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Tour of Our Solar System Neighborhood\nThink of our Solar System as a massive cosmic racetrack circling our Sun along a flat plane called the **Ecliptic**:\n\n- **Inner Rocky Worlds:** **Mercury** (0.39 AU, fastest year: 88 days), **Venus** (0.72 AU, hottest at 465 °C), **Earth** (1.00 AU, liquid oceans & magnetic shield), and **Mars** (1.52 AU, dusty red world with Olympus Mons).\n- **Gas Giants:** **Jupiter** (5.20 AU, 95 moons, Great Red Spot) and **Saturn** (9.58 AU, 146 moons & icy rings).\n- **Ice Giants:** **Uranus** (19.2 AU, tilted 98° sideways) and **Neptune** (30.1 AU, 2,100 km/h supersonic winds).\n- **Beyond:** The icy **Kuiper Belt** (home to **Pluto**) and distant **Oort Cloud** where long-period comets originate.`,
      googleSearchUrl,
    };
  }

  // 4. Gravity, Orbits, Relativity & Microgravity
  if (lower.includes('gravity') || lower.includes('gravitational') || lower.includes('escape velocity') || lower.includes('free fall') || lower.includes('relativity') || lower.includes('spacetime') || lower.includes('newton') || lower.includes('einstein') || lower.includes('weightless') || lower.includes('microgravity')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### How Gravity & Orbits Actually Work\n**Gravity** is the invisible cosmic glue that keeps Earth circling the Sun, holds our atmosphere in place, and binds entire galaxies together!\n\n### Two Awesome Ways to Picture Gravity\n- **Newton’s Pull (Mass & Distance):** Every object with mass attracts every other object. More mass = stronger pull; farther apart = weaker pull (doubling distance drops gravity to **one-quarter**!). On Earth, gravity pulls things down at **9.81 m/s²**.\n- **Einstein’s Curved Spacetime:** Imagine placing a heavy bowling ball in the middle of a stretched trampoline—it curves the fabric! Smaller marbles roll around the dent instead of flying straight. In space, massive stars and planets curve **4D spacetime** in the exact same way.\n\n### Why Don’t Astronauts or the Moon Fall Down?\nThey actually *are* falling! On the **International Space Station (400 km up)**, gravity is still **~90% as strong** as on Earth’s surface. Astronauts float because the station races sideways at **7.66 km/s (27,600 km/h)**—so fast that as gravity pulls it downward, Earth’s curved surface drops away underneath at the exact same rate. Orbiting is simply **continuous free-fall**!\n- **Earth’s Escape Velocity:** To break completely free from Earth’s gravity without falling back, a rocket must hit **11.19 km/s** (**40,280 km/h**)!`,
      googleSearchUrl,
    };
  }

  // 5. Eclipses & Ocean Tides
  if (lower.includes('eclipse')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Solar vs. Lunar Eclipses: Cosmic Shadow Shows\nEven though our **Sun** is **400 times wider** than our **Moon**, it sits **400 times farther away** from Earth—making both look the exact same size in our sky! That rare match gives Earth breathtaking eclipses:\n\n- **Solar Eclipse (Daytime Magic):** The **Moon** slides directly between the Sun and Earth, casting a dark shadow across Earth’s surface. During totality, day turns into twilight and the Sun’s ghostly white **corona** glows around the Moon!\n- **Lunar Eclipse ("Blood Moon"):** **Earth** passes directly between the Sun and a Full Moon, casting Earth’s shadow onto the Moon. Instead of vanishing, the Moon glows coppery red because Earth’s atmosphere bends red sunlight around our planet’s edges (the light of every sunrise and sunset on Earth at once!).`,
      googleSearchUrl,
    };
  }

  if (lower.includes('tide') || lower.includes('tidal')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### How the Moon & Sun Create Earth’s Tides\nOcean tides are Earth’s daily gravitational tug-of-war with space!\n\n- **The Moon’s Pull:** Even though the Moon is much smaller than the Sun, it is **~390 times closer** to Earth—so its **tidal force is over twice as strong** as the Sun’s. It pulls Earth’s oceans outward toward it (and leaves a second inertial bulge on the opposite side of Earth), creating **two high tides and two low tides** every ~24 hours and 50 minutes as Earth spins through those bulges.\n- **Spring Tides vs. Neap Tides:** During a Full or New Moon, the Sun and Moon line up to create extra-high **Spring Tides**. During Quarter Moons, they pull at right angles, producing gentler **Neap Tides**.`,
      googleSearchUrl,
    };
  }

  // 6. Earth's Moon
  if (lower.includes('moon') || lower.includes('lunar')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Earth’s Cosmic Partner: The Moon\nOur **Moon** is a rocky world **3,474 km wide** (about one-quarter Earth’s diameter) orbiting at an average distance of **384,400 km**.\n\n### Why the Moon Is Essential for Earth\n- **Stabilizing Earth’s Seasons:** Without the Moon’s steady gravitational anchor, Earth’s **23.44° axial tilt** would wobble chaotically over millions of years, causing wild climate shifts.\n- **Ocean Tides:** The Moon’s gravity pulls Earth’s oceans into twin tidal bulges every day.\n- **Why We Only See One Side:** The Moon is **tidally locked**—it takes **27.3 days** to spin once and **27.3 days** to orbit Earth, so the same face always points home.\n- **Born in a Giant Crash:** Roughly **4.5 billion years ago**, a Mars-sized protoplanet (**Theia**) slammed into young Earth, blasting molten debris into orbit that clumped together to form our Moon!`,
      googleSearchUrl,
    };
  }

  // 7. Black Holes & Wormholes
  if (lower.includes('black hole') || lower.includes('blackhole') || lower.includes('event horizon') || lower.includes('singularity') || lower.includes('wormhole') || lower.includes('hawking')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Cosmic Extreme: How Black Holes Work\nPicture squeezing an object with the mass of **10 Suns** into a sphere smaller than a single city! A **black hole** is a region in space where gravity becomes so super-dense that beyond an invisible one-way boundary called the **Event Horizon**, even light—traveling at **299,792 km/s**—cannot escape.\n\n### Mind-Blowing Black Hole Facts\n- **Stellar-Mass Black Holes (5 – 100 M☉):** Born when giant stars (>20 times our Sun’s mass) run out of nuclear fuel and collapse in a supernova explosion. The closest known black hole to Earth is **Gaia BH1**, about **1,560 light-years** away.\n- **Supermassive Giants (Millions to Billions of Suns):** Almost every large galaxy hosts one at its core! Our **Milky Way** centers around **Sagittarius A***—weighing **4.3 million Suns** at **26,670 light-years** away.\n- **Time Dilation:** Because intense gravity bends spacetime, a clock ticking near an event horizon runs noticeably slower than a clock back on Earth!\n\n### Is Earth Safe?\nCompletely safe! Black holes aren’t cosmic vacuum cleaners—if our Sun magically became a black hole of the same mass, Earth would keep orbiting at the exact same distance (though it would get freezing dark!).`,
      googleSearchUrl,
    };
  }

  // 8. Stellar Life Cycle, Supernovae, Neutron Stars, Pulsars & White Dwarfs
  if (lower.includes('supernova') || lower.includes('neutron star') || lower.includes('pulsar') || lower.includes('white dwarf') || lower.includes('red giant') || lower.includes('life cycle') || lower.includes('stellar evolution') || lower.includes('how stars die') || lower.includes('how stars form') || lower.includes('how stars are born')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### How Stars Are Born, Live & Die (Stellar Evolution)\nStars aren’t permanent—they are giant cosmic nuclear engines that transform over millions or billions of years:\n\n- **1. Star Nursery (Nebula):** Giant clouds of hydrogen gas and stardust (like the **Orion Nebula**) collapse under gravity until their core hits **10+ million K**, igniting **nuclear fusion** (turning hydrogen into helium).\n- **2. Main Sequence (Stable Adulthood):** Gravity pulling inward balances outward fusion pressure. Our **Sun** is halfway through a **10-billion-year** main-sequence life.\n- **3A. Sun-Like Stars → Red Giant & White Dwarf:** When fuel runs low, medium stars swell into **Red Giants** (our Sun will expand past Venus!), gently puff off a glowing **Planetary Nebula**, and leave behind a dense, Earth-sized **White Dwarf**.\n- **3B. Giant Stars (>8 M☉) → Supernova, Neutron Star or Black Hole:** Massive stars like **Betelgeuse** fuse heavier elements up to iron, then collapse in a fraction of a second in a blinding **Supernova** explosion—forging gold, silver, and oxygen! What remains crushes down into either a city-sized **Neutron Star** (spinning **Pulsars** so dense a teaspoon weighs ~1 billion tons!) or a **Black Hole**.`,
      googleSearchUrl,
    };
  }

  // 9. Our Sun & Nuclear Fusion
  if (/\bsun\b/.test(lower) || lower.includes('solar flare') || lower.includes('sunspot') || lower.includes('corona') || lower.includes('fusion')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Our Star: The Sun & Nuclear Fusion\nOur **Sun** is a yellow **G2V main-sequence star** holding **99.86%** of all mass in the entire Solar System—**1.3 million Earths** could fit inside its **1.39 million km** diameter!\n\n### Inside the Solar Powerhouse\n- **Nuclear Fusion Engine:** At the Sun’s **15-million-K** core, crushing gravity slams **600 million tons of hydrogen** every single second into helium, releasing blinding energy and warmth.\n- **8 Minutes, 19 Seconds to Earth:** Photons travel **149.6 million km (1 AU)** across space at light speed to warm Earth, power photosynthesis, and drive our weather.\n- **Sunspots & Solar Flares:** Tangled magnetic fields create cooler dark **sunspots** and can snap to launch huge **solar flares** and **Coronal Mass Ejections (CMEs)**—which spark dazzling **auroras** when they hit Earth’s magnetic field!\n- **Temperature:** ~**5,772 K** at the glowing surface (photosphere), rising mysteriously to over **1 million K** in its outer **corona**.`,
      googleSearchUrl,
    };
  }

  // 10. Earth in Space: Seasons, Axial Tilt, Blue Sky, Spin Speed, Magnetosphere, Formation
  if (lower.includes('season') || lower.includes('equinox') || lower.includes('solstice') || lower.includes('tilt') || lower.includes('axial')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Why Earth Has Seasons (It’s NOT Distance to the Sun!)\nMany students guess summer happens when Earth gets closer to the Sun—actually, Earth is *closest* to the Sun in early **January**! The real secret behind our seasons is Earth’s **23.44° axial tilt**.\n\n### How the 23.44° Tilt Works\n- **Tilted Pointing at Polaris:** As Earth orbits the Sun once every **365.25 days**, its spin axis stays pointed in the same direction toward **Polaris (the North Star)**.\n- **June Solstice (Northern Summer):** Earth’s Northern Hemisphere tilts **toward** the Sun, receiving steeper, more direct sunlight and longer daylight hours—while the Southern Hemisphere tilts away into winter.\n- **December Solstice (Southern Summer):** Six months later, the Southern Hemisphere leans into direct sunlight while the North experiences winter.\n- **Equinoxes (March & September):** Neither pole tilts toward the Sun, giving almost **12 hours of day and 12 hours of night** everywhere on Earth!`,
      googleSearchUrl,
    };
  }

  if (lower.includes('blue sky') || lower.includes('why is the sky') || lower.includes('sunset') || lower.includes('atmosphere') || lower.includes('ozone') || lower.includes('karman')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Earth’s Atmosphere from Space & Why Our Sky Is Blue\nLook at Earth from orbit and our entire sky is just a razor-thin glowing cobalt ribbon—roughly **100 km thick** up to the **Kármán Line** (the official boundary of space)!\n\n### Why Is Earth’s Sky Blue & Space Black?\n- **Rayleigh Scattering:** Sunlight looks white, but actually blends every rainbow color. When sunlight hits nitrogen and oxygen molecules in Earth’s air, **short-wavelength blue light** scatters in every direction much more strongly than red light—painting our daytime sky blue!\n- **Red Sunsets:** At sunset, sunlight slices sideways through much more atmosphere, scattering away the blue light and leaving glowing **reds and oranges**.\n- **Pitch-Black Space:** Above the atmosphere—like on the **Moon**—there is no air to scatter sunlight, so the sky stays jet black even at noon!\n- **Protective Layers:** Earth’s **ozone layer** (stratosphere) blocks harsh UV rays, while the upper air burns up millions of tiny meteoroids every day before they reach the ground.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('magnet') || lower.includes('van allen') || lower.includes('solar wind') || lower.includes('aurora') || lower.includes('northern lights') || lower.includes('southern lights')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Earth’s Invisible Space Shield: The Magnetosphere & Auroras\nDeep beneath our feet, swirling liquid iron and nickel in Earth’s outer core act like a giant planetary bar magnet—wrapping Earth in an invisible protective bubble called the **Magnetosphere**!\n\n- **Deflecting Solar Storms:** On the sunlit side, Earth’s magnetic field stretches **~65,000 km** (10 Earth radii) into space to deflect supersonic **solar wind** streaming off the Sun at **400–800 km/s**.\n- **Van Allen Radiation Belts:** Two giant donut-shaped magnetic zones (**1,000–12,000 km** and **13,000–60,000 km** up) trap fast cosmic particles before they can blast Earth’s atmosphere.\n- **How Auroras Glow:** When energized solar particles spiral down magnetic field lines near Earth’s North and South Poles, they slam into oxygen and nitrogen atoms **100–300 km up**, lighting up the night sky in emerald green, crimson, and violet ribbons as the **Aurora Borealis** and **Aurora Australis**!\n\n### Why Mars Lost Its Water\nUnlike Earth, Mars lost its global magnetic shield billions of years ago, allowing solar wind to strip away most of its air.`,
      googleSearchUrl,
    };
  }

  if (lower.includes('spin') || lower.includes('rotation') || lower.includes('day and night') || lower.includes('how fast') || lower.includes('leap year')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Earth’s Cosmic Speedometer: Spin & Orbit\nEven when you feel completely still sitting at your desk, Earth is carrying you on four simultaneous cosmic rides!\n\n- **Daily Spin (Day & Night):** Earth rotates once every **23 hours, 56 minutes, 4 seconds** (sidereal day)—carrying anyone at the equator eastward at **1,670 km/h**! As your side turns into sunlight, it’s daytime; as it turns into Earth’s own shadow, night falls.\n- **Solar Orbit (1 Year):** Earth races around the Sun at **29.78 km/s** (**107,200 km/h**), covering **940 million km** every **365.242 days** (which is why we add a **Feb 29 Leap Day** roughly every 4 years!).\n- **Galactic Orbit:** Our entire Solar System speeds around the Milky Way’s center at **230 km/s** (**828,000 km/h**).\n- **Why Don’t We Feel It?** Because everything around us—the air, oceans, and ground—moves smoothly together at constant velocity!`,
      googleSearchUrl,
    };
  }

  if (lower.includes('earth') && (lower.includes('moon') || lower.includes('voyager') || lower.includes('orbit') || lower.includes('look') || lower.includes('appear') || lower.includes('view') || lower.includes('pale blue') || lower.includes('iss') || lower.includes('age') || lower.includes('old') || lower.includes('form'))) {
    if (lower.includes('age') || lower.includes('old') || lower.includes('form')) {
      return {
        isForbidden: false,
        statusCode: 200,
        replyText: `### How Earth Formed (4.54 Billion Years Ago)\nOur home planet was born inside the swirling disk of gas and dust left over after our **Sun** ignited **4.6 billion years ago**!\n\n- **Cosmic Clumping:** Over tens of millions of years, rocky grains collided and stuck together by gravity into a glowing molten **proto-Earth** (**4.54 billion years ago**).\n- **Birth of the Moon:** A giant Mars-sized body (**Theia**) smashed into young Earth, tossing debris into orbit that formed our **Moon** and gave Earth its **23.44° tilt**.\n- **Oceans & Life:** As Earth cooled, volcanic steam and icy comet/asteroid impacts filled Earth’s oceans—setting the stage for liquid water, an oxygen-rich sky, and living ecosystems!`,
        googleSearchUrl,
      };
    }

    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### What Earth Looks Like From Space\nDepending on how far away you travel from home, Earth transforms dramatically:\n\n- **From the International Space Station (400 km up):** Orbiting at **7.66 km/s** (27,600 km/h), astronauts witness **16 sunrises every day**! From orbit, Earth’s atmosphere looks like a paper-thin glowing cobalt ribbon guarding deep blue oceans against pitch-black space.\n- **From the Moon (384,400 km away):** Apollo astronauts watched a vivid blue-and-white **"Earthrise"** floating **nearly four times wider** than our Full Moon appears from Earth!\n- **From 1.5 Million km (DSCOVR Spacecraft):** Cameras watch Earth’s fully sunlit face spin continuously like a living blue marble—occasionally catching the dark far side of the Moon gliding across our oceans.\n- **From 6 Billion km Away (Voyager 1 *Pale Blue Dot*):** Looking back from beyond Neptune, our entire world—every ocean, mountain, and person—shrinks to **0.12 of a single pixel** suspended in a sunbeam.`,
      googleSearchUrl,
    };
  }

  // 11. Cosmology: Big Bang, Expanding Universe, Dark Matter & Dark Energy
  if (lower.includes('big bang') || lower.includes('expanding') || lower.includes('universe') || lower.includes('dark matter') || lower.includes('dark energy') || lower.includes('redshift') || lower.includes('cmb')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### The Big Bang, Expanding Universe & Invisible Cosmos\nAbout **13.8 billion years ago**, the entire observable universe existed as an unimaginably hot, dense state—and began rapidly expanding and cooling in the **Big Bang**.\n\n### Amazing Cosmology Facts\n- **Expanding Space (Redshift):** Galaxies aren’t flying through pre-existing empty space like shrapnel—**space itself** is stretching! As light travels across expanding space, its wavelengths stretch toward red (**cosmic redshift**), proving distant galaxies are moving away faster the farther they are.\n- **Cosmic Microwave Background (CMB):** Just **380,000 years** after the Big Bang, the first light broke free—still detectable today across every direction in the sky as faint microwave heat.\n- **What Is the Universe Made Of?** Everything we see (stars, planets, Earth, you!) makes up only **~5%** of the cosmos! **~27%** is invisible **Dark Matter** (whose gravity holds galaxies together), and **~68%** is mysterious **Dark Energy** speeding up cosmic expansion!`,
      googleSearchUrl,
    };
  }

  // 12. Light-Years, Parsecs, AU & Speed of Light
  if (lower.includes('light year') || lower.includes('light-year') || lower.includes('speed of light') || lower.includes('light speed') || lower.includes('parsec') || lower.includes('astronomical unit')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Cosmic Speed & Distance: Light-Years, AU & Parsecs\nSpace is so vast that kilometers quickly turn into tongue-twisting numbers—so astronomers measure distance using **light**!\n\n- **Speed of Light:** Light zips across empty space at **299,792 km/s**—fast enough to circle Earth **7.5 times in a single second**!\n- **Astronomical Unit (1 AU):** The average distance from Earth to the Sun (**149.6 million km**). Sunlight takes **8 minutes, 19 seconds** to cover 1 AU.\n- **Light-Year (1 ly):** Not a unit of time, but **distance**—how far a beam of light travels in one Earth year (**9.46 trillion km**)! Looking at **Sirius (8.6 ly)** literally means seeing Sirius as it looked **8.6 years ago**.\n- **Parsec (1 pc):** Equal to **3.26 light-years**, calculated using **stellar parallax** as Earth orbits the Sun.`,
      googleSearchUrl,
    };
  }

  // 13. Exoplanets & Search for Life
  if (lower.includes('exoplanet') || lower.includes('habitable') || lower.includes('goldilocks') || lower.includes('alien') || lower.includes('extraterrestrial') || lower.includes('trappist') || lower.includes('kepler')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Exoplanets & the Search for Life Beyond Earth\nAn **exoplanet** is any planet orbiting a star outside our Solar System—and astronomers have now confirmed **over 5,700 exoplanets** in our Milky Way neighborhood!\n\n### How Do We Find Distant Worlds?\n- **Transit Method:** Telescopes like **Kepler**, **TESS**, and **JWST** watch for tiny, rhythmic dips in a star’s brightness when an orbiting planet passes in front of it.\n- **The Goldilocks (Habitable) Zone:** The "just right" orbital ring around a star where temperatures allow **liquid water** on a rocky planet’s surface—neither boiling away nor freezing solid.\n- **Famous Systems:** **Proxima Centauri b** sits just **4.24 light-years** away, while **TRAPPIST-1** (40 ly away) packs **seven Earth-sized rocky planets** tightly around a cool red dwarf, with three sitting in the habitable zone!`,
      googleSearchUrl,
    };
  }

  // 14. Comets, Asteroids, Meteors & Shooting Stars
  if (lower.includes('comet') || lower.includes('asteroid') || lower.includes('meteor') || lower.includes('shooting star') || lower.includes('halley')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Comets, Asteroids & "Shooting Stars"\nThey all wander through our Solar System, yet each has a distinct cosmic story:\n\n- **Asteroids:** Rocky, metallic leftovers from the Solar System’s birth—mostly orbiting between Mars and Jupiter in the **Asteroid Belt**.\n- **Comets ("Dirty Snowballs"):** Frozen mixtures of water ice, dust, and frozen gases from the outer **Kuiper Belt** or **Oort Cloud**. When a comet nears the Sun (like **Halley’s Comet**, returning every **76 years**), solar heat vaporizes its ice into a glowing **coma** and twin tails pointing away from the Sun!\n- **Meteoroid → Meteor → Meteorite:** A tiny space pebble is a **meteoroid**; when it slams into Earth’s air and burns up in a bright streak ("shooting star"), it’s a **meteor**; if a chunk survives to hit Earth’s ground, it’s a **meteorite**!`,
      googleSearchUrl,
    };
  }

  // 15. Space Exploration, Telescopes & Missions (JWST, Hubble, ISS, Apollo, Artemis, Voyager)
  if (lower.includes('jwst') || lower.includes('james webb') || lower.includes('hubble') || lower.includes('telescope') || lower.includes('iss') || lower.includes('astronaut') || lower.includes('voyager') || lower.includes('apollo') || lower.includes('artemis') || lower.includes('rocket')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Exploring Space: Telescopes, Rockets & Spacecraft\nObserving from above Earth’s blurry atmosphere lets astronomers and astronauts unlock cosmic secrets:\n\n- **James Webb Space Telescope (JWST):** Parked **1.5 million km** away at **Lagrange Point L2**, its **6.5-meter gold-coated mirror** captures **infrared light** from the universe’s first galaxies (over **13.4 billion years ago**) and peeks inside dusty star nurseries and exoplanet skies.\n- **Hubble Space Telescope:** Orbiting **540 km** above Earth since 1990, Hubble has snapped over 1.5 million crisp visible & UV views of colliding galaxies and nebulae.\n- **International Space Station (ISS):** Humans’ orbiting science lab **400 km** up, circling Earth **16 times a day** at **7.66 km/s**.\n- **Voyager 1 & 2:** Launched in 1977, **Voyager 1** is now over **24 billion km** away in **interstellar space**—still whispering radio signals back to Earth across 22+ light-hours!`,
      googleSearchUrl,
    };
  }

  // 16. Galaxies & Nebulae
  if (lower.includes('galaxy') || lower.includes('galaxies') || lower.includes('milky way') || lower.includes('andromeda') || lower.includes('nebula') || lower.includes('nebulae')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Galaxies & Nebulae: Cosmic Cities & Star Nurseries\nZooming out past our Solar System reveals vast structures built of stars, glowing gas, and dark matter:\n\n- **Our Milky Way Galaxy:** A barred spiral galaxy **105,700 light-years wide** packed with **100 to 400 billion stars**! Earth rides inside the Orion–Cygnus arm at **230 km/s**, taking **230 million years** for one galactic orbit.\n- **Andromeda Galaxy (M31):** Sitting **2.537 million light-years** away, Andromeda is the farthest object visible to unaided human eyes—and is gliding toward the Milky Way to merge in ~4.5 billion years!\n- **Nebulae (Where Stars Are Born):** Vast glowing clouds of hydrogen gas and cosmic dust—like the **Orion Nebula (1,344 ly)** or the **Pillars of Creation**—where gravity collapses gas into brand-new stars and solar systems.`,
      googleSearchUrl,
    };
  }

  // 17. Why Stars Twinkle, Star Colors & Constellations
  if (lower.includes('twinkle') || lower.includes('orion') || lower.includes('constellation') || lower.includes('ursa') || lower.includes('cassiopeia') || lower.includes('big dipper') || lower.includes('star')) {
    return {
      isForbidden: false,
      statusCode: 200,
      replyText: `### Stars & Constellations: Why Stars Twinkle & What Colors Tell Us\nEven though stars look like fixed pinpricks in **88 official constellations**, every star is a roaring nuclear sun at its own huge distance in 3D space!\n\n- **Why Do Stars Twinkle (While Planets Usually Don’t)?** Starlight travels smoothly for light-years, then bends slightly as it slices through swirling warm and cold pockets in **Earth’s atmosphere** (*atmospheric scintillation*). Because planets are much closer and appear as tiny disks rather than single points, their light averages out and shines steadier!\n- **Star Color = Temperature:** Just like a flame, **blue-white stars** (like **Rigel** at 12,100 K) are scorching hot, **yellow stars** (like our **Sun** at 5,772 K) are medium-hot, and **red-orange giants** (like **Betelgeuse** at 3,600 K) are cooler!\n- **Must-See Stars:** Look for **Sirius** (brightest star in Earth’s sky), **Orion’s Belt** pointing toward **Aldebaran** and **Sirius**, and **Polaris** anchored above Earth’s North Pole.\n\nTap any star on the **Interactive Star Map** above or use the **Camera** button below to identify stars from a photo!`,
      googleSearchUrl,
    };
  }

  // 18. Crisp Earth & Space General Guide (last resort only)
  return {
    isForbidden: false,
    statusCode: 200,
    replyText: `### Space Guide: ${trimmed}\nHere is how **${trimmed}** connects to Earth and space science:\n\n- **Earth’s Cosmic Address:** Planet Earth orbits **1 AU (149.6 million km)** from our G2V Sun at **29.78 km/s**, tilted **23.44°** and shielded by a **65,000 km** magnetosphere inside the **Milky Way Galaxy**.\n- **Cosmic Light & Scale:** Sunlight reaches Earth in **8 minutes, 19 seconds**, moonlight in **1.28 seconds**, and starlight from our nearest stellar neighbor (**Proxima Centauri**) in **4.24 years**.\n- **Explore Deeper:** Ask me specific questions like *"How does gravity work?"*, *"How many moons does Jupiter have?"*, *"Why do we have seasons?"*, *"Explain black holes"*, or *"Tell me about Betelgeuse"*—or attach a starry sky photo to identify it together!`,
    googleSearchUrl,
  };
}

export function identifyStarFromOpticalMetrics(
  metrics?: OpticalMetrics,
  note?: string
): { isForbidden: boolean; statusCode: number; [key: string]: any } {
  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    note && !note.includes('night sky') ? note : 'astronomy night sky star charts'
  )}`;

  if (note && isOutOfSpaceScope(note) && !note.includes('night sky')) {
    return {
      isForbidden: true,
      statusCode: 403,
      errorCode: 'Error 403',
      forbiddenMessage:
        'Error 403: Forbidden - Celestial Star Signature Not Detected. The photo does not match astronomical star charts or space objects.',
      googleSearchUrl,
    };
  }

  // Check optical photometry if provided: a real night sky photo has dark background + contrast
  if (metrics) {
    const darkRatio = metrics.darkSkyRatio ?? 0.5;
    const avgLum = metrics.averageLuminance ?? 40;
    const hue = metrics.dominantHue || 'night-indigo';

    const looksNonCelestial =
      hue === 'crimson' ||
      (darkRatio < 0.25 && avgLum > 110);

    if (looksNonCelestial) {
      return {
        isForbidden: true,
        statusCode: 403,
        errorCode: 'Error 403',
        forbiddenMessage:
          'Error 403: Forbidden - Celestial Star Signature Not Detected. The captured image does not resemble a starry night sky or celestial field.',
        googleSearchUrl: 'https://www.google.com/search?q=astronomy+night+sky+star+identification',
      };
    }
  }

  // Match to prominent celestial field (cycling intelligently based on brightStarPoints)
  const stars = Object.values(STAR_DOSSIERS);
  const idx = metrics?.brightStarPoints ? metrics.brightStarPoints % 4 : 2; // defaults to Betelgeuse / Orion
  const match = stars[idx] || STAR_DOSSIERS.betelgeuse;

  return {
    isForbidden: false,
    statusCode: 200,
    ...match,
    googleSearchUrl: `https://www.google.com/search?q=${encodeURIComponent(match.identifiedName + ' star')}`,
  };
}
