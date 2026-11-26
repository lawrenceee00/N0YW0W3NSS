export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  dateIssued: string;
  description: string;
  imageUrl?: string;
  isPlaceholder?: boolean;
}

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-placeholder-1',
    title: 'Certificate Placeholder 01',
    organization: 'Issuing Organization (Editable)',
    dateIssued: 'Date Issued (Editable)',
    description:
      'Replace this entry in src/data/certificates.ts and place your certificate image inside public/certificates/ to showcase completed workshops, seminars, or certifications.',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-2',
    title: 'Certificate Placeholder 02',
    organization: 'Issuing Organization (Editable)',
    dateIssued: 'Date Issued (Editable)',
    description:
      'Reserved space for technical training certificates, hackathons, or academic recognitions.',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-3',
    title: 'Certificate Placeholder 03',
    organization: 'Issuing Organization (Editable)',
    dateIssued: 'Date Issued (Editable)',
    description:
      'Reserved space for future software development or IT-related credentials.',
    isPlaceholder: true,
  },
];
