interface StatCardProps {
  value: string | number;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="bg-white border border-gold/30 border-l-[3px] border-l-gold p-5 text-center">
      <div className="font-farsi text-2xl text-green-mid">{value}</div>
      <div className="text-xs text-text-light uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
}
