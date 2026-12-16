import AWS from '@/components/technologies/AWS';
import BootStrap from '@/components/technologies/BootStrap';
import Bun from '@/components/technologies/Bun';
import CSS from '@/components/technologies/CSS';
import ExpressJs from '@/components/technologies/ExpressJs';
import Figma from '@/components/technologies/Figma';
import Html from '@/components/technologies/Html';
import JavaScript from '@/components/technologies/JavaScript';
import MongoDB from '@/components/technologies/MongoDB';
import NestJs from '@/components/technologies/NestJs';
import NextJs from '@/components/technologies/NextJs';
import NodeJs from '@/components/technologies/NodeJs';
import PostgreSQL from '@/components/technologies/PostgreSQL';
import Postman from '@/components/technologies/Postman';
import Prisma from '@/components/technologies/Prisma';
import ReactIcon from '@/components/technologies/ReactIcon';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import Vercel from '@/components/technologies/Vercel';
export const experiences = [
  {
    isCurrent: true,
    company: 'Grow With Hustler',
    position: 'Co-Founder & Full Stack Developer',
    location: 'Kolkata, India',
    image: '/company/grow-with-hustler.png',
    description: [
      'Co-founded *Grow With Hustler* with Akarsh Jha: a software studio that builds websites, web apps and SaaS products for small businesses and founders.',
      '*Swapno Motors* (EV dealership): built the public website with live inventory and appointment booking, plus *Inventory Pro*, an admin console for chassis-level stock, spare parts, battery warranties, invoices and EMI plans, on Supabase/PostgreSQL with row-level security.',
      '*GymOS*: a gym management product that connects a gym\'s public website to its staff dashboard, with instalment payments, QR check-in, PDF receipts and WhatsApp reminder drafts in English, Bengali and Hindi.',
      'Handle client work end to end: discovery calls, scoping, weekly demos, and deployment on Vercel and Supabase.'
    ],
    startDate: 'January 2026',
    endDate: 'Present',
    website: 'https://growwithhustler.in',
    technologies: [
      { name: 'Next.js', href: 'https://nextjs.org/', icon: <NextJs /> },
      { name: 'React', href: 'https://react.dev/', icon: <ReactIcon /> },
      { name: 'TypeScript', href: 'https://www.typescriptlang.org/', icon: <TypeScript /> },
      { name: 'PostgreSQL', href: 'https://www.postgresql.org/', icon: <PostgreSQL /> },
      { name: 'Tailwind CSS', href: 'https://tailwindcss.com/', icon: <TailwindCss /> },
      { name: 'Vercel', href: 'https://vercel.com/', icon: <Vercel /> }
    ]
  },
  {
    isCurrent: true,
    company: 'Puja Parikrama',
    position: 'Creator & Developer',
    location: 'Kolkata, India',
    image: '/company/puja-parikrama.png',
    description: [
      'Built and run *Puja Parikrama*, a free festival guide and route planner for Kolkata\'s Durga Puja and Chandannagar\'s Jagadhatri Puja, on the web and Android.',
      '2026 season: *20,091 users* (28 times the year before), *3,637 Android installs*, 4,124 Google sign-ins and 2,199 users on the peak day.',
      '671 pandals across 8 districts, a route planner with arrival times, 116 ready-made walking routes and the nearest metro for every stop.',
      'Live crowd and rain reports accepted only from within 500 m of a pandal, live location sharing for groups of up to 8, and offline maps.',
      'Stack: Next.js, Capacitor (Android), MapLibre with OpenFreeMap tiles, Firebase Authentication and Firestore.'
    ],
    startDate: 'September 2025',
    endDate: 'Present',
    website: 'https://www.pujaparikrama.in',
    technologies: [
      { name: 'Next.js', href: 'https://nextjs.org/', icon: <NextJs /> },
      { name: 'TypeScript', href: 'https://www.typescriptlang.org/', icon: <TypeScript /> },
      { name: 'React', href: 'https://react.dev/', icon: <ReactIcon /> },
      { name: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', icon: <JavaScript /> }
    ]
  }
];