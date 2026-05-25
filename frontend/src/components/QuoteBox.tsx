
interface QuoteBoxProps {
  arabic: string;
  persian?: string;
  author?: string;
  note?: string;
}

export default function QuoteBox({ arabic, persian, author }: QuoteBoxProps) {
  return (
    <div className="mt-16 text-center">
      <div className="inline-block border-r-4 border-gold bg-green-pale/30 px-8 py-6 rounded-l-xl max-w-2xl">
        <p className="font-arabic text-xl text-green-deep mb-3">{arabic}</p>
        {persian && <p className="text-text-light text-sm mb-2">{persian}</p>}
        {author && (
          <div className="mt-2 font-arabic text-gold text-base tracking-wider">
            — {author}
          </div>
        )}
      </div>
    </div>
  );
}
