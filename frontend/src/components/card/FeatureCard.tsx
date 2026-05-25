interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div className="border border-gold/20 bg-white/5 p-5 rounded">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-gold-light text-sm font-bold tracking-wide">
        {title}
      </div>
      <div className="text-cream/60 text-xs mt-1">{description}</div>
    </div>
  );
}
