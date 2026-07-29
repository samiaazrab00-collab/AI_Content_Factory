export type Platform = "blog" | "linkedin" | "instagram" | "x" | "youtube" | "facebook";

export interface ContentPackage {
  request_id?: string;
  topic?: string;
  status?: string;
  generated_at?: string;
  blog?: {
    title?: string;
    meta_description?: string;
    content?: string;
    key_takeaways?: string[] | string;
  };
  social?: {
    linkedin?: string;
    instagram?: string | { caption?: string; hashtags?: string[] | string };
    x?: string | string[];
    x_thread?: { tweets?: string[] };
    youtube?: string | { title?: string; description?: string };
    facebook?: string;
  };
  image_prompts?: {
    blog_hero?: string;
    instagram_visual?: string;
    youtube_thumbnail?: string;
  };
  [k: string]: unknown;
}

function asString(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  return "";
}

function joinHashtags(v: unknown): string {
  if (!v) return "";
  if (Array.isArray(v)) {
    return v
      .map((t) => {
        const s = asString(t).trim();
        if (!s) return "";
        return s.startsWith("#") ? s : `#${s}`;
      })
      .filter(Boolean)
      .join(" ");
  }
  return asString(v);
}

export function normalizeLinkedIn(v: unknown): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object") {
    const obj = v as { post?: unknown; content?: unknown; text?: unknown; hashtags?: unknown };
    const body = asString(obj.post ?? obj.content ?? obj.text);
    const tags = joinHashtags(obj.hashtags);
    return [body, tags].filter(Boolean).join("\n\n");
  }
  return asString(v);
}

export function normalizeInstagram(v: unknown) {
  if (!v) return { caption: "", hashtags: "" };
  if (typeof v === "string") return { caption: v, hashtags: "" };
  if (typeof v === "object") {
    const obj = v as { caption?: unknown; text?: unknown; post?: unknown; hashtags?: unknown };
    return {
      caption: asString(obj.caption ?? obj.text ?? obj.post),
      hashtags: joinHashtags(obj.hashtags),
    };
  }
  return { caption: asString(v), hashtags: "" };
}

export function normalizeX(v: unknown): string[] {
  if (!v) return [];
  if (Array.isArray(v)) {
    return v
      .map((t) => {
        if (typeof t === "string") return t;
        if (t && typeof t === "object") {
          const o = t as { text?: unknown; tweet?: unknown; content?: unknown };
          return asString(o.text ?? o.tweet ?? o.content);
        }
        return asString(t);
      })
      .filter(Boolean);
  }
  if (typeof v === "object") {
    const obj = v as {
      thread?: unknown;
      tweets?: unknown;
      text?: unknown;
    };
    if (Array.isArray(obj.thread)) return normalizeX(obj.thread);
    if (Array.isArray(obj.tweets)) return normalizeX(obj.tweets);
    return [asString(obj.text)].filter(Boolean);
  }
  const s = asString(v);
  return s ? [s] : [];
}

export function normalizeXThread(v: unknown): string[] {
  if (!v) return [];
  if (Array.isArray(v)) {
    return v
      .map((t) => (typeof t === "string" ? t : asString(t)))
      .filter(Boolean);
  }
  if (typeof v === "object") {
    const obj = v as { tweets?: unknown; thread?: unknown; text?: unknown };
    if (Array.isArray(obj.tweets)) return normalizeXThread(obj.tweets);
    if (Array.isArray(obj.thread)) return normalizeXThread(obj.thread);
    return [asString(obj.text)].filter(Boolean);
  }
  return normalizeX(v);
}

export function normalizeYouTube(v: unknown): { title: string; description: string } {
  if (!v) return { title: "", description: "" };
  if (typeof v === "string") return { title: "", description: v };
  if (typeof v === "object") {
    const obj = v as { title?: unknown; description?: unknown; desc?: unknown };
    return {
      title: asString(obj.title),
      description: asString(obj.description ?? obj.desc),
    };
  }
  return { title: "", description: asString(v) };
}

export function normalizeFacebook(v: unknown): string {
  if (!v) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object") {
    const obj = v as { post?: unknown; content?: unknown; text?: unknown; hashtags?: unknown };
    const body = asString(obj.post ?? obj.content ?? obj.text);
    const tags = joinHashtags(obj.hashtags);
    return [body, tags].filter(Boolean).join("\n\n");
  }
  return asString(v);
}

export function normalizeTakeaways(v: unknown): string[] {
  if (!v) return [];
  if (Array.isArray(v)) return v.map((x) => asString(x)).filter(Boolean);
  return asString(v)
    .split(/\n+/)
    .map((s) => s.replace(/^[-•*\d.\s]+/, "").trim())
    .filter(Boolean);
}
