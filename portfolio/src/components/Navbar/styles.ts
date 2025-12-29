import { CSSProperties } from "react";
import { COLORS } from "@/theme/colors";

export const styles = {
  nav: {
    width: "100%",
    height: "64px",
    padding: "0 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: COLORS?.background,
    backdropFilter: "blur(10px)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  } as CSSProperties,

  links: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    listStyle: "none",
    padding: 0,
    margin: 0,
  } as CSSProperties,

  li: {
    display: "flex",
    alignItems: "center",
    height: "100%",
  } as CSSProperties,

  link: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    cursor: "pointer",
  } as CSSProperties,

  hamburger: {
    width: 36,
    height: 36,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
  } as CSSProperties,

  mobileMenu: {
    position: "absolute",
    top: 64,
    left: 0,
    width: "100%",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(12px)",
    padding: "12px 0",
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    animation: "slideDown 0.25s ease-out",
  } as CSSProperties,

  mobileLink: {
    display: "flex",
    alignItems: "center",
    padding: "14px 24px",
    textDecoration: "none",
    justifyContent: "center",
  } as CSSProperties,
};
