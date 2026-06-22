export interface EngineGroup {
  name: string;
  count: number;
  items: string[];
}

export interface EngineSection {
  eyebrow: string;
  stat: number;
  statLabel: string;
  title: string;
  subhead: string;
  groups: EngineGroup[];
}

export const signalsSection: EngineSection = {
  eyebrow: "BEHAVIORAL SIGNALS",
  stat: 21,
  statLabel: "signals",
  title: "Score intent in real time",
  subhead: "21 signals in total. The 15 we score live are grouped by what the shopper is doing. The rest inform context behind the scenes.",
  groups: [
    {
      name: "Hesitation",
      count: 5,
      items: [
        "Price re-check",
        "Product return",
        "Product comparison",
        "Scroll confusion",
        "Cart dwell",
      ],
    },
    {
      name: "Comparison",
      count: 5,
      items: [
        "Product comparison",
        "Search without click",
        "Content dwell",
        "Review tab switch",
        "Image zoom",
      ],
    },
    {
      name: "Exit intent",
      count: 5,
      items: [
        "Exit intent",
        "Mouse idle burst",
        "Page inactivity",
        "Add then remove",
        "Cart toggle",
      ],
    },
  ],
};

export const persuasionSection: EngineSection = {
  eyebrow: "PERSUASION ENGINE",
  stat: 11,
  statLabel: "techniques",
  title: "Adapt to every shopper",
  subhead: "One message does not fit all. Conversell selects 1-3 techniques dynamically based on who is shopping and how they decide.",
  groups: [
    {
      name: "Authority",
      count: 3,
      items: ["Authority", "Argument quality", "Argument quantity"],
    },
    {
      name: "Scarcity",
      count: 3,
      items: [
        "Scarcity",
        "Foot in the door",
        "Commitment consistency",
      ],
    },
    {
      name: "Connection",
      count: 5,
      items: [
        "Social proof",
        "Emotional appeal",
        "Reciprocity",
        "Framing",
        "Fluency",
      ],
    },
  ],
};
