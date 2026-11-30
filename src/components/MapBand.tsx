import { pharmacy } from "@/content/site";
import { PinIcon } from "./icons";

/**
 * Full-width Google Map at the bottom of every page, directly above the
 * footer (which carries the address and hours).
 */
export function MapBand() {
  return (
    <section aria-labelledby="map-heading" className="relative border-t border-line">
      <h2 id="map-heading" className="sr-only">
        Map
      </h2>
      <iframe
        title={`Google Map showing ${pharmacy.name}`}
        src={pharmacy.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-[340px] w-full border-0 bg-mist sm:h-[440px]"
      />
      <a
        href={pharmacy.mapsUrl}
        target="_blank"
        rel="noopener"
        className="absolute bottom-5 left-4 inline-flex items-center gap-2 rounded-full bg-blue px-5 py-3 font-bold text-white shadow-lg hover:bg-blue-deep sm:left-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
      >
        <PinIcon className="size-4" />
        Get directions
        <span className="sr-only">(opens Google Maps in a new tab)</span>
      </a>
    </section>
  );
}
