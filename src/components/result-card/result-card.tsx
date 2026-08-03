import type { ResultCard } from "@/lib/result/types";

import { CandidateTable } from "./candidate-table";
import { CardHeader } from "./card-header";
import { GradeScaleTable } from "./grade-scale-table";
import { BiseLogo } from "./graphics/bise-logo";
import { FooterWave } from "./graphics/footer-wave";
import { Rosette } from "./graphics/rosette";
import { IdentityPanel } from "./identity-panel";
import { MarksTable } from "./marks-table";
import { PercentageNote } from "./percentage-note";
import { PolyBackground } from "./poly-background";
import { RemarksNote } from "./remarks-note";
import { SignatureBox } from "./signature-box";
import { VerifyBox } from "./verify-box";

type ResultCardSheetProps = {
  result: ResultCard;
  showQr: boolean;
  qrSvg: string | null;
};

export function ResultCardSheet({
  result,
  showQr,
  qrSvg,
}: ResultCardSheetProps) {
  return (
    <div className="result-sheet">
      <PolyBackground />

      <div
        style={{
          position: "absolute",
          left: 423,
          top: 854,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Rosette width={208} />
      </div>

      <div style={{ position: "absolute", left: 42, top: 32, zIndex: 2 }}>
        <span className="crest-seal">
          <BiseLogo src={result.logoUrl} width={88} height={96} />
        </span>
      </div>

      <CardHeader examTitle={result.examTitle} />
      <CandidateTable result={result} />
      <IdentityPanel result={result} showQr={showQr} qrSvg={qrSvg} />
      <MarksTable
        subjects={result.subjects}
        totals={{
          totalMarks: result.totalMarks,
          obtainedMarks: result.obtainedMarks,
          grade: result.grade,
          result: result.result,
        }}
      />
      <RemarksNote result={result} />
      <PercentageNote percentage={result.percentage} />
      <GradeScaleTable bands={result.gradeBands} />
      <VerifyBox steps={result.verifySteps} />
      <SignatureBox />

      {/* Bottom-left corner flourish, behind everything. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <FooterWave width={200} />
      </div>
    </div>
  );
}
