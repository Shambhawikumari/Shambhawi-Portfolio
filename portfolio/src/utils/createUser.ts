import { doc, getDoc, setDoc } from "firebase/firestore";
import { User } from "firebase/auth";
import { db } from "@/lib/firebase";

export async function createUserIfNotExists(user: User) {
  if (!user?.uid) return;

  const userRef = doc(db, "users", user.uid);

  try {
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      await setDoc(userRef, {
        email: user.email,
        role: "user",
        createdAt: new Date(),
      });
    }
  } catch (error) {
    console.error("createUserIfNotExists error:", error);
  }
}
