interface BlogSection {
  heading: string;
  description: string;
  list: React.ReactNode[];
}

interface Blog {
  id: number;
  title: string;
  image: string;
  description: React.ReactNode[];
  sections: BlogSection[];
  faq: { question: string, answer: string }[];
  relatedBlogs: { image: string, title: string, description: string }[];
}

export const blogData: Blog[] = [
  {
    id: 11,
    title: "Know It All About Studying Public Health in Australia",
    image: "blog-images/Australia2.jpg",
    description: [
      "Australia ranks among the top 10 countries globally for health outcomes. The country’s public health programs are designed to address both local and global health challenges, making it an ideal place for students interested in epidemiology, health policy, and health promotion.",
      "With a strong focus on innovative research and practical experience, studying public health in Australia allows students to gain valuable insights into some of the world’s most pressing health issues, all while enjoying a diverse and dynamic cultural experience."
    ],
    sections: [
      {
        heading: "Top Universities in Australia for Public Health",
        description: "Here are some of the top universities in Australia that offer excellent opportunities for international students in Public Health:",
        list: [
          "University of Melbourne",
          "University of Sydney",
          "University of Queensland",
          "Australian National University (ANU)",
          "University of New South Wales (UNSW Sydney)",
          "Monash University",
          "University of Western Australia (UWA)",
          "Deakin University",
          "University of Technology Sydney (UTS)",
          "Griffith University"
        ]
      },
      {
        heading: "Australia Student Visa Requirements",
        description: "International students wishing to study in Australia need to apply for a student visa. The process involves proving that you have been accepted into a recognized public health program, demonstrating sufficient financial resources to cover tuition and living expenses, and meeting health and character requirements. The Australia student visa also allows you to work part-time during the semester, giving you the opportunity to support yourself while studying.",
        list: []
      },
      {
        heading: "Cost of Studying Public Health in Australia",
        description: "The tuition fees for studying in Australia for Public Health courses vary depending on the program and university. On average, international students can expect to pay:",
        list: [
          "AUD 25,000 to AUD 45,000 per year for undergraduate degrees",
          "AUD 30,000 to AUD 50,000 per year for Master's programs",
          "Living expenses typically range from AUD 1,800 to AUD 3,500 per month"
        ]
      },
      {
        heading: "Job Opportunities After Studying Public Health in Australia",
        description: "There are a variety of jobs available in public health once you graduate. Some of these include:",
        list: [
          "Public Health Analyst",
          "Epidemiologist",
          "Health Policy Advisor",
          "Research Scientist (Public Health)",
          "Environmental Health Officer",
          "Global Health Consultant",
          "Public Health Educator"
        ]
      }
    ],
    faq: [
      {
        question: "What are the benefits of studying public health in Australia?",
        answer: "Studying public health in Australia provides access to top universities in the world and the opportunity to learn from experts in fields like epidemiology, health policy, and health promotion."
      },
      {
        question: "How much does it cost to study public health in Australia?",
        answer: "Tuition ranges from AUD 25,000 to AUD 50,000 per year, with living costs between AUD 1,800 and AUD 3,500 per month, depending on the city."
      },
      {
        question: "What career opportunities are available after studying public health in Australia?",
        answer: "Graduates can pursue job opportunities in Australia as public health analysts, epidemiologists, policy advisors, health educators, and more in various global health roles."
      },
      {
        question: "What are the student visa requirements in Australia?",
        answer: "Students must show proof of enrollment, financial stability, and meet health and character requirements. Part-time work is also allowed for up to 20 hours per week during the semester."
      },
      {
        question: "Which Australian universities offer public health programs?",
        answer: "Top universities in Australia for Public Health include the University of Melbourne, University of Sydney, University of Queensland, and Monash University."
      }
    ],
    relatedBlogs: []
  }
];
