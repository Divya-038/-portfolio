import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FolderKanban, Sparkles, Award, Mail } from "lucide-react";
import api from "../../services/api";
import { FullPageLoader } from "../../components/Loader";

const StatCard = ({ icon: Icon, label, value, to }) => (
  <Link to={to} className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
    <div className="w-11 h-11 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
      <Icon size={20} className="text-brand-600" />
    </div>
    <div>
      <p className="font-display text-2xl font-bold">{value}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  </Link>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [projects, skills, certifications, messages] = await Promise.all([
          api.get("/projects"),
          api.get("/skills"),
          api.get("/certifications"),
          api.get("/messages"),
        ]);
        setData({
          projects: projects.data.data,
          skills: skills.data.data,
          certifications: certifications.data.data,
          messages: messages.data.data,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading || !data) return <FullPageLoader />;

  const unreadCount = data.messages.filter((m) => !m.read).length;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard
          icon={FolderKanban}
          label="Total Projects"
          value={data.projects.length}
          to="/admin/dashboard/projects"
        />
        <StatCard
          icon={Sparkles}
          label="Total Skills"
          value={data.skills.length}
          to="/admin/dashboard/skills"
        />
        <StatCard
          icon={Award}
          label="Total Certifications"
          value={data.certifications.length}
          to="/admin/dashboard/certifications"
        />
        <StatCard
          icon={Mail}
          label={`Total Messages${unreadCount > 0 ? ` (${unreadCount} new)` : ""}`}
          value={data.messages.length}
          to="/admin/dashboard/messages"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-display font-semibold mb-4">Recent Projects</h2>
          {data.projects.slice(0, 5).map((p) => (
            <div key={p._id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800 last:border-0 text-sm">
              <span className="truncate">{p.title}</span>
              {p.featured && <span className="badge">Featured</span>}
            </div>
          ))}
          {data.projects.length === 0 && (
            <p className="text-sm text-slate-400">No projects yet.</p>
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-display font-semibold mb-4">Recent Messages</h2>
          {data.messages.slice(0, 5).map((m) => (
            <div key={m._id} className="py-2 border-b border-slate-100 dark:border-slate-800 last:border-0 text-sm">
              <p className="font-medium truncate">{m.name} — {m.subject}</p>
              <p className="text-slate-400 text-xs truncate">{m.email}</p>
            </div>
          ))}
          {data.messages.length === 0 && (
            <p className="text-sm text-slate-400">No messages yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
