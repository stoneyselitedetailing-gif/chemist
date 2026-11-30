"use client";

import { useEffect, useState } from "react";
import { pharmacy, fullAddress } from "@/content/site";
import { openStatus, type OpenStatus } from "@/lib/hours";

/**
 * Opening hours and contact details, laid out like the label a pharmacist
 * sticks on your medicine: status, directions, then the pharmacy's details
 * in the small print below a tear line.
 */
export function DispensingLabel({ className = "" }: { className?: string }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(openStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`rounded-lg border border-line bg-white text-ink shadow-[0_1px_0_var(--color-line),0_18px_40px_-24px_rgb(13_43_64/0.45)] ${className}`}
    >
      <div className="px-5 pt-5 pb-4 sm:px-6">
        <p className="flex items-center gap-2.5 font-bold" aria-live="polite">
          <span
            aria-hidden
            className={`inline-block size-3 rounded-full ${
              status === null ? "bg-line" : status.open ? "status-dot bg-lime" : "bg-ink-soft/40"
            }`}
          />
          {status ? (
            <span>
              {status.headline}
              <span className="font-normal text-ink-soft">. {status.detail}</span>
            </span>
          ) : (
            <span>Open 8am to 8pm weekdays</span>
          )}
        </p>

        <p className="mt-4 text-sm text-ink-soft">Directions</p>
        <p className="font-display text-2xl leading-snug font-semibold sm:text-[1.7rem]">
          {status?.directions || "Come in any weekday from 8am to 8pm, or Saturday 9am to 5pm."}
        </p>

        <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
          <div>
            <dt className="text-ink-soft">Mon to Fri</dt>
            <dd className="font-bold">8am–8pm</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Saturday</dt>
            <dd className="font-bold">9am–5pm</dd>
          </div>
          <div>
            <dt className="text-ink-soft">Sun &amp; holidays</dt>
            <dd className="font-bold">Closed</dd>
          </div>
        </dl>
      </div>

      <div className="perforation mx-3" aria-hidden />

      <div className="px-5 pt-3 pb-4 text-[0.8125rem] leading-relaxed text-ink-soft sm:px-6">
        <p className="font-bold text-ink">{pharmacy.name}</p>
        <p>{fullAddress}</p>
        <p>
          Ph{" "}
          <a href={pharmacy.phoneHref} className="font-bold text-blue underline-offset-2 hover:underline">
            {pharmacy.phone}
          </a>
          <span className="mx-2" aria-hidden>
            |
          </span>
          Inside the {pharmacy.building}
        </p>
      </div>
    </div>
  );
}
