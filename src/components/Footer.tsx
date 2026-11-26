import { profileData } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white py-10 dark:border-neutral-800 dark:bg-[#0D0D0F]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-neutral-900 dark:text-white">
            {profileData.name}
          </p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            &copy; {year} {profileData.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs font-medium text-neutral-600 dark:text-neutral-400">
          <a href="#home" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-neutral-900 dark:hover:text-white">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
