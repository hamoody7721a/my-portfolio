export const portfolioData = {
  profile: {
    name: {
      ar: "محمد عبد السلام غصن",
      en: "Mohammad Abdulsalam Ghusen",
    },
    roles: {
      ar: [
        "مطور ويب متكامل ومستقل (Full-Stack)",
        "مطور React.js و Next.js و Vite",
        "مؤسس وكالة جوبيتير (Jupiter Agency)",
      ],
      en: [
        "Full-Stack Web Developer",
        "React.js, Next.js & Freelance Developer",
        "Founder of Jupiter Agency",
      ],
    },
    location: {
      ar: "سوريا",
      en: "Syria",
    },
    phone: "+963 987 415 935",
    email: "mhammdghsn@gmail.com",
    github: "https://github.com/hamoody7721a",
    linkedin: "https://www.linkedin.com/in/mohamad-ghosn-276a80439/",
    portfolioUrl: "https://my-portfolio-rn7.pages.dev",
    summary: {
      ar: "مطور ويب متكامل (Full-Stack) حاصل على دبلوم تقاني في علوم الحاسوب (TIC) من الجامعة الافتراضية السورية (SVU - خريج 2024)، ويدرس حالياً بكالوريوس العلوم في علوم الحاسوب (BCS) في جامعة الشعب الأمريكية. متخصص في بناء مواقع وتطبيقات ويب متكاملة وعصرية باستخدام HTML5 و CSS3 و JavaScript (ES6+) و React.js و Next.js مع Vite، إلى جانب تطوير الواجهات الخلفية بـ PHP وإدارة قواعد البيانات (MySQL, SQL Server) وربط الـ APIs ومسارات الطلب عبر WhatsApp، ومؤسس وكالة جوبيتير (Jupiter Agency).",
      en: "Detail-oriented Full-Stack Web Developer holding a Technical Diploma in Computer Science (TIC) from the Syrian Virtual University (SVU, graduated 2024) and currently pursuing a Bachelor of Science in Computer Science (BCS) at University of the People. Experienced in building responsive, full-stack web applications using HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, and Vite, paired with PHP back-end development, relational databases (MySQL, SQL Server), REST/third-party APIs, and WhatsApp order workflows, as well as Freelance Developer and Founder of Jupiter Agency.",
    },
    education: {
      degree: {
        ar: "بكالوريوس العلوم في علوم الحاسوب (BCS) — قيد الدراسة / دبلوم تقاني في علوم الحاسوب (TIC)",
        en: "B.S. in Computer Science (BCS) — In Progress / Technical Diploma in Computer Science (TIC)",
      },
      institution: {
        ar: "جامعة الشعب الأمريكية (UoPeople) — الجامعة الافتراضية السورية (SVU — 2024)",
        en: "University of the People (UoPeople) — Syrian Virtual University (SVU — 2024)",
      },
      coursework: {
        ar: [
          "تطوير تطبيقات الويب",
          "إدارة قواعد البيانات (MySQL, SQL Server)",
          "هندسة البرمجيات",
          "أنظمة التشغيل",
          "شبكات الحاسوب",
        ],
        en: [
          "Web Application Development",
          "Database Administration (MySQL, SQL Server)",
          "Software Engineering",
          "Operating Systems",
          "Computer Networks",
        ],
      },
    },
    certifications: [
      {
        title: {
          ar: "شهادة تطوير وإدارة مواقع ووردبريس (WordPress)",
          en: "WordPress Web Development & Management Certification",
        },
        issuer: { ar: "شهادة مهنية معتمدة", en: "Certified Credential" },
      },
      {
        title: {
          ar: "تخصص الأمن السيبراني (5 دورات تدريبية)",
          en: "Cybersecurity Specialization (5-Course Track)",
        },
        issuer: { ar: "منصة إدراك (2023 - 2024)", en: "Edraak Platform (2023 - 2024)" },
      },
      {
        title: {
          ar: "مبادئ وأساسيات الشبكات",
          en: "Introduction to Networking",
        },
        issuer: { ar: "منصة إدراك (سبتمبر 2024)", en: "Edraak Platform (September 2024)" },
      },
      {
        title: {
          ar: "أساسيات تجربة تصميم المستخدم (UX)",
          en: "User Experience (UX) Design Fundamentals",
        },
        issuer: { ar: "منصة إدراك (يناير 2024)", en: "Edraak Platform (January 2024)" },
      },
    ],
  },

  skills: [
    {
      category: {
        ar: "الواجهات الأمامية وتجربة المستخدم",
        en: "Front-End & UI/UX",
      },
      items: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "React.js, Next.js & Vite",
        "Responsive Web Design & UI/UX",
        "Component-Based Architecture",
      ],
    },
    {
      category: {
        ar: "البرمجة الخلفية والتكامل والـ APIs",
        en: "Back-End & Integration",
      },
      items: [
        "PHP & REST APIs",
        "Next.js Full-Stack & Third-Party APIs",
        "WhatsApp Order & Booking Flows",
      ],
    },
    {
      category: {
        ar: "قواعد البيانات",
        en: "Databases",
      },
      items: ["MySQL", "SQL Server"],
    },
    {
      category: {
        ar: "إدارة النسخ والنشر والاستضافة",
        en: "Version Control & Hosting",
      },
      items: ["Git & GitHub", "Cloudflare Pages", "Web Hosting & Deployment"],
    },
    {
      category: {
        ar: "إدارة المحتوى والأنظمة والشبكات والأمن",
        en: "CMS, Systems, Networking & Security",
      },
      items: [
        "WordPress",
        "Windows & Windows Server",
        "Kali Linux",
        "Networking Fundamentals",
        "Cybersecurity",
      ],
    },
  ],

  projects: [
    {
      id: "jupiter-agency",
      title: {
        ar: "موقع وكالة جوبيتير (Jupiter Agency)",
        en: "Jupiter Agency Website",
      },
      description: {
        ar: "موقع تعريفي لوكالة رقمية يعرض خدمات تطوير الويب وحلول الحجز والطلبات التجارية.",
        en: "Digital agency showcase presenting web design, booking solutions, and commercial web services.",
      },
      stack: ["React", "Next.js", "Vite", "Responsive UI"],
      link: "https://jupiter-agency.pages.dev",
    },
    {
      id: "personal-portfolio",
      title: {
        ar: "البورتفوليو الشخصي للمطور",
        en: "Personal Developer Portfolio",
      },
      description: {
        ar: "معرض أعمال شخصي لعرض المشاريع المنفذة والروابط الحية والمهارات البرمجية.",
        en: "Personal developer portfolio highlighting full-stack builds, UI work, and live web deployments.",
      },
      stack: ["React", "Vite", "Three.js 3D", "UI/UX"],
      link: "https://my-portfolio-rn7.pages.dev",
    },
    {
      id: "crunchy-bites",
      title: {
        ar: "تطبيق طلبات المطاعم — Crunchy Bites",
        en: "Restaurant Ordering Web App — Crunchy Bites",
      },
      description: {
        ar: "تطبيق ويب مبني بـ React و Vite يضم سلة تفاعلية، وإرسال الطلبات مباشرة عبر WhatsApp، وإدارة القوائم.",
        en: "Built with React and Vite featuring an interactive cart, direct WhatsApp order flow, and menu administration.",
      },
      stack: ["React", "Vite", "WhatsApp Flow"],
      link: "https://crunchy-bites.pages.dev",
    },
    {
      id: "rasha-chic",
      title: {
        ar: "متجر أزياء — Rasha Chic",
        en: "Rasha Chic — Fashion Storefront",
      },
      description: {
        ar: "واجهة متجر أزياء وموضة متجاوبة تركز على وضوح العرض البصري وسهولة التصفح عبر الجوال.",
        en: "Responsive fashion and apparel storefront focused on clean visual presentation and mobile usability.",
      },
      stack: ["HTML5", "CSS3", "Responsive Design"],
      link: "https://rasha-chic.pages.dev",
    },
    {
      id: "shoes-store",
      title: {
        ar: "متجر الأحذية — Shoes Storefront",
        en: "Shoes Storefront",
      },
      description: {
        ar: "واجهة متجر أحذية عصرية مصممة للتصفح السلس على مختلف الأجهزة وعرض المنتجات بوضوح.",
        en: "Modern footwear storefront designed for multi-device browsing and clear product presentation.",
      },
      stack: ["Front-End", "UI/UX", "Responsive"],
      link: "https://shoes-store-9p7.pages.dev",
    },
    {
      id: "mermaid-dental",
      title: {
        ar: "عيادة ميرميد لطب الأسنان — Mermaid Dental",
        en: "Mermaid Dental Clinic",
      },
      description: {
        ar: "موقع تعريفي لعيادة أسنان يبرز الخدمات الطبية وتجربة تصفح مريحة للمراجعين.",
        en: "Dental clinic web experience tailored to service presentation and patient-friendly navigation.",
      },
      stack: ["React", "UI/UX", "Web Design"],
      link: "https://mermaid-dental-chf.pages.dev",
    },
    {
      id: "football-playground",
      title: {
        ar: "منصة حجز ملاعب كرة القدم",
        en: "Football Playground Booking Site",
      },
      description: {
        ar: "منصة ويب لملاعب كرة القدم توضح المواعيد والخدمات وتدعم الوصول السريع من الهاتف.",
        en: "Sports pitch web presence built for clear schedule visibility and mobile access.",
      },
      stack: ["Web App", "Booking UI", "Mobile First"],
      link: "https://football-playgroundkuwait.pages.dev",
    },
    {
      id: "syria-tic-store",
      title: {
        ar: "متجر سوريا للتكنولوجيا — Syria TIC Store",
        en: "Syria TIC Electronics Store",
      },
      description: {
        ar: "متجر إلكتروني للأجهزة والمعدات التقنية مبني بـ PHP مع لوحة إدارة للمنتجات والمخزون.",
        en: "Electronics store interface built with PHP and an administrative panel for product and inventory management.",
      },
      stack: ["PHP", "MySQL", "Admin Panel"],
      link: "https://syria-tic.rf.gd",
    },
  ],
}