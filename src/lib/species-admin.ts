import { collection, deleteDoc, doc, getDocs, setDoc, writeBatch } from "firebase/firestore";
import { species as staticSpecies } from "@/data/species";
import { getPhoto } from "@/data/photos";
import { getFirestoreDb } from "./firebase";
import type { Species } from "./types";

const COLLECTION = "species";

function stripUndefined<T extends Record<string, unknown>>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

export async function fetchAdminSpecies(): Promise<{ items: Species[]; fromFirestore: boolean }> {
  const db = getFirestoreDb();
  if (!db) return { items: staticSpecies, fromFirestore: false };
  const snap = await getDocs(collection(db, COLLECTION));
  if (snap.empty) return { items: [], fromFirestore: true };
  const items = snap.docs.map((d) => d.data() as Species);
  return { items, fromFirestore: true };
}

export async function saveSpeciesDoc(item: Species): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(doc(db, COLLECTION, item.slug), stripUndefined(item));
}

export async function deleteSpeciesDoc(slug: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, COLLECTION, slug));
}

export async function seedStaticSpeciesToFirestore(): Promise<number> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  const CHUNK_SIZE = 400;
  for (let i = 0; i < staticSpecies.length; i += CHUNK_SIZE) {
    const batch = writeBatch(db);
    for (const s of staticSpecies.slice(i, i + CHUNK_SIZE)) {
      const photo = s.photo ?? getPhoto(s.slug);
      const payload: Species = photo ? { ...s, photo } : s;
      batch.set(doc(db, COLLECTION, s.slug), stripUndefined(payload));
    }
    await batch.commit();
  }
  return staticSpecies.length;
}
