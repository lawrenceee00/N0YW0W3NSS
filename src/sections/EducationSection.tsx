import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { educationData } from '../data/education';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="bg-white py-20 sm:py-24 dark:bg-[#0D0D0F]">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            kicker="Education"
            title="Academic background."
            description="My formal schooling journey from elementary through tertiary studies."
          />

          <div className="relative mt-12">
            {/* Subtle continuous vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-4 top-2 w-px bg-neutral-200 dark:bg-neutral-800 sm:left-5"
            />

            <div className="space-y-8">
              {educationData.map((item) => (
                <div key={item.id} className="relative pl-12 sm:pl-14">
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-[#161619] dark:text-neutral-300 sm:h-10 sm:w-10"
                  >
                    <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>

                  <div className="rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 dark:border-neutral-800 dark:bg-[#161619]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {item.level}
                      </span>
                      <span className="font-mono-tabular text-xs text-neutral-500 dark:text-neutral-400">
                        {item.academicYear}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold text-neutral-900 dark:text-white sm:text-xl">
                      {item.institution}
                    </h3>

                    {item.programOrStrand && (
                      <p className="mt-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                        {item.isEditablePlaceholder ? (
                          <span className="text-neutral-500 dark:text-neutral-400">
                            Program / Degree: {item.programOrStrand}
                          </span>
                        ) : (
                          item.programOrStrand
                        )}
                      </p>
                    )}

                    {(item.relevantCoursework || item.achievements) && (
                      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-neutral-200/80 pt-4 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400 sm:grid-cols-2">
                        {item.relevantCoursework && (
                          <div>
                            <span className="block font-medium text-neutral-700 dark:text-neutral-300">
                              Relevant Coursework
                            </span>
                            <span className="mt-0.5 block">{item.relevantCoursework}</span>
                          </div>
                        )}
                        {item.achievements && (
                          <div>
                            <span className="block font-medium text-neutral-700 dark:text-neutral-300">
                              Academic Achievements
                            </span>
                            <span className="mt-0.5 block">{item.achievements}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
