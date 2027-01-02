import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About | Junjie Liu",
  description:
    "Learn about Junjie Liu’s approach to full-stack and applied AI software, interests in philosophy and psychology, collegiate esports experience, and the work that shaped him.",
};

const qualities = [
  {
    title: "Across the stack",
    detail:
      "I’m most engaged when a problem crosses the interface, API, data model, and infrastructure beneath it.",
  },
  {
    title: "Close to the problem",
    detail:
      "I like turning messy workflows and real-world data into software that feels clear, fast, and dependable.",
  },
  {
    title: "Grounded applied AI",
    detail:
      "I build AI features around real product data—using typed tools, vector retrieval, and measurable evaluations instead of ungrounded prompts.",
  },
];

const aiViews = [
  {
    title: "A tool I use, but don’t fully rely on",
    text: "For coding, I use Claude Code, Codex, and Gemini through Antigravity. I read the major blocks of code, check the tests, and see it running before I trust it. I always do the review myself.",
  },
  {
    title: "What it tends to miss",
    text: "AI often codes for the happy path. I’ve had features fail silently until I noticed that the fallbacks and error handling were missing. It handles the task in front of it but rarely thinks beyond that scope. That’s why I treat it as a collaboration: AI helps with the task, and I keep the bigger picture in mind.",
  },
  {
    title: "What I’m learning now",
    text: "Through my UIUC coursework and by building with new tools, I’m learning how to set limits for an LLM so it stays on task, without losing its ability to come up with new ideas.",
  },
  {
    title: "Why I’m optimistic",
    text: "AI is becoming more general and reaching everyday life, not just tech. I use ChatGPT and Gemini for daily tasks and to help me learn. It has its problems, but I believe the good outweighs the bad.",
  },
];

const personalDetails = [
  {
    title: "Reading",
    text: "I read philosophy and psychology to better understand how people think and how ideas shape the way we live. I’m currently studying The Analects.",
  },
  {
    title: "Competitive gaming",
    text: "I’m a longtime League of Legends player. I competed on UCSB’s collegiate esports team and coached other players—experiences that taught me a lot about preparation, communication, and steady improvement.",
  },
  {
    title: "Favorite food",
    text: "Chinese food, especially noodles, dim sum, dumplings, and buns. I will rarely say no to trying a new noodle place.",
  },
  {
    title: "Work outside tech",
    text: "I’ve worked in a campus dining hall, from cooking to helping manage service, driven for a delivery company, and looked after customers at the front desk of a small local business.",
  },
];

const personalAnswers = [
  {
    question: "What keeps me learning?",
    answer:
      "While studying The Analects, I’ve been thinking about learning as more than collecting what books say. The ideas that stay with me are the ones that align with who I am—and practicing them helps me grow into that person. I’m motivated by work that gives me something meaningful to learn, apply, and improve.",
  },
  {
    question: "How do I like to work?",
    answer:
      "I adapt quickly to different environments. Teams with high standards and a healthy competitive edge push me to learn faster, and I do my best work when that growth leads to a concrete contribution and visible impact.",
  },
  {
    question: "Why computer science?",
    answer:
      "When I was a kid, I wanted to be a scientist because I thought the word meant anyone who made new things. Eventually I narrowed that curiosity to computer science—probably because I already spent so much time on phones and computers that I figured I might as well start building the things that could improve our lives.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page">
      <header className="page-shell about-hero">
        <div className="about-hero-layout">
          <div className="about-hero-copy">
            <h1>About me</h1>
            <div className="about-introduction">
              <p>
                I’m Junjie Liu, a UC Santa Barbara Computer Science graduate and part-time
                online UIUC MCS student focused on full-stack and applied AI software engineering.
              </p>
              <p>
                My projects span full-stack web platforms, real-time desktop integrations,
                mobile apps, vector search, and MCP-powered AI assistants. Across each one, I
                care about making the technical parts connect cleanly in service of a real user need.
              </p>
            </div>
          </div>
          <figure className="about-portrait">
            <Image
              src="/about/junjie-graduation.jpg"
              alt="Junjie Liu in graduation regalia at UC Santa Barbara"
              width={416}
              height={624}
              sizes="(max-width: 900px) 80vw, 360px"
              priority
            />
            <figcaption>UC Santa Barbara · Class of 2026</figcaption>
          </figure>
        </div>
      </header>

      <section className="page-shell about-focus" aria-labelledby="focus-title">
        <div className="about-section-heading">
          <h2 id="focus-title">What I bring</h2>
        </div>
        <div className="about-qualities">
          {qualities.map((quality) => (
            <article key={quality.title}>
              <h3>{quality.title}</h3>
              <p>{quality.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell about-detail-section" aria-labelledby="ai-views-title">
        <div className="about-section-heading">
          <h2 id="ai-views-title">How I think about AI</h2>
        </div>
        <div className="about-detail-list">
          {aiViews.map((detail) => (
            <article key={detail.title}>
              <div>
                <h3>{detail.title}</h3>
                <p>{detail.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell about-detail-section" aria-labelledby="personal-title">
        <div className="about-section-heading">
          <h2 id="personal-title">Outside of software</h2>
        </div>
        <div className="about-detail-list">
          {personalDetails.map((detail) => (
            <article key={detail.title}>
              <div>
                <h3>{detail.title}</h3>
                <p>{detail.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell about-detail-section about-answers" aria-labelledby="answers-title">
        <div className="about-section-heading">
          <h2 id="answers-title">A few answers</h2>
        </div>
        <div className="about-answer-list">
          {personalAnswers.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-current">
        <div className="page-shell about-current-inner">
          <h2>Open to full-time roles</h2>
          <p>
            I’m currently seeking a full-time Full-Stack or Applied AI software engineering
            opportunity where I can contribute across product and systems while continuing
            to grow alongside an experienced team.
          </p>
          <div className="about-links">
            <Link className="text-link" href="/projects">
              See my projects <ArrowRightIcon />
            </Link>
            <Link className="text-link" href="/background">
              Coursework &amp; background <ArrowRightIcon />
            </Link>
            <Link className="text-link" href="/contact">
              Get in touch <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
