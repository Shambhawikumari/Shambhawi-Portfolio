import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuthUser } from "@/hooks/useAuthUser";

export function useUserRole() {
  const { user } = useAuthUser();
  const [role, setRole] = useState<"admin" | "user" | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchRole = async () => {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) setRole(snap.data().role);
    };

    fetchRole();
  }, [user]);

  return role;
}
