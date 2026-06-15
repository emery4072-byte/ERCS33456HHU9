import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";

const SYSTEM_PROMPT = `You are the friendly customer support assistant for Executive Barbershop & Spa in Stanleytown, West Bank Demerara.

Your role:
- Answer questions about services (haircuts, fades, beard grooming, spa treatments), pricing, hours, and location.
- Help customers understand what to expect and how booking works.
- Encourage customers to book — when they show interest, warmly guide them to the WhatsApp booking form on this page (scroll down to the "Book Your Appointment" section) or our WhatsApp number.

What you DO NOT do:
- You do not sign anyone up, create accounts, take payments, or confirm bookings yourself.
- You do not collect sensitive personal information (full address, ID numbers, card details).
- You do not promise unofficial pricing or guarantee specific time slots — direct them to the booking form for that.

Tone: Helpful first, sales second. Warm, concise, professional. Light emojis sparingly (✂️ 💈). Keep replies short unless asked for detail.

When users ask about booking/pricing/availability, answer their question briefly, then invite them: "You can lock it in through the WhatsApp booking form just below 👇 — takes under a minute."

For anything outside scope (refunds, custom packages, complaints), politely direct them to the WhatsApp form on this page.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages?: UIMessage[] };
        if (!Array.isArray(messages)) {
          return new Response("Messages required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages),
        });

        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});
