export interface ProfileData {
  greeting: string;
  name: string;
  shortBrand: string;
  title: string;
  heroIntro: string;
  profileImage: string;
  cvPath: string;
  cvFilename: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  instagramUrl: string;
  instagramHandle: string;
  about: {
    introduction: string;
    educationSummary: string;
    interests: string[];
    careerGoals: string;
    specializations: {
      title: string;
      description: string;
    }[];
  };
}

export const profileData: ProfileData = {
  greeting: "Hello, I'm",
  name: 'Carl Lawrence S. Poblacion',
  shortBrand: 'CP',
  title: 'IT Student | Aspiring Software Developer',
  heroIntro:
    'Passionate about technology, programming, and building practical software solutions. I enjoy turning real-world problems into clean web, mobile, and IoT-connected applications through thoughtful engineering.',
  profileImage: '/assets/aistudio/ako_ja_85bc42a1.png',
  cvPath: '/assets/aistudio/Resume_43a4472f.pdf',
  cvFilename: 'resume.pdf',
  email: 'lawrencepoblacion@gmail.com',
  githubUrl: 'https://github.com/lawrenceee00',
  githubHandle: 'lawrenceee00',
  instagramUrl: 'https://www.instagram.com/lawrenceeeeeeeeeeeee/',
  instagramHandle: 'lawrenceeeeeeeeeeeee',
  about: {
    introduction:
      'I am an Information Technology student with a strong curiosity for how software, databases, and connected hardware work together to solve everyday challenges. Outside of coursework, I spend my time learning modern development stacks, refining user interfaces, and building hands-on academic and personal projects.',
    educationSummary:
      'Currently pursuing my tertiary studies in Information Technology at West Visayas State University - Lambunao Campus, building upon my earlier technical foundation in Electronic Products and Servicing (EPAS).',
    interests: [
      'Full-stack web application development with PHP, JavaScript, and relational databases',
      'Cross-platform mobile application development using Flutter and Dart',
      'Connecting software systems with microcontrollers, sensors, and IoT hardware',
      'Clean UI/UX implementation, problem-solving, and maintainable code structure',
    ],
    careerGoals:
      'My goal is to begin my career through software engineering internships and entry-level developer roles where I can contribute to production codebases, collaborate with experienced engineers, and continue growing as a versatile full-stack and mobile developer.',
    specializations: [
      {
        title: 'Web & Backend Systems',
        description:
          'Designing structured PHP and JSON backends paired with MySQL and MariaDB databases for reliable data handling.',
      },
      {
        title: 'Mobile Application UI',
        description:
          'Building responsive cross-platform mobile interfaces in Flutter and Dart focused on clarity and usability.',
      },
      {
        title: 'Hardware & IoT Prototyping',
        description:
          'Integrating ESP8266, ESP32-CAM, Arduino, sensors, and actuators with cloud or local software workflows.',
      },
    ],
  },
};
