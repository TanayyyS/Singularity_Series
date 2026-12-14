import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useUiSound } from "@/hooks/useSound";

type Variant = "primary" | "dark" | "ghost" | "pink" | "amber" | "paper";
type Size = "sm" | "md" | "lg";

interface ArcadeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "btn-primary",
  dark: "btn-dark",
  ghost: "btn-ghost",
  pink: "btn-pink",
  amber: "btn-amber",
  paper: "btn-paper",
};

const SIZE_CLASS: Record<Size, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

export function ArcadeButton({
  variant = "primary",
  size = "md",
  block = false,
  iconLeft,
  iconRight,
  className,
  children,
  onClick,
  type = "button",
  disabled,
  ...rest
}: ArcadeButtonProps) {
  const sound = useUiSound();

  return (
    <button
      type={type}
      className={cn(
        "btn-arcade",
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        block && "btn-block",
        className,
      )}
      disabled={disabled}
      onClick={(event) => {
        if (disabled) return;
        sound.play("click");
        onClick?.(event);
      }}
      {...rest}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      <span>{children}</span>
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
}
