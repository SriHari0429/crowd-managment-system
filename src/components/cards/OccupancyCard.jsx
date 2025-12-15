export default function OccupancyChart({ series = [], width = "100%", height = 220 }) {
  if (!series || series.length === 0) {
    return (
      <div style={{ background: "#fff", borderRadius: 10, padding: 16, height }}>
        <div style={{ color: "#888" }}>No occupancy timeseries</div>
      </div>
    );
  }


  const values = series.map(s => Number(s.value) || 0);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const padding = 10;
  const w = 700; 
  const h = 200; 

  const toX = i => padding + (i / (values.length - 1)) * (w - padding * 2 || 0);
  const toY = v => {
    const norm = (v - min) / (max - min || 1);
    return h - padding - norm * (h - padding * 2);
  };

  const points = values.map((v, i) => `${toX(i)},${toY(v)}`).join(" ");
  const areaPoints = `0,${h} ${points} ${w},${h}`;

  return (
    <div style={{ background: "#fff", borderRadius: 10, padding: 12 }}>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height }}>
        <defs>
          <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#DFF7F0" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#DFF7F0" stopOpacity="0.15" />
          </linearGradient>
        </defs>

      
        <polygon points={areaPoints} fill="url(#g1)" />

        
        {[0, 0.25, 0.5, 0.75, 1].map((f, idx) => (
          <line
            key={idx}
            x1={padding}
            y1={padding + f * (h - padding * 2)}
            x2={w - padding}
            y2={padding + f * (h - padding * 2)}
            stroke="#eee"
            strokeWidth="1"
          />
        ))}

        
        <polyline
          points={points}
          fill="none"
          stroke="#2ca58d"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

      </svg>
    </div>
  );
}
