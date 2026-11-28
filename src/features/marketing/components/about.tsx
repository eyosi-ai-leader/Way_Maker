import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";

export function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHeader
          eyebrow="About Us"
          title="Who We Are"
          description="Way Maker is a faith-driven consulting and partnership network dedicated to bridging faith, enterprise, and education in underserved and hard-to-reach regions."
        />

        <div className="mt-9 grid grid-cols-2 gap-7 max-[820px]:grid-cols-1">
          <div className="verse rv">
            <span className="eyebrow">Our Vision</span>
            <p className="mt-3">
              To see the nations in hard-to-reach countries become disciples of the Lord.
            </p>
            <p>
              “A voice of one calling: ‘In the wilderness prepare the way for the LORD; make
              straight in the desert a highway for our God.’”
            </p>
            <cite>— Isaiah 40:3 (NIV)</cite>
          </div>

          <div className="card rv">
            <div className="ico">✦</div>
            <h3>Why We Exist</h3>
            <p>
              We consult and partner with local and global churches to unlock sustainable
              educational, professional, and business opportunities in the hardest places on
              earth—preparing the Lord’s way for His second coming.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}