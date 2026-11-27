import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Github, ExternalLink, ArrowLeft } from "lucide-react";
import api from "../services/api";
import { FullPageLoader } from "../components/Loader";
import { DEFAULT_PROJECTS } from "../data/portfolioData";

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(() => DEFAULT_PROJECTS.find((p) => p._id === id) || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api
      .get(`/projects/${id}`)
      .then((res) => {
        if (res.data?.data) setProject(res.data.data);
      })
      .catch(() => {
        const fallback = DEFAULT_PROJECTS.find((p) => p._id === id);
        if (fallback) setProject(fallback);
        else setError(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <FullPageLoader />;

  if (error || !project) {
    return (
      <div className="section pt-28 text-center">
        <p className="text-slate-500">Project not found.</p>
        <Link to="/projects" className="text-brand-600 font-medium mt-4 inline-block">
          &larr; Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="section pt-28 max-w-3xl">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 mb-8"
      >
        <ArrowLeft size={16} /> Back to projects
      </Link>

      <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center overflow-hidden mb-8">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <span className="font-display text-6xl font-bold text-brand-300 dark:text-slate-700">
            {project.title?.[0]}
          </span>
        )}
      </div>

      <h1 className="font-display text-3xl font-bold mb-4">{project.title}</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {(project.technologies || []).map((tech) => (
          <span key={tech} className="badge">
            {tech}
          </span>
        ))}
      </div>

      <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line mb-8">
        {project.description}
      </p>

      {project.features && project.features.length > 0 && (
        <div className="mb-8 card p-5">
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Key Highlights
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-brand-500 font-bold shrink-0">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-4">
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            <Github size={16} /> View Code
          </a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
