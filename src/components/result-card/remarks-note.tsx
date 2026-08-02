import type { ResultCard } from "@/lib/result/types";

import { numberToWords } from "@/lib/result/number-to-words";

const NOTE_ITEMS = [
  "This provisional result intimation is issued as a notice only, errors and omissions excepted. If a candidate finds any discrepancy in the Result Intimation or desires correction of the particulars, he/she may contact the Board within 30 days after declaration of the result. Any entry appearing in it does not itself confer any right or privilege independently for the grant of proper certificate, which will be issued under the Rules / Regulations.",
  "A candidate intending to apply for re-checking of his/her paper/s may apply Online within 15 days after declaration of the result.",
];

const ROMAN = ["i", "ii", "iii", "iv", "v"];

export function RemarksNote({ result }: { result: ResultCard }) {
  const verdict = result.result === "PASS" ? "passed" : "failed";
  const words = numberToWords(result.obtainedMarks);

  return (
    <div
      style={{
        position: "absolute",
        left: 31.8,
        top: 797,
        width: 565,
        zIndex: 2,
        color: "var(--ink-deep)",
        fontWeight: 700,
      }}
    >
      <div style={{ fontSize: 13, lineHeight: 1.4, whiteSpace: "nowrap" }}>
        {`The Candidate has ${verdict} and obtained mark ${words} Only.`}
      </div>
      <div style={{ fontSize: 11.5, lineHeight: 1.4 }}>NOTE:</div>
      {NOTE_ITEMS.map((item, index) => (
        <p
          key={ROMAN[index]}
          style={{
            margin: 0,
            fontSize: 11.5,
            lineHeight: 1.32,
            textAlign: "justify",
          }}
        >
          {`(${ROMAN[index]}) ${item}`}
        </p>
      ))}
    </div>
  );
}
