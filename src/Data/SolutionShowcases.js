export const SOLUTION_SHOWCASES = {
  "ai-powered": {
    dashboard: {
      scorePercent: 38,
      rows: [
        { tone: "normal" },
        { tone: "normal" },
        { tone: "attention" },
        { tone: "normal" },
        { tone: "normal" },
      ],
    },
    keyFeatures: [
      { visual: "scan" },
      { visual: "flow" },
      {
        visual: "scoreTable",
        rows: [
          { initial: "A", tone: "low", score: 18 },
          { initial: "B", tone: "medium", score: 46 },
          { initial: "C", tone: "low", score: 24 },
          { initial: "D", tone: "high", score: 78 },
          { initial: "E", tone: "medium", score: 52 },
        ],
      },
      {
        visual: "checklist",
        items: [
          { initial: "O", tone: "low" },
          { initial: "A", tone: "low" },
          { initial: "F", tone: "low" },
          { initial: "I", tone: "low" },
          { initial: "R", tone: "low" },
        ],
      },
    ],
    globe: { mode: "asean", featureCount: 1 },
    benefitScenes: ["cost", "speed", "risk", "access"],
  },
};
