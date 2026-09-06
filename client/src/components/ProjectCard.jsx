import { Github, ExternalLink, Star, Compass } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectCard = ({ project }) => {
  const defaultFeatures = [
    "Personalized travel plans based on budget, location & preferences",
    "Intelligent recommendation algorithms for destinations & itineraries",
    "Optimized activity scheduling for smooth travel experience",
  ];

  const features = project.features || defaultFeatures;

  return (
    <div className="card group overflow-hidden flex flex-col border border-slate-200/80 dark:border-slate-800 hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-brand-500/5">
      <div className="relative h-48 bg-gradient-to-br from-brand-600 via-indigo-600 to-slate-900 flex items-center justify-center overflow-hidden p-6">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="text-center text-white">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Compass size={28} className="text-brand-200" />
            </div>
            <span className="text-xs uppercase tracking-widest font-semibold text-brand-200">
              Machine Learning · AI
            </span>
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 badge flex items-center gap-1 bg-white/95 dark:bg-slate-900/95 text-brand-600 dark:text-brand-400 font-semibold shadow-sm">
            <Star size={12} className="fill-current text-amber-500" /> Featured Project
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-bold text-xl mb-2 text-slate-900 dark:text-white group-hover:text-brand-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
          {project.description}
        </p>

        {/* Key Features */}
        {features && features.length > 0 && (
          <div className="mb-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800/80">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Key Features
            </p>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brand-500 dark:text-brand-400 font-bold shrink-0">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
          {(project.technologies || []).map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-md font-medium bg-brand-50 dark:bg-brand-950/40 text-brand-700 dark:text-brand-300 border border-brand-200/50 dark:border-brand-800/50"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons (Only render if URLs exist) */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
          {project._id ? (
            <Link
              to={`/projects/${project._id}`}
              className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              Project Overview →
            </Link>
          ) : (
            <span className="text-xs text-slate-400 font-medium">Academic Project</span>
          )}

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repo"
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-600 transition-colors"
              >
                <Github size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Live demo"
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-brand-600 transition-colors"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
