import { Github, ExternalLink, Star } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  return (
    <div className="card group overflow-hidden flex flex-col">
      <div className="relative h-44 bg-gradient-to-br from-brand-100 to-brand-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <span className="font-display text-4xl font-bold text-brand-300 dark:text-slate-700">
            {project.title?.[0] || "P"}
          </span>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 badge flex items-center gap-1 bg-white/90 dark:bg-slate-900/90">
            <Star size={12} className="fill-current" /> Featured
          </span>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg mb-2 line-clamp-1">
          {project.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-3 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {(project.technologies || []).slice(0, 4).map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          <Link
            to={`/projects/${project._id}`}
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            View details
          </Link>
          <div className="ml-auto flex items-center gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub repo">
                <Github size={18} className="text-slate-500 hover:text-brand-600" />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Live demo">
                <ExternalLink size={18} className="text-slate-500 hover:text-brand-600" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
