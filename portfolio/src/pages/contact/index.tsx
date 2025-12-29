import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import GlassCard from "@/components/ui";
import Text from "@/components/Text";
import Button from "@/components/Button";
import { styles } from "@/styles/contact";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "contacts"), {
        name,
        email,
        message,
        createdAt: serverTimestamp(),
      });

      setSuccess("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <section style={styles.wrapper}>
        <GlassCard width={420}>
          <Text as="h2" size={26} weight={600} align="center">
            Get in Touch
          </Text>

          <Text
            size={14}
            color="textSecondary"
            align="center"
            style={{ marginTop: 6, marginBottom: 20 }}
          >
            Feel free to reach out for collaborations or opportunities
          </Text>

          <input
            style={styles.input}
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <textarea
            style={styles.textarea}
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <Button fullWidth size="lg" onClick={handleSubmit} disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </Button>

          {success && (
            <Text
              size={13}
              align="center"
              style={{ marginTop: 12, color: "green" }}
            >
              {success}
            </Text>
          )}
        </GlassCard>
      </section>
    </main>
  );
}
