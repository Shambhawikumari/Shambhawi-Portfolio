import Text from "@/components/Text";
import Button from "@/components/Button";
import { COLORS } from "@/theme/colors";
import Link from "next/link";
import { styles } from "./styles";
import { useIsMobileOrTablet } from "@/hooks/useIsMobileOrTablet";

export default function Footer() {
  const isMobileOrTablet = useIsMobileOrTablet();
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div>
          <Text size={22} weight={600} color="white">
            Shambhawi Kumari
          </Text>
          <Text size={13} color="white" style={{ opacity: 0.7, marginTop: 6 }}>
            Full Stack Developer crafting modern web experiences.
          </Text>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: isMobileOrTablet ? "row" : "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <Text size={14} weight={600} color="white">
              Navigation
            </Text>
            <Link href="/" style={styles.link}>
              Home
            </Link>
            <Link href="/about" style={styles.link}>
              About
            </Link>
            <Link href="/projects" style={styles.link}>
              Projects
            </Link>
            <Link href="/contact" style={styles.link}>
              Contact
            </Link>
          </div>
          <div>
            <Text size={14} weight={600} color="white">
              Connect
            </Text>
            <a
              href="https://github.com/Shambhawikumari"
              target="_blank"
              style={styles.link}
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/shambhawi-kumari-97813b279"
              target="_blank"
              style={styles.link}
            >
              LinkedIn
            </a>
            <a href="mailto:shambhawik132@gmail.com" style={styles.link}>
              Email
            </a>
          </div>
        </div>
        <div>
          <Text
            size={14}
            weight={600}
            color="white"
            style={{ marginBottom: 10 }}
          >
            Let’s Work Together
          </Text>
          <Button size="sm" href="/contact">
            Contact Me
          </Button>
        </div>
      </div>
      <div style={styles.bottom}>
        <Text
          size={12}
          color="white"
          style={{ opacity: 0.5, textAlign: "center" }}
        >
          © {new Date().getFullYear()} Shambhawi Kumari. All rights reserved.
        </Text>
      </div>
    </footer>
  );
}
