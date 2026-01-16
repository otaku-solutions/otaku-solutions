# Content Writing Guide for Multi-Mode Homepage

This guide helps you write compelling, mode-specific content that resonates with each target audience.

## Overview

The homepage content adapts based on three modes:
- **Educate**: Targeting individuals/teams wanting to learn AI/automation
- **Consult**: Targeting companies seeking strategic guidance
- **Build**: Targeting companies ready to implement solutions

## Content Files Structure

```
src/lib/content/
├── types.ts                  # TypeScript type definitions
├── hero-content.ts           # Hero section content per mode
├── services-content.ts       # Service stats/highlights per mode
├── testimonials-content.ts   # Social proof per mode
├── index.ts                  # Barrel export
└── README.md                 # This file
```

## Ideal Customer Profile (ICP) by Mode

### Educate Mode
**Who they are:**
- Individual professionals wanting to upskill in AI/automation
- Teams/departments seeking to build internal capabilities
- Career changers entering AI/tech fields
- SMB owners learning to automate their business

**What they want:**
- Practical, hands-on skills they can use immediately
- Clear learning path from beginner to advanced
- Affordable, accessible training
- Career advancement or business efficiency

**Pain points:**
- Overwhelmed by AI hype and don't know where to start
- Worried about being left behind professionally
- Need skills but can't afford expensive bootcamps
- Want to automate but lack technical background

**Tone:** Encouraging, educational, accessible, empowering

### Consult Mode
**Who they are:**
- Executives/leaders at mid-to-large companies
- Department heads exploring AI/automation opportunities
- Innovation teams building AI roadmaps
- Companies that know they need AI but don't know how

**What they want:**
- Strategic guidance on where AI can add value
- Risk assessment and feasibility analysis
- Roadmap for AI adoption and scaling
- Expert validation of their ideas/plans

**Pain points:**
- Drowning in AI vendor pitches, need objective advice
- Fear of investing in wrong solutions
- Don't know which processes to automate first
- Lack internal expertise to evaluate options

**Tone:** Professional, authoritative, strategic, consultative

### Build Mode
**Who they are:**
- Companies with AI strategy ready to execute
- Teams that tried DIY automation and need professional help
- Businesses with specific use cases to implement
- Organizations scaling successful pilots

**What they want:**
- Fast, reliable implementation
- Production-ready systems, not prototypes
- Ongoing support and maintenance
- Clear deliverables and timelines

**Pain points:**
- Tired of vendors overpromising and underdelivering
- Need speed without sacrificing quality
- Want to avoid technical debt from rushed builds
- Need expertise they don't have in-house

**Tone:** Confident, results-focused, technical, partnership-oriented

## Content Writing Guidelines

### Hero Headlines
**Character limit:** 40-80 characters (6-12 words)

**Good examples:**
- ✅ "Master AI Skills That Transform Your Career" (educate)
- ✅ "Find Your AI Strategy with Expert Guidance" (consult)
- ✅ "We Build AI Agents That Actually Work" (build)

**Bad examples:**
- ❌ "Welcome to Our Website" (too generic)
- ❌ "AI and Automation Services for Everyone" (no specificity)
- ❌ "The Best AI Company in the World" (unsubstantiated claim)

**Tips:**
- Lead with the benefit, not the feature
- Include the target audience or their desired outcome
- Use active verbs (Master, Transform, Build, Get)
- Avoid jargon unless targeting technical audience (build mode)

### Hero Descriptions
**Character limit:** 120-250 characters (20-35 words)

**Good examples:**
- ✅ "From beginner to builder—our hands-on courses teach you practical AI and automation skills used by leading companies. Start learning today, no prior experience required." (educate)
- ✅ "We help companies identify AI opportunities, design automation workflows, and implement solutions that save time and reduce costs. Get expert guidance from strategy to execution." (consult)

**Bad examples:**
- ❌ "We offer various services related to AI and automation." (too vague)
- ❌ "Artificial intelligence is transforming the world and we can help you leverage machine learning algorithms..." (too technical/wordy)

**Tips:**
- Start with the transformation or outcome
- Include 1-2 specific benefits
- Address a pain point or aspiration
- End with a clear next step or qualifier

### Service Stats
**Stat format:** Number + suffix ("+", "%", "weeks", etc.)

**Good examples:**
- ✅ "500+ Students Trained" (educate)
- ✅ "40% Average Cost Savings" (consult)
- ✅ "8 Weeks Average Delivery" (build)

**Bad examples:**
- ❌ "Lots of Happy Clients" (not specific)
- ❌ "Really Fast Delivery" (not measurable)

**Tips:**
- Use real data when possible
- Round to memorable numbers (500+ vs 487)
- Choose metrics that matter to that ICP
- Ensure stats are verifiable/defensible

### Testimonials
**Quote length:** 100-250 characters (20-40 words)

**Good examples:**
- ✅ "The AI Starter course gave me the confidence to automate repetitive tasks at work. Within two weeks, I built my first workflow that saves our team 10 hours weekly." (educate)
- ✅ "They built a custom AI agent that handles 80% of our customer inquiries. The system has been running flawlessly for 6 months and our support team loves it." (build)

**Bad examples:**
- ❌ "Great service, highly recommend!" (too generic)
- ❌ "This was a comprehensive and multifaceted experience that exceeded expectations..." (too formal/not authentic)

**Tips:**
- Include specific outcomes or numbers
- Use conversational, authentic language
- Focus on transformation, not just satisfaction
- Include both what was achieved AND how it felt

## Character Limits Reference

| Field | Min | Max | Ideal |
|-------|-----|-----|-------|
| Hero Headline | 40 chars | 80 chars | 50-60 chars |
| Hero Description | 120 chars | 250 chars | 150-200 chars |
| CTA Button | 10 chars | 25 chars | 15-20 chars |
| Service Stat | 2 chars | 10 chars | 3-6 chars |
| Service Label | 10 chars | 30 chars | 15-25 chars |
| Testimonial Quote | 100 chars | 250 chars | 150-200 chars |
| Testimonial Author | 5 chars | 30 chars | 10-20 chars |
| Testimonial Role | 10 chars | 50 chars | 20-40 chars |

## Voice & Tone by Mode

### Educate Mode
- **Voice:** Friendly teacher, encouraging mentor
- **Words to use:** Learn, master, practice, grow, build, start, discover
- **Words to avoid:** Enterprise, leverage, synergy, paradigm
- **Example sentence:** "Start building real AI skills today—no experience required."

### Consult Mode
- **Voice:** Trusted advisor, strategic partner
- **Words to use:** Strategy, guidance, roadmap, opportunity, value, clarity
- **Words to avoid:** Cheap, easy, quick fix, guaranteed
- **Example sentence:** "We help you identify high-value AI opportunities and build a roadmap for success."

### Build Mode
- **Voice:** Experienced engineer, reliable partner
- **Words to use:** Build, implement, production-ready, reliable, deliver, scale
- **Words to avoid:** Experimental, try, might, simple
- **Example sentence:** "We build production-ready AI systems that deliver measurable results."

## How to Replace Placeholders

1. **Find all placeholders:** Search for `[PLACEHOLDER:` in the content files
2. **Read the instructions:** Each placeholder includes guidance in brackets
3. **Draft content:** Write following the ICP and tone guidelines above
4. **Check length:** Ensure content fits character limits
5. **Get feedback:** Share with team before finalizing
6. **Remove brackets:** Delete `[PLACEHOLDER: ...]` wrapper, keep only your content
7. **Update avatar initials:** Replace "XX", "YY", etc. with real initials

## Examples: Before & After

### Hero Headline (Educate)

**Before:**
```typescript
headline: "[PLACEHOLDER: Write headline targeting individuals/teams wanting to learn AI/automation. Example: 'Master AI & Automation Skills That Transform Your Career']"
```

**After:**
```typescript
headline: "Master AI Skills That Actually Work"
```

### Testimonial (Build)

**Before:**
```typescript
{
  quote: "[PLACEHOLDER: Add testimonial from a company that had systems built. Focus on implementation quality and results.]",
  author: "[Executive/Leader Name]",
  role: "[Title, Company]",
  rating: 5,
  avatar: "BB",
  mode: "build"
}
```

**After:**
```typescript
{
  quote: "They built a custom AI agent that handles 80% of our customer inquiries. The system has been running flawlessly for 6 months and our support team loves it.",
  author: "Sarah Chen",
  role: "Head of Customer Success, TechFlow",
  rating: 5,
  avatar: "SC",
  mode: "build"
}
```

## Testing Your Content

Before finalizing, ask:

1. **Is it specific?** Can the reader picture the exact outcome?
2. **Is it credible?** Would you believe this claim?
3. **Is it conversational?** Would a real person say this?
4. **Is it benefit-focused?** Does it answer "what's in it for me?"
5. **Is it mode-appropriate?** Does it match the ICP and tone?

## Getting Help

If you're unsure about content:
- Review the ICP descriptions above
- Check the tone guidelines
- Look at the good vs bad examples
- Test with a colleague in the target audience
- When in doubt, be more specific and conversational

## Quick Reference

**Educate Mode in 3 words:** Accessible, practical, empowering
**Consult Mode in 3 words:** Strategic, professional, advisory
**Build Mode in 3 words:** Reliable, technical, results-driven

**Golden rule:** Write for the reader's goals, not your features.
