import { ReactNode } from "react";

interface SlideModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function SlideModal({
  open,
  onClose,
  title,
  children,
}: SlideModalProps) {
  if (!open) return null;

  return (
    <div style={styles.wrapper}>
      <div style={styles.backdrop} onClick={onClose} />
      <div style={styles.panel}>
        <div style={styles.header}>
          <h3>{title}</h3>
          <button onClick={onClose} style={styles.closeBtn}>
            ✕
          </button>
        </div>

        <div style={styles.content}>{children}</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: "fixed" as const,
    inset: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: "fixed" as const,
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    zIndex: 999,
  },
  panel: {
    position: "fixed" as const,
    top: 0,
    right: 0,
    width: 420,
    height: "100vh",
    background: "#fff",
    padding: 24,
    zIndex: 1000,
    boxShadow: "-10px 0 30px rgba(0,0,0,0.15)",
    animation: "slideIn 0.3s ease-out",
    WebkitOverflowScrolling: "touch" as const,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  closeBtn: {
    border: "none",
    background: "transparent",
    fontSize: 18,
    cursor: "pointer",
  },
  content: {
    paddingBottom: 40,
  },
};
