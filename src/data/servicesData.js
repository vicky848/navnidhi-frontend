
const servicesData = [
  {
    title: "Special Education (IEP)",
    slug: "special-education",
    subtitle: "Every Child Deserves a Unique Learning Journey",
    desc: "Personalized education programs designed around every child's individual abilities, strengths and learning pace.",
    detail: "Our special education program focuses on individual learning needs through structured teaching, personalized learning goals and continuous progress monitoring.",
    benefits: [
      "Individualized Education Plans",
      "Personalized teaching methods",
      "Academic development",
      "Cognitive skill building",
      "Individual attention"
    ],
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1000"
  },
  {
    title: "Speech Therapy",
    slug: "speech-therapy",
    subtitle: "Helping Every Child Find Their Voice",
    desc: "Supporting communication, language development, pronunciation and confidence.",
    detail: "Speech therapy helps children strengthen their communication abilities through engaging, structured and individualized activities.",
    benefits: [
      "Speech development",
      "Language improvement",
      "Pronunciation practice",
      "Vocabulary development",
      "Social communication"
    ],
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=1000"
  },
  {
    title: "Occupational Therapy",
    slug: "occupational-therapy",
    subtitle: "Building Confidence Through Everyday Skills",
    desc: "Developing motor skills, sensory integration, coordination and independence.",
    detail: "Occupational therapy supports children in developing practical abilities required for everyday activities and greater independence.",
    benefits: [
      "Fine motor development",
      "Sensory activities",
      "Hand-eye coordination",
      "Daily living skills",
      "Self-care development"
    ],
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=1000"
  },
  {
    title: "Physiotherapy",
    slug: "physiotherapy",
    subtitle: "Encouraging Movement and Physical Growth",
    desc: "Supporting posture, mobility, balance and physical development.",
    detail: "Our physiotherapy program focuses on movement, coordination, strength and mobility through individualized physical activities.",
    benefits: [
      "Posture improvement",
      "Balance development",
      "Mobility support",
      "Muscle strengthening",
      "Physical coordination"
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000"
  },
  {
    title: "Behaviour Therapy",
    slug: "behaviour-therapy",
    subtitle: "Building Positive Behaviour and Social Skills",
    desc: "Encouraging emotional regulation, positive behaviour and social development.",
    detail: "Individualized behavioural support helps children develop positive routines, communication and social interaction skills.",
    benefits: [
      "Positive behaviour",
      "Emotional regulation",
      "Social interaction",
      "Communication skills",
      "Structured activities"
    ],
    image: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=1000"
  },
  {
    title: "Vocational Training",
    slug: "vocational-training",
    subtitle: "Preparing for a More Independent Future",
    desc: "Practical skill-based learning for independence and future opportunities.",
    detail: "Vocational training introduces practical and work-related skills to help students prepare for greater independence.",
    benefits: [
      "Practical skill development",
      "Work readiness",
      "Task management",
      "Self-confidence",
      "Independent living"
    ],
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1000"
  },
  {
    title: "Life Skill Development",
    slug: "life-skill-development",
    subtitle: "Small Skills, Big Steps Towards Independence",
    desc: "Developing hygiene, communication, decision-making and self-reliance.",
    detail: "Our life skills program encourages children to participate in everyday routines and develop practical independence.",
    benefits: [
      "Personal hygiene",
      "Self-care activities",
      "Decision making",
      "Daily routines",
      "Communication skills"
    ],
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?w=1000"
  },
  {
    title: "Day Care & Hostel Facility",
    slug: "day-care-hostel",
    subtitle: "A Caring and Supportive Environment",
    desc: "A safe, supportive environment with appropriate supervision and care.",
    detail: "Our day-care and hostel services aim to provide a welcoming environment with structured routines and trained supervision.",
    benefits: [
      "Supervised activities",
      "Supportive environment",
      "Daily routine assistance",
      "Personal care support",
      "Social participation"
    ],
    image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=1000"
  },
  {
    title: "Parent Counseling",
    slug: "parent-counseling",
    subtitle: "Growing Together With Families",
    desc: "Guidance to help parents understand and support their child's development.",
    detail: "We encourage family involvement through guidance sessions, practical home strategies and developmental progress discussions.",
    benefits: [
      "Parent guidance",
      "Home support strategies",
      "Developmental awareness",
      "Family involvement",
      "Progress discussions"
    ],
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1000"
  },
  {
    title: "Holistic Development",
    slug: "holistic-development",
    subtitle: "Nurturing the Whole Child",
    desc: "Supporting physical, emotional, social, cognitive and creative development.",
    detail: "Our holistic approach encourages balanced growth by supporting multiple aspects of a child's development.",
    benefits: [
      "Physical development",
      "Emotional growth",
      "Social skills",
      "Cognitive development",
      "Creative expression"
    ],
    image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=1000"
  },
  {
    title: "Dance & Music",
    slug: "dance-music",
    subtitle: "Express, Explore and Enjoy",
    desc: "Creative activities through dance and music for expression and interaction.",
    detail: "Music and movement activities create opportunities for children to explore rhythm, creativity and group participation.",
    benefits: [
      "Creative expression",
      "Music activities",
      "Rhythm and movement",
      "Social participation",
      "Confidence building"
    ],
    image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1000"
  },
  {
    title: "Sports & Physical Activities",
    slug: "sports-activities",
    subtitle: "Move More, Grow Stronger",
    desc: "Encouraging fitness, teamwork, coordination and active participation.",
    detail: "Age-appropriate physical activities help children explore movement, develop coordination and enjoy participation.",
    benefits: [
      "Physical fitness",
      "Motor skills",
      "Teamwork",
      "Coordination",
      "Confidence building"
    ],
    image: "https://images.unsplash.com/photo-1471295253337-3ceaaedca402?w=1000"
  },
  {
    title: "Recreation Activities",
    slug: "recreation-activities",
    subtitle: "Making Every Moment Meaningful",
    desc: "Fun activities that encourage creativity, enjoyment and social interaction.",
    detail: "Recreational programs provide opportunities for children to enjoy games, creative activities and meaningful social participation.",
    benefits: [
      "Group activities",
      "Creative games",
      "Social interaction",
      "Fun learning",
      "Confidence building"
    ],
    image: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=1000"
  },
  {
    title: "Yoga And Exercise",
    slug: "yoga-exercise",
    subtitle: "A Healthy Mind and a Healthy Body",
    desc: "Promoting flexibility, movement, relaxation and physical well-being.",
    detail: "Age-appropriate yoga and exercise activities encourage movement, flexibility, balance and relaxation.",
    benefits: [
      "Flexibility activities",
      "Balance improvement",
      "Breathing exercises",
      "Relaxation activities",
      "Physical fitness"
    ],
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1000"
  }
];

export default servicesData;
