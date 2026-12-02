import Image from "next/image";
import Link from "next/link";
import { Red_Hat_Display, Plus_Jakarta_Sans } from "next/font/google";
import cls from "classnames";
import { hasAudienceScore } from "../lib/filmFacts";

const redhatdisplay = Red_Hat_Display({ style: "normal", subsets: ["latin"] });
const plusjakartasans = Plus_Jakarta_Sans({
  style: "normal",
  subsets: ["latin"],
});

interface CardProps {
  movieId: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  className?: string;
}

export default function Card(props: CardProps) {
  const { movieId, title, overview, poster_path, release_date, vote_average } =
    props;

  return (
    <>
      <Link
        href={`./filmography/${movieId}`}
        key={movieId.toString()}
        className="bg-[#1e1e1e] border border-[#3a3a3a] shadow-lg shadow-black/40 transition-all duration-300 rounded-2xl hover:border-[#8A8D8F] hover:shadow-xl hover:scale-105 aspect-[380/196] max-h-[11rem] overflow-clip"
      >
        <div className="grid grid-cols-8 min-w-[340px] gap-2 rounded-md border-none  ">
          <div className="col-span-3 flex items-center shrink-0 relative">
            <Image
              src={poster_path}
              alt={title}
              className="object-cover rounded-l-2xl min-h-[11rem] max-h-[11rem]"
              width={123}
              height={176}
              sizes="(max-width: 5160px) 20vw"
            />
          </div>

          <div className="col-span-5 max-h-[179px]">
            <h2
              className={cls(
                plusjakartasans.className,
                "text-white font-semibold text-center text-[13px]"
              )}
            >
              {title}
            </h2>
            <div className="text-sm text-left indent-3 mt-2 mb-2 flex justify-around text-gray-300 font-semibold leading-none">
              <div className="tracking-wider"> {release_date || "TBA"} </div>
              <div className="tracking-wider">
                {hasAudienceScore(vote_average)
                  ? `${vote_average.toFixed(1)} ★`
                  : "Not yet rated"}
              </div>
            </div>
            <p
              className={cls(
                redhatdisplay.className,
                "line-clamp-5 text-gray-400 text-sm leading-tight pt-2 pr-2 mb-2 hover:line-clamp-none hover:h-28 hover:overflow-y-auto"
              )}
            >
              {overview}
            </p>
          </div>
        </div>
      </Link>
    </>
  );
}
