import Link from "next/link";
import { useState } from "react";
import Logo from "../Logo";
import Button from "../Button";
import Text from "../Text";
import { styles } from "./styles";
import { useIsMobileOrTablet } from "@/hooks/useIsMobileOrTablet";
import { useRouter } from "next/router";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuthUser } from "@/hooks/useAuthUser";
import { clearAuthStorage } from "@/utils/setAuthStorage";

const Navbar = () => {
  const { isMobile } = useIsMobileOrTablet();
  const { user, loading } = useAuthUser();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    clearAuthStorage();
    router.push("/");
  };

  return (
    <nav style={styles.nav}>
      <Link href="/">
        <Logo size={isMobile ? 30 : 36} fullLogo />
      </Link>

      {!isMobile && !loading && (
        <ul style={styles.links}>
          <li>
            <Link href="/" style={styles.link}>
              <Text size={14} weight={500}>
                Home
              </Text>
            </Link>
          </li>

          <li>
            <Link href="/about" style={styles.link}>
              <Text size={14} weight={500}>
                About
              </Text>
            </Link>
          </li>

          <li>
            <Link href="/projects" style={styles.link}>
              <Text size={14} weight={500}>
                Projects
              </Text>
            </Link>
          </li>

          {!user ? (
            <>
              <li>
                <Button variant="outline" size="sm" href="/login">
                  Login
                </Button>
              </li>
              <li>
                <Button size="sm" href="/signup">
                  Sign Up
                </Button>
              </li>
            </>
          ) : (
            <li>
              <Button size="sm" variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </li>
          )}
        </ul>
      )}

      {isMobile && (
        <div style={styles.hamburger} onClick={() => setOpen((prev) => !prev)}>
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="#1E1E1E"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {isMobile && open && !loading && (
        <div style={styles.mobileMenu}>
          <Link
            href="/"
            style={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            <Text size={16} weight={500}>
              Home
            </Text>
          </Link>

          <Link
            href="/about"
            style={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            <Text size={16} weight={500}>
              About
            </Text>
          </Link>

          <Link
            href="/projects"
            style={styles.mobileLink}
            onClick={() => setOpen(false)}
          >
            <Text size={16} weight={500}>
              Projects
            </Text>
          </Link>

          {!user ? (
            <>
              <div style={{ padding: "12px 24px" }}>
                <Button
                  fullWidth
                  variant="outline"
                  onClick={() => {
                    router.push("/login");
                    setOpen(false);
                  }}
                >
                  Login
                </Button>
              </div>

              <div style={{ padding: "0 24px 12px" }}>
                <Button
                  fullWidth
                  onClick={() => {
                    router.push("/signup");
                    setOpen(false);
                  }}
                >
                  Sign Up
                </Button>
              </div>
            </>
          ) : (
            <div style={{ padding: "12px 24px" }}>
              <Button fullWidth variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
