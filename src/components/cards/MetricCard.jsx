
import React from "react";

export default function MetricCard({
  title,
  value,
  trend = "up", // "up" | "down" | "neutral"
  percent,
  caption = "than yesterday",
}) {
  const isUp = trend === "up";
  const isDown = trend === "down";

  return (
    <div className="flex-1 rounded-xl bg-white p-5 shadow-sm border border-slate-100">
     
      <div className="text-sm text-slate-500 mb-2">
        {title}
      </div>

   
      <div className="text-3xl font-semibold text-slate-900">
        {value ?? "—"}
      </div>

      
      {percent != null && (
        <div className="mt-3 flex items-center gap-2 text-sm">
          
          {isUp && (
            <span className="text-emerald-500">↗</span>
          )}
          {isDown && (
            <span className="text-red-500">↘</span>
          )}
          {!isUp && !isDown && (
            <span className="text-slate-400">—</span>
          )}

          
          <span
            className={
              isUp
                ? "text-emerald-600"
                : isDown
                ? "text-red-600"
                : "text-slate-500"
            }
          >
            {percent}% {isUp ? "More" : isDown ? "Less" : ""} {caption}
          </span>
        </div>
      )}
    </div>
  );
}
