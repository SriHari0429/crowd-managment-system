export default function OccupancyChart({ series = [], height = 280 }) {
  const width = 900;
  const padding = 50;
  const Y_TICKS = 5;

  if (!series.length) {
    return (
      <div className="h-[260px] flex items-center justify-center text-slate-400">
        No occupancy data
      </div>
    );
  }

 
  const values = series.map(p => Number(p.value) || 0);
  const rawMax = Math.max(...values, 1);


  const roundedMax = Math.ceil(rawMax / 50) * 50;

  const yTicks = Array.from({ length: Y_TICKS }, (_, i) =>
    Math.round((roundedMax / (Y_TICKS - 1)) * i)
  );

  const xStep =
    series.length > 1
      ? (width - padding * 2) / (series.length - 1)
      : 0;

  const scaleY = v =>
    padding +
    (1 - v / roundedMax) * (height - padding * 2);


  const linePath = series
    .map((p, i) => {
      const x = padding + i * xStep;
      const y = scaleY(p.value);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  
  const areaPath =
    `${linePath}
     L ${padding + (series.length - 1) * xStep} ${height - padding}
     L ${padding} ${height - padding} Z`;


  const liveIndex = [...series]
    .map((p, i) => ({ ...p, i }))
    .reverse()
    .find(p => p.value > 0)?.i;

  const liveX =
    liveIndex != null ? padding + liveIndex * xStep : null;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      
      {yTicks.map((val, i) => {
        const y = scaleY(val);
        return (
          <g key={i}>
            <line
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              stroke="#e5e7eb"
              strokeDasharray="4 4"
            />
            <text
              x={padding - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#6b7280"
            >
              {val}
            </text>
          </g>
        );
      })}

      
      <path d={areaPath} fill="rgba(45, 212, 191, 0.15)" />

      
      <path
        d={linePath}
        fill="none"
        stroke="#14b8a6"
        strokeWidth="2.5"
      />

      
      
      <line
        x1={padding}
        y1={height - padding}
        x2={width - padding}
        y2={height - padding}
        stroke="#cbd5e1"
      />

      
      <line
        x1={padding}
        y1={padding}
        x2={padding}
        y2={height - padding}
        stroke="#cbd5e1"
      />

    
      {series.map((p, i) => {
        if (i % 3 !== 0) return null;
        const x = padding + i * xStep;
        return (
          <text
            key={i}
            x={x}
            y={height - 15}
            fontSize="11"
            textAnchor="middle"
            fill="#6b7280"
          >
            {typeof p.ts === "string"
              ? p.ts.split(" ")[1]?.slice(0, 5)
              : ""}
          </text>
        );
      })}

      
      {liveX != null && (
        <>
          <line
            x1={liveX}
            x2={liveX}
            y1={padding}
            y2={height - padding}
            stroke="#dc2626"
            strokeDasharray="6 4"
            strokeWidth="2"
          />

          <rect
            x={liveX - 18}
            y={padding - 28}
            width="36"
            height="18"
            rx="4"
            fill="#dc2626"
          />
          <text
            x={liveX}
            y={padding - 15}
            textAnchor="middle"
            fontSize="10"
            fill="#fff"
            fontWeight="bold"
          >
            LIVE
          </text>
        </>
      )}

      
      <circle cx={width - 120} cy={30} r="5" fill="#14b8a6" />
      <text
        x={width - 105}
        y={34}
        fontSize="12"
        fill="#374151"
      >
        Occupancy
      </text>
    </svg>
  );
}
