import { processSteps } from "../../content/portfolio";
import { useLocale } from "../../i18n/LocaleContext";
import "./ProcessDiagram.css";

const HEXAGON_WIDTH = 212.49;
const HEXAGON_HEIGHT = 106.17;
const CONNECTOR_GAP = 30.36;
const VIEWBOX_HEIGHT = 212;
const STEP_OFFSET = HEXAGON_WIDTH + CONNECTOR_GAP;
const STEP_COUNT = processSteps.length;
const TOTAL_WIDTH =
  STEP_COUNT * HEXAGON_WIDTH + (STEP_COUNT - 1) * CONNECTOR_GAP;
const LOOP_Y = HEXAGON_HEIGHT + 16;
const LOOP_CONTROL_Y = VIEWBOX_HEIGHT - 16;
const STROKE_COLOR = "var(--color-accent)";

const hexagonPoints = (x: number) => {
  const halfHeight = HEXAGON_HEIGHT / 2;
  const notch = HEXAGON_WIDTH * 0.25;
  const right = x + HEXAGON_WIDTH;

  return [
    `${x + notch},0`,
    `${right - notch},0`,
    `${right},${halfHeight}`,
    `${right - notch},${HEXAGON_HEIGHT}`,
    `${x + notch},${HEXAGON_HEIGHT}`,
    `${x},${halfHeight}`,
  ].join(" ");
};

const firstCenterX = HEXAGON_WIDTH / 2;
const lastCenterX = (STEP_COUNT - 1) * STEP_OFFSET + HEXAGON_WIDTH / 2;
const loopPath = `M ${lastCenterX} ${LOOP_Y} C ${lastCenterX} ${LOOP_CONTROL_Y} ${firstCenterX} ${LOOP_CONTROL_Y} ${firstCenterX} ${LOOP_Y}`;

const steps = processSteps.map((step, index) => {
  const x = index * STEP_OFFSET;

  return {
    step,
    x,
    centerX: x + HEXAGON_WIDTH / 2,
    points: hexagonPoints(x),
  };
});

const ProcessDiagram = () => {
  const { t } = useLocale();

  return (
    <div className="process-diagram">
      <svg
        viewBox={`0 0 ${TOTAL_WIDTH} ${VIEWBOX_HEIGHT}`}
        role="img"
        aria-label={t.about.processLabel}
      >
        <defs>
          <marker
            id="process-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="7"
            refY="5"
            orient="auto"
          >
            <path
              d="M1,1 L8,5 L1,9"
              fill="none"
              stroke={STROKE_COLOR}
              strokeWidth="1.5"
            />
          </marker>
        </defs>

        {steps.map(({ step, x, centerX, points }, index) => (
          <g key={step}>
            <polygon
              points={points}
              fill="rgba(32, 34, 27, 0.4)"
              stroke={STROKE_COLOR}
              strokeWidth="1.5"
            />
            <text
              x={centerX}
              y={HEXAGON_HEIGHT / 2 + 4}
              textAnchor="middle"
              className="process-diagram__label"
            >
              {step}
            </text>
            {index < STEP_COUNT - 1 ? (
              <line
                x1={x + HEXAGON_WIDTH}
                y1={HEXAGON_HEIGHT / 2}
                x2={x + STEP_OFFSET}
                y2={HEXAGON_HEIGHT / 2}
                stroke={STROKE_COLOR}
                strokeWidth="1.5"
              />
            ) : null}
          </g>
        ))}

        {STEP_COUNT > 1 ? (
          <path
            d={loopPath}
            fill="none"
            stroke={STROKE_COLOR}
            strokeWidth="1.5"
            markerEnd="url(#process-arrow)"
          />
        ) : null}
      </svg>
    </div>
  );
};

export default ProcessDiagram;
