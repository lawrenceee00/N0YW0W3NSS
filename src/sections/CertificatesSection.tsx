import { useState } from 'react';
import { Award, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { certificatesData, type CertificateItem } from '../data/certificates';
import { SectionHeader } from '../components/SectionHeader';
import { CertificateModal } from '../components/CertificateModal';

export function CertificatesSection() {
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="certificates"
      className="border-y border-neutral-200/80 bg-[#F5F5F5] py-20 sm:py-24 dark:border-neutral-800/80 dark:bg-[#131316]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            kicker="Certificates & Achievements"
            title="Credentials and training milestones."
            description="Placeholder gallery ready for your verified certificates and seminar credentials. Click any card to inspect."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificatesData.map((cert) => {
              const showImage = Boolean(cert.imageUrl) && !failedImages[cert.id];

              return (
                <article
                  key={cert.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-neutral-800 dark:bg-[#19191D]"
                >
                  {/* Certificate Image / Placeholder Frame */}
                  <div className="relative aspect-[16/10] border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
                    {showImage ? (
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                          <Award className="h-5 w-5" />
                        </div>
                        <p className="mt-3 text-xs font-medium text-neutral-600 dark:text-neutral-400">
                          Certificate Image Placeholder
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Certificate Details */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span>{cert.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{cert.dateIssued}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-neutral-900 dark:text-white">
                        {cert.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {cert.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(cert)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </motion.div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
