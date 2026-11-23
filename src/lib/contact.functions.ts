import { createServerFn } from "@tanstack/react-start";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: { name: string; email: string; message: string }) => input)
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
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name, email, message });

    if (error) {
      console.error("contact_submissions insert failed:", error.message);
      return { ok: false as const, error: "Something went wrong. Please try again." };
    }

    return { ok: true as const };
  });
