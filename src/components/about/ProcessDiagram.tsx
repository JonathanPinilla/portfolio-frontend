import { processSteps } from "../../content/portfolio";
import { useLocale } from "../../i18n/LocaleContext";
import "./ProcessDiagram.css";

const HEXAGON_WIDTH = 212.49;
const HEXAGON_HEIGHT = 106.17;
const CONNECTOR_GAP = 30.36;
const VIEWBOX_HEIGHT = 212;
const LOOP_Y = HEXAGON_HEIGHT + 16;
const LOOP_CONTROL_Y = VIEWBOX_HEIGHT - 16;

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

const ProcessDiagram = () => {
  const { t } = useLocale();

  const stepCount = processSteps.length;
  const stepOffset = HEXAGON_WIDTH + CONNECTOR_GAP;
  const totalWidth =
    stepCount * HEXAGON_WIDTH + (stepCount - 1) * CONNECTOR_GAP;
  const firstCenterX = HEXAGON_WIDTH / 2;
  const lastCenterX =
    (stepCount - 1) * stepOffset + HEXAGON_WIDTH / 2;
  const loopPath = `M ${lastCenterX} ${LOOP_Y} C ${lastCenterX} ${LOOP_CONTROL_Y} ${firstCenterX} ${LOOP_CONTROL_Y} ${firstCenterX} ${LOOP_Y}`;

  return (
    <div className="process-diagram">
      <svg
        viewBox={`0 0 ${totalWidth} ${VIEWBOX_HEIGHT}`}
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
            <path d="M1,1 L8,5 L1,9" fill="none" stroke="#63ccca" strokeWidth="1.5" />
          </marker>
        </defs>

        {processSteps.map((step, index) => {
          const x = index * stepOffset;
          const centerX = x + HEXAGON_WIDTH / 2;

          return (
            <g key={step}>
              <polygon
                points={hexagonPoints(x)}
                fill="rgba(32, 34, 27, 0.4)"
                stroke="#63ccca"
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
              {index < stepCount - 1 ? (
                <line
                  x1={x + HEXAGON_WIDTH}
                  y1={HEXAGON_HEIGHT / 2}
                  x2={x + HEXAGON_WIDTH + CONNECTOR_GAP}
                  y2={HEXAGON_HEIGHT / 2}
                  stroke="#63ccca"
                  strokeWidth="1.5"
                />
              ) : null}
            </g>
          );
        })}

        {stepCount > 1 ? (
          <path
            d={loopPath}
            fill="none"
            stroke="#63ccca"
            strokeWidth="1.5"
            markerEnd="url(#process-arrow)"
          />
        ) : null}
      </svg>
    </div>
  );
};

export default ProcessDiagram;
