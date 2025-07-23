"use client";

import {
  Brain,
  Users,
  Mic,
  Smile,
  FileText,
  MessageSquare,
  ClipboardCheck,
  Volume2,
  UserCheck,
  Bot,
  Ear,
  Group,
  Theater,
  Briefcase,
  Globe,
  Mail,
  BookOpen,
  MonitorSmartphone,
  Rocket
} from "lucide-react";

export default function PersonalityDevelopmentSection() {
  const items = [
    {
      icon: <Brain className="text-blue-600" size={32} />,
      title: "Critical Thinking",
      desc: "Develop analytical and reasoning skills for personal and professional decisions.",
    },
    {
      icon: <Users className="text-green-600" size={32} />,
      title: "Interpersonal Skills",
      desc: "Build strong relationships and enhance your emotional intelligence.",
    },
    {
      icon: <Mic className="text-purple-600" size={32} />,
      title: "Public Speaking",
      desc: "Master the art of speaking confidently in front of an audience.",
    },
    {
      icon: <Smile className="text-yellow-500" size={32} />,
      title: "Confidence Building",
      desc: "Enhance your self-esteem and become more assertive in daily interactions.",
    },
    {
      icon: <ClipboardCheck className="text-indigo-600" size={32} />,
      title: "PDCC Program",
      desc: "Comprehensive training covering personal development and communication coaching.",
    },
    {
      icon: <FileText className="text-pink-600" size={32} />,
      title: "Resume Building",
      desc: "Craft a compelling resume tailored to your career goals.",
    },
    {
      icon: <Mic className="text-purple-600" size={32} />,
      title: "Public Speaking Practice",
      desc: "Overcome stage fear and speak with impact in real scenarios.",
    },
    {
      icon: <MessageSquare className="text-blue-500" size={32} />,
      title: "Spoken English",
      desc: "Fluently communicate in English in professional and casual settings.",
    },
    {
      icon: <ClipboardCheck className="text-emerald-600" size={32} />,
      title: "Assessment Preparation",
      desc: "Prepare for interviews, tests, and group activities with guided practice.",
    },
    {
      icon: <UserCheck className="text-rose-500" size={32} />,
      title: "Interview Prep",
      desc: "Ace your job interviews with mock sessions and expert feedback.",
    },
    {
      icon: <Users className="text-orange-500" size={32} />,
      title: "Daily Practice with Mentor",
      desc: "Work closely with mentors for daily improvement and personal feedback.",
    },
    {
      icon: <Bot className="text-gray-700" size={32} />,
      title: "Daily AI Practice",
      desc: "Leverage AI tools to practice and improve your communication every day.",
    },
    {
      icon: <MessageSquare className="text-blue-600" size={32} />,
      title: "Expert Level English Communication",
      desc: "Advance to a professional level of English speaking and writing.",
    },
    {
      icon: <Ear className="text-indigo-500" size={32} />,
      title: "Listening Skills",
      desc: "Enhance your comprehension and response through active listening techniques.",
    },
    {
      icon: <Group className="text-green-500" size={32} />,
      title: "Daily Group Discussions",
      desc: "Participate in real-time group discussions to build confidence and fluency.",
    },
    {
      icon: <Theater className="text-yellow-600" size={32} />,
      title: "Role Play Discussions",
      desc: "Practice realistic scenarios through role-plays to refine your communication.",
    },

 
    {
      icon: <Briefcase className="text-blue-600" size={32} />,
      title: "Job Communication Mastery",
      desc: "Real business scenarios, interviews, meetings, and teamwork in English—build the foundation to succeed in tech and non-tech roles.",
    },
    {
      icon: <Globe className="text-emerald-600" size={32} />,
      title: "Cross-Border & Remote Work Skills",
      desc: "Modules for cross-border projects, interview clinics, remote simulations, and global career prep.",
    },
    {
      icon: <Bot className="text-purple-600" size={32} />,
      title: "AI-Powered English Fluency",
      desc: "24/7 AI practice: grammar correction, voice labs, dashboards. Personalized tracking for interviews and presentations.",
    },
    {
      icon: <Mic className="text-pink-600" size={32} />,
      title: "Roleplay & Voice Labs with AI",
      desc: "Mock interviews, voice scoring, and personalized learning with AI tools.",
    },
    {
      icon: <Mail className="text-indigo-600" size={32} />,
      title: "Business Writing & Email Skills",
      desc: "Write impactful emails, reports, and global documents. Learn through workshops, error analysis, and digital portfolios.",
    },
    {
      icon: <MonitorSmartphone className="text-green-600" size={32} />,
      title: "Digital Productivity (in English)",
      desc: "Excel, Docs, slides—communicate insights clearly in English. Get project-based, feedback-rich practice.",
    },
    {
      icon: <Rocket className="text-red-600" size={32} />,
      title: "Freelancing & Entrepreneurial English",
      desc: "Pitch, sell, and manage clients using fluent English for your freelance or startup journey.",
    },
  ];

  return (
    <section className="py-16 bg-white px-6">
      <div className="max-w-6xl mx-auto">
  <h2 className="text-3xl md:text-4xl font-bold flex justify-center items-center gap-2 text-black mb-3">
  What We Offer for Your Career Growth
</h2>
<p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
  From core communication and personality development to job readiness, AI fluency, and business skills—our program prepares you for global success in any industry.
</p>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:shadow-md transition-all"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
