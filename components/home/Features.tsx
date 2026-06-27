"use client";

import { FeatureBlock } from "@/components/home/FeatureBlock";
import { features } from "@/lib/features";

export function Features() {
  return (
    <section
      id="product"
      aria-labelledby="product-heading"
      className="section-shell"
    >
      <h2 id="product-heading" className="sr-only">
        Product features
      </h2>
      <div className="container-content flex flex-col gap-section-sm section-padding lg:gap-section">
        {features.map((feature) => (
          <FeatureBlock key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
}
