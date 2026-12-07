import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export const AnalyticsView: React.FC = () => {
  const barCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!barCanvasRef.current) return;
    const chart = new Chart(barCanvasRef.current, {
      type: "bar",
      data: {
        labels: ["Instagram", "WhatsApp", "Facebook", "Google Business"],
        datasets: [
          {
            label: "Simulated Reach",
            data: [22400, 9800, 11200, 5520],
            backgroundColor: "#003527",
            borderRadius: 6,
          },
          {
            label: "Simulated Conversions",
            data: [84, 46, 22, 12],
            backgroundColor: "#34D399",
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "bottom" } },
      },
    });
    return () => chart.destroy();
  }, []);

  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Marketing Performance Analytics
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Track reach, clicks, leads, conversions, and estimated sales across platforms.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
          Simulated Analytics Data
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Clicks (Sim.)
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
            3,412
          </p>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Leads (Sim.)
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
            418
          </p>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Conversions (Sim.)
          </span>
          <p className="font-headline text-headline-md text-light-on-surface tabular-nums mt-1">
            164
          </p>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Est. Sales (Sim.)
          </span>
          <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
            $2,890
          </p>
        </div>
      </div>

      <div className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm">
        <h3 className="font-title text-title-lg text-light-on-surface mb-4">
          Platform Performance Comparison (Simulated)
        </h3>
        <div className="h-[280px] relative">
          <canvas ref={barCanvasRef} />
        </div>
      </div>
    </section>
  );
};
