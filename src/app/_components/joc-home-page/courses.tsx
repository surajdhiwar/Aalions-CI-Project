// app/data/courses.ts

export type Course = {
  id: number;
  title: string;
  description: string;
  details: string;
  duration: string;
  rating: number;
  students: number;
  price: string;
  image: string;
  skills: string[];
};

export const courses: Course[] = [
  {
    id: 1,
    title: "JOC Mastery: English for Global Jobs",
    description:
      "Complete mastery of business communication, interview speaking, group discussions, and real workplace scenarios.",
    details:
      "Modules include Interview Q&A Strategy, HR/Managerial Interactions, Global Team Coordination, Survivor Roleplays, Group Discussion Workshops, and Live Career Labs.",
    duration: "10 weeks",
    rating: 4.95,
    students: 1380,
    price: "₹6,499",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop",
    skills: [
      "Mock interviews with instant feedback",
      "Career English accent & fluency labs",
      "Resume & LinkedIn optimization",
      "Presentation demos & video assignments",
    ],
  },
  {
    id: 2,
    title: "AI-Powered English Fluency for Interviews",
    description:
      "Accelerated English speaking skills: practice with AI voice analysis, grammar checking, and realistic role-play.",
    details:
      "Practice panel interviews, one-way video assessments, and live group feedback sessions. Get placement reports based on employer rubrics.",
    duration: "4 weeks",
    rating: 4.89,
    students: 1100,
    price: "₹3,999",
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=500&h=300&fit=crop",
    skills: [
      "Always-on speaking labs",
      "Pronunciation & clarity boosters",
      "24/7 AI mentor",
      "Confidence & clarity boosters",
    ],
  },
  {
    id: 3,
    title: "Professional Business Writing & Email Etiquette",
    description:
      "Advanced writing for digital jobs: emails, proposals, reports, and international client messaging.",
    details:
      "Includes live feedback on writing samples, documentation labs, and showcase-ready assignments.",
    duration: "6 weeks",
    rating: 4.81,
    students: 880,
    price: "₹4,499",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop",
    skills: [
      "Live writing workshops",
      "Templates for global documentation",
      "Formal & informal writing sprints",
      "Portfolio assignments",
    ],
  },
  {
    id: 4,
    title: "Digital Work Skills & Productivity in English",
    description:
      "Hands-on with productivity tools and workplace communication in global English.",
    details:
      "Covers MS Office, cross-team tools like Slack, and video meeting etiquette.",
    duration: "5 weeks",
    rating: 4.86,
    students: 720,
    price: "₹3,799",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&h=300&fit=crop",
    skills: [
      "MS Office (Excel, PPT, Docs) in English",
      "Remote meeting etiquette",
      "Professional reporting",
      "Team collaboration tools",
    ],
  },
  {
    id: 5,
    title: "English Accent Training for Global Communication",
    description:
      "Neutral accent coaching with voice modulation, stress patterns, and confidence-building for global settings.",
    details:
      "Includes one-on-one voice correction labs, AI pronunciation feedback, and client-call simulations.",
    duration: "3 weeks",
    rating: 4.77,
    students: 560,
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1603984191225-6e1ba50d0f19?w=500&h=300&fit=crop",
    skills: [
      "American & neutral accent drills",
      "Pitch and tone practice",
      "Voice confidence boosters",
      "Client communication simulations",
    ],
  },
  {
    id: 6,
    title: "Client Communication & Real-time Response Skills",
    description:
      "Learn how to respond under pressure during client interactions, support calls, and stakeholder discussions.",
    details:
      "Real chat simulations, voice role-plays, live issue-resolution labs, and escalation-handling guides.",
    duration: "4 weeks",
    rating: 4.82,
    students: 630,
    price: "₹3,599",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&h=300&fit=crop",
    skills: [
      "Live chat etiquettes",
      "Voice call handling",
      "Complaint resolution practice",
      "Client expectation management",
    ],
  },
  {
    id: 7,
    title: "Job Application Masterclass: Resume to Offer",
    description:
      "Everything you need to land a job: resume building, cover letters, job portals, and HR communication.",
    details:
      "Includes portfolio-ready resume templates, LinkedIn revamp, email sequences for outreach, and mock HR rounds.",
    duration: "2 weeks",
    rating: 4.9,
    students: 940,
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=500&h=300&fit=crop",
    skills: [
      "ATS-friendly resume creation",
      "LinkedIn optimization",
      "Cold emailing techniques",
      "HR follow-up etiquette",
    ],
  },
  {
    id: 8,
    title: "Confidence & Fluency Bootcamp",
    description:
      "A fast-track fluency course with focus on clarity, confidence, and impromptu speaking.",
    details:
      "Includes mirror exercises, TED-style mini-talks, elevator pitch practices, and group fluency games.",
    duration: "3 weeks",
    rating: 4.74,
    students: 890,
    price: "₹2,999",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop",
    skills: [
      "Fluency games & peer practice",
      "Mirror and shadowing techniques",
      "Topic-based speaking sprints",
      "Instant clarity feedback",
    ],
  },
  {
    id: 9,
    title: "Workplace English: Chat, Email & Call Mastery",
    description:
      "Master digital workplace communication via Slack chats, Zoom meetings, emails, and voice notes.",
    details:
      "Includes scripts, practice with real tools, mock meetings, and personalized feedback.",
    duration: "4 weeks",
    rating: 4.83,
    students: 690,
    price: "₹3,299",
    image: "https://images.unsplash.com/photo-1573497019414-cf4f6d2b3f00?w=500&h=300&fit=crop",
    skills: [
      "Slack/Teams communication",
      "Zoom etiquette & scripting",
      "Professional chat templates",
      "Real-time voice notes practice",
    ],
  },
  {
    id: 10,
    title: "Global English for Tech Professionals",
    description:
      "Tailored for IT/tech jobseekers: learn how to speak to clients, managers, and teams globally.",
    details:
      "Focus on tech demo presentations, Jira ticket discussions, GitHub communication, and system explanations.",
    duration: "5 weeks",
    rating: 4.88,
    students: 760,
    price: "₹4,199",
    image: "https://images.unsplash.com/photo-1590650516494-0c8e4a4ad9b8?w=500&h=300&fit=crop",
    skills: [
      "Tech demo presentation in English",
      "Explaining project workflows",
      "Code review meetings",
      "Client sync-up calls",
    ],
  },
  {
    id: 11,
    title: "Group Discussion & Public Speaking Lab",
    description:
      "Get fluent in debates, GDs, public talks, and thought-leadership content creation.",
    details:
      "Practice persuasive communication, opinion building, logical speaking, and live audience delivery.",
    duration: "4 weeks",
    rating: 4.84,
    students: 500,
    price: "₹3,199",
    image: "https://images.unsplash.com/photo-1554188248-986adbb73f5b?w=500&h=300&fit=crop",
    skills: [
      "Structured argument building",
      "Debate strategies",
      "Public speaking confidence",
      "Storytelling techniques",
    ],
  },
  {
    id: 12,
    title: "Freelance English: Client Onboarding to Project Closure",
    description:
      "Master English for freelancing: negotiation, delivery updates, and professional tone throughout.",
    details:
      "Covers Fiverr/Upwork client chats, call etiquette, delivery assurance, and review prompting.",
    duration: "3 weeks",
    rating: 4.79,
    students: 430,
    price: "₹2,899",
    image: "https://images.unsplash.com/photo-1532619675605-1e4ac2c6f63e?w=500&h=300&fit=crop",
    skills: [
      "Freelance client messaging",
      "Proposal writing",
      "Scope discussion scripts",
      "Delivery & review follow-ups",
    ],
  },
];
