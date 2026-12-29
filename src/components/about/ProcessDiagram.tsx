import { processSteps } from "../../content/portfolio";
import "./ProcessDiagram.css";

const HEXAGON_WIDTH = 212.49;
const HEXAGON_HEIGHT = 106.17;
const STEP_X = [0, 242.84, 485.69, 728.53, 971.38];
const CONNECTOR_OFFSET = 30.36;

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
  return (
    <div className="process-diagram">
      <svg
        viewBox="0 0 1214 212"
        role="img"
        aria-label="Software development lifecycle: Design, Development, Testing, Deployment and Maintenance"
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
          const x = STEP_X[index];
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
              {index < processSteps.length - 1 ? (
                <line
                  x1={x + HEXAGON_WIDTH}
                  y1={HEXAGON_HEIGHT / 2}
                  x2={x + HEXAGON_WIDTH + CONNECTOR_OFFSET}
                  y2={HEXAGON_HEIGHT / 2}
                  stroke="#63ccca"
                  strokeWidth="1.5"
                />
              ) : null}
            </g>
          );
        })}

        <path
          d="M1104 122 C1104 196 106 196 106 122"
          fill="none"
          stroke="#63ccca"
          strokeWidth="1.5"
          markerEnd="url(#process-arrow)"
        />
      </svg>
    </div>
  );
};

export default ProcessDiagram;
