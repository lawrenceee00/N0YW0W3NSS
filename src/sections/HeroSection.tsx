import { useState } from 'react';
import { ArrowDown, Github, User } from 'lucide-react';
import { motion } from 'motion/react';
import { profileData } from '../data/profile';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28 dark:bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-base font-medium text-blue-600 dark:text-blue-400">
              {profileData.greeting}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
              {profileData.name}
            </h1>

            <p className="mt-4 font-display text-lg font-medium text-neutral-700 dark:text-neutral-300 sm:text-xl">
              {profileData.title}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[17px]">
              {profileData.heroIntro}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:bg-neutral-800 active:scale-[0.99] dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>View My Projects</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="https://github.com/lawrenceee00/My-Portfolio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors duration-150 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#161619] dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                {!imageError ? (
                  <img
                    src={profileData.profileImage}
                    alt={`${profileData.name} portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <User className="h-12 w-12 text-neutral-400 dark:text-neutral-600" />
                    <p className="mt-3 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                      {profileData.name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
