// Voice AI conversation scripts

export interface VoiceMessage {
  speaker: "user" | "agent";
  text: string;
  duration: number; // milliseconds to "speak" this message
}

export interface VoiceScenario {
  id: string;
  title: string;
  description: string;
  agentName: string;
  agentRole: string;
  messages: VoiceMessage[];
}

// Customer Support scenario
const customerSupportConversation: VoiceMessage[] = [
  { speaker: "agent", text: "Hello! Thank you for calling Otaku Solutions support. My name is Nova. How can I help you today?", duration: 4000 },
  { speaker: "user", text: "Hi Nova, I'm having trouble setting up the automation workflow. It keeps failing when I try to connect to my CRM.", duration: 3500 },
  { speaker: "agent", text: "I'm sorry to hear you're experiencing issues with the CRM connection. Let me help you troubleshoot that. Which CRM are you trying to connect - Salesforce, HubSpot, or another platform?", duration: 5000 },
  { speaker: "user", text: "It's HubSpot. I've entered my API key but it just shows a connection error.", duration: 3000 },
  { speaker: "agent", text: "Got it. HubSpot connections sometimes fail if the API key doesn't have the right scopes. Can you confirm you've enabled the CRM and Contacts scopes in your HubSpot private app settings?", duration: 5500 },
  { speaker: "user", text: "Oh, I'm not sure. Where do I find those settings?", duration: 2000 },
  { speaker: "agent", text: "No problem! In your HubSpot account, go to Settings, then Integrations, then Private Apps. Click on your app and scroll down to Scopes. Make sure CRM objects, Contacts, and Companies are all checked.", duration: 6000 },
  { speaker: "user", text: "Okay, I see it now. Let me enable those... Done! Should I try connecting again?", duration: 3000 },
  { speaker: "agent", text: "Yes, please try reconnecting now. The new permissions should take effect immediately.", duration: 2500 },
  { speaker: "user", text: "It's working! I can see my contacts importing now. Thank you so much!", duration: 2500 },
  { speaker: "agent", text: "Excellent! I'm glad we could resolve that quickly. Is there anything else I can help you with today?", duration: 3000 },
  { speaker: "user", text: "No, that's all I needed. Thanks for your help, Nova!", duration: 2000 },
  { speaker: "agent", text: "You're welcome! Have a great day, and don't hesitate to call back if you need any assistance. Goodbye!", duration: 3500 },
];

// Sales Assistant scenario
const salesAssistantConversation: VoiceMessage[] = [
  { speaker: "agent", text: "Good afternoon! This is Atlas from Otaku Solutions. I'm following up on your inquiry about our AI automation platform. Is now a good time to chat?", duration: 5000 },
  { speaker: "user", text: "Yes, perfect timing. I've been looking at different automation solutions for our marketing team.", duration: 3000 },
  { speaker: "agent", text: "That's great to hear! Marketing automation is one of our strongest areas. What specific workflows are you hoping to automate?", duration: 3500 },
  { speaker: "user", text: "Mainly email campaigns and lead scoring. We spend too much time manually qualifying leads.", duration: 3000 },
  { speaker: "agent", text: "I completely understand. Our platform can automatically score leads based on engagement, website behavior, and demographic data. Most of our clients see a 60% reduction in qualification time.", duration: 5500 },
  { speaker: "user", text: "That sounds promising. How does it integrate with existing tools?", duration: 2000 },
  { speaker: "agent", text: "We have native integrations with all major CRMs, email platforms, and marketing tools. Plus our API allows custom connections. What tools does your team currently use?", duration: 4500 },
  { speaker: "user", text: "We're on HubSpot for CRM and Mailchimp for emails.", duration: 2000 },
  { speaker: "agent", text: "Perfect combination! Both have one-click integrations. We can sync your contacts, automate email sequences based on lead scores, and even trigger workflows when deals move through your pipeline.", duration: 5500 },
  { speaker: "user", text: "What about pricing? We're a team of about 15 people.", duration: 2000 },
  { speaker: "agent", text: "For a team your size, our Professional plan would be ideal. It's $299 per month and includes unlimited workflows, all integrations, and priority support. Would you like me to set up a demo?", duration: 5000 },
  { speaker: "user", text: "Yes, let's schedule a demo. How about Thursday afternoon?", duration: 2000 },
  { speaker: "agent", text: "Thursday works great! I have 2 PM and 4 PM available. Which would you prefer?", duration: 2500 },
  { speaker: "user", text: "Let's do 2 PM.", duration: 1500 },
  { speaker: "agent", text: "Excellent! I've scheduled your demo for Thursday at 2 PM. You'll receive a calendar invite shortly. Looking forward to showing you the platform!", duration: 4000 },
];

// Appointment Booking scenario
const appointmentBookingConversation: VoiceMessage[] = [
  { speaker: "agent", text: "Hello! You've reached the Otaku Solutions scheduling assistant. I'm Aria. Would you like to book a consultation or training session?", duration: 4000 },
  { speaker: "user", text: "Hi, I'd like to schedule an AI training workshop for my team.", duration: 2500 },
  { speaker: "agent", text: "Wonderful! Our team workshops are very popular. How many people will be attending, and what's your team's current experience level with AI tools?", duration: 4000 },
  { speaker: "user", text: "About 8 people. Most are beginners, but a few have used ChatGPT before.", duration: 3000 },
  { speaker: "agent", text: "Perfect. I'd recommend our 'AI Fundamentals for Teams' workshop. It covers prompt engineering basics and practical business applications. It's a half-day session, either in-person or virtual.", duration: 5000 },
  { speaker: "user", text: "Virtual would work better for us. What dates do you have available?", duration: 2000 },
  { speaker: "agent", text: "For virtual workshops, I have openings next Tuesday morning, Thursday afternoon, or the following Monday. Which works best for your team?", duration: 4000 },
  { speaker: "user", text: "Thursday afternoon sounds good. What time exactly?", duration: 2000 },
  { speaker: "agent", text: "Thursday's session runs from 1 PM to 5 PM Eastern time. Does that work with your team's schedule?", duration: 3000 },
  { speaker: "user", text: "Yes, that's perfect.", duration: 1500 },
  { speaker: "agent", text: "Excellent! I'll book that for you. The workshop is $1,500 for up to 10 participants and includes all materials and a 30-day follow-up support period. Should I send the invoice to your email?", duration: 5500 },
  { speaker: "user", text: "Yes please, it's sarah@company.com", duration: 2000 },
  { speaker: "agent", text: "Got it! I've booked your AI Fundamentals workshop for Thursday from 1 to 5 PM Eastern. You'll receive a confirmation email with the Zoom link and pre-workshop materials. Is there anything else I can help with?", duration: 5500 },
  { speaker: "user", text: "No, that's everything. Thank you!", duration: 1500 },
  { speaker: "agent", text: "You're welcome! Your team is going to love the workshop. Have a great day!", duration: 2500 },
];

// Technical Support scenario
const technicalSupportConversation: VoiceMessage[] = [
  { speaker: "agent", text: "Otaku Solutions technical support, this is Echo speaking. How can I assist you today?", duration: 3500 },
  { speaker: "user", text: "Hi Echo. Our automation workflows suddenly stopped running this morning. Nothing is triggering.", duration: 3000 },
  { speaker: "agent", text: "I'm sorry to hear that. Let me look into this right away. Can you tell me your account email or organization name?", duration: 3500 },
  { speaker: "user", text: "It's TechCorp, email is admin@techcorp.io", duration: 2000 },
  { speaker: "agent", text: "Thank you. I can see your account. Let me check your workflow execution logs... I see the issue. It appears your API rate limit was exceeded around 3 AM, which paused all workflows.", duration: 5500 },
  { speaker: "user", text: "Oh no, we had a big batch job running overnight. Can we increase the limit?", duration: 2500 },
  { speaker: "agent", text: "Absolutely. I can upgrade your rate limit right now. For your usage patterns, I'd recommend moving to our Enterprise tier which has 10x the API capacity. Would you like me to apply that upgrade?", duration: 5000 },
  { speaker: "user", text: "Yes, please do that. We can't have workflows stopping like this.", duration: 2500 },
  { speaker: "agent", text: "I've upgraded your account to Enterprise tier. Your new rate limit is now active. Let me also restart your paused workflows... Done! You should see them executing again within the next few minutes.", duration: 5500 },
  { speaker: "user", text: "That was fast! I can already see jobs running in the dashboard. Thanks Echo!", duration: 2500 },
  { speaker: "agent", text: "You're welcome! I've also set up an alert that will notify you if you reach 80% of your new rate limit, so you'll have warning before any pauses occur. Is there anything else I can help with?", duration: 5000 },
  { speaker: "user", text: "No, you've been incredibly helpful. Really appreciate the quick resolution.", duration: 2500 },
  { speaker: "agent", text: "Happy to help! Don't hesitate to reach out if you have any other questions. Have a great day!", duration: 3000 },
];

export const voiceScenarios: VoiceScenario[] = [
  {
    id: "customer-support",
    title: "Customer Support",
    description: "AI agent helping with product issues",
    agentName: "Nova",
    agentRole: "Support Agent",
    messages: customerSupportConversation,
  },
  {
    id: "sales-assistant",
    title: "Sales Assistant",
    description: "AI agent handling sales inquiries",
    agentName: "Atlas",
    agentRole: "Sales Representative",
    messages: salesAssistantConversation,
  },
  {
    id: "appointment-booking",
    title: "Appointment Booking",
    description: "AI agent scheduling consultations",
    agentName: "Aria",
    agentRole: "Scheduling Assistant",
    messages: appointmentBookingConversation,
  },
  {
    id: "technical-support",
    title: "Technical Support",
    description: "AI agent resolving technical issues",
    agentName: "Echo",
    agentRole: "Technical Specialist",
    messages: technicalSupportConversation,
  },
];

export function getVoiceScenario(id: string): VoiceScenario | undefined {
  return voiceScenarios.find((s) => s.id === id);
}
