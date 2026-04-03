import { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Bar } from 'recharts';
import  { Block, BLOCK_TYPE } from '../../types';


export function BarChartWidget({ block }: { block: Block }) {
  if (block.type !== BLOCK_TYPE.BarChart) return null;

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={block.data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 'var(--text-xs)', fill: 'var(--color-text-muted)' }}
        />
        <YAxis
          tick={{ fontSize: 'var(--text-xs)', fill: 'var(--color-text-muted)' }}
        />
        <Tooltip contentStyle={{ fontSize: 'var(--text-sm)' }} />
        <Bar
          dataKey="value"
          fill="var(--color-chart-red)"
          radius={[2, 2, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
