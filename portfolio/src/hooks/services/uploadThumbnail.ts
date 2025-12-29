import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { app } from "@/lib/firebase";

const storage = getStorage(app);

export async function uploadThumbnail(file: File) {
  const storageRef = ref(storage, `projects/${Date.now()}-${file.name}`);

  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
