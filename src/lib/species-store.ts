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
    const baseUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${COLLECTION}`;
    const list: Species[] = [];
    let pageToken: string | undefined;
    for (let page = 0; page < 10; page++) {
      const qs = new URLSearchParams({ pageSize: "300" });
      if (pageToken) qs.set("pageToken", pageToken);
      const res = await fetch(`${baseUrl}?${qs.toString()}`, { next: { revalidate: 30 } });
      if (!res.ok) return list.length ? list : staticSpecies;
      const data = (await res.json()) as {
        documents?: Array<{ fields?: Record<string, FsValue> }>;
        nextPageToken?: string;
      };
      for (const doc of data.documents ?? []) {
        const s = decodeFsValue({ mapValue: { fields: doc.fields ?? {} } }) as Species;
        if (s?.slug && s?.scientificName) list.push(s);
      }
      if (!data.nextPageToken) break;
      pageToken = data.nextPageToken;
    }
    if (!list.length) return staticSpecies;

    // Merge Firestore live records on top of bundled staticSpecies:
    // - Firestore edits always win for matching slugs (while preserving newly added landscape/gallery fields if absent in Firestore).
    // - New bundled landscape plants not yet seeded into Firestore remain immediately available.
    const staticBySlug = new Map(staticSpecies.map((s) => [s.slug, s]));
    const mergedBySlug = new Map<string, Species>(staticBySlug);
    for (const live of list) {
      const base = staticBySlug.get(live.slug);
      mergedBySlug.set(
        live.slug,
        base
          ? {
              ...base,
              ...live,
              landscape: live.landscape ?? base.landscape,
              gallery: live.gallery ?? base.gallery,
            }
          : live,
      );
    }
    return Array.from(mergedBySlug.values());
  } catch {
    return staticSpecies;
  }
}

export async function getLiveSpeciesBySlug(slug: string): Promise<Species | undefined> {
  const all = await getLiveSpecies();
  return all.find((s) => s.slug === slug);
}
