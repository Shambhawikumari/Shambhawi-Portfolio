import { COLORS } from "@/theme/colors";

export const styles = {
  footer: {
    background: COLORS.textPrimary,
    paddingTop: 80,
  },

  container: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "0 20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 48,
  },

  link: {
    display: "block",
    marginTop: 8,
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    textDecoration: "none",
    cursor: "pointer",
  },

  bottom: {
    marginTop: 60,
    padding: "20px 0",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    textAlign: "center" as const,
  },
};
