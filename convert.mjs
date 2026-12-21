// node convert.mjs <original-site> [--assets]   (--assets copies files only, keeps your edits)
import fs from 'fs'; import path from 'path'; import {parse} from 'parse5';
const src=process.argv[2], only=process.argv[3]==='--assets';
const all=fs.readdirSync(src,{recursive:true}).map(f=>f.replaceAll('\\','/')).filter(f=>!/(^|\/)(\.git|__MACOSX)/.test(f)&&fs.statSync(path.join(src,f)).isFile());
for(const f of all) if(!/\.(html|md)$/.test(f)||f==='navbar.html'){fs.mkdirSync(path.dirname('public/'+f),{recursive:true});fs.copyFileSync(path.join(src,f),'public/'+f);}
fs.writeFileSync('public/navbar.js',fs.readFileSync('public/navbar.js','utf8').replace('navbarContainer.innerHTML = data;',''));
if(only) process.exit();
const route=f=>f==='index.html'?'/':'/'+f.replace(/\.html$/,'');
const abs=(u,dir)=>!u||/^([a-z]+:|#|\/\/)/i.test(u)?u:path.posix.resolve('/',dir,u);
const R={class:'className',for:'htmlFor',autoplay:'autoPlay',playsinline:'playsInline','webkit-playsinline':'playsInline',tabindex:'tabIndex',maxlength:'maxLength',readonly:'readOnly',allowfullscreen:'allowFullScreen',frameborder:'frameBorder',srcset:'srcSet',autocomplete:'autoComplete',colspan:'colSpan',rowspan:'rowSpan',crossorigin:'crossOrigin',value:'defaultValue',checked:'defaultChecked','xlink:href':'xlinkHref','xmlns:xlink':'xmlnsXlink','xml:space':'xmlSpace'};
const camel=s=>s.replace(/-([a-z])/g,(_,c)=>c.toUpperCase()), J=JSON.stringify;
const style=s=>J(Object.fromEntries(s.split(/;(?![^(]*\))/).filter(d=>d.includes(':')).map(d=>{const i=d.indexOf(':'),k=d.slice(0,i).trim();return[k.startsWith('--')?k:camel(k.toLowerCase().replace(/^-ms-/,'ms-')),d.slice(i+1).replace('!important','').trim()]})));
function convert(file){
  const dir=path.posix.dirname(file), meta={title:'',css:[],js:[]};
  let link=false;
  const walk=n=>{
    if(n.nodeName==='#text'){const t=n.value.replace(/[ \t\r\n]+/g,' ');return !t?'':/[{}<>&]|^ | $/.test(t)?`{${J(t)}}`:t;}
    if(n.nodeName.startsWith('#'))return '';
    const at=Object.fromEntries((n.attrs||[]).map(a=>[a.prefix?a.prefix+':'+a.name:a.name,a.value]));
    let tag=n.tagName;
    if(tag==='script'){if(at.src&&!/footer-page\.js/.test(at.src))meta.js.push({src:abs(at.src,dir)});else if(!at.src&&!/json/.test(at.type||''))meta.js.push({code:n.childNodes[0]?.value||''});return '';}
    if(tag==='link'){if(at.rel==='stylesheet'){const h=abs(at.href,dir);if(/^(https?:|\/\/)/.test(h)||fs.existsSync(path.join(src,h)))meta.css.push(h);}return '';}
    if(tag==='title'){meta.title=n.childNodes[0]?.value||'';return '';}
    if(tag==='meta')return '';
    if(tag==='style')return `<style>{${J(n.childNodes[0]?.value||'')}}</style>`;
    if(['html','head','body'].includes(tag))return n.childNodes.map(walk).filter(Boolean).join('\n');
    if(['navbar-container','footer-container'].includes(at.id)&&file!=='navbar.html'&&at.id==='footer-container')return '';
    if(at.id==='navbar-container')return '<div id="navbar-container" style={{zIndex:9999,position:"relative"}}><Navbar /></div>';
    const props=Object.entries(at).map(([k,v])=>{
      if(k.startsWith('on'))return `on${k[2].toUpperCase()+k.slice(3)}={e=>run(e,${J(v)})}`;
      if(k==='style')return `style={${style(v)}}`;
      if(k==='href'&&tag==='a'&&!/^([a-z]+:|#|\/\/)/i.test(v)){const [p,h]=abs(v,dir).split('#');if(p.endsWith('.html')){tag='Link';link=true;return `to=${J(route(p.slice(1))+(h?'#'+h:''))}`;}}
      if(['src','href','poster'].includes(k)&&!(tag==='a'&&!v))v=abs(v,dir);
      const name=R[k]||(/^(data|aria)-/.test(k)?k:camel(k.replace(':','-')));
      if(['autoPlay','loop','muted','playsInline','controls','required','disabled','defaultChecked','readOnly','allowFullScreen','multiple','selected','defer'].includes(name))return name;
      return `${name}={${J(v)}}`;});
    const kids=(n.content||n).childNodes.map(walk).filter(Boolean).join('\n');
    const open=[tag,...props].join(' ');
    return kids?`<${open}>\n${kids}\n</${tag}>`:`<${open} />`;
  };
  const jsx=walk(parse(fs.readFileSync(path.join(src,file),'utf8')).childNodes.find(n=>n.tagName==='html'));
  return{jsx,meta,link};
}
const name=f=>f.replace(/\.html$/,'').split(/[^a-zA-Z0-9]+/).map(w=>w&&w[0].toUpperCase()+w.slice(1)).join('');
const imports=(j,up)=>[j.includes('<Link')&&`import {Link} from 'react-router-dom';`,j.includes('<Navbar ')&&`import Navbar from '${up}components/Navbar.jsx';`,j.includes('run(e,')&&`import {run} from '${up}useLegacy.js';`].filter(Boolean).join('\n');
for(const [f,c] of [['navbar.html','Navbar'],['footer-page.html','Footer']]){const{jsx}=convert(f);fs.writeFileSync(`src/components/${c}.jsx`,`${imports(jsx,'../').replaceAll('../components/','./')}\nexport default function ${c}(){return (<>\n${jsx}\n</>);}\n`);}
const routes=[];
for(const f of all.filter(f=>f.endsWith('.html')&&!['navbar.html','footer-page.html'].includes(f))){
  const{jsx,meta}=convert(f),c=name(f);
  fs.writeFileSync(`src/pages/${c}.jsx`,`import useLegacy from '../useLegacy.js';\n${imports(jsx,'../')}\nconst assets=${J(meta)};\nexport default function ${c}(){\n  useLegacy(assets);\n  return (<>\n${jsx}\n</>);\n}\n`);
  routes.push([route(f),c]);
}
fs.writeFileSync('src/routes.js',`import {lazy} from 'react';\nexport default [\n${routes.map(([p,c])=>`  [${J(p)}, lazy(()=>import('./pages/${c}.jsx'))],`).join('\n')}\n];\n`);
console.log(routes.length,'pages');
