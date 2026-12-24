// import { useEffect, useMemo, useState } from 'react';
// import { Link } from 'react-router-dom';
// import DottedMap from 'dotted-map';
// import './AiHero.css';

// const slides = [
//   ['Web Development', 'We Create', 'Stunning', 'Websites'],
//   ['AI Automation', 'We Automate', 'Your Daily', 'Workflows'],
//   ['Web Development', 'We Develop', 'Scalable', 'Web Apps'],
//   ['AI Automation', 'We Build', 'Smart AI', 'Agents'],
// ];
// // Position is in % of the graphic. Icons are simple 24px line paths.
// const nodes = [
//   ['Emails', 14, 18, 'M3 6h18v12H3z M3 7l9 7 9-7'],
//   ['Chatbot', 50, 8, 'M5 9h14v10H5z M12 9V5 M9 13v2 M15 13v2'],
//   ['Data', 86, 18, 'M5 6c0-4 14-4 14 0s-14 4-14 0v12c0 4 14 4 14 0V6 M5 12c0 4 14 4 14 0'],
//   ['Reports', 86, 82, 'M4 20h16 M7 17v-5 M12 17V7 M17 17v-8'],
//   ['Workflows', 50, 92, 'M4 4h6v6H4z M14 14h6v6h-6z M10 7h7v7'],
//   ['Leads', 14, 82, 'M12 12a4 4 0 100-8 4 4 0 000 8z M4 21c0-7 16-7 16 0'],
// ];

// function Automation() {
//   const dots = useMemo(() => new DottedMap({ height: 55, grid: 'diagonal' }).getPoints(), []);
//   return (
//     <div className="aih-visual" aria-hidden="true">
//       <svg className="aih-map" viewBox="-1 -1 120 57">
//         {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r="0.28" />)}
//       </svg>
//       <svg className="aih-links" viewBox="0 0 100 100" preserveAspectRatio="none">
//         {nodes.map(([name, x, y]) => <path key={name} d={`M50 50 H${x} V${y}`} />)}
//       </svg>
//       <div className="aih-core"><span />AI</div>
//       {nodes.map(([name, x, y, icon], i) => (
//         <div className="aih-node" key={name} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 0.6}s` }}>
//           <svg viewBox="0 0 24 24"><path d={icon} /></svg>{name}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function AiHero() {
//   const [i, setI] = useState(0);
//   useEffect(() => {
//     const t = setInterval(() => setI((n) => (n + 1) % slides.length), 3500);
//     return () => clearInterval(t);
//   }, []);
//   const [service, ...lines] = slides[i];
//   return (
//     <section className="aih">
//       <span className="aih-glow one" /><span className="aih-glow two" />
//       <div className="aih-left">
//         <p className="aih-eyebrow">{service} Company in India</p>
//         <h1 aria-label="Web development and AI automation">
//           {lines.map((line, n) => (
//             <span className="aih-row" key={`${i}-${n}`} aria-hidden="true">
//               <span className="aih-line" style={{ animationDelay: `${n * 0.3}s` }}>{line}</span>
//               {n === 1 && <video className="aih-pill" src="/hero-video.mp4" autoPlay muted loop playsInline />}
//             </span>
//           ))}
//         </h1>
//         <div className="aih-actions">
//           <a href="#contact" className="aih-btn main">Let’s talk</a>
//           <Link to="/cases" className="aih-btn">View our cases</Link>
//         </div>
//         <div className="aih-trust">
//           <p><b>5.0</b> on Clutch</p><p><b>70+</b> team members</p>
//         </div>
//       </div>
//       <Automation />
//     </section>
//   );
// }