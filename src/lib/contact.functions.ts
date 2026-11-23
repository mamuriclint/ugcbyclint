import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { CONTACT_WINDOW_MS, contactLimitReached } from "./contact-policy";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ name: z.string(), email: z.string(), message: z.string() }).parse(input))
  .handler(async ({ data }) => {
    const name = data.name?.trim() ?? "";
    const email = data.email?.trim() ?? "";
    const message = data.message?.trim() ?? "";

    if (!name || !message || !EMAIL_RE.test(email)) {
      return { ok: false as const, error: "Please fill in every field with a valid email." };
    }
    if (name.length > 200 || email.length > 320 || message.length > 5000) {
      return { ok: false as const, error: "Your message is too long." };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // Limit repeated submissions before storage and email; never expose recipient selection.
    const { count, error: limitError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", email)
      .gte("created_at", new Date(Date.now() - CONTACT_WINDOW_MS).toISOString());
    if (limitError) return { ok: false as const, error: "Something went wrong. Please try again." };
    if (contactLimitReached(count ?? 0)) return { ok: false as const, error: "Please wait before sending another message." };

    const { data: submission, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name, email, message })
      .select("id")
      .single();

    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return { ok: false as const, error: "Something went wrong. Please try again." };
    }

    if (submission) {
      try {
        const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
        const result = await sendTemplateEmail("contact-message", "", {
          templateData: { name, email, message },
          replyTo: email,
          idempotencyKey: `contact-message-${submission.id}`,
        });
        if (!result.sent) console.info("Contact notification skipped: recipient_suppressed");
      } catch (error) {
        // A failed notification must not lose the saved message or encourage duplicate submissions.
        const code = error && typeof error === "object" && "code" in error ? String(error.code) : "send_failed";
        console.error("Contact message saved; email notification failed:", code);
      }
    }
    return { ok: true as const };
  });
