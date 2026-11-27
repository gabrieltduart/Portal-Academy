import { supabase } from "@/lib/api";
import { supportContactSchema, supportSlotSchema, supportAppointmentSchema, supportThreadSchema, supportMessageSchema, supportInboxSchema } from "@/lib/supportSchemas";
import type { BookingValues, PublishSlotValues } from "@/lib/supportSchemas";
import type { AppointmentStatus } from "@/types/support";

function checkError(error: { message: string } | null) {
  if (error) throw new Error(`Não foi possível concluir: ${error.message}`);
}
export async function getSupportDirectory() {
  const { data, error } = await supabase.from("academy_support_contacts").select("*").eq("active", true).eq("verified", true).order("school_name").order("display_name");
  checkError(error); return supportContactSchema.array().parse(data || []);
}
export async function getOwnSupportContacts(userId: string) {
  const { data, error } = await supabase.from("academy_support_contacts").select("*").eq("user_id", userId).order("display_name");
  checkError(error); return supportContactSchema.array().parse(data || []);
}
export async function getAvailableSupportSlots(contactId: string) {
  const { data, error } = await supabase.rpc("get_academy_support_slots", { p_contact_id: contactId });
  checkError(error); return supportSlotSchema.array().parse(data || []);
}
export async function getSupportAppointments(userId: string) {
  const { data, error } = await supabase.from("academy_support_appointments").select("*, contact:academy_support_contacts(*), slot:academy_support_slots(*)").eq("user_id", userId).order("created_at", { ascending: false });
  checkError(error); return supportAppointmentSchema.array().parse(data || []);
}
export async function requestSupportAppointment(values: BookingValues) {
  const { data, error } = await supabase.rpc("request_academy_support_appointment", { p_slot_id: values.slotId, p_subject: values.subject });
  checkError(error); return data as string;
}
export async function changeSupportAppointment(id: string, status: AppointmentStatus) {
  const { error } = await supabase.rpc("change_academy_support_appointment", { p_id: id, p_status: status });
  checkError(error);
}
export async function getSupportThread(contactId: string, userId: string, threadId?: string) {
  const query = supabase.from("academy_support_threads").select("*").eq("contact_id", contactId);
  const { data, error } = await (threadId ? query.eq("id", threadId) : query.eq("user_id", userId)).maybeSingle();
  checkError(error); return data ? supportThreadSchema.parse(data) : null;
}
export async function getSupportMessages(threadId: string) {
  const { data, error } = await supabase.from("academy_support_messages").select("*").eq("thread_id", threadId).order("created_at", { ascending: false }).limit(200);
  checkError(error); return supportMessageSchema.array().parse(data || []).reverse();
}
export async function sendSupportMessage(contactId: string, content: string, threadId?: string) {
  const { data, error } = await supabase.rpc("send_academy_support_message", { p_contact_id: contactId, p_content: content, p_thread_id: threadId || null });
  checkError(error); return data as string;
}
export async function getSupportInbox(contactId: string) {
  const { data, error } = await supabase.rpc("get_academy_support_inbox", { p_contact_id: contactId });
  checkError(error);
  if (!data) throw new Error("Esta conta não está vinculada a este canal da equipe.");
  return supportInboxSchema.parse(data);
}
export async function publishSupportSlot(contactId: string, values: PublishSlotValues) {
  const { data, error } = await supabase.rpc("publish_academy_support_slot", {
    p_contact_id: contactId, p_starts_at: `${values.start}:00-03:00`, p_ends_at: `${values.end}:00-03:00`,
    p_format: values.format, p_location: values.location,
  });
  checkError(error); return data as string;
}
