import { Resend } from "resend";
import { TestimonialInviteEmail } from "./templates/testimonial-invite";
import { IdeaImplementedEmail } from "./templates/idea-implemented";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface SendTestimonialInviteParams {
  to: string;
  recipientName?: string;
  token: string;
}

export async function sendTestimonialInvite({
  to,
  recipientName,
  token,
}: SendTestimonialInviteParams) {
  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  const submissionUrl = `${baseUrl}/testimonial/${token}`;

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM_ADDRESS || "Otaku Solutions <noreply@send.otakusolutions.io>",
      to,
      subject: "Share Your Experience with Otaku Solutions",
      react: TestimonialInviteEmail({
        recipientName,
        submissionUrl,
      }),
    });

    if (error) {
      console.error("Failed to send testimonial invite:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send testimonial invite:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export interface SendIdeaImplementedParams {
  to: string;
  recipientName?: string;
  ideaTitle: string;
}

export async function sendIdeaImplementedEmail({
  to,
  recipientName,
  ideaTitle,
}: SendIdeaImplementedParams) {
  const baseUrl = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";

  try {
    const { data, error } = await resend.emails.send({
      from:
        process.env.EMAIL_FROM_ADDRESS ||
        "Otaku Solutions <noreply@send.otakusolutions.io>",
      to,
      subject: `Your Idea "${ideaTitle}" Has Been Built!`,
      react: IdeaImplementedEmail({
        recipientName,
        ideaTitle,
        siteUrl: baseUrl,
      }),
    });

    if (error) {
      console.error("Failed to send idea implemented email:", error);
      return { success: false, error: error.message };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Failed to send idea implemented email:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
