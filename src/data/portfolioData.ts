import myToolsIcon from '../assets/my-tools-icon.png';
import toolFigma from '../assets/tool-figma.png';
import toolFramer from '../assets/tool-framer.png';
import toolJittr from '../assets/tool-jittr.png';
import toolProtopie from '../assets/tool-protopie.png';
import toolClaude from '../assets/tool-claude.png';
import toolChatgpt from '../assets/tool-chatgpt.png';
import type { DesktopAppConfig } from '../types/desktop';

export const DESKTOP_APPS: DesktopAppConfig[] = [
  {
    id: 'my-work',
    desktopLabel: ['My Work'],
    taskbarLabel: '📁 My Work',
    windowTitle: 'My Work – Yash Asthana',
    iconEmoji: '📁',
    width: 380,
    bodyHeight: 414,
    defaultPosition: { x: 120, y: 40 },
    menuItems: ['File', 'Edit', 'View', 'Help'],
    statusText: '4 project(s) | Ready',
  },
  {
    id: 'my-tools',
    desktopLabel: ['My Tools'],
    taskbarLabel: '📁 My Tools',
    windowTitle: 'My Tools – Yash Asthana',
    iconImage: myToolsIcon,
    width: 380,
    defaultPosition: { x: 120, y: 150 },
    menuItems: ['File', 'Edit', 'View', 'Help'],
    statusText: '6 AI-Driven Skills',
  },
  {
    id: 'about-me',
    desktopLabel: ['About Me'],
    taskbarLabel: '👤 About Me',
    windowTitle: 'About Yash',
    iconEmoji: '👤',
    width: 340,
    bodyHeight: 392,
    defaultPosition: { x: 160, y: 40 },
    menuItems: ['File', 'Edit', 'View', 'Help'],
    statusText: 'Yash.Asthana — Product Designer',
  },
  {
    id: 'resume',
    desktopLabel: ['Resume'],
    taskbarLabel: '📄 Resume',
    windowTitle: 'Resume – Yash Asthana',
    iconEmoji: '📄',
    width: 320,
    defaultPosition: { x: 110, y: 60 },
    menuItems: ['File', 'Edit', 'View', 'Help'],
    statusText: 'resume_yash_asthana.pdf',
  },
  {
    id: 'contact',
    desktopLabel: ['Contact'],
    taskbarLabel: '📧 Contact',
    windowTitle: 'Contact Yash',
    iconEmoji: '📧',
    width: 300,
    defaultPosition: { x: 200, y: 120 },
    statusText: '4 contact method(s)',
  },
  {
    id: 'recycle-bin',
    desktopLabel: ['Recycle Bin'],
    taskbarLabel: '🗑️ Recycle Bin',
    windowTitle: 'Recycle Bin',
    iconEmoji: '🗑️',
    width: 299,
    defaultPosition: { x: 160, y: 80 },
    menuItems: ['File', 'Empty Recycle Bin'],
    statusText: '0 object(s)',
  },
  {
    id: 'internet-explorer',
    desktopLabel: ['Internet', 'Explorer'],
    taskbarLabel: '🌐 Internet',
    windowTitle: 'Yash Asthana – Internet Explorer',
    iconEmoji: '🌐',
    width: 360,
    defaultPosition: { x: 160, y: 120 },
    statusText: 'Done | 🔒 Internet',
  },
];

export interface WorkProject {
  title: string;
  description: string;
  url: string;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    title: '🍟 Swiggy Group Mode UX',
    description:
      'I designed Swiggy Group Mode - a product thinking-led UX concept that simplifies shared decision-making, reduces friction, and helps users move from chaos to checkout faster.',
    url: 'https://www.behance.net/gallery/246268171/Swiggy-Group-Mode-UX',
  },
  {
    title: '🍕 Zomato UX Intervention',
    description:
      'Redesigning the food ordering experience to reduce decision fatigue. A deep dive into choice architecture, cognitive load, and micro-interaction design.',
    url: 'https://www.behance.net/gallery/245496091/Zomato-Case-Study',
  },
  {
    title: '🌙 Twilight Transition – Instagram Sleep UX',
    description:
      'UX intervention to reduce revenge bedtime procrastination. Designing gentle friction and awareness patterns within social media environments.',
    url: 'https://www.behance.net/gallery/245341791/Twilight-Transition',
  },
  {
    title: '💳 FinFlow - Fintech Landing Page UX',
    description:
      'Designed FinFlow, focusing on creating a clean, modern interface that clearly communicates the product and builds trust with users.',
    url: 'https://www.behance.net/gallery/245835811/Fintech-Landing-Page-Case-Study',
  },
];

export interface ToolItem {
  name: string;
  image: string;
  cropped?: boolean;
}

export const TOOL_ITEMS: ToolItem[] = [
  { name: 'Figma', image: toolFigma },
  { name: 'Framer', image: toolFramer, cropped: true },
  { name: 'Jittr', image: toolJittr },
  { name: 'Protopie', image: toolProtopie },
  { name: 'Claude AI', image: toolClaude },
  { name: 'ChatGpt', image: toolChatgpt },
];

export const ABOUT_SKILLS_ROWS: string[][] = [
  ['UX Research', 'Interaction Design', 'Figma'],
  ['Prototyping', 'Brand Identity', 'Usability Testing'],
  ['Wireframing', 'Design Systems', 'UI', 'UX'],
];

export const ABOUT_EDUCATION = [
  {
    degree: 'B.E Civil Engineering',
    school: 'Ramaiah Institute of Technology (2019 - 2023)',
  },
  {
    degree: 'Product Design Fellowship',
    school: 'NextLeap (Oct 2025 - Mar 2026)',
  },
];

export const ABOUT_CERTIFICATES = [
  { label: 'Product Design Fellowship' },
  {
    label: 'AI - Driven Product Design',
    url: 'https://www.linkedin.com/learning/certificates/7d25e4aaeb4ba116567e6399d14f90cc4d948c7b6b8e3b969cb2112702d1b4f5?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BO3CZRI8%2BTGSww2F7z9KxYw%3D%3D',
  },
  {
    label: 'Google UX Design',
    url: 'https://www.coursera.org/account/accomplishments/professional-cert/HTGJ9Q3N3GHG?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=prof',
  },
];

export const RESUME_PROFILE = [
  { label: 'Name:', value: 'Yash Asthana' },
  { label: 'Role:', value: 'Product Designer | UI UX Designer' },
  { label: 'Experience:', value: '4+ Years' },
  { label: 'Location:', value: 'Lucknow, India' },
];

export const RESUME_SPECIALIZATIONS = [
  '• UX Research & User Testing',
  '• Interaction & Interface Design',
  '• Digital Product Experiences',
  '• Design Systems & Figma',
  '• Brand Identity Design',
];

export const RESUME_PDF_URL =
  'https://drive.google.com/file/d/1eAdMsf-1oeweFRc7wfdASYrkPJfxSfgQ/view?usp=sharing';

export const CONTACT_METHODS = [
  {
    icon: '📧',
    label: 'Email',
    display: 'yashasthana10@gmail.com',
    href: 'mailto:yashasthana10@gmail.com',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    display: 'linkedin.com/in/yashasthanaa',
    href: 'https://www.linkedin.com/in/yashasthanaa/',
  },
  {
    icon: '🎨',
    label: 'Behance',
    display: 'behance.net/yashasthana',
    href: 'https://www.behance.net/yashasthana',
  },
];

export const BEHANCE_URL = 'https://www.behance.net/yashasthana';
