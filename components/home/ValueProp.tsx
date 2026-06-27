import { valuePropContent } from "@/lib/home";

export function ValueProp() {
  return (
    <section className="section-shell section-padding">
      <div className="container-content mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-heading-sm sm:text-heading lg:text-[2.75rem] lg:leading-[1.1] lg:tracking-[-0.025em]">
          {valuePropContent.headline}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-body sm:text-body-lg text-foreground-muted sm:mt-6 lg:mt-8">
          {valuePropContent.body}
        </p>
      </div>
    </section>
  );
}
