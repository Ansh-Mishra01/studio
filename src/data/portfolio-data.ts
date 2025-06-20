
import type { CaseStudy, Tool, Certification, Skill, Activity, Project, TimelineEvent, Testimonial, Category } from '@/lib/types';
import { Briefcase, GraduationCap, Lightbulb, Users, Zap, BookOpen, CheckCircle, Target, Settings } from 'lucide-react';

export const categoriesData: Category[] = [
  { id: 'case-studies', title: "Case Studies (Chef's Specials)", emoji: '🧠', description: "Deep dives into my problem-solving adventures and featured work.", href: '/case-studies' },
  { id: 'tools', title: "Tools & Platforms (My Kitchen Set)", emoji: '🧰', description: "The essential tools and platforms I use to cook up solutions.", href: '/inventory#tools' },
  { id: 'skills', title: "Skills (My Secret Ingredients)", emoji: '🎯', description: "The key ingredients and capabilities I bring to every project.", href: '/inventory#skills' },
  { id: 'certifications', title: "Certifications (Sealed Dishes)", emoji: '📜', description: "Official recognitions and validations of my expertise.", href: '/inventory#certifications' },
  { id: 'activities', title: "Curricular + Extracurricular (Behind the Scenes)", emoji: '🏆', description: "Activities and involvements beyond professional projects.", href: '/inventory#activities' },
  { id: 'projects', title: "Projects I've Built", emoji: '✨', description: "A collection of side projects, experiments, and coding adventures.", href: '/projects' },
];

export const caseStudiesData: CaseStudy[] = [
  {
    slug: 'nutrifix-personalized-fitness-food-ecosystem',
    title: 'Nutri-journey - Personalized functional food-wellness Ecosystem',
    hook: 'A health-tech concept solving lifestyle deficiencies (like PCOD, fatigue, hair fall) with hyper-personalized meal plans.',
    problem: 'Users with lifestyle deficiencies like PCOD, fatigue, or hair fall struggle to find meal plans that cater to their specific dietary needs, allergies, and preferences, leading to frustration and unhealthy eating habits.',
    solution: 'Nutri-journey is a health-tech concept designed to address these issues. It involves a comprehensive design thinking journey, development of user personas, creation of wireframes, and landing page content. The core of Nutri-journey is to provide hyper-personalized meal plans tailored to individual user profiles.',
    myRole: 'Strategy & Design Thinking Consultant',
    toolsUsed: ['Firebase studio (UI)', 'Canva (Docs)', 'Notion (Process)'],
    imageUrls: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxGb29kfGVufDB8fHx8MTc1MDM1MjIwNXww&ixlib=rb-4.1.0&q=80&w=1080', 'https://images.unsplash.com/photo-1542010589005-d1eacc3918f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxOdXRyaXRpb25pc3R8ZW58MHx8fHwxNzUwNDE2NDIyfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    dataAiHints: ['health tech', 'meal plan'],
    outcomes: 'Developed a full funnel strategy, campaign strategy, and a UI prototype. Framer landing page and outreach email are coming soon.',
    learnings: 'The project highlighted the importance of a thorough design thinking journey, detailed persona creation, and iterative wireframing in developing a user-centric solution. Understanding diverse user needs for hyper-personalization was a key takeaway.',
    category: "Strategy & Design",
    duration: "Ongoing",
    featured: true,
    review: "This project was a fantastic dive into user-centric problem solving from the ground up!",
    notionLink: "https://planet-swan-c7d.notion.site/Nutri-journey-Designing-a-Personalized-Functional-Food-wellness-Ecosystem-20a20c9fcc2b8080a6c4e50cbf04beb8?source=copy_link",
    pitchVideoLink: "https://drive.google.com/file/d/1FOWfpZGK8H1Rx2dOKubc9YGK54dXSiz7/view?usp=drivesdk",
    pitchDeckLink: "https://drive.google.com/file/d/1zT_lkbCf3gLKMhqG3Aq9O0-sCUrbKeg0/view?usp=drivesdk"
  },
  {
    slug: 'neutropix-neurowellness-dtc-brand-strategy',
    title: 'Neutropix - Market & user survey',
    hook: 'Uncovering deep user insights to shape a neuro-wellness brand that feels like self-care, not just supplements.',
    problem: "To understand the emotional and functional struggles people face around nutrition, energy, and confidence, structured user research was led for Neutropix, a neuro-wellness brand concept. The core challenge was to create an insight-led product strategy for a new DTC brand in a competitive market where users often distrust generic supplements and seek relatable solutions.",
    solution: "The research approach involved: \n- Creating empathy maps to surface hidden user needs. \n- Designing targeted interview questions & surveys (using Google Forms, Typeform) focused on routines, motivations, and blockers. \n- Collecting responses via 1:1 interviews and digital forms from a mix of students, working professionals, and wellness explorers. \n\nKey insights & patterns uncovered: \n- Users craved mental clarity, not just vitamins. \n- Trust was low for generic supplement brands, which felt too clinical or impersonal. \n- Motivation dropped when wellness routines felt cold or unrelatable. \n- Wellness rituals were strongly tied to emotions like mood, confidence, and body image. \n\nDefined need states included: 'I want calm, not chemicals,' 'I skip wellness when I'm stressed,' and 'I want to feel better, but not explain why.'",
    myRole: 'Brand & Product Strategist',
    toolsUsed: ['Canva', 'Notion', 'Google Sheets', 'Google Forms', 'Typeform'],
    imageUrls: ['https://images.unsplash.com/photo-1587440871875-191322ee64b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxSZXNlYXJjaCUyMHxlbnwwfHx8fDE3NTA0MTM5ODR8MA&ixlib=rb-4.1.0&q=80&w=1080', 'https://images.unsplash.com/photo-1615197273962-b111f36c60c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Rm9vZCUyMHN1cnZleXxlbnwwfHx8fDE3NTA0MTc2MzB8MA&ixlib=rb-4.1.0&q=80&w=1080'],
    dataAiHints: ['wellness brand', 'marketing strategy'],
    outcomes: "These research insights directly shaped Neutropix by: \n- Defining the product tone as relatable, cozy, and habit-forming. \n- Mapping user journeys around trust, identity, and emotional blocks. \n- Informing the feature strategy with simplified packaging, mood-based flows, and emotional content hooks. \nThis foundational research ensured Neutropix was designed to feel like self-care, not just supplements, laying the groundwork for all subsequent product and brand decisions.",
    learnings: "This project highlighted that for neuro-wellness brands, understanding deep emotional drivers and building user trust are paramount. Effective strategy in this DTC space must go beyond functional benefits, connecting with users on an emotional, relatable level. The goal is to make wellness an intuitive, positive part of life, not a clinical obligation.",
    category: "Brand Strategy & Product Design",
    duration: "Project-based",
    featured: true,
    review: "Crafting a brand from core human insights was incredibly rewarding.",
    googleFormLink: "https://docs.google.com/forms/d/e/1FAIpQLScQ75qvkzqIaifh_0A4dwA4FENhURGYzAdYZhj9jEk545kfiQ/viewform?edit_requested=true&usp=embed_facebook&usp=embed_facebook"
  },
  {
    slug: 'paintpal-ai-crm-assistant',
    title: 'PaintPal AI — Dealer’s Mini CRM Assistant for Paint Shops',
    hook: 'An insight-led solution designed for small paint retailers swamped with customer calls and manual tasks.',
    problem: 'Small paint shop retailers often handle 20–30 repeated WhatsApp or phone queries daily, manually track pending payments, face shade confusion from customers, and deal with emotional buyer fatigue. This results in significant time loss and potential sales opportunities missed.',
    solution: "PaintPal AI is a dealer's mini CRM assistant. Key features include: a WhatsApp reply assistant (for shade/stock/prices), a Voice AI call assistant that checks information but never recommends, a CRM-style dashboard for dues, chats, and follow-ups, emotional case alerts with smart escalation to the shop owner (Harsh), and natural tone customization (Formal | Friendly | Hinglish). The guiding principle is “AI as Assistant, Not Boss,” keeping Harsh ji as the primary customer interface.",
    myRole: 'Independent PM | Deep Thinker | Builder',
    toolsUsed: ['Notion', 'Canva', 'Firebase Studio', 'ChatGPT', 'Google Sheets', 'API'],
    imageUrls: ['https://images.unsplash.com/photo-1716637644831-e046c73be197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8QWklMjB8ZW58MHx8fHwxNzUwNDE1NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080', 'https://images.unsplash.com/photo-1623685462866-1f6fd75d0f25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxDYWxsaW5nJTIwfGVufDB8fHx8MTc1MDQxODczMXww&ixlib=rb-4.1.0&q=80&w=1080', 'https://images.unsplash.com/photo-1629991787749-e2a79eea0471?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8Q3VzdG9tZXIlMjByZWxhdGlvbiUyMG1hbmFnZXJ8ZW58MHx8fHwxNzUwNDE4ODUxfDA&ixlib=rb-4.1.0&q=80&w=1080'],
    dataAiHints: ['crm dashboard', 'ai assistant', 'paint shop'],
    outcomes: 'The solution successfully reduced noise and repeat calls, automated payment reminders, and saved Harsh several hours per week. The project is a testament to deeply research-backed, empathetic product thinking.',
    learnings: 'The importance of human-centered AI design, ensuring AI assists rather than replaces the human element. Validated the power of structured research and lean MVP thinking to address specific user pain points effectively.',
    category: "Product Management & AI",
    duration: "Project-based",
    featured: true,
    review: "A perfect example of how empathy-driven tech can solve real-world problems for small businesses."
  },
];

export const toolsData: Tool[] = [
  { id: 'firebase-studio-tool', name: 'Firebase studio', description: 'UI/UX prototyping, wireframes, landing pages. No-code prototypes and app building.', category: 'Design' },
  { id: 'canva', name: 'Canva', icon: '🖼️', description: 'Design storytelling, decks, PDFs, quick graphics.', category: 'Design' },
  { id: 'notion', name: 'Notion', icon: '📝', description: 'Docs, user journey maps, case study writing, project management.', category: 'Productivity' },
  { id: 'google-sheets-excel', name: 'Google Sheets/Excel', icon: '📊', description: 'Market analysis, roadmapping, data storage.', category: 'Analytics' },
  { id: 'miro-figjam', name: 'Miro/FigJam', icon: '💡', description: 'Brainstorms, empathy mapping, workflows, virtual whiteboarding.', category: 'Collaboration' },
  { id: 'typeform-maze', name: 'Typeform/Maze', icon: '❓', description: 'Research, surveys, user testing.', category: 'Analytics' },
  { id: 'jira', name: 'Jira', icon: '📊', description: 'For agile project management and tracking tasks.', category: 'Productivity' },
  { id: 'google-analytics', name: 'Google Analytics', icon: '📈', description: 'Understanding user behavior and website performance.', category: 'Analytics' },
  { id: 'slack', name: 'Slack', icon: '💬', description: 'Team communication and collaboration hub.', category: 'Communication' },
  { id: 'vscode', name: 'VS Code', icon: '💻', description: 'For when I dabble in frontend code.', category: 'Development' },
];

export const certificationsData: Certification[] = [
  { id: 'pendo-pm', title: 'Product Management Foundations', issuingBody: 'Pendo.io', date: '2024', emoji: '📘', url: 'https://www.credly.com/badges/b1063807-c695-4c73-9308-52dea23b880f/public_url' },
  { id: 'self-ux-sprints', title: 'UI/UX Design Sprint Projects (NutriFix, Neutropix)', issuingBody: 'Self-led', date: '2023-2024', emoji: '🖱️', url: '#' },
  { id: 'cat-prep', title: 'Data Interpretation & Logical Reasoning Prep', issuingBody: 'CAT 2025 Journey', date: 'Ongoing', emoji: '📊', url: '#' },
];

export const skillsData: Skill[] = [
  { id: 'product-strategy', name: 'Product Strategy & Thinking', type: 'Hard', description: 'Developing and executing product roadmaps and strategies.' },
  { id: 'user-research', name: 'UX Research & Empathy Mapping', type: 'Hard', description: 'Conducting user interviews, surveys, and creating empathy maps.' },
  { id: 'market-research', name: 'Market Research & Competitive Analysis', type: 'Hard', description: 'Analyzing market trends and competitor landscapes.' },
  { id: 'journey-mapping', name: 'Customer Journey Mapping', type: 'Hard', description: 'Visualizing and optimizing user experiences.' },
  { id: 'prd-writing', name: 'Writing PRDs, Epics & Jira Stories', type: 'Hard', description: 'Documenting product requirements and user stories.' },
  { id: 'product-copywriting', name: 'Storytelling + Copywriting for Product', type: 'Soft', description: 'Crafting compelling narratives and copy for products.' },
  { id: 'design-thinking', name: 'Design Thinking + Sprint Facilitation', type: 'Hard', description: 'Applying design thinking principles and facilitating sprints.' },
  { id: 'prototyping', name: 'Visual + No-Code Prototyping', type: 'Hard', description: 'Creating interactive prototypes using visual and no-code tools.' },
  { id: 'collaboration', name: 'Cross-functional Team Collaboration', type: 'Soft', description: 'Working effectively with diverse teams.' },
  { id: 'funnel-strategy', name: 'Funnel Strategy, Monetization Concepts', type: 'Hard', description: 'Designing user funnels and exploring monetization models.' },
  { id: 'personal-branding', name: 'LinkedIn Content + Personal Branding', type: 'Soft', description: 'Building a professional brand and creating engaging content.' },
];

export const activitiesData: Activity[] = [
  { id: 'public-speaking-writing', title: 'Public Speaking & Writing', description: 'Reflective essays, product articles, LinkedIn storytelling.', date: 'Ongoing', type: 'Extra-Curricular', emoji: '🎤' },
  { id: 'content-creation', title: 'Content Creation', description: 'Mock campaigns, brand presence, pitch visuals.', date: 'Ongoing', type: 'Extra-Curricular', emoji: '📹' },
  { id: 'design-thinker', title: 'Design Thinker at Heart', description: 'Frequent design challenge participant, community projects.', date: 'Ongoing', type: 'Extra-Curricular', emoji: '🎯' },
  { id: 'philosopher-vibes', title: 'Philosopher Vibes', description: 'Deep thinker, loves behavioral economics, human-centered design.', date: 'Ongoing', type: 'Extra-Curricular', emoji: '🧠' },
  { id: 'helper-bhai', title: 'Helper Bhai', description: 'Guides friends in CVs, bios, heartbreaks, startups, and storylines.', date: 'Ongoing', type: 'Extra-Curricular', emoji: '💬' },
];

export const projectsData: Project[] = [
  {
    id: 'zomato-portfolio',
    title: "Zomato-Style Portfolio (This Site!)",
    description: "Showcasing my profile and projects as the 'dish of the day' 😎. Built with Next.js, Tailwind CSS, ShadCN UI, and Genkit for AI features.",
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'ShadCN', 'Genkit'],
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'portfolio website',
    liveUrl: '#',
    emoji: '🍽️'
  },
  {
    id: 'product-se-pyaar-hai',
    title: "“Product Se Pyaar Hai” Medium Series",
    description: "A Medium series exploring design, emotions, and decision-making in product development. Sharing insights and stories from the product world.",
    techStack: ['Writing', 'Storytelling', 'Product Insights'],
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'writing article',
    liveUrl: '#',
    emoji: '📕'
  },
  {
    id: 'nocode-saas-mvps',
    title: "No-Code SaaS MVPs Exploration",
    description: "Actively exploring Firebase Studio and GPT-based automation to rapidly build and test Software-as-a-Service Minimum Viable Products.",
    techStack: ['Firebase Studio', 'Genkit', 'GPT', 'No-Code Development', 'MVP Strategy'],
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'saas dashboard',
    repoUrl: '#',
    emoji: '🛠️'
  },
  {
    id: 'upcoming-competitions',
    title: "Upcoming Competitions & Challenges",
    description: "Planning to participate in Tata Imagination Challenge, various Product Hackathons, and NSRCEL Pitch competitions to further hone my skills and build innovative solutions.",
    techStack: ['Problem Solving', 'Pitching', 'Product Development'],
    imageUrl: 'https://placehold.co/400x300.png',
    dataAiHint: 'team challenge',
    emoji: '🏁'
  }
];

export const timelineEventsData: TimelineEvent[] = [
  {
    id: 'schooling',
    year: 'Class 12 (Commerce) – 2023',
    title: 'St. George Sr. Sec. School, Bhopal',
    description: 'Built my foundation in business, finance, and systems thinking.',
    icon: GraduationCap,
  },
  {
    id: 'graduation',
    year: 'BBA – 3rd Year (Pursuing)',
    title: 'MK Ponda College of Business Management, Bhopal',
    description: 'Currently diving deep into product strategy, business models, and design thinking.\nActively building case studies, MVPs, and no-code prototypes.',
    icon: GraduationCap,
  },
];


export const testimonialsData: Testimonial[] = [
  { id: '1', quote: "Bade Bhai Ji has a knack for understanding user needs and translating them into intuitive designs. A true asset to any team!", author: 'A. Sharma', role: 'Senior PM @ TechSolutions' },
  { id: '2', quote: "Their enthusiasm and creative problem-solving were infectious. Always brought fresh perspectives to our projects.", author: 'R. Patel', role: 'Lead Designer @ CreativeCo' },
  { id: '3', quote: "Working with them was a delight. Great communication skills and a strong commitment to quality work.", author: 'P. Kumar', role: 'Engineering Manager @ InnovateHub' },
];

export const userPortfolioProjectsForAI: string[] = [];

caseStudiesData.forEach(cs => {
  userPortfolioProjectsForAI.push(
    `${cs.title}: ${cs.hook}. Role: ${cs.myRole}. Problem: ${cs.problem}. Solution: ${cs.solution}. Tools: ${cs.toolsUsed.join(', ')}. Outcomes: ${cs.outcomes}. Learnings: ${cs.learnings}.`
  );
});

projectsData.forEach(p => {
  userPortfolioProjectsForAI.push(
    `${p.title}: ${p.description}. Tech Stack: ${p.techStack.join(', ')}.`
  );
});

skillsData.forEach(skill => {
    userPortfolioProjectsForAI.push(
        `Skill: ${skill.name} (${skill.type}) - ${skill.description || ''}`
    );
});

certificationsData.forEach(cert => {
    userPortfolioProjectsForAI.push(
        `Certification: ${cert.title} by ${cert.issuingBody} (${cert.date}).`
    );
});

activitiesData.forEach(activity => {
    userPortfolioProjectsForAI.push(
        `Activity: ${activity.title} (${activity.type}) - ${activity.description || ''} (${activity.date || 'Ongoing'}).`
    );
});

