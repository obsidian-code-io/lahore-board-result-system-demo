import { CONTACT } from "@/lib/result/map-record";

export function SiteFooter() {
  return (
    <footer className="border-bise-rule/40 mt-auto border-t">
      <div className="text-bise-ink/60 mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-3.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          Powered by the Board of Intermediate and Secondary Education, Lahore
          (Computer Section)
        </p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={`https://${CONTACT.website}`}
            className="hover:text-bise-royal underline underline-offset-2"
          >
            {CONTACT.website}
          </a>
          <a
            href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}
            className="hover:text-bise-royal font-mono"
          >
            {CONTACT.phone}
          </a>
        </p>
      </div>
    </footer>
  );
}
