import { PlaceholderLogo } from "@/components/home/PlaceholderLogo";
import { trustBarContent } from "@/lib/home";

export function TrustBar() {
  return (
    <section
      aria-label="Trusted partners"
      className="section-shell section-padding-compact"
    >
      <div className="container-content">
        <p className="text-center text-caption font-medium uppercase tracking-[0.08em] text-foreground-subtle">
          {trustBarContent.label}
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-x-4 gap-y-5 min-[480px]:grid-cols-2 sm:mt-10 lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-10 lg:gap-y-6 xl:gap-x-14">
          {trustBarContent.partners.map((partner) => (
            <li key={partner.name} className="flex justify-center lg:justify-start">
              <PlaceholderLogo
                name={partner.name}
                initials={partner.initials}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
