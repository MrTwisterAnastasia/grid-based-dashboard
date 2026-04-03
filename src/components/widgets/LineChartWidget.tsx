import { ResponsiveContainer, LineChart, XAxis, YAxis, Tooltip, Line } from 'recharts';
import { Block, BLOCK_TYPE } from '../../types';

export function LineChartWidget({ block }: { block: Block }) {
  if (block.type !== BLOCK_TYPE.LineChart) return null;

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={block.data} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 'var(--text-xs)', fill: 'var(--color-text-muted)' }}
        />
        <YAxis
          tick={{ fontSize: 'var(--text-xs)', fill: 'var(--color-text-muted)' }}
        />
        <Tooltip contentStyle={{ fontSize: 'var(--text-sm)' }} />
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--color-chart-blue)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
