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

interface IdeaImplementedEmailProps {
  recipientName?: string;
  ideaTitle: string;
  siteUrl: string;
}

export function IdeaImplementedEmail({
  recipientName,
  ideaTitle,
  siteUrl,
}: IdeaImplementedEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Your idea &quot;{ideaTitle}&quot; has been built!</Preview>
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
            Great news! Your idea <strong>&quot;{ideaTitle}&quot;</strong> has
            been implemented and is now live.
          </Text>

          <Text style={paragraph}>
            Thank you for contributing to our community. Your input helps us
            create content to educate others.
          </Text>

          {/* CTA Button */}
          <Section style={buttonContainer}>
            <Button style={button} href={siteUrl}>
              View on Site
            </Button>
          </Section>

          <Hr style={divider} />

          {/* Footer */}
          <Text style={footer}>
            Have another idea?{" "}
            <a href={`${siteUrl}/resources/tutorials`} style={link}>
              Submit it here
            </a>{" "}
            — we&apos;d love to hear it.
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

const link = {
  color: "#6366f1",
  textDecoration: "underline",
};

export default IdeaImplementedEmail;
