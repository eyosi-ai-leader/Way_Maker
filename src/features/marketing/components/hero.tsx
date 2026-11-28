import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

const badges = ["Faith", "Enterprise", "Education"];

export function Hero() {
  return (
    <section className="hero">
      <Container className="relative z-[1] grid grid-cols-[1.25fr_1fr] items-center gap-10 max-[820px]:grid-cols-1">
        <div>
          <span className="eyebrow eyebrow-pill">Faith · Enterprise · Education</span>
          <h1>
            Preparing the <em>Way</em> in the Nations
          </h1>
          <p className="lead">{siteConfig.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={buttonVariants()} href="#consulting">
              Explore Opportunities →
            </a>
            <a className={buttonVariants({ variant: "secondary" })} href="#partners">
              Partner With Us
            </a>
          </div>
        </div>

        <div className="hero-art max-[820px]:order-first">
          <Image
            src={siteConfig.logo}
            alt="Way Maker logo mark"
            width={300}
            height={300}
            priority
            className="hero-logo"
          />
          {badges.map((badge, i) => (
            <span key={badge} className={`fb fb-${i}`}>
              {badge}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}