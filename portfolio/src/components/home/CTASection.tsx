import Text from "@/components/Text";
import Button from "@/components/Button";

export default function CTASection() {
  return (
    <section style={styles.cta}>
      <Text as="h2" size={38} weight={600} align="center">
        Let’s Build Something Amazing Together
      </Text>

      <Text
        size={15}
        color="textSecondary"
        align="center"
        style={{ maxWidth: 520 }}
      >
        I’m always open to exciting opportunities and collaborations.
      </Text>

      <Button size="lg" href="/contact">
        Get In Touch
      </Button>
    </section>
  );
}

const styles = {
  cta: {
    padding: "120px 20px",
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: 24,
  },
};
