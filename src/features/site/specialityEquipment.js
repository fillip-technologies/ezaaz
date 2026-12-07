// Built-in "Advanced Technology & Equipment We Use" data and image presets for every speciality page.
// Shown while the admin hasn't saved custom equipment for a page (Settings → Speciality equipment).
// Keep `EQUIPMENT_PRESET_IMAGES` and `SPECIALITY_EQUIPMENT_KEYS` in sync with the server's site.model.js.
import otSuiteImg from '../../assets/OT-PHOTOS/DSC00453.JPG'
import cArmImg from '../../assets/OT-PHOTOS/DSC00761.JPG'
import lapTowerImg from '../../assets/dumps-images/DSC00784.JPG'
import anesthesiaImg from '../../assets/dumps-images/DSC00455.JPG'
import roboticConsoleImg from '../../assets/robotic-surgery.JPG'
import microSurgeryImg from '../../assets/DSC00771.JPG'

export const EQUIPMENT_PRESET_IMAGES = {
  'ot-suite': { label: 'Modular Operating Suite', image: otSuiteImg },
  'c-arm': { label: 'Digital C-Arm / OT Navigation', image: cArmImg },
  'lap-tower': { label: '4K Endoscopic Optical Tower', image: lapTowerImg },
  anesthesia: { label: 'Anesthesia Workstation', image: anesthesiaImg },
  'robotic-console': { label: 'Robotic Surgical Suite', image: roboticConsoleImg },
  'micro-surgery': { label: 'Precision Micro-Instruments', image: microSurgeryImg },
}

export const equipmentPresetImage = (preset) => EQUIPMENT_PRESET_IMAGES[preset]?.image || ''

const specList = (enList, hiList) => enList.map((en, i) => ({ en, hi: hiList[i] || '' }))

const SHARED_ENDOSCOPIC_TOWER = {
  preset: 'lap-tower',
  tag: { en: 'Optical Towers', hi: 'ऑप्टिकल टावर्स' },
  name: { en: '4K Ultra-HD Endoscopic Optical Tower', hi: '4K अल्ट्रा-एचडी एंडोस्कोपिक ऑप्टिकल टावर' },
  description: {
    en: 'Agile dual-monitor workstation designed for prompt, distortion-free intraoperative radiologic evaluation directly inside the sterile operating field.',
    hi: 'स्टेरिल ऑपरेटिंग क्षेत्र के भीतर त्वरित और सटीक इंट्राऑपरेटिव रेडियोलॉजिकल मूल्यांकन के लिए डुअल-मॉनिटर वर्कस्टेशन।',
  },
  specs: specList(
    [
      'Dual high-resolution medical-grade monitors',
      'Agile sterile-field mobility & compact footprint',
      'High-frequency pulsed fluoroscopic generator',
      'Instant digital image capture and recall',
    ],
    [
      'डुअल हाई-रिज़ॉल्यूशन मेडिकल-ग्रेड मॉनिटर्स',
      'स्टेरिल-फील्ड गतिशीलता और कॉम्पैक्ट डिज़ाइन',
      'हाई-फ़्रीक्वेंसी पल्स्ड फ्लोरोस्कोपिक जनरेटर',
      'त्वरित डिजिटल इमेज कैप्चर और रिकॉल',
    ],
  ),
}

const SHARED_ANESTHESIA_STATION = {
  preset: 'anesthesia',
  tag: { en: 'Anesthesia Station', hi: 'एनेस्थीसिया स्टेशन' },
  name: { en: 'Precision Anesthesia & Patient Vital Workstation', hi: 'प्रिसिजन एनेस्थीसिया एवं वाइटल वर्कस्टेशन' },
  description: {
    en: 'State-of-the-art computerized anesthetic workstation with continuous multi-parameter hemodynamic telemetry and precision life-support ventilation.',
    hi: 'अत्याधुनिक कम्प्यूटरीकृत एनेस्थेटिक वर्कस्टेशन, जो निरंतर हेमोडायनामिक टेलीमेट्री और जीवन रक्षक वेंटिलेशन सुनिश्चित करता है।',
  },
  specs: specList(
    [
      'Motorized multi-axis table positioning',
      'Computerized ergonomic joystick controls',
      'High weight-capacity radiolucent tabletop',
      'Seamless pre- and post-operative assessment',
    ],
    [
      'मोटराइज्ड मल्टी-एक्सिस टेबल पोजिशनिंग',
      'कम्प्यूटरीकृत एर्गोनोमिक जॉयस्टिक नियंत्रण',
      'उच्च क्षमता वाली रेडियोलूसेंट टेबलटॉप',
      'सटीक प्री- और पोस्ट-ऑपरेटिव मूल्यांकन',
    ],
  ),
}

export const BUILT_IN_DEFAULT_MACHINES = [
  {
    preset: 'ot-suite',
    tag: { en: 'Surgical Suite', hi: 'सर्जिकल सुइट' },
    name: { en: 'Modular Specialized Operating Suite', hi: 'मॉड्यूलर स्पेशलाइज्ड ऑपरेटिंग सुइट' },
    description: {
      en: 'State-of-the-art modular surgical environment with ceiling-mounted ergonomic displays, advanced anesthetic controls, and integrated endoscopic & surgical management.',
      hi: 'अत्याधुनिक मॉड्यूलर सर्जिकल वातावरण, जिसमें सीलिंग-माउंटेड एर्गोनोमिक डिस्प्ले, उन्नत एनेस्थेटिक नियंत्रण और शून्य-संक्रमण सर्जिकल प्रबंधन शामिल है।',
    },
    specs: specList(
      [
        '4K Ultra-HD Optical Towers',
        'Laminar Air Flow with HEPA filtration',
        'Ceiling-suspended articulated monitor arms',
        'Real-time multi-angle surgical display',
      ],
      [
        '4K अल्ट्रा-एचडी ऑप्टिकल टावर्स',
        'HEPA निस्पंदन के साथ लैमिनार एयर फ्लो',
        'सीलिंग-निलंबित एर्गोनोमिक मॉनिटर आर्म्स',
        'रीयल-टाइम मल्टी-एंगल सर्जिकल डिस्प्ले',
      ],
    ),
  },
  {
    preset: 'c-arm',
    tag: { en: 'Live Imaging', hi: 'लाइव इमेजिंग' },
    name: { en: 'High-Resolution Digital C-Arm System', hi: 'हाई-रिज़ॉल्यूशन डिजिटल सी-आर्म सिस्टम' },
    description: {
      en: 'Ultra-low-dose continuous fluoroscopic guidance providing real-time sub-millimeter anatomical insight during complex surgical and anatomical interventions.',
      hi: 'अत्यंत कम-खुराक वाला निरंतर फ्लोरोस्कोपिक मार्गदर्शन, जो जटिल सर्जिकल प्रक्रियाओं के दौरान वास्तविक समय की उप-मिलीमीटर स्पष्टता प्रदान करता है।',
    },
    specs: specList(
      [
        'Sub-millimeter anatomical fluoroscopy',
        'Ultra-low radiation protocol for patient safety',
        'Real-time anatomical & vascular mapping',
        'High-contrast digital radiologic output',
      ],
      [
        'उप-मिलीमीटर एनाटोमिकल फ्लोरोस्कोपी',
        'रोगी सुरक्षा के लिए अल्ट्रा-लो रेडिएशन प्रोटोकॉल',
        'रीयल-टाइम एनाटोमिकल मैपिंग',
        'उच्च-कंट्रास्ट डिजिटल रेडियोलॉजिकल आउटपुट',
      ],
    ),
  },
  SHARED_ENDOSCOPIC_TOWER,
  SHARED_ANESTHESIA_STATION,
]

export const BUILT_IN_LAPAROSCOPIC_MACHINES = [
  {
    preset: 'ot-suite',
    tag: { en: 'Surgical Suite', hi: 'सर्जिकल सुइट' },
    name: { en: 'Modular Laparoscopic Operating Suite', hi: 'मॉड्यूलर लैप्रोस्कोपिक ऑपरेटिंग सुइट' },
    description: {
      en: 'State-of-the-art modular surgical environment with ceiling-mounted ergonomic displays, advanced anesthetic controls, and integrated endoscopy management for zero-infection, precision laparoscopy.',
      hi: 'अत्याधुनिक मॉड्यूलर सर्जिकल वातावरण, जिसमें सीलिंग-माउंटेड एर्गोनोमिक डिस्प्ले, उन्नत एनेस्थेटिक नियंत्रण और शून्य-संक्रमण व सटीक लैप्रोस्कोपी के लिए एकीकृत एंडोस्कोपी प्रबंधन शामिल है।',
    },
    specs: specList(
      [
        '4K Ultra-HD Endoscopic Optical Towers',
        'Laminar Air Flow with HEPA filtration',
        'Ceiling-suspended articulated monitor arms',
        'Real-time multi-angle laparoscopic display',
      ],
      [
        '4K अल्ट्रा-एचडी एंडोस्कोपिक ऑप्टिकल टावर्स',
        'HEPA निस्पंदन के साथ लैमिनार एयर फ्लो',
        'सीलिंग-निलंबित एर्गोनोमिक मॉनिटर आर्म्स',
        'रीयल-टाइम मल्टी-एंगल लैप्रोस्कोपिक डिस्प्ले',
      ],
    ),
  },
  {
    preset: 'c-arm',
    tag: { en: 'Live Imaging', hi: 'लाइव इमेजिंग' },
    name: { en: 'High-Resolution Digital C-Arm System', hi: 'हाई-रिज़ॉल्यूशन डिजिटल सी-आर्म सिस्टम' },
    description: {
      en: 'Ultra-low-dose continuous fluoroscopic guidance providing real-time sub-millimeter anatomical insight during complex laparoscopic, biliary, and vascular interventions.',
      hi: 'अत्यंत कम-खुराक वाला निरंतर फ्लोरोस्कोपिक मार्गदर्शन, जो जटिल लैप्रोस्कोपिक, पित्त और संवहनी प्रक्रियाओं के दौरान वास्तविक समय की उप-मिलीमीटर स्पष्टता प्रदान करता है।',
    },
    specs: specList(
      [
        'Sub-millimeter anatomical fluoroscopy',
        'Ultra-low radiation protocol for patient safety',
        'Real-time vascular and biliary duct mapping',
        'High-contrast digital radiologic output',
      ],
      [
        'उप-मिलीमीटर एनाटोमिकल फ्लोरोस्कोपी',
        'रोगी सुरक्षा के लिए अल्ट्रा-लो रेडिएशन प्रोटोकॉल',
        'रीयल-टाइम संवहनी और पित्त नली मैपिंग',
        'उच्च-कंट्रास्ट डिजिटल रेडियोलॉजिकल आउटपुट',
      ],
    ),
  },
  SHARED_ENDOSCOPIC_TOWER,
  SHARED_ANESTHESIA_STATION,
]

export const BUILT_IN_ROBOTIC_MACHINES = [
  {
    preset: 'robotic-console',
    tag: { en: 'Robotic Suite', hi: 'रोबोटिक सुइट' },
    name: { en: 'Advanced Robotic Surgical Theatre', hi: 'उन्नत रोबोटिक सर्जिकल सुइट' },
    description: {
      en: 'State-of-the-art modular surgical environment equipped with robotic multi-arm manipulators, 3D high-magnification stereovision, and zero-infection HEPA laminar airflow.',
      hi: 'अत्याधुनिक मॉड्यूलर सर्जिकल वातावरण, जिसमें रोबोटिक मल्टी-आर्म मैनिपुलेटर्स, 3D हाई-मैग्निफिकेशन स्टीरियोविज़न और शून्य-संक्रमण हेपा लैमिनार एयरफ्लो शामिल हैं।',
    },
    specs: specList(
      [
        'Articulated 360° EndoWrist micro-instruments',
        '10x–15x 3D Stereoscopic Optical Vision',
        'Active tremor-filtering motion scaling',
        'Laminar Air Flow with HEPA sterile filtration',
      ],
      [
        '360° घूमने वाले एंडो-रिस्ट माइक्रो उपकरण',
        '10x–15x त्रि-आयामी 3D स्टीरियोस्कोपिक विज़न',
        'हाथ के कंपनों को समाप्त करने वाली मोशन स्केलिंग',
        'हेपा फिल्टर युक्त लैमिनार स्टेराइल एयरफ्लो',
      ],
    ),
  },
  {
    preset: 'c-arm',
    tag: { en: 'Surgical Navigation', hi: 'सर्जिकल नेविगेशन' },
    name: { en: 'High-Definition Laparo-Robotic Operating Station', hi: 'हाई-डेफिनिशन लैपरो-रोबोटिक ऑपरेटिंग स्टेशन' },
    description: {
      en: 'Advanced multi-screen surgical navigation and operative monitors providing real-time anatomical mapping for sub-millimeter surgical accuracy.',
      hi: 'उन्नत मल्टी-स्क्रीन सर्जिकल नेविगेशन और ऑपरेटिव मॉनिटर्स, जो सब-मिलीमीटर सटीकता के लिए वास्तविक समय में आंतरिक अंगों का स्पष्ट त्रि-आयामी दृश्य प्रदान करते हैं।',
    },
    specs: specList(
      [
        'Multi-display real-time surgical visualization',
        'Ceiling-suspended articulated monitor arms',
        'Real-time anatomical & vascular mapping',
        'Integrated electrosurgical & ultrasonic dissection',
      ],
      [
        'रीयल-टाइम मल्टी-डिस्प्ले सर्जिकल विज़ुअलाइज़ेशन',
        'सीलिंग-निलंबित एर्गोनोमिक मॉनिटर आर्म्स',
        'सटीक एनाटोमिकल एवं वैस्कुलर मैपिंग',
        'इंटीग्रेटेड इलेक्ट्रोसर्जिकल व अल्ट्रासोनिक डिसेक्शन',
      ],
    ),
  },
  {
    preset: 'micro-surgery',
    tag: { en: 'Precision Instruments', hi: 'सटीक उपकरण' },
    name: { en: 'Precision Articulated Micro-Instrument System', hi: 'प्रिसिजन आर्टिकुलेटेड माइक्रो-इंस्ट्रूमेंट सिस्टम' },
    description: {
      en: 'Micro-wrist surgical instruments offering 7 degrees of freedom, enabling delicate tissue dissection and micro-suturing in deep, confined anatomical spaces.',
      hi: '7 डिग्री ऑफ फ्रीडम वाले माइक्रो-रिस्ट सर्जिकल उपकरण, जो तंग आंतरिक अंगों में संवेदनशील नसों और ऊतकों को बचाते हुए अत्यधिक सूक्ष्म चीरे लगाने में सक्षम हैं।',
    },
    specs: specList(
      [
        '7 Degrees of Freedom rotational dexterity',
        'Sub-millimeter nerve & vessel sparing',
        'Micro-bipolar & vessel sealing integration',
        'Minimally invasive keyhole puncture access',
      ],
      [
        '7 डिग्री ऑफ फ्रीडम रोटेशनल लचीलापन',
        'सब-मिलीमीटर तंत्रिका एवं रक्त वाहिका सुरक्षा',
        'माइक्रो-बाइपोलर वेसल सीलिंग तकनीक',
        'न्यूनतम चीरे वाले कीहोल पंक्चर उपकरण',
      ],
    ),
  },
  {
    preset: 'ot-suite',
    tag: { en: 'Modular OT', hi: 'मॉड्यूलर ओटी' },
    name: { en: 'Sterile Modular Surgical Environment', hi: 'स्टेरिल मॉड्यूलर सर्जिकल सुइट' },
    description: {
      en: 'Ultra-clean positive pressure surgical theatre with anti-bacterial seamless cladding, motorized multi-axis surgical table, and advanced anesthesia workstations.',
      hi: 'अल्ट्रा-क्लीन पॉजिटिव प्रेशर सर्जिकल थिएटर, जिसमें एंटी-बैक्टीरियल सीमलेस दीवारें, मोटराइज्ड मल्टी-एक्सिस सर्जिकल टेबल और आधुनिक एनेस्थीसिया वर्कस्टेशन शामिल हैं।',
    },
    specs: specList(
      [
        'Positive pressure laminar sterile airflow',
        'Motorized multi-axis radiolucent surgical table',
        'Integrated advanced anesthesia delivery system',
        'Shadowless LED operating surgical illuminators',
      ],
      [
        'पॉजिटिव प्रेशर लैमिनार स्टेराइल एयरफ्लो',
        'मोटराइज्ड मल्टी-एक्सिस सर्जिकल टेबल',
        'उन्नत एनेस्थीसिया डिलीवरी सिस्टम',
        'शैडोलेस एलईडी सर्जिकल ऑपरेटिंग लाइट्स',
      ],
    ),
  },
]

// Built-in heading + machines per key (matches SPECIALITY_EQUIPMENT_KEYS in server site.model.js)
export const SPECIALITY_EQUIPMENT_CONFIG = {
  default: {
    key: 'default',
    title: 'Default (shared equipment)',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Technology &', hi: 'अत्याधुनिक तकनीक एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our surgical suites are powered by world-class precision machines, ensuring ultra-clear visualization and surgical excellence.',
      hi: 'एजाज क्लिनिक में, प्रत्येक प्रक्रिया विश्व स्तरीय उन्नत सर्जिकल मशीनों और सटीक इमेजिंग सिस्टम द्वारा संचालित होती है।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  laparoscopic: {
    key: 'laparoscopic',
    title: 'Laparoscopic surgery',
    ownBuiltInMachines: true,
    titlePrefix: { en: 'Advanced Technology &', hi: 'अत्याधुनिक तकनीक एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our laparoscopic surgical suites are powered by world-class precision machines, ensuring ultra-clear visualization and surgical excellence.',
      hi: 'एजाज क्लिनिक में, प्रत्येक लैप्रोस्कोपिक प्रक्रिया विश्व स्तरीय उन्नत सर्जिकल मशीनों और सटीक इमेजिंग सिस्टम द्वारा संचालित होती है।',
    },
    machines: BUILT_IN_LAPAROSCOPIC_MACHINES,
  },
  roboticSurgery: {
    key: 'roboticSurgery',
    title: 'Robotic surgery',
    ownBuiltInMachines: true,
    titlePrefix: { en: 'Advanced Robotic &', hi: 'उन्नत रोबोटिक एवं' },
    titleHighlight: { en: 'Surgical Technology', hi: 'सर्जिकल तकनीक' },
    description: {
      en: 'At Ejaz Clinic, Patna – Advanced Robotic & Laparoscopic Surgery Centre, our robotic suites integrate 3D high-magnification stereovision, ergonomic surgeon master consoles, and multi-articulated patient-side robotic arms.',
      hi: 'एजाज क्लिनिक एवं एडवांस्ड सर्जिकल हॉस्पिटल में हमारे रोबोटिक सुइट्स 3D हाई-मैग्निफिकेशन स्टीरियोविज़न, एर्गोनोमिक सर्जन कंसोल और मल्टी-आर्टिकुलेटेड रोबोटिक भुजाओं से सुसज्जित हैं।',
    },
    machines: BUILT_IN_ROBOTIC_MACHINES,
  },
  cancer: {
    key: 'cancer',
    title: 'Cancer surgery',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Onco-Surgical &', hi: 'उन्नत ऑन्को-सर्जिकल एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, cancer surgery suites are backed by high-precision modular towers, digital fluoroscopy, and real-time radiologic guidance for complete tumor clearance.',
      hi: 'एजाज क्लिनिक में, कैंसर सर्जरी सुइट उच्च-सटीक मॉड्यूलर टावर, डिजिटल फ्लोरोस्कोपी और पूर्ण ट्यूमर क्लीयरेंस के लिए वास्तविक समय मार्गदर्शन से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  hernia: {
    key: 'hernia',
    title: 'Hernia',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Laparo-Surgical &', hi: 'उन्नत लैपरो-सर्जिकल एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, hernia surgery suites feature modular 4K endoscopy towers, digital fluoroscopic units, and specialized mesh fixation instruments for lifelong structural repair.',
      hi: 'एजाज क्लिनिक में, हर्निया सर्जरी सुइट 4K एंडोस्कोपी टावर, डिजिटल फ्लोरोस्कोपिक यूनिट और आजीवन संरचनात्मक मरम्मत के लिए विशेष उपकरणों से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  orthopaedics: {
    key: 'orthopaedics',
    title: 'Orthopaedics',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Ortho-Surgical &', hi: 'उन्नत ऑर्थो-सर्जिकल एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our orthopaedic operating theaters are equipped with digital fluoroscopy C-arms, HD arthroscopy towers, and specialized surgical positioning tables.',
      hi: 'एजाज क्लिनिक में, हमारे ऑर्थोपेडिक ऑपरेशन थिएटर डिजिटल फ्लोरोस्कोपी सी-आर्म, एचडी आर्थ्रोस्कोपी टावर और विशेष सर्जिकल टेबल से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  generalSurgery: {
    key: 'generalSurgery',
    title: 'General surgery',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Surgical Suites &', hi: 'उन्नत सर्जिकल सुइट्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, general surgical procedures are supported by modular operating theatres, digital C-arm fluoroscopy, and specialized surgical energy platforms.',
      hi: 'एजाज क्लिनिक में, सामान्य सर्जिकल प्रक्रियाएं मॉड्यूलर ऑपरेशन थिएटर, डिजिटल सी-आर्म फ्लोरोस्कोपी और उन्नत सर्जिकल एनर्जी प्लेटफॉर्म द्वारा समर्थित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  gastrointestinal: {
    key: 'gastrointestinal',
    title: 'Gastrointestinal',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced GI Surgical &', hi: 'उन्नत जीआई सर्जिकल एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, gastrointestinal surgical theaters are supported by 4K laparoscopic endoscopy stacks, digital fluoroscopic units, and ultrasonic energy dissection systems.',
      hi: 'एजाज क्लिनिक में, गैस्ट्रोइंटेस्टाइनल सर्जिकल थिएटर 4K लेप्रोस्कोपिक एंडोस्कोपी स्टैक, डिजिटल फ्लोरोस्कोपिक यूनिट और अल्ट्रासोनिक एनर्जी सिस्टम द्वारा संचालित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  anaesthesia: {
    key: 'anaesthesia',
    title: 'Anaesthesia',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Anaesthesia Suites &', hi: 'उन्नत एनेस्थीसिया सुइट्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, anaesthesia operating suites and critical care units are powered by digital ventilator workstations, multi-gas analyzers, and real-time hemodynamic monitors.',
      hi: 'एजाज क्लिनिक में, एनेस्थीसिया ऑपरेटिंग सुइट और क्रिटिकल केयर यूनिट डिजिटल वेंटिलेटर वर्कस्टेशन, मल्टी-गैस एनालाइज़र और रीयल-टाइम मॉनिटर द्वारा संचालित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  plasticSurgery: {
    key: 'plasticSurgery',
    title: 'Plastic surgery',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Modern Plastic Surgery Theatres &', hi: 'आधुनिक प्लास्टिक सर्जरी थिएटर्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our dedicated cosmetic and reconstructive theaters are equipped with high-precision microsurgical microscopes, ultrasonic liposuction, specialized electrocautery, and advanced sterile monitoring suites.',
      hi: 'एजाज क्लिनिक में, हमारे समर्पित कॉस्मेटिक और पुनर्निर्माण ऑपरेशन थिएटर उच्च-सटीक माइक्रोसर्जिकल माइक्रोस्कोप, अल्ट्रासोनिक लाइपोसुक्शन और उन्नत स्टेराइल मॉनिटरिंग सुइट्स से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  urology: {
    key: 'urology',
    title: 'Urology',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Modern Endourology Suites &', hi: 'आधुनिक एंडोयूरोलॉजी सुइट्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our dedicated urology operating theatres are equipped with high-power Holmium lasers, flexible digital video ureteroscopes, HD C-arm fluoroscopy, and advanced bipolar resectoscopes.',
      hi: 'एजाज क्लिनिक में, हमारे समर्पित यूरोलॉजी ऑपरेशन थिएटर उच्च-शक्ति होल्मियम लेजर, फ्लेक्सिबल डिजिटल वीडियो यूरेट्रोस्कोप, एचडी सी-आर्म फ्लोरोस्कोपी और बाइपोलर रिसेक्टोस्कोप से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  generalInternal: {
    key: 'generalInternal',
    title: 'General & internal medicine',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Advanced Diagnostic Suites &', hi: 'उन्नत डायग्नोस्टिक सुइट्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our Internal Medicine center is backed by high-precision automated laboratory analyzers, digital ECG, 24/7 multiparameter patient monitoring, and bedside ultrasonography.',
      hi: 'एजाज क्लिनिक में, हमारा इंटरनल मेडिसिन केंद्र उच्च-सटीक स्वचालित प्रयोगशाला विश्लेषक, डिजिटल ईसीजी, 24/7 मल्टीपैरामीटर मॉनिटर और बेडसाइड अल्ट्रासोनोग्राफी द्वारा समर्थित है।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
  gynaecology: {
    key: 'gynaecology',
    title: 'Gynaecology',
    ownBuiltInMachines: false,
    titlePrefix: { en: 'Modern Maternity Suites &', hi: 'आधुनिक प्रसूति सुइट्स एवं' },
    titleHighlight: { en: 'Equipment We Use', hi: 'उपकरण' },
    description: {
      en: 'At Ejaz Clinic, our maternity and gynaecology suites are equipped with computerized fetal monitors, 4D ultrasound, endoscopic visualization towers, and specialized neonatal warmers.',
      hi: 'एजाज क्लिनिक में, हमारे मातृत्व और स्त्री रोग सुइट्स कम्प्यूटरीकृत फीटल मॉनिटर, 4D अल्ट्रासाउंड, एंडोस्कोपिक विज़ुअलाइज़ेशन टावर और समर्पित नवजात वार्मर से सुसज्जित हैं।',
    },
    machines: BUILT_IN_DEFAULT_MACHINES,
  },
}

export const SPECIALITY_EQUIPMENT_PAGES = Object.values(SPECIALITY_EQUIPMENT_CONFIG).filter((p) => p.key !== 'default')

// Pages where the admin hid the section ('all' = every page). The server has no field for this, so the
// list is kept in the shared `default` entry's description, which the website never displays.
const HIDDEN_PREFIX = 'hidden:'

export function hiddenEquipmentPages(settings) {
  const value = settings?.specialityEquipment?.default?.description?.en || ''
  return value.startsWith(HIDDEN_PREFIX) ? value.slice(HIDDEN_PREFIX.length).split(',').filter(Boolean) : []
}

export const hiddenPagesField = (pages) => (pages.length ? { en: HIDDEN_PREFIX + pages.join(','), hi: '' } : {})
