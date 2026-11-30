import { MapPin } from "lucide-react";
import { fullAddress, pharmacy } from "@/content/site";

/**
 * Full-width Google Map at the bottom of every page, directly above the
 * footer. The address card sits over the map, so the address and a way to
 * get directions are there even while the map loads or if it fails.
 */
export function MapBand() {
  return (
    <section aria-labelledby="map-heading" className="relative border-t border-line bg-mist">
      {/* Shown until the map paints over it */}
      <p className="absolute inset-x-0 top-1/3 text-center text-ink-soft" aria-hidden>
        Loading map…
      </p>
      <iframe
        title={`Google Map showing ${pharmacy.name}`}
        src={pharmacy.mapsEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        // Keyboard users get the same information from the address card and
        // its directions button, so the map itself stays out of the tab order.
        tabIndex={-1}
        className="relative block h-[380px] w-full border-0 sm:h-[440px]"
      />
      <div className="absolute inset-x-4 bottom-4 sm:inset-x-auto sm:bottom-6 sm:left-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] sm:w-[22rem]">
        <div className="rounded-2xl bg-white p-5 shadow-[0_20px_40px_-20px_rgb(13_43_64/0.6)] ring-1 ring-line">
          <h2 id="map-heading" className="text-xl font-bold">
            {pharmacy.name}
          </h2>
          <p className="mt-1 text-ink-soft">{fullAddress}</p>
          <a
            href={pharmacy.mapsUrl}
            target="_blank"
            rel="noopener"
            className="btn mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-blue px-5 py-3 font-bold text-white hover:bg-blue-deep"
          >
            <MapPin className="size-4" aria-hidden />
            Get directions
            <span className="sr-only">(opens Google Maps in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
