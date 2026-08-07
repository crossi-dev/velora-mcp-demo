// lib/tools/messaging.ts — real names/descriptions/schemas from
// velora-track3-repo/src/lib/mcp/messaging-tools.ts. Both send a real
// WhatsApp message in production — refused here.

import { z } from "zod";
import type { DemoToolDef } from "../shared/types";

export const messagingTools: DemoToolDef[] = [
  {
    name: "send_whatsapp_text",
    title: "Send WhatsApp text",
    description:
      "Sends a plain-text WhatsApp message to a customer phone number. Only valid inside the " +
      "24-hour customer-service window (Meta error 131026 outside).",
    inputSchema: {
      to: z.string().min(1).describe("Recipient phone number (local AR or E.164)."),
      text: z.string().min(1).describe("Message text body."),
      mediaUrl: z.string().url().optional().describe("Optional public URL of a media file to attach."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
  {
    name: "send_whatsapp_template",
    title: "Send WhatsApp template",
    description:
      "Sends a pre-approved Meta WhatsApp template message. Window-independent — can be sent " +
      "proactively, outside the 24-hour session window.",
    inputSchema: {
      to: z.string().min(1).describe("Recipient phone number (local AR or E.164)."),
      templateName: z.string().describe("Exact template name as registered in Meta Business Manager."),
      components: z
        .array(
          z.object({
            type: z.enum(["body", "header", "button"]).describe("Component section to populate."),
            parameters: z.array(z.object({ type: z.literal("text"), text: z.string() })).describe("Ordered text substitutions."),
          }),
        )
        .optional()
        .describe("Template variable substitutions (omit for templates with no placeholders)."),
      languageCode: z.string().optional().describe("BCP-47 language code (defaults to 'es_AR')."),
    },
    annotations: { readOnlyHint: false, idempotentHint: false, destructiveHint: true, openWorldHint: true },
    level: "refuse",
  },
];
