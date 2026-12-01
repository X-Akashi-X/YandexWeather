import type { PressureChartItem } from "@ts/props";
import styles from "./detailsPressureChart.module.scss";
import {
  PRESSURE_CHART_NORMAL_MAX,
  PRESSURE_CHART_NORMAL_MIN,
} from "@constants/components/pressureTimeLineChart";
import {
  Rectangle,
  LineChart,
  type RectangleProps,
  XAxis,
  ReferenceArea,
  Line,
  YAxis,
} from "recharts";
import { getPressureCategory } from "@utils/categories/categories";
import { DETAILS_TW_CHART_STEP } from "@constants/components/details";

const DetailsPressureChart = ({
  items,
  ref,
}: {
  items: PressureChartItem[];
  ref: React.RefObject<HTMLDivElement | null>;
}) => {
  const width = items.length * DETAILS_TW_CHART_STEP;

  const renderPressureNormalLine = (props: RectangleProps) => {
    const { x, y, width, height } = props;

    return (
      <Rectangle
        x={x}
        y={y}
        width={width}
        height={height}
        radius={6}
        fill="rgb(51, 193, 21)"
        fillOpacity={0.08}
      />
    );
  };

  return (
    <div className={styles.main_wrapper} ref={ref}>
      <h3>
        Давление <span>норма 751−765 мм рт. ст.</span>
      </h3>
      <div>
        <LineChart
          width={width}
          height={170}
          data={items}
          style={{ cursor: "pointer" }}
        >
          <defs>
            <linearGradient id="pressureGradient" x1="0" y1="0" x2="1" y2="0">
              {items.map((item, i) => (
                <stop
                  key={item.label}
                  offset={`${(i / (items.length - 1)) * 100}%`}
                  stopColor={getPressureCategory(item.value).color}
                />
              ))}
            </linearGradient>
          </defs>
          <YAxis hide domain={[735, 780]} />
          <XAxis
            xAxisId="value"
            dataKey="value"
            orientation="bottom"
            tickLine={false}
            axisLine={false}
            interval={0}
            padding={{ left: 40, right: 40 }}
            tick={{
              fill: "black",
              fontSize: 18,
              style: { fontWeight: "var(--week-bold-text)" },
            }}
          />
          <ReferenceArea
            y1={PRESSURE_CHART_NORMAL_MIN}
            y2={PRESSURE_CHART_NORMAL_MAX}
            shape={renderPressureNormalLine}
          />
          <Line
            type="monotone"
            dataKey="value"
            xAxisId="value"
            stroke="url(#pressureGradient)"
            strokeWidth={3}
            activeDot={false}
            dot={({ cx, cy, index }) => (
              <circle
                key={index}
                cx={cx}
                cy={cy}
                r={5}
                fill={getPressureCategory(items[index].value).color}
              />
            )}
          />
        </LineChart>
      </div>
    </div>
  );
};

export default DetailsPressureChart;
