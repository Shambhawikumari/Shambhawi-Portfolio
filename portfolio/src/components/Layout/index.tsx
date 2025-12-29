import { ReactNode } from "react";
import { COLORS } from "@/theme/colors";

export default function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <div style={styles.wrapper}>
      <div style={styles.waveTop} />
      {children}
      <div style={styles.waveBottom} />
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: `linear-gradient(180deg, ${COLORS.primaryLight}, ${COLORS.secondary})`,
    position: "relative" as const,
    overflow: "hidden",
  },
  waveTop: {
    position: "absolute" as const,
    top: -120,
    left: -100,
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.25)",
    pointerEvents: "none" as const,
  },
  waveBottom: {
    position: "absolute" as const,
    bottom: -150,
    right: -120,
    width: 700,
    height: 700,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.18)",
    pointerEvents: "none" as const,
  },
  content: {
    position: "relative" as const,
    zIndex: 1,
    pointerEvents: "auto",
  },
};
