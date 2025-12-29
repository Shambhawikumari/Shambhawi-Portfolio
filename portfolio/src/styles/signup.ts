import { CSSProperties } from "react";
import { COLORS } from "@/theme/colors";

export const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.secondary})`,
  },

  card: {
    width: 380,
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
    borderRadius: 10,
    border: `1px solid ${COLORS.border}`,
    fontSize: 14,
    outline: "none",
  },

  divider: {
    alignItems: "center",
    gap: 12,
    margin: "16px 0",
  },

  footer: {
    marginTop: 18,
    display: "flex",
    justifyContent: "center",
    gap: 6,
  },

  link: {
    textDecoration: "none",
  },
};
