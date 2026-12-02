const current = {
  organizations: [
    {
      name: "Channel Corp.",
      isImportant: true,
      color: "#5E56F0",
      url: "https://channel.io/",
      job: "Software Engineer",
      startedAt: "2025-01",
      projects: [
        {
          name: "Momo AI Development",
          isImportant: true,
          startedAt: "2026-11",
          url: "https://usemomo.ai",
          description: "Developed Momo, a personal AI agent.",
          whatIDid: [
            "Developed in-app and external phone call features",
            "Developed User Secret Storage",
            "Developed the agent harness",
          ],
        },
        {
          name: "ALF Development",
          isImportant: true,
          startedAt: "2025-04",
          endedAt: "2026-06",
          description:
            "Developed ALF v2, Channel Corp.'s AI customer support agent.",
          whatIDid: [
            "Developed the agent's knowledge base UI",
            "Developed the agent workflow UI",
            "Reduced costs by 24% by optimizing the key-value (KV) cache",
          ],
        },
        {
          name: "CoS Development",
          isImportant: true,
          startedAt: "2026-07",
          endedAt: "2026-10",
          description:
            "Developed CoS, an agent that automates customer data integration, analysis, and business tasks.",
          whatIDid: [
            "Developed the agent system backend",
            "Reduced prompt noise",
          ],
        },
        {
          name: "Issue Tracker Development",
          isImportant: true,
          startedAt: "2026-10",
          endedAt: "2026-11",
          description:
            "Developed Issue Tracker, a product that automatically creates and categorizes tickets from customer conversations.",
          whatIDid: [
            "Developed the ticket system UI",
            "Developed Linear and GitHub integrations",
          ],
        },
      ],
    },
  ],
};

export default current;
