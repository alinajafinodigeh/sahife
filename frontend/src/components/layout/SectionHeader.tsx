interface SectionHeaderProps {
  subtitle: string;
  title: string;
  description?: string;
  variant?: "light" | "dark";
  className?: string;
}

export default function SectionHeader({
  subtitle,
  title,
  description,
  variant = "light",
}: SectionHeaderProps) {
  const colors = {
    light: {
      subtitle: "text-",
      title: "text-green-deep",
      description: "text-green-mid/70",
      line: "bg-gold",
    },
    dark: {
      subtitle: "text-gold-light",
      title: "text-gold",
      description: "text-cream/80",
      line: "bg-gold",
    },
  };

  const current = colors[variant];

  return (
    <div className="text-center mb-12">
      <span
        className={`${current.subtitle} font-farsi text-base tracking-[4px] uppercase`}
      >
        {subtitle}
      </span>
      <h2 className={`${current.title} font-arabic text-3xl md:text-3xl mb-2`}>
        {title}
      </h2>
      {description && (
        <p className={`${current.description} font-farsi text-xl mt-5`}>
          {description}
        </p>
      )}
      <div className={`${current.line} w-26 h-0.5 mx-auto mt-4`}></div>
    </div>
  );
}
