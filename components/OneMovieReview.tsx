import { Bar } from "react-chartjs-2";
import { useEffect, useState, useRef } from "react";
import { Chart as ChartJS, ChartArea, ScriptableContext, ChartData } from "chart.js/auto";
import ChartDataLabels from "chartjs-plugin-datalabels";
ChartJS.register(ChartDataLabels);

interface OneMovieReviewProps {
  /** null when the viewer has not rated the movie; 0 is a real rating. */
  userReview: number | null;
  /** null when TMDB has no audience score yet, as with an unreleased film. */
  audienceReview: number | null;
}

const gapBetween = (userReview: number | null, audienceReview: number | null) =>
  userReview === null || audienceReview === null
    ? null
    : Math.abs(userReview - audienceReview);

const OneMovieReview: React.FC<OneMovieReviewProps> = ({
  userReview,
  audienceReview,
}) => {
  const chartRef = useRef(null);

  let width: number, height: number, gradient: CanvasGradient;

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

  const [userData, setUserData] = useState<ChartData<"bar">>({
    labels: ["Me", "TMDB Audience", "Differential"],
    datasets: [
      {
        label: "Rating (out of 10)",
        backgroundColor: function (context: ScriptableContext<"bar">) {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) {
            return;
          }
          return getGradient(ctx, chartArea);
        },
        data: [
          userReview,
          audienceReview,
          gapBetween(userReview, audienceReview),
        ],
      },
    ],
  });

  useEffect(() => {
    const gap = gapBetween(userReview, audienceReview);
    setUserData({
      labels: ["Me", "TMDB Audience", "Differential"],
      datasets: [
        {
          label: "Rating (out of 10)",
          data: [
            userReview === null ? null : userReview.toFixed(1),
            audienceReview === null ? null : audienceReview.toFixed(1),
            gap === null ? null : gap.toFixed(1),
          ] as unknown as number[],
          backgroundColor: function (context: ScriptableContext<"bar">) {
            const chart = context.chart;
            const { ctx, chartArea } = chart;
            if (!chartArea) {
              return;
            }
            return getGradient(ctx, chartArea);
          },
          borderWidth: 0,
          borderColor: "#911215",
        },
      ],
    });
  }, [userReview, audienceReview]);

  return (
    <>
      <Bar
        ref={chartRef}
        id="chart"
        data={userData}
        options={{
          maintainAspectRatio: false,
          scales: {
            x: {
              grid: { display: false },
              ticks: {
                font: { size: 16 },
                color: "white",
              },
            },
            y: {
              ticks: { display: false },
              grid: { display: false },
            },
          },
          plugins: {
            legend: {
              labels: {
                color: "#FFF",
              },
            },
            datalabels: {
              display: true,
              color: "white",
              align: "center",
              padding: 0,
              textStrokeWidth: 0.5,
            },
          },
        }}
      />
    </>
  );
};

export default OneMovieReview;
