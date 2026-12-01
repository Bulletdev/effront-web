export type Credential = {
  /** organization/vendor affected, or the awarding body */
  org: string;
  /** CVE id, hall-of-fame year, or other public reference */
  ref: string;
  description: string;
  url?: string;
};

export const CREDENTIALS: Credential[] = [
  {
    org: "Invokers Inhouse",
    ref: "Pentest 2026-10",
    description:
      "Security assessment of an esports tournament management platform. Black-box and authenticated testing across web application and infrastructure.",
    url: "https://inhouse.invokers.com.br",
  },
  {
    org: "Duma Finance",
    ref: "Pentest 2026-11",
    description:
      "Security assessment of a personal finance platform. Manual testing and automated scanning across API and frontend surfaces.",
    url: "https://dumafinance.com.br",
  },
  {
    org: "Enois",
    ref: "Recon + Pentest 2026-11",
    description:
      "Attack surface mapping and security assessment of a social platform. Full-stack coverage including API, infrastructure and authentication flows.",
    url: "https://enois.ia.br",
  },
];
