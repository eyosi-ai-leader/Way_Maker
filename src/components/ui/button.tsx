import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "light";

/** Use on <a> / <Link> too: <a className={buttonVariants({ variant: "secondary" })} /> */
export function buttonVariants({
  variant = "primary",
  className,
}: { variant?: ButtonVariant; className?: string } = {}) {
  return cn(
    "btn",
    variant === "primary" && "btn-primary",
    variant === "secondary" && "btn-secondary",
    variant === "light" && "btn-light",
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonVariants({ variant, className })} {...props} />;
}