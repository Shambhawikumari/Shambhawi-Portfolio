import { ReactNode } from "react";

const GlassCard = ({
  children,
  width,
  style,
}: {
  children: ReactNode;
  width?: number | string;
  style?: React.CSSProperties;
}) => {
  return (
    <div
      style={{
        width: width ?? "100%",
        padding: 24,
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderRadius: 20,
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        position: "relative",
        zIndex: 1,
        pointerEvents: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default GlassCard;
