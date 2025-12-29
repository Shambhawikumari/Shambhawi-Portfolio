import { CSSProperties, ReactNode } from "react";
import { COLORS } from "@/theme/colors";

type TextAlign = "left" | "center" | "right";

type TextAs = "p" | "span" | "h1" | "h2" | "h3" | "label";

interface TextProps {
  children: ReactNode;
  size?: number; // font size in px
  weight?: 400 | 500 | 600 | 700;
  color?: keyof typeof COLORS;
  align?: TextAlign;
  as?: TextAs;
  lineHeight?: number;
  style?: CSSProperties;
}

export default function Text({
  children,
  size = 14,
  weight = 400,
  color = "textPrimary",
  align = "left",
  as = "p",
  lineHeight,
  style,
}: TextProps) {
  const Component = as;

  const finalStyle: CSSProperties = {
    margin: 0,
    fontSize: size,
    fontWeight: weight,
    color: COLORS[color],
    textAlign: align,
    lineHeight,
    ...style,
  };

  return <Component style={finalStyle}>{children}</Component>;
}
