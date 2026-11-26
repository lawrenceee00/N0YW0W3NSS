export type SkillCategoryId =
  | 'programming'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'hardware'
  | 'tools';

export interface SkillItem {
  name: string;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used across coursework, scripts, and application logic.',
    skills: [
      { name: 'PHP', note: 'Server-side scripting & APIs' },
      { name: 'JavaScript', note: 'Interactive web logic' },
      { name: 'Dart', note: 'Flutter application logic' },
      { name: 'C / C++', note: 'Foundational & embedded code' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Technologies for building structured, responsive user interfaces.',
    skills: [
      { name: 'HTML', note: 'Semantic document structure' },
      { name: 'CSS', note: 'Responsive styling & layout' },
      { name: 'Flutter', note: 'Cross-platform mobile UI' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side request handling and structured data exchange.',
    skills: [
      { name: 'PHP', note: 'REST endpoints & server logic' },
      { name: 'JSON', note: 'Client-server data serialization' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational storage, schema modeling, and administration tools.',
    skills: [
      { name: 'MySQL', note: 'Relational database engine' },
      { name: 'MariaDB', note: 'Open-source SQL server' },
      { name: 'phpMyAdmin', note: 'Database administration UI' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware and IoT',
    description: 'Microcontrollers, sensors, and physical computing components.',
    skills: [
      { name: 'ESP8266', note: 'Wi-Fi microcontroller module' },
      { name: 'ESP32-CAM', note: 'Vision-enabled IoT board' },
      { name: 'Arduino', note: 'Prototyping & device control' },
      { name: 'Servo Motors', note: 'Actuation & sorting mechanisms' },
      { name: 'Sensors', note: 'Physical input & detection' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description: 'Daily environments and utilities for coding, testing, and prototyping.',
    skills: [
      { name: 'Visual Studio Code', note: 'Primary code editor' },
      { name: 'XAMPP', note: 'Local Apache & MySQL stack' },
      { name: 'Google AI Studio', note: 'AI prototyping & experimentation' },
    ],
  },
];
