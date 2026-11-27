const TimelineItem = ({ title, subtitle, period, description, grade, tags, isLast }) => {
  return (
    <div className="relative pl-8 pb-10">
      {!isLast && (
        <span className="absolute left-[7px] top-4 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />
      )}
      <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-brand-600 ring-4 ring-brand-100 dark:ring-brand-900/40" />

      <div className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 className="font-display font-semibold">{title}</h3>
          <div className="flex items-center gap-2">
            {grade && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300">
                {grade}
              </span>
            )}
            {period && <span className="text-xs text-slate-400 font-medium">{period}</span>}
          </div>
        </div>
        {subtitle && (
          <p className="text-sm text-brand-600 dark:text-brand-400 font-medium mb-2">
            {subtitle}
          </p>
        )}
        {description && (
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">{description}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimelineItem;
