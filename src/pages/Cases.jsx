import useLegacy from '../useLegacy.js';
import {Link} from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import {run} from '../useLegacy.js';
const assets={"title":"Case Studies | Product Design & Development | Infotive Solutions ","css":["/style.css","/responsive.css","/cases.css","/footer-page.css","https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12.96,200.800&display=swap","https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"],"js":[{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"},{"src":"/navbar.js"},{"src":"/script.js"},{"src":"/cases.js"}]};
export default function Cases(){
  useLegacy(assets);
  return (<>
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
<style>{"\n    @import url(\"https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css\");\n  "}</style>
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
<style>{"\n    @media (max-width: 550px) {\n      .space-page {\n        height: auto !important;\n        margin: 0 !important;\n        padding: 0;\n      }\n    }\n  "}</style>
{" "}
{" "}
{" "}
<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>
{" "}
<div className={"caseHeading"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
Explore our projects
</h1>
{" "}
</div>
{" "}
<div className={"case_btn"}>
{" "}
<button className={"case_industry-btn active"} data-target={"project"}>
{" All projects "}
</button>
{" "}
<button className={"case_industry-btn"} data-target={"webApp"}>
Web app
</button>
{" "}
<button className={"case_industry-btn"} data-target={"mobApp"}>
{" Mobile app "}
</button>
{" "}
<button className={"case_industry-btn"} data-target={"website"}>
Website
</button>
{" "}
<button className={"case_industry-btn"} data-target={"branding"}>
{" Branding "}
</button>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project"} id={"project"}>
{" "}
<div className={"project-wrapper"}>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-10.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w2.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Highest-rated men’s health clinic – product redesign & platform development "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c3.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c1.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Isora – optimizing governance, risk & compliance for top institutions "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-4.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Web app design "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" SuperHedge – principal-protected DeFi structured vaults "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SuperHedge
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster feature implementation
</p>
{" "}
<p>
User-first approach in a complex landscape
</p>
{" "}
<p>
Strategic budget allocation for max impact
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-7-1.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Web app design #Website design "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Value Chain – empowering investment through RWA tokenization and AI-driven insights "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Value chain
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Streamlined asset accessibility
</p>
{" "}
<p>
Broadened investor participation
</p>
{" "}
<p>
Built with scalability in mind
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project"} id={"webApp"}>
{" "}
<div className={"project-wrapper"}>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c1.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Isora – optimizing governance, risk & compliance for top institutions "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c2.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #Mobile app development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c3.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w4.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Product Design #Web Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Taitor – enterprise business management platform "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Taitor
</span>
{" "}
<span>
<img src={"/images/p2-img/UAE.svg"} alt={""} />
 UAE
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, TypeScript, Node.js
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
7 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Improved workflow efficiency
</p>
{" "}
<p>
Better user engagement
</p>
{" "}
<p>
Modernized interface
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w5.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#UX Design #Web Platform
</p>
{" "}
<h1 className={"word-reveal"}>
{" Qurtuba – modern digital learning ecosystem "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Qurtuba
</span>
{" "}
<span>
<img src={"/images/p2-img/SouthAfrica.svg"} alt={""} />
 Johannesburg, South Africa
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Node.js, MongoDB
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Enhanced learning experience
</p>
{" "}
<p>
Improved navigation flow
</p>
{" "}
<p>
Increased user retention
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w6.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Simulation #Web Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Airline Sim – aviation simulation management platform "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Airline Sim
</span>
{" "}
<span>
<img src={"/images/p2-img/Germany.svg"} alt={""} />
 Germany
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Vue.js, Node.js, PostgreSQL
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
9 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Better simulation performance
</p>
{" "}
<p>
Improved dashboard usability
</p>
{" "}
<p>
Faster data processing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w7.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Creator Economy #Platform Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Creatorland – empowering creators with digital tools "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Creatorland
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, React, Firebase
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Improved creator onboarding
</p>
{" "}
<p>
Increased engagement
</p>
{" "}
<p>
Streamlined content management
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project"} id={"mobApp"}>
{" "}
<div className={"project-wrapper"}>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-10.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/m2.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #Mobile app development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/m3.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/m4.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Product Design #Web Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Taitor – enterprise business management platform "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Taitor
</span>
{" "}
<span>
<img src={"/images/p2-img/UAE.svg"} alt={""} />
 UAE
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, TypeScript, Node.js
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
7 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Improved workflow efficiency
</p>
{" "}
<p>
Better user engagement
</p>
{" "}
<p>
Modernized interface
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/m5.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#UX Design #Web Platform
</p>
{" "}
<h1 className={"word-reveal"}>
{" Qurtuba – modern digital learning ecosystem "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Qurtuba
</span>
{" "}
<span>
<img src={"/images/p2-img/SouthAfrica.svg"} alt={""} />
 Johannesburg, South Africa
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Node.js, MongoDB
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Enhanced learning experience
</p>
{" "}
<p>
Improved navigation flow
</p>
{" "}
<p>
Increased user retention
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/m6.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Simulation #Web Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Airline Sim – aviation simulation management platform "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Airline Sim
</span>
{" "}
<span>
<img src={"/images/p2-img/Germany.svg"} alt={""} />
 Germany
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Vue.js, Node.js, PostgreSQL
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
9 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Better simulation performance
</p>
{" "}
<p>
Improved dashboard usability
</p>
{" "}
<p>
Faster data processing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-Preview-11.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
#Creator Economy #Platform Development
</p>
{" "}
<h1 className={"word-reveal"}>
{" Sway Finance – cash management application "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Creatorland
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, React, Firebase
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
Improved creator onboarding
</p>
{" "}
<p>
Increased engagement
</p>
{" "}
<p>
Streamlined content management
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project"} id={"website"}>
{" "}
<div className={"project-wrapper"}>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/w1.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Isora – optimizing governance, risk & compliance for top institutions "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-17.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #Mobile app development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Pretty Patty: a deliciously interactive fast food experience "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
{"Brand alignment & vibrant design"}
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c3.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/wb4.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Artisan — the ‘stop hiring humans’ AI agent startup "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/wb5.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #Mobile app development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" SuperAntiSpyware – real-time protection for your PC security "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/wb6.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/wb7.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/wb8.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project"} id={"branding"}>
{" "}
<div className={"project-wrapper"}>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-14.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #branding "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Scrambly – branding for a rewarded discovery platform for games and apps "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-72.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #branding "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MIRA Systems – designing intelligent systems with presence "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/IMg-Wrapper-1.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #branding "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" Hyperscale – redesign turning industrial manufacturing into a scalable system and accelerating growth "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/Case-preview-51-6.png"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #branding "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" HORMN – an identity built to connect every HORMN touchpoint "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
React, Python, AWS
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
12 months, ongoing
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
2x faster user workflows
</p>
{" "}
<p>
50% shorter time-to-market
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c2.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #Product redesign #Mobile app development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
5 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
$1.3M raised in pre-seed funding
</p>
{" "}
<p>
Strategic partnership with Samsung
</p>
{" "}
<p>
UX Design Award nomination
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"project-card"}>
{" "}
<div className={"project-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c3.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"project-right-card"}>
{" "}
<div className={"project-right-heading"}>
{" "}
<p className={"multi-use-p"}>
{" #UX audit #Product redesign #web development "}
</p>
{" "}
<h1 className={"word-reveal"}>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"project-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img className={"reveal-media"} src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"project-tech"}>
{" "}
<sapn>
{" "}
<p className={"project-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</sapn>
{" "}
<span>
{" "}
<p className={"project-tech-heading"}>
Timeline
</p>
{" "}
<p className={"tech-desc"}>
6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"project-results"}>
{" "}
<p className={"project-tech-heading"}>
Results
</p>
{" "}
<span>
{" "}
<p>
+35% "Add Money" conversion rate
</p>
{" "}
<p>
+30% "Money Transfer" completion rate
</p>
{" "}
<p>
Raised $1M in additional funding within 6 months
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/insights" className={"btn"}>
{" "}
<p>
Explore
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
{" "}
<div className={"space-page"} />
{" "}
{" "}
<div className={"contact-us"} id={"contact"}>
{" "}
<div className={"heading"}>
{" "}
<p className={"multi-use-p"}>
Contact us
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Have a project in mind? "}
<br />
{" Let's chat "}
</h1>
{" "}
</div>
{" "}
<div className={"contact-container"}>
{" "}
<div className={"contact-left"}>
{" "}
<form id={"whatsappForm"}>
{" "}
<div className={"form-input"}>
{" "}
<div className={"form-input-inner-content"}>
{" "}
<span>
{" "}
<label htmlFor={"userName"}>
Your Name
</label>
{" "}
<br />
{" "}
<input type={"text"} id={"userName"} placeholder={"ENTER YOUR NAME"} required />
{" "}
<br />
{" "}
</span>
{" "}
<span>
{" "}
<label htmlFor={"userEmail"}>
Your Email
</label>
<br />
{" "}
<input type={"email"} id={"userEmail"} placeholder={"ENTER YOUR EMAIL"} required />
<br />
{" "}
</span>
{" "}
</div>
{" "}
<label htmlFor={"userMessage"}>
Message
</label>
<br />
{" "}
<textarea id={"userMessage"} placeholder={"Tell us about your project"} rows={"3"} required />
{" "}
</div>
{" "}
<div className={"attach-btn"}>
{" "}
<label htmlFor={"fileInput"} className={"attach-btn"}>
{" "}
<img src={"/images/clip.svg"} alt={""} />
{"  "}
<span id={"fileNameDisplay"}>
Attach file
</span>
{" "}
</label>
{" "}
<input type={"file"} id={"fileInput"} />
{" "}
</div>
{" "}
<div className={"budget-btn-cont"}>
{" "}
<p>
Your budget for this project?
</p>
{" "}
<div className={"budget-btn"}>
{" "}
<span className={"budget-option"}>
up to $1k
</span>
{" "}
<span className={"budget-option"}>
$1-$2k
</span>
{" "}
<span className={"budget-option"}>
$2-$5k
</span>
{" "}
<span className={"budget-option"}>
$5-$10k
</span>
{" "}
<span className={"budget-option"}>
{">$10k"}
</span>
{" "}
</div>
{" "}
<div className={"terms-btn"}>
{" "}
<div className={"contact-btn"}>
{" "}
<button type={"submit"} className={"btn last-btn"}>
{" "}
<p>
submit
</p>
{" "}
</button>
{" "}
</div>
{" "}
<p>
{" By clicking this button you accept "}
<br />
{" "}
<Link to="/terms-of-use">
Terms of Service
</Link>
{" and "}
<Link to="/privacy-policy">
Privacy Policy
</Link>
{" "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
</form>
{" "}
</div>
{" "}
<div className={"contact-right"}>
{" "}
<div className={"contact-right-card"}>
{" "}
<h2>
{" Have a project to "}
<br />
{" discuss? "}
</h2>
{" "}
<div className={"contact-card-img"}>
{" "}
<img src={"/infotive/our-team/hrr.jpeg"} alt={""} />
{" "}
<div className={"contact-card-img-heading"}>
{" "}
<span>
{" "}
<p>
Nisha Patel
</p>
{" "}
<a href={"https://www.linkedin.com/in/nisha-patel-hr/?isSelfProfile=false"} target={"_blank"} rel={"noopener noreferrer"} className={"contact-linkedin-link"}>
{" "}
<img src={"/images/linkedin-alt.svg"} alt={"Linkedin"} className={"contact-linkedin-img"} />
{" "}
</a>
{" "}
</span>
{" "}
<p>
Account Executive
</p>
{" "}
<div className={"border-btn"}>
{" "}
<img src={"/images/copy.svg"} alt={""} />
{"   "}
<a href={"mailto:infotivesolutions@gmail.com"} className={"email-link"}>
{" infotivesolutions@gmail.com "}
</a>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-right-card"}>
{" "}
<h2>
{"Have a partnership in "}
<br />
mind?
</h2>
{" "}
<div className={"contact-card-img"}>
{" "}
<img src={"/infotive/our-team/Avinash sir - Copy.jpeg"} alt={"Avinash Gour"} />
{" "}
<div className={"contact-card-img-heading"}>
{" "}
{" "}
<span>
{" "}
<p>
Avinash Gour
</p>
{" "}
<a href={"https://www.linkedin.com/in/avinash-gour?utm_source=share_via&utm_content=profile&utm_medium=member_android"} target={"_blank"} rel={"noopener noreferrer"} className={"contact-linkedin-link"}>
{" "}
<img src={"/images/linkedin-alt.svg"} alt={"Linkedin"} className={"contact-linkedin-img"} />
{" "}
</a>
{" "}
</span>
{" "}
<p>
{"Founder & CEO"}
</p>
{" "}
<div className={"border-btn"}>
{" "}
<img src={"/images/copy.svg"} alt={""} />
{"   "}
<a href={"mailto:infotivesolutions@gmail.com"} className={"email-link"}>
{" infotivesolutions@gmail.com "}
</a>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
{" "}
{" "}
<button id={"scrollToTopBtn"} onClick={e=>run(e,"scrollToTop()")}>
{" "}
<i className={"bi bi-arrow-up"} />
{" "}
</button>
{" "}
{" "}
{" "}
{" "}
{" "}
{" "}
</>);
}
