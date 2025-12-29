import { User } from "firebase/auth";

export function setAuthStorage(user: User) {
  localStorage.setItem(
    "authUser",
    JSON.stringify({
      uid: user.uid,
      email: user.email,
    })
  );
}

export function clearAuthStorage() {
  localStorage.removeItem("authUser");
}
