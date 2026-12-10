import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import { auth } from "@/lib/firebase";

export async function registerUser(email, password) {
  const response = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  return response.user;
}

export async function loginUser(email, password) {
  const response = await signInWithEmailAndPassword(
    auth,
    email,
    password
  );

  return response.user;
}

export async function logoutUser() {
  await signOut(auth);
}