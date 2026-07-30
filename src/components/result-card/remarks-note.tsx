import type { ResultCard } from "@/lib/result/types";

import { numberToWords } from "@/lib/result/number-to-words";

/** The computed remarks sentence plus the notifications placeholder line. */
export function RemarksNote({ result }: { result: ResultCard }) {
  const verdict = result.result === "PASS" ? "passed" : "failed";
  const words = numberToWords(result.obtainedMarks);

  return (
    <div
      style={{
        position: "absolute",
        left: 31,
        top: 816,
        width: 522,
        height: 30,
        zIndex: 2,
        fontSize: 13,
        fontWeight: 700,
        color: "var(--ink-deep)",
        lineHeight: 1.35,
      }}
    >
      <div style={{ whiteSpace: "nowrap" }}>
        {`The Candidate has ${verdict} and obtained mark ${words} Only.`}
      </div>
      <div style={{ whiteSpace: "nowrap" }}>Space for other Notifications</div>
    </div>
  );
}
