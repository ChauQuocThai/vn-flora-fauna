import { species as staticSpecies } from "@/data/species";
import type { Species } from "./types";

const COLLECTION = "species";

type FsValue =
  | { stringValue: string }
  | { integerValue: string }
  | { doubleValue: number }
  | { booleanValue: boolean }
  | { nullValue: null }
  | { arrayValue: { values?: FsValue[] } }
  | { mapValue: { fields?: Record<string, FsValue> } };

function decodeFsValue(v: FsValue): unknown {
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values ?? []).map(decodeFsValue);
  if ("mapValue" in v) {
    const out: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v.mapValue.fields ?? {})) {
      out[k] = decodeFsValue(val);
    }
    return out;
  }
  return undefined;
}

/**
 * Fetches live species from Firestore REST API (works in Server Components without Node gRPC).
 * Falls back to static bundled species if Firebase is not configured or Firestore is empty.
 */
export async function getLiveSpecies(): Promise<Species[]> {
  "use cache";
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return staticSpecies;
  try {
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${COLLECTION}?pageSize=500`;
    const res = await fetch(url, { next: { revalidate: 30 } });
    if (!res.ok) return staticSpecies;
    const data = (await res.json()) as { documents?: Array<{ fields?: Record<string, FsValue> }> };
    if (!data.documents?.length) return staticSpecies;
    const list = data.documents
      .map((d) => decodeFsValue({ mapValue: { fields: d.fields ?? {} } }) as Species)
      .filter((s) => Boolean(s?.slug && s?.scientificName));
    return list.length ? list : staticSpecies;
  } catch {
    return staticSpecies;
  }
}

export async function getLiveSpeciesBySlug(slug: string): Promise<Species | undefined> {
  const all = await getLiveSpecies();
  return all.find((s) => s.slug === slug);
}
