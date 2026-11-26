import { useState } from 'react';
import { Smartphone, Cpu, Database, QrCode, FolderGit2, Layers } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectThumbnailProps {
  project: ProjectItem;
}

export function ProjectThumbnail({ project }: ProjectThumbnailProps) {
  const [imageError, setImageError] = useState(false);

  if (project.thumbnailImage && !imageError) {
    const isContain = project.thumbnailFit === 'contain';
    return (
      <div
        className={`h-full w-full ${
          isContain ? 'bg-neutral-100 p-2 dark:bg-neutral-900' : ''
        }`}
      >
        <img
          src={project.thumbnailImage}
          alt={`${project.title} preview`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
            isContain ? 'object-contain' : 'object-cover'
          }`}
        />
      </div>
    );
  }

  if (project.thumbnailVariant === 'trash-to-cash') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-neutral-100 p-6 dark:bg-neutral-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />
        <div className="relative z-10 flex items-center justify-between text-xs font-medium text-neutral-500 dark:text-neutral-400">
          <span>System Architecture</span>
          <span className="font-mono-tabular">IoT + Mobile + Web</span>
        </div>

        {/* Clean architectural node diagram */}
        <div className="relative z-10 my-auto grid grid-cols-3 items-center gap-3 py-4">
          <div className="flex flex-col items-center rounded-xl border border-neutral-200/90 bg-white p-3 text-center shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
            <Smartphone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="mt-2 text-xs font-medium text-neutral-900 dark:text-neutral-100">
              Flutter App
            </span>
            <span className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
              QR &amp; Rewards
            </span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-neutral-200/90 bg-white p-3 text-center shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
            <Database className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
            <span className="mt-2 text-xs font-medium text-neutral-900 dark:text-neutral-100">
              PHP / MySQL
            </span>
            <span className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
              MENRO Admin
            </span>
          </div>

          <div className="flex flex-col items-center rounded-xl border border-neutral-200/90 bg-white p-3 text-center shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
            <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="mt-2 text-xs font-medium text-neutral-900 dark:text-neutral-100">
              ESP32-CAM
            </span>
            <span className="mt-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
              Smart Bin IoT
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-neutral-200/80 pt-3 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          <span className="inline-flex items-center gap-1.5">
            <QrCode className="h-3.5 w-3.5" />
            QR Machine Link
          </span>
          <span>Plastic &amp; Aluminum Sorting</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-neutral-100 p-6 text-center dark:bg-neutral-900">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
        {project.thumbnailVariant === 'placeholder-web' ? (
          <Layers className="h-5 w-5" />
        ) : (
          <FolderGit2 className="h-5 w-5" />
        )}
      </div>
      <p className="mt-3 text-xs font-medium text-neutral-600 dark:text-neutral-400">
        Project Thumbnail Placeholder
      </p>
      <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-500">
        Add image in public/images/
      </p>
    </div>
  );
}
