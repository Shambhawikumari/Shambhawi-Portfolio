import { CSSProperties } from "react";
import { COLORS } from "@/theme/colors";

export const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.secondary})`,
    padding: "0 16px",
  },

  card: {
    width: 360,
    padding: "40px 32px",
    background: "rgba(255,255,255,0.75)",
    borderRadius: 20,
    backdropFilter: "blur(12px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  },

  logoWrap: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 16,
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 14,
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.12)",
    fontSize: 14,
    outline: "none",
    background: "rgba(255,255,255,0.6)",
  },

  divider: {
    alignItems: "center",
    gap: 12,
    margin: "16px 0",
  },

  footer: {
    marginTop: 24,
    display: "flex",
    justifyContent: "center",
    gap: 6,
  },

  link: {
    textDecoration: "none",
    cursor: "pointer",
  },
};
