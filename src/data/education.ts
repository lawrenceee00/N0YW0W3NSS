export interface EducationItem {
  id: string;
  institution: string;
  level: string;
  academicYear: string;
  programOrStrand?: string;
  relevantCoursework?: string;
  achievements?: string;
  isEditablePlaceholder?: boolean;
}

export const educationData: EducationItem[] = [
  {
    id: 'wvsu-lambunao',
    institution: 'West Visayas State University - Lambunao Campus',
    level: 'Tertiary',
    academicYear: '2023 - Present',
    programOrStrand: 'Bachelor of Science in Information Technology',
  },
  {
    id: 'lnhs-shs',
    institution: 'Lambunao National High School - Senior High School',
    level: 'Secondary',
    academicYear: '2021 - 2023',
    programOrStrand: 'Electronic Products and Servicing (EPAS)',
  },
  {
    id: 'abangay-nhs',
    institution: 'Abangay National High School',
    level: 'Secondary',
    academicYear: '2017 - 2021',
  },
  {
    id: 'botong-es',
    institution: 'Botong Elementary School',
    level: 'Elementary',
    academicYear: '2012 - 2017',
  },
];
