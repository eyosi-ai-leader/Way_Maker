import { marqueeItems } from "@/features/marketing/content";

export function Marquee() {
  // duplicated so the loop is seamless
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="marq" aria-hidden="true">
      <div className="track">
        {items.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}