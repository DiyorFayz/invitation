import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getSupabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabase";
import { InvitationData, RsvpEntry } from "@/types/invitation";

interface LocalStore {
  invitations: InvitationData[];
  rsvps: RsvpEntry[];
  transactions: Array<{
    id: string;
    invitation_id: string;
    provider: "click" | "payme" | "demo";
    external_id: string;
    amount: number;
    state: number;
    create_time?: number;
    perform_time?: number;
    cancel_time?: number;
    reason?: number;
  }>;
}

const LOCAL_DB_PATH = path.join(process.cwd(), ".next", "local-dev-db.json");

function readLocalStore(): LocalStore {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const raw = fs.readFileSync(LOCAL_DB_PATH, "utf-8");
      return JSON.parse(raw) as LocalStore;
    }
  } catch {
    // ignore corrupt local dev file
  }
  return { invitations: [], rsvps: [], transactions: [] };
}

function writeLocalStore(store: LocalStore) {
  const dir = path.dirname(LOCAL_DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(store, null, 2), "utf-8");
}

export async function isSlugAvailable(slug: string): Promise<boolean> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from("invitations")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return !data;
  }

  const store = readLocalStore();
  return !store.invitations.some((inv) => inv.slug === slug);
}

export async function createInvitationRecord(
  payload: Omit<InvitationData, "id" | "manage_token" | "is_paid" | "created_at">
): Promise<InvitationData> {
  const manage_token = crypto.randomBytes(24).toString("hex");
  const admin = getSupabaseAdmin();

  if (admin) {
    const { data, error } = await admin
      .from("invitations")
      .insert({
        ...payload,
        manage_token,
        is_paid: false,
      })
      .select("*")
      .single();

    if (error) {
      throw new Error(error.message);
    }
    return data as InvitationData;
  }

  if (process.env.NODE_ENV === "production" && !isSupabaseAdminConfigured()) {
    throw new Error("Supabase server ulanishi sozlanmagan.");
  }

  const store = readLocalStore();
  if (store.invitations.some((inv) => inv.slug === payload.slug)) {
    throw new Error("Bu havola (slug) allaqachon band.");
  }
  const created: InvitationData = {
    ...payload,
    id: crypto.randomUUID(),
    manage_token,
    is_paid: false,
    created_at: new Date().toISOString(),
  };
  store.invitations.push(created);
  writeLocalStore(store);
  return created;
}

export async function getInvitationBySlug(
  slug: string,
  includeToken = false
): Promise<InvitationData | null> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const columns = includeToken
      ? "*"
      : "id, slug, tier, template_id, price, is_paid, groom_name, bride_name, wedding_date, restaurant_name, map_url, invitation_text, images, music_url, timeline, created_at";

    const { data, error } = await admin
      .from("invitations")
      .select(columns)
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("getInvitationBySlug error:", error.message);
      return null;
    }
    return (data as unknown as InvitationData) ?? null;
  }

  const store = readLocalStore();
  const found = store.invitations.find((inv) => inv.slug === slug);
  if (!found) return null;
  if (includeToken) return found;
  const { manage_token: _omit, ...safe } = found;
  void _omit;
  return safe;
}

export async function getInvitationById(id: string): Promise<InvitationData | null> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from("invitations")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) return null;
    return (data as InvitationData) ?? null;
  }

  const store = readLocalStore();
  return store.invitations.find((inv) => inv.id === id) ?? null;
}

export async function markInvitationAsPaid(
  invitationId: string,
  provider: "click" | "payme" | "demo"
): Promise<boolean> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { error } = await admin
      .from("invitations")
      .update({
        is_paid: true,
        payment_provider: provider,
        paid_at: new Date().toISOString(),
      })
      .eq("id", invitationId);

    return !error;
  }

  const store = readLocalStore();
  const target = store.invitations.find((inv) => inv.id === invitationId);
  if (!target) return false;
  target.is_paid = true;
  writeLocalStore(store);
  return true;
}

export async function createRsvpRecord(input: {
  invitation_id: string;
  guest_name: string;
  will_attend: boolean;
  guests_count: number;
  message?: string | null;
}): Promise<RsvpEntry> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from("rsvps")
      .insert({
        invitation_id: input.invitation_id,
        guest_name: input.guest_name,
        will_attend: input.will_attend,
        guests_count: input.guests_count,
        message: input.message || null,
      })
      .select("*")
      .single();

    if (error) throw new Error(error.message);
    return data as RsvpEntry;
  }

  const store = readLocalStore();
  const entry: RsvpEntry = {
    id: crypto.randomUUID(),
    invitation_id: input.invitation_id,
    guest_name: input.guest_name,
    will_attend: input.will_attend,
    guests_count: input.guests_count,
    message: input.message || null,
    created_at: new Date().toISOString(),
  };
  store.rsvps.unshift(entry);
  writeLocalStore(store);
  return entry;
}

export async function getRsvpsForInvitation(
  invitationId: string
): Promise<RsvpEntry[]> {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from("rsvps")
      .select("*")
      .eq("invitation_id", invitationId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return (data as RsvpEntry[]) || [];
  }

  const store = readLocalStore();
  return store.rsvps.filter((r) => r.invitation_id === invitationId);
}

export async function getPaymentTransaction(
  provider: "click" | "payme" | "demo",
  externalId: string
) {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data } = await admin
      .from("payment_transactions")
      .select("*")
      .eq("provider", provider)
      .eq("external_id", externalId)
      .maybeSingle();
    return data;
  }

  const store = readLocalStore();
  return (
    store.transactions.find(
      (t) => t.provider === provider && t.external_id === externalId
    ) ?? null
  );
}

export async function upsertPaymentTransaction(tx: {
  invitation_id: string;
  provider: "click" | "payme" | "demo";
  external_id: string;
  amount: number;
  state: number;
  create_time?: number;
  perform_time?: number;
  cancel_time?: number;
  reason?: number;
  raw_payload?: unknown;
}) {
  const admin = getSupabaseAdmin();
  if (admin) {
    const { data, error } = await admin
      .from("payment_transactions")
      .upsert(tx, { onConflict: "provider,external_id" })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  const store = readLocalStore();
  const existingIdx = store.transactions.findIndex(
    (t) => t.provider === tx.provider && t.external_id === tx.external_id
  );
  const record = {
    id:
      existingIdx >= 0
        ? store.transactions[existingIdx].id
        : crypto.randomUUID(),
    ...tx,
  };
  if (existingIdx >= 0) {
    store.transactions[existingIdx] = record;
  } else {
    store.transactions.push(record);
  }
  writeLocalStore(store);
  return record;
}
