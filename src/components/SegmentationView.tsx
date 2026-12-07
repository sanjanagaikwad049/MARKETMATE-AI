import React from "react";
import { CustomerSegment } from "../types";

interface SegmentationViewProps {
  segments: CustomerSegment[];
  onCreatePostForSegment: (segmentName: string) => void;
  onCreateOfferForSegment: (segmentName: string) => void;
}

export const SegmentationView: React.FC<SegmentationViewProps> = ({
  segments,
  onCreatePostForSegment,
  onCreateOfferForSegment,
}) => {
  return (
    <section className="flex flex-col gap-gutter-lg pb-12">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Customer Segmentation Dashboard
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Identify high-potential customer groups using your business profile and sample behavioral cohorts.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm">
          Sample Customer Data · Not Live CRM Identities
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md">
        {segments.map((seg) => (
          <article
            key={seg.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {seg.name}
                </h3>
                <span
                  className={`px-2 py-0.5 rounded-full font-label text-label-sm tabular-nums ${
                    seg.highlighted
                      ? "bg-mint-tint text-light-primary"
                      : "bg-light-surface-container text-light-on-surface-variant"
                  }`}
                >
                  {seg.share}%
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {seg.behavior}
              </p>
              <p className="font-body text-body-sm text-light-on-surface mt-1">
                <strong>Strategy:</strong> {seg.strategy}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-light-outline-variant/40">
              <button
                type="button"
                onClick={() => onCreatePostForSegment(seg.name)}
                className="flex-1 py-1.5 px-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low cursor-pointer"
              >
                Draft AI Post
              </button>
              <button
                type="button"
                onClick={() => onCreateOfferForSegment(seg.name)}
                className="flex-1 py-1.5 px-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container cursor-pointer"
              >
                Safe Offer
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
