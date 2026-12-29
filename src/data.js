// ============================================================
//  EDIT THIS FILE — every piece of text on the site lives here.
//  Anything marked TODO is a placeholder for you to replace.
// ============================================================

export const profile = {
  firstName: "rishabh", // shown (typed) in the hero: "hi, rishabh here."
  fullName: "Rishabh Venkataramanan",
  email: "rv9511@gmail.com",
  github: "https://github.com/rishabhvenkat",
  linkedin: "https://www.linkedin.com/in/rishabh-venkataramanan-614b09216/",
  photo: "/assets/about.jpeg", // About-section photo

  // Animated ASCII portrait in the hero. Needs a PNG with a transparent background.
  // asciiCrop = the part of that image to use (fractions 0–1 of width/height).
  asciiPhoto: "/assets/profile-cutout.png",
  asciiCrop: { x: 0.06, y: 0.43, w: 0.72, h: 0.52 },

  intro:
    "Machine learning engineer in Pune, India. I build pricing models for India's freight network at Source.one, helping figure out what a truck ride should really cost.",
};

export const about = {
  // You can use <b>bold</b> and <a href="...">links</a> here.
  paragraphOne:
    'I am currently an <b>ML Engineer</b> at <a href="https://source.one" target="_blank" rel="noreferrer">Source.one</a>, where I build freight pricing models. Previously, I was a data science intern at <a href="https://www.allcargologistics.com" target="_blank" rel="noreferrer">Allcargo Logistics</a>.', // TODO: confirm exact title
  paragraphTwo:
    "In my free time, I play way too much chess, binge K-dramas, and travel whenever I can.",
  techStack: ["Python", "Django", "PostgreSQL", "MongoDB", "Apache Airflow", "Node.js"],
};

// Tabs in the Experience section, newest first.
export const experience = [
  {
    company: "Source.one",
    jobTitle: "ML Engineer @", // TODO: confirm exact title
    duration: "MAR 2026 - PRESENT",
    desc: [
      "Rebuilt the freight pricing model behind rate maps for 335,000 routes, cutting pricing error by 20%.",
      "Launched a price-suggestion slider in the transporter app, backed by a win-probability model.",
      "Built the testing and dashboards used to check and explain every pricing change before release.",
    ],
  },
  {
    company: "Allcargo",
    jobTitle: "Data Science Intern @",
    duration: "MAY 2025 - JUL 2025",
    desc: [
      "Built an Airflow ETL pipeline turning 5,000+ weekly logistics emails into queryable data.",
      "Developed a Streamlit dashboard tracking email volumes, response times and missed threads.",
    ],
  },
];

// Big carousel at the top of the Projects section. Images go in /public/assets/.
export const spotlightProjects = [
  {
    title: "freight price prediction",
    desc: "A hybrid pricing engine that blends shipment history with gradient boosting, with what-if scenarios and SHAP explanations.",
    techStack: "PYTHON, SCIKIT-LEARN, SHAP, FASTAPI",
    github: "https://github.com/rishabhvenkat/freight-price-prediction",
    image: "/assets/projects/freight.svg", // swap for a real screenshot anytime
  },
  {
    title: "email automation agent",
    desc: "An Airflow agent that reads Outlook emails, classifies them with GPT and auto-replies to logistics queries.",
    techStack: "APACHE AIRFLOW, OPENAI, FASTAPI, POSTGRESQL",
    github: "https://github.com/rishabhvenkat/Email_Automation_Agent-Apache-Airflow",
    image: "/assets/projects/email.svg", // swap for a real screenshot anytime
  },
  {
    title: "mt-unet segmentation",
    desc: "MT-UNet trained from scratch to segment abdominal organs in CT scans, evaluated with Dice and HD95.",
    techStack: "PYTHON, PYTORCH, CUDA",
    github: "https://github.com/rishabhvenkat/MT-UNet_ImageSegmentation_Training-Eval",
    image: "/assets/projects/segmentation.svg", // swap for a real screenshot anytime
  },
  {
    title: "stroke outcome prediction",
    desc: "Predicts 3-month stroke recovery by fusing clinical data with 3D MRA brain scans.",
    techStack: "PYTHON, 3D CNN, MULTIMODAL FUSION",
    github: "https://github.com/rishabhvenkat/Muktimodal-fusion",
    image: "/assets/projects/stroke.svg", // swap for a real screenshot anytime
  },
];

// Smaller cards under the carousel.
export const projects = [
  {
    title: "Speech-Based Cognitive Impairment Detection",
    desc: "An ensemble model that screens for Alzheimer's and MCI from speech audio features.",
    techStack: "Python, librosa, XGBoost",
    github: "https://github.com/rishabhvenkat/Speech-Based-Detection-of-Cognitive-Impairment",
    bg: "/assets/projects/cards/speech.svg",
  },
  {
    title: "Adaptive RAG",
    desc: "A RAG pipeline that routes each question, grades retrieved documents and checks answers for hallucinations.",
    techStack: "LangChain, OpenAI, FAISS",
    github: "https://github.com/rishabhvenkat/AdaptiveRAG",
    bg: "/assets/projects/cards/rag.svg",
  },
  {
    title: "Human Emotion Detector",
    desc: "A CNN that reads facial expressions and classifies them into seven emotions.",
    techStack: "Python, Keras, OpenCV",
    github: "https://github.com/rishabhvenkat/Human-Emotion-Detector-using-CNN",
    bg: "/assets/projects/cards/emotion.svg",
  },
  {
    title: "PDF Query with RAG",
    desc: "Ask questions about any PDF through a Streamlit chat backed by vector search.",
    techStack: "LangChain, ChromaDB, Streamlit",
    github: "https://github.com/rishabhvenkat/RAG-Model-for-PDF-query",
    bg: "/assets/projects/cards/pdf.svg",
  },
  {
    title: "Personal Portfolio",
    desc: "This site, built from scratch with React and Vite, game mode included.",
    techStack: "React.js, Vite, Bootstrap",
    github: "https://github.com/rishabhvenkat/rishabhvenkat.github.io",
    open: "https://rishabhvenkat.github.io",
    bg: "/assets/projects/cards/portfolio.svg",
  },
  {
    title: "Loan Default Prediction",
    desc: "Models that flag loan applicants likely to default, served through a simple Flask form.",
    techStack: "Python, scikit-learn, Flask",
    github: "https://github.com/rishabhvenkat/Loan_Default_Prediction_ML",
    bg: "/assets/projects/cards/loan.svg",
  },
];

// Hardware cards. Each one opens its own build-log page at /hardware/<id>.
export const hardwareProjects = [
  {
    id: "build-one", // TODO — used in the URL
    title: "Hardware Build One",
    desc: "A short description of something physical you built.",
    techStack: "Raspberry Pi 4, Arduino Nano, WS2812B",
    image: "/assets/hardware/one.svg",
    // badge: { text: "Featured in ...", href: "https://..." }, // optional
    log: {
      title: "Building hardware project one",
      date: "MONTH YEAR",
      description: "One paragraph about why you built it and what it does.",
      image: "/assets/hardware/one.svg",
      caption: "The finished build",
      // Each step can mix: text, image, list (with optional title) and tip blocks.
      steps: [
        {
          title: "0. where it started",
          content: [
            { type: "text", value: "What inspired this project?" },
            { type: "tip", value: "A helpful tip for anyone attempting the same thing." },
          ],
        },
        {
          title: "1. parts",
          content: [
            { type: "list", title: "Parts list:", items: ["Part one", "Part two", "Part three"] },
            { type: "image", value: "/assets/hardware/one.svg" },
          ],
        },
      ],
    },
  },
  {
    id: "build-two", // TODO
    title: "Hardware Build Two",
    desc: "A short description of something physical you built.",
    techStack: "ESP32, 3D-printed case",
    image: "/assets/hardware/two.svg",
    log: {
      title: "Building hardware project two",
      date: "MONTH YEAR",
      description: "One paragraph about the project.",
      image: "/assets/hardware/two.svg",
      steps: [{ title: "0. the idea", content: [{ type: "text", value: "Write your build log here." }] }],
    },
  },
  {
    id: "build-three", // TODO
    title: "Hardware Build Three",
    desc: "A short description of something physical you built.",
    techStack: "Custom PC, soldering, LEDs",
    image: "/assets/hardware/three.svg",
    log: {
      title: "Building hardware project three",
      date: "MONTH YEAR",
      description: "One paragraph about the project.",
      image: "/assets/hardware/three.svg",
      steps: [{ title: "0. the idea", content: [{ type: "text", value: "Write your build log here." }] }],
    },
  },
];

export const art = {
  description:
    "A collection of my photography and visual work, exploring different places and styles.", // TODO
  collectionLink: "", // TODO: e.g. an Instagram or Behance link for "Explore collection"
  // 6 images look best. Put files in /public/assets/art/.
  pieces: [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/assets/art/art-${n}.svg`, title: `art ${n}` })),
};
