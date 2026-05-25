interface StatItem {
  icon: string;
  value: string | number;
  label: string;
}

interface StatsGridProps {
  items: StatItem[];
  columns?: 2 | 3 | 4;
}

export default function StatsGrid({ items, columns = 3 }: StatsGridProps) {
  const colClasses = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
  };

  return (
    <div className={`grid grid-cols-1 ${colClasses[columns]} gap-6 mt-12`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="bg-white border border-gold/30 rounded-xl p-6 text-center hover:border-gold transition-all duration-300 group"
        >
          <div className="text-3xl text-gold mb-3 group-hover:scale-110 transition-transform">
            {item.icon}
          </div>
          <div className="text-2xl font-farsi text-green-deep mb-3">
            {item.value}
          </div>
          <div className="text-xs text-text-light uppercase tracking-wide">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
