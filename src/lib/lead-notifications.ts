/**
 * Non-blocking post-persistence lead notification helper.
 * Supports either Resend HTTP API (RESEND_API_KEY + DEMO_NOTIFICATION_TO)
 * or a generic Webhook relay (DEMO_NOTIFICATION_WEBHOOK_URL) without external npm dependencies.
 * Never throws or rolls back an already-persisted lead in Supabase.
 */

export interface LeadNotificationSummary {
  id?: string | null;
  request_type: string;
  source_page: string;
  company: string;
  campaign_name?: string | null;
  utm_source?: string | null;
  utm_campaign?: string | null;
  gclid?: string | null;
}

export async function dispatchLeadNotification(lead: LeadNotificationSummary): Promise<{
  sent: boolean;
  channel: "RESEND" | "WEBHOOK" | "NONE";
  error?: string;
}> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const notifyTo = process.env.DEMO_NOTIFICATION_TO?.trim();
  const notifyFrom = process.env.DEMO_NOTIFICATION_FROM?.trim() || "OMNiGRC Leads <notifications@omnigrc.co>";
  const webhookUrl = process.env.DEMO_NOTIFICATION_WEBHOOK_URL?.trim();

  if (resendKey && notifyTo) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          from: notifyFrom,
          to: [notifyTo],
          subject: `[OMNiGRC ${lead.request_type}] New request from ${lead.company}`,
          text: [
            `A new ${lead.request_type} enquiry was recorded in Supabase demo_requests.`,
            `Record ID: ${lead.id || "n/a"}`,
            `Company: ${lead.company}`,
            `Source Page: ${lead.source_page}`,
            ...(lead.campaign_name ? [`Campaign Name: ${lead.campaign_name}`] : []),
            `UTM Source: ${lead.utm_source || "-"} | Campaign: ${lead.utm_campaign || "-"} | GCLID: ${lead.gclid ? "present" : "-"}`,
            `Review full contact details inside Admin Requests (/admin/requests).`,
          ].join("\n"),
        }),
      });
      clearTimeout(timeout);

      if (!res.ok) {
        return { sent: false, channel: "RESEND", error: `Resend API responded ${res.status}` };
      }
      return { sent: true, channel: "RESEND" };
    } catch (err: any) {
      return { sent: false, channel: "RESEND", error: err?.message || "Resend request failed" };
    }
  }

  if (webhookUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 4000);
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          event: "demo_request.created",
          id: lead.id || null,
          request_type: lead.request_type,
          source_page: lead.source_page,
          company: lead.company,
          campaign_name: lead.campaign_name || null,
          utm_source: lead.utm_source || null,
          utm_campaign: lead.utm_campaign || null,
          has_gclid: Boolean(lead.gclid),
        }),
      });
      clearTimeout(timeout);

      if (!res.ok) {
        return { sent: false, channel: "WEBHOOK", error: `Webhook responded ${res.status}` };
      }
      return { sent: true, channel: "WEBHOOK" };
    } catch (err: any) {
      return { sent: false, channel: "WEBHOOK", error: err?.message || "Webhook dispatch failed" };
    }
  }

  return { sent: false, channel: "NONE" };
}
