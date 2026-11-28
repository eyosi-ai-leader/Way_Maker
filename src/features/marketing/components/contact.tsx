import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { ContactForm } from "@/features/marketing/components/contact-form";

const contactItems = [
  { icon: "✉", label: "Email", value: siteConfig.email },
  { icon: "☎", label: "Phone", value: siteConfig.phone },
  { icon: "☏", label: "WhatsApp", value: siteConfig.whatsapp },
];

export function Contact() {
  return (
    <Section id="contact" alt>
      <Container>
        <SectionHeader eyebrow="Get in Touch" title="Let’s prepare the way" />
        <div className="mt-9 grid grid-cols-[1fr_1.2fr] gap-9 max-[820px]:grid-cols-1">
          <div>
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-center gap-[14px] border-b border-line py-4">
                <div className="ico m-0">{item.icon}</div>
                <div>
                  <span className="block text-[0.8rem] font-semibold text-muted">{item.label}</span>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <ContactForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}