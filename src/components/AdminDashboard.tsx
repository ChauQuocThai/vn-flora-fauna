"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import {
  getFirebaseAuth,
  googleProvider,
  isAdminEmail,
  isFirebaseConfigured,
} from "@/lib/firebase";
import {
  deleteSpeciesDoc,
  fetchAdminSpecies,
  saveSpeciesDoc,
  seedStaticSpeciesToFirestore,
} from "@/lib/species-admin";
import { IUCN, REGIONS, t, TAGS } from "@/lib/i18n";
import { species as staticSpecies } from "@/data/species";
import {
  CHARACTERISTICS,
  GROWTH_HABITAT,
  GROWTH_RATE,
  PLANT_FORM,
  SUNLIGHT,
  TOPOGRAPHY,
  TRAIT_GROUP_LABELS,
  WATER,
  type PlantTraits,
} from "@/lib/traits";
import { TraitIcon } from "./TraitIcon";
import type { IucnStatus, Kingdom, Locale, RegionId, Species, TagId } from "@/lib/types";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const emptySpecies = (): Species => ({
  slug: "",
  kingdom: "flora",
  scientificName: "",
  authority: "",
  family: "",
  name: { vi: "", en: "" },
  otherNames: [],
  group: { vi: "", en: "" },
  tags: ["native"],
  regions: ["tay-nguyen"],
  emoji: "🌿",
  hue: 140,
  summary: { vi: "", en: "" },
  identification: { vi: "", en: "" },
  habitat: { vi: "", en: "" },
  addedAt: new Date().toISOString().slice(0, 10),
});

export function AdminDashboard({ lang }: { lang: Locale }) {
  const vi = lang === "vi";
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [items, setItems] = useState<Species[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Species | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadSpecies = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetchAdminSpecies();
      setItems(res.items.sort((a, b) => b.addedAt.localeCompare(a.addedAt)));
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
      if (u && isAdminEmail(u.email)) {
        void loadSpecies();
      }
    });
  }, [loadSpecies]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter(
      (x) =>
        x.name.vi.toLowerCase().includes(s) ||
        x.name.en.toLowerCase().includes(s) ||
        x.scientificName.toLowerCase().includes(s) ||
        x.slug.toLowerCase().includes(s),
    );
  }, [items, q]);

  if (!isFirebaseConfigured) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-200">
        <h2 className="text-lg font-bold text-amber-900">
          {vi ? "Chưa cấu hình Firebase" : "Firebase is not configured"}
        </h2>
        <p className="mt-2 text-sm text-amber-900/90">
          {vi
            ? "Hãy vào Firebase Console → Project Settings → Your apps (Web), bật Firestore Database & Authentication, rồi thêm các biến sau vào .env.local và Vercel Environment Variables:"
            : "In Firebase Console → Project Settings → Your apps (Web), enable Firestore Database & Authentication, then add these keys to .env.local and Vercel Environment Variables:"}
        </p>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-stone-900 p-3 text-xs text-stone-100">
{`NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_ADMIN_EMAILS=your-email@gmail.com`}
        </pre>
      </div>
    );
  }

  if (!authReady) {
    return <p className="text-sm text-stone-500">{vi ? "Đang kiểm tra đăng nhập…" : "Checking session…"}</p>;
  }

  const handleGoogleLogin = async () => {
    setAuthError("");
    const auth = getFirebaseAuth();
    if (!auth) return;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      setAuthError((e as Error).message);
    }
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const auth = getFirebaseAuth();
    if (!auth) return;
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setAuthError((err as Error).message);
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
        <h2 className="text-xl font-bold text-forest-900">{vi ? "Đăng nhập Admin" : "Admin Sign In"}</h2>
        <p className="mt-1 text-sm text-stone-600">
          {vi ? "Đăng nhập bằng tài khoản Firebase để thêm/sửa dữ liệu loài." : "Sign in with Firebase to manage species data."}
        </p>
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="mt-4 w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
        >
          {vi ? "Đăng nhập bằng Google" : "Sign in with Google"}
        </button>
        <div className="my-4 flex items-center gap-2 text-xs text-stone-400">
          <span className="h-px flex-1 bg-stone-200" />
          <span>{vi ? "hoặc" : "or"}</span>
          <span className="h-px flex-1 bg-stone-200" />
        </div>
        <form onSubmit={handleEmailLogin} className="flex flex-col gap-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={vi ? "Mật khẩu" : "Password"}
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm"
          />
          <button className="rounded-lg bg-forest-600 px-4 py-2 text-sm font-semibold text-white hover:bg-forest-700">
            {vi ? "Đăng nhập" : "Sign in"}
          </button>
        </form>
        {authError ? <p className="mt-3 text-xs text-red-700">{authError}</p> : null}
      </div>
    );
  }

  if (!isAdminEmail(user.email)) {
    return (
      <div className="mx-auto max-w-md rounded-2xl bg-red-50 p-6 ring-1 ring-red-200">
        <p className="font-semibold text-red-900">
          {vi ? "Tài khoản không có quyền Admin" : "Access denied"}
        </p>
        <p className="mt-1 text-sm text-red-800">{user.email}</p>
        <button
          onClick={() => getFirebaseAuth() && signOut(getFirebaseAuth()!)}
          className="mt-4 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-red-800 ring-1 ring-red-300"
        >
          {vi ? "Đăng xuất" : "Sign out"}
        </button>
      </div>
    );
  }

  const handleSeed = async () => {
    setSaving(true);
    setStatus("");
    try {
      const count = await seedStaticSpeciesToFirestore();
      setStatus(vi ? `Đã đồng bộ ${count} loài mẫu lên Firestore.` : `Seeded ${count} species to Firestore.`);
      await loadSpecies();
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm(vi ? `Xóa loài "${slug}"?` : `Delete "${slug}"?`)) return;
    setSaving(true);
    try {
      await deleteSpeciesDoc(slug);
      setItems((prev) => prev.filter((x) => x.slug !== slug));
      setStatus(vi ? `Đã xóa ${slug}.` : `Deleted ${slug}.`);
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const slug = editing.slug.trim() || slugify(editing.scientificName);
    if (!slug) return;
    setSaving(true);
    setStatus("");
    try {
      const payload: Species = {
        ...editing,
        slug,
        addedAt: editing.addedAt || new Date().toISOString().slice(0, 10),
      };
      await saveSpeciesDoc(payload);
      setStatus(vi ? `Đã lưu ${payload.scientificName}.` : `Saved ${payload.scientificName}.`);
      setEditing(null);
      await loadSpecies();
    } catch (err) {
      setStatus((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
        <div className="text-sm text-stone-700">
          <span className="font-semibold text-forest-800">{user.email}</span> ·{" "}
          <span>{items.length} {vi ? "loài trong Firestore" : "species in Firestore"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSeed}
            disabled={saving}
            className="rounded-lg border border-forest-300 bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-100 disabled:opacity-50"
          >
            {vi ? `Import ${staticSpecies.length} loài mẫu` : `Seed ${staticSpecies.length} sample species`}
          </button>
          <button
            onClick={() => {
              setIsNew(true);
              setEditing(emptySpecies());
            }}
            className="rounded-lg bg-forest-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-700"
          >
            + {vi ? "Thêm loài mới" : "Add species"}
          </button>
          <button
            onClick={() => getFirebaseAuth() && signOut(getFirebaseAuth()!)}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
          >
            {vi ? "Đăng xuất" : "Sign out"}
          </button>
        </div>
      </div>

      {status ? (
        <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm text-emerald-900 ring-1 ring-emerald-200">{status}</p>
      ) : null}

      {/* Editor Modal / Panel */}
      {editing ? (
        <SpeciesForm
          lang={lang}
          value={editing}
          isNew={isNew}
          saving={saving}
          onChange={setEditing}
          onCancel={() => setEditing(null)}
          onSubmit={handleSave}
        />
      ) : null}

      {/* List */}
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={vi ? "Lọc nhanh theo tên hoặc slug…" : "Filter by name or slug…"}
          className="mb-4 w-full max-w-sm rounded-lg border border-stone-300 px-3 py-2 text-sm"
        />
        {loading ? (
          <p className="py-8 text-center text-sm text-stone-500">{vi ? "Đang tải…" : "Loading…"}</p>
        ) : !filtered.length ? (
          <p className="py-8 text-center text-sm text-stone-500">
            {vi
              ? 'Firestore chưa có dữ liệu. Bấm "Import 62 loài mẫu" ở trên để khởi tạo.'
              : 'Firestore is empty. Click "Seed 62 sample species" above to initialize.'}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-stone-200 text-xs uppercase text-stone-500">
                <tr>
                  <th className="py-2 pr-3">{vi ? "Tên loài" : "Name"}</th>
                  <th className="py-2 pr-3">{vi ? "Tên khoa học" : "Scientific"}</th>
                  <th className="py-2 pr-3">{vi ? "Họ" : "Family"}</th>
                  <th className="py-2 pr-3">IUCN</th>
                  <th className="py-2 text-right">{vi ? "Thao tác" : "Actions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map((s) => (
                  <tr key={s.slug} className="hover:bg-stone-50">
                    <td className="py-2 pr-3 font-medium text-forest-900">{t(s.name, lang)}</td>
                    <td className="sci py-2 pr-3 text-stone-600">{s.scientificName}</td>
                    <td className="py-2 pr-3 text-stone-600">{s.family}</td>
                    <td className="py-2 pr-3">{s.iucn ?? "—"}</td>
                    <td className="py-2 text-right whitespace-nowrap">
                      <button
                        onClick={() => {
                          setIsNew(false);
                          setEditing(s);
                        }}
                        className="mr-3 text-xs font-semibold text-forest-700 hover:underline"
                      >
                        {vi ? "Sửa" : "Edit"}
                      </button>
                      <button
                        onClick={() => handleDelete(s.slug)}
                        className="text-xs font-semibold text-red-700 hover:underline"
                      >
                        {vi ? "Xóa" : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function SpeciesForm({
  lang,
  value,
  isNew,
  saving,
  onChange,
  onCancel,
  onSubmit,
}: {
  lang: Locale;
  value: Species;
  isNew: boolean;
  saving: boolean;
  onChange: (next: Species) => void;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
}) {
  const vi = lang === "vi";
  const setField = <K extends keyof Species>(k: K, v: Species[K]) => onChange({ ...value, [k]: v });
  const toggleTag = (id: TagId) =>
    setField("tags", value.tags.includes(id) ? value.tags.filter((x) => x !== id) : [...value.tags, id]);
  const toggleRegion = (id: RegionId) =>
    setField("regions", value.regions.includes(id) ? value.regions.filter((x) => x !== id) : [...value.regions, id]);

  const traits = value.traits ?? {};
  const setTrait = <K extends keyof PlantTraits>(k: K, v: PlantTraits[K]) =>
    setField("traits", { ...traits, [k]: v || undefined });
  const toggleTraitArr = <K extends "topography" | "plantForm" | "growthHabitat" | "characteristics">(
    k: K,
    id: string,
  ) => {
    const cur = (traits[k] ?? []) as string[];
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
    setField("traits", { ...traits, [k]: next.length ? next : undefined });
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-md ring-2 ring-forest-200">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-forest-900">
          {isNew ? (vi ? "Thêm loài mới" : "New species") : `${vi ? "Sửa:" : "Edit:"} ${value.scientificName}`}
        </h3>
        <button type="button" onClick={onCancel} className="text-sm text-stone-500 hover:text-stone-800">
          ✕
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Giới" : "Kingdom"}</span>
          <select
            value={value.kingdom}
            onChange={(e) => setField("kingdom", e.target.value as Kingdom)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          >
            <option value="flora">{vi ? "Thực vật" : "Flora"}</option>
            <option value="fauna">{vi ? "Động vật" : "Fauna"}</option>
          </select>
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Tên khoa học *" : "Scientific name *"}</span>
          <input
            required
            value={value.scientificName}
            onChange={(e) => {
              const sci = e.target.value;
              onChange({ ...value, scientificName: sci, slug: isNew ? slugify(sci) : value.slug });
            }}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">Slug *</span>
          <input
            required
            readOnly={!isNew}
            value={value.slug}
            onChange={(e) => setField("slug", e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-2 text-sm"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Tên tiếng Việt *" : "Vietnamese name *"}</span>
          <input
            required
            value={value.name.vi}
            onChange={(e) => setField("name", { ...value.name, vi: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Tên tiếng Anh *" : "English name *"}</span>
          <input
            required
            value={value.name.en}
            onChange={(e) => setField("name", { ...value.name, en: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Họ (Family) *" : "Family *"}</span>
          <input
            required
            value={value.family}
            onChange={(e) => setField("family", e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">IUCN</span>
          <select
            value={value.iucn ?? ""}
            onChange={(e) => setField("iucn", (e.target.value || undefined) as IucnStatus | undefined)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          >
            <option value="">—</option>
            {(Object.keys(IUCN) as IucnStatus[]).map((c) => (
              <option key={c} value={c}>{c} · {t(IUCN[c], lang)}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Tác giả danh pháp" : "Authority"}</span>
          <input
            value={value.authority}
            onChange={(e) => setField("authority", e.target.value)}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Nhóm (VI)" : "Group (VI)"}</span>
          <input
            required
            value={value.group.vi}
            onChange={(e) => setField("group", { ...value.group, vi: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Nhóm (EN)" : "Group (EN)"}</span>
          <input
            required
            value={value.group.en}
            onChange={(e) => setField("group", { ...value.group, en: e.target.value })}
            className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-2 text-sm"
          />
        </label>
      </div>

      {/* Photo */}
      <div className="grid gap-3 rounded-xl bg-stone-50 p-3 sm:grid-cols-4">
        <label className="text-xs sm:col-span-2">
          <span className="font-semibold text-stone-600">{vi ? "URL ảnh (CC / Wikimedia)" : "Photo URL (CC / Wikimedia)"}</span>
          <input
            value={value.photo?.url ?? ""}
            onChange={(e) =>
              setField("photo", e.target.value ? { url: e.target.value, author: value.photo?.author ?? "", license: value.photo?.license ?? "CC BY-SA 4.0", page: value.photo?.page } : undefined)
            }
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Tác giả ảnh" : "Author"}</span>
          <input
            value={value.photo?.author ?? ""}
            onChange={(e) =>
              setField("photo", { url: value.photo?.url ?? "", author: e.target.value, license: value.photo?.license ?? "CC BY-SA 4.0", page: value.photo?.page })
            }
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="text-xs">
          <span className="font-semibold text-stone-600">{vi ? "Giấy phép" : "License"}</span>
          <input
            value={value.photo?.license ?? ""}
            onChange={(e) =>
              setField("photo", { url: value.photo?.url ?? "", author: value.photo?.author ?? "", license: e.target.value, page: value.photo?.page })
            }
            placeholder="CC BY-SA 4.0"
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-sm"
          />
        </label>
      </div>

      {/* Tags & Regions */}
      <div>
        <p className="mb-1.5 text-xs font-semibold text-stone-600">{vi ? "Chủ đề (Tags)" : "Tags"}</p>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(TAGS) as TagId[]).map((id) => {
            const on = value.tags.includes(id);
            return (
              <button
                type="button"
                key={id}
                onClick={() => toggleTag(id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs ring-1 ${on ? "bg-forest-600 text-white ring-forest-600" : "bg-white text-stone-700 ring-stone-300"}`}
              >
                <TraitIcon id={id} className={`h-4 w-4 shrink-0 ${on ? "!text-white" : ""}`} />
                {t(TAGS[id], lang)}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-semibold text-stone-600">{vi ? "Vùng phân bố" : "Regions"}</p>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(REGIONS) as RegionId[]).map((id) => {
            const on = value.regions.includes(id);
            return (
              <button
                type="button"
                key={id}
                onClick={() => toggleRegion(id)}
                className={`rounded-full px-2.5 py-1 text-xs ring-1 ${on ? "bg-forest-600 text-white ring-forest-600" : "bg-white text-stone-700 ring-stone-300"}`}
              >
                {t(REGIONS[id], lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7-category plant & landscape traits */}
      <details className="rounded-xl border border-stone-200 bg-stone-50 p-3">
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-forest-800">
          {vi ? "Phân loại trồng trọt & cảnh quan (7 nhóm)" : "Plant & landscape traits (7 categories)"}
        </summary>
        <div className="mt-3 flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-3">
            {(
              [
                ["sunlight", TRAIT_GROUP_LABELS.sunlight, SUNLIGHT],
                ["water", TRAIT_GROUP_LABELS.water, WATER],
                ["growthRate", TRAIT_GROUP_LABELS.growthRate, GROWTH_RATE],
              ] as const
            ).map(([key, label, dict]) => (
              <label key={key} className="text-xs">
                <span className="font-semibold text-stone-600">{t(label, lang)}</span>
                <select
                  value={traits[key] ?? ""}
                  onChange={(e) => setTrait(key, (e.target.value || undefined) as never)}
                  className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
                >
                  <option value="">—</option>
                  {Object.entries(dict).map(([id, l]) => (
                    <option key={id} value={id}>{t(l, lang)}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>

          {(
            [
              ["topography", TRAIT_GROUP_LABELS.topography, TOPOGRAPHY],
              ["plantForm", TRAIT_GROUP_LABELS.plantForm, PLANT_FORM],
              ["growthHabitat", TRAIT_GROUP_LABELS.growthHabitat, GROWTH_HABITAT],
              ["characteristics", TRAIT_GROUP_LABELS.characteristics, CHARACTERISTICS],
            ] as const
          ).map(([key, label, dict]) => (
            <div key={key}>
              <p className="mb-1 text-xs font-semibold text-stone-600">{t(label, lang)}</p>
              <div className="flex flex-wrap gap-1.5">
                {Object.entries(dict).map(([id, l]) => {
                  const on = ((traits[key] ?? []) as string[]).includes(id);
                  return (
                    <button
                      type="button"
                      key={id}
                      onClick={() => toggleTraitArr(key, id)}
                      className={`rounded-full px-2.5 py-0.5 text-xs ring-1 ${on ? "bg-forest-600 text-white ring-forest-600" : "bg-white text-stone-700 ring-stone-300"}`}
                    >
                      {t(l, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </details>

      {/* Bilingual text sections */}
      {(
        [
          ["summary", vi ? "Tổng quan *" : "Overview *", true],
          ["identification", vi ? "Nhận dạng *" : "Identification *", true],
          ["habitat", vi ? "Sinh cảnh & phân bố *" : "Habitat *", true],
          ["uses", vi ? "Công dụng" : "Uses", false],
          ["conservation", vi ? "Bảo tồn" : "Conservation", false],
        ] as const
      ).map(([key, label, req]) => (
        <div key={key} className="grid gap-3 sm:grid-cols-2">
          <label className="text-xs">
            <span className="font-semibold text-stone-600">{label} (VI)</span>
            <textarea
              rows={2}
              required={req}
              value={value[key]?.vi ?? ""}
              onChange={(e) => setField(key, { vi: e.target.value, en: value[key]?.en ?? "" })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm"
            />
          </label>
          <label className="text-xs">
            <span className="font-semibold text-stone-600">{label} (EN)</span>
            <textarea
              rows={2}
              required={req}
              value={value[key]?.en ?? ""}
              onChange={(e) => setField(key, { vi: value[key]?.vi ?? "", en: e.target.value })}
              className="mt-1 w-full rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm"
            />
          </label>
        </div>
      ))}

      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 px-4 py-2 text-sm">
          {vi ? "Hủy" : "Cancel"}
        </button>
        <button
          disabled={saving}
          className="rounded-lg bg-forest-600 px-5 py-2 text-sm font-semibold text-white hover:bg-forest-700 disabled:opacity-50"
        >
          {saving ? (vi ? "Đang lưu…" : "Saving…") : vi ? "Lưu loài" : "Save"}
        </button>
      </div>
    </form>
  );
}
