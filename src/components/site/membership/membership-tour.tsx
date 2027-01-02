import type { TourPart } from "../program/program-tour";
import { ServiceVisual } from "../services/services-sections";
import { TEAMS_TOUR } from "../teams/teams-tour";

/*
 * The Membership page's "What's included" tour: the Otaku for Teams tour with the members'
 * wording on the live workshop and the community.
 */

const I = (name: string) => `/site/icons/${name}.svg`;

const MEMBER_PARTS: Record<string, Partial<TourPart>> = {
  "Weekly live workshop": {
    visual: (
      <ServiceVisual
        eyebrow="MEMBERS ONLY · LIVE"
        title="This week’s workshop"
        items={["Build along live", "Ask as you go"].map((text) => ({
          icon: I("presentation-rust-sm"),
          text,
        }))}
      />
    ),
    body: [
      "A members-only live workshop every week, recorded so you can rewatch it.",
      "Build along live and ask as you go.",
    ],
  },
  "The community": {
    visual: (
      <ServiceVisual
        small
        eyebrow="MEMBERS · COMMUNITY"
        title="How did you connect your CRM?"
        items={[
          "Here is the webhook setup I used.",
          "Same question. Following.",
          "Bring it to office hours, we can look together.",
        ].map((text) => ({ icon: I("message-circle-rust-sm"), text }))}
        note="Sample"
      />
    ),
    body: [
      "The members’ community on our own platform.",
      "Ask questions and share builds. Tylan answers them directly.",
    ],
  },
};

export const MEMBERSHIP_TOUR: TourPart[] = TEAMS_TOUR.map((part) => ({
  ...part,
  ...MEMBER_PARTS[part.title],
}));
