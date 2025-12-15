export default function DemographicsTimeline({
  series = [],
  height = 260,
}) {
  const width = 900;
  const padding = 40;
  const Y_TICKS = 6;

  if (!Array.isArray(series) || series.length === 0) {
    return (
      <div className="h-[260px] flex items-center justify-center text-slate-400">
        No demographics timeline data
      </div>
    );
  }


  const allValues = series.flatMap(d => [
    Number(d.male) || 0,
    Number(d.female) || 0,
  ]);

  const rawMax = Math.max(...allValues, 1);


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

  
  const buildLine = key =>
    series
      .map((d, i) => {
        const x = padding + i * xStep;
        const y = scaleY(d[key]);
        return `${i === 0 ? "M" : "L"} ${x} ${y}`;
      })
      .join(" ");

  const buildArea = key => {
    const line = buildLine(key);
    const lastX = padding + (series.length - 1) * xStep;
    const baseY = height - padding;
    return `${line} L ${lastX} ${baseY} L ${padding} ${baseY} Z`;
  };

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
              stroke="#eef2f3"
              strokeDasharray="4 4"
            />
            <text
              x={padding - 10}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#64748b"
            >
              {val}
            </text>
          </g>
        );
      })}

     
      <path d={buildArea("male")} fill="rgba(127,183,178,0.15)" />
      <path d={buildArea("female")} fill="rgba(191,230,225,0.2)" />

   
      <path
        d={buildLine("male")}
        fill="none"
        stroke="#7fb7b2"
        strokeWidth="2"
      />
      <path
        d={buildLine("female")}
        fill="none"
        stroke="#bfe6e1"
        strokeWidth="2"
      />

    
      <line
        x1={padding}
        y1={height - padding}
        x2={width - padding}
        y2={height - padding}
        stroke="#e5e7eb"
      />

     
      <line
        x1={padding}
        y1={padding}
        x2={padding}
        y2={height - padding}
        stroke="#e5e7eb"
      />

      
      {series.map((d, i) => {
        if (i % 2 !== 0) return null;
        const x = padding + i * xStep;
        return (
          <text
            key={i}
            x={x}
            y={height - 10}
            textAnchor="middle"
            fontSize="10"
            fill="#64748b"
          >
            {String(d.ts).split(" ").slice(-1)[0]}
          </text>
        );
      })}
    </svg>
  );
}
