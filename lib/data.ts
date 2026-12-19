export interface PageMetadataConfig {
  title: string;
  description: string;
  canonical: string;
  changeFrequency?:
  | "always"
  | "hourly"
  | "daily"
  | "weekly"
  | "monthly"
  | "yearly"
  | "never";
  priority?: number;
}

export const SITE_METADATA = {
  baseUrl: "https://www.suryabdc.com.np",
  siteName: "Surya Business Development Center",
  defaultTitle: "Surya Business Development Center (SBDC) - Birgunj, Nepal",
  titleTemplate: "%s | Surya BDC",
  defaultDescription:
    "Supporting entrepreneurs, enterprises, and institutions in Nepal through business development, advisory, training, and enterprise facilitation.",
  ogImage: "/logos/SuryaBDC-banner.png",
};

export const SCHEMA_ORGANIZATION = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": "https://www.suryabdc.com.np/#organization",
      name: "Surya Business Development Center Pvt. Ltd.",
      alternateName: ["SBDC", "Surya BDC", "Surya Business Development Center"],
      legalName: "Surya Business Development Center Pvt. Ltd.",
      url: "https://www.suryabdc.com.np",
      logo: {
        "@type": "ImageObject",
        "@id": "https://www.suryabdc.com.np/#logo",
        url: "https://www.suryabdc.com.np/logos/SuryaBDC-logo.png",
        caption: "Surya Business Development Center (SBDC) Logo",
      },
      image: "https://www.suryabdc.com.np/logos/SuryaBDC-banner.png",
      description:
        "Official corporate portal of Surya Business Development Center Pvt. Ltd. (SBDC). Supporting entrepreneurs, enterprises, institutions, and development organizations through practical business solutions, research, training, and enterprise development.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Birgunj",
        addressLocality: "Birgunj",
        addressRegion: "Madhesh Province",
        postalCode: "44300",
        addressCountry: "NP",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: "27.008583",
        longitude: "84.882222",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+977-9700024495",
          contactType: "customer support",
          email: "suryabusinessdc@gmail.com",
          areaServed: "NP",
          availableLanguage: ["English", "Nepali"],
        },
      ],
      sameAs: [
        "https://facebook.com/suryabdc",
        "https://linkedin.com/company/suryabdc",
        "https://instagram.com/suryabdc",
        "https://youtube.com/@suryabdc",
      ],
      founder: [
        {
          "@type": "Person",
          name: "Atul Raut",
          jobTitle: "Founder & Director",
        },
      ],
      employee: [
        {
          "@type": "Person",
          name: "Minakshi Nanda",
          jobTitle: "Head of Operations & Business Development",
        },
        {
          "@type": "Person",
          name: "Rohit Srivastava",
          jobTitle: "CTO – Head of Technology and Digital Operations",
        },
      ],
      knowsAbout: [
        "Business Development & Advisory",
        "Enterprise Development & Incubation",
        "MSME & SME Capacity Building",
        "Market Linkages & Trade Networks",
        "Access to Finance Facilitation",
        "Digital Transformation & Tech Enablement",
        "Birgunj, Parsa, Madhesh Province, Nepal",
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
          ],
          opens: "09:00",
          closes: "17:00",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.suryabdc.com.np/#website",
      url: "https://www.suryabdc.com.np",
      name: "Surya Business Development Center",
      description:
        "Official corporate portal of Surya Business Development Center Pvt. Ltd. (SBDC).",
      publisher: {
        "@id": "https://www.suryabdc.com.np/#organization",
      },
      inLanguage: "en-US",
    },
  ],
};

export const PAGE_METADATA: Record<string, PageMetadataConfig> = {
  home: {
    title: "Surya Business Development Center (SBDC) - Birgunj, Nepal",
    description:
      "Supporting entrepreneurs, enterprises, and institutions in Nepal through business development, advisory, training, and enterprise facilitation.",
    canonical: "/",
    changeFrequency: "weekly",
    priority: 1.0,
  },
  about: {
    title: "About Us",
    description:
      "Learn about SBDC's mission, vision, 6-stage approach, Why SBDC pillars, and leadership team facilitating business growth across Nepal.",
    canonical: "/about",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  services: {
    title: "What We Do & Services",
    description:
      "Explore SBDC's 5 core pillars: Business Support & Advisory, Training & Capacity Building, Market Linkage, Access to Finance, and Technology Enablement.",
    canonical: "/services",
    changeFrequency: "weekly",
    priority: 0.9,
  },
  submitRequirement: {
    title: "Submit Business Requirement",
    description:
      "Submit your enterprise support, capacity building, or business facilitation requirement to Surya Business Development Center (SBDC).",
    canonical: "/submit-requirement",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  projects: {
    title: "Projects & Case Studies",
    description:
      "Explore case studies, grassroots initiatives, and enterprise development projects facilitated by Surya Business Development Center across Nepal.",
    canonical: "/projects",
    changeFrequency: "weekly",
    priority: 0.7,
  },
  activities: {
    title: "Activities & Events",
    description:
      "Explore our recent workshops, training seminars, networking forums, and enterprise development activities across Nepal.",
    canonical: "/activities",
    changeFrequency: "weekly",
    priority: 0.7,
  },
  impact: {
    title: "Impact & Stories",
    description:
      "Discover the measurable outcomes, beneficiary stories, and enterprise impact facilitated by SBDC across Nepal.",
    canonical: "/impact",
    changeFrequency: "monthly",
    priority: 0.7,
  },
  gallery: {
    title: "Photo Gallery",
    description:
      "Visual archive and moments from Surya Business Development Center workshops, enterprise training sessions, institutional forums, and fieldwork.",
    canonical: "/gallery",
    changeFrequency: "monthly",
    priority: 0.6,
  },
  contact: {
    title: "Contact Us",
    description:
      "Get in touch with Surya Business Development Center Pvt. Ltd. (SBDC) in Birgunj, Parsa, Nepal. Send inquiries, connect via WhatsApp, or visit our office.",
    canonical: "/contact",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  disclaimer: {
    title: "Facilitation & Financial Disclaimer",
    description:
      "Official legal and operating disclaimer regarding SBDC's role as an independent business facilitator, advisory firm, and capacity builder.",
    canonical: "/disclaimer",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  privacyPolicy: {
    title: "Privacy Policy",
    description:
      "Official Privacy Policy and data governance principles for Surya Business Development Center Pvt. Ltd.",
    canonical: "/privacy-policy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  termsOfService: {
    title: "Terms of Use",
    description:
      "Terms and conditions of website use for Surya Business Development Center Pvt. Ltd.",
    canonical: "/terms-of-service",
    changeFrequency: "yearly",
    priority: 0.3,
  },
};

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  iconName: string;
  badge?: string;
  benefits: string[];
  targetAudience: string[];
  howWeHelp: string[];
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  fullDescription?: string;
  location: string;
  year: string;
  category: string;
  beneficiariesCount: string;
  partner: string;
  image: string;
  status: "Active" | "Completed" | "Ongoing";
  outcomes: string[];
}

export interface ActivityItem {
  id: string;
  title: string;
  date: string;
  location: string;
  type: "Workshop" | "Training" | "Seminar" | "Networking" | "Field Visit";
  participants: number;
  description: string;
  image: string;
  keyOutcomes: string[];
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  avatar: string;
  program: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  expertise: string[];
}

export interface GallerySlide {
  imageUrl: string;
  title: string;
  description: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  category: "Training" | "Field Work" | "Events";
  date: string;
  location: string;
  coverImage: string;
  caption: string;
  photos: GallerySlide[];
}

export const IMPACT_STATS: StatItem[] = [
  { value: "100+", label: "Entrepreneurs Reached", icon: "Users" },
  { value: "8+", label: "Training Programs Conducted", icon: "GraduationCap" },
  { value: "10+", label: "Businesses Supported", icon: "Briefcase" },
  { value: "7+", label: "Institutional Partnerships", icon: "Handshake" },
  { value: "5+", label: "Development Initiatives", icon: "TrendingUp" },
];

export const SERVICE_AREAS: string[] = [
  "Business Development",
  "Research & Surveys",
  "Enterprise Development",
  "Entrepreneurship",
  "Training & Capacity Building",
  "Feasibility Studies",
  "Business Plans",
  "Project Support",
  "Business Networking",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "business-development-consulting",
    title: "Business Development & Consulting",
    shortDesc:
      "Business strategy and advisory, business planning, enterprise development, growth support and opportunity identification.",
    description:
      "SBDC provides dedicated advisory and strategic consulting to help emerging startups and established enterprises navigate complex markets, scale sustainably, and unlock new operational opportunities.",
    iconName: "TrendingUp",
    benefits: [
      "Strategic roadmap formulation & market opportunity mapping",
      "Enterprise development and operational re-engineering",
      "Sound business planning & ongoing growth advisory",
    ],
    targetAudience: [
      "Emerging & growth-stage enterprises",
      "Family businesses formalizing operations",
      "Institutions & development bodies",
    ],
    howWeHelp: [
      "Conduct in-depth business diagnostic assessments",
      "Formulate tailored, practical growth strategies",
      "Support continuous implementation and advisory check-ins",
    ],
  },
  {
    id: "research-surveys",
    title: "Research & Surveys",
    shortDesc:
      "Market and enterprise surveys, field data collection, business research, respondent interviews, documentation and reporting.",
    description:
      "Equipped with deep ground-level reach across Birgunj and Madhesh Province, our specialist field research team executes rigorous baseline, midline, and market surveys with high data integrity.",
    iconName: "Search",
    benefits: [
      "Accurate ground-level market intelligence and sector insights",
      "Rigorous qualitative and quantitative field data collection",
      "Actionable reporting, documentation, and stakeholder analysis",
    ],
    targetAudience: [
      "Development agencies & INGOs/NGOs",
      "Industry associations & chambers of commerce",
      "Commercial enterprises planning market entry",
    ],
    howWeHelp: [
      "Survey design, questionnaire drafting & sample framing",
      "Trained local enumerators for direct respondent interviews",
      "Comprehensive data synthesis, analysis, and formal reporting",
    ],
  },
  {
    id: "entrepreneurship-training",
    title: "Entrepreneurship & Training",
    shortDesc:
      "Entrepreneurship development, startup orientation, skills development, capacity building and Training of Trainers (ToT).",
    description:
      "Empowering founders, aspiring youth, and organizational teams through practical masterclasses, startup bootcamps, and structured capacity-building curriculums.",
    iconName: "GraduationCap",
    benefits: [
      "Certified Training of Trainers (ToT) masterclasses",
      "Practical startup orientation & venture launch frameworks",
      "Targeted capacity building for entrepreneurs & professionals",
    ],
    targetAudience: [
      "First-time entrepreneurs and youth innovators",
      "Community leaders, field facilitators & trainers",
      "Micro and small enterprise owners",
    ],
    howWeHelp: [
      "Structured entrepreneurship bootcamps & modular workshops",
      "Customized curriculum design adapted to local business context",
      "Post-training mentorship and implementation support",
    ],
  },
  {
    id: "business-planning-project-support",
    title: "Business Planning & Project Support",
    shortDesc:
      "Feasibility studies, business plans, project reports, market assessment and project documentation.",
    description:
      "We prepare bankable business plans, detailed project reports (DPR), and commercial feasibility assessments that satisfy institutional criteria and support execution.",
    iconName: "FileCheck",
    benefits: [
      "Thorough financial feasibility and viability assessments",
      "Investor-grade and bank-ready business plans",
      "Comprehensive project documentation and compliance dossiers",
    ],
    targetAudience: [
      "SMEs applying for institutional financing or grants",
      "Investors evaluating project viability in Madhesh",
      "Institutions requiring structured project proposals",
    ],
    howWeHelp: [
      "Technical, commercial, and financial viability appraisal",
      "Drafting detailed project reports and operational models",
      "Guidance on regulatory adherence and institutional submission",
    ],
  },
  {
    id: "events-business-networking",
    title: "Events & Business Networking",
    shortDesc:
      "Workshops, conferences, seminars, business meets, exhibitions, trade fairs, networking programs and event management.",
    description:
      "Bridging the gap between entrepreneurs, industry associations, policy stakeholders, and market buyers through high-impact networking events and commercial exhibitions.",
    iconName: "Users",
    benefits: [
      "Direct exposure to B2B buyers, distributors, and partners",
      "High-level conferences, industry roundtables, and seminars",
      "Professional turnkey event management and facilitation",
    ],
    targetAudience: [
      "Business associations and trade chambers",
      "Enterprises seeking new distribution channels",
      "Public-private development stakeholders",
    ],
    howWeHelp: [
      "Concept development, stakeholder mobilization & logistics",
      "Structured B2B buyer-seller matchmaking sessions",
      "Post-event outcomes tracking and partnership facilitation",
    ],
  },
];

export const PROCESS_STEPS: StepItem[] = [
  {
    step: "01",
    title: "UNDERSTAND",
    description: "Understand requirements and ground realities.",
    iconName: "Search",
  },
  {
    step: "02",
    title: "ASSESS",
    description:
      "Collect information and identify challenges and opportunities.",
    iconName: "ClipboardCheck",
  },
  {
    step: "03",
    title: "PLAN",
    description: "Develop practical and achievable solutions.",
    iconName: "FileText",
  },
  {
    step: "04",
    title: "IMPLEMENT",
    description: "Work with stakeholders to deliver agreed activities.",
    iconName: "Briefcase",
  },
  {
    step: "05",
    title: "DOCUMENT",
    description: "Maintain proper records and reporting.",
    iconName: "FileCheck",
  },
  {
    step: "06",
    title: "IMPROVE",
    description: "Learn from results and continuously improve.",
    iconName: "TrendingUp",
  },
];

export const WHY_SBDC = [
  {
    title: "Local Expertise",
    description:
      "Strong understanding of the Birgunj and Madhesh business environment.",
    iconName: "MapPin",
  },
  {
    title: "Professional Approach",
    description: "Structured, accountable and client-focused execution.",
    iconName: "ShieldCheck",
  },
  {
    title: "Field Experience",
    description:
      "Practical experience in surveys, research and enterprise-related activities.",
    iconName: "FolderCheck",
  },
  {
    title: "Business Focused",
    description: "Solutions designed around real business needs.",
    iconName: "Target",
  },
  {
    title: "Collaborative",
    description:
      "Close coordination with clients, stakeholders and project partners.",
    iconName: "Users",
  },
];

export const OUR_COMMITMENT =
  "We are committed to delivering reliable, practical and result-oriented services with professionalism, integrity and accountability.";

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "chitwan-investment-readiness-tot",
    title: "Investment Readiness Training of Trainers (ToT)",
    description:
      "SBDC participated in a 3-day Investment Readiness ToT under the ACUMEN – Helvetas Nepal initiative in Chitwan to strengthen enterprise advisory and investor readiness.",
    fullDescription:
      "From 1 to 3 November 2026, SBDC's founder Atul Kumar participated as an Enterprise Service Provider (ESP) in the Investment Readiness Training of Trainers (ToT) held at CMT Resort, Bharatpur, Chitwan, under the ACUMEN – Helvetas Nepal initiative. Alongside enterprise-development participants from Birgunj, Nijgadh, Lalbandi, and Hariwan, the programme focused on assessing enterprise investment readiness, identifying improvement areas, and structuring bankable business and investment proposals. SBDC will apply these frameworks in its advisory work with entrepreneurs across Madhesh Province.",
    location: "Bharatpur, Chitwan",
    year: "Nov 2026",
    category: "Entrepreneurship & Training",
    beneficiariesCount: "Enterprise Service Providers",
    partner: "ACUMEN – Helvetas Nepal",
    image:
      "/images/activities/2026-11_chitwan-tot_hall-group-photo-cmt-resort.jpg",
    status: "Completed",
    outcomes: [
      "Strengthened structured investment-readiness assessment capabilities",
      "Enhanced proposal framing for banks and impact investors",
      "Coordinated ESP group participation from Madhesh Province",
    ],
  },
  {
    id: "jaipur-biopaint-training-knhpi",
    title: "Khadi Prakritik (Bio) Paint Training at KNHPI",
    description:
      "SBDC's founder completed a week-long hands-on technical training on producing eco-friendly cow-dung bio-paint at KNHPI, Jaipur, supported by Helvetas Nepal.",
    fullDescription:
      "From 11 to 16 October 2026, SBDC's founder Atul Kumar attended a hands-on training on Khadi Prakritik (bio) paint made from cow dung at the Kumarappa National Handmade Paper Institute (KNHPI) in Jaipur, Rajasthan, India, with support from Helvetas Nepal's InElam Project. As one of two participants from Nepal, he completed theoretical and pilot-plant sessions covering raw material cleaning, eco-friendly bleaching, distemper and emulsion production, and technology transfer pathways, identifying new green-enterprise opportunities for local dairy and cow-shelter ecosystems.",
    location: "KNHPI, Jaipur, India",
    year: "Oct 2026",
    category: "Entrepreneurship & Training",
    beneficiariesCount: "Green Enterprise Study",
    partner: "Helvetas Nepal (InElam) / KNHPI",
    image:
      "/images/activities/2026-10_jaipur-biopaint_certificate-award-knhpi.jpg",
    status: "Completed",
    outcomes: [
      "Hands-on pilot plant exposure from raw material prep to finished paint",
      "Established technical liaison with KNHPI for future advisory support",
      "Mapped local feasibility and trial roadmap for Madhesh Province",
    ],
  },
  {
    id: "kathmandu-biopaint-national-dialogue",
    title: "National Dialogue: The Bio Paint Story & Way Forward",
    description:
      "SBDC attended Helvetas Nepal's InElam Project national dialogue in Kathmandu and coordinated the Birgunj delegation on lead-free green enterprise models.",
    fullDescription:
      "On 18 September 2026, SBDC's founder Atul Kumar participated in Helvetas Nepal's InElam Project National Dissemination and Dialogue 'The Sharing of the Bio Paint's Story' at Square Hotel, Pulchowk, Kathmandu, and coordinated travel and logistics for a delegation from Birgunj. The dialogue brought together researchers, health professionals, financial institutions, entrepreneurs, and government representatives to examine lead-free bio-paint viability, environmental health, and policy support—strengthening institutional linkages for SBDC's SYOB/GED facilitation work in Birgunj.",
    location: "Pulchowk, Kathmandu",
    year: "Sept 2026",
    category: "Events & Networking",
    beneficiariesCount: "Birgunj Delegation",
    partner: "Helvetas Nepal (InElam Project)",
    image:
      "/images/activities/2026-09_kathmandu-biopaint_birgunj-delegation-stage.jpg",
    status: "Completed",
    outcomes: [
      "Coordinated multi-stakeholder delegation participation from Birgunj",
      "Engaged with national researchers, BFIs, and policy stakeholders",
      "Applied green enterprise insights to local SYOB/GED facilitation",
    ],
  },
  {
    id: "diktel-khotang-area-potential-survey",
    title: "Area Potential Survey (APS) in Diktel, Khotang",
    description:
      "SBDC's founder joined a four-member survey team in Diktel Rupakot Majhuwagadhi Municipality to assess local green enterprise and circular economy potential.",
    fullDescription:
      "In September 2026, SBDC's founder Atul Kumar joined a four-member survey team conducting an Area Potential Survey (APS) in Diktel Rupakot Majhuwagadhi Municipality, Khotang, Koshi Province. Carried out as a joint initiative of the Environment and Biodiversity Division (Ministry of Forests and Environment), InElam / Helvetas Nepal, the municipality, and Kushal Business Consultancy and Training Centre Pvt. Ltd., the field assessment combined municipal record reviews, key informant interviews, focus group discussions, and field observations using the InElam Circular Economy Assessment Framework.",
    location: "Diktel, Khotang (Koshi Province)",
    year: "Sept 2026",
    category: "Research & Surveys",
    beneficiariesCount: "Municipal Stakeholders",
    partner: "InElam / Helvetas & Kushal Consultancy",
    image:
      "/images/activities/2026-09_diktel-khotang-aps_khotang-udhyami-kosheli-ghar-team.jpg",
    status: "Completed",
    outcomes: [
      "Contributed technical and business assessment across field sites",
      "Conducted stakeholder interviews and community focus group discussions",
      "Evaluated circular economy opportunities using the InElam framework",
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    quote:
      "SBDC connected us with a training program and institutional support that completely transformed our business. Today, we are more confident, organized, and growing steadily.",
    name: "Anita Shrestha",
    role: "Founder",
    organization: "Green Pleasure Foods",
    avatar:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&q=80",
    program: "Women Entrepreneurship Development",
  },
  {
    id: "2",
    quote:
      "As a first-time founder, navigating business registration, financial statements, and external opportunity calls was daunting. SBDC guided us step-by-step with tremendous empathy.",
    name: "Dipendra Thapa",
    role: "Co-Founder",
    organization: "Himalayan Agro Biotech",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    program: "SME Capacity Building",
  },
  {
    id: "3",
    quote:
      "The market linkages facilitated by SBDC opened doors to buyers in Kathmandu that we could never have reached on our own. Their commitment to enterprise growth is genuine.",
    name: "Bishnu Maya Gurung",
    role: "Managing Director",
    organization: "Pokhara Artisanal Weaves",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    program: "Market Access & Linkage",
  },
];

export const TEAM_MEMBERS: TeamMemberItem[] = [
  {
    id: "atul-raut",
    name: "Atul Raut",
    role: "Founder & Director",
    bio: "Leading enterprise advisory, strategic partnerships, market linkages, and institutional growth initiatives for emerging ventures and established enterprises across Nepal.",
    image: "/images/atul-raut.png",
    expertise: [
      "Strategic Leadership",
      "Business Advisory",
      "Enterprise Growth",
      "Market Linkages",
    ],
  },
  {
    id: "minakshi-nanda",
    name: "Minakshi Nanda",
    role: "Head of Operations & Business Development",
    bio: "Directing organizational operations, program execution, stakeholder engagement, and business development initiatives to deliver measurable enterprise impact.",
    image: "/images/minakshi-nanda.png",
    expertise: [
      "Operations Management",
      "Business Development",
      "Program Execution",
      "Institutional Relations",
    ],
  },
  {
    id: "rohit-srivastava",
    name: "Rohit Srivastava",
    role: "CTO – Head of Technology and Digital Operations",
    bio: "Architecting digital infrastructure, technology strategy, system design, and scalable workflow automation to drive seamless business and client operations.",
    image: "/images/rohit-srivastava.png",
    expertise: [
      "Technology Strategy",
      "Systems Architecture",
      "Digital Transformation",
      "Workflow Automation",
    ],
  },
];

export const PARTNER_LOGOS = [
  {
    name: "Helvetas Nepal",
    logoText: "HELVETAS",
    subtitle: "Enterprise Development Partner",
  },
  {
    name: "NADA Madhesh Pradesh",
    logoText: "NADA Madhesh",
    subtitle: "Survey & Research Client",
  },
  {
    name: "Business Associations",
    logoText: "Chambers",
    subtitle: "Madhesh Business Network",
  },
  {
    name: "Development Partners",
    logoText: "Dev Partners",
    subtitle: "Institutions & INGOs",
  },
  {
    name: "Financial Institutions",
    logoText: "BFIs",
    subtitle: "Enterprise Financing",
  },
  {
    name: "Enterprise Communities",
    logoText: "MSMEs",
    subtitle: "Regional Innovators",
  },
];

export const PROGRAM_TYPES = [
  {
    title: "Government Schemes",
    description:
      "Access to national and local government programs, subsidized enterprise credit facilities, and fiscal incentives.",
    image: "/images/nepal-government-emblem.svg",
  },
  {
    title: "Funding Opportunities",
    description:
      "Grants, equity funds, and financial support from NGOs, INGOs, and bilateral development partners.",
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Training Programs",
    description:
      "Skill development, business management, digital literacy, and technical capacity building for founders.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Technical Assistance",
    description:
      "Expert consulting support to improve production systems, quality standards, packaging, and digital tools.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Market Linkages",
    description:
      "Connecting local producers with commercial buyers, institutional supply contracts, and export pathways.",
    image:
      "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Incubation & Mentorship",
    description:
      "Structured incubation guidance, pitch refinement, and executive mentorship for early-stage innovators.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
  },
];

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: "album-birgunj-financial-literacy",
    title: "Financial Literacy & Banking Awareness Session",
    category: "Events",
    date: "13 December 2026",
    location: "Hardik Hotel, Birgunj, Parsa",
    coverImage:
      "/images/activities/2026-12_birgunj-financial-literacy_participants-resource-persons-group.jpg",
    caption:
      "SBDC, in collaboration with Helvetas Nepal, organised an informative session with bank representatives on MSME loans, women-entrepreneur schemes, business financing, and everyday banking services.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_participants-resource-persons-group.jpg",
        title: "Participants & Bank Resource Persons — Group Portrait",
        description:
          "Entrepreneurs gathered with bank representatives Bicky Kuwar, Rohit Karna, and Aakriti Patel at Hardik Hotel, Birgunj following the Financial Literacy & Banking Awareness Session.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_aakriti-patel-opening-presentation.jpg",
        title: "Opening Session — Building Your Financial Future",
        description:
          "Bank representative Aakriti Patel introducing business banking fundamentals, opening and using business bank accounts.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_aakriti-patel-company-documents-slide.jpg",
        title: "Required Documents for Company Accounts",
        description:
          "Aakriti Patel detailing essential paperwork for private and public limited companies, including registration certificates, MOA/AOA, PAN/VAT, board resolutions, and KYC.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_aakriti-patel-banking-tools-slide.jpg",
        title: "Everyday Digital & Business Banking Tools",
        description:
          "Practical walkthrough of cheque books, mobile and internet banking, debit cards, and QR/digital payment tools for day-to-day enterprise operations.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_msme-loans-title-slide.jpg",
        title: "Loans for MSMEs — Cottage & Small-Scale Industries",
        description:
          "Session slide introducing practical financing options, bank appraisal criteria, and enterprise readiness for Nepal's cottage and small-scale industries.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_banker-msme-loans-introduction.jpg",
        title: "Loans for MSMEs & Cottage Industries",
        description:
          "Resource person walking participants through financing options, bank appraisal criteria, and enterprise readiness for cottage and small-scale industries in Nepal.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_banker-msme-women-schemes-slide.jpg",
        title: "Overview of Women Entrepreneur & MSME Loan Schemes",
        description:
          "Clear presentation of dedicated women-entrepreneur products, micro and small enterprise loans, and subsidized priority banking programmes in Nepal.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_banker-msme-schemes-panel-view.jpg",
        title: "MSME & Women Entrepreneur Banking Schemes",
        description:
          "Bank representative sharing practical insights on MSME loan products, subsidized priority programmes, and dedicated schemes for women-led businesses.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-financial-literacy_participants-interactive-discussion.jpg",
        title: "Interactive Participant Discussion & Q&A",
        description:
          "Entrepreneurs actively sharing questions and discussing real financing needs during an engaging roundtable session.",
      },
    ],
  },
  {
    id: "album-birgunj-business-registration",
    title: "Business Registration & Legal Awareness Session",
    category: "Events",
    date: "13 December 2026",
    location: "Hardik Hotel, Birgunj, Parsa",
    coverImage:
      "/images/activities/2026-12_birgunj-business-registration_speaker-presentation-slide.jpg",
    caption:
      "SBDC, in collaboration with Helvetas Nepal, organised an informative session on business registration procedures, government facilities, legal requirements, and documentation.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_speaker-presentation-slide.jpg",
        title: "Session Presentation — Business Registration & Banking",
        description:
          "Suraj Sir from Gharelu Tatha Sana Udyog Karyalaya, Parsa presenting.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_participants-session-overview.jpg",
        title: "Participants Attending the Awareness Session",
        description:
          "Aspiring and existing entrepreneurs gathered at Hardik Hotel, Birgunj for practical guidance on starting and legally operating a business.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_speaker-addressing-participants.jpg",
        title: "Guidance on Registration & Government Facilities",
        description:
          "Suraj Sir walking participants through business registration steps, available government incentives, and required documentation.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_participant-qa-discussion.jpg",
        title: "Interactive Q&A & Doubt Clarification",
        description:
          "An interactive discussion between Suraj Sir and SBDC's CEO Atul Raut.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_document-guidance-query.jpg",
        title: "Hands-On Document Guidance & Review",
        description:
          "",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-business-registration_speaker-inelam-banner.jpg",
        title: "Key Takeaways — Helvetas Nepal InElam Partnership",
        description:
          "Suraj Sir sharing concluding guidance.",
      },
    ],
  },
  {
    id: "album-birgunj-syobged",
    title: "Orientation Programme on Business Development Services (SYOB/GED)",
    category: "Events",
    date: "4 December 2026",
    location: "Hardik Hotel, Birgunj",
    coverImage:
      "/images/activities/2026-12_birgunj-syobged_participants-group-photo.jpg",
    caption:
      "SBDC, in collaboration with Helvetas Nepal, organised an orientation programme on entrepreneurship promotion and business development in Birgunj.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-syobged_participants-group-photo.jpg",
        title: "Orientation Programme Group Portrait — Hardik Hotel",
        description:
          "Participants, women entrepreneurs, and facilitators gathered at Hardik Hotel, Birgunj for the SYOB/GED Business Development Services orientation.",
      },
      {
        imageUrl: "/images/activities/2026-12_birgunj-syobged_event-banner.jpg",
        title: "Official Event Banner — SYOB/GED Birgunj",
        description:
          "Orientation Programme on Business Development Services (SYOB/GED) for Entrepreneurship Promotion in Birgunj, in partnership with Helvetas Nepal.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-syobged_speaker-inelam-presentation.jpg",
        title: "InElam Project Orientation Presentation",
        description:
          "Facilitator presenting entrepreneurship concepts, business planning, and market analysis.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-syobged_facilitators-session-overview.jpg",
        title: "Programme Facilitation Team in Session",
        description:
          "SBDC Founder Atul Kumar and programme facilitators guiding participants through structured enterprise development modules.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-syobged_women-entrepreneurs-group.jpg",
        title: "Women Entrepreneurs & Participants Cohort",
        description:
          "Women entrepreneurs and founders alongside SBDC Founder Atul Kumar during the Birgunj orientation programme.",
      },
      {
        imageUrl:
          "/images/activities/2026-12_birgunj-syobged_group-activity-discussion-1.jpg",
        title: "Interactive Roundtable Market Exercise",
        description:
          "Participants collaborating in an interactive group activity to explore local market opportunities and share business ideas.",
      },
    ],
  },
  {
    id: "album-chitwan-tot",
    title: "Investment Readiness Training of Trainers (ToT)",
    category: "Training",
    date: "November 2026",
    location: "CMT Resort, Bharatpur, Chitwan",
    coverImage:
      "/images/activities/2026-11_chitwan-tot_hall-group-photo-cmt-resort.jpg",
    caption:
      "SBDC's founder joined a 3-day Investment Readiness Training of Trainers under the ACUMEN – Helvetas Nepal initiative in Bharatpur, Chitwan.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-11_chitwan-tot_hall-group-photo-cmt-resort.jpg",
        title: "Training Hall Group Photo — CMT Resort",
        description:
          "Participants and facilitators gathered on stage inside the CMT Resort training hall during the 3-day Investment Readiness ToT.",
      },
      {
        imageUrl:
          "/images/activities/2026-11_chitwan-tot_outdoor-group-photo-cmt-hotel.jpg",
        title: "Outdoor Cohort Portrait — CMT Hotel",
        description:
          "Enterprise Service Providers and trainers from Madhesh Province and partner regions outside CMT Resort, Bharatpur.",
      },
      {
        imageUrl:
          "/images/activities/2026-11_chitwan-tot_participant-presentation-stage.jpg",
        title: "ESP Group Presentation Session",
        description:
          "SBDC's founder Atul Kumar presenting enterprise investment-readiness assessment insights during an interactive group exercise.",
      },
    ],
  },
  {
    id: "album-jaipur-biopaint",
    title: "Khadi Prakritik (Bio) Paint Training at KNHPI",
    category: "Training",
    date: "October 2026",
    location: "KNHPI, Jaipur, India",
    coverImage:
      "/images/activities/2026-10_jaipur-biopaint_certificate-award-knhpi.jpg",
    caption:
      "SBDC's founder completed a week-long hands-on training on making bio-paint from cow dung at KNHPI, Jaipur, India.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-10_jaipur-biopaint_certificate-award-knhpi.jpg",
        title: "Training Completion Certificate Award",
        description:
          "SBDC's founder Atul Kumar receiving his completion certificate at the Kumarappa National Handmade Paper Institute (KNHPI), Jaipur.",
      },
      {
        imageUrl:
          "/images/activities/2026-10_jaipur-biopaint_knhpi-main-building-team.jpg",
        title: "KNHPI Campus Group Portrait",
        description:
          "Participants and institute experts standing at the main entrance of KNHPI (KVIC, Ministry of MSME) in Sanganer, Jaipur.",
      },
      {
        imageUrl:
          "/images/activities/2026-10_jaipur-biopaint_pilot-plant-processing.jpg",
        title: "Pilot Plant Dispersion Practice",
        description:
          "Hands-on pilot plant session demonstrating eco-friendly bio-paint dispersion and processing workflows.",
      },
      {
        imageUrl:
          "/images/activities/2026-10_jaipur-biopaint_raw-material-mixing.jpg",
        title: "Raw Material Preparation & Mixing",
        description:
          "Practical demonstration of preparing washed and bleached natural base materials for distemper and emulsion bio-paint.",
      },
      {
        imageUrl:
          "/images/activities/2026-10_jaipur-biopaint_classroom-theory-session.jpg",
        title: "Technical Classroom & Q&A Session",
        description:
          "Theory session with KNHPI specialists covering paint quality standards, technology transfer documentation, and enterprise schemes.",
      },
    ],
  },
  {
    id: "album-diktel-aps",
    title: "Area Potential Survey (APS) — Diktel, Khotang",
    category: "Field Work",
    date: "September 2026",
    location: "Diktel Rupakot Majhuwagadhi Municipality, Khotang",
    coverImage:
      "/images/activities/2026-09_diktel-khotang-aps_khotang-udhyami-kosheli-ghar-team.jpg",
    caption:
      "SBDC's founder was part of the survey team for an Area Potential Survey in Diktel Municipality, Khotang, mapping local resources and green enterprise opportunities.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-09_diktel-khotang-aps_khotang-udhyami-kosheli-ghar-team.jpg",
        title: "Khotang Udhyami Kosheli Ghar Field Visit",
        description:
          "The four-member Area Potential Survey team outside Khotang Udhyami Kosheli Ghar assessing local handicraft and enterprise linkages.",
      },
      {
        imageUrl:
          "/images/activities/2026-11_chitwan-tot_diktel-mayor-delegation-meeting.jpg",
        title: "Municipal Leadership Briefing — Mayor's Office",
        description:
          "Survey team meeting with Diktel Rupakot Majhuwagadhi Municipality leadership to discuss local green enterprise priorities.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_diktel-khotang-aps_cottage-small-industries-office-diktel.jpg",
        title: "Cottage & Small Industries Office Consultation",
        description:
          "Field coordination at the Cottage & Small Industries Office in Diktel for desk review and local enterprise data.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_diktel-khotang-aps_homestay-community-meeting-focus.jpg",
        title: "Community Focus Group Discussion",
        description:
          "Interactive focus group discussion with rural entrepreneurs and community members on local resource-based enterprises.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_diktel-khotang-aps_bamboo-furniture-products.jpg",
        title: "Local Bamboo Craft Value Chain Assessment",
        description:
          "Inspecting locally crafted bamboo furniture products evaluated as a high-potential green enterprise sector.",
      },
    ],
  },
  {
    id: "album-kathmandu-biopaint",
    title: "National Dialogue: The Bio Paint Story & Way Forward",
    category: "Events",
    date: "18 September 2026",
    location: "Square Hotel, Pulchowk, Kathmandu",
    coverImage:
      "/images/activities/2026-09_kathmandu-biopaint_birgunj-delegation-stage.jpg",
    caption:
      "SBDC's founder joined Helvetas Nepal's national dialogue on 'The Bio Paint Story and the Way Forward' in Kathmandu with a delegation from Birgunj.",
    photos: [
      {
        imageUrl:
          "/images/activities/2026-09_kathmandu-biopaint_birgunj-delegation-stage.jpg",
        title: "Birgunj Delegation on Stage",
        description:
          "SBDC's founder Atul Kumar and members of the Birgunj delegation on stage at Square Hotel, Pulchowk, Kathmandu.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_kathmandu-biopaint_panelists-discussion-wide.jpg",
        title: "Multi-Sector Stakeholder Panel",
        description:
          "Wide view of the dialogue panel connecting science, early childhood health, banking, and green enterprise perspectives.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_kathmandu-biopaint_hall-wide-presentation.jpg",
        title: "National Dissemination Hall Session",
        description:
          "Participants attending presentations on bio-paint production technology, lead-free testing, and government support.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_kathmandu-biopaint_audience-presentation.jpg",
        title: "Delegate & Audience Engagement",
        description:
          "Researchers, financial institutions, and entrepreneurs participating in the full-day InElam Project dissemination programme.",
      },
      {
        imageUrl:
          "/images/activities/2026-09_kathmandu-biopaint_stage-token-presentation.jpg",
        title: "Token of Appreciation Ceremony",
        description:
          "Organizers presenting tokens of appreciation to speakers and participating delegations at the close of the dialogue.",
      },
    ],
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: "act-birgunj-financial-literacy",
    title: "Financial Literacy & Banking Awareness Session",
    date: "13 December 2026",
    location: "Hardik Hotel, Birgunj, Parsa",
    type: "Workshop",
    participants: 15,
    description:
      "Organised by Surya Business Development Center (SBDC) in collaboration with Helvetas Nepal, featuring bank representatives Bicky Kuwar, Rohit Karna, and Aakriti Patel sharing practical insights on MSME loan facilities, banking schemes for entrepreneurs and women-led businesses, business financing options, and everyday banking services.",
    image:
      "/images/activities/2026-12_birgunj-financial-literacy_participants-resource-persons-group.jpg",
    keyOutcomes: [
      "Explained MSME loan facilities and dedicated schemes for women-led businesses",
      "Guided entrepreneurs on business bank accounts, documentation, and digital banking tools",
      "Addressed participant questions on accessing financing to start and grow enterprises",
    ],
  },
  {
    id: "act-birgunj-business-registration",
    title: "Business Registration & Legal Awareness Session",
    date: "13 December 2026",
    location: "Hardik Hotel, Birgunj, Parsa",
    type: "Workshop",
    participants: 15,
    description:
      "Organised by Surya Business Development Center (SBDC) in collaboration with Helvetas Nepal, featuring Suraj Sir from Gharelu Tatha Sana Udyog Karyalaya, Parsa, guiding participants on business registration procedures, government facilities, legal requirements, and necessary documentation.",
    image:
      "/images/activities/2026-12_birgunj-business-registration_speaker-presentation-slide.jpg",
    keyOutcomes: [
      "Guided participants on business registration procedures and legal requirements",
      "Explained available government facilities and required documentation",
      "Addressed participant queries on starting and legally operating a business",
    ],
  },
  {
    id: "act-birgunj-syobged",
    title: "Orientation Programme on Business Development Services (SYOB/GED)",
    date: "4 December 2026",
    location: "Hardik Hotel, Birgunj",
    type: "Workshop",
    participants: 25,
    description:
      "Organised by Surya Business Development Center (SBDC) in collaboration with Helvetas Nepal to promote entrepreneurship and business development in Birgunj, covering business concepts, planning, market analysis, and interactive group activities.",
    image:
      "/images/activities/2026-12_birgunj-syobged_participants-group-photo.jpg",
    keyOutcomes: [
      "Covered core business concepts, planning, and market analysis",
      "Engaged participants in interactive market-opportunity exercises",
      "Provided a networking platform for sharing local business ideas",
    ],
  },
  {
    id: "act-chitwan-tot",
    title: "Investment Readiness Training of Trainers (ToT)",
    date: "1 – 3 November 2026",
    location: "CMT Resort, Bharatpur, Chitwan",
    type: "Training",
    participants: 8,
    description:
      "Participated as an Enterprise Service Provider (ESP) under the ACUMEN – Helvetas Nepal initiative to strengthen investment readiness evaluation and business proposal structuring.",
    image:
      "/images/activities/2026-11_chitwan-tot_hall-group-photo-cmt-resort.jpg",
    keyOutcomes: [
      "Assessed enterprise investment readiness criteria",
      "Structured bankable and investor-ready proposal frameworks",
      "Coordinated participation for Madhesh Province ESP representatives",
    ],
  },
  {
    id: "act-jaipur-biopaint",
    title: "Khadi Prakritik (Bio) Paint Training at KNHPI",
    date: "11 – 16 October 2026",
    location: "KNHPI, Jaipur, Rajasthan, India",
    type: "Training",
    participants: 2,
    description:
      "Completed a week-long practical and laboratory training on producing eco-friendly cow-dung bio-paint at KNHPI, supported by Helvetas Nepal's InElam Project.",
    image:
      "/images/activities/2026-10_jaipur-biopaint_certificate-award-knhpi.jpg",
    keyOutcomes: [
      "End-to-end pilot plant exposure from raw material prep to emulsion paint",
      "Established technical linkage with KNHPI experts",
      "Identified local green enterprise pathways for Madhesh Province",
    ],
  },
  {
    id: "act-kathmandu-biopaint",
    title: "National Dialogue: The Sharing of the Bio Paint's Story",
    date: "18 September 2026",
    location: "Square Hotel, Pulchowk, Kathmandu",
    type: "Seminar",
    participants: 9,
    description:
      "Attended Helvetas Nepal's InElam Project national dissemination dialogue and coordinated travel and logistics for the delegation from Birgunj.",
    image:
      "/images/activities/2026-09_kathmandu-biopaint_birgunj-delegation-stage.jpg",
    keyOutcomes: [
      "Facilitated Birgunj delegation participation across sectors",
      "Gathered commercial and health evidence on lead-free bio-paint",
      "Strengthened networks with financial institutions and researchers",
    ],
  },
  {
    id: "act-diktel-aps",
    title: "Area Potential Survey (APS) — Diktel Municipality",
    date: "September 2026",
    location: "Diktel Rupakot Majhuwagadhi Municipality, Khotang",
    type: "Field Visit",
    participants: 4,
    description:
      "Contributed technical and business assessment as part of a four-member survey team mapping local green enterprise and circular economy opportunities.",
    image:
      "/images/activities/2026-09_diktel-khotang-aps_khotang-udhyami-kosheli-ghar-team.jpg",
    keyOutcomes: [
      "Conducted key informant interviews and focus group discussions",
      "Assessed local bamboo, agricultural, and circular economy value chains",
      "Applied the InElam Circular Economy Assessment Framework",
    ],
  },
];
