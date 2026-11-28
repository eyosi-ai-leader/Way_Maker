import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { consultingTabs } from "@/features/marketing/content";
import { ConsultingTabs } from "@/features/marketing/components/consulting-tabs";

export function Consulting() {
  return (
    <Section id="consulting" alt>
      <Container>
        <SectionHeader
          eyebrow="Investment & Placement Consulting"
          title="Pathways for capital, talent, and students"
          description="We connect capital, talent, and students with strategic pathways across key sectors."
        />
        <ConsultingTabs tabs={consultingTabs} />
      </Container>
    </Section>
  );
}