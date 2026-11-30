import { pharmacy } from "@/content/site";
import { CalendarCheck, MapPin, Phone } from "lucide-react";

/** Fixed to the bottom of small screens so the three things people come for are one tap away. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center gap-0.5 py-2.5 text-sm font-bold transition-colors duration-100";
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <a href={pharmacy.phoneHref} className={`${item} text-blue active:bg-mist`}>
        <Phone className="size-5" aria-hidden />
        Call
      </a>
      <a href={pharmacy.mapsUrl} className={`${item} text-ink active:bg-mist`}>
        <MapPin className="size-5" aria-hidden />
        Directions
      </a>
      <a href={pharmacy.bookingUrl} className={`${item} bg-amber text-ink active:bg-amber-deep`}>
        <CalendarCheck className="size-5" aria-hidden />
        Book a vaccine
      </a>
    </nav>
  );
}
