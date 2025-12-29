import { COLORS } from "@/theme/colors";
import { CSSProperties } from "react";

export const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.secondary})`,
    display: "flex",
    alignItems: "center",
    padding: "0 24px",
  },

  hero: {
    width: "100%",
    maxWidth: 1100,
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 40,
    animation: "fadeSlideUp 0.6s ease-out",
  },

  left: {
    flex: 1,
  },

  actions: {
    marginTop: 28,
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
  },

  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },

  profileCard: {
    background: "rgba(255,255,255,0.75)",
    backdropFilter: "blur(12px)",
    padding: "28px 32px",
    borderRadius: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    minWidth: 260,
  },

  stack: {
    marginTop: 14,
    paddingLeft: 18,
    lineHeight: "1.9",
    fontSize: 14,
    color: COLORS.textSecondary,
  },
};
