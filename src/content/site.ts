export type Project = {
  slug: string;
  category: string;
  title: string;
  short: string;
  overview: string;
  problem: string;
  approach: string[];
  technologies: string[];
  outcomes: string[];
  accent: "booking" | "cloud" | "fraud";
  repository?: string;
};

export const profile = {
  name: "Sama Sharani Reddy",
  role: "Software Developer | Full Stack Developer",
  email: "sharanireddysama@gmail.com",
  phone: "+353 89 446 2840",
  location: "Dublin, Ireland",
  linkedin: "https://www.linkedin.com/in/sharani-reddy-6b5b3438a",
  github: "https://github.com/sharanisama",
  summary:
    "Building reliable web applications with a focus on clean design, scalable APIs and practical problem-solving.",
};

export const projects: Project[] = [
  {
    slug: "medical-appointment-booking-system",
    category: "Full Stack",
    title: "Medical Appointment Booking System",
    short: "A full-stack local prototype for user registration, login and managing medical appointments.",
    overview:
      "A portfolio case study exploring user registration, login and appointment CRUD operations with a Node.js, Express.js and MySQL stack.",
    problem:
      "Manual appointment handling can create avoidable scheduling conflicts and makes it harder for patients and staff to maintain one clear view of availability.",
    approach: [
      "Model users and appointments in a relational database schema.",
      "Separate Express routes, controllers and parameterised MySQL queries.",
      "Use bcrypt password hashing and issue JWTs at login; appointment-route authorisation is a future improvement.",
      "Provide browser interfaces for registration, login, booking and appointment management.",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "JavaScript", "HTML5", "CSS3", "JWT", "bcrypt"],
    outcomes: ["Appointment CRUD workflow", "Login and password hashing", "REST API and relational database structure"],
    accent: "booking",
    repository: "https://github.com/sharanisama/appointment-system",
  },
  {
    slug: "ai-cloud-cost-optimisation",
    category: "Data & AI",
    title: "AI-Driven Cloud Cost Optimisation",
    short: "MSc research into forecasting cloud resource usage and supporting cost and carbon optimisation decisions.",
    overview:
      "An MSc research project investigating how time-series forecasting, anomaly detection and data analysis can support more informed cloud resource planning.",
    problem:
      "Variable cloud demand makes it difficult to balance resource availability, cost and environmental impact using reactive monitoring alone.",
    approach: [
      "Prepare and explore historical cloud-usage data with Python.",
      "Compare time-series forecasting approaches including Prophet and LSTM.",
      "Flag unusual consumption patterns for investigation.",
      "Translate forecasts into decision support for cost and carbon-aware planning.",
    ],
    technologies: ["Python", "pandas", "NumPy", "Prophet", "LSTM", "TensorFlow/Keras"],
    outcomes: ["Forecast-led planning", "Anomaly awareness", "Cost and carbon decision support"],
    accent: "cloud",
  },
  {
    slug: "credit-card-fraud-detection",
    category: "Machine Learning",
    title: "Credit Card Fraud Detection",
    short: "A classification study using Python and scikit-learn to identify potentially fraudulent transactions.",
    overview:
      "A machine-learning case study that prepares transaction data, trains classification models and evaluates their usefulness for detecting suspicious activity.",
    problem:
      "Fraud detection involves highly imbalanced data where a model can appear accurate while still missing the rare transactions that matter most.",
    approach: [
      "Inspect, clean and prepare transaction features for modelling.",
      "Train Decision Tree and Random Forest classifiers.",
      "Evaluate beyond headline accuracy using classification-focused measures.",
      "Review feature behaviour and model limitations before drawing conclusions.",
    ],
    technologies: ["Python", "pandas", "NumPy", "scikit-learn", "Decision Tree", "Random Forest"],
    outcomes: ["Repeatable ML workflow", "Model comparison", "Evaluation-aware interpretation"],
    accent: "fraud",
  },
];

export const skills = [
  { group: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "Responsive Web Design", "Axios"] },
  { group: "Backend", items: ["Node.js", "Express.js", "RESTful APIs", "JWT", "bcrypt"] },
  { group: "Databases", items: ["MySQL", "SQL", "Schema Design", "Normalisation", "CRUD"] },
  { group: "Data & ML", items: ["Python", "pandas", "NumPy", "scikit-learn", "TensorFlow/Keras"] },
  { group: "Developer Tools", items: ["Git", "GitHub", "JupyterLab", "Google Colab", "dotenv"] },
  { group: "Cloud Familiarity", items: ["AWS", "Microsoft Azure", "Cloud Fundamentals"] },
];
