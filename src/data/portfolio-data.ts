import type { CaseStudy, Tool, Certification, Skill, Activity, Project, TimelineEvent, Testimonial, Category } from '@/lib/types';
import { Briefcase, Code, GraduationCap, Lightbulb, Zap, Users, ShieldCheck, Palette, Settings, BarChart2 } from 'lucide-react';

export const categoriesData: Category[] = [
  { id: 'case-studies', title: 'Case Studies', emoji: '🧠', description: 'Deep dives into my problem-solving adventures.', href: '/case-studies' },
  { id: 'tools', title: 'Tools & Platforms', emoji: '🛠️', description: 'My favorite gear for building and designing.', href: '/inventory#tools' },
  { id: 'certifications', title: 'Certifications', emoji: '📜', description: 'Validated skills and continuous learning.', href: '/inventory#certifications' },
  { id: 'skills', title: 'Skills', emoji: '🎯', description: 'The ingredients I bring to the table.', href: '/inventory#skills' },
  { id: 'activities', title: 'Curricular & Extra Activities', emoji: '🏆', description: 'Beyond the pixels and code.', href: '/inventory#activities' },
  { id: 'projects', title: 'Projects I’ve Built', emoji: '✨', description: 'Side dishes and experiments.', href: '/projects' },
];

export const caseStudiesData: CaseStudy[] = [
  {
    slug: 'nutrifix-personalized-meals',
    title: 'NutriFix: Personalized Meal Planning',
    hook: 'Designing personalized meals? That’s NutriFix, served hot.',
    problem: 'Users struggle to find meal plans that cater to their specific dietary needs, allergies, and preferences, leading to frustration and unhealthy eating habits.',
    solution: 'NutriFix is a mobile app that uses AI to generate personalized weekly meal plans, complete with recipes and grocery lists, tailored to individual user profiles.',
    myRole: 'Lead Product Designer & UX Researcher',
    toolsUsed: ['Figma', 'Miro', 'Maze', 'Google Analytics'],
    imageUrls: ['https://placehold.co/600x400.png', 'https://placehold.co/600x400.png', 'https://placehold.co/600x400.png'],
    dataAiHints: ['health food', 'mobile app', 'user interface'],
    outcomes: 'Increased user engagement by 40% and a 25% rise in subscription rates within 3 months of launch. Achieved a 4.8-star rating on app stores.',
    learnings: 'The importance of iterative user testing in refining complex AI-driven features. Balancing personalization with simplicity is key for user adoption.',
    review: 'This challenge was like a complex recipe with many ingredients. Learned a ton about user-centric AI. Would definitely "eat" this challenge again!',
    category: "Product Design",
    duration: "6 Weeks",
    featured: true,
  },
  {
    slug: 'eco-tracker-app',
    title: 'EcoTracker: Sustainability Habits',
    hook: 'Making sustainability a daily habit, one green choice at a time.',
    problem: 'People want to live more sustainably but lack accessible tools to track their environmental impact and discover actionable steps.',
    solution: 'EcoTracker is an app that helps users monitor their carbon footprint, adopt eco-friendly habits, and participate in community challenges.',
    myRole: 'UX/UI Designer',
    toolsUsed: ['Adobe XD', 'Canva', 'Typeform'],
    imageUrls: ['https://placehold.co/600x400.png', 'https://placehold.co/600x400.png'],
    dataAiHints: ['nature sustainability', 'eco friendly', 'mobile analytics'],
    outcomes: 'Successfully launched MVP to 1000+ beta users, gathering crucial feedback for future iterations. Featured in a local sustainability blog.',
    learnings: 'Gamification can significantly boost user motivation for behavior change. Clear data visualization is crucial for impact tracking.',
    featured: true,
  },
  {
    slug: 'local-artisan-marketplace',
    title: 'Artisanal Connect: E-commerce Platform',
    hook: 'Connecting local artisans with a global audience, handcrafted with love.',
    problem: 'Local artisans often lack the digital presence and e-commerce tools to reach a wider market for their unique products.',
    solution: 'An online marketplace designed to showcase and sell products from local artisans, featuring rich storytelling and easy-to-use vendor tools.',
    myRole: 'Product Management Intern',
    toolsUsed: ['Notion', 'Jira', 'Google Suite', 'Trello'],
    imageUrls: ['https://placehold.co/600x400.png'],
    dataAiHints: ['pottery artisan', 'craft market'],
    outcomes: 'Onboarded 50+ artisans in the pilot phase. Increased average artisan visibility by 300%.',
    learnings: 'Understanding the specific needs of non-tech-savvy users is critical for platform adoption. Building trust is paramount in a marketplace setting.',
    featured: false,
  },
];

export const toolsData: Tool[] = [
  { id: 'figma', name: 'Figma', icon: '🎨', description: 'My go-to for UI/UX design, prototyping, and collaboration.', category: 'Design' },
  { id: 'canva', name: 'Canva', icon: '🖼️', description: 'Quick graphics, presentations, and social media visuals.', category: 'Design' },
  { id: 'notion', name: 'Notion', icon: '📝', description: 'The brain for all my projects, notes, and documentation.', category: 'Productivity' },
  { id: 'jira', name: 'Jira', icon: '📊', description: 'For agile project management and tracking tasks.', category: 'Productivity' },
  { id: 'miro', name: 'Miro', icon: '💡', description: 'Virtual whiteboard for brainstorming and workshops.', category: 'Collaboration' },
  { id: 'google-analytics', name: 'Google Analytics', icon: '📈', description: 'Understanding user behavior and website performance.', category: 'Analytics' },
  { id: 'slack', name: 'Slack', icon: '💬', description: 'Team communication and collaboration hub.', category: 'Communication' },
  { id: 'vscode', name: 'VS Code', icon: '💻', description: 'For when I dabble in frontend code.', category: 'Development' },
];

export const certificationsData: Certification[] = [
  { id: 'csm', title: 'Certified ScrumMaster® (CSM)', issuingBody: 'Scrum Alliance', date: '2023', emoji: '🛡️', url: '#' },
  { id: 'google-ux', title: 'Google UX Design Professional Certificate', issuingBody: 'Coursera / Google', date: '2022', emoji: '🎓', url: '#' },
  { id: 'digital-marketing', title: 'Advanced Google Analytics', issuingBody: 'Google Skillshop', date: '2023', emoji: '📊', url: '#' },
];

export const skillsData: Skill[] = [
  { id: 'user-research', name: 'User Research', type: 'Hard', description: 'Conducting interviews, surveys, and usability tests.' },
  { id: 'wireframing', name: 'Wireframing & Prototyping', type: 'Hard', description: 'Creating low to high-fidelity designs.' },
  { id: 'product-strategy', name: 'Product Strategy', type: 'Hard', description: 'Market analysis, roadmapping, and feature prioritization.' },
  { id: 'agile-methodologies', name: 'Agile Methodologies', type: 'Hard', description: 'Working in Scrum and Kanban environments.' },
  { id: 'communication', name: 'Communication', type: 'Soft', description: 'Clear and effective stakeholder communication.' },
  { id: 'problem-solving', name: 'Problem Solving', type: 'Soft', description: 'Analytical and creative approaches to challenges.' },
  { id: 'empathy', name: 'Empathy', type: 'Soft', description: 'Understanding user needs and perspectives.' },
  { id: 'teamwork', name: 'Teamwork & Collaboration', type: 'Soft', description: 'Working effectively in cross-functional teams.' },
];

export const activitiesData: Activity[] = [
  { id: 'hackathon-winner', title: 'Hackathon Winner - Innovate Bhopal', description: 'Led a team to 1st place by developing a prototype for a local community support app.', date: '2023', type: 'Extra-Curricular', emoji: '🏆' },
  { id: 'design-club-lead', title: 'University Design Club Lead', description: 'Organized workshops and guest lectures on design thinking and UX.', date: '2022-2023', type: 'Curricular', emoji: '🎨' },
  { id: 'volunteer-coding-tutor', title: 'Volunteer Coding Tutor', description: 'Taught basic web development to underprivileged students.', date: 'Summer 2022', type: 'Extra-Curricular', emoji: '❤️' },
];

export const projectsData: Project[] = [
  { 
    id: 'portfolio-v1', 
    title: 'My First Portfolio Website', 
    description: 'A simple HTML/CSS portfolio showcasing early design projects. Coded with lots of coffee!', 
    techStack: ['HTML', 'CSS', 'JavaScript'], 
    imageUrl: 'https://placehold.co/400x300.png', 
    dataAiHint: 'website design',
    liveUrl: '#',
    emoji: '🌐'
  },
  { 
    id: 'recipe-finder', 
    title: 'QuickRecipe Finder', 
    description: 'A small React app to search recipes based on available ingredients. A fun weekend project.', 
    techStack: ['React', 'API'], 
    imageUrl: 'https://placehold.co/400x300.png', 
    dataAiHint: 'cooking app',
    repoUrl: '#',
    emoji: '🍳'
  },
];

export const timelineEventsData: TimelineEvent[] = [
  { id: '1', year: '2021', title: 'Started University', description: 'Embarked on my journey in Computer Science & Design.', icon: GraduationCap },
  { id: '2', year: '2022', title: 'First Internship', description: 'UX Design Intern at a local startup, learned the ropes of user research.', icon: Briefcase },
  { id: '3', year: '2023', title: 'Led Design Club', description: 'Took initiative to lead the university design club, fostering a creative community.', icon: Users },
  { id: '4', year: 'Present', title: 'Product Management Focus', description: 'Deepening my knowledge in product strategy and interned as a PM.', icon: Lightbulb },
];

export const testimonialsData: Testimonial[] = [
  { id: '1', quote: "Bade Bhai Ji has a knack for understanding user needs and translating them into intuitive designs. A true asset to any team!", author: 'A. Sharma', role: 'Senior PM @ TechSolutions' },
  { id: '2', quote: "Their enthusiasm and creative problem-solving were infectious. Always brought fresh perspectives to our projects.", author: 'R. Patel', role: 'Lead Designer @ CreativeCo' },
  { id: '3', quote: "Working with them was a delight. Great communication skills and a strong commitment to quality work.", author: 'P. Kumar', role: 'Engineering Manager @ InnovateHub' },
];

// This is for the AI skill matcher
export const userPortfolioProjectsForAI: string[] = caseStudiesData.map(cs => `${cs.title}: ${cs.hook}. Problem: ${cs.problem} Solution: ${cs.solution} My Role: ${cs.myRole} Tools: ${cs.toolsUsed.join(', ')}`);
Array.prototype.push.apply(userPortfolioProjectsForAI, projectsData.map(p => `${p.title}: ${p.description} Tech Stack: ${p.techStack.join(', ')}`));

