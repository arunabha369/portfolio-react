import Appwrite from '@/components/technologies/Appwrite';
import Bun from '@/components/technologies/Bun';
import CSS from '@/components/technologies/CSS';
import ExpressJs from '@/components/technologies/ExpressJs';
import Github from '@/components/technologies/Github';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import MDXIcon from '@/components/technologies/MDXIcon';
import MongoDB from '@/components/technologies/MongoDB';
import Motion from '@/components/technologies/Motion';
import Netlify from '@/components/technologies/Netlify';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import Sanity from '@/components/technologies/Sanity';
import Shadcn from '@/components/technologies/Shadcn';
import SocketIo from '@/components/technologies/SocketIo';
import TailwindCss from '@/components/technologies/TailwindCss';
import ThreeJs from '@/components/technologies/ThreeJs';
import TypeScript from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';

export const projects = [
    {
        title: "Puja Parikrama",
        description: "A free festival guide and route planner for Kolkata's Durga Puja and Chandannagar's Jagadhatri Puja, on the web and Android. 20,091 users in the 2026 season: 671 pandals, 116 ready-made walking routes, live crowd reports and offline maps.",
        image: '/project/pujaparikrama-v2.png',
        link: 'https://www.pujaparikrama.in',
        live: 'https://www.pujaparikrama.in',
        technologies: [
            { name: 'Next.js', icon: <NextJs key="nextjs" /> },
            { name: 'TypeScript', icon: <TypeScript key="ts" /> },
            { name: 'React', icon: <ReactIcon key="react" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/puja-parikrama-v2',
        isWorking: true,
        featured: true
    },
    {
        title: "GymOS",
        description: "A gym management product that connects a gym's public website to its staff dashboard: enquiries, enrolment, instalment payments with PDF receipts, QR check-in and WhatsApp reminder drafts in English, Bengali and Hindi. Try the owner demo.",
        image: '/project/gymos.png',
        link: 'https://gymos-swart-ten.vercel.app/demo',
        github: 'https://github.com/arunabha369/gymos',
        live: 'https://gymos-swart-ten.vercel.app/demo',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
            { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/gymos',
        isWorking: true
    },
    {
        title: "Inventory Pro",
        description: "Inventory and sales console built for Swapno Motors, an EV dealership: chassis-level stock, spare parts, battery warranties, invoices and EMI plans, on Supabase with row-level security. Client work at Grow With Hustler; the link opens the walkthrough video.",
        image: '/project/inventory-pro.jpg',
        link: 'https://www.youtube.com/watch?v=HU94bz1KX4A',
        github: 'https://github.com/arunabha369/inventory-pro',
        live: 'https://www.youtube.com/watch?v=HU94bz1KX4A',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'TypeScript', icon: <TypeScript key="ts" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/inventory-pro',
        isWorking: true
    },
    {
        title: "Aahar Sathi",
        description: "A diet companion that builds a personalised 7-day Indian meal plan with calorie and macro targets, a grocery list and progress charts: 105 regional recipes, fasting modes for Navratri, Ekadashi and Ramadan, and a household mode.",
        image: '/project/aahar-sathi.png',
        link: 'https://aaharsathi.in/',
        github: 'https://github.com/arunabha369/aahar-sathi',
        live: 'https://aaharsathi.in/',
        technologies: [
            { name: 'Next.js', icon: <NextJs key="nextjs" /> },
            { name: 'TypeScript', icon: <TypeScript key="ts" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/aahar-sathi',
        isWorking: true
    },
    {
        title: "InstaCart",
        description: "A full-stack grocery delivery platform with customer, admin and delivery-partner portals: Stripe checkout confirmed by webhook, live rider tracking on a map, OTP-verified delivery and automatic rider assignment with background jobs.",
        image: '/project/instacart.jpg',
        link: 'https://github.com/arunabha369/grocery-delivery-fullstack',
        github: 'https://github.com/arunabha369/grocery-delivery-fullstack',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'TypeScript', icon: <TypeScript key="ts" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'Prisma', icon: <Prisma key="prisma" /> },
            { name: 'PostgreSQL', icon: <PostgreSQL key="postgresql" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/instacart',
        isWorking: false
    },
    {
        title: "PurohitConnect",
        description: "Book verified purohits for Vedic ceremonies, with separate workspaces for families, priests and admins. Unit tests (Vitest) and end-to-end tests (Playwright) with accessibility scans run in GitHub Actions on every pull request.",
        image: '/project/purohit-connect.png',
        link: 'https://purohit-connect-kohl.vercel.app',
        github: 'https://github.com/arunabha369/purohit-connect',
        live: 'https://purohit-connect-kohl.vercel.app',
        technologies: [
            { name: 'Next.js', icon: <NextJs key="nextjs" /> },
            { name: 'TypeScript', icon: <TypeScript key="ts" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/purohit-connect',
        isWorking: true
    },
    {
        title: "HRSphere",
        description: "An HR system for small and mid-sized companies: geofenced attendance, one-click payroll with PDF payslips, leave, expenses, a 6-stage hiring pipeline and reports, with end-to-end API tests run in CI.",
        image: '/project/hrsphere.png',
        link: 'https://hrsphere.arunabha.dev/',
        live: 'https://hrsphere.arunabha.dev/',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/hrsphere',
        isWorking: true
    },
    {
        title: "CodeMate",
        description: "A platform for developers to find coding partners and hackathon teammates through a swipe-style feed, with GitHub and LinkedIn sign-in and real-time chat between matches.",
        image: '/project/codemate.png',
        link: 'https://codemate.arunabha.dev/',
        github: 'https://github.com/arunabha369/CodeMate',
        live: 'https://codemate.arunabha.dev/',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'MongoDB', icon: <MongoDB key="mongodb" /> },
            { name: 'Socket.io', icon: <SocketIo key="socketio" /> },
            { name: 'Motion', icon: <Motion key="motion" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/codemate',
        isWorking: true
    },
    {
        title: "Grow With Hustler",
        description: "The website for Grow With Hustler, the software studio I co-founded: websites, web apps and SaaS products for small businesses and founders.",
        image: '/project/grow-with-hustler.png',
        link: 'https://growwithhustler.in',
        github: 'https://github.com/arunabha369/Gwh',
        live: 'https://growwithhustler.in',
        technologies: [
            { name: 'Next.js', icon: <NextJs key="nextjs" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'MongoDB', icon: <MongoDB key="mongodb" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/grow-with-hustler',
        isWorking: true
    },
    {
        title: "Portfolio AI Chatbot",
        description: "The assistant on this site: answers questions about my skills and projects with retrieval-augmented generation over my own documents, using local bge-small embeddings, an HNSWLib index and gpt-oss-120b on Groq via LangChain.js.",
        image: '/project/portfolio-chatbot.png',
        link: 'https://github.com/arunabha369/portfolio-chatbot',
        github: 'https://github.com/arunabha369/portfolio-chatbot',
        technologies: [
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'JavaScript', icon: <JavaScript key="js" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/portfolio-chatbot',
        isWorking: true
    },
    {
        title: "Bharat Darshan (SIH 2025)",
        description: "Our Smart India Hackathon 2025 entry (Heritage & Culture), which I led as team leader: a web platform for exploring India's monuments, festivals, art and traditions. I built the frontend; the link opens our demo video.",
        image: '/project/bharatdarshan.png',
        link: 'https://youtu.be/wBVgNcN0CbM',
        github: 'https://github.com/arunabha369/Bharat-Darshan',
        live: 'https://youtu.be/wBVgNcN0CbM',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'JavaScript', icon: <JavaScript key="js" /> },
            { name: 'HTML', icon: <Html key="html" /> },
            { name: 'CSS', icon: <CSS key="css" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/bharat-darshan',
        isWorking: false
    },
    {
        title: "Puja Parikrama (2025 version)",
        description: "The first version of Puja Parikrama: a vanilla JavaScript pandal-hopping planner with Leaflet maps, Firebase sign-in and PDF itineraries, used by 700+ people in 2025. Replaced by the 2026 rebuild above.",
        image: '/project/pujaparikrama.png',
        link: 'https://github.com/arunabha369/puja-parikrama',
        github: 'https://github.com/arunabha369/puja-parikrama',
        technologies: [
            { name: 'HTML', icon: <Html key="html" /> },
            { name: 'CSS', icon: <CSS key="css" /> },
            { name: 'JavaScript', icon: <JavaScript key="js" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/puja-parikrama',
        isWorking: false
    },
    {
        title: "Portfolio Website",
        description: "A modern, high-performance portfolio website designed to showcase my journey as a Full Stack Developer. Built with a focus on speed, aesthetics, and user experience.",
        image: '/project/portfolio-website.png',
        link: 'https://arunabha.dev',
        github: 'https://github.com/arunabha369/portfolio-react',
        live: 'https://arunabha.dev',
        technologies: [
            { name: 'React', icon: <ReactIcon key="react" /> },
            { name: 'Tailwind CSS', icon: <TailwindCss key="tailwind" /> },
            { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
            { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
            { name: 'Express', icon: <ExpressJs key="express" /> },
            { name: 'Motion', icon: <Motion key="motion" /> }
        ],
        details: true,
        projectDetailsPageSlug: '/projects/portfolio-website',
        isWorking: true
    }
];
