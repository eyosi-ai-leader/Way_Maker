import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { hubItems } from "@/features/marketing/content";

export function Hub() {
  return (
    <Section id="hub" alt>
      <Container>
        <SectionHeader
          eyebrow="The Way Maker Hub"
          title="Launch and scale impactful ventures"
          description="An innovation and incubation space designed to launch and scale impactful ventures."
        />
        <div className="acc">
          {hubItems.map((item, index) => (
            <details key={item.title} open={index === 0}>
              <summary>{item.title}</summary>
              <p>{item.description}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}