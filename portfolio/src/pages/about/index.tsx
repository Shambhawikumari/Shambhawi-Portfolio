import GlassCard from "@/components/ui";
import Illustration from "@/components/Illustration";
import Text from "@/components/Text";
import ProfileImage from "@/assets/images/profile.png";
import { CSSProperties } from "react";

export default function About() {
  return (
    <main style={styles.container}>
      <section style={styles.wrapper}>
        <GlassCard width={320} style={styles.profileCard}>
          <Illustration
            src={ProfileImage}
            alt="Profile"
            width={220}
            height={220}
          />

          <Text size={20} weight={600} style={{ marginTop: 18 }}>
            Shambhawi Kumari
          </Text>

          <Text size={13} color="textSecondary" style={{ marginTop: 6 }}>
            Full Stack Developer
          </Text>
        </GlassCard>

        <GlassCard width={640} style={styles.contentCard}>
          <Text as="h2" size={32} weight={700}>
            About Me
          </Text>

          <Text size={15} style={styles.intro}>
            I’m a Full Stack Developer focused on building scalable,
            high-performance web applications with clean UI and smooth user
            experiences.
          </Text>

          <Text size={16} weight={600} style={styles.sectionTitle}>
            Experience
          </Text>
          <Text size={14} lineHeight={1.5} color="textSecondary">
            <strong>Full Stack Developer</strong> — Working on real-world web
            applications using React, Next.js, Firebase, and Node.js.
            Responsible for frontend architecture, backend integration, and
            performance optimization.
          </Text>

          <Text size={16} weight={600} style={styles.sectionTitle}>
            Education
          </Text>
          <Text size={14} lineHeight={1.5} color="textSecondary">
            <strong>Bachelor of Technology (B.Tech)</strong>
            <br />
            Electrical Engineering (2022 - 2026)
          </Text>

          <Text size={16} weight={600} style={styles.sectionTitle}>
            Tech Stack
          </Text>

          <div style={styles.techStack}>
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Firebase",
              "Node.js",
              "REST APIs",
              "Git & GitHub",
            ].map((tech) => (
              <span key={tech} style={styles.techItem}>
                {tech}
              </span>
            ))}
          </div>
        </GlassCard>
      </section>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    padding: "120px 24px",
  },

  wrapper: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "flex",
    gap: 60,
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
  },

  profileCard: {
    padding: "32px 24px",
    textAlign: "center",
  },

  contentCard: {
    padding: "42px 44px",
  },

  intro: {
    marginTop: 14,
    lineHeight: 1.6,
    color: "#555",
  },

  sectionTitle: {
    marginTop: 28,
  },

  techStack: {
    marginTop: 14,
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
  },

  techItem: {
    padding: "8px 14px",
    borderRadius: 999,
    background: "rgba(106, 90, 249, 0.12)",
    color: "#6a5af9",
    fontSize: 12,
    fontWeight: 500,
  },
};
