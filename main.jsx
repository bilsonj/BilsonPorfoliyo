// // import React, { useEffect, useState } from "react";
// // import { createRoot } from "react-dom/client";
// // import {
// //   ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, MapPin,
// //   Smartphone, Globe, Database, Download, Menu, X, Sparkles, BriefcaseBusiness
// // } from "lucide-react";
// // import "./style.css";

// // const skills = [
// //   { title: "Mobile development", icon: Smartphone, items: ["React Native", "Mobile UI/UX", "REST API Integration"] },
// //   { title: "Web development", icon: Globe, items: ["React JS", ".NET", "HTML", "CSS", "Bootstrap", "Thymeleaf"] },
// //   { title: "Languages", icon: Code2, items: ["JavaScript (ES6+)", "Java", "C#"] },
// //   { title: "Database & tools", icon: Database, items: ["MySQL", "Git", "GitHub Copilot", "Claude Code", "Antigravity"] }
// // ];

// // const projects = [
// //   {
// //     number: "01", name: "Broilo Distributor App", type: "React Native · Mobile",
// //     description: "A distributor management application for order, inventory, and retailer management, with real-time API synchronization.",
// //     tags: ["React Native", "REST API", "JavaScript"],
// //     note: "Mobile application"
// //   },
// //   {
// //     number: "02", name: "FilmBooking Web Application", type: "Java · Web",
// //     description: "A web application that allows users to browse movie showtimes and book movie tickets.",
// //     tags: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
// //     note: "Full-stack web application"
// //   },
// //   {
// //     number: "03", name: "COVID Case Tracker", type: "Web development",
// //     description: "A web application built to record and display COVID case data in a clear, accessible interface.",
// //     tags: ["HTML", "CSS", "JavaScript"],
// //     note: "Web application"
// //   }
// // ];

// // function ParticleField() {
// //   return <div className="particle-field" aria-hidden="true">
// //     {Array.from({ length: 34 }, (_, i) => <i key={i} style={{
// //       "--x": `${(i * 37 + 7) % 100}%`,
// //       "--y": `${(i * 61 + 9) % 100}%`,
// //       "--delay": `${(i % 11) * -0.7}s`,
// //       "--duration": `${7 + (i % 8)}s`,
// //       "--size": `${2 + (i % 3)}px`
// //     }} />)}
// //   </div>;
// // }

// // function App() {
// //   const [menuOpen, setMenuOpen] = useState(false);
// //   const [scrolled, setScrolled] = useState(false);

// //   useEffect(() => {
// //     const onScroll = () => setScrolled(window.scrollY > 24);
// //     window.addEventListener("scroll", onScroll);
// //     const observer = new IntersectionObserver(entries => {
// //       entries.forEach(entry => {
// //         if (entry.isIntersecting) {
// //           entry.target.classList.add("visible");
// //           observer.unobserve(entry.target);
// //         }
// //       });
// //     }, { threshold: 0.12 });
// //     document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
// //     return () => {
// //       window.removeEventListener("scroll", onScroll);
// //       observer.disconnect();
// //     };
// //   }, []);

// //   const closeMenu = () => setMenuOpen(false);
// //   const nav = [["Home", "#home"], ["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];

// //   return <>
// //     <div className="background-glow" />
// //     <ParticleField />
// //     <header className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}>
// //       <a className="brand" href="#home" onClick={closeMenu}><span>B</span>ILSON<span className="brand-dot">.</span></a>
// //       <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
// //       <nav className={menuOpen ? "nav nav-open" : "nav"}>
// //         {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
// //         <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
// //       </nav>
// //     </header>

// //     <main>
// //       <section className="hero section-wrap" id="home">
// //         <div className="hero-copy">
// //           <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
// //           <p className="hero-kicker">HELLO, I'M</p>
// //           <h1>Bilson <span>J.</span></h1>
// //           <h2>Building digital experiences<br /><em>that make an impact.</em></h2>
// //           <p className="hero-description">React Native Developer & Web Developer with 1.5 years of professional experience building cross-platform mobile apps and responsive web applications.</p>
// //           <div className="hero-actions">
// //             <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
// //             <a className="button button-ghost" href="/BilsonJ_Resume.pdf" download><Download size={17}/> Download CV</a>
// //           </div>
// //           <div className="hero-meta">
// //             <span><MapPin size={15}/> Rameswaram, Tamil Nadu</span>
// //             <span><BriefcaseBusiness size={15}/> 1.5 years experience</span>
// //           </div>
// //         </div>
// //         <div className="hero-visual">
// //           <div className="orbit orbit-one" /><div className="orbit orbit-two" />
// //           <div className="portrait-frame">
// //             <div className="portrait-topline"><span>PROFILE / 001</span><span className="live-mark">● ONLINE</span></div>
// //             <img src="/profile.png" alt="Professional portrait of Bilson J" />
// //             <div className="portrait-caption"><span>DEVELOPER</span><strong>React Native <b>+</b> Web</strong></div>
// //           </div>
// //           <div className="float-card float-card-top"><Sparkles size={16}/><span>Clean code<br/><b>Better experiences</b></span></div>
// //           <div className="float-card float-card-bottom"><Code2 size={18}/><span>Turning ideas<br/><b>into products</b></span></div>
// //           <div className="hero-index">01 <i /> 06</div>
// //         </div>
// //         <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
// //       </section>

// //       <section className="section section-wrap" id="about">
// //         <div className="section-heading reveal"><p className="eyebrow">01 / ABOUT ME</p><h2>Curious mind.<br/><em>Builder's mindset.</em></h2></div>
// //         <div className="about-grid">
// //           <div className="about-text reveal">
// //             <p className="lead">I’m a developer who enjoys turning ideas into useful, reliable digital products.</p>
// //             <p>My experience spans cross-platform mobile development with React Native and responsive web development. I enjoy creating reusable UI components, integrating APIs, solving problems, and improving application performance.</p>
// //             <p>I value clean, maintainable code and collaboration with designers and backend developers to deliver production-ready applications.</p>
// //           </div>
// //           <div className="stat-grid reveal">
// //             <div className="stat-card"><strong>20<span>+</span></strong><small>Mobile screens developed</small></div>
// //             <div className="stat-card"><strong>50<span>+</span></strong><small>UI & functional issues fixed</small></div>
// //             <div className="stat-card"><strong>30<span>%</span></strong><small>Less effort with reusable components</small></div>
// //             <div className="stat-card"><strong>1.5</strong><small>Years of professional experience</small></div>
// //           </div>
// //         </div>
// //       </section>

// //       <section className="section section-wrap" id="skills">
// //         <div className="section-heading reveal"><p className="eyebrow">02 / WHAT I WORK WITH</p><h2>My technical <em>toolkit.</em></h2><p className="section-subtitle">Tools and technologies I use to bring products to life.</p></div>
// //         <div className="skills-grid">
// //           {skills.map(({ title, icon: Icon, items }, index) => <article className="skill-card reveal" key={title} style={{ transitionDelay: `${index * 90}ms` }}>
// //             <div className="skill-icon"><Icon size={22}/></div><h3>{title}</h3>
// //             <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
// //           </article>)}
// //         </div>
// //       </section>

// //       <section className="section section-wrap" id="experience">
// //         <div className="section-heading reveal"><p className="eyebrow">03 / EXPERIENCE</p><h2>Where I've <em>grown.</em></h2></div>
// //         <div className="timeline reveal">
// //           <div className="timeline-marker" />
// //           <div className="timeline-content">
// //             <div className="timeline-top"><div><h3>Mobile App Developer</h3><p>Ozzitech · React Native</p></div><span>JUN 2025 — JUL 2026</span></div>
// //             <ul>
// //               <li>Developed 20+ cross-platform mobile screens using reusable React Native components.</li>
// //               <li>Integrated REST APIs for distributor, product, and order data synchronization.</li>
// //               <li>Improved performance by resolving memory leaks, reducing crashes, and improving responsiveness.</li>
// //               <li>Diagnosed and fixed 50+ UI and functional issues while collaborating with design and backend teams.</li>
// //               <li>Participated in testing, deployment, and post-release maintenance.</li>
// //             </ul>
// //           </div>
// //         </div>
// //         <div className="timeline reveal">
// //           <div className="timeline-marker" />
// //           <div className="timeline-content">
// //             <div className="timeline-top"><div><h3>Software Development Intern</h3><p>Inmakes · Full-stack Web Development</p></div><span>6 MONTHS</span></div>
// //             <p className="timeline-description">Training in Java, MySQL, Servlet, Hibernate, Spring Boot, HTML, CSS, JavaScript, and Thymeleaf. Built FilmBooking and COVID Case Tracker applications.</p>
// //           </div>
// //         </div>
// //       </section>

// //       <section className="section section-wrap" id="projects">
// //         <div className="section-heading reveal"><p className="eyebrow">04 / SELECTED WORK</p><h2>Projects with <em>purpose.</em></h2><p className="section-subtitle">A selection of applications and web projects I've worked on.</p></div>
// //         <div className="projects-grid">
// //           {projects.map(project => <article className="project-card reveal" key={project.number}>
// //             <div className="project-card-top"><span>PROJECT / {project.number}</span><ArrowUpRight size={20}/></div>
// //             <div className="project-art"><div className="art-orb"/><Code2 size={48}/><span>{project.note}</span></div>
// //             <p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
// //             <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
// //           </article>)}
// //         </div>
// //       </section>

// //       <section className="section section-wrap education-section">
// //         <div className="section-heading reveal"><p className="eyebrow">05 / EDUCATION</p><h2>Learning is <em>ongoing.</em></h2></div>
// //         <div className="education-card reveal"><div className="education-icon">B.E.</div><div><h3>Bachelor of Engineering — Computer Science</h3><p>Anna University, Chennai</p><span>July 2019 — April 2023 · 78%</span></div></div>
// //       </section>

// //       <section className="contact-section section-wrap" id="contact">
// //         <div className="contact-panel reveal">
// //           <p className="eyebrow">06 / GET IN TOUCH</p><h2>Have a project<br/>in <em>mind?</em></h2>
// //           <p className="contact-copy">I'm open to discussing developer opportunities, collaborations, and interesting ideas. Let's connect.</p>
// //           <a className="button button-primary" href="mailto:bilsonjildas27@gmail.com">Say hello <ArrowUpRight size={17}/></a>
// //           <div className="contact-details">
// //             <a href="mailto:bilsonjildas27@gmail.com"><Mail size={17}/> bilsonjildas27@gmail.com</a>
// //             <a href="tel:+918438061570">+91 84380 61570</a>
// //           </div>
// //         </div>
// //       </section>
// //     </main>

// //     <footer className="footer section-wrap">
// //       <a className="brand" href="#home"><span>B</span>ILSON<span className="brand-dot">.</span></a>
// //       <p>Designed & built with care · © {new Date().getFullYear()} Bilson J</p>
// //       <div className="socials">
// //         <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
// //         <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
// //         <a href="mailto:bilsonjildas27@gmail.com" aria-label="Email"><Mail size={18}/></a>
// //       </div>
// //     </footer>
// //   </>;
// // }

// // createRoot(document.getElementById("root")).render(<App />);



// import React, { useEffect, useState } from "react";
// import { createRoot } from "react-dom/client";
// import {
//   ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, MapPin,
//   Smartphone, Globe, Database, Download, Menu, X, Sparkles,
//   BriefcaseBusiness
// } from "lucide-react";
// import "./style.css";

// const skills = [
//   { title: "Mobile development", icon: Smartphone, items: ["React Native", "Mobile UI/UX", "REST API Integration"] },
//   { title: "Web development", icon: Globe, items: ["React JS", ".NET", "HTML", "CSS", "Bootstrap", "Thymeleaf"] },
//   { title: "Languages", icon: Code2, items: ["JavaScript (ES6+)", "Java", "C#"] },
//   { title: "Database & tools", icon: Database, items: ["MySQL", "Git", "GitHub Copilot", "Claude Code", "Antigravity"] }
// ];

// const projects = [
//   {
//     number: "01",
//     name: "Broilo Distributor App",
//     type: "React Native · Mobile",
//     description: "A distributor management application for order, inventory, and retailer management, with real-time API synchronization.",
//     tags: ["React Native", "REST API", "JavaScript"],
//     note: "Mobile application"
//   },
//   {
//     number: "02",
//     name: "FilmBooking Web Application",
//     type: "Java · Web",
//     description: "A web application that allows users to browse movie showtimes and book movie tickets.",
//     tags: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
//     note: " web application"
//   },
//   {
//     number: "03",
//     name: "COVID Case Tracker",
//     type: "Web development",
//     description: "A web application built to record and display COVID case data in a clear, accessible interface.",
//     tags: ["HTML", "CSS", "JavaScript"],
//     note: "Web application"
//   }
// ];

// function ParticleField() {
//   return (
//     <div className="particle-field" aria-hidden="true">
//       {Array.from({ length: 34 }, (_, i) => (
//         <i
//           key={i}
//           style={{
//             "--x": `${(i * 37 + 7) % 100}%`,
//             "--y": `${(i * 61 + 9) % 100}%`,
//             "--delay": `${(i % 11) * -0.7}s`,
//             "--duration": `${7 + (i % 8)}s`,
//             "--size": `${2 + (i % 3)}px`
//           }}
//         />
//       ))}
//     </div>
//   );
// }

// function App() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 24);

//     window.addEventListener("scroll", onScroll);

//     // Scroll reveal animation
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       {
//         threshold: 0.12,
//         rootMargin: "0px 0px -40px 0px"
//       }
//     );

//     document.querySelectorAll(".reveal").forEach((element) => {
//       observer.observe(element);
//     });

//     return () => {
//       window.removeEventListener("scroll", onScroll);
//       observer.disconnect();
//     };
//   }, []);

//   const closeMenu = () => setMenuOpen(false);

//   const nav = [
//     ["Home", "#home"],
//     ["About", "#about"],
//     ["Skills", "#skills"],
//     ["Experience", "#experience"],
//     ["Projects", "#projects"],
//     ["Contact", "#contact"]
//   ];

//   return (
//     <>
//       <div className="background-glow" />
//       <ParticleField />

//       <header className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}>
//         <a className="brand" href="#home" onClick={closeMenu}>
//           <span>B</span>ILSON<span className="brand-dot">.</span>
//         </a>

//         <button
//           className="menu-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle navigation"
//         >
//           {menuOpen ? <X /> : <Menu />}
//         </button>

//         <nav className={menuOpen ? "nav nav-open" : "nav"}>
//           {nav.map(([label, href]) => (
//             <a key={href} href={href} onClick={closeMenu}>
//               {label}
//             </a>
//           ))}
//           <a className="nav-cta" href="#contact" onClick={closeMenu}>
//             Let's talk <ArrowUpRight size={15} />
//           </a>
//         </nav>
//       </header>

//       <main>
//         {/* HERO */}
//         <section className="hero section-wrap" id="home">
//           <div className="hero-copy">
//             <div className="eyebrow">
//               <span className="status-dot" />
//               AVAILABLE FOR OPPORTUNITIES
//             </div>

//             <p className="hero-kicker">HELLO, I'M</p>
//             <h1>Bilson <span>J.</span></h1>

//             <h2>
//               Building digital experiences
//               <br />
//               <em>that make an impact.</em>
//             </h2>

//             <p className="hero-description">
//               React Native Developer & Web Developer with 1.5 years of
//               professional experience building cross-platform mobile apps
//               and responsive web applications.
//             </p>

//             <div className="hero-actions">
//               <a className="button button-primary" href="#projects">
//                 Explore my work <ArrowUpRight size={17} />
//               </a>

//               <a className="button button-ghost" href="/BilsonJ_Resume.pdf" download>
//                 <Download size={17} /> Download CV
//               </a>
//             </div>

//             <div className="hero-meta">
//               <span><MapPin size={15} /> Rameswaram, Tamil Nadu</span>
//               <span><BriefcaseBusiness size={15} /> 1.5 years experience</span>
//             </div>
//           </div>

//           <div className="hero-visual">
//             <div className="orbit orbit-one" />
//             <div className="orbit orbit-two" />

//             <div className="portrait-frame reveal">
//               <div className="portrait-topline">
//                 <span>PROFILE / 001</span>
//                 <span className="live-mark">● ONLINE</span>
//               </div>

//               <img src="/profile.png" alt="Professional portrait of Bilson J" />

//               <div className="portrait-caption">
//                 <span>DEVELOPER</span>
//                 <strong>React Native <b>+</b> Web</strong>
//               </div>
//             </div>

//             <div className="float-card float-card-top reveal">
//               <Sparkles size={16} />
//               <span>Clean code<br /><b>Better experiences</b></span>
//             </div>

//             <div className="float-card float-card-bottom reveal">
//               <Code2 size={18} />
//               <span>Turning ideas<br /><b>into products</b></span>
//             </div>

//             <div className="hero-index">01 <i /> 06</div>
//           </div>

//           <a href="#about" className="scroll-cue">
//             <span>SCROLL TO EXPLORE</span>
//             <ArrowDown size={15} />
//           </a>
//         </section>

//         {/* ABOUT */}
//         <section className="section section-wrap" id="about">
//           <div className="section-heading reveal">
//             <p className="eyebrow">01 / ABOUT ME</p>
//             <h2>Curious mind.<br /><em>Builder's mindset.</em></h2>
//           </div>

//           <div className="about-grid">
//             <div className="about-text reveal">
//               <p className="lead">
//                 I’m a developer who enjoys turning ideas into useful,
//                 reliable digital products.
//               </p>
//               <p>
//                 My experience spans cross-platform mobile development with
//                 React Native and responsive web development. I enjoy creating
//                 reusable UI components, integrating APIs, solving problems,
//                 and improving application performance.
//               </p>
//               <p>
//                 I value clean, maintainable code and collaboration with
//                 designers and backend developers to deliver production-ready
//                 applications.
//               </p>
//             </div>

//             <div className="stat-grid">
//               {[
//                 ["100", "+", "Mobile screens developed"],
//                 ["150", "+", "UI & functional issues fixed"],
//                 ["30", "%", "Less effort with reusable components"],
//                 ["1.5", "", "Years of professional experience"]
//               ].map(([number, suffix, label], index) => (
//                 <div
//                   className="stat-card reveal"
//                   key={label}
//                   style={{ transitionDelay: `${index * 120}ms` }}
//                 >
//                   <strong>{number}<span>{suffix}</span></strong>
//                   <small>{label}</small>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* SKILLS */}
//         <section className="section section-wrap" id="skills">
//           <div className="section-heading reveal">
//             <p className="eyebrow">02 / WHAT I WORK WITH</p>
//             <h2>My technical <em>toolkit.</em></h2>
//             <p className="section-subtitle">
//               Tools and technologies I use to bring products to life.
//             </p>
//           </div>

//           <div className="skills-grid">
//             {skills.map(({ title, icon: Icon, items }, index) => (
//               <article
//                 className="skill-card reveal"
//                 key={title}
//                 style={{ transitionDelay: `${index * 120}ms` }}
//               >
//                 <div className="skill-icon">
//                   <Icon size={22} />
//                 </div>
//                 <h3>{title}</h3>

//                 <div className="tag-list">
//                   {items.map((item) => (
//                     <span className="tag" key={item}>{item}</span>
//                   ))}
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* EXPERIENCE */}
//         <section className="section section-wrap" id="experience">
//           <div className="section-heading reveal">
//             <p className="eyebrow">03 / EXPERIENCE</p>
//             <h2>Where I've <em>grown.</em></h2>
//           </div>

//           <div className="timeline">
//             <div className="timeline-marker" />

//             <div className="timeline-content reveal">
//               <div className="timeline-top">
//                 <div>
//                   <h3>Mobile App Developer</h3>
//                   <p>Ozzitech · React Native</p>
//                 </div>
//                 <span>JUN 2025 — JUL 2026</span>
//               </div>

//               <ul>
//                 <li>Developed 20+ cross-platform mobile screens using reusable React Native components.</li>
//                 <li>Integrated REST APIs for distributor, product, and order data synchronization.</li>
//                 <li>Improved performance by resolving memory leaks, reducing crashes, and improving responsiveness.</li>
//                 <li>Diagnosed and fixed 50+ UI and functional issues while collaborating with design and backend teams.</li>
//                 <li>Participated in testing, deployment, and post-release maintenance.</li>
//               </ul>
//             </div>
//           </div>

//           <div className="timeline">
//             <div className="timeline-marker" />

//             <div className="timeline-content reveal">
//               <div className="timeline-top">
//                 <div>
//                   <h3>Software Development Intern</h3>
//                   <p>Inmakes · Full-stack Web Development</p>
//                 </div>
//                 <span>6 MONTHS</span>
//               </div>

//               <p className="timeline-description">
//                 Training in Java, MySQL, Servlet, Hibernate, Spring Boot,
//                 HTML, CSS, JavaScript, and Thymeleaf. Built FilmBooking
//                 and COVID Case Tracker applications.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* PROJECTS */}
//         <section className="section section-wrap" id="projects">
//           <div className="section-heading reveal">
//             <p className="eyebrow">04 / SELECTED WORK</p>
//             <h2>Projects with <em>purpose.</em></h2>
//             <p className="section-subtitle">
//               A selection of applications and web projects I've worked on.
//             </p>
//           </div>

//           <div className="projects-grid">
//             {projects.map((project, index) => (
//               <article
//                 className="project-card reveal"
//                 key={project.number}
//                 style={{ transitionDelay: `${index * 150}ms` }}
//               >
//                 <div className="project-card-top">
//                   <span>PROJECT / {project.number}</span>
//                   <ArrowUpRight size={20} />
//                 </div>

//                 <div className="project-art">
//                   <div className="art-orb" />
//                   <Code2 size={48} />
//                   <span>{project.note}</span>
//                 </div>

//                 <p className="project-type">{project.type}</p>
//                 <h3>{project.name}</h3>
//                 <p className="project-description">{project.description}</p>

//                 <div className="tag-list">
//                   {project.tags.map((tag) => (
//                     <span className="tag" key={tag}>{tag}</span>
//                   ))}
//                 </div>
//               </article>
//             ))}
//           </div>
//         </section>

//         {/* EDUCATION */}
//         <section className="section section-wrap education-section">
//           <div className="section-heading reveal">
//             <p className="eyebrow">05 / EDUCATION</p>
//             <h2>Learning is <em>ongoing.</em></h2>
//           </div>

//           <div className="education-card reveal">
//             <div className="education-icon">B.E.</div>
//             <div>
//               <h3>Bachelor of Engineering — Computer Science</h3>
//               <p>Anna University, Chennai</p>
//               <span>July 2019 — April 2023 · 78%</span>
//             </div>
//           </div>
//         </section>

//         {/* CONTACT */}
//         <section className="contact-section section-wrap" id="contact">
//           <div className="contact-panel reveal">
//             <p className="eyebrow">06 / GET IN TOUCH</p>
//             <h2>Have a project<br />in <em>mind?</em></h2>

//             <p className="contact-copy">
//               I'm open to discussing developer opportunities,
//               collaborations, and interesting ideas. Let's connect.
//             </p>

//             <a className="button button-primary" href="mailto:bilsonjildas27@gmail.com">
//               Say hello <ArrowUpRight size={17} />
//             </a>

//             <div className="contact-details">
//               <a href="mailto:bilsonjildas27@gmail.com">
//                 <Mail size={17} /> bilsonjildas27@gmail.com
//               </a>
//               <a href="tel:+918438061570">+91 84380 61570</a>
//             </div>
//           </div>
//         </section>
//       </main>

//       {/* FOOTER */}
//       <footer className="footer section-wrap">
//         <a className="brand" href="#home">
//           <span>B</span>ILSON<span className="brand-dot">.</span>
//         </a>

//         <p>Designed & built with care · © {new Date().getFullYear()} Bilson J</p>

//         <div className="socials">
//           <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
//             <Github size={18} />
//           </a>
//           <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
//             <Linkedin size={18} />
//           </a>
//           <a href="mailto:bilsonjildas27@gmail.com" aria-label="Email">
//             <Mail size={18} />
//           </a>
//         </div>
//       </footer>
//     </>
//   );
// }

// createRoot(document.getElementById("root")).render(<App />);


import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Globe,
  Database,
  Download,
  Menu,
  X,
  Sparkles,
  BriefcaseBusiness
} from "lucide-react";
import "./style.css";

const skills = [
  {
    title: "Mobile development",
    icon: Smartphone,
    items: [
      "React Native",
      "Mobile UI/UX",
      "REST API Integration"
    ]
  },
  {
    title: "Web development",
    icon: Globe,
    items: [
      "React JS",
      "Node.js",
      "Express.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "Thymeleaf"
    ]
  },
  {
    title: "Languages",
    icon: Code2,
    items: [
      "JavaScript (ES6+)",
      "Java"
    ]
  },
  {
    title: "Database & tools",
    icon: Database,
    items: [
      "MySQL",
      "MongoDB",
      "Git",
      "GitHub Copilot",
      "Claude Code",
      "Antigravity"
    ]
  }
];

const projects = [
  {
    number: "01",
    name: "Broilo Distributor App",
    type: "React Native · Mobile",
    description:
      "A distributor management application for order, inventory, and retailer management, with real-time API synchronization.",
    tags: [
      "React Native",
      "REST API",
      "JavaScript",
      "Node.js",
      "Express.js"
    ],
    note: "Mobile application",
    link: "https://play.google.com/store/apps/details?id=com.broilo.broilodistributor"
  },
  {
    number: "02",
    name: "FilmBooking Web Application",
    type: "Java · Web",
    description:
      "A web application that allows users to browse movie showtimes and book movie tickets.",
    tags: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Thymeleaf"
    ],
    note: "Web application",
    link: null
  },
  {
    number: "03",
    name: "COVID Case Tracker",
    type: "Web development",
    description:
      "A web application built to record and display COVID case data in a clear, accessible interface.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    note: "Web application",
    link: null
  }
];

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => (
        <i
          key={i}
          style={{
            "--x": `${(i * 37 + 7) % 100}%`,
            "--y": `${(i * 61 + 9) % 100}%`,
            "--delay": `${(i % 11) * -0.7}s`,
            "--duration": `${7 + (i % 8)}s`,
            "--size": `${2 + (i % 3)}px`
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <>
      <div className="background-glow" />
      <ParticleField />

      <header className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu}>
          <span>B</span>ILSON<span className="brand-dot">.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>
              Bilson <span>J.</span>
            </h1>

            <h2>
              Building digital experiences
              <br />
              <em>that make an impact.</em>
            </h2>

            <p className="hero-description">
              React Native Developer & Web Developer with 1.5 years of
              professional experience building cross-platform mobile apps
              and responsive web applications.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>

              <a
                className="button button-ghost"
                href="/BilsonJ_Resume.pdf"
                download
              >
                <Download size={17} /> Download CV
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Rameswaram, Tamil Nadu
              </span>

              <span>
                <BriefcaseBusiness size={15} /> 1.5 years experience
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="portrait-frame reveal">
              <div className="portrait-topline">
                <span>PROFILE / 001</span>
                <span className="live-mark">● ONLINE</span>
              </div>

              <img
                src="/profile.png"
                alt="Professional portrait of Bilson J"
              />

              <div className="portrait-caption">
                <span>DEVELOPER</span>
                <strong>
                  React Native <b>+</b> Web
                </strong>
              </div>
            </div>

            <div className="float-card float-card-top reveal">
              <Sparkles size={16} />
              <span>
                Clean code
                <br />
                <b>Better experiences</b>
              </span>
            </div>

            <div className="float-card float-card-bottom reveal">
              <Code2 size={18} />
              <span>
                Turning ideas
                <br />
                <b>into products</b>
              </span>
            </div>

            <div className="hero-index">
              01 <i /> 06
            </div>
          </div>

          <a href="#about" className="scroll-cue">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="section section-wrap" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">01 / ABOUT ME</p>
            <h2>
              Curious mind.
              <br />
              <em>Builder's mindset.</em>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-text reveal">
              <p className="lead">
                I’m a developer who enjoys turning ideas into useful,
                reliable digital products.
              </p>

              <p>
                My experience spans cross-platform mobile development
                with React Native and responsive web development.
                I enjoy creating reusable UI components, integrating
                APIs, solving problems, and improving application performance.
              </p>

              <p>
                I value clean, maintainable code and collaboration
                with designers and backend developers to deliver
                production-ready applications.
              </p>
            </div>

            <div className="stat-grid">
              {[
                ["200", "+", "Mobile screens developed"],
                ["150", "+", "UI & functional issues fixed"],
                ["30", "%", "Less effort with reusable components"],
                ["1.3", "", "Years of professional experience"]
              ].map(([number, suffix, label], index) => (
                <div
                  className="stat-card reveal"
                  key={label}
                  style={{
                    transitionDelay: `${index * 120}ms`
                  }}
                >
                  <strong>
                    {number}
                    <span>{suffix}</span>
                  </strong>
                  <small>{label}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section section-wrap" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow">02 / WHAT I WORK WITH</p>

            <h2>
              My technical <em>toolkit.</em>
            </h2>

            <p className="section-subtitle">
              Tools and technologies I use to bring products to life.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }, index) => (
              <article
                className="skill-card reveal"
                key={title}
                style={{
                  transitionDelay: `${index * 120}ms`
                }}
              >
                <div className="skill-icon">
                  <Icon size={22} />
                </div>

                <h3>{title}</h3>

                <div className="tag-list">
                  {items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="section section-wrap" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">03 / EXPERIENCE</p>
            <h2>
              Where I've <em>grown.</em>
            </h2>
          </div>

          <div className="timeline">
            <div className="timeline-marker" />

            <div className="timeline-content reveal">
              <div className="timeline-top">
                <div>
                  <h3>Mobile App Developer</h3>
                  <p>Ozzitech · React Native</p>
                </div>

                <span>JUN 2025 — JUL 2026</span>
              </div>

              <ul>
                <li>
                  Developed 20+ cross-platform mobile screens using
                  reusable React Native components.
                </li>

                <li>
                  Integrated REST APIs for distributor, product,
                  and order data synchronization.
                </li>

                <li>
                  Improved performance by resolving memory leaks,
                  reducing crashes, and improving responsiveness.
                </li>

                <li>
                  Diagnosed and fixed 50+ UI and functional issues
                  while collaborating with design and backend teams.
                </li>

                <li>
                  Participated in testing, deployment, and post-release
                  maintenance.
                </li>
              </ul>
            </div>
          </div>

          <div className="timeline">
            <div className="timeline-marker" />

            <div className="timeline-content reveal">
              <div className="timeline-top">
                <div>
                  <h3>Software Development Intern</h3>
                  <p>Inmakes · Full-stack Web Development</p>
                </div>

                <span>6 MONTHS</span>
              </div>

              <p className="timeline-description">
                Training in Java, MySQL, Servlet, Hibernate, Spring Boot,
                HTML, CSS, JavaScript, and Thymeleaf. Built FilmBooking
                and COVID Case Tracker applications.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section section-wrap" id="projects">
          <div className="section-heading reveal">
            <p className="eyebrow">04 / SELECTED WORK</p>

            <h2>
              Projects with <em>purpose.</em>
            </h2>

            <p className="section-subtitle">
              A selection of applications and web projects I've worked on.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className="project-card reveal"
                key={project.number}
                style={{
                  transitionDelay: `${index * 150}ms`
                }}
              >
                <div className="project-card-top">
                  <span>PROJECT / {project.number}</span>

                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} on Google Play`}
                    >
                      <ArrowUpRight size={20} />
                    </a>
                  ) : (
                    <ArrowUpRight size={20} />
                  )}
                </div>

                <div className="project-art">
                  <div className="art-orb" />
                  <Code2 size={48} />
                  <span>{project.note}</span>
                </div>

                <p className="project-type">{project.type}</p>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Google Play
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section section-wrap education-section">
          <div className="section-heading reveal">
            <p className="eyebrow">05 / EDUCATION</p>

            <h2>
              Learning is <em>ongoing.</em>
            </h2>
          </div>

          <div className="education-card reveal">
            <div className="education-icon">B.E.</div>

            <div>
              <h3>Bachelor of Engineering — Computer Science</h3>
              <p>Anna University, Chennai</p>
              <span>July 2019 — April 2023 · 78%</span>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel reveal">
            <p className="eyebrow">06 / GET IN TOUCH</p>

            <h2>
              Have a project
              <br />
              in <em>mind?</em>
            </h2>

            <p className="contact-copy">
              I'm open to discussing developer opportunities,
              collaborations, and interesting ideas. Let's connect.
            </p>

            <a
              className="button button-primary"
              href="mailto:bilsonjildas27@gmail.com"
            >
              Say hello <ArrowUpRight size={17} />
            </a>

            <div className="contact-details">
              <a href="mailto:bilsonjildas27@gmail.com">
                <Mail size={17} />
                bilsonjildas27@gmail.com
              </a>
                <a
    href="https://www.linkedin.com/in/bilson-j-2529b3273"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <Linkedin size={18} />
  </a>

              <a href="tel:+918438061570">
                +91 84380 61570
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span>B</span>ILSON<span className="brand-dot">.</span>
        </a>

        <p>
          Designed & built with care · © {new Date().getFullYear()} Bilson J
        </p>

        <div className="socials">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="mailto:bilsonjildas27@gmail.com"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
