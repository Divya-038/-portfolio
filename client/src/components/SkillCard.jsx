const SkillCard = ({ skill }) => {
  return (
    <div className="card p-4 flex items-center gap-3 hover:border-brand-300 dark:hover:border-brand-700 transition-all duration-200">
      <div className="w-9 h-9 rounded-lg bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center shrink-0">
        <span className="text-brand-600 dark:text-brand-400 font-bold text-sm">
          {skill.name.slice(0, 2).toUpperCase()}
        </span>
      </div>
      <span className="font-medium text-sm text-slate-700 dark:text-slate-200">{skill.name}</span>
    </div>
  );
};

export default SkillCard;
