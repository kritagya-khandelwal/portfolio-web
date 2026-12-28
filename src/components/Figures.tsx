import type { CSSProperties } from 'react';

// Each animated part says when it starts (d) and how long it takes (l), both as
// fractions of the scene. The .go-* classes turn that into movement.
const at = (
  d: number,
  l: number,
  extra: Record<string, string | number> = {}
) => ({ '--d': d, '--l': l, ...extra }) as CSSProperties;

const box = {
  viewBox: '0 0 800 600',
  role: 'img',
  className: 'h-full w-full',
} as const;

function Latency() {
  const x = (ms: number) => 40 + (ms / 3000) * 700;
  const time = at(0.28, 0.57, { '--to': 350 / 3000 });
  return (
    <svg
      {...box}
      aria-label="A bar 3000 milliseconds long shrinks to 350 milliseconds."
    >
      {[0, 1000, 2000, 3000].map((ms) => (
        <g key={ms}>
          <line
            x1={x(ms)}
            x2={x(ms)}
            y1="270"
            y2="480"
            stroke="var(--faint)"
            strokeWidth="2"
          />
          <text
            x={x(ms)}
            y="515"
            textAnchor={ms ? 'middle' : 'start'}
            className="fig-text"
          >
            {ms}ms
          </text>
        </g>
      ))}
      <text
        x="36"
        y="225"
        className="fig-count"
        data-from="3000"
        data-to="350"
        data-start="0.28"
        data-length="0.57"
      >
        350ms
      </text>
      <rect
        x="40"
        y="300"
        width="700"
        height="140"
        fill="var(--faint)"
        opacity="0.5"
      />
      <rect
        x="40"
        y="300"
        width="700"
        height="140"
        className="go-shrink"
        style={time}
      />
    </svg>
  );
}

function Bulk() {
  const batches = 5;
  const per = 3;
  const top = 92;
  return (
    <svg
      {...box}
      aria-label="Rows of a CSV leave in batches, pass through Temporal, and arrive processed."
    >
      <text x="20" y="62" className="fig-text fig-strong">
        CSV
      </text>
      <text x="580" y="62" className="fig-text fig-strong">
        Processed
      </text>
      {[20, 580].map((x) => (
        <rect
          key={x}
          x={x}
          y="80"
          width="200"
          height="450"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="3"
        />
      ))}
      <path d="M220 305 H580" stroke="var(--faint)" strokeWidth="84" />
      {Array.from({ length: batches }, (_, b) => {
        const time = at(0.04 + b * 0.18, 0.18);
        const cy = top + b * 87 + 43;
        return (
          <g
            key={b}
            className="go-through"
            style={{ ...time, '--mid': `${305 - cy}px` } as CSSProperties}
          >
            {Array.from({ length: per }, (_, r) => {
              const y = top + b * 87 + r * 28;
              return [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={34 + c * 59}
                  y={y}
                  width="52"
                  height="20"
                  className="go-tint"
                />
              ));
            })}
          </g>
        );
      })}
      <rect x="315" y="215" width="170" height="180" fill="var(--ink)" />
      <text
        x="400"
        y="313"
        textAnchor="middle"
        className="fig-text fig-strong"
        style={{ fill: 'var(--paper)' }}
      >
        Temporal
      </text>
    </svg>
  );
}

function Graph() {
  const context = [
    [600, 90],
    [720, 190],
    [560, 225],
    [710, 330],
    [585, 385],
    [700, 480],
    [570, 525],
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
    [3, 4],
    [4, 5],
    [4, 6],
  ];
  return (
    <svg
      {...box}
      aria-label="Agents reach connected context through the Context Graph, and a path to one production issue is traced."
    >
      {[130, 305, 480].map((y, i) => (
        <path
          key={y}
          d={`M150 ${y} C 230 ${y}, 220 305, 280 305`}
          pathLength={1}
          className="fig-line go-draw"
          style={at(0.04 + i * 0.05, 0.18)}
        />
      ))}
      {[0, 2, 4, 6].map((n, i) => (
        <path
          key={n}
          d={`M440 305 C 500 305, 490 ${context[n][1]}, ${context[n][0]} ${context[n][1]}`}
          pathLength={1}
          className="fig-line go-draw"
          style={at(0.24 + i * 0.04, 0.18)}
        />
      ))}
      {links.map(([a, b], i) => (
        <path
          key={i}
          d={`M${context[a].join(' ')} L${context[b].join(' ')}`}
          pathLength={1}
          className="fig-line go-draw"
          style={at(0.36 + i * 0.03, 0.12)}
        />
      ))}
      <path
        d="M150 130 C 230 130, 220 305, 280 305 H440 C 500 305, 490 385, 585 385 L700 480"
        pathLength={1}
        className="fig-line go-draw"
        style={{ ...at(0.64, 0.24), stroke: 'var(--hot)', strokeWidth: 9 }}
      />
      {[130, 305, 480].map((y) => (
        <g key={y}>
          <rect
            x="20"
            y={y - 36}
            width="130"
            height="72"
            fill="var(--paper)"
            stroke="var(--ink)"
            strokeWidth="3"
          />
          <text x="85" y={y + 8} textAnchor="middle" className="fig-text">
            Agent
          </text>
        </g>
      ))}
      {context.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="19" fill="var(--ink)" />
      ))}
      <circle
        cx="700"
        cy="480"
        r="26"
        fill="var(--hot)"
        className="go-show"
        style={at(0.86, 0.03)}
      />
      <text
        x="770"
        y="545"
        textAnchor="end"
        className="fig-text fig-strong go-show"
        style={at(0.88, 0.04)}
      >
        Issue found
      </text>
      <rect x="270" y="245" width="180" height="120" fill="var(--ink)" />
      <text
        x="360"
        y="297"
        textAnchor="middle"
        className="fig-text fig-strong"
        style={{ fill: 'var(--paper)' }}
      >
        Context
      </text>
      <text
        x="360"
        y="328"
        textAnchor="middle"
        className="fig-text fig-strong"
        style={{ fill: 'var(--paper)' }}
      >
        Graph
      </text>
    </svg>
  );
}

function Collator() {
  return (
    <svg
      {...box}
      aria-label="Data from 25 services is gathered into one table."
    >
      <text x="20" y="62" className="fig-text fig-strong">
        25+ services
      </text>
      <text x="530" y="62" className="fig-text fig-strong">
        One result
      </text>
      <rect
        x="530"
        y="80"
        width="250"
        height="460"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {Array.from({ length: 25 }, (_, i) => (
        <rect
          key={i}
          x={20 + (i % 5) * 76}
          y={80 + Math.floor(i / 5) * 94}
          width="64"
          height="82"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="3"
        />
      ))}
      {Array.from({ length: 25 }, (_, i) => {
        const x = 30 + (i % 5) * 76;
        const y = 115 + Math.floor(i / 5) * 94;
        const order = (i % 5) * 5 + Math.floor(i / 5);
        return (
          <g
            key={i}
            className="go-move"
            style={at(0.04 + order * 0.026, 0.24, {
              '--x': `${548 - x}px`,
              '--y': `${92 + order * 17.6 - y}px`,
            })}
          >
            <rect
              x={x}
              y={y}
              width="44"
              height="13"
              fill="var(--hot)"
              className="go-stretch"
            />
          </g>
        );
      })}
    </svg>
  );
}

function Analytics() {
  const services = Array.from({ length: 7 }, (_, i) => 105 + i * 66);
  const files = Array.from({ length: 10 }, (_, k) => [
    448 + (k % 2) * 76,
    100 + Math.floor(k / 2) * 86,
  ]);
  const answer = [140, 96, 120, 64];
  // Five batches leave hydration one after another; each lands as a row of files.
  const batch = (b: number) => 0.26 + b * 0.065;
  return (
    <svg
      {...box}
      aria-label="Data from 50+ services is hydrated in batches into Parquet files on S3, and DuckDB queries them for an answer."
    >
      <text x="20" y="62" className="fig-text fig-strong">
        50+ services
      </text>
      <text x="430" y="62" className="fig-text fig-strong">
        S3 Parquet
      </text>
      {services.map((y, i) => (
        <path
          key={y}
          d={`M150 ${y} C 190 ${y}, 180 305, 215 305`}
          pathLength={1}
          className="fig-line go-draw"
          style={at(0.04 + i * 0.025, 0.16)}
        />
      ))}
      {services.map((y) => (
        <rect
          key={y}
          x="20"
          y={y - 25}
          width="130"
          height="50"
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="3"
        />
      ))}
      <path
        d="M365 305 H430"
        pathLength={1}
        className="fig-line go-draw"
        style={at(0.22, 0.06)}
      />
      {[0, 1, 2, 3, 4].map((b) => (
        <g
          key={b}
          className="go-move"
          style={at(batch(b), 0.06, {
            '--x': `${448 - 231}px`,
            '--y': `${100 + b * 86 - 270}px`,
          })}
        >
          <rect x="231" y="270" width="134" height="70" fill="var(--hot)" />
        </g>
      ))}
      <rect x="215" y="245" width="150" height="120" fill="var(--ink)" />
      <text
        x="290"
        y="313"
        textAnchor="middle"
        className="fig-text fig-strong"
        style={{ fill: 'var(--paper)' }}
      >
        Hydration
      </text>
      <rect
        x="430"
        y="80"
        width="170"
        height="450"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="3"
      />
      {files.map(([x, y], k) => (
        <g
          key={k}
          className="go-show"
          style={at(batch(Math.floor(k / 2)) + 0.05, 0.02)}
        >
          {[0, 1, 2].map((c) => (
            <rect
              key={c}
              x={x + c * 21}
              y={y}
              width="16"
              height="70"
              fill="var(--ink)"
            />
          ))}
        </g>
      ))}
      <path
        d="M600 305 C 650 305, 640 125, 640 125"
        pathLength={1}
        className="fig-line go-draw"
        style={{ ...at(0.6, 0.1), stroke: 'var(--hot)', strokeWidth: 6 }}
      />
      <rect x="640" y="80" width="140" height="90" fill="var(--ink)" />
      <text
        x="710"
        y="133"
        textAnchor="middle"
        className="fig-text fig-strong"
        style={{ fill: 'var(--paper)' }}
      >
        DuckDB
      </text>
      <text
        x="640"
        y="250"
        className="fig-text fig-strong go-show"
        style={at(0.72, 0.04)}
      >
        Answer
      </text>
      {answer.map((w, i) => (
        <rect
          key={i}
          x="640"
          y={275 + i * 55}
          width={w}
          height="36"
          fill="var(--hot)"
          className="go-grow"
          style={at(0.74 + i * 0.05, 0.12)}
        />
      ))}
    </svg>
  );
}

export const figures = [Latency, Analytics, Bulk, Graph, Collator];
