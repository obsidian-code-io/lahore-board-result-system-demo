import type { ResultCard } from "@/lib/result/types";

import { CandidateTable } from "./candidate-table";
import { CardHeader } from "./card-header";
import { ContactFooter } from "./contact-footer";
import { GradeScaleTable } from "./grade-scale-table";
import { Guilloche } from "./graphics/guilloche";
import { IdentityPanel } from "./identity-panel";
import { LeftRail } from "./left-rail";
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

/**
 * The A4 sheet. Owns composition and z-order only — every region positions itself
 * from the measured geometry in
 * docs/superpowers/specs/2026-07-30-bise-result-card-design.md.
 *
 * Order matters: the background sits at the bottom, the frame bands last so they
 * overlay the footer rows at the page edges.
 */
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
          left: 432,
          top: 851,
          width: 170,
          height: 170,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        <Guilloche size={170} />
      </div>

      <LeftRail logoUrl={result.logoUrl} sessionYear={result.sessionYear} />
      <CardHeader examTitle={result.examTitle} />
      <CandidateTable result={result} />
      <IdentityPanel result={result} showQr={showQr} qrSvg={qrSvg} />
      <MarksTable subjects={result.subjects} />
      <SummaryTiles result={result} />
      <RemarksNote result={result} />
      <GradeScaleTable bands={result.gradeBands} />
      <VerifyBox steps={result.verifySteps} />
      <SignatureBox signatureUrl={result.signatureUrl} />
      <ContactFooter contact={result.contact} />
      <PageFrame />
    </div>
  );
}
