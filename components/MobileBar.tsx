import { site } from "@/content/site";
import { Button } from "./Button";

/** Fixed bottom bar on phones (under 768px): Get directions and Call. */
export function MobileBar() {
  return (
    <div
      data-track-place="bottom-bar"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-page px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden print:hidden"
    >
      <div className="mx-auto flex max-w-md gap-3">
        <Button href={site.directionsUrl} className="flex-[1.4]">
          Get directions
        </Button>
        <Button href={site.phone.tel} variant="secondary" className="flex-1">
          Call
        </Button>
      </div>
    </div>
  );
}
