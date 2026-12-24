import useLegacy from '../useLegacy.js';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
//import GlobalPresenceMap from '../components/GlobalPresenceMap.jsx';
import { run } from '../useLegacy.js';
//import AiHero from '../components/AiHero.jsx'
const assets = { "title": "Infotivesolutions.com", "css": ["/style.css", "/responsive.css", "/footer-page.css", "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800&display=swap", "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"], "js": [{ "src": "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js" }, { "src": "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js" }, { "src": "/script.js" }, { "src": "/navbar.js" }] };
export default function Index() {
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
    <div id="navbar-container" style={{ zIndex: 9999, position: "relative" }}><Navbar /></div>
    {" "}
    <div id={"main"}>
      {" "}
      {" "}
      <div id={"hero"}>
        {" "}
        <div className={"heading"}>
          {" "}
          <p className={"multi-use-p"}>
            Product Design and Development Agency
          </p>
          {" "}
          <h1 className={"multi-use-heading fade-text"}>
            {" We take brands, websites, and "}
            <br />
            {" products to the next level. "}
          </h1>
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
              View Our Cases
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
            <video className={"reveal-media"} src={"/hero-video.mp4"} autoPlay loop muted />
            {" "}
          </div>
          {" "}
          <div className={"hero-text"}>
            {" "}
            <p>
              {" We work with teams who've outgrown what they've built — and need one partner to rethink, redesign, and ship it right. From the first strategy call to post-launch support, we own it end to end. "}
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
            <p className={"multi-use-p"} style={{ "marginTop": "60px" }}>
              {" Infotive Solutions | Web Development & IT Solutions "}
            </p>
            {" "}
            <div className={"studio-num"}>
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
                  x2
                </span>
                {" "}
                <span>
                  avg projects per client — most come back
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
                  45%
                </span>
                {" "}
                <span>
                  conversion lift — klickex case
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
      {/* <GlobalPresenceMap /> */}
      {" "}
    </div>
    {" "}
    {" "}
    <div className={"space-page"}>
      {" "}
      <div className={"space-text"}>
        {" "}
        <p className={"multi-use-p"}>
          {"Innovative Product Design & Development Company"}
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text"}>
          Our Success Stories
        </h1>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    {" "}
    <div id={"page2"}>
      {" "}
      <div id={"p2-container"}>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/fi.png"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              FitZone
            </h1>
            {" "}
            <p>
              {" Helping people achieve their fitness goals through personalized training, wellness programs, and expert guidance. "}
            </p>
            {" "}
            <span>
              {" "}
              <p>
                Fitness
              </p>
              {" "}
              <p>
                <img src={"/images/p2-img/UK.svg"} alt={""} />
                uk
              </p>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img src={"/images/p2-img/nomupay.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              TravelMate
            </h1>
            {" "}
            <p>
              {" Making travel easy with customized tour packages, hotel bookings, and transportation services. "}
            </p>
            {" "}
            <span>
              {" "}
              <span>
                {" "}
                <p>
                  {"Travel & Tourism"}
                </p>
                {" "}
                <p>
                  {" "}
                  <img src={"/images/p2-img/Ireland.svg"} alt={""} />
                  {"  Ireland "}
                </p>
                {" "}
              </span>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/logo3.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              One Text
            </h1>
            {" "}
            <p>
              {" Y Combinator-backed SaaS startup enabling frictionless payments via SMS. "}
            </p>
            {" "}
            <span>
              {" "}
              <span>
                {" "}
                <p>
                  Saas
                </p>
                {" "}
                <p>
                  {" "}
                  <img src={"/images/p2-img/USA.svg"} alt={""} />
                  {"  USA "}
                </p>
                {" "}
              </span>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/logo4.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              FinTrust
            </h1>
            {" "}
            <p>
              {" Simplifying financial management with secure banking, investment, and payment solutions for businesses and individuals. "}
            </p>
            {" "}
            <span>
              {" "}
              <p>
                Finance
              </p>
              {" "}
              <p>
                <img src={"/images/p2-img/USA.svg"} alt={""} />
                usa
              </p>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/DoStuffMedia-1.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              Food Haven
            </h1>
            {" "}
            <p>
              {" Serving delicious meals prepared with fresh ingredients and delivered with exceptional customer service. "}
            </p>
            {" "}
            <span>
              {" "}
              <p>
                Restaurant
              </p>
              {" "}
              <p>
                <img src={"/images/p2-img/USA.svg"} alt={""} />
                usa
              </p>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/logo6.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              EduSmart
            </h1>
            {" "}
            <p>
              {" Delivering engaging online learning experiences with expert instructors and interactive courses for students. "}
            </p>
            {" "}
            <span>
              {" "}
              <span>
                {" "}
                <p>
                  Education
                </p>
                {" "}
                <p>
                  {" "}
                  <img src={"/images/p2-img/USA.svg"} alt={""} />
                  {"  usa "}
                </p>
                {" "}
              </span>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/Wisdom.svg"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              MyWisdom
            </h1>
            {" "}
            <p>
              {" After redesign, Wisdom raised $1.3M and partnered with Samsung Health & Galaxy Watch for AI gait and fall-prevention insights. "}
            </p>
            {" "}
            <span>
              {" "}
              <span>
                {" "}
                <p>
                  HealthTech
                </p>
                {" "}
                <p>
                  {" "}
                  <img src={"/images/p2-img/USA.svg"} alt={""} />
                  {"  USA "}
                </p>
                {" "}
              </span>
              {" "}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className={"p2-card"}>
          {" "}
          <div className={"p2-card-img"}>
            {" "}
            <img className={"reveal-media"} src={"/images/p2-img/inforag.png"} alt={""} />
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p2-hover-card"}>
            {" "}
            <h1>
              {" "}
            </h1>
            <h1>
              {"Inforag Technology "}
            </h1>
            {" "}
            <p>
              {" Delivering custom websites, mobile applications, and software solutions that help businesses grow and succeed online. "}
            </p>
            {" "}
            <span>
              {" "}
              <p>
                IT Services
              </p>
              {" "}
              <p>
                {" "}
                <img src={"/images/p2-img/ind.jpg"} alt={""} />
                {"  India "}
              </p>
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
    {" "}
    {/* <div className={"page3"}>
      {" "}
      <div className={"heading"}>
        {" "}
        <p className={"multi-use-p"}>
          Your Dedicated Product Design and Development Agency
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text hide-mob-heading"}>
          {" Building products is hard. Finding "}
          <br />
          {" the right partner shouldn’t be. "}
        </h1>
        {" "}
        <h1 className={"multi-use-heading fade-text mob-heading"}>
          {" Launching products is hard. Finding the right partner shouldn’t be. "}
        </h1>
        {" "}
      </div>
      {" "}
      <div className={"p3-wrapper"}>
        {" "}
        {" "}
        <div className={"p3-card"}>
          {" "}
          <div className={"p3-left"}>
            {" "}
            <p>
              {" Need to meet tight deadlines but don’t have enough hands on deck? "}
            </p>
            {" "}
            {" "}
          </div>
          {" "}
          <div className={"p3-center"}>
            {" "}
            <p>
              {" Hiring in-house takes months of job posts, resumes, and onboarding. We embed a dedicated senior designer or developer into your workflow without that wait, so your deadlines stop depending on recruiting. "}
            </p>
            {" "}
            <div className={"contact-btn"}>
              {" "}
              <Link className={"btn"} to="/services-repo/extend/team_extension">
                {" "}
                <p>
                  Extend My Team
                </p>
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p3-right"}>
            {" "}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"p3-card"}>
          {" "}
          <div className={"p3-left"}>
            {" "}
            <p>
              {" Your product needs to scale, but your user experience is holding you back? "}
            </p>
            {" "}
            <video className={"mob-video reveal-media"} src={"/images/Adam_2sub.mp4"} autoPlay muted loop controls />
            {" "}
          </div>
          {" "}
          <div className={"p3-center"}>
            {" "}
            <p>
              {" As a digital product design agency, we know scaling starts with consistency. We build design systems and optimize your core flows, so rapid growth never compromises the experience. "}
            </p>
            {" "}
            <div className={"contact-btn"}>
              {" "}
              <Link className={"btn"} to="/services-repo/design/website-design/website_redsign">
                {" "}
                <p>
                  Redesign My Product
                </p>
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p3-right"}>
            {" "}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"p3-card"}>
          {" "}
          <div className={"p3-left"}>
            {" "}
            <p>
              Have big ideas but need to launch an MVP quickly?
            </p>
            {" "}
            {" "}
          </div>
          {" "}
          <div className={"p3-center"}>
            {" "}
            <p>
              {" Discovery sharpens your scope to what matters most, and pre-built development frameworks cut MVP timelines by up to 50%. You launch faster without sacrificing quality. "}
            </p>
            {" "}
            <div className={"contact-btn"}>
              {" "}
              <Link className={"btn"} to="/services-repo/launch/rapid-mvp/rapid-mvp">
                {" "}
                <p>
                  Launch My MVP
                </p>
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p3-right"}>
            {" "}
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div> */}
    {" "}
    {" "}
    <div className={"mob-p3"}>
      {" "}
      <div className={"heading"}>
        {" "}
        <p className={"multi-use-p"}>
          End-to-End Product Design and Development Agency Services
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text hide-mob-heading"}>
          {" Launching products is hard. Finding "}
          <br />
          {" the right partner shouldn’t be. "}
        </h1>
        {" "}
        <h1 className={"multi-use-heading fade-text mob-heading"}>
          {" Launching products is hard. Finding the right partner shouldn’t be. "}
        </h1>
        {" "}
      </div>
      {" "}
      <div className={"mob-wrapper"}>
        {" "}
        {" "}
        <div className={"mob-p3-card"}>
          {" "}
          <p>
            {" Need to meet tight deadlines but don’t have enough hands on deck? "}
          </p>
          {" "}
          {" "}
          <p>
            {" Hiring in-house takes time—posting jobs, sorting resumes, and onboarding. We can get you a dedicated designer or developer ready to start tomorrow, helping you hit your deadlines without the wait. "}
          </p>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/services-repo/extend/team_extension">
              {" "}
              <p>
                Extend My Team
              </p>
              {" "}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"mob-p3-card"}>
          {" "}
          <p>
            {" Your product needs to scale, but your user experience is holding you back? "}
          </p>
          {" "}
          {" "}
          <p>
            {" As a digital product design agency, we know seamless scaling starts with consistency. We implement design systems and optimize your UX to keep users engaged—ensuring rapid growth doesn’t compromise quality. "}
          </p>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/services-repo/design/website-design/website_redsign">
              {" "}
              <p>
                Redesign My Product
              </p>
              {" "}
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        {" "}
        <div className={"mob-p3-card"}>
          {" "}
          <p>
            Have big ideas but need to launch an MVP quickly?
          </p>
          {" "}
          {" "}
          <p>
            {" Our discovery process helps you focus on what matters most, and with pre-built development frameworks, we can speed up your MVP development by 50%. With our design agency, you can launch faster without sacrificing quality. "}
          </p>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/services-repo/launch/rapid-mvp/rapid-mvp">
              {" "}
              <p>
                Launch My MVP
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
    {" "}
    <div id={"page4"}>
      {" "}
      <div className={"heading"}>
        {" "}
        <p className={"multi-use-p"}>
          End-to-End Product Design and Development Agency Services
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text"}>
          {"From first prototype to full "}
          <br />
          {" reinvention."}
        </h1>
        {" "}
        <p className={"p4-p"}>
          {" Great products don't happen by accident. As a digital product design "}
          <br />
          {" development agency, we partner with venture-backed startups and established "}
          <br />
          {" market leaders alike, combining product strategy, UX/UI design, and scalable"}
          <br />
          {" web and mobile development under one roof. "}
        </p>
        {" "}
      </div>
      {" "}
      <div className={"p4-container"}>
        {" "}
        <div className={"p4-left"}>
          {" "}
          <div className={"p4-menu"}>
            {" "}
            <a href={"#pre-seed"} className={"menu-item active"}>
              Pre-seed
            </a>
            {" "}
            <a href={"#seed"} className={"menu-item"}>
              Seed
            </a>
            {" "}
            <a href={"#series"} className={"menu-item"}>
              Series
            </a>
            {" "}
          </div>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/contact-page">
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
                  {" Launch your product & win early traction "}
                </h1>
                {" "}
                <h2>
                  {"Validate your idea & attract early investors"}
                </h2>
                {" "}
              </div>
              {" "}
              <div className={"p4-right-card"}>
                {" "}
                <Link to="/services-repo/design/website-design/website_redsign" className={"p4-right-box"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Design-prototype.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    01
                  </span>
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
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
                        {" "}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
                <Link to="/services-repo/design/website-design/design_prototype" className={"p4-right-box box-border"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Product-discovery.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    02
                  </span>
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
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                    <video className={"reveal-media"} src={"/media/Website-development.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    03
                  </span>
                  {" "}
                  <div className={"p4-box-bottom"}>
                    {" "}
                    <div className={"box-text"}>
                      {" "}
                      <p>
                        Rapid mvp development
                      </p>
                      {" "}
                      <p>
                        {" Get Your MVP 50% faster with lean and pre- built framworks "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
                        {" "}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
                <Link to="/services-repo/development/website_development" className={"p4-right-box box-border"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Website-development.mp4 "} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    04
                  </span>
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
                        {" Expand your prototype into a fully function production-ready product "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                  Your product outgrew its first version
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
                  <span className={"box-num"}>
                    01
                  </span>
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
                        {" Develop a brand that resonates — visually, emotionally, and strategically. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
                        {" "}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
                <Link to="/services-repo/extend/team_extension" className={"p4-right-box box-border"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Technical-workshop.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    02
                  </span>
                  {" "}
                  <div className={"p4-box-bottom"}>
                    {" "}
                    <div className={"box-text"}>
                      {" "}
                      <p>
                        Technical workshop
                      </p>
                      {" "}
                      <p>
                        {" Validate your tech stack, architecture, and scalability path. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
                        {" "}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
                <Link to="/services-repo/launch/custom-mvp/custom-mvp" className={"p4-right-box box-border"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Custom-MVP-development.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    03
                  </span>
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
                        {" Expand your prototype into a fully functional, production-ready product. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                  <span className={"box-num"}>
                    04
                  </span>
                  {" "}
                  <div className={"p4-box-bottom"}>
                    {" "}
                    <div className={"box-text"}>
                      {" "}
                      <p>
                        Rapid mvp development
                      </p>
                      {" "}
                      <p>
                        {" Get your MVP 50% faster with lean sprints and pre-built frameworks. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
                        {" "}
                      </span>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </Link>
                {" "}
                <Link to="/services-repo/extend/dedicated_team" className={"p4-right-box"}>
                  {" "}
                  <span className={"box-video"}>
                    {" "}
                    <video className={"reveal-media"} src={"/media/Dedicated-team.mp4"} autoPlay muted loop />
                    {" "}
                  </span>
                  {" "}
                  <span className={"box-num"}>
                    05
                  </span>
                  {" "}
                  <div className={"p4-box-bottom"}>
                    {" "}
                    <div className={"box-text"}>
                      {" "}
                      <p>
                        Dedicated team
                      </p>
                      {" "}
                      <p>
                        {" Access a team of experts to fuel your product’s growth. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
          <div className={"p4-right"} id={"series"}>
            {" "}
            <div className={"p4-right-cont"}>
              {" "}
              <div className={"p4-right-cont-heading multi-use-heading fade-text"}>
                {" "}
                <h1>
                  Your product outgrew its first version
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
                  <span className={"box-num"}>
                    01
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
                        {" Identify usability bottlenecks, improve engagement, and optimize for conversions. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                  <span className={"box-num"}>
                    02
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
                        {" Upgrade legacy interfaces with scalable, business-driven UX and UI from a top-notch design agency. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                  <span className={"box-num"}>
                    03
                  </span>
                  {" "}
                  <div className={"p4-box-bottom"}>
                    {" "}
                    <div className={"box-text"}>
                      {" "}
                      <p>
                        Team extension
                      </p>
                      {" "}
                      <p>
                        {" Instantly scale with dedicated designers and developers ready to start. "}
                      </p>
                      {" "}
                    </div>
                    {" "}
                    <div className={"box-btn"}>
                      {" "}
                      <span>
                        {" "}
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
                  <span className={"box-num"}>
                    04
                  </span>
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
                        <img className={"reveal-media"} src={"/images/arrow-right-dark.svg"} alt={""} />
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
    {/* <div className={"space-page"}>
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
    </div> */}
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
              </span>
              {" "}
            </div>
            {" "}
            <div className={"contact-btn"}>
              {" "}
              <Link className={"btn"} to="/insights">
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
              </span>
              {" "}
            </div>
            {" "}
            <div className={"contact-btn"}>
              {" "}
              <Link className={"btn"} to="/insights">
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
              <Link className={"btn"} to="/insights">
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
              <p />
              {" "}
            </span>
            {" "}
          </div>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/insights">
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
            </span>
            {" "}
          </div>
          {" "}
          <div className={"contact-btn"}>
            {" "}
            <Link className={"btn"} to="/insights">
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
            <Link className={"btn"} to="/insights">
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
        <Link to="/cases">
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
      <Link to="/cases">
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
    {/* <div className={"page6"}>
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
    </div> */}
    {" "}
    {" "}
    <div className={"page7"}>
      {" "}
      <div className={"heading"}>
        {" "}
        <p className={"multi-use-p"}>
          Meet our Team
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text"}>
          {" Meet the team driving your product's success "}
        </h1>
        {" "}
        <p className={"heading-desc"}>
          {" Established in 2019, Infotive Solutions was built with one goal—to become a long-term product design and development partner for companies looking to launch, scale, and innovate. Our team of strategists, designers, developers, and product experts spans Canada, the U.S., Ukraine, Poland, Estonia, and Switzerland, bringing global expertise to every project. "}
        </p>
        {" "}
      </div>
      {" "}
      <div className={"page7-gallery"}>
        {" "}
        <div className={"team-img team1"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/Avinash-sir-ritendra-sir.png"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team2"} />
        {" "}
        <div className={"team-img team3"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/All-team-meaber.jpeg"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team4"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/mens-team.jpeg"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team5"}>
          {" "}
          <img className={"reveal-media"} src={"/company-repo/team-pics/team-new.jpeg"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team6"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/All-team-meaber.jpeg"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team7"} />
        {" "}
        <div className={"team8"}>
          {" "}
          <div className={"team-card-content"}>
            {" "}
            <h1>
              {" 70+ Team "}
              <br />
              {" members "}
            </h1>
            {" "}
          </div>
          {" "}
          <div className={"border-btn"}>
            {" "}
            <Link to="/cases">
              {" "}
              <img src={"/images/arrow-right-dark.svg"} alt={""} className={"left-arrow"} />
              {" "}
              <p>
                Learn More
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
        <div className={"team-img team9"} />
        {" "}
        <div className={"team-img team10"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/G3.png"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
        <div className={"team-img team11"}>
          {" "}
          <img className={"reveal-media"} src={"/infotive/our-team/Hr-team.jpeg"} alt={"Team Member"} />
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
    {" "}
    {" "}
    {/* <div className={"page8"}>
      {" "}
      <div className={"heading"}>
        {" "}
        <p className={"multi-use-p"}>
          Why choose us?
        </p>
        {" "}
        <h1 className={"multi-use-heading fade-text"}>
          {" Your success is our priority "}
        </h1>
        {" "}
      </div>
      {" "}
      <div className={"p8-cont"}>
        {" "}
        <div className={"p8-card"}>
          {" "}
          <p>
            Design that meets regulation
          </p>
          {" "}
          <h1>
            {" HIPAA- and GDPR-certified expertise for Healthcare and beyond. "}
          </h1>
          {" "}
          <p>
            {" Since 2019, we’ve gained HIPAA and GDPR certifications and industry recognition, delivering hundreds of products in Healthcare, SaaS, FinTech, and EdTech — where compliance and UX go hand in hand. "}
          </p>
          {" "}
        </div>
        {" "}
        <div className={"p8-card"}>
          {" "}
          <p>
            Design that lasts beyond trends
          </p>
          {" "}
          <h1>
            {" We don’t chase fads. We build digital products that stay relevant. "}
          </h1>
          {" "}
          <p>
            {" Our work looks sharp today and stays usable tomorrow — designed around long-term value, not short-term gimmicks. Scalable systems, brand consistency, and smart UX that grows with your product. "}
          </p>
          {" "}
        </div>
        {" "}
        <div className={"p8-card"}>
          {" "}
          <p>
            Design that’s developer-ready
          </p>
          {" "}
          <h1>
            We design for implementation, not handoff.
          </h1>
          {" "}
          <p>
            {" Every component is built with devs in mind: design tokens, accessibility, reusability, and real-world constraints. We collaborate with your team, reuse existing elements, and stay involved until everything’s live. "}
          </p>
          {" "}
        </div>
        {" "}
        <div className={"p8-card"}>
          {" "}
          <p>
            Local presence. Global delivery
          </p>
          {" "}
          <h1>
            {" Work directly with the doers — not a chain of account managers. "}
          </h1>
          {" "}
          <p>
            {" Collaborate with UX strategists in North America, while our senior design and development teams in Europe deliver fast, consistent results. We integrate into your tools and workflow, working as part of your team — from a single embedded designer to a full product squad. "}
          </p>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div> */}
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
    <section className={"page10-wrapper"}>
      {" "}
      <div className={"page10"}>
        {" "}
        <div className={"heading"}>
          {" "}
          <p className={"multi-use-p"}>
            Awards
          </p>
          {" "}
          <h1 className={"multi-use-heading fade-text"}>
            {" Wins that inspire us forward "}
          </h1>
          {" "}
        </div>
        {" "}
        <div className={"awards-grid"}>
          {" "}
          {" "}
          <div className={"p10-card"}>
            {" "}
            <div>
              {" "}
              <img className={"p10-logo"} src={"/images/awards/clutch.svg"} alt={""} />
              {" "}
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  View on Clutch
                </p>
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"right-arrow"} />
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p10-card"}>
            {" "}
            <div>
              {" "}
              <img className={"p10-logo"} src={"/images/awards/Dribbble-select.svg"} alt={""} />
              {" "}
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  View on Dribbble
                </p>
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"right-arrow"} />
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p10-card"}>
            {" "}
            <div>
              {" "}
              <img className={"p10-logo"} src={"/images/awards/webflow.svg"} alt={""} />
              {" "}
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  View on Webflow
                </p>
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"right-arrow"} />
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          {" "}
          <div className={"p10-card"}>
            {" "}
            <div>
              {" "}
              <img className={"p10-logo"} src={"/images/awards/design.svg"} alt={""} />
              {" "}
              <p className={"desc"}>
                {" "}
              </p>
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  View on UXDA
                </p>
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"right-arrow"} />
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p10-card"}>
            {" "}
            <div>
              {" "}
              <img className={"p10-logo"} src={"/images/awards/Awwwards.svg"} alt={""} />
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  View on Awwwards
                </p>
                {" "}
                <img src={"/images/awards/link.svg"} alt={""} className={"right-arrow"} />
                {" "}
              </Link>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
          <div className={"p10-card special"}>
            {" "}
            <div>
              {" "}
              <h2>
                {" 32+"}
                <br />
                {" others "}
              </h2>
              {" "}
            </div>
            {" "}
            <div className={"border-btn"}>
              {" "}
              <Link to="/cases">
                {" "}
                <img src={"/images/arrow-right-dark.svg"} alt={""} className={"left-arrow"} />
                {" "}
                <p>
                  Explore all awards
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
        </div>
        {" "}
      </div>
      {" "}
    </section>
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
    <button id={"scrollToTopBtn"} onClick={e => run(e, "scrollToTop()")}>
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
