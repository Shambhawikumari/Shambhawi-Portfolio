import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import Logo from "@/components/Logo";
import Text from "@/components/Text";
import Button from "@/components/Button";
import { styles } from "@/styles/signup";
import { auth } from "@/lib/firebase";
import { createUserIfNotExists } from "@/utils/createUser";
import { setAuthStorage } from "@/utils/setAuthStorage";

export default function Signup() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await createUserWithEmailAndPassword(auth, email, password);

      await createUserIfNotExists(res.user);
      setAuthStorage(res.user);

      router.push("/projects");
    } catch (err: any) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    try {
      setLoading(true);
      setError("");

      const provider = new GoogleAuthProvider();
      const res = await signInWithPopup(auth, provider);

      await createUserIfNotExists(res.user);
      
      setAuthStorage(res.user);
      router.push("/projects");
    } catch {
      setError("Google signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logoWrap}>
          <Logo size={42} />
        </div>

        <Text as="h2" size={26} weight={600} align="center">
          Create Account
        </Text>

        <Text
          size={14}
          color="textSecondary"
          align="center"
          style={{ marginTop: 8, marginBottom: 24 }}
        >
          Join to access private features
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
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <input
          style={styles.input}
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button fullWidth size="lg" onClick={handleSignup} disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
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
          size="lg"
          variant="outline"
          onClick={handleGoogleSignup}
          disabled={loading}
        >
          Continue with Google
        </Button>

        <div style={styles.footer}>
          <Text size={13} color="textSecondary">
            Already have an account?
          </Text>

          <Link href="/login" style={styles.link}>
            <Text size={13} weight={500} color="primary">
              Login
            </Text>
          </Link>
        </div>
      </div>
    </div>
  );
}
