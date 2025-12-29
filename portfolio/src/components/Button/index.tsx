import { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { COLORS } from "@/theme/colors";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  customStyle?: CSSProperties;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  href,
  onClick,
  disabled = false,
  customStyle,
}: ButtonProps) {
  const baseStyle: CSSProperties = {
    borderRadius: 999,
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    transition: "all 0.2s ease",
    border: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: fullWidth ? "100%" : "auto",
    textDecoration: "none",
  };

  const sizeStyles: Record<ButtonSize, CSSProperties> = {
    sm: { padding: "6px 14px", fontSize: 13 },
    md: { padding: "8px 18px", fontSize: 14 },
    lg: { padding: "12px 26px", fontSize: 16 },
  };

  const variantStyles: Record<ButtonVariant, CSSProperties> = {
    primary: {
      background: COLORS.primary,
      color: COLORS.white,
    },
    outline: {
      background: "transparent",
      color: COLORS.primary,
      border: `1px solid ${COLORS.primary}`,
    },
    ghost: {
      background: "transparent",
      color: COLORS.textPrimary,
    },
  };

  const style: CSSProperties = {
    ...baseStyle,
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  if (href) {
    return (
      <Link href={href} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <button
      style={{ ...style, ...customStyle }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
