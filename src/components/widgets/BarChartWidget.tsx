import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";
import { Block, BLOCK_TYPE } from "../../types";
import { CHART_MARGIN, AXIS_TICK, TOOLTIP_STYLE, BAR_RADIUS } from "../../config/widgets";

export function BarChartWidget({ block }: { block: Block }) {
  if (block.type !== BLOCK_TYPE.BarChart) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={block.data} margin={CHART_MARGIN}>
        <XAxis dataKey="label" tick={AXIS_TICK} />
        <YAxis tick={AXIS_TICK} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar
          dataKey="value"
          fill="var(--color-bar-chart)"
          radius={BAR_RADIUS}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
