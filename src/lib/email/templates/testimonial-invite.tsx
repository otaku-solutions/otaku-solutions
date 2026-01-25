import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Button,
  Hr,
  Preview,
} from "@react-email/components";

interface TestimonialInviteEmailProps {
  recipientName?: string;
  submissionUrl: string;
}

export function TestimonialInviteEmail({
  recipientName,
  submissionUrl,
}: TestimonialInviteEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Share your experience working with Otaku Solutions</Preview>
      <Body style={main}>
        <Container style={container}>
          {/* Logo/Header */}
          <Section style={logoSection}>
            <Text style={logo}>Otaku Solutions</Text>
          </Section>

          {/* Greeting */}
          <Text style={greeting}>Hi {recipientName || "there"},</Text>

          {/* Body */}
          <Text style={paragraph}>
            We hope you&apos;ve had a great experience working with us. We&apos;d love to
            hear your feedback and share your story with others considering AI
            solutions.
          </Text>

          <Text style={paragraph}>
            It only takes a few minutes - you can record a short video or write
            a text testimonial.
          </Text>

          {/* CTA Button */}
          <Section style={buttonContainer}>
            <Button style={button} href={submissionUrl}>
              Share Your Experience
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Text style={footer}>
            This link expires in 30 days. If you have any questions, reply to
            this email.
          </Text>

          <Text style={footerSmall}>
            Otaku Solutions - AI Training, Consulting & Development
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Styles
const main = {
  backgroundColor: "#ffffff",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Ubuntu, sans-serif',
};

const container = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  padding: "40px 20px",
  maxWidth: "600px",
};

const logoSection = {
  textAlign: "center" as const,
  marginBottom: "32px",
};

const logo = {
  color: "#0a0a0a",
  fontSize: "24px",
  fontWeight: "bold",
  margin: "0",
};

const greeting = {
  color: "#0a0a0a",
  fontSize: "16px",
  lineHeight: "24px",
  marginBottom: "16px",
};

const paragraph = {
  color: "#374151",
  fontSize: "16px",
  lineHeight: "26px",
  marginBottom: "16px",
};

const buttonContainer = {
  textAlign: "center" as const,
  marginTop: "32px",
  marginBottom: "32px",
};

const button = {
  backgroundColor: "#6366f1",
  borderRadius: "6px",
  color: "#ffffff",
  fontSize: "16px",
  fontWeight: "600",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 24px",
};

const divider = {
  borderColor: "#e5e7eb",
  marginTop: "32px",
  marginBottom: "32px",
};

const footer = {
  color: "#6b7280",
  fontSize: "12px",
  lineHeight: "20px",
  marginBottom: "8px",
};

const footerSmall = {
  color: "#9ca3af",
  fontSize: "11px",
  lineHeight: "16px",
};

export default TestimonialInviteEmail;
