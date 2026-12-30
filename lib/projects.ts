export const github = "https://github.com/SANTOSHPAITAL";
export const linkedin =
  "https://www.linkedin.com/in/santosh-kumar-paital-21dataanalyst/";
export const email = "santoshpaital@gmail.com";
export const projects = [
  {
    slug: "cordonplane",
    group: "Software",
    role: "Gateway design",
    highlight: "AI agent security · MCP & model APIs",
    title: "CordonPlane",
    tag: "AI agent security",
    tools: ["python", "fastapi", "postgresql", "redis", "docker"],
    summary:
      "A gateway that checks permissions and spending limits before AI agents call tools or models. Sensitive requests can pause for human approval.",
    steps: ["Agent request", "Policy checks", "Audit trail"],
    detail:
      "I built a Python 3.12 and FastAPI gateway between AI agents and their tools. It checks who is calling, evaluates the tenant’s CEL policies and enforces a spending limit before forwarding a request. The gateway supports OpenAI and Anthropic requests, including streaming, and a sandbox for Model Context Protocol (MCP) tools.",
    stack:
      "Python, FastAPI, PostgreSQL, Redis and Docker. CordonPlane connects agents to MCP tools and model APIs. The admin console uses Next.js, React and TypeScript.",
    architecture: [
      [
        "Identity and policy",
        "The Next.js and TypeScript console lets administrators review policies and approval requests. OIDC and JWT support authentication. Role-based access limits what each operator can do. Microsoft Presidio and spaCy help identify and mask personal information.",
      ],
      [
        "Tenant isolation and budgets",
        "Neon PostgreSQL stores policies, approvals and audit records. Row-level security separates tenants. Upstash Redis runs atomic Lua operations so concurrent requests cannot independently spend the same remaining budget.",
      ],
      [
        "Tracing and regression tests",
        "OpenTelemetry traces requests, Prometheus collects metrics and signed webhooks forward security events. Pytest and HTTPX exercise the gateway against simulated providers.",
      ],
      [
        "Delivery and infrastructure",
        "Five GitHub Actions workflows check the backend, web console, Docker containers, security scans and Terraform configuration. The repository includes an AWS EC2 deployment plan and a Render blueprint. Live production provisioning is unverified.",
      ],
    ],
    limit:
      "A policy change can block legitimate requests. Previewing the change in isolation and checking audit records helps teams spot unintended effects before rollout.",
    source: "https://github.com/cordonplane-dev/cordonplane",
  },
  {
    slug: "researchforge",
    group: "Software",
    role: "Agent orchestration",
    highlight: "Six agent roles · Public demo",
    title: "ResearchForge",
    tag: "Multi-agent research",
    tools: ["python", "streamlit", "plotly"],
    summary:
      "A LangGraph research assistant that turns a question into a web-grounded report with charts and a PDF export.",
    steps: ["Plan and route", "Gather evidence", "Review and retry"],
    detail:
      "I built a shared graph for planning, routing, research, statistics, domain review and quality checks. DuckDuckGo supplies search results. Groq or Mistral synthesizes them. A model grades the draft and can send it back for more research. The Streamlit dashboard shows agent logs and Plotly charts.",
    limit:
      "A judge can share the writer’s blind spots. Inspect the linked evidence, especially when sources disagree or report numbers for different time periods.",
    source: github + "/researchforge",
    demo: "https://researchforge-santosh.streamlit.app/",
  },
  {
    slug: "smart-expense-tracker",
    group: "Software",
    role: "API development",
    highlight: "Five endpoints · Automated tests",
    title: "Smart Expense Tracker API",
    tag: "Backend engineering",
    tools: ["python", "fastapi", "pytest"],
    summary:
      "A REST API for recording expenses, filtering by category and calculating totals.",
    steps: ["HTTP request", "Pydantic validation", "Atomic JSON write"],
    detail:
      "I built create, list, filter, summary and delete endpoints in FastAPI. Pydantic v2 checks incoming values, pytest and HTTPX exercise the endpoints, and OpenAPI provides interactive documentation.",
    limit:
      "A local JSON file keeps setup small. Concurrent writers would need coordination or transactional storage to prevent lost updates.",
    source: github + "/smart-expense-tracker",
  },
  {
    slug: "campus-surveillance",
    group: "Publications",
    role: "Corresponding author",
    highlight: "Deployed locally · Private · SCI 2024",
    title: "Campus Surveillance",
    tag: "Computer vision",
    tools: ["python", "tensorflow", "opencv", "vision"],
    summary:
      "We built a campus safety system that flags possible violence, recognizes people in real time and sends an alert with the incident location for review.",
    steps: ["Detect an event", "Recognize people", "Send location alert"],
    detail:
      "As corresponding author, I worked with my coauthors to review more than 15 systems and propose a computer vision pipeline for campus safety. We used Python, TensorFlow and OpenCV. The design combines convolutional neural networks (CNNs) for visual features, a bidirectional LSTM for context across frames and a 3D convolutional network (C3D) for motion.",
    training:
      "The research design uses transfer learning from ImageNet to give the feature extractor a starting point. Data augmentation introduces variation during training. Both choices aim to help the system handle changes in the footage.",
    availability:
      "The system was deployed locally. The team is keeping the implementation and demo private while it prepares for a potential patent application. The survey paper is public.",
    alerts:
      "In our local tests, the system sent alerts with the correct incident location and identified the person involved in the test scenario. Real-time recognition linked the event to a potential suspect so a reviewer could check the match against the footage.",
    limit:
      "A possible match needs human review. Evaluation should account for mistaken identities, false alarms, missed events and alert delays. Privacy also depends on who can access footage and how long behavioral records are kept.",
    source: "https://ceur-ws.org/Vol-3682/Paper12.pdf",
  },
  {
    slug: "disease-prediction",
    group: "Applied ML",
    role: "Classifier evaluation",
    highlight: "Symptom classification · Academic project",
    title: "Chronic Disease Prediction",
    tag: "Academic machine learning",
    tools: ["python", "scikitlearn"],
    summary:
      "A comparison of classifiers that use symptom patterns to estimate disease categories.",
    steps: ["Symptom features", "Compare classifiers", "Review errors"],
    detail:
      "I explored logistic regression, random forests, support vector machines and other classifiers. My résumé reports 88% precision and an F1 score of 86%. The repository separately reports model accuracy, which measures a different property.",
    limit:
      "The available results do not establish performance on an independent clinical population. This academic project is unsuitable for diagnosis.",
    source: github + "/Chronic-disease-prediction-from-symptoms",
  },
  {
    slug: "pediatric-stroke",
    group: "Publications",
    role: "Second author",
    highlight: "IEEE · ICKECS 2024",
    title: "Pediatric Brain Stroke Detection",
    tag: "Medical image analysis",
    tools: [],
    summary:
      "Our IEEE survey explores how to detect stroke in pediatric brain images when training data is limited. It reports accuracy above 96% for a hybrid ELM, CNN and GAN model.",
    steps: [
      "ELM · Feature extraction",
      "CNN · Pattern analysis",
      "GAN · Data augmentation",
    ],
    detail:
      "Our proposed workflow starts with MRI or CT images. After noise reduction and intensity normalization, an extreme learning machine (ELM) extracts features. A convolutional neural network (CNN) analyzes patterns in those features, and pooling reduces their dimensionality.",
    augmentation:
      "A generative adversarial network (GAN) would create synthetic images to diversify the training set. The paper considers support vector machines and logistic regression for classifying images as stroke or non-stroke, with severity prediction as a possible extension.",
    comparison:
      "Table I reports accuracy above 96% for ELM + CNN + GAN, compared with 95.12% for CNN and 91.8% for Random Forest. The abstract also discusses AlexNet + SVM, but the table gives no separate score for that combination.",
    limit:
      "The paper does not specify the hybrid model’s dataset size, patient-level train/test split or an independent validation cohort. It gives no numerical precision, recall or detection time for the hybrid model. These survey figures alone cannot establish clinical performance.",
    source: "https://doi.org/10.1109/ICKECS61492.2024.10617161",
  },
];
export const roles = [
  [
    "2020 – 2024",
    "B.Tech · Computer Science and Engineering",
    "Visvesvaraya Technological University. I graduated with an 8.8/10 CGPA.",
  ],
  [
    "Aug – Sep 2023",
    "ML Research Intern · Varcons Technologies",
    "I compared random forests, SVMs and Naive Bayes models using feature engineering and k-fold validation. My résumé reports 85% accuracy and 14% fewer false positives.",
  ],
  [
    "2024",
    "Two research surveys",
    "My coauthors and I examined computer vision for campus safety and published a second survey on pediatric stroke detection.",
  ],
  [
    "Jul 2025 – Jul 2026",
    "AI Intern · Infosys",
    "I integrated and tested machine learning models and built Python pipelines for 10,000+ records. My résumé reports 22% fewer preprocessing errors and an 18% reduction in evaluation time.",
  ],
  [
    "Current focus",
    "Reliable AI agents",
    "I’m exploring how to evaluate generated reports and control what agents can do. ResearchForge and CordonPlane approach those questions from different directions.",
  ],
];
export const certs = [
  [
    "Microsoft · DP-800",
    "SQL AI Developer Associate",
    "SQL development for AI applications",
  ],
  [
    "Microsoft · DP-700",
    "Fabric Data Engineer Associate",
    "Data pipelines and lakehouse engineering",
  ],
  [
    "Microsoft · DP-600",
    "Fabric Analytics Engineer Associate",
    "Analytics models and reporting",
  ],
  [
    "Infosys · Jan 2026",
    "Certified Generative AI Professional – Advanced",
    "Generative AI development",
  ],
  [
    "Oracle · Aug 2026",
    "Agentic AI Certified Foundations Associate",
    "Agent design fundamentals",
  ],
  [
    "IBM",
    "Data Analyst Professional Certificate",
    "Data preparation, analysis and visualization",
  ],
];
export const papers = [
  {
    title:
      "Campus Surveillance with Violence Insight and Suspect Profiling: A Survey",
    authors:
      "Deepak N R and Santosh Kumar Paital and Umme Kulsum and Shaima Afreen and Shrey Verma",
    venue: "Symposium on Computing and Intelligent Systems",
    short: "SCI 2024 · CEUR-WS 3682 · Corresponding author",
    pages: "138--149",
    url: projects[3].source,
    slug: "campus-surveillance",
    summary:
      "We examined how a video system could recognize signs of violence on campus. CNNs extract visual features, a bidirectional LSTM connects events across frames, and C3D captures movement in short clips. The design uses ImageNet transfer learning and data augmentation.",
    finding:
      "The paper connects violence detection with real-time person recognition. It proposes alerts that tell security staff where the event occurred and where a potential suspect was observed. Behavioral profiles provide context for review, with privacy and mistaken identity as key concerns.",
  },
  {
    title:
      "Navigating Breakthroughs in Pediatric Brain Stroke Detection: A Comprehensive Survey",
    authors:
      "Deepak N R and Santosh Kumar Paital and Saritha Verma and Tenzin Choeyang and Udit Kumar Singh and Bhavya",
    venue:
      "International Conference on Knowledge Engineering and Communication Systems",
    short: "IEEE · ICKECS 2024 · Second author",
    pages: "1--6",
    slug: "pediatric-stroke",
    url: projects[5].source,
    summary: projects[5].detail + " " + projects[5].augmentation,
    finding: projects[5].comparison,
  },
];
export const skills =
  "Python, SQL, Java, scikit-learn, PyTorch, TensorFlow, LangGraph, LangChain, RAG, FAISS, ChromaDB, FastAPI, PostgreSQL, Docker and Microsoft Fabric.";
export const profile =
  "I’m Santosh Kumar Paital, an AI and machine learning engineer based in Bengaluru. I spent a year at Infosys building and testing enterprise machine learning systems. Today I’m interested in how agents find evidence, check their work and ask for permission before acting.";
export const intro =
  "Namaskar! I’m Santosh Kumar Paital. I’m glad you’re here. I build AI agents, and I’m especially curious about what happens when they make mistakes. A model learns from examples. An engineer learns from the ones it gets wrong. Take a look around, or ask SRD about my work.";
export const spokenProfile =
  "Hi, I’m Santosh. I’m a machine learning engineer based in Bengaluru. At Infosys, I spent a year building and testing models. These days, two questions keep me curious. Where did an AI agent get its answer? And when should it stop and ask for permission? That’s the thinking behind ResearchForge and CordonPlane.";
