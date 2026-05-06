import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { categoryConfig } from '../../data/strategies';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="card p-3 text-xs shadow-card-md">
      <div className="font-semibold" style={{ color: payload[0].payload.color }}>{payload[0].name}</div>
      <div className="font-mono font-bold text-[var(--text-primary)]">{payload[0].value}%</div>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight="700">
    {`${(percent * 100).toFixed(0)}%`}
  </text>;
};

export default function PortfolioDonut({ recommendations }) {
  const data = useMemo(() => {
    if (!recommendations.length) return [];
    const counts = {};
    recommendations.forEach(r => { counts[r.category] = (counts[r.category] || 0) + r.matchScore; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts).map(([cat, val]) => ({
      name: categoryConfig[cat]?.label || cat,
      value: Math.round((val / total) * 100),
      color: categoryConfig[cat]?.color || '#16A34A',
    }));
  }, [recommendations]);

  if (!data.length) return null;

  return (
    <div>
      <h3 className="font-semibold text-[var(--text-primary)] mb-0.5">Portfolio Allocation</h3>
      <p className="text-xs text-[var(--text-secondary)] mb-5">Suggested distribution by category</p>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
            labelLine={false} label={renderLabel} dataKey="value" animationBegin={0} animationDuration={800}>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
