import { Github, Linkedin, Mail } from "lucide-react";

const Footer = ({ profile }) => {
  const year = new Date().getFullYear();
  const name = profile?.name || "Your Name";

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-display font-bold text-lg">{name}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            &copy; {year} {name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {profile?.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Github size={18} />
            </a>
          )}
          {profile?.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Linkedin size={18} />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="p-2.5 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
