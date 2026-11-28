import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-line bg-background py-[30px] text-[0.88rem] text-muted transition-colors duration-[400ms]">
      <Container className="flex flex-wrap justify-between gap-3">
        <span>
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </span>
        <span>{siteConfig.tagline}</span>
      </Container>
    </footer>
  );
}