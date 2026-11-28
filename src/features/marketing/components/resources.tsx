import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { resources } from "@/features/marketing/content";

export function Resources() {
  return (
    <Section id="resources">
      <Container>
        <SectionHeader
          eyebrow="Resources"
          title="Real-world insight and inspiration"
          description="Equipping believers, professionals, and investors."
        />
        <div className="mt-9 grid grid-cols-[1.5fr_1fr_1fr] gap-[22px] max-[820px]:grid-cols-1">
          {resources.map((item) => (
            <a key={item.title} href="#contact" className="card rv">
              <div className="ico">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </a>
          ))}
        </div>
      </Container>
    </Section>
  );
}