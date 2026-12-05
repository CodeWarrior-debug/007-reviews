import cls from "classnames";
import Head from "next/head";
import Footer from "../components/Footer";
import React from "react";

import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, ChartArea, ScriptableContext } from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { Montserrat } from "next/font/google";
import Navbar from "../components/Navbar";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import { fetchCollection, useCollectionMovies } from "../lib/queries/tmdb";
import type { Movie } from "../lib/queries/tmdb";
import { hasAudienceScore } from "../lib/filmFacts";
ChartJS.register(ChartDataLabels);

const montserrat = Montserrat({ style: "normal", subsets: ["latin"] });

interface InfographicsProps {
  movies: Movie[];
}

const Infographics = ({
  movies,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  const { data: cachedMovies } = useCollectionMovies(movies);
  const displayMovies = cachedMovies ?? movies;

  let width: number, height: number, gradient: CanvasGradient;

  // The longest title renders about 18x as wide as its font size, so scale it
  // to the screen: 24px where that fits, smaller on phones.
  const titleFont = () => ({
    size: Math.min(24, Math.floor((window.innerWidth - 32) / 18)),
  });

  const getGradient = (
    ctx: CanvasRenderingContext2D,
    chartArea: ChartArea
  ) => {
    const chartWidth = chartArea.right - chartArea.left;
    const chartHeight = chartArea.bottom - chartArea.top;
    if (!gradient || width !== chartWidth || height !== chartHeight) {
      width = chartWidth;
      height = chartHeight;
      gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
      gradient.addColorStop(0, "rgba(255, 0, 0, 0.95)");
      gradient.addColorStop(1, "rgba(255, 0, 0, 0.8)");
    }
    return gradient;
  };

  const bgColorFn = function (context: ScriptableContext<"bar">) {
    const chart = context.chart;
    const { ctx, chartArea } = chart;
    if (!chartArea) {
      return;
    }
    return getGradient(ctx, chartArea);
  };

  const optionsRatings = {
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: "#C0C2C9",
          font: { size: 13 },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: { min: 0, max: 10, ticks: { color: "#C0C2C9" } },
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: { color: "#C0C2C9" },
      },
      datalabels: {
        color: "#fff",
        rotation: 270,
        align: "center" as const,
      },
      title: {
        display: true,
        text: "007 Reviews by Movie",
        align: "start" as const,
        color: "#fff",
        font: titleFont,
      },
    },
  };

  const dataRatings = {
    labels: displayMovies.map((movie: Movie) => movie.original_title),
    datasets: [
      {
        // Leave the bar empty for a film nobody has scored yet.
        data: displayMovies.map((movie: Movie) =>
          hasAudienceScore(movie.vote_average)
            ? movie.vote_average.toFixed(1)
            : null
        ),
        label: "Rating 0-10",
        backgroundColor: bgColorFn,
        pointBackgroundColor: "white",
        borderWidth: 0,
        borderColor: "#911215",
      },
    ],
  };

  const optionsVotes = {
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: "#C0C2C9",
          font: { size: 13 },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: { ticks: { color: "#C0C2C9" } },
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: { color: "#C0C2C9" },
      },
      datalabels: {
        color: "#fff",
        rotation: 270,
        align: "end" as const,
        offset: 10,
      },
      title: {
        display: true,
        text: "007 Votes by Movie (TMDB)",
        align: "start" as const,
        color: "#fff",
        font: titleFont,
      },
    },
  };

  const dataVotes = {
    labels: displayMovies.map((movie: Movie) => movie.original_title),
    datasets: [
      {
        data: displayMovies.map((movie: Movie) => movie.vote_count),
        label: "# TMDB Votes",
        backgroundColor: bgColorFn,
        pointBackgroundColor: "white",
        borderWidth: 0,
        borderColor: "#911215",
      },
    ],
  };

  const optionsPopularity = {
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: "#C0C2C9",
          font: { size: 13 },
          maxRotation: 45,
          minRotation: 45,
        },
      },
      y: { ticks: { color: "#C0C2C9" } },
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "start" as const,
        labels: { color: "#C0C2C9" },
      },
      datalabels: {
        color: "#fff",
        rotation: 270,
        align: "center" as const,
      },
      title: {
        display: true,
        text: "007 Trending Score (TMDB) by Movie",
        align: "start" as const,
        color: "#fff",
        font: titleFont,
      },
    },
  };

  const dataPopularity = {
    labels: displayMovies.map((movie: Movie) => movie.original_title),
    datasets: [
      {
        data: displayMovies.map((movie: Movie) => movie.popularity.toFixed(1)),
        label: "Popularity Now 0-100",
        backgroundColor: bgColorFn,
        pointBackgroundColor: "white",
        borderWidth: 0,
        borderColor: "#911215",
      },
    ],
  };

  return (
    <>
      <Head>
        <title>Infographics | 007-Reviews</title>
      </Head>
      <div className="bg-[#161616] min-h-screen w-full text-white">
        {/* Outside the padded grid so it can stick for the whole page. */}
        <Navbar />
        <div className="grid grid-cols-12 px-4 pb-4 sm:px-12 sm:pb-12">
          <div className="col-span-12">
            <h1
              className={cls(
                montserrat.className,
                "text-xl mvID4:text-4xl font-extrabold mt-8 mb-12 text-center"
              )}
            >
              007 INFOGRAPHICS
            </h1>
          </div>
          <div className="col-span-0 "></div>

          <div className="grid w-full col-span-12 place-items-center">
            <h3
              className={cls(
                montserrat.className,
                "text-white text-center mb-8"
              )}
            >
              {" "}
              Hover/Touch Graphs For Details{" "}
            </h3>

            <div className="overflow-x-auto w-full sm:w-[80%] max-w-[1040px] mb-12">
              <div className="min-w-[600px]">
                <Bar
                  options={optionsRatings}
                  data={dataRatings}
                  className="max-h-[500px]"
                />
              </div>
            </div>
            <div className="overflow-x-auto w-full sm:w-[80%] max-w-[1040px] mb-12">
              <div className="min-w-[600px]">
                <Bar
                  options={optionsVotes}
                  data={dataVotes}
                  className="max-h-[500px]"
                />
              </div>
            </div>
            <div className="overflow-x-auto w-full sm:w-[80%] max-w-[1040px] mb-12">
              <div className="min-w-[600px]">
                <Bar
                  options={optionsPopularity}
                  data={dataPopularity}
                  className="max-h-[500px]"
                />
              </div>
            </div>

            <Footer />
          </div>

          <div className="col-span-0 "></div>
        </div>
      </div>
    </>
  );
};

export const getStaticProps: GetStaticProps<InfographicsProps> = async () => {
  const data = await fetchCollection();

  return {
    props: {
      movies: data.parts,
    },
    revalidate: 3600,
  };
};

export default Infographics;
