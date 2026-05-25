import Link from "next/link";
import { Prayer } from "@/data/mockData";

export default function PrayerCard({ prayer }: { prayer: Prayer }) {
  return (
    <Link
      href={`/prayers/${prayer.id}`}
      aria-label={`مشاهده دعای ${prayer.title}`}
      className="cursor-pointer
     overflow-hidden 
        rounded-xl
        grid-col-1
        h-50
        hover:border-gold hover:-translate-y-0.5
        transition duration-300
        group text-center md:text-right block"
    >
      <div className=" relative pt-5 text-xl text-center text-black tracking-wider uppercase ">
        {`دعای ${prayer.id}`}
      </div>
      <div
        className="relative pb-10  w-full h-full flex flex-col items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 300 120"
          className="absolute  w-full h-full"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="
              M40 20
              H120
              C130 20 140 15 150 5
              C160 15 170 20 180 20
              H260
              C280 20 295 35 295 60
              C295 85 280 100 260 100
              H180
              C170 100 160 105 150 115
              C140 105 130 100 120 100
              H40
              C20 100 5 85 5 60
              C5 35 20 20 40 20
              Z
            "
            stroke="currentColor"
            strokeWidth="4"
            className="text-gold bg-[white]"
          />
        </svg>
        <div className="absolute w-full px-5 h-full z-10 text-center align-self-center flex items-center justify-center   font-farsi text-base text-text-light">
          {prayer.title}
        </div>
      </div>
    </Link>
  );
}
