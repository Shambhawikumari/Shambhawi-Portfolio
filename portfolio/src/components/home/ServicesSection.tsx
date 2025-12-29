import { motion } from "framer-motion";
import { FiLayout, FiSettings, FiPenTool } from "react-icons/fi";
import Text from "@/components/Text";
import GlassCard from "@/components/ui";
import { CSSProperties } from "react";

export default function ServicesSection() {
  const services = [
    {
      icon: FiLayout,
      title: "Frontend Development",
      desc: "Building responsive, accessible and beautiful UIs using React & Next.js.",
    },
    {
      icon: FiSettings,
      title: "Backend Integration",
      desc: "Firebase, APIs, authentication and data handling.",
    },
    {
      icon: FiPenTool,
      title: "UI / UX Design",
      desc: "Clean, user-friendly and modern interface design.",
    },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.bgGlow} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Text as="h2" size={36} weight={700} align="center">
          What I Do
        </Text>
        <Text size={15} align="center" style={{ marginTop: 10, color: "#666" }}>
          Services I offer to bring ideas to life
        </Text>
      </motion.div>

      <div style={styles.grid}>
        {services.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -12, scale: 1.02 }}
            >
              <GlassCard style={styles.card}>
                <div style={styles.iconWrap}>
                  <Icon size={28} color="#fff" />
                </div>

                <Text size={19} weight={600} style={{ marginTop: 18 }}>
                  {item.title}
                </Text>

                <Text
                  size={14}
                  style={{
                    marginTop: 10,
                    lineHeight: 1.6,
                    color: "#555",
                  }}
                >
                  {item.desc}
                </Text>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    position: "relative",
    padding: "120px 24px",
    maxWidth: 1200,
    margin: "0 auto",
    overflow: "hidden",
  },

  grid: {
    marginTop: 64,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 32,
  },

  card: {
    padding: "36px 30px",
    borderRadius: 26,
    backdropFilter: "blur(16px)",
    background: "rgba(255, 255, 255, 0.65)",
    boxShadow: "0 25px 60px rgba(0,0,0,0.1)",
    height: "100%",
  },

  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #6a5af9, #d66efd)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  bgGlow: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: "50%",
    background: "#e8d9ff",
    filter: "blur(140px)",
    top: "20%",
    left: "50%",
    transform: "translateX(-50%)",
    opacity: 0.5,
    zIndex: -1,
  },
};
