import { motion } from "framer-motion";
import Text from "@/components/Text";
import GlassCard from "@/components/ui";
import { CSSProperties } from "react";

export default function JourneySection() {
  const journey = [
    {
      year: "2022",
      title: "Started Web Development",
      desc: "Began my journey into web development by learning HTML, CSS, JavaScript, and building small projects.",
    },
    {
      year: "2023",
      title: "React & Real-World Projects",
      desc: "Worked on multiple React and Next.js applications, focusing on performance, UX, and scalable architecture.",
    },
    {
      year: "2024",
      title: "Professional Developer",
      desc: "Working as a Full Stack Developer, building production-ready applications with real users.",
    },
  ];

  return (
    <section style={styles.section}>
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Text as="h2" size={36} weight={700} align="center">
          My Journey
        </Text>
        <Text size={15} align="center" style={{ marginTop: 8, color: "#666" }}>
          A timeline of my growth as a developer
        </Text>
      </motion.div>

      {/* TIMELINE */}
      <div style={styles.timeline}>
        <div style={styles.line} />

        {journey.map((item, index) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              ...styles.item,
              alignSelf: index % 2 === 0 ? "flex-start" : "flex-end",
            }}
          >
            {/* DOT */}
            <span style={styles.dot} />

            <GlassCard style={styles.card}>
              <Text size={13} weight={600} style={styles.year}>
                {item.year}
              </Text>

              <Text size={18} weight={600} style={{ marginTop: 8 }}>
                {item.title}
              </Text>

              <Text
                size={14}
                style={{ marginTop: 10, lineHeight: 1.6, color: "#555" }}
              >
                {item.desc}
              </Text>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    padding: "120px 24px",
    maxWidth: 1000,
    margin: "0 auto",
    position: "relative",
  },

  timeline: {
    marginTop: 80,
    display: "flex",
    flexDirection: "column",
    gap: 60,
    position: "relative",
  },

  line: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 2,
    background: "linear-gradient(#6a5af9, #d66efd)",
    transform: "translateX(-50%)",
    opacity: 0.4,
  },

  item: {
    position: "relative",
    width: "45%",
  },

  dot: {
    position: "absolute",
    top: 28,
    left: "100%",
    transform: "translateX(-50%)",
    width: 14,
    height: 14,
    borderRadius: "50%",
    background: "#6a5af9",
    boxShadow: "0 0 0 6px rgba(106,90,249,0.15)",
    zIndex: 2,
  },

  card: {
    padding: "28px",
    borderRadius: 24,
    backdropFilter: "blur(16px)",
    background: "rgba(255,255,255,0.65)",
    boxShadow: "0 25px 60px rgba(0,0,0,0.1)",
  },

  year: {
    display: "inline-block",
    padding: "4px 10px",
    borderRadius: 999,
    background: "rgba(106,90,249,0.12)",
    color: "#6a5af9",
  },
};
