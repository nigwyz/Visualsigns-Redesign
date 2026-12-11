import {
  Languages,
  Monitor,
  Brush,
  School,
  Lock,
  BookOpen,
  MessageCircle,
  GraduationCap,
  BadgeCheck,
  Headphones,
  Zap,
  Image,
  Wrench,
  Apple,
  Utensils,
  Cookie,
  CakeSlice,
} from "lucide-react";
import hanane from "../assets/hanane.jpg";
import imene from "../assets/imene.jpg";
import sirine from "../assets/sirine.jpg";
// ─── Course images ─────────────────────────────────────────────
export const COURSE_IMAGES = {
  1: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80",
  2: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&q=80",
  3: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80",
  4: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=400&q=80",
  5: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80",
  6: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&q=80",
  7: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  8: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",
  9: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80",
  10: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=400&q=80",
};

// ─── Courses ───────────────────────────────────────────────────
export const COURSES = [
  {
    id: 1,
    title: "Languages",
    description:
      "Learn one of our available languages with experienced instructors. Available Languages: English, French, Spanish, Turkish. Learning Modes: Online, In Person.",
    icon: Languages,
    status: "available",
  },
  {
    id: 2,
    title: "Microsoft Office",
    description:
      "Master Microsoft Word, Excel and PowerPoint for academic and professional use. Languages of Instruction: Arabic, French, English. Learning Modes: Online, In Person.",
    icon: Monitor,
    status: "available",
  },
  {
    id: 3,
    title: "Graphic Design for Professionals",
    description:
      "Learn professional graphic design using Adobe Creative Cloud. Software Covered: Adobe Illustrator, Adobe Photoshop, Adobe InDesign. Learning Modes: Online, In Person.",
    icon: Brush,
    status: "available",
  },
  {
    id: 4,
    title: "Canva for Beginners",
    description:
      "A beginner-friendly course designed to help anyone create professional-quality designs using Canva. Track A \u2014 Teachers: Lesson plans, Educational content, Classroom materials, Teaching presentations. Track B \u2014 Everyone Else: Social media posts, Flyers, Business cards, Planners, Personal projects. Learning Modes: Online, In Person.",
    icon: Image,
    status: "available",
  },
  {
    id: 5,
    title: "How to Teach Online",
    description:
      "A course designed for teachers and trainers who want to deliver engaging and professional online classes. Learning Modes: Online, In Person (when sufficient demand exists).",
    icon: School,
    status: "available",
  },
  {
    id: 6,
    title: "ESP at University: A Practical Guide for Part-Time English Lecturers",
    description:
      "A workshop designed for part-time English lecturers teaching at university level. Learn practical strategies for English for Specific Purposes (ESP) in higher education. Price: Free.",
    icon: Wrench,
    status: "available",
    price: "Free",
  },
  {
    id: 7,
    title: "3D Fruits Course / دورة فواكه 3D",
    description:
      "Learn to create stunning 3D fruit-shaped desserts and decorations. Perfect for pastry enthusiasts who want to add a creative twist to their skills. / تعلم صنع حلويات فواكه ثلاثية الأبعاد مذهلة.",
    icon: Apple,
    status: "available",
  },
  {
    id: 8,
    title: "Professional Appetizers / دورة احترافية في المملحات",
    description:
      "Master the art of preparing professional savory pastries and appetizers. Ideal for catering, events, or home entertaining. / أتقن فن تحضير المملحات الاحترافية.",
    icon: Utensils,
    status: "available",
  },
  {
    id: 9,
    title: "Traditional & Modern Desserts / دورة الحلويات التقليدية والعصرية",
    description:
      "Explore a wide range of traditional and modern dessert recipes and techniques. From classics to contemporary creations. / اكتشف تشكيلة واسعة من وصفات الحلويات التقليدية والعصرية.",
    icon: Cookie,
    status: "available",
  },
  {
    id: 10,
    title: "Cake Design / دورة كيك ديزاين",
    description:
      "Master cake decorating and design techniques. Learn frosting, fondant, piping, and more to create beautiful celebration cakes. / أتقن فن تزيين وتصميم الكيك.",
    icon: CakeSlice,
    status: "available",
  },
];

// ─── Course icon map (DB stores icon as a string key) ─────────
export const ICON_MAP = {
  Languages,
  Monitor,
  Brush,
  Image,
  School,
  Wrench,
  Apple,
  Utensils,
  Cookie,
  CakeSlice,
  BookOpen,
  Lock,
  GraduationCap,
  BadgeCheck,
  Zap,
  Headphones,
};

// ─── Why points ────────────────────────────────────────────────
export const WHY_POINTS = [
  {
    icon: GraduationCap,
    title: "Certified Instructors",
    sub: "Native-speaking & industry-certified",
    color: "blue",
  },
  {
    icon: Zap,
    title: "Live + Recorded",
    sub: "Attend live or rewatch at your pace",
    color: "orange",
  },
  {
    icon: BadgeCheck,
    title: "Official Certificates",
    sub: "Recognised & verifiable credentials",
    color: "blue",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    sub: "Community & team always available",
    color: "orange",
  },
];

// ─── Steps ─────────────────────────────────────────────────────
export const STEPS = [
  {
    num: "01",
    icon: BookOpen,
    title: "Choose Course",
    desc: "Explore our catalogue and pick the course that fits your goals.",
  },
  {
    num: "02",
    icon: MessageCircle,
    title: "Contact Us",
    desc: "Reach out to our team to get guidance and confirm your enrollment.",
  },
  {
    num: "03",
    icon: GraduationCap,
    title: "Start Learning",
    desc: "Join live sessions and begin learning with your instructor.",
  },
];

// // this steps after we add the user accounts :
// // const STEPS = [
// //   {
// //     num: "01",
// //     icon: UserPlus,
// //     title: "Create Account",
// //     desc: "Sign up in minutes and set up your learner profile.",
// //   },
// //   {
// //     num: "02",
// //     icon: BookOpen,
// //     title: "Choose Course",
// //     desc: "Explore our catalogue and pick what fits your goals best.",
// //   },
// //   {
// //     num: "03",
// //     icon: Award,
// //     title: "Learn & Certify",
// //     desc: "Learn at your own pace and earn an official certificate.",
// //   },
// // ];

export const faqData = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
];

export const blogCategories = [
  { id: "all", label: "All" },
  { id: "english", label: "English Tips" },
  { id: "french", label: "French Learning" },
  { id: "tech", label: "Tech & CS" },
  { id: "news", label: "Academy News" },
];

export const blogPosts = [
  {
    id: 1,
    title:
      "Beginning My TEFL Journey — A New Chapter in Professional Development",
    category: "english",
    categoryLabel: "English Tips",
    date: "April 14, 2026",
    author: "Sirine Bou",
    excerpt:
      "I recently enrolled in a 120-hour Professional TEFL training program — not to form a quick judgment, but to explore its real value through experience and honest reflection.",
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&q=80",
    color: "bg-blue-400",
    link: "https://www.linkedin.com/posts/sirineikrambouchiouane_professionaldevelopment-tefljourney-continuouslearning-share-7449589609673478144-p80J?utm_source=share&utm_medium=member_desktop&rcm=ACoAADx-OmkBujEwAwVInUZ1daXspmXEHJEmlcg",
  },
];

export const footerQuickLinks = [
  { name: "Home", href: "#home" },
  { name: "Courses", href: "#courses" },
  { name: "Register", href: "#register" },
  { name: "Blog", href: "#blog" },
  { name: "FAQ", href: "#faq" },
];

export const footerCourses = [
  { name: "Languages", href: "#courses" },
  { name: "Microsoft Office", href: "#courses" },
  { name: "Graphic Design", href: "#courses" },
  { name: "Canva for Beginners", href: "#courses" },
  { name: "How to Teach Online", href: "#courses" },
  { name: "3D Fruits Course", href: "#courses" },
  { name: "Professional Appetizers", href: "#courses" },
  { name: "Traditional & Modern Desserts", href: "#courses" },
  { name: "Cake Design", href: "#courses" },
];

export const footerSocials = [
  {
    icon: "instagram",
    href: "https://www.instagram.com/visualsignsacademy?igsh=dDNsbXBjaXY4bHdi",
    label: "Instagram",
    hover: "hover:bg-pink-500",
  },
  {
    icon: "facebook",
    href: "https://www.facebook.com/visualsignsacademy/",
    label: "Facebook",
    hover: "hover:bg-blue-600",
  },
  {
    icon: "linkedin",
    href: "https://www.linkedin.com/company/105521060",
    label: "LinkedIn",
    hover: "hover:bg-blue-500",
  },
  {
    icon: "youtube",
    href: "https://www.youtube.com/@VisualSignsAcademy/shorts",
    label: "YouTube",
    hover: "hover:bg-red-600",
  },
  {
    icon: "whatsapp",
    href: "#",
    label: "WhatsApp",
    hover: "hover:bg-green-500",
  },
];

export const footerContact = [
  {
    type: "email",
    text: "info@visualsignsacademy.com",
    href: "mailto:info@visualsignsacademy.com",
  },
  {
    type: "phone",
    text: "+213 774 805 709",
    href: "tel:+213774805709",
  },
  {
    type: "location",
    text: "Villa 2 (Bt 07), Cité Alliliguia, Boumerdès, Algeria",
    href: "#",
  },
];

export const team = [
  {
    name: "Sirine Bou",
    mainRole: "Founder & CEO",
    isFounder: true,
    roles: ["English Teacher", "Trainer", "Graphic Designer"],
    photo: sirine,
    socials: { linkedin: "#", instagram: "#", facebook: "#" },
  },
  {
    name: "Imene",
    mainRole: "Co-Founder & English Trainer",
    isFounder: false,
    roles: [
      "English Lecturer",
      "Multilingual Educator",
      "Graphic Designer",
      "Co-Founder",
    ],
    photo: imene,
    socials: { linkedin: "#", instagram: "#", facebook: "#" },
  },
  {
    name: "Hanane Shr",
    mainRole: "CTO & CS Instructor",
    isFounder: false,
    roles: [
      "CS Teacher",
      "IT Manager",
      "Software Engineer",
      "Web Development ",
    ],
    photo: hanane,
    socials: { linkedin: "#", instagram: "#", facebook: "#" },
  },
  {
    name: "Karim",
    mainRole: "Digital Marketing Manager",
    isFounder: false,
    roles: ["Trainer", "Digital Marketing"],
    photo: null,
    socials: { linkedin: "#", instagram: "#", facebook: "#" },
  },
];

export const feedbacks = [
  {
    name: "Sarah M",
    role: "University Student",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    message: "the workshop is very usefull , thank you ",
  },
  {
    name: "Yacine B.",
    role: "Teacher",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    message: "You are the best teachers ever ",
  },
  {
    message: "More reviews coming soon.",
    isPlaceholder: true,
  },
];
