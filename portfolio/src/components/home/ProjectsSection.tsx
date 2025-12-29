import { motion } from "framer-motion";
import { FiFolder, FiExternalLink } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiFirebase } from "react-icons/si";
import Text from "@/components/Text";
import Button from "@/components/Button";
import GlassCard from "@/components/ui";
import { CSSProperties, useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Tech = "react" | "next" | "firebase";

type Project = {
  id: string;
  title?: string;
  link?: string;
  stack?: Tech[];
  createdAt?: any;
};



export default function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(
          collection(db, "projects"),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setProjects(list);
      } catch (error) {
        console.error("Error fetching projects:", error);
      }
    };

    fetchProjects();
  }, []);

  const techIcons = {
    react: <SiReact color="#61dafb" />,
    next: <SiNextdotjs />,
    firebase: <SiFirebase color="#ffca28" />,
  };

  return (
    <section style={styles.section}>
      <div style={styles.bgGlow} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Text as="h2" size={36} weight={700} align="center">
          Featured Projects
        </Text>
        <Text size={15} align="center" style={{ marginTop: 8, color: "#666" }}>
          A glimpse of my recent works and accomplishments.
        </Text>
      </motion.div>

      <div style={styles.grid}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ y: -14 }}
          >
            <GlassCard style={styles.card}>
              <div style={styles.top}>
                <div style={styles.iconWrap}>
                  <FiFolder size={26} />
                </div>

                {/* <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.external}
                >
                  <FiExternalLink size={18} />
                </a> */}
              </div>

              <Text size={18} weight={600} style={{ marginTop: 16 }}>
                {project?.title}
              </Text>
              <div style={styles.tech}>
                {project.stack?.map((tech) => (
                  <span key={tech} style={styles.techIcon}>
                    {techIcons[tech]}
                  </span>
                ))}
              </div>

              <Button
                size="sm"
                variant="outline"
                customStyle={{ marginTop: 18 }}
                onClick={() => window.open(project.link, "_blank")}
              >
                View Project
              </Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    position: "relative",
    padding: "120px 24px",
    overflow: "hidden",
  },

  grid: {
    maxWidth: 1200,
    margin: "64px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: 36,
  },

  card: {
    padding: "30px",
    borderRadius: 26,
    backdropFilter: "blur(18px)",
    background: "rgba(255,255,255,0.65)",
    boxShadow: "0 30px 70px rgba(0,0,0,0.12)",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 14,
    background: "linear-gradient(135deg, #6a5af9, #d66efd)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
  },

  external: {
    color: "#555",
    cursor: "pointer",
  },

  tech: {
    display: "flex",
    gap: 14,
    marginTop: 14,
    fontSize: 22,
  },

  techIcon: {
    opacity: 0.9,
  },

  bgGlow: {
    position: "absolute",
    width: 480,
    height: 480,
    borderRadius: "50%",
    background: "#d7d9ff",
    filter: "blur(160px)",
    top: "35%",
    left: "50%",
    transform: "translateX(-50%)",
    opacity: 0.45,
    zIndex: -1,
  },
};
