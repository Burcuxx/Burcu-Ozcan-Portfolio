/*
 * Chat launcher icon: a speech bubble where three "typing" dots bounce, gather into the
 * site's signature diamond (the motif at the end of every section rule), which pops in like
 * an answer arriving, then the loop starts again. SVG (SMIL) animation runs in every major
 * browser, including iOS Safari. Visitors who prefer reduced motion see a still bubble with
 * the diamond.
 */

const BUBBLE =
  "M20.5 11.5c0 4.1-3.8 7.4-8.5 7.4-1.2 0-2.3-.2-3.3-.6L4 19.6l1.3-3.6c-1.1-1.3-1.8-2.8-1.8-4.5 0-4.1 3.8-7.4 8.5-7.4s8.5 3.3 8.5 7.4Z";
const DIAMOND = "M0-3.2 3.2 0 0 3.2-3.2 0Z";
const DUR = "4.2s";

/** Vertical bounce for a dot, delayed by `offset` (fraction of the loop). */
function bounce(offset: number) {
  const t = (n: number) => Math.min(0.44, n + offset).toFixed(3);
  return {
    keyTimes: `0;${t(0)};${t(0.06)};${t(0.12)};${t(0.2)};${t(0.26)};${t(0.32)};0.45;1`,
    values: "11.5;11.5;9.2;11.5;11.5;9.2;11.5;11.5;11.5",
  };
}

const gather = { keyTimes: "0;0.45;0.55;0.93;1", repeatCount: "indefinite", dur: DUR };

export function AssistantIcon({ className = "" }: { className?: string }) {
  return (
    <>
      <svg viewBox="0 0 24 24" className={`motion-reduce:hidden ${className}`} aria-hidden="true">
        <path
          d={BUBBLE}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {[
          { cx: 8.6, offset: 0 },
          { cx: 12, offset: 0.05 },
          { cx: 15.4, offset: 0.1 },
        ].map(({ cx, offset }) => {
          const b = bounce(offset);
          return (
            <circle key={cx} cx={cx} cy="11.5" r="1.25" fill="currentColor">
              <animate
                attributeName="cy"
                dur={DUR}
                repeatCount="indefinite"
                keyTimes={b.keyTimes}
                values={b.values}
              />
              <animate attributeName="cx" {...gather} values={`${cx};${cx};12;12;${cx}`} />
              <animate attributeName="opacity" {...gather} values="1;1;0;0;1" />
            </circle>
          );
        })}
        <g transform="translate(12 11.5)">
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              dur={DUR}
              repeatCount="indefinite"
              keyTimes="0;0.5;0.68;1"
              values="-45;-45;0;0"
            />
            <path d={DIAMOND} fill="currentColor" transform="scale(0)">
              <animateTransform
                attributeName="transform"
                type="scale"
                dur={DUR}
                repeatCount="indefinite"
                keyTimes="0;0.5;0.6;0.66;0.86;0.94;1"
                values="0;0;1.25;1;1;0;0"
                calcMode="spline"
                keySplines="0 0 1 1;0.3 0 0.2 1;0.4 0 0.6 1;0 0 1 1;0.5 0 0.8 0.4;0 0 1 1"
              />
            </path>
          </g>
        </g>
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`hidden motion-reduce:block ${className}`}
        aria-hidden="true"
      >
        <path
          d={BUBBLE}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d={DIAMOND} fill="currentColor" transform="translate(12 11.5)" />
      </svg>
    </>
  );
}
