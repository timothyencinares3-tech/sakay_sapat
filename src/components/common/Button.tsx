import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "dark" | "outline" | "danger";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; size?: "sm" | "md"; }

export default function Button({ variant = "primary", size = "md", className = "", ...rest }: ButtonProps) {
  return <button className={`btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`} {...rest} />;
}
