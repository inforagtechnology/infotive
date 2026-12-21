import useLegacy from '../useLegacy.js';
import {Link} from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import {run} from '../useLegacy.js';
const assets={"title":"Product Design & Development","css":["/style.css","/services-repo/services-main.css","/navbar.css","/responsive.css","/footer-page.css","https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap","https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"],"js":[{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"},{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"},{"src":"/script.js"},{"src":"/navbar.js"}]};
export default function ServicesRepoServicesMainPage(){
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
{" "}
<style>{"\n    @import url(\"https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css\");\n  "}</style>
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
<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>
{" "}
<div id={"main"}>
{" "}
{" "}
<div id={"hero"}>
{" "}
<div className={"heading"}>
{" "}
<p className={"multi-use-p"}>
{"Product Design & Development Services"}
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" From first prototype to full "}
<br />
{" reinvention. "}
</h1>
{" "}
<p className={"services-learn-more-text"}>
{"Learn more about the team of professionals who care about your "}
<br />
{" product as much as you do and the fields we can help you with."}
</p>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<a className={"btn"} href={"#contact"}>
{" "}
<p>
Let’s talk
</p>
{" "}
</a>
{" "}
<Link className={"btn"} to="/cases">
{" "}
<p>
View our cases
</p>
{" "}
</Link>
{" "}
</div>
{" "}
<div id={"hero-bottom"}>
{" "}
<div className={"hero-video"}>
{" "}
<video className={"reveal-media"} src={"/services-repo/services-main-delivery-managing-dashboard.mp4"} autoPlay loop muted />
{" "}
</div>
{" "}
<div className={"hero-text"}>
{" "}
<p>
{" As a digital product design and development agency, we partner with venture-backed startups and established market leaders alike, combining product strategy, UX/UI design, and scalable web and mobile development under one roof. "}
</p>
{" "}
<p className={"multi-use-p"}>
{" Designing products backed by top-tier investors "}
</p>
{" "}
<div className={"design-img"}>
{" "}
<img src={"/images/d1.svg"} alt={""} />
{" "}
<img src={"/images/d2.svg"} alt={""} />
{" "}
<img src={"/images/d3.svg"} alt={""} />
{" "}
<p>
And More
</p>
{" "}
</div>
{" "}
<p className={"multi-use-p"} style={{"marginTop":"60px"}}>
{" Infotive Solutions | Web Development & IT Solutions "}
</p>
{" "}
<div className={"studio-num"}>
{" "}
<div className={"studio-card"}>
{" "}
<span>
98%
</span>
{" "}
<span>
customer satisfaction rate
</span>
{" "}
</div>
{" "}
<div className={"studio-card"}>
{" "}
<span>
100M+
</span>
{" "}
<span>
investments raised by our clients
</span>
{" "}
</div>
{" "}
<div className={"studio-card"}>
{" "}
<span>
5.0
</span>
{" "}
<span>
on clutch — 40+ reviews
</span>
{" "}
</div>
{" "}
<div className={"studio-card"}>
{" "}
<span>
70+
</span>
{" "}
<span>
world-class team members
</span>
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
<div className={"space-page"}>
{" "}
<div className={"space-text"}>
{" "}
<p className={"multi-use-p"}>
Product Design and Development Services by Stage
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{"From first launch to full reinvention "}
<br />
— web and app development
<br />
{" that scales with you "}
</h1>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div id={"page4"}>
{" "}
<div className={"p4-container"}>
{" "}
<div className={"p4-left"}>
{" "}
<div className={"p4-menu"}>
{" "}
<a href={"#pre-seed"} className={"menu-item active"}>
Launch
</a>
{" "}
<a href={"#seed"} className={"menu-item"}>
Evolve
</a>
{" "}
<a href={"#series"} className={"menu-item"}>
Rebrand
</a>
{" "}
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/insights">
{" "}
<p>
Explore all
</p>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"p4-right-container"}>
{" "}
{" "}
<div className={"p4-right"} id={"pre-seed"}>
{" "}
<div className={"p4-right-cont"}>
{" "}
<div className={"p4-right-cont-heading multi-use-heading fade-text"}>
{" "}
<h1>
{" Go from idea to a fundable product "}
<br />
{" with prototyping, discovery, and "}
<br />
{" MVP development "}
</h1>
{" "}
{" "}
</div>
{" "}
<div className={"p4-right-card"}>
{" "}
<Link to="/services-repo/design/website-design/design_prototype" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Design-prototype.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Design prototype
</p>
{" "}
<p>
{" Test product ideas fast with clickable user journeys and visual flows. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/product-discovery/product-discovery" className={"p4-right-box box-border"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Product discovery
</p>
{" "}
<p>
{" Map out key features, user flows, and architecture to align your team and reduce risks. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/website_development" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/services-repo/webiste-development-services.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Website development
</p>
{" "}
<p>
{" Launch a fast, scalable site that converts and supports product growth. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/website_development" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/services-repo/custom-mvp.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Custom mvp development
</p>
{" "}
<p>
{" Expand your prototype into a fully functional, production ready product. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
<div className={"p4-right"} id={"seed"}>
{" "}
<div className={"p4-right-cont"}>
{" "}
<div className={"p4-right-cont-heading multi-use-heading fade-text"}>
{" "}
<h1>
{"Scale what's working with UX audit, "}
<br />
{" product redesign, and full web & "}
<br />
{" mobile development"}
</h1>
{" "}
</div>
{" "}
<div className={"p4-right-card"}>
{" "}
<Link to="/services-repo/design/website-design/branding" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Branding.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Ux audit
</p>
{" "}
<p>
{" Identity usability bottlenecks, improve engagement, amd optimize for conversions. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/research/technical-workshop/tech-workshop" className={"p4-right-box box-border"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Technical-workshop.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Product redesign
</p>
{" "}
<p>
Upgrade legacy interfaces with scalable, business-driven UX and UI from a top-notch design agency.
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/custom-mvp/custom-mvp" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Web development
</p>
{" "}
<p>
{" Custom web solutions, from complex platforms to interactive dashboards and scalable SaaS products, designed to boost functionality and drive growth. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/rapid-mvp/rapid-mvp" className={"p4-right-box box-border"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/compressed-video-2.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Mobile app development
</p>
{" "}
<p>
{" End-to-end development of mobile applications for iOS and Android. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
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
<div className={"p4-right"} id={"series"}>
{" "}
<div className={"p4-right-cont"}>
{" "}
<div className={"p4-right-cont-heading multi-use-heading fade-text"}>
{" "}
<h1>
{"Realign brand, website, and identity "}
<br />
{" with what the business has "}
<br />
{" become"}
</h1>
{" "}
</div>
{" "}
<div className={"p4-right-card"}>
{" "}
<Link to="/services-repo/research/ux-audit/ux-audit" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/UX-audit.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Branding
</p>
{" "}
<p>
{" Develop a brand that resonates - visually, emotionally, and strategically. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign" className={"p4-right-box box-border"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/cab5f51f-a135-4777-8895-398644445757.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Website design services
</p>
{" "}
<p>
{" Custom website layouts and UX/UI strategies to improve engagements and conversions. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/extend/team_extension" className={"p4-right-box"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Team-extension.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Website redesign
</p>
{" "}
<p>
{" Modernize your web presence with a digital product design agency that drives engagement and brand authority. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign" className={"p4-right-box box-border"}>
{" "}
<span className={"box-video"}>
{" "}
<video className={"reveal-media"} src={"/media/Website-redesign.mp4"} autoPlay muted loop />
{" "}
</span>
{" "}
{" "}
<div className={"p4-box-bottom"}>
{" "}
<div className={"box-text"}>
{" "}
<p>
Website development
</p>
{" "}
<p>
{" Launch a fast, scalable site that converts and supports product growth. "}
</p>
{" "}
</div>
{" "}
<div className={"box-btn"}>
{" "}
<span>
{" "}
<img className={"reveal-media"} src={"/pictures/arrow-right-dark.svg"} alt={""} />
{" "}
</span>
{" "}
</div>
{" "}
</div>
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
</div>
{" "}
{" "}
{" "}
<div className={"space-page"}>
{" "}
<div className={"space-text"}>
{" "}
<p className={"multi-use-p"}>
Featured cases
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Discover how we’re driving change "}
<br />
{" through innovative projects, strong "}
<br />
{" partnerships, and measurable "}
<br />
{" outcomes "}
</h1>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"page5"}>
{" "}
<div className={"p5-wrapper"}>
{" "}
{" "}
<div className={"p5-card"}>
{" "}
<div className={"p5-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c1.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"p5-right-card"}>
{" "}
<div className={"p5-right-heading"}>
{" "}
<p>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1>
{" Isora – optimizing governance, risk & compliance for top institutions "}
</h1>
{" "}
</div>
{" "}
<div className={"p5-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
<p>
Nominated for UX Design Award 2024
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<div className={"btn explore-btn"}>
{" "}
<Link to="/insights">
Explore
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
{" "}
<div className={"p5-card"}>
{" "}
<div className={"p5-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c2.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"p5-right-card"}>
{" "}
<div className={"p5-right-heading"}>
{" "}
<p>
#Product redesign #Mobile app development
</p>
{" "}
<h1>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"p5-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"btn explore-btn"}>
{" "}
<Link to="/insights">
Explore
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
{" "}
<div className={"p5-card"}>
{" "}
<div className={"p5-left-card"}>
{" "}
<img className={"reveal-media"} src={"/images/p5c3.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"p5-right-card"}>
{" "}
<div className={"p5-right-heading"}>
{" "}
<p>
#UX audit #Product redesign #web development
</p>
{" "}
<h1>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"p5-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"btn explore-btn"}>
{" "}
<Link to="/insights">
Explore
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
</div>
{" "}
{" "}
<div className={"mob-page5"}>
{" "}
<div className={"mob-p5-wrapper"}>
{" "}
{" "}
<div className={"mob-p5-card"}>
{" "}
<p className={".multi-use-p"}>
{" #UX Audit #Product redesign #Web development #Team extention "}
</p>
{" "}
<h1 className={"fade-text"}>
{" Isora – optimizing governance, risk & compliance for top institutions "}
</h1>
{" "}
<img className={"reveal-media mob-p5-img"} src={"/images/p5c1.webp"} alt={""} />
{" "}
<div className={"p5-btn"}>
{" "}
<span>
SaltyCloud
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 Texas, USA
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
<p>
Nominated for UX Design Award 2024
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
{" "}
<div className={"mob-p5-card"}>
{" "}
<img className={"reveal-media mob-p5-img"} src={"/images/p5c2.webp"} alt={""} />
{" "}
<div className={"p5-right-heading"}>
{" "}
<p>
#Product redesign #Mobile app development
</p>
{" "}
<h1>
{" MyWisdom — a digital platform for safer, more connected aging "}
</h1>
{" "}
</div>
{" "}
<div className={"p5-btn"}>
{" "}
<span>
MyWisdom
</span>
{" "}
<span>
<img src={"/images/p2-img/USA.svg"} alt={""} />
 USA
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
{" Flutter, Java, Spring Boot, Python, WebSocket, Computer Vision, AWS, PostgreSQL, Redis, Docker, Swagger, Liquibase "}
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
{" "}
<div className={"mob-p5-card"}>
{" "}
<img className={"reveal-media mob-p5-img"} src={"/images/p5c3.webp"} alt={""} />
{" "}
<div className={"p5-right-heading"}>
{" "}
<p>
#UX audit #Product redesign #web development
</p>
{" "}
<h1>
{" KlickEx – frictionless cross-border payments for the Pacific Island communities "}
</h1>
{" "}
</div>
{" "}
<div className={"p5-btn"}>
{" "}
<span>
Nomupay
</span>
{" "}
<span>
<img src={"/images/p2-img/Ireland.svg"} alt={""} />
 Ireland
</span>
{" "}
</div>
{" "}
<div className={"p5-tech"}>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
Tech Stack
</p>
{" "}
<p className={"tech-desc"}>
Next.js, TypeScript, React Redux
</p>
{" "}
</span>
{" "}
<span>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"p5-results"}>
{" "}
<p className={"p5-tech-heading"}>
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
<div className={"mob-border-btn border-btn"}>
{" "}
<Link to="/insights">
{" "}
<img src={"/images/arrow-right-dark.svg"} alt={""} className={"left-arrow"} />
{" "}
<p>
Explore All Cases
</p>
{" "}
<img src={"/images/arrow-right-dark.svg"} alt={""} className={"right-arrow"} />
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"border-btn p5-btn"}>
{" "}
<Link to="/insights">
{" "}
<img src={"/images/arrow-right-dark.svg"} alt={""} className={"left-arrow"} />
{" "}
<p>
Explore All Cases
</p>
{" "}
<img src={"/images/arrow-right-dark.svg"} alt={""} className={"right-arrow"} />
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"page6"}>
{" "}
<div className={"heading"}>
{" "}
<p className={"multi-use-p"}>
Key Industries
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
Our areas of expertise
</h1>
{" "}
</div>
{" "}
<div className={"page6-btn"}>
{" "}
<button className={"industry-btn active"} data-target={"saas-card"}>
{" SaaS "}
</button>
{" "}
<button className={"industry-btn"} data-target={"healthcare-card"}>
{" Healthcare "}
</button>
{" "}
<button className={"industry-btn"} data-target={"edtech-card"}>
EdTech
</button>
{" "}
<button className={"industry-btn"} data-target={"fintech-card"}>
FinTech
</button>
{" "}
</div>
{" "}
<div className={"p6-wrapper"}>
{" "}
{" "}
<div className={"p6-card"} id={"saas-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/saas.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Scalable platforms for growth-focused teams "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/saas.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
High churn from poor and fragmented UX
</li>
{" "}
<li>
Scaling product features without compromising speed
</li>
{" "}
<li>
Converting freemium users into paying subscribers
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
{" Streamlined flows to improve activation and retention "}
</li>
{" "}
<li>
{" Modular UX and design systems to scale features faster "}
</li>
{" "}
<li>
{" Clean billing and plan management UX to improve conversion "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<div className={"btn explore-btn"}>
{" "}
<Link to="/industries-rep/saas">
Explore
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
{" "}
<div className={"p6-card"} id={"healthcare-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" HIPAA-compliant design and development for health tech products "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
{" UX complexity in health tracking, patient records, and telehealth "}
</li>
{" "}
<li>
Data privacy and HIPAA compliance
</li>
{" "}
<li>
Building trust with patients and practitioners
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Patient-first UX that simplifies complex workflows
</li>
{" "}
<li>
{" Secure infrastructure aligned with regulatory standards "}
</li>
{" "}
<li>
Clean, professional UI that builds user trust
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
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
<div className={"p6-card"} id={"edtech-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Dedicated-team.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Digital learning platforms that engage and scale "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Dedicated-team.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
Low engagement in self-paced learning environments
</li>
{" "}
<li>
Accessibility compliance (ADA, WCAG)
</li>
{" "}
<li>
Performance under high concurrent user loads
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Gamified UX to keep learners motivated
</li>
{" "}
<li>
{" Adaptive UI for different learning needs and devices "}
</li>
{" "}
<li>
{" Cloud-based, scalable architecture for education at scale "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/saas">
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
<div className={"p6-card"} id={"fintech-card"}>
{" "}
<div className={"p6-card-vid"}>
{" "}
<video className={"reveal-media"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-content"}>
{" "}
<div className={"heading"}>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" Secure, compliant digital products for modern finance "}
</h1>
{" "}
<video className={"reveal-media p6-mob-vid"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
{" "}
</div>
{" "}
<div className={"p6-card-desc"}>
{" "}
<div className={"description"}>
{" "}
<div className={"challenges"}>
{" "}
<p>
Challenges:
</p>
{" "}
<ul>
{" "}
<li>
KYC, AML, and global compliance requirements
</li>
{" "}
<li>
{" Drop-offs during complex onboarding and verification flows "}
</li>
{" "}
<li>
{" Real-time integrations with payment and exchange systems "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
<div className={"solution"}>
{" "}
<p>
How we solve them:
</p>
{" "}
<ul>
{" "}
<li>
Frictionless onboarding and verification UX
</li>
{" "}
<li>
Secure UI for transactions and money movement
</li>
{" "}
<li>
{" API-driven architecture built for performance and scale "}
</li>
{" "}
</ul>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"contact-btn"}>
{" "}
<Link className={"btn"} to="/industries-rep/fintech">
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
<div className={"page9"}>
{" "}
<div className={"p9-heading"}>
{" "}
<div className={"heading"}>
{" "}
<p className={"multi-use-p"}>
what our clients say
</p>
{" "}
<h1 className={"multi-use-heading fade-text"}>
{" 5.0 is our average on clutch & designrush "}
</h1>
{" "}
</div>
{" "}
<div className={"p9-heading-img"}>
{" "}
<div className={"p9-head-card"}>
{" "}
<Link to="/insights" target={"_blank"}>
{" "}
<img src={"/images/page9/clutch-icon.svg"} alt={""} className={"default-img"} />
{" "}
<img src={"/images/page9/Icon.svg"} alt={""} className={"hover-img"} />
{" "}
<div className={"star-img"}>
{" "}
<span>
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
</span>
{" "}
<p>
5.0
</p>
{" "}
</div>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"p9-head-card"}>
{" "}
<Link to="/insights" target={"_blank"}>
{" "}
<img src={"/images/page9/design-icon.svg"} alt={""} className={"default-img"} />
{" "}
<img src={"/images/page9/icon2.svg"} alt={""} className={"hover-img"} />
{" "}
<div className={"star-img"}>
{" "}
<span>
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
<img src={"/images/page9/star.svg"} alt={""} />
{" "}
</span>
{" "}
<p>
4.9
</p>
{" "}
</div>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"testimonials"}>
{" "}
{" "}
{" "}
{" "}
<div className={"p9-card quote-card"}>
{" "}
<div>
{" "}
<div className={"card-header"}>
{" "}
<img src={"https://randomuser.me/api/portraits/men/45.jpg"} />
{" "}
<div>
{" "}
<h3>
Ash Bryant
</h3>
{" "}
<p>
Founder of Hormn
</p>
{" "}
</div>
{" "}
</div>
{" "}
<p className={"quote-text"}>
{" The design team is truly world-class, excelling in both user interface design and creating solutions optimized for conversion. "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
{" "}
{" "}
<div className={"p9-card quote-card"}>
{" "}
<div>
{" "}
<div className={"card-header"}>
{" "}
<img src={"/company-repo/team-pics/alina-profile.webp"} />
{" "}
<div>
{" "}
<h3>
George Fry
</h3>
{" "}
<p>
Founder at Neap
</p>
{" "}
</div>
{" "}
</div>
{" "}
<p className={"quote-text"}>
{" The quality of the designs is fantastic. Infotive Solutions works at speed and is extremely punctual with timelines. "}
</p>
{" "}
</div>
{" "}
</div>
{" "}
{" "}
{" "}
{" "}
<div className={"p9-card quote-card"}>
{" "}
<div>
{" "}
<div className={"card-header"}>
{" "}
<img src={"https://randomuser.me/api/portraits/men/52.jpg"} />
{" "}
<div>
{" "}
<h3>
David Lee
</h3>
{" "}
<p>
CEO of StartupX
</p>
{" "}
</div>
{" "}
</div>
{" "}
<p className={"quote-text"}>
{" Working with this team was a fantastic experience. Their attention to detail, creativity, and communication exceeded our expectations. "}
</p>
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
{" "}
{" "}
{" "}
</>);
}
