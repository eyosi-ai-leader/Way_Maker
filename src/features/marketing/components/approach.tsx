import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { approachSteps } from "@/features/marketing/content";

export function Approach() {
  return (
    <Section id="path">
      <Container>
        <SectionHeader eyebrow="Our Approach" title="One clear path, three steps" />
        <div className="mt-9 grid grid-cols-3 gap-[22px] max-[820px]:grid-cols-1">
          {approachSteps.map((step) => (
            <div key={step.number} className="card rv">
              <div className="num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}