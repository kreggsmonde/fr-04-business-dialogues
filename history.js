// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Navigating the 'No': Mastering Constructive Refusals in High-Stakes Deals",
    "date": "2026-10-16T03:48:14.882148",
    "duration_sec": 1387.78,
    "duration_min": 23.13,
    "video_file": "podcast_ep1_20261016_032704.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "L'Art de la Persuasion Silencieuse : Influencer sans Imposer en Français Professionnel",
    "date": "2026-10-17T11:54:37.689367",
    "duration_sec": 1213.94,
    "duration_min": 20.23,
    "video_file": "podcast_ep2_20261017_113824.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "L'Art de la Réclamation Stratégique : Obtenir Gain de Cause avec Tact et Efficacité",
    "date": "2026-10-18T05:43:27.955934",
    "duration_sec": 1243.44,
    "duration_min": 20.72,
    "video_file": "podcast_ep3_20261018_052541.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Le Fil d'Ariane Professionnel : Guider les Conversations Difficiles sans Perdre le Nord",
    "date": "2026-10-19T06:03:49.576861",
    "duration_sec": 1266.26,
    "duration_min": 21.1,
    "video_file": "podcast_ep4_20261019_054309.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "L'Art de la Réponse Nuancée : Réagir avec Savoir-Faire aux Critiques Inattendues",
    "date": "2026-10-20T06:00:37.920954",
    "duration_sec": 1212.86,
    "duration_min": 20.21,
    "video_file": "podcast_ep5_20261020_054024.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 6,
    "topic": "L'Accord Tacite : Décrypter et Utiliser les Signaux Non-Verbaux en Négociation",
    "date": "2026-10-21T06:04:28.429953",
    "duration_sec": 1320.93,
    "duration_min": 22.02,
    "video_file": "podcast_ep6_20261021_054251.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Le Pont des Compromis : Bâtir le Consensus dans les Désaccords Complexes",
    "date": "2026-10-22T06:07:48.584007",
    "duration_sec": 1275.34,
    "duration_min": 21.26,
    "video_file": "podcast_ep7_20261022_054533.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 8,
    "topic": "Le Diligenter Discret : Anticiper et Gérer les Risques Cachés en Affaires Internationales",
    "date": "2026-10-23T06:01:26.569218",
    "duration_sec": 1284.79,
    "duration_min": 21.41,
    "video_file": "podcast_ep8_20261023_054410.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Le Cadre Invisible : Maîtriser les Attentes Implicites pour une Collaboration Réussie",
    "date": "2026-10-24T05:43:51.731852",
    "duration_sec": 1187.26,
    "duration_min": 19.79,
    "video_file": "podcast_ep9_20261024_052311.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "La Symphonie de la Rétroaction : Diriger avec Grace et Précision",
    "date": "2026-10-25T05:55:07.022465",
    "duration_sec": 1351.51,
    "duration_min": 22.53,
    "video_file": "podcast_ep10_20261025_054030.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 11,
    "topic": "L'Art de la Délégation Stratégique : Amplifier votre Impact sans Diluer votre Contrôle",
    "date": "2026-10-26T06:09:59.466742",
    "duration_sec": 1351.78,
    "duration_min": 22.53,
    "video_file": "podcast_ep11_20261026_054644.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "La Danse des Altérations : Naviguer les Changements de Projet avec Agilité et Diplomatie",
    "date": "2026-10-27T06:21:09.031743",
    "duration_sec": 1242.05,
    "duration_min": 20.7,
    "video_file": "podcast_ep12_20261027_055903.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 13,
    "topic": "L'Art de la Déclinaison Élégante : Dire Non avec Impact et Préserver les Relations",
    "date": "2026-10-29T07:05:20.692524",
    "duration_sec": 1178.76,
    "duration_min": 19.65,
    "video_file": "podcast_ep13_20261029_064529.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 14,
    "topic": "L'Art de l'Influence Subtile : Orienter les Décisions sans Exercer de Pression Directe",
    "date": "2026-10-30T07:06:05.967733",
    "duration_sec": 1189.97,
    "duration_min": 19.83,
    "video_file": "podcast_ep14_20261030_064751.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "L'Art de la Proposition Audacieuse : Transformer les Idées en Actions Concrètes en Français",
    "date": "2026-10-31T06:54:24.045771",
    "duration_sec": 1158.36,
    "duration_min": 19.31,
    "video_file": "podcast_ep15_20261031_063719.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Le Langage de l'Équité : Répartir les Tâches et les Responsabilités avec Justice et Transparence",
    "date": "2026-11-01T07:20:44.006062",
    "duration_sec": 1169.18,
    "duration_min": 19.49,
    "video_file": "podcast_ep16_20261101_070745.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 17,
    "topic": "L'Art de la Convergence : Transformer les Opinions Divergentes en Stratégies Unifiées",
    "date": "2026-11-02T07:26:37.833429",
    "duration_sec": 1113.36,
    "duration_min": 18.56,
    "video_file": "podcast_ep17_20261102_071249.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "L'Art de la Réassurance Stratégique : Instaurer la Confiance dans les Moments de Crise",
    "date": "2026-11-03T07:48:50.684377",
    "duration_sec": 1198.7,
    "duration_min": 19.98,
    "video_file": "podcast_ep18_20261103_073248.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 19,
    "topic": "L'Art de la Micro-Négociation : Gagner du Terrain sur les Petits Détails Qui Font la Différence",
    "date": "2026-11-04T07:31:05.898181",
    "duration_sec": 1219.87,
    "duration_min": 20.33,
    "video_file": "podcast_ep19_20261104_071525.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "L'Art de l'Écho Stratégique : Amplifier son Message sans Écraser l'Autre",
    "date": "2026-11-05T08:01:42.144612",
    "duration_sec": 1235.64,
    "duration_min": 20.59,
    "video_file": "podcast_ep20_20261105_074236.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 21,
    "topic": "L'Art du Recadrage Positif : Transformer les Obstacles en Opportunités Stratégiques",
    "date": "2026-11-06T07:57:40.932001",
    "duration_sec": 1207.22,
    "duration_min": 20.12,
    "video_file": "podcast_ep21_20261106_073901.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "L'Art de la Clarté Radicale : Communiquer ses Attentes sans Blesser",
    "date": "2026-11-07T07:05:26.396112",
    "duration_sec": 1153.97,
    "duration_min": 19.23,
    "video_file": "podcast_ep22_20261107_065015.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "L'Art de l'Équilibre Subtil : Négocier sans Compromettre l'Intégrité",
    "date": "2026-11-08T07:13:34.386992",
    "duration_sec": 1168.15,
    "duration_min": 19.47,
    "video_file": "podcast_ep23_20261108_065525.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 24,
    "topic": "L'Art de l'Anticipation Stratégique : Déjouer les Obstacles Avant Qu'ils n'Apparaissent",
    "date": "2026-11-09T07:54:28.216419",
    "duration_sec": 1190.88,
    "duration_min": 19.85,
    "video_file": "podcast_ep24_20261109_073915.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "L'Art de l'Écoute Active Stratégique : Décoder les Silences et Révéler les Vérités Cachées",
    "date": "2026-11-10T08:18:14.972277",
    "duration_sec": 1149.45,
    "duration_min": 19.16,
    "video_file": "podcast_ep25_20261110_075938.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 26,
    "topic": "L'Art de l'Évaluation Nuancée : Décrypter les Performances au-delà des Chiffres",
    "date": "2026-11-11T07:44:24.443292",
    "duration_sec": 1140.45,
    "duration_min": 19.01,
    "video_file": "podcast_ep26_20261111_073029.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "L'Art du Verrouillage Stratégique : Sceller les Accords avec une Autorité Infaillible",
    "date": "2026-11-12T08:09:51.582988",
    "duration_sec": 1177.3,
    "duration_min": 19.62,
    "video_file": "podcast_ep27_20261112_075710.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 28,
    "topic": "L'Art de la Réplique Préparée : Anticiper et Maîtriser les Objections Inattendues en Français Exécutif",
    "date": "2026-11-13T07:50:02.917435",
    "duration_sec": 1134.65,
    "duration_min": 18.91,
    "video_file": "podcast_ep28_20261113_073605.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "L'Art de la Diplomatie Injectée : Naviguer les Conflits Latents avec Assurance et Précision",
    "date": "2026-11-14T07:38:46.687712",
    "duration_sec": 1189.15,
    "duration_min": 19.82,
    "video_file": "podcast_ep29_20261114_072032.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "L'Art de la Réception Constructive : Transformer le Feedback Délicat en Avantage Stratégique",
    "date": "2026-11-15T07:50:42.204275",
    "duration_sec": 1171.65,
    "duration_min": 19.53,
    "video_file": "podcast_ep30_20261115_073237.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "L'Art de l'Escalade Stratégique : Progresser Efficacement dans les Hierarchies Complexes",
    "date": "2026-11-16T07:54:04.569262",
    "duration_sec": 1194.07,
    "duration_min": 19.9,
    "video_file": "podcast_ep31_20261116_073918.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "L'Art de l'Alignement Stratégique : Synchroniser les Visions pour une Action Collective Imparable",
    "date": "2026-11-17T09:05:10.312531",
    "duration_sec": 1228.85,
    "duration_min": 20.48,
    "video_file": "podcast_ep32_20261117_084842.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 33,
    "topic": "The High-Stakes Negotiation Playbook",
    "date": "2026-11-18T08:31:45.892013",
    "duration_sec": 1178.13,
    "duration_min": 19.64,
    "video_file": "podcast_ep33_20261118_081259.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "L'Art du Contournement Stratégique : Naviguer les Blocages Organisationnels avec Assurance",
    "date": "2026-11-19T08:39:11.387698",
    "duration_sec": 1192.92,
    "duration_min": 19.88,
    "video_file": "podcast_ep34_20261119_082326.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 35,
    "topic": "L'Art de la Persuasion Douce : Influencer sans jamais Contraindre",
    "date": "2026-11-20T08:14:48.473151",
    "duration_sec": 1096.75,
    "duration_min": 18.28,
    "video_file": "podcast_ep35_20261120_080358.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Le Fil Invisible : Tisser des Connexions Stratégiques pour une Influence Durable",
    "date": "2026-11-21T08:19:20.360151",
    "duration_sec": 1236.65,
    "duration_min": 20.61,
    "video_file": "podcast_ep36_20261121_075828.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Le Cadran Diplomatique : Naviguer les Zones Grises de la Communication Internationale",
    "date": "2026-11-22T08:04:11.494994",
    "duration_sec": 1207.15,
    "duration_min": 20.12,
    "video_file": "podcast_ep37_20261122_074550.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 38,
    "topic": "L'Art de la Carte Blanche Stratégique : Déléguer l'Autonomie pour Libérer le Potentiel",
    "date": "2026-11-23T08:54:18.318118",
    "duration_sec": 1187.33,
    "duration_min": 19.79,
    "video_file": "podcast_ep38_20261123_083523.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "Le Rhétorique de l'Accord : L'Art de Structurer vos Argumentaires pour Convaincre en Français Exécutif",
    "date": "2026-11-24T10:55:49.633381",
    "duration_sec": 1183.17,
    "duration_min": 19.72,
    "video_file": "podcast_ep39_20261124_104048.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 40,
    "topic": "L'Art de la Concession Tactique : Savoir Céder pour Mieux Avancer en Terrain Concurrentiel",
    "date": "2026-11-25T09:51:29.414269",
    "duration_sec": 1182.12,
    "duration_min": 19.7,
    "video_file": "podcast_ep40_20261125_093211.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "Le Sablier Stratégique : Maîtriser le Temps dans les Négociations Cruciales",
    "date": "2026-11-26T09:27:47.553014",
    "duration_sec": 1221.38,
    "duration_min": 20.36,
    "video_file": "podcast_ep41_20261126_090941.mp4",
    "platform": "Facebook, YouTube"
  },
  {
    "episode": 42,
    "topic": "L'Équilibre du Pouvoir : Maîtriser la Dynamique des Relations Hiérarchiques en Français Exécutif",
    "date": "2026-11-27T09:43:55.180823",
    "duration_sec": 1175.59,
    "duration_min": 19.59,
    "video_file": "podcast_ep42_20261127_092557.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "L'Art de la Cartographie des Intérêts : Décoder les Motivations pour des Négociations Gagnant-Gagnant",
    "date": "2026-11-28T08:58:01.509679",
    "duration_sec": 1195.15,
    "duration_min": 19.92,
    "video_file": "podcast_ep43_20261128_084019.mp4",
    "platform": "None"
  },
  {
    "episode": 44,
    "topic": "Le Jeu des Nuances : Maîtriser l'Art de la Suggestion Discrète en Milieu Professionnel",
    "date": "2026-11-29T08:33:10.325827",
    "duration_sec": 1223.62,
    "duration_min": 20.39,
    "video_file": "podcast_ep44_20261129_081807.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 45,
    "topic": "L'Art de la Dissuasion Subtile : Sécuriser ses Objectifs sans Escalade",
    "date": "2026-11-30T09:44:37.586520",
    "duration_sec": 1187.13,
    "duration_min": 19.79,
    "video_file": "podcast_ep45_20261130_092644.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "L'Art de la Déclaration d'Intention : Poser les Fondations d'une Collaboration Réussie",
    "date": "2026-12-01T17:17:01.867371",
    "duration_sec": 1229.45,
    "duration_min": 20.49,
    "video_file": "podcast_ep46_20261201_170034.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 47,
    "topic": "L'Art du Pont Verbal : Construire des Connexions Stratégiques dans la Diplomatie d'Entreprise",
    "date": "2026-12-02T22:41:55.862345",
    "duration_sec": 1214.06,
    "duration_min": 20.23,
    "video_file": "podcast_ep47_20261202_222319.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "Executive Presentations That Command the Room",
    "date": "2026-12-04T02:04:20.833789",
    "duration_sec": 1453.44,
    "duration_min": 24.22,
    "video_file": "podcast_ep48_20261204_014421.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "L'Art de la Manœuvre Discrète : Influence et Pouvoir sans Confrontation",
    "date": "2026-12-05T09:00:36.915683",
    "duration_sec": 1130.57,
    "duration_min": 18.84,
    "video_file": "podcast_ep49_20261205_084637.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "L'Art de l'Orchestration Subtle : Diriger les Réunions sans Être Vraiment Vus",
    "date": "2026-12-06T08:47:14.079671",
    "duration_sec": 1172.78,
    "duration_min": 19.55,
    "video_file": "podcast_ep50_20261206_083228.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 51,
    "topic": "L'Art du Silence Stratégique : Maîtriser les Espaces de Non-Dit pour l'Influence",
    "date": "2026-12-07T09:39:58.930043",
    "duration_sec": 1227.67,
    "duration_min": 20.46,
    "video_file": "podcast_ep51_20261207_092541.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "L'Art de l'Échiquier Diplomatique : Mener la Conversation Tactique en Français Exécutif",
    "date": "2026-12-08T11:54:23.016650",
    "duration_sec": 1176.21,
    "duration_min": 19.6,
    "video_file": "podcast_ep52_20261208_113926.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 53,
    "topic": "L'Art du Contre-Argument Affûté : Désarmer l'Opposition avec Élégance et Logique",
    "date": "2026-12-09T12:31:32.653541",
    "duration_sec": 1134.79,
    "duration_min": 18.91,
    "video_file": "podcast_ep53_20261209_122026.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "L'Art de la Prochaine Étape : Naviguer la Transition Post-Accord avec Maîtrise",
    "date": "2026-12-10T15:20:37.726044",
    "duration_sec": 1250.21,
    "duration_min": 20.84,
    "video_file": "podcast_ep54_20261210_150433.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 55,
    "topic": "L'Art de la Prospective Stratégique : Anticiper les Tendances pour Façonner l'Avenir de votre Carrière",
    "date": "2026-12-11T16:23:43.497361",
    "duration_sec": 1161.14,
    "duration_min": 19.35,
    "video_file": "podcast_ep55_20261211_160336.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "L'Art de la Navigation Éthique : Maintenir son Intégrité dans les Zones Grises Professionnelles",
    "date": "2026-12-12T15:36:37.614606",
    "duration_sec": 1179.17,
    "duration_min": 19.65,
    "video_file": "podcast_ep56_20261212_152105.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "L'Art de l'Écho Stratégique : Amplifier votre Influence par la Répétition Ciblée",
    "date": "2026-12-13T14:20:44.226822",
    "duration_sec": 1154.47,
    "duration_min": 19.24,
    "video_file": "podcast_ep57_20261213_140716.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 58,
    "topic": "L'Art de l'Éloquence Discrète : Influencer les Décisions Clés par la Suggestion Subtile",
    "date": "2026-12-14T15:34:17.649807",
    "duration_sec": 1090.97,
    "duration_min": 18.18,
    "video_file": "podcast_ep58_20261214_151523.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "L'Art de la Rétroaction Stratégique : Réorienter les Trajectoires sans Briser la Confiance",
    "date": "2026-12-15T20:19:17.618114",
    "duration_sec": 1167.05,
    "duration_min": 19.45,
    "video_file": "podcast_ep59_20261215_195958.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 60,
    "topic": "L'Art de la Présence Exécutive : Devenir Incontournable par la Maîtrise de Soi et du Discours",
    "date": "2026-12-16T12:22:33.214023",
    "duration_sec": 1231.54,
    "duration_min": 20.53,
    "video_file": "podcast_ep60_20261216_120358.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "L'Art de la Diplomatie de l'Ombre : Maîtriser l'Influence Discrète dans les Coulisses du Pouvoir",
    "date": "2026-12-17T07:08:41.494171",
    "duration_sec": 1213.54,
    "duration_min": 20.23,
    "video_file": "podcast_ep61_20261217_065246.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 62,
    "topic": "L'Art de l'Équilibre Tactique : Naviguer les Alliances Changeantes en Français Exécutif",
    "date": "2026-12-18T06:28:42.199282",
    "duration_sec": 1196.52,
    "duration_min": 19.94,
    "video_file": "podcast_ep62_20261218_061312.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "L'Art du Scénario Alternatif : Anticiper et Déjouer les Objections Inattendues en Français Exécutif",
    "date": "2026-12-19T06:10:19.666125",
    "duration_sec": 1190.26,
    "duration_min": 19.84,
    "video_file": "podcast_ep63_20261219_055522.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "Navigating Office Politics and Difficult Bosses",
    "date": "2026-12-20T06:09:28.484468",
    "duration_sec": 1456.15,
    "duration_min": 24.27,
    "video_file": "podcast_ep64_20261220_055358.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 65,
    "topic": "Pitching Innovations to the Board",
    "date": "2026-12-21T07:11:15.750270",
    "duration_sec": 1446.17,
    "duration_min": 24.1,
    "video_file": "podcast_ep65_20261221_065208.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "L'Art de la Synchronisation Stratégique : Aligner vos Actions sur les Flux de Pouvoir Discrets",
    "date": "2026-12-22T07:30:01.298878",
    "duration_sec": 1157.76,
    "duration_min": 19.3,
    "video_file": "podcast_ep66_20261222_071751.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 67,
    "topic": "Le Décodage des Sous-Entendus : Maîtriser la Communication Tacite pour l'Avantage Stratégique",
    "date": "2026-12-23T07:11:26.751049",
    "duration_sec": 1225.75,
    "duration_min": 20.43,
    "video_file": "podcast_ep67_20261223_065304.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "L'Art de la Manœuvre d'Influence par la Question Stratégique",
    "date": "2026-12-24T07:18:52.113872",
    "duration_sec": 1164.41,
    "duration_min": 19.41,
    "video_file": "podcast_ep68_20261224_070056.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 69,
    "topic": "L'Art de la Carte de Visite Émotionnelle : Cultiver l'Empathie pour le Leadership Stratégique",
    "date": "2026-12-25T07:40:51.998441",
    "duration_sec": 1170.86,
    "duration_min": 19.51,
    "video_file": "podcast_ep69_20261225_072323.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "L'Art du Recadrage Persuasif : Transformer les Obstacles en Opportunités Stratégiques",
    "date": "2026-12-26T07:16:55.733145",
    "duration_sec": 1205.93,
    "duration_min": 20.1,
    "video_file": "podcast_ep70_20261226_065844.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "L'Art de la Reconstruction de Confiance : Réparer les Brèches dans les Relations Professionnelles",
    "date": "2026-12-27T07:05:49.913853",
    "duration_sec": 1162.25,
    "duration_min": 19.37,
    "video_file": "podcast_ep71_20261227_065117.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 72,
    "topic": "L'Art de la Dynamique de Groupe : Piloter les Interactions pour une Synergie Exécutive",
    "date": "2026-12-28T07:58:17.504049",
    "duration_sec": 1236.34,
    "duration_min": 20.61,
    "video_file": "podcast_ep72_20261228_074254.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "L'Art de la Danse des Alliances : Naviguer les Intérêts Convergents et Divergents en Français Exécutif",
    "date": "2026-12-29T08:07:11.291114",
    "duration_sec": 1144.13,
    "duration_min": 19.07,
    "video_file": "podcast_ep73_20261229_075314.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 74,
    "topic": "L'Art de la Persuasion Silencieuse : Influencer par l'Exemple et l'Action Discrète",
    "date": "2026-12-30T07:53:49.594241",
    "duration_sec": 1123.78,
    "duration_min": 18.73,
    "video_file": "podcast_ep74_20261230_073624.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "L'Art de la Présence Aura : Projeter une Confiance Inébranlable dans les Sphères Exécutives",
    "date": "2026-12-31T08:00:22.774491",
    "duration_sec": 1437.58,
    "duration_min": 23.96,
    "video_file": "podcast_ep75_20261231_074104.mp4",
    "platform": "YouTube"
  },
  {
    "episode": 76,
    "topic": "L'Art de la Proposition Irrésistible : Structurer vos Idées pour Convaincre les Décideurs",
    "date": "2027-01-01T08:05:05.872335",
    "duration_sec": 1392.38,
    "duration_min": 23.21,
    "video_file": "podcast_ep76_20270101_075155.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "L'Art de l'Équilibre Subtil : Négocier des Compromis sans Sacrifier vos Objectifs Clés",
    "date": "2027-01-02T07:44:47.762387",
    "duration_sec": 1387.13,
    "duration_min": 23.12,
    "video_file": "podcast_ep77_20270102_072926.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
