export interface ProjectItem {
  id: string;
  title: string;
  category?: string;
  statusNote?: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  thumbnailVariant: 'trash-to-cash' | 'placeholder-web' | 'placeholder-mobile';
  thumbnailImage?: string;
  thumbnailFit?: 'cover' | 'contain';
  githubUrl?: string;
  liveDemoUrl?: string;
  isPlaceholder?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'trash-to-cash',
    title: 'Trash to Cash: Turning Waste into Rewards with Smart Vending Machine',
    category: 'Academic Thesis Project',
    statusNote: 'Academic Prototype',
    shortDescription:
      'An academic thesis project that integrates a mobile application, backend system, database, and IoT-enabled smart vending machine. The system allows residents to deposit recyclable plastic bottles and aluminum cans and earn points that can be redeemed for rewards.',
    fullDescription:
      'Designed as an end-to-end academic thesis prototype uniting mobile software, cloud-assisted classification, relational database persistence, and embedded IoT hardware. Residents connect their mobile app to the smart vending machine via QR code, insert recyclable plastic bottles or aluminum cans for automated classification, receive points directly in their account, and redeem rewards while MENRO administrators monitor collections through a management dashboard.',
    technologies: [
      'Flutter',
      'PHP',
      'MySQL',
      'ESP8266',
      'ESP32-CAM',
      'Google Gemini AI',
      'QR Code',
      'IoT',
    ],
    features: [
      'Mobile account registration and login',
      'QR-based machine connection',
      'Recyclable material classification',
      'Automatic points allocation',
      'Rewards redemption',
      'MENRO management dashboard',
    ],
    thumbnailVariant: 'trash-to-cash',
    githubUrl: 'https://github.com/lawrenceee00/My-Portfolio/tree/main/Projects/T2C%20Mobile%20Application',
    isPlaceholder: false,
  },
  {
    id: 'upcoming-project-1',
    title: 'e - Report',
    shortDescription:
      'A community issue-reporting web application where residents submit local problems with exact photo evidence and report details, enabling administrators to review and act on each case.',
    fullDescription:
      'A community issue-reporting web platform designed for residents and local administrators. Users can report problems in their community by attaching exact photo evidence and filing structured report details, while administrators review submitted reports, verify information, and take appropriate action.',
    technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
    features: [],
    thumbnailVariant: 'placeholder-web',
    thumbnailImage: '/assets/aistudio/image_f61fe618.png',
    githubUrl: 'https://github.com/lawrenceee00/My-Portfolio/tree/main/Projects/E-report',
    isPlaceholder: false,
  },
  {
    id: 'upcoming-project-2',
    title: 'Online Enrollment Website',
    shortDescription:
      'A web-based student enrollment platform that allows students to select and enroll in their subjects and complete tuition or fee payments online.',
    fullDescription:
      'An online student enrollment website built to streamline subject registration and fee settlement. Students can sign in to their accounts, select and enroll in available subjects, review assessment details, and submit payments online through an integrated digital workflow.',
    technologies: ['HTML', 'CSS', 'Javascript', 'PHP', 'MySQL'],
    features: [],
    thumbnailVariant: 'placeholder-mobile',
    thumbnailImage: '/assets/aistudio/Screenshot_2026-11-22_140605_9ceba960.png',
    githubUrl: 'https://github.com/lawrenceee00/My-Portfolio/tree/main/Projects/Enrollment',
    isPlaceholder: false,
  },
  {
    id: 'upcoming-project-3',
    title: 'First Ever Project',
    shortDescription:
      'My first web development project built using foundational HTML and CSS to practice page structure, styling, and visual layout.',
    fullDescription:
      'My first ever web project created to learn and practice core front-end fundamentals using HTML for semantic page structure and CSS for styling and layout design.',
    technologies: ['HTML', 'CSS'],
    features: [],
    thumbnailVariant: 'placeholder-web',
    thumbnailImage: '/assets/aistudio/spongebob_44a85c87.png',
    githubUrl: 'https://github.com/lawrenceee00/My-Portfolio/tree/main/Projects/Spongebob',
    isPlaceholder: false,
  },
  {
    id: 'upcoming-project-4',
    title: 'T2C Mobile App',
    shortDescription:
      'A mobile application where users register and log in, browse available rewards, use a QR code to connect to the smart vending machine, and track their redeemed rewards.',
    fullDescription:
      'The Trash2Cash mobile application built for residents participating in the recycling rewards workflow. Users register and log in to their accounts, view available rewards, use a QR code to connect directly with the machine, and review their redeemed rewards directly in the app.',
    technologies: ['Flutter', 'Dart', 'PHP', 'MySQLite'],
    features: [],
    thumbnailVariant: 'placeholder-mobile',
    thumbnailImage: '/assets/aistudio/Screenshot_20261103-111230_83619d18.jpg',
    thumbnailFit: 'contain',
    githubUrl: 'https://github.com/lawrenceee00/My-Portfolio/tree/main/Projects/Trash2Cash',
    isPlaceholder: false,
  },
];
