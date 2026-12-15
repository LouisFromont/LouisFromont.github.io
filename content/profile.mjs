const specialization = 'Automatics and Cyber-Physical Systems';

export const profile = {
  name: 'Louis Fromont',
  specialization,
  specializationAreas: 'Mechatronics, mechanical engineering and robotics',
  role: 'Final-year engineering student at IMT Atlantique',
  intro: 'I work on robotics and autonomous systems, with a focus on mechatronics and embedded implementation.',
  availability: '6-month internship from April 2027',
  mobility: 'Open to international opportunities',
  email: 'louisfromont3@gmail.com',
  linkedin: 'https://linkedin.com/in/louis-fromont-6082182a1',
  github: 'https://github.com/LouisFromont',
  siteUrl: 'https://louisfromont.github.io/',
  description: `Louis Fromont, final-year engineering student in ${specialization}. Robotics, autonomous systems and embedded engineering. Available from April 2027.`,
  resumes: {
    en: 'media/louis-fromont-resume-en.pdf',
    fr: 'media/louis-fromont-resume-fr.pdf',
  },
  languages: ['French & English · bilingual', 'Spanish · professional'],
  about: [
    `I’m in my final year at IMT Atlantique, specializing in ${specialization} (ASCy). My work spans modelling, sensor data processing and bringing actuators and embedded hardware into working prototypes.`,
    'I’m a French and American citizen with international experience in France, the United States, Uruguay and Peru. My studies included an exchange in Montevideo, and I interned in a robotics lab in Lima.',
  ],
  heroPhoto: {
    type: 'image', src: 'media/profile-portrait.jpg', width: 373, height: 480,
    alt: 'Portrait of Louis Fromont',
    fr: { alt: 'Portrait de Louis Fromont' },
  },
  involvement: 'At IMT Atlantique, I serve as tennis club president, football club co-president and a member of the student union. I organized a university tennis tournament, managing its budget, schedule and logistics.',
  hobbies: [
    ['Football', 'I play for the IMT Atlantique football team.'],
    ['Tennis', 'Ranked 15/1 in the French system.'],
    ['Other', 'Running, swimming, hiking, chess and backpacking.'],
    ['Technical interests', 'Robotics, biomechanics and emerging technologies.'],
  ],
  hobbyPhotos: [
    {
      type: 'image', src: 'media/imt-football-match.jpg', width: 1056, height: 658,
      alt: 'IMT Atlantique player in blue about to strike the ball, between two opponents in red.',
      caption: 'Playing for IMT Atlantique Brest.',
      fr: {
        alt: 'Un joueur d’IMT Atlantique en bleu s’apprête à frapper le ballon entre deux adversaires en rouge.',
        caption: 'En match avec IMT Atlantique Brest.',
      },
    },
    {
      type: 'image', src: 'media/imt-football-team.jpg', width: 1056, height: 655,
      alt: 'The IMT Atlantique football team posing together on the pitch.',
      caption: 'The IMT Atlantique football team.',
      fr: {
        alt: 'L’équipe de football d’IMT Atlantique pose sur le terrain.',
        caption: 'L’équipe de football d’IMT Atlantique.',
      },
    },
  ],
};

export const experience = [
  {
    id: 'pucp',
    role: 'Robotics Engineering Intern',
    organization: 'Pontificia Universidad Católica del Perú',
    location: 'Lima, Peru',
    period: 'Apr – Jul 2026',
    description: 'Three-degree-of-freedom robotic gait simulator for repeatable bench tests of below-knee prostheses, developed by the Biomechanics and Applied Robotics Research Laboratory.',
    contributions: [
      'Assembled mechanical components and integrated sensors and actuators into the prototype.',
      'Tested stepper motor control on an ESP32 during prototype validation and designed a custom electronics enclosure in Autodesk Inventor.',
      'Wrote a literature review comparing bench tests, numerical simulation and hardware-in-the-loop methods for evaluating prostheses.',
    ],
    tools: ['ESP32', 'Sensor integration', 'Autodesk Inventor'],
    media: [
      {
        type: 'image', src: 'media/pucp-gait-simulator.jpg', width: 440, height: 491,
        alt: 'Robotic gait simulator with a red frame, vertical guide rails and a wired control cabinet.',
        caption: 'Robotic gait simulator in the PUCP laboratory.',
        fr: {
          alt: 'Simulateur robotisé de marche avec un châssis rouge, des rails de guidage verticaux et une armoire de commande câblée.',
          caption: 'Simulateur robotisé de marche dans le laboratoire de la PUCP.',
        },
      },
      {
        type: 'image', src: 'media/pucp-printed-enclosure.jpg', width: 1000, height: 563,
        alt: 'Open purple electronics enclosure with a red push button and a cable gland.',
        caption: 'Electronics enclosure designed in Autodesk Inventor, one of the parts 3D-printed during the internship.',
        fr: {
          alt: 'Boîtier électronique violet ouvert avec un bouton-poussoir rouge et un presse-étoupe.',
          caption: 'Boîtier électronique conçu sous Autodesk Inventor, l’une des pièces imprimées en 3D pendant le stage.',
        },
      },
    ],
    documents: [{ src: 'media/pucp/gait-simulators-state-of-the-art.pdf', title: 'Read the full state-of-the-art review', lang: 'en' }],
  },
  {
    id: 'bouygues-telecom',
    role: 'Data Engineering Intern',
    organization: 'Bouygues Telecom',
    location: 'Vélizy-Villacoublay, France',
    period: 'Sep 2025 – Mar 2026',
    description: 'I helped migrate data pipelines from Teradata to Google BigQuery. My job was to check that the new pipelines produced the same results as the originals.',
    contributions: [
      'I adapted SQL queries for BigQuery and tested the workflows I built in Arcane, the team’s ETL tool.',
      'When results differed, I traced the discrepancy back through the transformations, corrected the logic and ran the tests again.',
      'I documented the pipelines for the team and tracked code changes in Git.',
    ],
    tools: ['SQL', 'Teradata', 'Google BigQuery', 'Arcane ETL', 'Git'],
    example: {
      title: 'Why counting rows can miss an error',
      caption: 'Illustrative check using fictional order IDs',
      rows: [
        ['Teradata', 'A101', 'A102', 'A103', 'A104'],
        ['BigQuery', 'A101', 'A102', 'A102', 'A104'],
      ],
      explanation: 'Both tables have four rows. Counting occurrences of each ID reveals that A102 appears twice in BigQuery and A103 is missing.',
    },
    media: [],
  },
  {
    role: 'Machine Operator',
    organization: 'Corderie Clément',
    location: 'Bagneux, France',
    period: 'Summer 2024',
    description: 'Operated machinery on the production floor.',
    tools: [],
    media: [],
  },
];

export const education = [
  {
    institution: 'IMT Atlantique',
    degree: 'Master’s-level engineering degree',
    period: '2023 – 2027',
    description: `${specialization} (ASCy). Coursework in state-space and optimal control, Kalman filtering, system dynamics, signal processing, C/C++ and embedded systems.`,
  },
  {
    institution: 'Universidad de la República',
    degree: 'Academic exchange · Montevideo, Uruguay',
    period: 'Mar – Aug 2025',
    description: 'Applied mechanics and cybersecurity.',
  },
  {
    institution: 'Institut Sainte-Marie',
    degree: 'Scientific preparatory classes (PC) · Antony, France',
    period: '2021 – 2023',
    description: 'Mathematics, physics and chemistry.',
  },
];

export const skills = [
  ['Programming', 'Python, C, C++, MATLAB, SQL'],
  ['Control & estimation', 'State-space modelling, feedback control, pole placement, optimal control, Kalman filtering, system dynamics'],
  ['Robotics', 'Localization, sensor processing, actuator integration, motion capture, ROS'],
  ['Embedded systems', 'Raspberry Pi, ESP32, GPIO, motor control'],
  ['Software engineering', 'Git, Linux, automated unit testing, debugging, AI-assisted development'],
  ['Engineering tools', 'MATLAB/Simulink, Autodesk Inventor, OptiTrack, BigQuery'],
];
