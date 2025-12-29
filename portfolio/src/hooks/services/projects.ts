import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

export async function fetchProjects(isLoggedIn: boolean) {
  const ref = collection(db, "projects");

  const q = isLoggedIn ? ref : query(ref, where("isPrivate", "==", false));

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function createProject(data: any) {
  const user = auth.currentUser;

  if (!user) throw new Error("Not authenticated");

  return addDoc(collection(db, "projects"), {
    ...data,
    ownerId: user.uid,
    createdAt: new Date(),
  });
}

export async function updateProject(id: string, data: any) {
  return updateDoc(doc(db, "projects", id), data);
}

export async function deleteProject(id: string) {
  return deleteDoc(doc(db, "projects", id));
}
