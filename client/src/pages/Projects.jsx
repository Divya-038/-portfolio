import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import api from "../services/api";
import ProjectCard from "../components/ProjectCard";
import { CardSkeleton, EmptyState } from "../components/Loader";
import { DEFAULT_PROJECTS } from "../data/portfolioData";

const Projects = () => {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [techFilter, setTechFilter] = useState("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  useEffect(() => {
    api
      .get("/projects")
      .then((res) => {
        if (res.data?.data?.length > 0) setProjects(res.data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const allTechs = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => (p.technologies || []).forEach((t) => set.add(t)));
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filtered = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesTech = techFilter === "All" || (p.technologies || []).includes(techFilter);
    const matchesFeatured = !featuredOnly || p.featured;
    return matchesSearch && matchesTech && matchesFeatured;
  });

  return (
    <div className="section pt-28">
      <h1 className="section-title">All Projects</h1>
      <p className="section-subtitle">Browse everything I've built, filter by technology.</p>

      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <select
          value={techFilter}
          onChange={(e) => setTechFilter(e.target.value)}
          className="input-field sm:w-52"
        >
          {allTechs.map((tech) => (
            <option key={tech} value={tech}>
              {tech}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm px-4 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={featuredOnly}
            onChange={(e) => setFeaturedOnly(e.target.checked)}
          />
          Featured only
        </label>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="No projects match your filters" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
