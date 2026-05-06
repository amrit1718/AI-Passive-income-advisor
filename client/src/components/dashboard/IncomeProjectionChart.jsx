import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function buildProjection(monthlyInvestable, recommendations) {
  const avgMin = recommendations.length
    ? recommendations.reduce((a, r) => a + (r.annualROI?.min || 8), 0) / recommendations.length / 100 : 0.08;
  const avgMax = recommendations.length
    ? recommendations.reduce((a, r) => a + (r.annualROI?.max || 14), 0) / recommendations.length / 100 : 0.14;
  const mid = (avgMin + avgMax) / 2;

  return Array.from({ length: 24 }, (_, i) => {
    const m = i + 1;
    return {
      month: `M${m}`,
      conservative: Math.round(monthlyInvestable * m * (1 + avgMin * m / 12)),
      moderate:     Math.round(monthlyInvestable * m * (1 + mid   * m / 12)),
      aggressive:   Math.round(monthlyInvestable * m * (1 + avgMax * m / 12)),
    };
  });
}

const CustomTooltip = ({ active, payload, label, symbol }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card p-3 text-xs min-w-[160px] shadow-card-md">
      <div className="font-semibold text-[var(--text-primary)] mb-2">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex justify-between gap-4 mb-0.5">
          <span className="capitalize" style={{ color: p.color }}>{p.name}</span>
          <span className="font-mono font-semibold text-[var(--text-primary)]">{symbol}{p.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function IncomeProjectionChart({ recommendations, monthlyInvestable, currency }) {
  const sym = currency === 'INR' ? '₹' : '$';
  const data = useMemo(() => buildProjection(monthlyInvestable, recommendations), [monthlyInvestable, recommendations]);

  return (
    <div>
      <h3 className="font-semibold text-[var(--text-primary)] mb-0.5">Income Projection</h3>
      <p className="text-xs text-[var(--text-secondary)] mb-5">Cumulative passive income over 24 months</p>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 5, right: 8, left: 8, bottom: 5 }}>
          <defs>
            <linearGradient id="gradC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#16A34A" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#16A34A" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gradM" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#22C55E" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#22C55E" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#4ADE80" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#4ADE80" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={3}/>
          <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false}
            tickFormatter={v => `${sym}${v>=1000?(v/1000).toFixed(0)+'K':v}`}/>
          <Tooltip content={<CustomTooltip symbol={sym} />} />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Area type="monotone" dataKey="conservative" name="Conservative" stroke="#16A34A"
            strokeWidth={2} fill="url(#gradC)" dot={false} />
          <Area type="monotone" dataKey="moderate"     name="Moderate"     stroke="#22C55E"
            strokeWidth={2.5} fill="url(#gradM)" dot={false} />
          <Area type="monotone" dataKey="aggressive"   name="Aggressive"   stroke="#4ADE80"
            strokeWidth={2} fill="url(#gradA)" dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
