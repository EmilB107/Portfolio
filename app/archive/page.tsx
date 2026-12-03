import type { Metadata } from "next";
import Link from "next/link";
import ArchiveCard, { type ArchiveProject } from "@/components/ArchiveCard";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Archive | John Emil Bragais",
  description: "A complete archive of projects by John Emil Bragais, software developer.",
};

const projects: ArchiveProject[] = [
  {
    name: "Fitness Haeven",
    year: "2024",
    description:
      "A hobby project: a free fitness resource site with bodyweight and free-weight exercise libraries (form, muscle engagement, and progression guides), ready-to-follow workout routines grouped by equipment and split, an \"Unlocking Series\" for skills like the pull-up and pistol squat, BMI/BMR/TDEE/macro/ideal-weight calculators, a fitness glossary, and a site-wide community chat and feedback widget backed by Supabase.",
    tech: ["Astro", "Tailwind CSS", "JavaScript", "Supabase", "Cloudflare"],
    live: "https://fitnesshaeven.com/",
    desktop: "/assets/imgs/fitnesshaeven.com_(XX-Large).png",
    mobile: "/assets/imgs/fitnesshaeven.com_(Extra Small).png",
  },
  {
    name: "JCash",
    year: "2026",
    description:
      "A full-stack simulated digital wallet with registration, PIN-based session login, cash-in, peer-to-peer transfers, and paged transaction history. Every transfer posts balanced debit/credit ledger entries in a single database transaction, with protection against concurrent overspending and idempotency keys so retried requests never move money twice. Backed by unit, MockMvc, and PostgreSQL integration tests running in GitHub Actions CI.",
    note: "Hosted on Render's free tier — may take 30–60 seconds to load on first sign-in if the server has spun down from inactivity.",
    tech: ["Angular", "TypeScript", "Java 21", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker", "Render"],
    github: "https://github.com/EmilB107/JCash-Banking-App",
    live: "https://jcash-cwha.onrender.com",
    desktop: "/assets/imgs/jcash-cwha.onrender.com_(XX-Large).png",
    mobile: "/assets/imgs/jcash-cwha.onrender.com_(Extra Small).png",
  },
  {
    name: "Pomonotify",
    year: "2026",
    description:
      "A focused work timer combining Pomodoro sessions, task notes, and Spotify music. Features a 25/5/15 minute Pomodoro cycle with auto-switching, a persistent todo list with active task tracking, and an embedded Spotify player with curated study playlists.",
    tech: ["React", "Vite", "Tailwind CSS"],
    github: "https://github.com/EmilB107/Pomonotify",
    live: "https://pomonotify.vercel.app",
    desktop: "/assets/imgs/pomonotify.vercel.app_(XX-Large).png",
    mobile: "/assets/imgs/pomonotify.vercel.app_(Extra Small).png",
  },
  {
    name: "Expense Tracker",
    year: "2025",
    description:
      "A full-featured expense tracking web app built as an internship technical assessment. Features real-time search, weekly ISO 8601 aggregation, confirmation modals, and automatic localStorage persistence — structured with a composable-based architecture separating UI from business logic.",
    tech: ["Vue 3", "Vite", "Tailwind CSS", "localStorage"],
    github: "https://github.com/EmilB107/ExpenseTracker",
    live: "https://emilb107.github.io/ExpenseTracker/",
    desktop: "/assets/imgs/emilb107.github.io_ExpenseTracker_(XX-Large).png",
    mobile: "/assets/imgs/emilb107.github.io_ExpenseTracker_(Extra Small).png",
  },
  {
    name: "Arf & Meow Co.",
    year: "2025",
    description:
      "A product catalog management system with role-based access control for Super Admins, Admins, and Project Managers. Includes inventory tracking, SKU and price management, image uploads, and a full test suite of 61 tests across auth, CRUD, and access control.",
    note: "Hosted on Render's free tier — may take 30–60 seconds to load if the server has spun down from inactivity.",
    tech: ["Laravel 12", "PHP", "MySQL", "Blade", "Docker", "Render"],
    github: "https://github.com/EmilB107/Arf-Meow-Co.",
    live: "https://arf-meow-catalog.onrender.com",
    desktop: "/assets/imgs/arf-meow-catalog.onrender.com_(XX-Large).png",
    mobile: "/assets/imgs/arf-meow-catalog.onrender.com_(Extra Small).png",
  },
  {
    name: "NIGHT-QUEST",
    year: "2025",
    description:
      "A themed quiz application built with vanilla HTML, CSS, and JavaScript. Features custom animations, a dark theme, and responsive layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/EmilB107/NIGHT-QUEST",
    live: "https://emilb107.github.io/NIGHT-QUEST/",
    desktop: "/assets/imgs/emilb107.github.io_NIGHT-QUEST_(XX-Large).png",
    mobile: "/assets/imgs/emilb107.github.io_NIGHT-QUEST_(Extra Small).png",
  },
  {
    name: "Namnam",
    year: "2025",
    description:
      "A responsive restaurant website featuring a menu, reservations, and contact page. Forked from the original group project to apply personal improvements in UI consistency, code quality, and design standards.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/EmilB107/Namnam",
    live: "https://emilb107.github.io/Namnam/",
    desktop: "/assets/imgs/emilb107.github.io_Namnam_(XX-Large).png",
    mobile: "/assets/imgs/emilb107.github.io_Namnam_(Extra Small).png",
  },
  {
    name: "FinalRep World 2025",
    year: "2025",
    description:
      "A website for FinalRep World 2025, a real organization and event. Built independently as a web development activity using vanilla HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/EmilB107/FinalRep",
    live: "https://emilb107.github.io/FinalRep/",
    desktop: "/assets/imgs/emilb107.github.io_FinalRep_(XX-Large).png",
    mobile: "/assets/imgs/emilb107.github.io_FinalRep_(Extra Small).png",
  },
  {
    name: "Animalandia",
    year: "2025",
    description:
      "A C# web app built with ASP.NET Core MVC demonstrating OOP inheritance across animal category models, MVC routing, Razor views, and Bootstrap styling. Includes animal sound playback per category.",
    note: "Hosted on Render's free tier — may take 30–60 seconds to load if the server has spun down from inactivity.",
    tech: ["C#", "ASP.NET Core MVC", ".NET 8", "Bootstrap"],
    github: "https://github.com/EmilB107/Animalandia",
    live: "https://animalandia.onrender.com/",
    desktop: "/assets/imgs/animalandia.onrender.com_(XX-Large).png",
    mobile: "/assets/imgs/animalandia.onrender.com_(Extra Small).png",
  },
];

export default function ArchivePage() {
  return (
    <div className="min-h-screen w-full flex justify-center">
      <div className="w-full max-w-[1280px] px-6 py-12 md:px-12 md:py-16">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-200 font-medium text-sm mb-12 group"
        >
          <ArrowLeftIcon />
          John Emil Bragais
        </Link>

        <h1 className="text-slate-200 text-3xl font-bold tracking-tight mb-2">All Projects</h1>
        <p className="text-slate-400 mb-10">A full archive of things I&apos;ve built.</p>

        <div className="flex flex-col gap-4">
          {projects.map((project) => (
            <ArchiveCard key={project.name} project={project} />
          ))}
        </div>

      </div>
    </div>
  );
}
