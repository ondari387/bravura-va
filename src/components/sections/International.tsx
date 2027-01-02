const points = {
  nairobi: [602, 299], usa: [250, 170], canada: [222, 92], uk: [500, 112], aus: [905, 405], nz: [978, 452], uae: [660, 208], ie: [478, 104],
};
const arc = (a: number[], b: number[], lift: number) => {
  const mx = (a[0] + b[0]) / 2, my = Math.min(a[1], b[1]) - lift;
  return `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
};

export function WorldMap() {
  return (
    <div className="relative">
      <svg viewBox="0 0 1000 500" className="h-auto w-full" role="img" aria-label="Map showing Nairobi, Kenya connected to the United States, Canada, United Kingdom, Ireland, United Arab Emirates, Australia and New Zealand">
        <image href="/images/world-dots.svg" x="0" y="0" width="1000" height="500" opacity="0.55" />
        {[["usa", 120], ["canada", 150], ["uk", 70], ["aus", 90], ["nz", 60], ["uae", 30], ["ie", 80]].map(([k, l]) => (
          <path key={k as string} d={arc(points.nairobi, points[k as keyof typeof points], l as number)} fill="none" stroke="#FF981F" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
        ))}
        {(["nz", "uae", "ie"] as const).map((k) => (
          <circle key={k} cx={points[k][0]} cy={points[k][1]} r="6" fill="#0D292D" stroke="#fff" strokeWidth="2.5" />
        ))}
        {(["usa", "canada", "uk", "aus"] as const).map((k) => (
          <g key={k}>
            <circle cx={points[k][0]} cy={points[k][1]} r="16" fill="#59C4D0" opacity="0.3" />
            <circle cx={points[k][0]} cy={points[k][1]} r="8" fill="#0D292D" stroke="#fff" strokeWidth="3" />
          </g>
        ))}
        <circle cx={points.nairobi[0]} cy={points.nairobi[1]} r="26" fill="#FF981F" opacity="0.25" />
        <circle cx={points.nairobi[0]} cy={points.nairobi[1]} r="12" fill="#FF981F" stroke="#fff" strokeWidth="4" />
        {[["United States", points.usa, -70, 36], ["Canada", points.canada, -40, -22], ["United Kingdom", points.uk, -58, -24], ["Australia", points.aus, -40, 36], ["Nairobi HQ", points.nairobi, 22, 34]].map(([label, p, dx, dy]) => (
          <text key={label as string} x={(p as number[])[0] + (dx as number)} y={(p as number[])[1] + (dy as number)} fontSize="20" fontWeight="800" fill="#0D292D" style={{ fontFamily: "var(--font-albert), sans-serif" }}>{label as string}</text>
        ))}
      </svg>
    </div>
  );
}
