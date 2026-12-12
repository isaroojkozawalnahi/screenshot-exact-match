// All portfolio content lives here. Only facts Arooj supplied belong in this file.

export const profile = {
  name: "Arooj Kashif",
  initials: "AK",
  program: "BS Cyber Security",
  stage: "First Semester",
  institution: "Air University",
  city: "Islamabad",
  intro:
    "I'm a first-semester BS Cyber Security student at Air University, Islamabad. I'm learning to code, to read network traffic, and to understand how real cyber attacks unfold.",
  about: [
    "I've just started my degree in Cyber Security, and this site is a record of that journey: what I'm studying, what I'm building, and what I've achieved so far.",
    "I enjoy coding in Python and C++, following real-time cyber attacks as they are investigated, and looking inside network traffic with Wireshark. Away from the screen you'll find me crocheting, travelling, or debating social issues.",
  ],
  interests: [
    "Coding in Python & C++",
    "Investigating real-time cyber attacks",
    "Network analysis with Wireshark",
    "Crochet",
    "Travelling",
    "Debating social issues",
  ],
  softSkills: ["Communication", "Management", "Teamwork"],
  languages: ["English", "Urdu"],
} as const;

export const technicalSkills = [
  { name: "Linux", note: "Operating system and command line" },
  { name: "Python", note: "Programming language" },
  { name: "C++", note: "Programming language" },
  { name: "Wireshark", note: "Basic network traffic analysis" },
] as const;

export const projects = [
  {
    title: "Network Traffic Analysis with Wireshark",
    context: "Air University",
    description:
      "Captured and studied live network traffic using Wireshark to identify protocols, packets, and normal vs. unusual network activity.",
    tags: ["Wireshark", "Protocols", "Packet capture"],
  },
  {
    title: "Detection of Phishing Emails",
    context: "Group project",
    description:
      "Collaborated in a university team to build a web app from scratch that classifies emails as Spam or Not Spam.",
    tags: ["Web app", "Email classification", "Teamwork"],
  },
] as const;

export const achievements = [
  {
    kind: "Certification",
    title: "Google Cybersecurity Professional Certificate",
    detail: "Professional certificate from Google, taken via Coursera.",
    meta: "Coursera · 2026",
  },
  {
    kind: "Achievement",
    title: "Capture the Flag (CTF) Competitions",
    detail: "Participated in CTF challenges and solved and won on the 5th attempt.",
    meta: "Persistence pays off",
  },
] as const;

// Contact links. Set a value to null to show it as "coming soon".
// No phone numbers or home addresses here, by design.
export const contact: {
  email: string | null;
  github: string | null;
  linkedin: string | null;
} = {
  email: null,
  github: "https://github.com/isaroojkozawalnahi",
  linkedin: "https://www.linkedin.com/in/arooj-kashif-310912438/",
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
