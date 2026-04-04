import {
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";
import { Block, BLOCK_TYPE } from "../../types";

const CHART_MARGIN = { top: 0, right: 0, bottom: 0, left: -20 };
const AXIS_TICK = {
  fontSize: "var(--text-xs)",
  fill: "var(--color-text-muted)",
};
const TOOLTIP_STYLE = { fontSize: "var(--text-sm)" };
const BAR_RADIUS: [number, number, number, number] = [2, 2, 0, 0];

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
