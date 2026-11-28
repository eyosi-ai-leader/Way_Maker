import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & { alt?: boolean };

export function Section({ alt, className, ...props }: SectionProps) {
  return <section className={cn("py-[100px]", alt && "section-alt", className)} {...props} />;
}