import { useEffect, useState } from "react";
import { Download, FileText } from "lucide-react";
import api from "../services/api";
import { FullPageLoader } from "../components/Loader";
import { DEFAULT_PROFILE } from "../data/portfolioData";

const Resume = () => {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/profile")
      .then((res) => {
        if (res.data?.data) setProfile(res.data.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <FullPageLoader />;

  return (
    <div className="section pt-28 max-w-2xl text-center">
      <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center">
        <FileText size={28} className="text-brand-600" />
      </div>
      <h1 className="section-title justify-self-center">My Resume</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8">
        Download a copy of my resume to learn more about my background and experience.
      </p>

      {profile?.resumeUrl ? (
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn-primary">
          <Download size={16} /> Download Resume
        </a>
      ) : (
        <p className="text-sm text-slate-400">
          Resume not uploaded yet. Add a resume URL from the admin dashboard's Profile
          Settings.
        </p>
      )}
    </div>
  );
};

export default Resume;
