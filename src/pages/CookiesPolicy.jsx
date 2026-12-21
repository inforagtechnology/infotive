import useLegacy from '../useLegacy.js';
import Navbar from '../components/Navbar.jsx';
import {run} from '../useLegacy.js';
const assets={"title":"Cookies Policy | website development and web design service - Infotive Solutions","css":["/policy-style.css","/navbar.css","/footer-page.css","/style.css","https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"],"js":[{"src":"/navbar.js"},{"src":"/policy-function.js"}]};
export default function CookiesPolicy(){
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
<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>
{" "}
<div className={"main"}>
{" "}
<div className={"dropdown"}>
{" "}
<div className={"dropdown-container"}>
{" "}
<select id={"countrySelect"}>
{" "}
<option defaultValue={"US"}>
ca Canada (CA)
</option>
{" "}
{" "}
<option defaultValue={"US"} selected>
us United States (US)
</option>
{" "}
<option defaultValue={"BR"}>
br Brazil (BR)
</option>
{" "}
<option defaultValue={"AT"}>
at Austria (AT)
</option>
{" "}
<option defaultValue={"BE"}>
be Belgium (BE)
</option>
{" "}
<option defaultValue={"BG"}>
bg Bulgaria (BG)
</option>
{" "}
<option defaultValue={"HR"}>
hr Croatia (HR)
</option>
{" "}
<option defaultValue={"CY"}>
cy Cyprus (CY)
</option>
{" "}
<option defaultValue={"CZ"}>
cz Czechia (CZ)
</option>
{" "}
<option defaultValue={"DK"}>
dk Denmark (DK)
</option>
{" "}
<option defaultValue={"EE"}>
ee Estonia (EE)
</option>
{" "}
<option defaultValue={"FI"}>
fi Finland (FI)
</option>
{" "}
<option defaultValue={"FR"}>
fr France (FR)
</option>
{" "}
<option defaultValue={"DE"}>
de Germany (DE)
</option>
{" "}
<option defaultValue={"GR"}>
gr Greece (GR)
</option>
{" "}
<option defaultValue={"HU"}>
hu Hungary (HU)
</option>
{" "}
<option defaultValue={"IE"}>
ie Ireland (IE)
</option>
{" "}
<option defaultValue={"IT"}>
it Italy (IT)
</option>
{" "}
<option defaultValue={"LV"}>
lv Latvia (LV)
</option>
{" "}
<option defaultValue={"LT"}>
lt Lithuania (LT)
</option>
{" "}
<option defaultValue={"PL"}>
pl Polish (PL)
</option>
{" "}
<option defaultValue={"RO"}>
ro Romanian (RO)
</option>
{" "}
<option defaultValue={"SK"}>
sk Slovakia (SK)
</option>
{" "}
<option defaultValue={"SI"}>
si Slovenia (SI)
</option>
{" "}
<option defaultValue={"SE"}>
sv Sweden (SE)
</option>
{" "}
<option defaultValue={"JP"}>
jp Japan (JP)
</option>
{" "}
</select>
{" "}
<select id={"languageSelect"}>
{" "}
{" "}
</select>
{" "}
</div>
{" "}
</div>
{" "}
<h1 className={"main-head"} id={"translatable-content"}>
Infotive Solutions Inc. Cookie Policy
</h1>
{" "}
<div className={"main-details cookies"}>
{" "}
<h4>
What are Cookies?
</h4>
{" "}
<p className={"main-details-p"}>
{" A cookie is a small file with information that your browser stores on your device. Information in this file is typically shared with the owner of the site in addition to potential partners and third parties to that business. The collection of this information may be used in the function of the site and/or to improve your experience. "}
</p>
{" "}
<h4>
How was this cookie policy generated?
</h4>
{" "}
<p className={"main-details-p"}>
{" The software runs a deep scan of our website to uncover existing cookies, places each in the categories listed below, and provides visitors with a list for them to consent to tracking or opt out. "}
</p>
{" "}
<h4>
How we use cookies
</h4>
{" "}
<p className={"main-details-p"}>
{" To give you the best experience possible, we use the following types of cookies: "}
</p>
{" "}
<ul>
{" "}
<li>
Analytics. We collect analytics about the types of people who visit our site to improve our service and product.
</li>
{" "}
</ul>
{" "}
<p className={"main-details-p last-updated"} />
{" "}
</div>
{" "}
</div>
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
</>);
}
