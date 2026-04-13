export const universityData = {
  name: "LJ University",
  fullName: "Lok Jagruti Kendra University",
  tagline: "Igniting Minds. Building Futures.",
  subTagline: "A research-driven university shaping the next generation of leaders, innovators, and changemakers.",
  established: 1982,
  location: "LJ Campus, Off S.G. Road, Ahmedabad — 382210, Gujarat, India",
  phone: "18001210082",
  email: "info@ljku.edu.in",
  whatsapp: "+916357000987",
  social: {
    facebook: "https://www.facebook.com/ljuniversityahmedabad",
    instagram: "https://www.instagram.com/ljuniversity",
    twitter: "https://twitter.com/ljuniversity",
    youtube: "https://www.youtube.com/ljuniversity",
    linkedin: "https://www.linkedin.com/school/lj-university",
  },
};

export const stats = [
  { value: 40000, suffix: "+", label: "Students Enrolled", description: "Across all programs" },
  { value: 70, suffix: "+", label: "Programs Offered", description: "UG, PG, Diploma, PhD" },
  { value: 500, suffix: "+", label: "Expert Faculty", description: "Industry & academia" },
  { value: 300, suffix: "+", label: "Recruiters", description: "Top companies hiring" },
];

export const programs = [
  {
    id: "engineering",
    category: "Engineering & Technology",
    color: "from-blue-600 to-cyan-500",
    icon: "⚙️",
    programs: [
      "B.E. Computer Engineering",
      "B.E. AI & Machine Learning",
      "B.E. Robotics & Automation",
      "B.E. Civil Engineering",
      "B.E. Mechanical Engineering",
      "B.E. Electrical Engineering",
      "M.E. Computer Engineering",
      "BCA + MCA (Integrated)",
      "B.Sc IT + M.Sc IT",
    ],
  },
  {
    id: "business",
    category: "Business & Management",
    color: "from-violet-600 to-purple-500",
    icon: "📊",
    programs: [
      "BBA (Bachelor of Business Administration)",
      "MBA (Master of Business Administration)",
      "iMBA (Entrepreneurship)",
      "BBA + LLB (Integrated)",
      "MBA Sports Management",
      "MBA Event Management",
      "B.Com",
    ],
  },
  {
    id: "health",
    category: "Health Sciences",
    color: "from-rose-600 to-pink-500",
    icon: "🏥",
    programs: [
      "B.Pharm",
      "M.Pharm",
      "BPT (Physiotherapy)",
      "MPT (Physiotherapy)",
      "B.Sc Nursing",
      "Ph.D. Pharmaceutical Sciences",
    ],
  },
  {
    id: "design",
    category: "Design & Architecture",
    color: "from-amber-500 to-orange-500",
    icon: "🎨",
    programs: [
      "B.Arch (Architecture)",
      "B.Des (Design)",
      "M.Des (Design)",
      "M.Plan (Planning)",
    ],
  },
  {
    id: "science",
    category: "Sciences & Research",
    color: "from-teal-600 to-green-500",
    icon: "🔬",
    programs: [
      "B.Sc Applied Sciences",
      "M.Sc Data Science",
      "M.Sc Biotechnology",
      "Ph.D. Programs (All Disciplines)",
    ],
  },
  {
    id: "media",
    category: "Media & Communication",
    color: "from-indigo-500 to-blue-500",
    icon: "📡",
    programs: [
      "B.Sc Media & Communication",
      "Mass Communication",
      "Journalism & Broadcasting",
    ],
  },
];

export const initiatives = [
  {
    title: "LJ Innovation Village",
    description: "A state-of-the-art incubation hub fostering startup culture and entrepreneurship.",
    icon: "🚀",
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "ANTRAPRENEUR Incubator",
    description: "Business incubator turning student ideas into market-ready ventures.",
    icon: "💡",
    color: "from-amber-500 to-yellow-400",
  },
  {
    title: "LJ Japan Centre",
    description: "Cultural and technological exchange programs with Japanese institutions.",
    icon: "🌏",
    color: "from-red-500 to-rose-400",
  },
  {
    title: "LJ Radio",
    description: "Campus radio station — a platform for student voice, creativity, and broadcast journalism.",
    icon: "📻",
    color: "from-purple-500 to-violet-400",
  },
  {
    title: "Software Factory",
    description: "Industry-grade software development lab where students build real-world products.",
    icon: "🖥️",
    color: "from-teal-500 to-green-400",
  },
  {
    title: "Lab to Market",
    description: "Bridging research and commerce — turning academic innovations into products.",
    icon: "🔬",
    color: "from-orange-500 to-amber-400",
  },
];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "B.E. Computer Engineering, 2023",
    company: "Google, Bangalore",
    quote: "LJ University gave me not just knowledge, but the confidence to build and innovate. The faculty and industry exposure here are unmatched.",
    avatar: "/testimonials/priya.jpg",
  },
  {
    name: "Arjun Patel",
    role: "MBA Entrepreneurship, 2022",
    company: "Co-founder, FinTech Startup",
    quote: "ANTRAPRENEUR Incubator was the launchpad for my startup. The mentorship, resources, and network at LJU are world-class.",
    avatar: "/testimonials/arjun.jpg",
  },
  {
    name: "Sneha Verma",
    role: "B.Pharm, 2023",
    company: "Sun Pharmaceuticals",
    quote: "The research labs and industry connections at LJU pharma school gave me a massive edge. I was placed before graduation.",
    avatar: "/testimonials/sneha.jpg",
  },
];

export const accreditations = [
  { name: "NAAC", description: "National Assessment & Accreditation", badge: "A+" },
  { name: "UGC", description: "University Grants Commission Approved", badge: "✓" },
  { name: "NIRF", description: "National Institutional Ranking Framework", badge: "Ranked" },
  { name: "AICTE", description: "All India Council for Technical Education", badge: "Approved" },
];

export const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Programs", href: "/programs",
    children: [
      { label: "Undergraduate", href: "/programs/undergraduate" },
      { label: "Postgraduate", href: "/programs/postgraduate" },
      { label: "Diploma", href: "/programs/diploma" },
      { label: "Integrated", href: "/programs/integrated" },
      { label: "Doctoral", href: "/programs/doctoral" },
    ],
  },
  { label: "Academics", href: "/academics" },
  { label: "Campus", href: "/campus" },
  { label: "Placements", href: "/placements" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];
