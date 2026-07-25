export const SITE_CONFIG = {
  name: "FlexCare Mobile PT",
  tagline: "Physical Therapy That Comes to You",
  description:
    "FlexCare Mobile PT brings licensed physical therapy services directly to your home, workplace, or care facility. No commuting, no waiting rooms — just expert care where you need it most.",
  phone: "(555) 123-4567",
  email: "info@flexcaremobilept.com",
  address: "Serving the Greater Metro Area",
  social: {
    facebook: "https://facebook.com/flexcaremobilept",
    instagram: "https://instagram.com/flexcaremobilept",
    linkedin: "https://linkedin.com/company/flexcaremobilept",
  },
};

export const SERVICES = [
  {
    slug: "orthopedic-rehabilitation",
    title: "Orthopedic Rehabilitation",
    category: "Rehabilitation",
    shortDescription:
      "Recover from joint replacements, fractures, sprains, and orthopedic surgeries with in-home rehabilitation.",
    description:
      "Our orthopedic rehabilitation program is designed for patients recovering from joint replacements, fractures, sprains, strains, and other musculoskeletal injuries. We bring advanced therapeutic techniques directly to your home, helping you regain strength, mobility, and independence faster. Our licensed therapists use evidence-based protocols including manual therapy, therapeutic exercise, and neuromuscular re-education tailored to your specific condition and recovery goals.",
    icon: "faBone",
    image: "/images/services/orthopedic.jpg",
    features: [
      "Post-surgical recovery protocols",
      "Joint mobilization and manual therapy",
      "Customized home exercise programs",
      "Gait training and balance work",
      "Pain management strategies",
      "Return-to-activity planning",
    ],
  },
  {
    slug: "sports-injury-rehab",
    title: "Sports Injury Rehabilitation",
    category: "Rehabilitation",
    shortDescription:
      "Get back in the game with specialized sports injury assessment, treatment, and prevention — delivered to your door.",
    description:
      "Whether you're a weekend warrior, competitive athlete, or fitness enthusiast, our sports injury rehabilitation program helps you recover safely and return to peak performance. We assess movement patterns, identify imbalances, and create targeted treatment plans that address the root cause of your injury — not just the symptoms. Our therapists understand the demands of your sport and work with you to prevent re-injury.",
    icon: "faPersonRunning",
    image: "/images/services/sports.jpg",
    features: [
      "Movement and biomechanical assessments",
      "Sport-specific rehabilitation protocols",
      "Injury prevention screenings",
      "Strength and conditioning guidance",
      "Return-to-sport testing",
      "Performance optimization",
    ],
  },
  {
    slug: "post-surgical-care",
    title: "Post-Surgical Care",
    category: "Rehabilitation",
    shortDescription:
      "Safe, effective rehabilitation after surgery — no need to travel while you're recovering.",
    description:
      "Recovering from surgery is challenging enough without the added stress of traveling to appointments. FlexCare brings post-surgical physical therapy to your bedside. We work closely with your surgeon to follow established protocols for knees, hips, shoulders, spine, and more. Our therapists monitor your progress carefully, adjust treatment as you heal, and ensure you're meeting recovery milestones safely and effectively.",
    icon: "faHospital",
    image: "/images/services/post-surgical.jpg",
    features: [
      "Surgeon-coordinated care plans",
      "Pain and swelling management",
      "Range of motion restoration",
      "Scar tissue mobilization",
      "Progressive strengthening",
      "Functional mobility training",
    ],
  },
  {
    slug: "geriatric-physical-therapy",
    title: "Geriatric Physical Therapy",
    category: "Specialty",
    shortDescription:
      "Compassionate in-home therapy for seniors focusing on fall prevention, mobility, and maintaining independence.",
    description:
      "Our geriatric physical therapy program is tailored to the unique needs of older adults. We focus on improving balance, reducing fall risk, managing chronic conditions like arthritis and osteoporosis, and helping seniors maintain their independence. By providing care in the comfort of home, we eliminate transportation barriers and create treatment plans that work within each patient's daily environment and routine.",
    icon: "faPersonCane",
    image: "/images/services/geriatric.jpg",
    features: [
      "Fall risk assessment and prevention",
      "Balance and gait training",
      "Strength and endurance building",
      "Chronic pain management",
      "Home safety evaluations",
      "Caregiver education and training",
    ],
  },
  {
    slug: "neurological-rehabilitation",
    title: "Neurological Rehabilitation",
    category: "Specialty",
    shortDescription:
      "Specialized therapy for stroke, Parkinson's, MS, and other neurological conditions — at home where it matters.",
    description:
      "Living with a neurological condition requires consistent, specialized care. Our neurological rehabilitation program provides comprehensive therapy for patients with stroke, Parkinson's disease, multiple sclerosis, spinal cord injuries, and other neurological disorders. We focus on neuroplasticity-driven interventions, functional task training, and adaptive strategies that help patients maximize their independence and quality of life.",
    icon: "faBrain",
    image: "/images/services/neurological.jpg",
    features: [
      "Neuroplasticity-based interventions",
      "Balance and coordination training",
      "Functional mobility practice",
      "Adaptive equipment recommendations",
      "Caregiver training and support",
      "Progressive goal setting",
    ],
  },
  {
    slug: "chronic-pain-management",
    title: "Chronic Pain Management",
    category: "Specialty",
    shortDescription:
      "Evidence-based pain management through movement, manual therapy, and education — without relying on medication.",
    description:
      "Chronic pain doesn't have to control your life. Our chronic pain management program uses a biopsychosocial approach that combines hands-on manual therapy, therapeutic exercise, pain neuroscience education, and lifestyle modifications. We help you understand your pain, reduce fear of movement, and build confidence in your body's ability to heal. Every treatment plan is personalized to your condition, goals, and comfort level.",
    icon: "faHandHoldingHeart",
    image: "/images/services/chronic-pain.jpg",
    features: [
      "Pain neuroscience education",
      "Graded motor imagery and desensitization",
      "Manual therapy techniques",
      "Mindfulness and relaxation training",
      "Activity pacing strategies",
      "Lifestyle and ergonomic modifications",
    ],
  },
  {
    slug: "vestibular-rehabilitation",
    title: "Vestibular & Balance Therapy",
    category: "Specialty",
    shortDescription:
      "Relief from dizziness, vertigo, and balance disorders with specialized in-home vestibular therapy.",
    description:
      "Dizziness and balance problems can make even simple daily activities feel overwhelming. Our vestibular rehabilitation program provides expert care for BPPV (benign paroxysmal positional vertigo), vestibular hypofunction, post-concussion dizziness, and general balance disorders. Using canalith repositioning maneuvers, gaze stabilization exercises, and habituation training, we help you regain stability and confidence at home.",
    icon: "faHeadSideVirus",
    image: "/images/services/vestibular.jpg",
    features: [
      "Canalith repositioning (Epley maneuver)",
      "Gaze stabilization exercises",
      "Habituation training",
      "Balance retraining",
      "Fall prevention strategies",
      "Home environment modifications",
    ],
  },
  {
    slug: "workplace-ergonomics",
    title: "Workplace Ergonomics & Injury Prevention",
    category: "Wellness",
    shortDescription:
      "On-site ergonomic assessments and injury prevention programs for employees and remote workers.",
    description:
      "Whether you're at a corporate office or working from a home desk, poor ergonomics can lead to chronic pain and repetitive strain injuries. We provide comprehensive workplace ergonomic assessments — both in-office and remote — to identify risk factors, correct workstation setups, and implement injury prevention strategies. Our program helps reduce workplace injuries, improve productivity, and keep your team healthy.",
    icon: "faDesktop",
    image: "/images/services/ergonomics.jpg",
    features: [
      "Individual workstation assessments",
      "Ergonomic recommendations and adjustments",
      "Stretching and movement break programs",
      "Manual material handling training",
      "Injury prevention workshops",
      "Return-to-work coordination",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "total-knee-replacement-recovery",
    title: "Total Knee Replacement Recovery",
    category: "Orthopedic",
    description:
      "Helped a 67-year-old patient achieve full range of motion and return to golf within 12 weeks of bilateral knee replacement through intensive in-home therapy.",
    image: "/images/projects/knee-replacement.jpg",
    tags: ["Orthopedic", "Post-Surgical", "Geriatric"],
  },
  {
    slug: "college-athlete-acl-rehab",
    title: "College Athlete ACL Rehabilitation",
    category: "Sports",
    description:
      "Worked with a Division I soccer player to return to competitive play after ACL reconstruction. Achieved return-to-sport clearance in 8 months with zero complications.",
    image: "/images/projects/acl-rehab.jpg",
    tags: ["Sports", "Post-Surgical", "Performance"],
  },
  {
    slug: "stroke-recovery-at-home",
    title: "Stroke Recovery & Independence",
    category: "Neurological",
    description:
      "Provided 6 months of in-home neuro-rehabilitation for a stroke survivor, helping them regain the ability to walk independently and perform daily activities without assistance.",
    image: "/images/projects/stroke-recovery.jpg",
    tags: ["Neurological", "Geriatric", "Mobility"],
  },
  {
    slug: "corporate-wellness-program",
    title: "Corporate Wellness Program",
    category: "Wellness",
    description:
      "Implemented a comprehensive ergonomics and injury prevention program for a 200-employee tech company, reducing workplace-related MSK complaints by 45% in one year.",
    image: "/images/projects/corporate-wellness.jpg",
    tags: ["Wellness", "Ergonomics", "Prevention"],
  },
  {
    slug: "parkinsons-mobility-program",
    title: "Parkinson's Mobility Program",
    category: "Neurological",
    description:
      "Designed an ongoing in-home exercise and mobility program for a patient with Parkinson's disease, resulting in improved gait speed, reduced fall frequency, and greater confidence.",
    image: "/images/projects/parkinsons.jpg",
    tags: ["Neurological", "Geriatric", "Mobility"],
  },
  {
    slug: "chronic-back-pain-solution",
    title: "Chronic Back Pain Transformation",
    category: "Pain Management",
    description:
      "After 10 years of chronic low back pain, a 45-year-old patient achieved pain-free movement in 16 weeks through our multidisciplinary pain management and movement re-education program.",
    image: "/images/projects/back-pain.jpg",
    tags: ["Pain Management", "Wellness", "Orthopedic"],
  },
];

export const TESTIMONIALS = [
  {
    name: "Margaret S.",
    role: "Knee Replacement Patient",
    avatar: "/images/avatars/margaret.jpg",
    quote:
      "After my knee replacement, I couldn't imagine going to a clinic three times a week. FlexCare came to my home and made recovery feel manageable. My therapist was incredibly knowledgeable and encouraging. I'm back to gardening and walking my dog — things I thought I'd never do again!",
    rating: 5,
  },
  {
    name: "James R.",
    role: "Sports Injury Patient",
    avatar: "/images/avatars/james.jpg",
    quote:
      "As a competitive runner, a torn hamstring felt like the end of my season. FlexCare's sports rehab program not only got me back to running but helped me understand what caused the injury. The convenience of home visits meant I never missed a session despite my busy schedule.",
    rating: 5,
  },
  {
    name: "Eleanor T.",
    role: "Parkinson's Patient",
    avatar: "/images/avatars/eleanor.jpg",
    quote:
      "Living with Parkinson's is challenging enough without the burden of traveling to appointments. My FlexCare therapist comes to my home twice a week and has made a world of difference in my balance and confidence. I feel safer moving around my own home now.",
    rating: 5,
  },
  {
    name: "David L.",
    role: "Chronic Pain Patient",
    avatar: "/images/avatars/david.jpg",
    quote:
      "For years, doctors told me to 'just rest' for my back pain. FlexCare taught me that movement is medicine. Their chronic pain program completely changed my relationship with pain. I'm more active now at 52 than I was at 40. I can't recommend them enough.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    role: "Caregiver for Mother",
    avatar: "/images/avatars/sarah.jpg",
    quote:
      "My mother is 82 and getting her to appointments was nearly impossible. FlexCare brought compassionate, expert care right to her living room. The therapist also taught me how to help her with exercises between visits. It's been a blessing for our entire family.",
    rating: 5,
  },
  {
    name: "Coach Mike P.",
    role: "High School Athletic Director",
    avatar: "/images/avatars/mike.jpg",
    quote:
      "We've partnered with FlexCare for our student-athletes' injury rehab. Having a therapist who comes to our facility and understands sports-specific demands has been a game-changer. Our athletes return stronger and better educated about injury prevention.",
    rating: 5,
  },
];

export const TEAM = [
  {
    name: "Dr. Sarah Chen, PT, DPT",
    title: "Founder & Lead Physical Therapist",
    bio: "Dr. Chen has over 15 years of experience in orthopedic and neurological physical therapy. She founded FlexCare with a vision of making rehabilitation accessible to everyone, regardless of their ability to travel. She specializes in post-surgical care and chronic pain management.",
    avatar: "/images/team/sarah-chen.jpg",
  },
  {
    name: "Michael Torres, PT, DPT, OCS",
    title: "Senior Physical Therapist",
    bio: "Michael is a board-certified Orthopedic Clinical Specialist with extensive experience in sports rehabilitation and manual therapy. He previously worked with professional and collegiate athletes before joining FlexCare to bring elite-level care to patients in their homes.",
    avatar: "/images/team/michael-torres.jpg",
  },
  {
    name: "Dr. Priya Patel, PT, DPT, NCS",
    title: "Neurological Specialist",
    bio: "Dr. Patel is a board-certified Neurologic Clinical Specialist dedicated to helping patients with stroke, Parkinson's, MS, and other neurological conditions. She is passionate about neuroplasticity-based interventions and helping patients achieve meaningful functional goals.",
    avatar: "/images/team/priya-patel.jpg",
  },
  {
    name: "Robert Kim, PT, DPT",
    title: "Geriatric & Balance Specialist",
    bio: "Robert specializes in geriatric physical therapy and vestibular rehabilitation. With a gentle, patient-centered approach, he helps older adults improve their balance, reduce fall risk, and maintain independence. He is also certified in LSVT BIG for Parkinson's treatment.",
    avatar: "/images/team/robert-kim.jpg",
  },
];

export const FAQS = [
  {
    question: "Do I need a doctor's referral for mobile physical therapy?",
    answer:
      "In most states, you can see a physical therapist without a referral through Direct Access laws. However, some insurance plans may require a referral for coverage. We recommend checking with your insurance provider. We're happy to help you navigate this process.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the Greater Metro Area, including all surrounding suburbs within a 25-mile radius. Home visits are available for private residences, workplaces, assisted living facilities, and independent living communities. Contact us to confirm we serve your specific location.",
  },
  {
    question: "What should I expect during my first visit?",
    answer:
      "During your first visit, your therapist will conduct a comprehensive evaluation including a review of your medical history, assessment of your movement, strength, flexibility, and functional limitations, and discussion of your personal goals. Based on this evaluation, they'll create a personalized treatment plan and begin therapy during the same session.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "Yes, we accept most major insurance plans including Medicare, Blue Cross Blue Shield, Aetna, Cigna, United Healthcare, and many others. We also offer competitive self-pay rates and flexible payment plans for those without insurance or with high deductibles. Our team will verify your benefits before your first visit.",
  },
  {
    question: "How long is a typical session?",
    answer:
      "Initial evaluations typically last 60-75 minutes. Follow-up treatment sessions are usually 45-60 minutes, depending on your condition, treatment plan, and goals. We always allocate enough time to deliver quality, unhurried care.",
  },
  {
    question: "What equipment do you bring?",
    answer:
      "Our therapists arrive with a portable treatment table and a comprehensive kit including resistance bands, weights, balance equipment, and manual therapy tools. We're skilled at using your home environment — stairs, chairs, walls — as therapeutic tools. For specialized equipment needs, we'll discuss recommendations during your evaluation.",
  },
  {
    question: "How quickly can I get an appointment?",
    answer:
      "We typically can schedule your initial evaluation within 24-48 hours of your call. We understand that timely care is important, especially after surgery or injury, and we prioritize getting you seen quickly.",
  },
  {
    question: "Can you work with my other healthcare providers?",
    answer:
      "Absolutely. We believe in collaborative care and will communicate regularly with your referring physician, surgeon, primary care doctor, or other specialists. With your permission, we share progress notes and coordinate your care to ensure everyone is aligned on your treatment goals.",
  },
];

export const PRICING_PLANS = [
  {
    name: "Initial Evaluation",
    price: "$150",
    period: "per session",
    description:
      "Comprehensive initial assessment and treatment planning for new patients.",
    features: [
      "60-75 minute comprehensive evaluation",
      "Medical history review",
      "Movement and functional assessment",
      "Personalized treatment plan",
      "Initial treatment session included",
      "Home environment assessment",
    ],
    popular: false,
    cta: "Schedule Evaluation",
  },
  {
    name: "Standard Follow-Up",
    price: "$110",
    period: "per session",
    description:
      "Regular ongoing treatment sessions tailored to your recovery plan.",
    features: [
      "45-60 minute treatment session",
      "One-on-one care with licensed PT",
      "Progress tracking and adjustments",
      "Home exercise program updates",
      "Patient education and coaching",
      "Direct access to your therapist",
    ],
    popular: true,
    cta: "Book Follow-Up",
  },
  {
    name: "Wellness & Maintenance",
    price: "$85",
    period: "per session",
    description:
      "Ongoing maintenance care to stay strong, mobile, and injury-free.",
    features: [
      "30-45 minute wellness session",
      "Movement quality check-ups",
      "Exercise program progression",
      "Injury prevention screening",
      "Ergonomic and lifestyle guidance",
      "Flexible scheduling",
    ],
    popular: false,
    cta: "Get Started",
  },
];
