import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { buttonVariants } from "@/components/ui/button";

export function Partners() {
  return (
    <Section id="partners">
      <Container>
        <div className="cta-box rv">
          <span className="eyebrow">Our Partners</span>
          <h2>Turning vision into reality, together</h2>
          <p>
            We collaborate with churches, faith-based investors, academic institutions, and
            enterprise leaders worldwide.
          </p>
          {/* data-topic pre-selects "Partnership" in the contact form */}
          <a
            className={buttonVariants({ variant: "light" })}
            href="#contact"
            data-topic="Partnership"
          >
            Become a Partner
          </a>
        </div>
      </Container>
    </Section>
  );
}