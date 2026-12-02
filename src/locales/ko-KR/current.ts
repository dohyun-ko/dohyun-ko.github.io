const current = {
  organizations: [
    {
      name: "채널코퍼레이션",
      isImportant: true,
      color: "#5E56F0",
      url: "https://channel.io/",
      job: "Software Engineer",
      startedAt: "2025-01",
      projects: [
        {
          name: "Momo AI 개발",
          isImportant: true,
          startedAt: "2026-11",
          url: "https://usemomo.ai/kr",
          description: "Personal AI Agent Momo를 개발했습니다.",
          whatIDid: [
            "In-app 전화, 외부 전화 기능 개발",
            "User Secret Storage 개발",
            "에이전트 하네스 개발"
          ],
        },
        {
          name: "ALF 개발",
          isImportant: true,
          startedAt: "2025-04",
          endedAt: "2026-06",
          description: "채널코퍼레이션의 AI 상담원 ALF(v2)를 개발했습니다.",
          whatIDid: [
            "에이전트의 Knowledge Base UI 개발",
            "에이전트 워크플로우 UI 개발",
            "KV 캐시 최적화로 비용 24% 감소",
          ],
        },
        {
          name: "CoS 개발",
          isImportant: true,
          startedAt: "2026-07",
          endedAt: "2026-10",
          description:
            "고객 데이터 연동, 분석 및 업무를 자동화하는 에이전트 CoS를 개발합니다.",
          whatIDid: ["에이전트 시스템 서버 개발", "프롬프트 노이즈 개선"],
        },
        {
          name: "Issue Tracker 개발",
          isImportant: true,
          startedAt: "2026-10",
          endedAt: "2026-11",
          description: "고객 상담을 자동으로 티켓으로 생성 및 분류하는 Issue Tracker 제품을 개발했습니다.",
          whatIDid: [
            "티켓 시스템 UI 개발",
            "Linear, Github 연동 기능 개발",
          ],
        },
      ],
    },
  ],
};

export default current;
