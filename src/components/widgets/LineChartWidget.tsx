import {
  ResponsiveContainer,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from "recharts";
import { Block, BLOCK_TYPE } from "../../types";
import { CHART_MARGIN, AXIS_TICK, TOOLTIP_STYLE } from "../../config/widgets";

export function LineChartWidget({ block }: { block: Block }) {
  if (block.type !== BLOCK_TYPE.LineChart) {
    return null;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={block.data} margin={CHART_MARGIN}>
        <XAxis dataKey="label" tick={AXIS_TICK} />
        <YAxis tick={AXIS_TICK} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--color-brand)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
