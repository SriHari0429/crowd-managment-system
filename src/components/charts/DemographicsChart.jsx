export default function DemographicsChart({ male = 0, female = 0 }) {
  const total = male + female;

  if (total === 0) {
    return (
      <div className="h-[260px] flex items-center justify-center text-slate-400">
        No demographics data
      </div>
    );
  }

  const size = 240;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  const malePct = male / total;
  const femalePct = female / total;

  const maleDash = malePct * circumference;
  const femaleDash = femalePct * circumference;

  return (
    <div className="flex flex-col items-center">
      
      <div className="w-full text-left font-medium text-slate-900 mb-2">
        Chart of Demographics
      </div>

      
      <div className="relative">
        <svg width={size} height={size}>
          
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#e5f3f1"
            strokeWidth={strokeWidth}
          />

          
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#7fb7b2"
            strokeWidth={strokeWidth}
            strokeDasharray={`${maleDash} ${circumference}`}
            strokeDashoffset="0"
            strokeLinecap="round"
            transform={`rotate(-90 ${cx} ${cy})`}
          />

          
          <circle
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke="#bfe6e1"
            strokeWidth={strokeWidth}
            strokeDasharray={`${femaleDash} ${circumference}`}
            strokeDashoffset={-maleDash}
            strokeLinecap="round"
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        </svg>

        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-sm text-slate-500">
            Total Crowd
          </div>
          <div className="text-xl font-semibold text-slate-900">
            100%
          </div>
        </div>
      </div>

      
      <div className="mt-4 space-y-2 text-sm w-full">
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#7fb7b2]" />
          <span className="font-medium text-slate-900">
            {male}% Males
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-[#bfe6e1]" />
          <span className="font-medium text-slate-900">
            {female}% Females
          </span>
        </div>
      </div>
    </div>
  );
}
