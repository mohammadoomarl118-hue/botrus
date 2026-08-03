import { 
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

import { auth } from "../firebase";

const ADMIN_EMAIL = "mohammadoomarl118@gmail.com";

export async function loginAdmin(email, password) {
  if (email !== ADMIN_EMAIL) {
    throw new Error("غير مصرح");
  }

  return await signInWithEmailAndPassword(
    auth,
    email,
    password
  );
}

export function logoutAdmin() {
  return signOut(auth);
}

export function verifyAdmin() {
  const user = auth.currentUser;

  return user && user.email === ADMIN_EMAIL;
}