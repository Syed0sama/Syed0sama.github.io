import { useEffect, useState } from "react";
import VideoAvatar from "../components/VideoAvatar";
import { FaLinkedinIn, FaFacebookF, FaGithub, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const roles = ["AI Integrations","local AI assistants","scalable web systems", "SAP HANA data solutions"];

function TypedRoles() {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let r = 0;
    let c = roles[0].length;
    let deleting = true;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (deleting) {
        c--;
        if (c <= 0) {
          deleting = false;
          r = (r + 1) % roles.length;
          c = 0;
        }
      } else {
        c++;
        if (c >= roles[r].length) {
          deleting = true;
          setText(roles[r]);
          t = setTimeout(tick, 1800);
          return;
        }
      }
      setText(roles[r].slice(0, c));
      t = setTimeout(tick, deleting ? 28 : 55);
    };
    t = setTimeout(tick, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {text}
      <span className="typed-caret" aria-hidden />
    </>
  );
}


export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="label-mono animate-fade-up"> AI/LLM Engineer · Full Stack Developer · SAP HANA.</p>

            <h1 className="mt-4 max-w-3xl font-display text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[1] tracking-tight text-ink">
              <span className="rise-line"><b>Syed</b></span>
              <span className="rise-line"><b>Muhammad</b></span>
              <span className="rise-line"><b>Osama.</b></span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-5 min-h-[2rem] font-display text-xl font-medium sm:text-2xl">
              <span className="text-ink">I build </span>
              <span className="text-signal"><TypedRoles /></span>
            </p>

            <p className="animate-fade-up-delay-2 mt-4 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
              Building scalable web systems, local AI assistants, and enterprise data solutions from React & Node to SAP HANA.
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <a href="/Syed Muhammad Osama.pdf" className="btn-primary">
                Download Resume
              </a>
              <a href="mailto:syedosama478@gmail.com" className="btn-ghost">
                Contact Me
              </a>
            </div>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/in/syed-osama-4253ba245/"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href="https://www.facebook.com/syed.osama.5872"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="Facebook"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://github.com/Syed0sama/"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="mailto:syedosama478@gmail.com"
                className="social-icon"
                aria-label="Email"
              >
                <HiOutlineMail size={18} />
              </a>
              <a
                href="https://wa.me/+923255433729"
                target="_blank"
                rel="noreferrer"
                className="social-icon"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay-2 w-full">
            <VideoAvatar />
          </div>
        </div>
      </section>

      {/* Objective */}
      <section id="objective" className="mx-auto max-w-6xl px-4 py-16">
        <div className="panel p-6 sm:p-8">
          <div className="scan-overlay" aria-hidden />
          <p className="label-mono">Objective</p>
          <h2 className="page-title mt-2">Career Objective</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-[0.95rem] leading-7 text-mute">
            <p>
              I'm Syed Muhammad Osama, a Full Stack Engineer specializing in AI-driven applications
              and enterprise data systems. My work spans two worlds: building modern, scalable web
              products with React.js, Node.js, PostgreSQL, and MongoDB, and engineering complex data
              transformation, automation, and backend optimization solutions in SAP HANA for
              enterprise environments.
            </p>
            <p>
              One of my proudest builds is Nexus AI an enterprise-grade desktop AI assistant
              developed entirely from scratch, combining local AI processing with a polished,
              production-ready interface. It reflects how I approach every project: strong
              architecture first, then performance, then the details that make software feel
              genuinely usable.
            </p>
            <p>
              I care deeply about writing clean, maintainable code and designing systems that hold
              up under real-world load not just in demos. Whether I'm optimizing a SAP HANA
              pipeline or shipping a new feature end-to-end, I bring the same problem-solving
              mindset and attention to detail, and I thrive in agile, cross-functional teams where
              ideas move fast and execution matters just as much as vision.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}