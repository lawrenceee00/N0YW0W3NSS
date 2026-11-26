interface SectionHeaderProps {
  kicker: string;
  title: string;
  description?: string;
}

export function SectionHeader({ kicker, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
        {kicker}
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl [text-wrap:balance]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      )}
    </div>
  );
}
