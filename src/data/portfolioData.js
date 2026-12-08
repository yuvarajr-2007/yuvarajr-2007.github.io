export const PROFILE = {
  monogram: 'YR',
  name: 'Yuvaraj R',
  fullName: 'YUVARAJ R',
  degree: 'B.E. Computer Science & Engineering',
  college: 'Kongu Engineering College',
  cgpa: '8.01 / 10.0',
  email: 'yuvaraj13102006@gmail.com',
  phone: '+91 63791 93027',
  phoneRaw: '6379193027',
  location: 'Tamil Nadu, India',
  rotatingRoles: [
    'Full-Stack Engineer',
    'Agentic AI Developer',
    'Geospatial & 3D Builder',
    'Database & Backend Architect',
  ],
  bioHeadline: 'Code. Architect. Ship.',
  bio: 'A passionate Computer Science undergraduate at Kongu Engineering College (CGPA 8.01/10.0) with strong problem-solving and DSA fundamentals. Hands-on experience building production-grade full-stack applications, multi-layer Agentic AI pipelines, 3D geospatial platforms, and relational database architectures across React, Node.js, Django, FastAPI, Oracle DB, and MySQL.',
  links: {
    githubPrimary: 'https://github.com/yuvarajr-2007',
    githubSecondary: 'https://github.com/YUVARAJRAMESH2007',
    linkedin: 'https://www.linkedin.com/in/yuvaraj-r/',
    leetcode: 'https://leetcode.com/u/YuvarajRamesh',
  },
  stats: [
    { value: '24', label: 'PUBLIC REPOS' },
    { value: '444', label: 'YEARLY COMMITS' },
    { value: '8.01', label: 'B.E. CGPA' },
    { value: '2', label: 'PAPER PRESENTATIONS' },
  ],
};

export const SKILL_CATEGORIES = [
  'All',
  'Languages',
  'Frontend',
  'Backend & APIs',
  'AI, ML & Geo',
  'Databases',
  'Tools & DevOps',
];

export const SKILLS = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'C', 'JavaScript', 'SQL', 'HTML5 / CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Leaflet', 'Chart.js', 'Streamlit'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'Django', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    category: 'AI, ML & Geo',
    items: ['LangGraph', 'LangChain', 'Gemini AI', 'TabPFN', 'AutoGluon', 'SHAP', 'scikit-learn', 'HuggingFace', 'Rasterio', 'PyProj', 'Turf.js'],
  },
  {
    category: 'Databases',
    items: ['Oracle DB', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    category: 'Tools & DevOps',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'MLflow', 'Pytest'],
  },
];

export const CURRENTLY_LEARNING = [
  'Distributed Systems',
  'Kubernetes & Cloud Native',
  'Multi-Agent Orchestration',
  'Advanced DSA (Java)',
  'System Design',
];

export const EDUCATION = [
  {
    period: '2024 – PRESENT',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Computer Science and Engineering',
    institution: 'Kongu Engineering College',
    location: 'Perundurai, Erode, Tamil Nadu',
    metricLabel: 'Current CGPA',
    metricValue: '8.01 / 10.0',
    highlights: [
      'Core focus on Full-Stack Web Development, DBMS (SQL), and Data Structures & Algorithms.',
      'Presented 2 technical research papers at Coimbatore Institute of Technology (Feb 2026).',
      'Built 24 public repositories spanning geospatial 3D engineering, Agentic AI, and enterprise portals.',
    ],
  },
  {
    period: '2022 – 2024',
    degree: 'Higher Secondary Certificate (12th Grade)',
    field: 'Computer Science & Mathematics',
    institution: 'St. Andrews Matric Hr Sec School',
    location: 'Tamil Nadu, India',
    metricLabel: 'Aggregate Score',
    metricValue: '87%',
    highlights: [
      'Completed higher secondary education with 87% aggregate.',
      'Built early programming foundations in C, Python, and structured problem solving.',
    ],
  },
];

export const COORDINATES = [
  {
    id: 'erode',
    city: 'Perundurai / Erode',
    state: 'Tamil Nadu, India',
    tag: 'UNIVERSITY',
    detail: 'Kongu Engineering College — B.E. CSE (2024 – Present)',
    coords: '11.2742° N, 77.6070° E',
    x: 50,
    y: 36,
  },
  {
    id: 'coimbatore',
    city: 'Coimbatore',
    state: 'Tamil Nadu, India',
    tag: 'SYMPOSIUMS',
    detail: 'Coimbatore Institute of Technology — 2 Paper Presentations (Feb 2026)',
    coords: '11.0168° N, 76.9558° E',
    x: 20,
    y: 64,
  },
  {
    id: 'chennai',
    city: 'Remote / Pan-India',
    state: 'Open to Opportunities',
    tag: 'COLLABORATION',
    detail: 'Available for Full-Stack, Backend & Agentic AI Internships',
    coords: '13.0827° N, 80.2707° E',
    x: 78,
    y: 26,
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Geospatial & 3D',
  'AI & Agentic',
  'Full-Stack',
  'Enterprise DB',
];

export const PROJECTS = [
  {
    id: 'quarryvol-3d',
    title: 'QuarryVol 3D — Quarry Depth & Compliance',
    shortTitle: 'QuarryVol 3D',
    category: 'Geospatial & 3D',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/quarry_mining',
    liveUrl: null,
    featured: true,
    timeline: 'Updated Nov 2026',
    tagline: 'Geospatial quarry depth, cut/fill volume, DGMS slope & audit platform',
    summary:
      'Full-stack geospatial engineering platform calculating quarry depth, slope, and cut/fill rock volume from AWS Terrarium & Copernicus GLO-30 DEM elevation models, featuring interactive Three.js 3D pit relief meshes, Drone RTK/GeoTIFF diffs, and official PDF audit exports.',
    stack: ['React 18', 'Three.js', 'Leaflet', 'Turf.js', 'Chart.js', 'Python FastAPI', 'Rasterio', 'PyProj', 'SQLite', 'Docker'],
    highlights: [
      'CRS-aware GeoTIFF reprojection (EPSG:32643 UTM to WGS84) via Rasterio & PyProj with IDW perimeter rim interpolation.',
      'Interactive Three.js 3D pit relief visualization with wireframe exaggeration and Chart.js elevation cross-sections.',
      'DGMS geotechnical slope compliance, lease geo-fence validation, weighbridge reconciliation, and jsPDF audit reports.',
    ],
    diagram: {
      type: 'geospatial',
      nodes: ['Satellite / DEM + RTK GeoTIFF', 'FastAPI + Rasterio / PyProj', 'Three.js 3D Pit + Leaflet', 'DGMS Slope & PDF Audit'],
    },
  },
  {
    id: 'predictive-analysis-framework',
    title: 'Predictive Analysis Agentic AI Framework',
    shortTitle: 'Agentic ML Framework',
    category: 'AI & Agentic',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/predictive_analysis_framework',
    liveUrl: null,
    featured: true,
    timeline: 'Updated Nov 2026',
    tagline: '5-layer decoupled autonomous predictive analytics & anomaly detection',
    summary:
      'Enterprise-grade 5-layer agentic ML platform for autonomous tabular and time-series modeling. Integrates zero-shot TabPFN, AutoGluon ensembles, Isolation Forest, deterministic feature verification, SHAP explainability, MLflow tracking, and KS/PSI drift monitoring.',
    stack: ['Python', 'Streamlit', 'TabPFN', 'AutoGluon', 'Isolation Forest', 'SHAP', 'MLflow', 'Parquet', 'SciPy'],
    highlights: [
      'Layer 1–2: Automated schema/null/domain validation, EDA Agent, safe DSL executor, and 11-step Feature Verification Gate.',
      'Layer 3: Dynamic CV strategy selection routing between TabPFN, Adaptive Baselines, and AutoGluon (LightGBM/XGBoost/CatBoost).',
      'Layer 4–5: Grounded StorytellingAgent, SHAP explainability, interactive HTML reports, MLflow checkpoints, and PSI/KS drift alerts.',
    ],
    diagram: {
      type: 'agentic-ml',
      nodes: ['L1 Schema & Validation', 'L2 EDA + 11-Step Gate', 'L3 TabPFN / AutoGluon', 'L4–5 SHAP, MLflow & Drift'],
    },
  },
  {
    id: 'citizen-scheme-assistant',
    title: 'Citizen Scheme Assistant (Agentic AI)',
    shortTitle: 'Citizen Scheme Agent',
    category: 'AI & Agentic',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/agentic_ai_projects',
    liveUrl: null,
    featured: true,
    timeline: 'Updated Sep 2026',
    tagline: 'Voice-enabled LangGraph multi-tool agent with Gemini & live web search',
    summary:
      'Stateful conversational AI agent built with LangGraph StateGraph and Gemini (ChatGoogleGenerativeAI) that discovers citizen welfare schemes, checks eligibility, drafts applications, and augments answers using real-time Tavily web search and voice/audio I/O.',
    stack: ['Python', 'LangGraph', 'LangChain', 'Gemini AI', 'Tavily Search', 'Voice Audio', 'JSON Store'],
    highlights: [
      'Stateful LangGraph tool-calling architecture (StateGraph + ToolNode) orchestrating eligibility and document-checklist tools.',
      'Real-time web grounding via TavilySearchResults paired with structured local schemes_db.json lookup.',
      'Voice/audio input-output pipeline for accessible citizen interaction and automated application drafting.',
    ],
    diagram: {
      type: 'langgraph',
      nodes: ['Voice / Text Query', 'LangGraph StateGraph', 'Gemini + Custom Tools', 'Tavily Web + Draft Output'],
    },
  },
  {
    id: 'student-placement-system',
    title: 'Student Placement Management System',
    shortTitle: 'Placement Portal (Oracle)',
    category: 'Enterprise DB',
    account: 'YUVARAJRAMESH2007',
    repoUrl: 'https://github.com/YUVARAJRAMESH2007/student_placement_management_system',
    liveUrl: 'https://student-placement-management-system-nine.vercel.app',
    featured: true,
    timeline: '01/2026 – 04/2026',
    tagline: 'Full-stack college recruitment portal backed by Oracle DB & bcrypt auth',
    summary:
      'Full-stack recruitment and placement management system built with React + Vite and Node.js/Express 5 connected to Oracle Database (oracledb), enabling student profile management, recruiter coordination, and password-hashed authentication.',
    stack: ['React', 'Vite', 'Node.js', 'Express 5', 'Oracle DB', 'bcrypt', 'CORS'],
    highlights: [
      'Relational Oracle Database schema via official Node oracledb driver for reliable academic and placement records.',
      'Secure authentication workflow implemented with bcrypt password hashing and Express 5 REST endpoints.',
      'Live frontend deployed on Vercel with streamlined student/admin recruitment tracking.',
    ],
    diagram: {
      type: 'oracle-fullstack',
      nodes: ['React + Vite UI', 'Express 5 REST API', 'bcrypt Auth Layer', 'Oracle Database'],
    },
  },
  {
    id: 'battery-management-software',
    title: 'Li-Ion Battery Management & SoH Prediction',
    shortTitle: 'Battery SoH Platform',
    category: 'AI & Agentic',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/battery_management_software',
    liveUrl: null,
    featured: false,
    timeline: 'Updated Oct 2026',
    tagline: 'Full-stack EV battery State-of-Health estimator using SVR & NASA data',
    summary:
      'End-to-end battery analytics and State-of-Health (SoH) capacity estimation system combining scikit-learn Support Vector Regression (SVR) trained on NASA Li-ion discharge cycles with an Express 5 backend and React 19 + Tailwind v4 dashboard.',
    stack: ['React 19', 'Tailwind v4', 'Node.js', 'Express 5', 'Python', 'scikit-learn (SVR)', 'Pandas', 'Axios'],
    highlights: [
      'Engineered voltage-drop and discharge cycle features from NASA Filtered Discharge datasets with StandardScaler & SVR.',
      'Bridged Python ML inference scripts with an Express 5 API server and CSV data ingestion pipeline.',
      'Modern React 19 + Tailwind CSS v4 telemetry interface displaying R²/MSE metrics and health predictions.',
    ],
    diagram: {
      type: 'battery-ml',
      nodes: ['NASA Discharge CSV', 'Python SVR Inference', 'Express 5 API Bridge', 'React 19 Telemetry UI'],
    },
  },
  {
    id: 'metriguard',
    title: 'MetriGuard — Legal Metrology Compliance',
    shortTitle: 'MetriGuard Portal',
    category: 'Full-Stack',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/metriguard',
    liveUrl: null,
    featured: false,
    timeline: 'Updated Sep 2026',
    tagline: 'Instrument verification portal with Django REST, Leaflet maps & QR codes',
    summary:
      'Full-stack legal metrology and instrument verification portal enabling owners and inspectors to register weighing/measuring instruments, track verification states (Pending, Verified, Rejected), inspect geographic locations on Leaflet, and issue scannable QR certificates.',
    stack: ['React 19', 'Tailwind CSS', 'Django', 'DRF', 'Leaflet', 'QRCode.react', 'Axios'],
    highlights: [
      'Django backend with clean serialized REST endpoints, status workflow tracking, and automated seed tooling.',
      'Interactive Leaflet mapping paired with qrcode.react for instant tamper-evident verification badges.',
      'Responsive React 19 + Vite frontend built for field inspectors and business owners.',
    ],
    diagram: {
      type: 'django-geo',
      nodes: ['React 19 + Leaflet UI', 'Django REST API', 'Verification State Engine', 'QR Certificate Output'],
    },
  },
  {
    id: 'scholarship-erp',
    title: 'Scholarship & ERP Management Portal',
    shortTitle: 'Scholarship ERP',
    category: 'Enterprise DB',
    account: 'yuvarajr-2007',
    repoUrl: 'https://github.com/yuvarajr-2007/scholarship',
    liveUrl: null,
    featured: false,
    timeline: '08/2025 – 11/2025',
    tagline: 'Role-based student/admin scholarship portal with PDF & CSV reporting',
    summary:
      'Full-stack scholarship management portal featuring separate student and administrator dashboards built with React 19, Framer Motion, Django 5.2, and MySQL/SQLite, complete with automated PDF and CSV financial summary exports.',
    stack: ['React 19', 'Framer Motion', 'Python', 'Django 5.2', 'MySQL', 'SQLite', 'PDF / CSV Export'],
    highlights: [
      'Dual-role architecture separating student application workflows from admin approval & analytics dashboards.',
      'Automated backend export pipeline generating approved scholarship lists and financial summaries as PDF and CSV.',
      'Smooth interactive UI enhanced with Framer Motion transitions and validation rules.',
    ],
    diagram: {
      type: 'erp-portal',
      nodes: ['Student / Admin Dashboards', 'Django 5.2 Analytics', 'MySQL / SQLite Store', 'Automated PDF & CSV'],
    },
  },
  {
    id: 'emotion-nlp-analytics',
    title: 'Pro AI Emotion & NLP Analytics',
    shortTitle: 'Emotion NLP App',
    category: 'AI & Agentic',
    account: 'YUVARAJRAMESH2007',
    repoUrl: 'https://github.com/YUVARAJRAMESH2007/sentiment_analysis',
    liveUrl: null,
    featured: false,
    timeline: 'Updated Apr 2026',
    tagline: '7-class DistilRoBERTa transformer emotion analyzer & CSV dashboard',
    summary:
      'Interactive NLP web application powered by HuggingFace Transformers (j-hartmann/emotion-english-distilroberta-base), Streamlit, and Plotly Express for real-time single-sentence emotion scoring and bulk CSV sentiment/emotion analytics.',
    stack: ['Python', 'Streamlit', 'HuggingFace', 'DistilRoBERTa', 'Plotly Express', 'Pandas'],
    highlights: [
      'Runs pretrained 7-emotion DistilRoBERTa transformer classification for anger, disgust, fear, joy, neutral, sadness, and surprise.',
      'Supports both instant interactive text inspection and batch CSV dataset uploads.',
      'Interactive Plotly Express confidence distributions and breakdown charts.',
    ],
    diagram: {
      type: 'nlp-pipeline',
      nodes: ['Text / Bulk CSV Input', 'DistilRoBERTa Model', '7-Emotion Scoring', 'Plotly Interactive Charts'],
    },
  },
];

export const MORE_REPOS = [
  {
    name: 'leetcode_solution',
    account: 'yuvarajr-2007',
    lang: 'Java',
    note: 'Structured DSA & LeetCode solutions (0001+)',
    url: 'https://github.com/yuvarajr-2007/leetcode_solution',
  },
  {
    name: 'delivery_performance',
    account: 'yuvarajr-2007',
    lang: 'Python / Streamlit',
    note: 'Amazon logistics & delivery analytics dashboard',
    url: 'https://github.com/yuvarajr-2007/delivery_performance',
  },
  {
    name: 'Elixir',
    account: 'YUVARAJRAMESH2007',
    lang: 'Python / Flask',
    note: 'Library & book-rental management system with SQLite',
    url: 'https://github.com/YUVARAJRAMESH2007/Elixir',
  },
  {
    name: 'sms_project',
    account: 'YUVARAJRAMESH2007',
    lang: 'Python / scikit-learn',
    note: 'SMS Spam/Ham ML classifier with TF-IDF vectorizer',
    url: 'https://github.com/YUVARAJRAMESH2007/sms_project',
  },
];

export const PAPER_PRESENTATIONS = [
  {
    id: 'paper-quarry',
    title: 'Quarry Depth Measurement',
    venue: 'Coimbatore Institute of Technology',
    date: 'February 2026',
    domain: 'Geospatial & 3D Modeling',
    summary:
      'Presented automated quarry depth, slope geometry, and cut/fill volume computation pipelines built on Digital Elevation Models (DEM), Rasterio geospatial processing, and interactive 3D terrain relief modeling.',
    tags: ['DEM', 'Rasterio', '3D Terrain', 'Geospatial Analytics'],
  },
  {
    id: 'paper-privacy',
    title: 'Data Privacy',
    venue: 'Coimbatore Institute of Technology',
    date: 'February 2026',
    domain: 'Security & Privacy Engineering',
    summary:
      'Explored privacy-preserving system architectures, PII redaction in structured pipelines, secure credential hashing, and data governance strategies for scalable enterprise web applications.',
    tags: ['Data Governance', 'PII Protection', 'Secure Auth', 'Architecture'],
  },
];

export const ENGINEERING_CAROUSEL = [
  {
    id: 'slide-1',
    badge: 'GEOSPATIAL & 3D',
    period: 'NOV 2026',
    title: 'QuarryVol 3D Engine',
    subtitle: 'DEM TERRAIN & COMPLIANCE',
    description:
      'Engineered CRS-aware GeoTIFF reprojection, IDW perimeter rim interpolation, Three.js 3D pit relief meshes, and automated DGMS geotechnical PDF audits.',
    stack: 'React 18 / Three.js / FastAPI / Rasterio / PyProj',
    link: 'https://github.com/yuvarajr-2007/quarry_mining',
    linkLabel: 'Inspect repository',
    glyph: 'layers',
  },
  {
    id: 'slide-2',
    badge: 'AGENTIC AI',
    period: 'NOV 2026',
    title: '5-Layer Predictive ML',
    subtitle: 'AUTONOMOUS ANALYTICS',
    description:
      'Architected a decoupled pipeline combining zero-shot TabPFN, AutoGluon ensembles, deterministic 11-step feature verification, SHAP explainability, and PSI/KS drift checks.',
    stack: 'Python / TabPFN / AutoGluon / SHAP / MLflow',
    link: 'https://github.com/yuvarajr-2007/predictive_analysis_framework',
    linkLabel: 'Inspect repository',
    glyph: 'cpu',
  },
  {
    id: 'slide-3',
    badge: 'ENTERPRISE DB',
    period: 'JAN – APR 2026',
    title: 'Oracle Placement System',
    subtitle: 'PRODUCTION RECRUITMENT',
    description:
      'Delivered a full-stack college placement portal powered by Oracle Database (oracledb), Express 5 REST services, bcrypt password hashing, and a live Vercel deployment.',
    stack: 'React / Express 5 / Oracle DB / bcrypt',
    link: 'https://student-placement-management-system-nine.vercel.app',
    linkLabel: 'Open live demo',
    glyph: 'database',
  },
  {
    id: 'slide-4',
    badge: 'LANGGRAPH & GENAI',
    period: 'SEP 2026',
    title: 'Citizen Scheme Agent',
    subtitle: 'VOICE + WEB SEARCH AI',
    description:
      'Built a stateful LangGraph tool-calling agent integrated with Gemini and Tavily Web Search to verify eligibility, explain schemes, and draft citizen applications.',
    stack: 'LangGraph / Gemini AI / Tavily / Voice I/O',
    link: 'https://github.com/yuvarajr-2007/agentic_ai_projects',
    linkLabel: 'Inspect repository',
    glyph: 'sparkles',
  },
  {
    id: 'slide-5',
    badge: 'DSA & JAVA',
    period: 'ONGOING',
    title: 'Algorithmic Problem Solving',
    subtitle: 'LEETCODE & JAVA',
    description:
      'Strengthening core Data Structures & Algorithms fundamentals on LeetCode (@YuvarajRamesh) with clean, structured Java solutions maintained on GitHub.',
    stack: 'Java / Arrays / Trees / DP / Graphs',
    link: 'https://leetcode.com/u/YuvarajRamesh',
    linkLabel: 'View LeetCode profile',
    glyph: 'code',
  },
  {
    id: 'slide-6',
    badge: 'RESEARCH & SYMPOSIUMS',
    period: 'FEB 2026',
    title: 'CIT Paper Presentations',
    subtitle: 'TECHNICAL COMMUNICATION',
    description:
      'Presented two peer-reviewed symposium papers at Coimbatore Institute of Technology covering Quarry Depth Measurement and enterprise Data Privacy architectures.',
    stack: 'Geospatial DEM / Data Privacy / CIT 2026',
    link: '#presentations',
    linkLabel: 'Read presentations',
    glyph: 'award',
  },
];

export const GITHUB_ACCOUNTS = [
  {
    id: 'primary',
    handle: 'yuvarajr-2007',
    badge: 'GitHub Pro · Active',
    url: 'https://github.com/yuvarajr-2007',
    reposCount: 9,
    yearlyCommits: '444 contributions (last year)',
    focus: 'Flagship Geospatial, Agentic AI, Battery ML & Django/React Platforms',
    highlights: [
      'quarry_mining (QuarryVol 3D)',
      'predictive_analysis_framework',
      'agentic_ai_projects',
      'battery_management_software',
      'metriguard & scholarship',
    ],
  },
  {
    id: 'academic',
    handle: 'YUVARAJRAMESH2007',
    badge: '3 Followers · Academic & Live',
    url: 'https://github.com/YUVARAJRAMESH2007',
    reposCount: 15,
    yearlyCommits: '15 public repositories',
    focus: 'Oracle DB Placement System, NLP Emotion AI, Flask & FSD Labs',
    highlights: [
      'student_placement_management_system (Vercel Live)',
      'sentiment_analysis (DistilRoBERTa)',
      'Elixir (Flask + SQLite)',
      'sms_project (scikit-learn)',
      'Smart_community_assistance_system',
    ],
  },
];
