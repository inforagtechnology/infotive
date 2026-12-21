import {Link} from 'react-router-dom';
export default function Navbar(){return (<>
<div className={"mobile-menu-overlay"} id={"mobileMenu"}>
{" "}
<div className={"mobile-menu-content"}>
{" "}
<div className={"menu-item-accordion"}>
{" "}
<div className={"accordion-header"}>
{" "}
<span>
<Link to="/services-repo/services-main-page" style={{"textDecoration":"none","color":"black","fontWeight":"700"}}>
SERVICES
</Link>
{" "}
<small className={"count-tag"}>
30
</small>
</span>
{" "}
<img className={"arrow-icon"} src={"https://img.icons8.com/ios/50/expand-arrow--v1.png"} alt={"expand-arrow--v1"} />
{" "}
</div>
{" "}
<div className={"accordion-content"}>
{" "}
<div className={"sub-menu-grid services-one"}>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
DESIGN
</h3>
{" "}
<Link to="/services-repo/design/web-design/index">
{"WEB DESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/mob-design/mob">
{"MOBILE DESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/website">
{"WEBSITE DESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{"WEBSITE REDESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/branding">
{"BRANDING & IDENTITY "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/design_prototype">
{"DESIGN PROTOTYPE "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
DEVELOPMENT
</h3>
{" "}
<Link to="/services-repo/development/web_development">
{"WEB DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/mobile_development">
{"MOBILE DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/website_development">
{"WEBSITE DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/ai_development">
{"AI DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/custom_software_development">
{"CUSTOM SOFTWARE DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sub-menu-grid services-one"}>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
RESEARCH
</h3>
{" "}
<Link to="/services-repo/launch/product-discovery/product-discovery">
{"PRODUCT DISCOVERY "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/research/ux-audit/ux-audit">
{"UX AUDIT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/research/technical-workshop/tech-workshop">
{"TECHNICAL WORKSHOP "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
LAUNCH
</h3>
{" "}
<Link to="/services-repo/design/website-design/design_prototype">
{"DESIGN PROTOTYPE "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/launch/product-discovery/product-discovery">
{"PRODUCT DISCOVERY "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/launch/rapid-mvp/rapid-mvp">
{"RAPID MVP DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/launch/custom-mvp/custom-mvp">
{"CUSTOM MVP DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/ai_development">
{"AI DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sub-menu-grid services-one"}>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
EVOLVE
</h3>
{" "}
<Link to="/services-repo/research/ux-audit/ux-audit">
{"UX AUDIT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{"PRODUCT REDESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/website">
{"WEB APP DESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/web_development">
{"WEB APP DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/mob-design/mob">
{"MOBILE APP DESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/mobile_development">
{"MOBILE APP DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
REBRAND
</h3>
{" "}
<Link to="/services-repo/design/website-design/branding">
{"BRANDING & IDENTITY "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{"WEBSITE REDESIGN "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/development/website_development">
{"WEBSITE DEVELOPMENT "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sub-menu-grid services-one"}>
{" "}
<div className={"sub-col"}>
{" "}
<h3>
EXTEND
</h3>
{" "}
<Link to="/services-repo/extend/team_extension">
{"TEAM EXTENSION "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/services-repo/extend/dedicated_team">
{"DEDICATED TEAM "}
<i className={"bi bi-arrow-right-short"} />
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
<div className={"menu-item-accordion"}>
{" "}
<div className={"accordion-header"}>
{" "}
<span>
INDUSTRIES
</span>
{" "}
<img className={"arrow-icon"} src={"https://img.icons8.com/ios/50/expand-arrow--v1.png"} alt={"expand-arrow--v1"} />
{" "}
</div>
{" "}
<div className={"accordion-content"}>
{" "}
<div className={"sub-menu-grid"}>
{" "}
<div className={"sub-col"}>
{" "}
<Link to="/industries-rep/saas">
{"SAAS "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/industries-rep/healthcare">
{"HEALTHCARE "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/industries-rep/fintech">
{"FINTECH "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/industries-rep/edtech">
{"EDTECH "}
<i className={"bi bi-arrow-right-short"} />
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
<Link to="/cases" className={"single-link"}>
CASES
</Link>
{" "}
<div className={"menu-item-accordion"}>
{" "}
<div className={"accordion-header"}>
{" "}
<span>
COMPANY
</span>
{" "}
<img className={"arrow-icon"} src={"https://img.icons8.com/ios/50/expand-arrow--v1.png"} alt={"expand-arrow--v1"} />
{" "}
</div>
{" "}
<div className={"accordion-content"}>
{" "}
<div className={"sub-menu-grid"}>
{" "}
<div className={"sub-col"}>
{" "}
<Link to="/company-repo/about-us">
{"ABOUT US "}
<i className={"bi bi-arrow-right-short"} />
</Link>
{" "}
<Link to="/company-repo/careers">
{"CAREERS "}
<i className={"bi bi-arrow-right-short"} />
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
<Link to="/insights" className={"single-link"}>
INSIGHTS
</Link>
{" "}
<Link to="/contact-page" className={"single-link last-link"}>
CONTACTS
</Link>
{" "}
<div className={"mobile-menu-footer"}>
{" "}
<Link to="/contact-page" className={"mobile-btn"}>
GET IN TOUCH
</Link>
{" "}
</div>
{" "}
<div className={"nav-social-btns"}>
{" "}
<button className={"social-btn-design"}>
{" "}
<i className={"bi bi-whatsapp"} />
{" "}
</button>
{" "}
<button className={"social-btn-design"}>
{" "}
<i className={"bi bi-telegram"} />
{" "}
</button>
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"navbar"}>
{" "}
<div className={"nav-section1"}>
{" "}
<span>
{" "}
{" "}
<Link to="/" style={{"textDecoration":"none","color":"inherit"}}>
{" "}
<span className={"phenomenon-logo-wrap"}>
{" "}
<img src={"/infotive/infotive logo-white.png"} alt={"Infotive Solutions"} className={"phenomenon-logo logo-dark-bg"} />
{" "}
<img src={"/infotive/infotive logo-black.png"} alt={"Infotive Solutions"} className={"phenomenon-logo logo-light-bg"} />
{" "}
</span>
{" "}
</Link>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"nav-section2"}>
{" "}
<span>
{" "}
<p>
{" "}
<Link to="/services-repo/services-main-page" className={"nav-links sub-menu hover-trigger"} data-dropdown={"services"}>
SERVICES
</Link>
{" "}
</p>
{" "}
<p>
{" "}
<a href={"#"} className={"nav-links sub-menu hover-trigger"} data-dropdown={"industries"}>
INDUSTRIES
</a>
{" "}
</p>
{" "}
<p>
<Link to="/cases" className={"nav-links"}>
CASES
</Link>
</p>
{" "}
<p>
{" "}
<a href={"#"} className={"nav-links sub-menu hover-trigger"} data-dropdown={"company"}>
COMPANY
</a>
{" "}
</p>
{" "}
<p>
<Link to="/insights" className={"nav-links"}>
INSIGHTS
</Link>
</p>
{" "}
<p>
<Link to="/contact-page" className={"nav-links"}>
CONTACTS
</Link>
</p>
{" "}
</span>
{" "}
</div>
{" "}
<div className={"nav-section3"}>
{" "}
<Link to="/contact-page" style={{"textDecoration":"none"}}>
{" "}
<button className={"get-in-touch-btn"}>
GET IN TOUCH
</button>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"menu-icon"} />
{" "}
</div>
{" "}
<div className={"service-hover"}>
{" "}
<div id={"mega-services"} className={"mega-dropdown-content"}>
{" "}
<div className={"sh-section1"}>
{" "}
<div className={"upper-half"}>
{" "}
<a href={""} className={"s-sub-menu active"} data-target={"design-content"}>
{" "}
<p>
DESIGN
</p>
{" "}
</a>
{" "}
<a href={"#"} className={"s-sub-menu development"} data-target={"dev-content"}>
{" "}
<p>
DEVELOPMENT
</p>
{" "}
</a>
{" "}
<a href={"#"} className={"s-sub-menu research"} data-target={"research-content"}>
{" "}
<p>
RESEARCH
</p>
{" "}
</a>
{" "}
</div>
{" "}
<div className={"lower-half"}>
{" "}
<a href={"#"} className={"s-sub-menu launch"} data-target={"launch-content"}>
{" "}
<p>
LAUNCH
</p>
{" "}
</a>
{" "}
<a href={"#"} className={"s-sub-menu evolve"} data-target={"evolve-content"}>
{" "}
<p>
EVOLVE
</p>
{" "}
</a>
{" "}
<a href={"#"} className={"s-sub-menu rebrand"} data-target={"rebrand-content"}>
{" "}
<p>
REBRAND
</p>
{" "}
</a>
{" "}
<a href={"#"} className={"s-sub-menu extend"} data-target={"extend-content"}>
{" "}
<p>
EXTEND
</p>
{" "}
</a>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sh-section2"}>
{" "}
<div id={"design-content"} className={"mega-content active"}>
{" "}
<Link to="/services-repo/design/web-design/index">
{" "}
<h1>
Web Design
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/mob-design/mob">
{" "}
<h1>
Mobile Design
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website">
{" "}
<h1>
Website Design
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{" "}
<h1>
Website Redesign
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/branding">
{" "}
<h1>
{"Branding & identity"}
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/design_prototype">
{" "}
<h1>
Design prototype
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"dev-content"}>
{" "}
<Link to="/services-repo/development/web_development">
{" "}
<h1>
Web Development
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/mobile_development">
{" "}
<h1>
Mobile Development
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/website_development">
{" "}
<h1>
Website Development
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/ai_development">
{" "}
<h1>
AI Development
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/development/custom_software_development">
{" "}
<h1>
Custom software development
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"research-content"}>
{" "}
<Link to="/services-repo/launch/product-discovery/product-discovery">
{" "}
<h1>
Product discovery
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/research/ux-audit/ux-audit">
{" "}
<h1>
UX audit
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/research/technical-workshop/tech-workshop">
{" "}
<h1>
Technical workshop
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"launch-content"}>
{" "}
<Link to="/services-repo/design/website-design/design_prototype">
{" "}
<h1>
Design prototype
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/product-discovery/product-discovery">
{" "}
<h1>
Product discovery
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/rapid-mvp/rapid-mvp">
{" "}
<h1>
Rapid MVP development
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/launch/custom-mvp/custom-mvp">
{" "}
<h1>
Custom MVP Development
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"evolve-content"}>
{" "}
<Link to="/services-repo/research/ux-audit/ux-audit">
{" "}
<h1>
UX audit
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{" "}
<h1>
Product redesign
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/web-design/index">
{" "}
<h1>
Web app design
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"rebrand-content"}>
{" "}
<Link to="/services-repo/design/website-design/branding">
{" "}
<h1>
{"Branding & identity"}
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/design/website-design/website_redsign">
{" "}
<h1>
Website redesign
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
<div className={"mega-content"} id={"extend-content"}>
{" "}
<Link to="/services-repo/extend/team_extension">
{" "}
<h1>
Team Extension
</h1>
{" "}
</Link>
{" "}
<Link to="/services-repo/extend/dedicated_team">
{" "}
<h1>
Dedicated Team
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sh-section3"}>
{" "}
<img src={"/pictures/services-hover-img.webp"} alt={""} className={"navbar-hover-img"} />
{" "}
</div>
{" "}
</div>
{" "}
<div id={"mega-industries"} className={"mega-dropdown-content"}>
{" "}
<div className={"sh-section1 ih-section"}>
{" "}
<div className={"ih-section-detail"}>
{" "}
<h1>
Ready to bring your idea to life?
</h1>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/contact-page" className={"btn"}>
{" "}
<p>
LET'S TALK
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
<div className={"sh-section2"}>
{" "}
<div id={"industry-content"} className={"mega-content active"}>
{" "}
<Link to="/industries-rep/saas">
{" "}
<h1>
Saas
</h1>
{" "}
</Link>
{" "}
<Link to="/industries-rep/healthcare">
{" "}
<h1>
Healthcare
</h1>
{" "}
</Link>
{" "}
<Link to="/industries-rep/fintech">
{" "}
<h1>
Fintech
</h1>
{" "}
</Link>
{" "}
<Link to="/industries-rep/edtech">
{" "}
<h1>
Edtech
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sh-section3"}>
{" "}
<img src={"/pictures/industries-hover-img.webp"} alt={""} className={"navbar-hover-img"} />
{" "}
</div>
{" "}
</div>
{" "}
<div id={"mega-company"} className={"mega-dropdown-content"}>
{" "}
<div className={"sh-section1 ih-section"}>
{" "}
<div className={"ih-section-detail"}>
{" "}
<h1>
Ready to bring your idea to life?
</h1>
{" "}
<div className={"contact-btn"}>
{" "}
<Link to="/contact-page" className={"btn"}>
{" "}
<p>
LET'S TALK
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
<div className={"sh-section2"}>
{" "}
<div id={"company-content"} className={"mega-content active"}>
{" "}
<Link to="/company-repo/about-us">
{" "}
<h1>
About us
</h1>
{" "}
</Link>
{" "}
<Link to="/company-repo/careers">
{" "}
<h1>
Careers
</h1>
{" "}
</Link>
{" "}
</div>
{" "}
</div>
{" "}
<div className={"sh-section3"}>
{" "}
<img src={"/pictures/company-hover-img.webp"} alt={""} className={"navbar-hover-img"} />
{" "}
</div>
{" "}
</div>
{" "}
</div>
{" "}
</>);}
