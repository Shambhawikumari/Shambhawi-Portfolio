import { motion } from "framer-motion";
import GlassCard from "@/components/ui";
import Illustration from "@/components/Illustration";
import Text from "@/components/Text";
import Button from "@/components/Button";
import { useRouter } from "next/router";
import ProfileImage from "@/assets/images/profile.png";
import { useIsMobileOrTablet } from "@/hooks/useIsMobileOrTablet";
import { CSSProperties } from "react";

export default function HeroSection() {
  const router = useRouter();
  const isMobileOrTablet = useIsMobileOrTablet();

  return (
    <section style={isMobileOrTablet ? styles.mobileHero : styles.hero}>
      <div style={{ ...styles.blob, ...styles.blobPink }} />
      <div style={{ ...styles.blob, ...styles.blobPurple }} />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <Text as="h1" size={42} weight={700}>
          Hi, I’m <span style={styles.highlight}>Shambhawi Kumari</span>
        </Text>

        <Text size={16} style={styles.subtitle}>
          Full Stack Developer · React · Next.js · Node.js · TypeScript
        </Text>

        <div style={styles.actions}>
          <Button size="md" onClick={() => router.push("/projects")}>
            View Projects
          </Button>
          <Button
            size="md"
            variant="outline"
            onClick={() => router.push("/contact")}
          >
            Contact Me
          </Button>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={styles.illustrationWrap}
      >
        <Illustration
          src={ProfileImage}
          alt="Girl coding illustration"
          width={400}
          height={400}
        />
      </motion.div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  hero: {
    minHeight: "50vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 120,
    padding: "0 100px",
    position: "relative",
    overflow: "hidden",
  },

  mobileHero: {
    minHeight: "50vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 120,
    padding: "0 50px",
    position: "relative",
    overflow: "hidden",
  },

  card: {
    padding: "42px 46px",
    backdropFilter: "blur(18px)",
    background: "rgba(255, 255, 255, 0.6)",
    borderRadius: 28,
    boxShadow: "0 30px 80px rgba(0,0,0,0.12)",
  },

  highlight: {
    background: "linear-gradient(90deg, #6a5af9, #c94bf7ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    marginTop: 14,
    color: "#555",
    letterSpacing: "0.5px",
    lineHeight: 1.6,
  },

  actions: {
    marginTop: 32,
    display: "flex",
    gap: 18,
  },

  illustrationWrap: {
    filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.12))",
    transform: "translateY(10px)",
  },

  blob: {
    position: "absolute",
    width: 380,
    height: 380,
    borderRadius: "50%",
    filter: "blur(120px)",
    opacity: 0.6,
    zIndex: -1,
  },

  blobPink: {
    background: "#f5b6d6",
    top: "15%",
    left: "10%",
  },

  blobPurple: {
    background: "#c7c9ff",
    bottom: "10%",
    right: "15%",
  },
};
