export const styles = {
  container: {
    padding: "120px 20px",
  },

  wrapper: {
    maxWidth: 1100,
    margin: "0 auto",
    display: "flex",
    gap: 60,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap" as const,
  },

  input: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 14,
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.1)",
    fontSize: 14,
    outline: "none",
    background: "rgba(255,255,255,0.6)",
  },

  textarea: {
    width: "100%",
    padding: "12px 14px",
    marginBottom: 18,
    borderRadius: 12,
    border: "1px solid rgba(0,0,0,0.1)",
    fontSize: 14,
    outline: "none",
    resize: "none" as const,
    minHeight: 120,
    background: "rgba(255,255,255,0.6)",
  },
};
