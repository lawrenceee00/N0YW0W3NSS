import { useState } from 'react';
import { motion } from 'motion/react';
import { projectsData, type ProjectItem } from '../data/projects';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-y border-neutral-200/80 bg-[#F5F5F5] py-20 sm:py-24 dark:border-neutral-800/80 dark:bg-[#131316]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            kicker="Projects"
            title="Selected software and IoT work."
            description="Highlighting my academic thesis prototype alongside editable project slots prepared for upcoming work."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projectsData.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={index === 0}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
