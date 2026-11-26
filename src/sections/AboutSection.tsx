import { motion } from 'motion/react';
import { profileData } from '../data/profile';
import { SectionHeader } from '../components/SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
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
            kicker="About Me"
            title="Building thoughtful software from classroom concepts to practical systems."
          />

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Narrative */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Introduction
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {profileData.about.introduction}
                </p>
              </div>

              <div className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Educational Background
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {profileData.about.educationSummary}
                </p>
              </div>

              <div className="border-t border-neutral-200 pt-7 dark:border-neutral-800">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Career Goals
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {profileData.about.careerGoals}
                </p>
              </div>
            </div>

            {/* Right Column: Specializations & Programming Interests */}
            <div className="space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#19191D]">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Areas of Specialization
                </h3>
                <div className="mt-5 divide-y divide-neutral-100 dark:divide-neutral-800">
                  {profileData.about.specializations.map((spec, index) => (
                    <div
                      key={spec.title}
                      className={index === 0 ? 'pb-4' : index === profileData.about.specializations.length - 1 ? 'pt-4' : 'py-4'}
                    >
                      <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                        {spec.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {spec.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#19191D]">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-white">
                  Programming Interests
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {profileData.about.interests.map((interest) => (
                    <li key={interest} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
