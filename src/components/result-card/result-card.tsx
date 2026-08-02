import type { ResultCard } from "@/lib/result/types";

import { CandidateTable } from "./candidate-table";
import { CardHeader } from "./card-header";
import { ContactFooter } from "./contact-footer";
import { GradeScaleTable } from "./grade-scale-table";
import { BiseLogo } from "./graphics/bise-logo";
import { Guilloche } from "./graphics/guilloche";
import { IdentityPanel } from "./identity-panel";
import { MarksTable } from "./marks-table";
import { PageFrame } from "./page-frame";
import { PolyBackground } from "./poly-background";
import { RemarksNote } from "./remarks-note";
import { SignatureBox } from "./signature-box";
import { SummaryTiles } from "./summary-tiles";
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
          width: 208,
          height: 208,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Guilloche
          size={208}
          outerStroke="var(--rosette-outer)"
          middleStroke="var(--rosette-middle)"
          coreStroke="var(--rosette-core)"
        />
      </div>

      <div style={{ position: "absolute", left: 42, top: 32, zIndex: 2 }}>
        <span className="crest-seal">
          <BiseLogo src={result.logoUrl} width={88} height={96} />
        </span>
      </div>

      <CardHeader examTitle={result.examTitle} />
      <CandidateTable result={result} />
      <IdentityPanel result={result} showQr={showQr} qrSvg={qrSvg} />
      <MarksTable subjects={result.subjects} />
      <SummaryTiles result={result} />
      <RemarksNote result={result} />
      <GradeScaleTable bands={result.gradeBands} />
      <VerifyBox steps={result.verifySteps} />
      <SignatureBox />
      <ContactFooter contact={result.contact} />
      <PageFrame />
    </div>
  );
}
