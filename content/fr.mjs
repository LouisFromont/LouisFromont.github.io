export const french = {
  profile: {
    specialization: 'Automatique et systèmes cyber-physiques',
    specializationAreas: 'Mécatronique, génie mécanique et robotique',
    role: 'Élève ingénieur en dernière année à IMT Atlantique',
    intro: 'Je travaille sur la robotique et les systèmes autonomes, avec un intérêt particulier pour la commande et sa mise en œuvre sur des systèmes embarqués.',
    availability: 'Stage de 6 mois dès avril 2027',
    mobility: 'Recherche en France et à l’international',
    description: 'Louis Fromont, élève ingénieur en dernière année à IMT Atlantique. Robotique, systèmes autonomes, automatique et systèmes embarqués. Disponible en avril 2027.',
    languages: ['Français et anglais · bilingue', 'Espagnol · professionnel'],
    about: [
      'Je suis en dernière année à IMT Atlantique, dans la spécialisation Automatique et systèmes cyber-physiques (ASCy). Je travaille sur la modélisation, le traitement de données de capteurs et l’intégration d’actionneurs et de matériel embarqué dans des prototypes.',
      'J’ai la double nationalité française et américaine et des expériences internationales en France, aux États-Unis, en Uruguay et au Pérou. J’ai effectué un échange universitaire à Montevideo et un stage dans un laboratoire de robotique à Lima.',
    ],
    involvement: 'À IMT Atlantique, je suis président du club de tennis, coprésident du club de football et membre du BDE. J’ai organisé un tournoi universitaire de tennis et géré son budget, son planning et sa logistique.',
    hobbies: [
      ['Football', 'Je joue dans l’équipe d’IMT Atlantique.'],
      ['Tennis', 'Classé 15/1.'],
      ['Autres', 'Course à pied, natation, randonnée, échecs et voyage en sac à dos.'],
      ['Centres d’intérêt techniques', 'Robotique, biomécanique et nouvelles technologies.'],
    ],
  },
  experience: {
    'Pontificia Universidad Católica del Perú': {
      role: 'Stage en ingénierie robotique',
      location: 'Lima, Pérou',
      period: 'Avr. – juil. 2026',
      description: 'Simulateur robotisé de marche à trois degrés de liberté, développé par le laboratoire de biomécanique et de robotique appliquée pour réaliser des essais répétables sur des prothèses transtibiales.',
      contributions: [
        'J’ai assemblé les composants mécaniques et intégré les capteurs et les actionneurs au prototype.',
        'J’ai testé la commande des moteurs pas à pas sur ESP32 lors de la validation du prototype et conçu un boîtier électronique sur mesure sous Autodesk Inventor.',
        'J’ai rédigé une revue de littérature comparant les essais sur banc, la simulation numérique et les essais avec matériel dans la boucle pour évaluer des prothèses.',
      ],
      tools: ['ESP32', 'Intégration de capteurs', 'Autodesk Inventor'],
      documents: [{ src: 'media/pucp/gait-simulators-state-of-the-art.pdf', title: 'Lire l’état de l’art complet (en anglais)', lang: 'en' }],
    },
    'Bouygues Telecom': {
      role: 'Stage en ingénierie des données',
      period: 'Sept. 2025 – mars 2026',
      description: 'J’ai participé à la migration de traitements de données de Teradata vers Google BigQuery. Mon rôle était de vérifier que les nouveaux traitements donnaient les mêmes résultats que les anciens.',
      contributions: [
        'J’ai adapté les requêtes SQL à BigQuery, puis développé et testé les chaînes de traitement dans Arcane, l’outil ETL de l’équipe.',
        'En cas d’écart, j’examinais chaque étape du traitement pour isoler la transformation en cause. Je la corrigeais, puis je relançais les tests.',
        'J’ai documenté les traitements pour l’équipe et suivi les modifications du code avec Git.',
      ],
      example: {
        title: 'Pourquoi le nombre de lignes ne suffit-il pas ?',
        caption: 'Exemple de contrôle sur des numéros de commande fictifs',
        explanation: 'Les deux tables comptent quatre lignes. En comptant les occurrences de chaque numéro, on repère un doublon dans BigQuery (A102) et une commande manquante (A103).',
      },
    },
    'Corderie Clément': {
      role: 'Opérateur sur machines',
      period: 'Été 2024',
      description: 'J’ai conduit des machines en atelier de production industrielle.',
    },
  },
  education: {
    'IMT Atlantique': {
      degree: 'Diplôme d’ingénieur de niveau master',
      description: 'Automatique et systèmes cyber-physiques (ASCy). Commande d’état et commande optimale, filtrage de Kalman, dynamique des systèmes, traitement du signal, C/C++ et systèmes embarqués.',
    },
    'Universidad de la República': {
      degree: 'Échange universitaire · Montevideo, Uruguay',
      period: 'Mars – août 2025',
      description: 'Mécanique appliquée et cybersécurité.',
    },
    'Institut Sainte-Marie': {
      degree: 'Classes préparatoires scientifiques (PC) · Antony, France',
      description: 'Mathématiques, physique et chimie.',
    },
  },
  skills: {
    Programming: ['Programmation', 'Python, C, C++, MATLAB, SQL'],
    'Control & estimation': ['Commande et estimation', 'Modélisation d’état, commande par retour d’état, placement de pôles, commande optimale, filtrage de Kalman, dynamique des systèmes'],
    Robotics: ['Robotique', 'Localisation, traitement des données de capteurs, intégration d’actionneurs, capture de mouvement, ROS'],
    'Embedded systems': ['Systèmes embarqués', 'Raspberry Pi, ESP32, GPIO, commande moteur'],
    'Software engineering': ['Génie logiciel', 'Git, Linux, tests unitaires automatisés, débogage, développement assisté par IA'],
    'Engineering tools': ['Outils d’ingénierie', 'MATLAB/Simulink, Autodesk Inventor, OptiTrack, BigQuery'],
  },
  projects: {
    'driver-assistance-demonstrator': {
      title: 'Démonstrateur robotisé d’assistance à la conduite',
      field: 'Robotique et capture de mouvement',
      context: 'Projet de fin d’études en équipe · IMT Atlantique',
      status: 'En cours',
      summary: 'Un démonstrateur d’assistance à la conduite qui s’appuie sur 12 caméras OptiTrack pour reconstruire le tracé du circuit et préparer l’intégration sous MATLAB/Simulink.',
      tools: ['OptiTrack', 'MATLAB/Simulink', 'Filtrage de trajectoires'],
      schematic: ['OptiTrack', 'Données de position', 'Filtrage de trajectoires', 'MATLAB/Simulink'],
      sections: [
        ['Objectif du projet', 'Notre équipe de trois développe un démonstrateur d’assistance à la conduite sur un circuit expérimental. Un système OptiTrack à 12 caméras permet d’acquérir les données de position.'],
        ['OptiTrack et cartographie du circuit', 'J’ai mis en place le système OptiTrack et comparé un export de pose du corps rigide à un export des positions individuelles des marqueurs. Le premier perd des portions entières du parcours. Les marqueurs couvrent l’essentiel du circuit, ce qui m’a permis de reconstruire son tracé dans le plan XZ.'],
        ['Prochaine étape', 'J’intègre le véhicule et l’architecture de commande sous MATLAB/Simulink. L’intégration de ROS est prévue.'],
      ],
      mediaTitle: 'Détails du traitement OptiTrack',
      results: [
        'J’ai reconstruit un tracé de référence continu dans le plan XZ à partir de mesures de marqueurs incomplètes. Le résultat décrit la géométrie du circuit pour la suite du travail sous Simulink.',
        'Le tracé de référence décrit la forme du circuit. Les interruptions dans l’acquisition limitent les conclusions qu’on peut tirer sur le mouvement du véhicule au cours du temps.',
      ],
    },
    'football-stat-tracker': {
      field: 'Traitement des données de capteurs',
      context: 'Projet personnel',
      status: 'En cours',
      summary: 'Une chaîne Python pour nettoyer les données IMU et GNSS, estimer des métriques de mouvement et étudier l’effet du signal et des seuils sur la détection des sprints.',
      tools: ['Python', 'IMU et GNSS', 'Tests unitaires'],
      schematic: ['IMU + GNSS', 'Alignement temporel', 'Interpolation', 'Contrôle qualité'],
      sections: [
        ['Objectif du projet', 'J’explore ce que les mesures IMU et GNSS peuvent apporter à l’analyse des mouvements au football.'],
        ['Chaîne de traitement', 'J’ai développé une chaîne Python pour importer les mesures IMU et GNSS, les structurer, les aligner dans le temps et contrôler leur qualité. Elle distingue les horodatages répétés des intervalles sans mesure. Les tests automatisés couvrent notamment les interruptions de mesure et les événements en bordure d’enregistrement.'],
        ['Détection des sprints', 'Le détecteur utilise des seuils de vitesse distincts pour l’entrée et la sortie, une durée minimale au-dessus du seuil d’entrée et une tolérance aux brèves baisses de vitesse. J’ai comparé quatre signaux de vitesse et 36 définitions sur neuf enregistrements SoccerMon.'],
      ],
      results: [
        'Le réglage de référence a détecté 14 événements. Avec le même signal de vitesse capteur lissé sur 0,2 seconde, la variation de la définition du sprint fait passer le total de 2 à 87 événements sur les neuf enregistrements.',
        'Les données utilisées ne comportent ni sprints annotés ni vitesse de référence indépendante. Les plages mesurent la sensibilité aux réglages.',
      ],
      documents: [{ src: 'media/football-stat-tracker/football-stat-tracker-results-fr.pdf', title: 'Sensibilité de la détection des sprints', lang: 'fr' }],
    },
    rasfloppy: {
      field: 'Systèmes embarqués',
      context: 'Projet collaboratif',
      summary: 'Un Raspberry Pi joue des notes avec un lecteur de disquettes en associant la commande d’un moteur pas à pas par GPIO et un parseur MIDI en C++.',
      schematic: ['Octets MIDI', 'Parseur C++', 'Signaux GPIO', 'Moteur pas à pas'],
      sections: [
        ['Objectif du projet', 'Notre équipe a utilisé un Raspberry Pi pour piloter le moteur pas à pas d’un lecteur de disquettes via GPIO. La fréquence des pas détermine les notes jouées.'],
        ['Lecture MIDI en C++', 'J’ai implémenté en C++ la lecture des en-têtes MIDI en ordre big-endian et le décodage des durées entre événements, encodées sur un nombre variable d’octets. J’ai débogué le parseur sous Linux.'],
      ],
    },
    'state-space-control': {
      title: 'Commande d’état d’un système électromécanique',
      field: 'Automatique',
      context: 'Projet académique',
      summary: 'Une étude sous MATLAB/Simulink de la dynamique d’un moteur à courant continu, du retour d’état, du placement de pôles et du rejet de perturbations.',
      tools: ['MATLAB/Simulink', 'Retour d’état', 'Placement de pôles'],
      schematic: ['Modèle du moteur CC', 'Modèle d’état', 'Placement de pôles', 'Retour d’état'],
      sections: [
        ['Modélisation du système', 'J’ai modélisé un moteur à courant continu sous MATLAB/Simulink avec le couple et la vitesse angulaire comme variables d’état et la vitesse comme sortie mesurée. J’ai vérifié le rang des matrices de commandabilité et d’observabilité.'],
        ['Synthèse de la commande', 'J’ai calculé le gain de retour d’état par placement de pôles, vérifié les pôles en boucle fermée et calculé un gain de précommande pour le suivi de consigne. J’ai ensuite étudié le rejet de perturbations en simulation.'],
      ],
    },
  },
};
