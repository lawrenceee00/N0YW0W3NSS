import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import type { ProjectItem } from '../data/projects';
import { ProjectThumbnail } from './ProjectThumbnail';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, featured = false, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow duration-200 hover:shadow-md dark:border-neutral-800 dark:bg-[#161619] ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Project Thumbnail */}
      <div
        className={`relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800 ${
          featured
            ? 'aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:border-b-0 lg:border-r'
            : 'aspect-[16/10]'
        }`}
      >
        <ProjectThumbnail project={project} />
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          {/* Clean Unboxed Metadata */}
          {(project.category || project.statusNote) && (
            <div className="mb-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {project.category && (
                <span className="text-blue-600 dark:text-blue-400">{project.category}</span>
              )}
              {project.category && project.statusNote && (
                <span aria-hidden="true">·</span>
              )}
              {project.statusNote && <span>{project.statusNote}</span>}
            </div>
          )}

          <h3 className="font-display text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl [text-wrap:balance]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-[15px]">
            {project.shortDescription}
          </p>

          {/* Technologies Used (Zero-pill clean inline list) */}
          <div className="mt-5 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Technologies
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
              {project.technologies.join(' · ')}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors duration-150 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-xs font-medium text-neutral-800 transition-colors duration-150 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
