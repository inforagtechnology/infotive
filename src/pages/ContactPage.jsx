import useLegacy from '../useLegacy.js';
import {Link} from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import {run} from '../useLegacy.js';
const assets={"title":"Contact Us | Infotive Solutions | Web Development & IT Solutions","css":["/contact-page.css","https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css","https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap","/style.css","/responsive.css","/footer-page.css"],"js":[{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"},{"src":"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"},{"src":"/script.js"},{"src":"/navbar.js"}]};
export default function ContactPage(){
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
<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>
{" "}
<div className={"contact-page"}>
{" "}
<span className={"contact-heading"}>
{" "}
<p className={"p-text"}>
WE TURN BOLD IDEAS INTO SUCCESSFUL PRODUCTS
</p>
{" "}
<h1 className={"contact-heading-text multi-use-heading fade-text "}>
Got an idea?
</h1>
{" "}
<h1 className={"contact-heading-text multi-use-heading fade-text"}>
Let's talk!
</h1>
{" "}
</span>
{" "}
<div className={"form-section"}>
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
<p style={{"color":"white"}}>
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
<div className={"form-right-part"}>
{" "}
<div className={"project-to-discuss"}>
{" "}
<span className={"right-1st"}>
{" "}
<h1 className={"have-project"}>
Have a project to discuss?
</h1>
{" "}
<span className={"shalia-details"}>
{" "}
<img src={"/infotive/our-team/hrr.jpeg"} alt={""} className={"shalia-img"} />
{" "}
<span className={"shalia-inner-details"}>
{" "}
<h4 className={"ks-name"}>
Nisha Patel
</h4>
{" "}
<p className={"ks-role"}>
Account Executive
</p>
{" "}
<p className={"ks-id"}>
{" "}
<img src={"/pictures/copy-filled-icon.svg"} alt={""} className={"copy-icon"} />
{" "}
<a href={"mailto:infotivesolutions@gmail.com"} style={{"textDecoration":"none","color":"white"}}>
<u>
infotivesolutions@gmail.com
</u>
</a>
{" "}
</p>
{" "}
</span>
{" "}
<img src={"/pictures/social-media-logos/linkedin-alt.svg"} alt={""} />
{" "}
</span>
{" "}
</span>
{" "}
<span className={"right-2nd"}>
{" "}
<h1 className={"have-project"}>
Have a partnership in mind?
</h1>
{" "}
<span className={"polina-details"}>
{" "}
<img src={"/infotive/our-team/Avinash sir - Copy.jpeg"} alt={""} className={"polina-img"} />
{" "}
<span className={"polina-inner-details"}>
{" "}
<h4 className={"pc-name"}>
Avinash Gour
</h4>
{" "}
<p className={"pc-role"}>
{"Founder & CEO"}
</p>
{" "}
<p className={"pc-id"}>
{" "}
<img src={"/pictures/copy-filled-icon.svg"} alt={""} className={"copy-icon"} />
{" "}
<a href={"mailto:infotivesolutions@gmail.com"} style={{"textDecoration":"none","color":"white"}}>
<u>
infotivesolutions@gmail.com
</u>
</a>
{" "}
</p>
{" "}
</span>
{" "}
<img src={"/pictures/social-media-logos/linkedin-alt.svg"} alt={""} />
{" "}
</span>
{" "}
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
<div className={"collaborating-across-borders"}>
{" "}
<span>
{" "}
<p className={"ww-text"}>
WORLDWIDE, WHERE YOU NEED US
</p>
{" "}
<h1 className={"collaborating-text multi-use-heading fade-text"}>
{"Collaborating across borders to deliver seamless solutions — wherever you are "}
</h1>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"map-frame"}>
{" "}
<img src={"/pictures/map-frame.webp"} alt={""} />
{" "}
</div>
{" "}
<div className={"country"}>
{" "}
<span className={"country-details"}>
{" "}
<span className={"country-flag"}>
<img src={"/pictures/flags-logo/usa-flag.svg"} alt={""} className={"flag-logo"} />
</span>
{" "}
<span className={"country-name"}>
{" "}
<p className={"country-text"}>
UNITED STATES, DOVER
</p>
{" "}
</span>
{" "}
{" "}
</span>
{" "}
</div>
{" "}
<div className={"country"}>
{" "}
<span className={"country-details"}>
{" "}
<img src={"/pictures/flags-logo/switzerland-flag.webp"} alt={""} className={"flag-logo switzerland"} />
{" "}
<p className={"country-text"}>
SWITZERLAND, LUGANO
</p>
{" "}
{" "}
</span>
{" "}
</div>
{" "}
<div className={"country"}>
{" "}
<span className={"country-details"}>
{" "}
<img src={"/pictures/flags-logo/estonia-flag.webp"} alt={""} className={"flag-logo estonia"} />
{" "}
<p className={"country-text"}>
ESTONIA, TALLINN
</p>
{" "}
{" "}
</span>
{" "}
</div>
{" "}
<div className={"country last-country"}>
{" "}
<span className={"country-details"}>
{" "}
<img src={"/pictures/flags-logo/ukraine-flag.svg"} alt={""} className={"flag-logo ukraine"} />
{" "}
<p className={"country-text"}>
UKRAINE, KYIV
</p>
{" "}
{" "}
</span>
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
