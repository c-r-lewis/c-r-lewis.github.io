// All site text lives here. Edit this file to update the portfolio.

// Destinations the ticket's board flips through ("ANY" is shown first and without JavaScript)
export const destinations = [
  ["LHR", "London"], ["DUB", "Dublin"], ["AMS", "Amsterdam"], ["BER", "Berlin"],
  ["CPH", "Copenhagen"], ["YUL", "Montréal"],
];

export const links = {
  email: "charlotte.lewis@etu.umontpellier.fr",
  github: "https://github.com/c-r-lewis",
  linkedin: "https://www.linkedin.com/in/charlotte-lewis-425262264",
};

export const ui = {
  title: "Charlotte Lewis, DevOps engineering apprentice",
  description:
    "Bilingual DevOps engineering apprentice at Polytech Montpellier, looking for a 9–12 week software or DevOps internship abroad, June to September 2027.",
  nav: { work: "Experience", projects: "Projects", education: "Background", skills: "Skills", contact: "Contact" },
  role: "DevOps engineering apprentice",
  intro:
    "I'm a bilingual engineering student at Polytech Montpellier. I write Go, Rust and Python at work and run it on Kubernetes. Next summer I'm looking for a 9–12 week software or DevOps internship abroad.",
  email: "Get in touch",
  pass: {
    title: "Internship pass",
    passenger: "Passenger",
    from: "From",
    to: "To",
    toValue: "Open destination",
    depart: "Dates",
    departValue: "Jun – Sep 2027",
    length: "Length",
    lengthValue: "9–12 weeks",
    role: "Role",
    roleValue: "Software dev / DevOps",
    lang: "Speaks",
    langValue: "English, French",
    passport: "Passport",
    passportValue: "British",
    now: "Currently",
    nowValue: "Junior Software Engineer",
  },
  sections: {
    work: "Experience",
    projects: "Projects",
    education: "Education",
    skills: "Skills",
    outside: "Outside work",
    contact: "Looking for an intern for summer 2027?",
  },
  present: "Present",
  stack: "Stack",
  viewCode: "Code",
  contactText:
    "I'm looking for a 9–12 week software-development or DevOps placement between June and September 2027, as part of my engineering programme. I'd be glad to talk.",
  volunteering: "Volunteering",
  interests: "Interests",
} as const;

type T = string;

export const jobs: {
  role: T; kind: T; org: string; place: string; from: T; to: T | null; points: T[]; stack: string[];
}[] = [
  {
    role: "Junior Software Engineer",
    kind: "Apprenticeship",
    org: "Nudibranches Technologies",
    place: "Montpellier",
    from: "Oct 2025",
    to: null,
    points: [
      "Contributed in Go to Pro-Archives 360, an app that lets property management firms automatically import documents from multiple sources and classify them.",
      "Contributed in Rust to Hyperfluid, the company's self-hosted cloud platform: implemented synchronised queries for its Trino-based SQL analytics service, run on scheduled cron jobs.",
      "Benchmarked embedding and OCR models for Hyperfluid's AI platform to catch regressions, then deployed them on Kubernetes with KServe and vLLM.",
    ],
    stack: ["Go", "Rust", "Trino", "Kubernetes", "KServe", "vLLM"],
  },
  {
    role: "RPA Developer",
    kind: "Apprenticeship",
    org: "Factory 456",
    place: "Montpellier",
    from: "Sep 2024",
    to: "Aug 2025",
    points: [
      "Designed and deployed Python software robots that automate repetitive accounting workflows, cutting manual effort for finance teams.",
      "Built chatbots and integrated AI services into automation workflows.",
    ],
    stack: ["Python", "RPA", "Chatbots", "AI services"],
  },
  {
    role: "Full-Stack Developer",
    kind: "Internship",
    org: "GM Editions",
    place: "Lunel-Viel",
    from: "Apr 2024",
    to: "Jun 2024",
    points: [
      "Designed, built and published a Shopify App Store app that lets merchants offer bulk discounts on grouped products, from requirements to deployment.",
    ],
    stack: ["React", "Remix", "Shopify"],
  },

];

export const projects: { name: string; repo: string; url?: string; text: T; stack: string[] }[] = [
  {
    name: "VM automation",
    repo: "automate-vm-creation-ansible",
    text: "Create and tear down Debian VMs on libvirt/KVM from one YAML file.",
    stack: ["Ansible", "cloud-init", "KVM"],
  },
  {
    name: "Internship scout",
    repo: "n8n-international-internship-scout",
    text: "AI-driven finder that matches live international internship offers with quality-of-life indicators, over MCP.",
    stack: ["n8n", "Python", "MCP"],
  },
  {
    name: "ELK playground",
    repo: "ELK-Playground",
    text: "Centralised logging, real-time analysis and network threat detection with the ELK stack and Suricata.",
    stack: ["Elasticsearch", "Kibana", "Suricata"],
  },
  {
    name: "Incremental backup",
    repo: "5av-",
    text: "Client-server backup system that uses MD5 hashes to send only new or changed files.",
    stack: ["Python", "Sockets"],
  },
  {
    name: "Data Go Fast",
    repo: "data-go-fast",
    url: "https://github.com/DO-JENC/data-go-fast",
    text: "Team project at Polytech: an event-driven data processing app. A Rust API streams uploads to S3 and queues jobs in Redis, and a Rust worker runs the filtering and aggregation pipelines. Built by four students.",
    stack: ["Rust", "Redis", "S3", "PostgreSQL", "React"],
  },
  {
    name: "Altius",
    repo: "altius",
    text: "Mobile app that makes sporting events easier to attend for people with limited mobility, built with Montpellier Management students.",
    stack: ["PHP", "Mobile"],
  },
];

export const education: { title: T; note: T; school: T; dates: T; detail: T }[] = [
  {
    title: "Engineering degree in DevOps",
    note: "MEng equivalent, apprenticeship",
    school: "Polytech Montpellier",
    dates: "2025 – 2028",
    detail: "GitOps, Kubernetes, cloud platforms, CI/CD, system administration, data science.",
  },
  {
    title: "BUT Informatique",
    note: "3-year Bachelor's in Computer Science",
    school: "IUT Montpellier-Sète",
    dates: "2022 – 2025",
    detail: "Specialised in deploying secure networked applications: virtualisation, cloud, CI/CD, networking, systems programming.",
  },
  {
    title: "Bachelor's in Management, Technology & E-learning",
    note: "Alongside my CS degree",
    school: "IAE Montpellier",
    dates: "2024 – 2025",
    detail: "",
  },
  {
    title: "Baccalauréat, Maths & Computer Science",
    note: "A-level equivalent, highest honours",
    school: "Lycée La Découverte, Decazeville",
    dates: "2022",
    detail: "",
  },
];

export const skills: { name: T; items: string[] }[] = [
  { name: "Languages", items: ["Go", "Rust", "Python", "Java", "TypeScript", "SQL", "C", "Bash"] },
  { name: "Cloud & DevOps", items: ["Docker", "Kubernetes", "AWS", "GitLab CI", "GitHub Actions", "Ansible", "Linux", "Git"] },
  { name: "AI & automation", items: ["MLOps", "KServe", "vLLM", "Model benchmarking", "RPA", "Chatbots"] },
  { name: "Data", items: ["PostgreSQL", "MongoDB", "Trino", "ELK"] },
];

export const volunteering: { role: T; org: T; dates: string }[] = [
  {
    role: "Volunteer conductor",
    org: "La Lyre Decazevilloise, community band",
    dates: "2019 – 2022",
  },
  {
    role: "Farm assistant",
    org: "Ferme DuPrem, alpaca farm",
    dates: "2019",
  },
];

export const interests: T = "Running, hiking, weightlifting, sketching, watercolour, quilling, baking.";

// Polycloud: facts from https://polycloud.fr
export const polycloud = {
  url: "https://polycloud.fr",
  kicker: "Volunteering · DO IT Montpellier",
  lead: "A free, one-day Cloud and DevOps conference run by students at Polytech Montpellier. I'm one of nine organisers of the 2027 edition, on the communication team.",
  mine: "I'm responsible for the event's goodies: researching materials, ordering supplies and making everything in time for the conference.",
  facts: [
    { value: "6th", label: "edition, 22 May 2027" },
    { value: "8h", label: "of talks" },
    { value: "9", label: "student organisers" },
  ],
};

// Timeline chart at the top of Experience. Months are [year, month]; to: null = still going.
export const journey: { label: string; sub: T; kind: "work" | "next"; from: [number, number]; to: [number, number] | null }[] = [
  { label: "GM Editions", sub: "Full-stack internship", kind: "work", from: [2024, 4], to: [2024, 6] },
  { label: "Factory 456", sub: "RPA developer", kind: "work", from: [2024, 9], to: [2025, 8] },
  { label: "Nudibranches Technologies", sub: "Junior software engineer", kind: "work", from: [2025, 10], to: null },
  { label: "Internship abroad", sub: "Jun – Sep 2027 · 9–12 weeks", kind: "next", from: [2027, 6], to: [2027, 9] },
];
