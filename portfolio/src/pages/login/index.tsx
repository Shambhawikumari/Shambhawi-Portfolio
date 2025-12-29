import { useState } from "react";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/router";

import Logo from "@/components/Logo";
import Text from "@/components/Text";
import Button from "@/components/Button";
import GlassCard from "@/components/ui";
import { styles } from "@/styles/login";
import { createUserIfNotExists } from "@/utils/createUser";
import { setAuthStorage } from "@/utils/setAuthStorage";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEmailLogin = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await signInWithEmailAndPassword(auth, email, password);
      await createUserIfNotExists(res.user);
      setAuthStorage(res.user);
      router.push("/projects");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError("");
      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);
      await createUserIfNotExists(res.user);
      setAuthStorage(res.user);
      router.push("/projects");
    } catch (err: any) {
      setError("Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={styles.container}>
      <GlassCard width={380}>
        <div style={styles.logoWrap}>
          <Logo size={44} />
        </div>

        <Text as="h2" size={26} weight={600} align="center">
          Welcome Back
        </Text>

        <Text
          size={14}
          align="center"
          color="textSecondary"
          style={{ marginTop: 8, marginBottom: 24 }}
        >
          Login to access private projects
        </Text>

        {error && (
          <Text
            size={13}
            color="primary"
            align="center"
            style={{ marginBottom: 12 }}
          >
            {error}
          </Text>
        )}

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          fullWidth
          size="lg"
          onClick={handleEmailLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </Button>

        <div style={styles.divider}>
          <span />
          <Text size={12} color="textSecondary" style={{ textAlign: "center" }}>
            or
          </Text>
          <span />
        </div>

        <Button
          fullWidth
          variant="outline"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
          Continue with Google
        </Button>

        <div style={styles.footer}>
          <Text size={13} color="textSecondary">
            Don’t have an account?
          </Text>

          <a href="/signup" style={styles.link}>
            <Text size={13} weight={500} color="primary">
              Sign up
            </Text>
          </a>
        </div>
      </GlassCard>
    </main>
  );
}
