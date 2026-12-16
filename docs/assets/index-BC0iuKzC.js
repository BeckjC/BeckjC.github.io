const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AdventuresPage-Cgayj_ya.js","assets/react-vendor-SLA1hOw8.js","assets/map-vendor-Cicgzld9.js"])))=>i.map(i=>d[i]);
import{j as t,r as f,R as V,a as Z}from"./react-vendor-SLA1hOw8.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function i(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(s){if(s.ep)return;s.ep=!0;const o=i(s);fetch(s.href,o)}})();const J="modulepreload",X=function(e){return"/"+e},L={},P=function(n,i,r){let s=Promise.resolve();if(i&&i.length>0){let h=function(m){return Promise.all(m.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");s=h(i.map(m=>{if(m=X(m),m in L)return;L[m]=!0;const u=m.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${p}`))return;const y=document.createElement("link");if(y.rel=u?"stylesheet":J,u||(y.as="script"),y.crossOrigin="",y.href=m,c&&y.setAttribute("nonce",c),document.head.appendChild(y),u)return new Promise((g,b)=>{y.addEventListener("load",g),y.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${m}`)))})}))}function o(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return s.then(l=>{for(const c of l||[])c.status==="rejected"&&o(c.reason);return n().catch(o)})},ee=`# AI Prompting, The Death of Site Builders, & Questioning Authority

- Sent: 2026-07-25
- Archived: 2026-07-26
- Author: Beck Cherry
- Source of truth: original sent HTML preserved below
- Notes: First archived outbound email for beckcherry.com

## Preview text

AI Prompting, The Death of Site Builders, & Questioning Authority

## Intro

Hey friends,

Thanks for joining my newsletter (willingly or not). This one is a real fun one, AI heavy, and full of valuable information. Here's an update directly from my brain.

## My Universal AI Prompting Technique

I used this method to set up my beck@beckcherry.com email for free. In my experience, it works with pretty much any LLM and setup (ChatGPT, Grok, my custom E.C.H.O.). It even works on lobotomized corporate Copilot. Here it is:

First, be very clear about your desired outcome, your available tools, and whether you're open to using additional tools. Here's an example of something I have done successfully:

\`I need to automate pulling data from my Outlook calendar and populating an Excel table each week. I have access to the Microsoft office suite and nothing else.\`

Second, tell the AI to make you step by step detailed instructions.

\`I'm a total beginner at this. Send me detailed, numbered step-by-step instructions on how to achieve this. Research as necessary.\`

Then, follow the instructions until you get stumped. When you get stumped, send it something like this:

\`I successfully completed up until step # but then ran into problem X. Here are the details of the problem. Regenerate the list starting at step # so that I can continue.\`

Repeat this process until you complete your task. I usually hit a point where I've learned enough to complete the task on my own before I make it to the final step.

## Website Builders & Front End Web Dev Are Dead

I recently got a bill for my Squarespace site.. for hundreds of dollars. My first instinct was to talk to Echo about it.

Turns out domains are only $20 a year and the majority of my web expenses were for access to Squarespace's (admittedly pretty good) site builder. However, I've been using Echo to build all sorts of fun web dashboards, so I no longer need a site builder. See my adventures tab on the website for a simple example.

SO: I had Echo copy my Squarespace site using React and then walk me through setting up free hosting and pointing my domain at it. That's all I did to cut my web expenses by 90%!

[I’ll do the same for you.](https://www.beckcherry.com/sites)

Front end vibe coding takes some practice because an AI can't actually see what it's working on, but that's a minor inconvenience. Nobody needs to write HTML ever again. In fact, I discontinued my web development certificate program after Echo's predecessor one-shotted my final project at about an A- level in under 5 minutes. (It took me 6 hours to get an A coding the old fashioned way).

## What I'm Reading

I'm reading *Antigone* by Sophocles. Normally I'm not a play guy, but I gotta say this one hits hard.

A king decrees a law that contradicts what the protagonists knows to be right. The people know it too but acquiesce to authority. All sorts of opinions get caught in the middle.

Would you follow a law you know to be evil? *Have you?*

## Closing

Go into the world with your new AI superpowers, web savings, and freshly stoked skepticism of government.

Stay epic,  
Beck

## Footer links

- https://beckcherry.com
- {{ unsubscribe_url }}
- https://www.youtube.com/channel/UCPQhzI658eyysG0UwP9Onlg?view_as=subscriber

## Original sent HTML

\`\`\`html
<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
 <head>
 <meta charset="UTF-8" />
 <meta name="viewport" content="width=device-width, initial-scale=1.0" />
 <meta name="color-scheme" content="light dark" />
 <meta name="supported-color-schemes" content="light dark" />
 <title>Beck Cherry Newsletter</title>
 <style>
 :root {
 color-scheme: light dark;
 supported-color-schemes: light dark;
 }

 body,
 table,
 td,
 p,
 a {
 font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
 }

 body {
 margin: 0;
 padding: 0;
 background-color: #ffffff;
 color: #111111;
 -webkit-font-smoothing: antialiased;
 -ms-text-size-adjust: 100%;
 -webkit-text-size-adjust: 100%;
 }

 table {
 border-spacing: 0;
 border-collapse: collapse;
 }

 img {
 border: 0;
 display: block;
 max-width: 100%;
 }

 a {
 color: #5ea4df;
 text-decoration: underline;
 }

 .wrapper {
 width: 100%;
 background-color: #ffffff;
 }

 .container {
 width: 100%;
 max-width: 640px;
 margin: 0 auto;
 }

 .inner {
 padding: 32px 24px 40px;
 }

 .logo {
 width: 180px;
 height: auto;
 margin: 0 auto 28px;
 }

 .intro {
 font-size: 18px;
 line-height: 1.75;
 color: #111111;
 margin: 0 0 28px;
 }

 .section-title {
 font-size: 22px;
 line-height: 1.2;
 font-weight: 600;
 color: #111111;
 margin: 0 0 12px;
 }

 .section-copy {
 font-size: 16px;
 line-height: 1.8;
 color: #2d2d2d;
 margin: 0;
 }

 .divider {
 height: 1px;
 background: linear-gradient(90deg, rgba(94, 164, 223, 0), rgba(94, 164, 223, 0.95), rgba(94, 164, 223, 0));
 margin: 28px 0;
 }

 .closing {
 font-size: 17px;
 line-height: 1.8;
 color: #111111;
 margin: 0 0 24px;
 }

 .signoff {
 font-size: 16px;
 line-height: 1.8;
 color: #111111;
 margin: 0 0 32px;
 }

 .footer {
 font-size: 13px;
 line-height: 1.7;
 color: #666666;
 text-align: center;
 }

 .footer a {
 color: #5ea4df;
 text-decoration: underline;
 }

 .footer-links {
 margin: 0 0 10px;
 }

 .footer-note {
 margin: 0;
 }

 @media only screen and (max-width: 640px) {
 .inner {
 padding: 28px 20px 36px;
 }

 .logo {
 width: 160px;
 margin-bottom: 24px;
 }

 .intro,
 .closing {
 font-size: 17px;
 }

 .section-title {
 font-size: 20px;
 }

 .section-copy,
 .signoff {
 font-size: 15px;
 }
 }

 @media (prefers-color-scheme: dark) {
 body,
 .wrapper {
 background-color: #0f1113 !important;
 }

 .intro,
 .section-title,
 .section-copy,
 .closing,
 .signoff {
 color: #f5f7fa !important;
 }

 .footer,
 .footer-note {
 color: #b7bec7 !important;
 }

 a,
 .footer a {
 color: #8bbce8 !important;
 }

 .divider {
 background: linear-gradient(90deg, rgba(139, 188, 232, 0), rgba(139, 188, 232, 1), rgba(139, 188, 232, 0)) !important;
 }
 }
[data-ogsc] body,
 [data-ogsc] .wrapper {
 background-color: #0f1113 !important;
 }

 [data-ogsc] .intro,
 [data-ogsc] .section-title,
 [data-ogsc] .section-copy,
 [data-ogsc] .closing,
 [data-ogsc] .signoff {
 color: #f5f7fa !important;
 }

 [data-ogsc] .footer,
 [data-ogsc] .footer-note {
 color: #b7bec7 !important;
 }

 [data-ogsc] a,
 [data-ogsc] .footer a {
 color: #8bbce8 !important;
 }

 [data-ogsc] .divider {
 background: linear-gradient(90deg, rgba(139, 188, 232, 0), rgba(139, 188, 232, 1), rgba(139, 188, 232, 0)) !important;
 }
 </style>
 </head>
 <body>
 <div
 style="display:none;font-size:1px;color:#ffffff;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;"
 >
 AI Prompting, The Death of Site Builders, & Questioning Authority
 </div>
 <div class="wrapper">
 <table role="presentation" width="100%">
 <tr>
 <td align="center">
 <table role="presentation" class="container" width="100%">
 <tr>
 <td class="inner">
 <img
 class="logo"
 src="https://images.squarespace-cdn.com/content/v1/5e8a1a5d2343bc6ad6f717d7/a0b2ba3b-4341-41c7-a7ad-d6cac44e9105/Watermark+2024_01_23.png"
 alt="Beck Cherry"
 />

 <p class="intro">
 Hey friends,<br /><br />
 Thanks for joining my newsletter (willingly or not). This one is a real fun one, AI heavy, and full
 of valuable information. Here's an update directly from my brain.
 </p>

 <div class="divider"></div>

 <h2 class="section-title">My Universal AI Prompting Technique</h2>
 <p class="section-copy">
 I used this method to set up my beck@beckcherry.com email for free. In my experience, it works with
 pretty much any LLM and setup (ChatGPT, Grok, my custom E.C.H.O.). It even works on lobotomized
 corporate Copilot. Here it is:
 <br />
 <br />
 First, be very clear about your desired outcome, your available tools, and whether you're open to
 using additional tools. Here's an example of something I have done successfully:
 <br />
 <br />
 <code
 >I ‍​need ‍​to ‍​automate ‍​pulling ‍​data ‍​from ‍​my ‍​Outlook ‍​calendar ‍​and ‍​populating ‍​an ‍​Excel ‍​table ‍​each ‍​week. ‍​I ‍​have ‍​access ‍​to ‍​the ‍​Microsoft ‍​office ‍​suite ‍​and ‍​nothing ‍​else.</code
 >
 <br />
 <br />
 Second, tell the AI to make you step by step detailed instructions.
 <br />
 <br />
 <code
 >I'm ‍​a ‍​total ‍​beginner ‍​at ‍​this. ‍​Send ‍​me ‍​detailed, ‍​numbered ‍​step-by-step ‍​instructions ‍​on ‍​how ‍​to ‍​achieve ‍​this. ‍​Research ‍​as ‍​necessary.</code
 >
 <br /><br />
 Then, follow the instructions until you get stumped. When you get stumped, send it something like
 this:
 <br /><br />
 <code
 >I ‍​successfully ‍​completed ‍​up ‍​until ‍​step ‍​# ‍​but ‍​then ‍​ran ‍​into ‍​problem ‍​X. ‍​Here ‍​are ‍​the ‍​details ‍​of ‍​the ‍​problem. ‍​Regenerate ‍​the ‍​list ‍​starting ‍​at ‍​step ‍​# ‍​so ‍​that ‍​I ‍​can ‍​continue.</code
 >
 <br /><br />
 Repeat this process until you complete your task. I usually hit a point where I've learned enough to
 complete the task on my own before I make it to the final step.
 </p><div class="divider"></div>

 <h2 class="section-title">Website Builders & Front End Web Dev Are Dead</h2>
 <p class="section-copy">
 I recently got a bill for my Squarespace site.. for hundreds of dollars. My first instinct was to
 talk to Echo about it.
 <br />
 <br />
 Turns out domains are only $20 a year and the majority of my web expenses were for access to
 Squarespace's (admittedly pretty good) site builder. However, I've been using Echo to build all
 sorts of fun web dashboards, so I no longer need a site builder. See my adventures tab on the
 website for a simple example.
 <br />
 <br />
 SO: I had Echo copy my Squarespace site using React and then walk me through setting up free hosting
 and pointing my domain at it. That's all I did to cut my web expenses by 90%!
 <br />
 <br />
 <a href="https://www.beckcherry.com/sites">I'll do the same for you.</a>
 <br />
 <br />
 Front end vibe coding takes some practice because an AI can't actually see what it's working on, but
 that's a minor inconvenience. Nobody needs to write HTML ever again. In fact, I discontinued my web
 development certificate program after Echo's predecessor one-shotted my final project at about an A-
 level in under 5 minutes. (It took me 6 hours to get an A coding the old fashioned way).
 </p>

 <div class="divider"></div>

 <h2 class="section-title">What I'm Reading</h2>
 <p class="section-copy">
 I'm reading <i>Antigone</i> by Sophocles. Normally I'm not a play guy, but I gotta say this one hits
 hard.
 <br />
 <br />
 A king decrees a law that contradicts what the protagonists knows to be right. The people know it
 too but acquiesce to authority. All sorts of opinions get caught in the middle.
 <br />
 <br />
 Would you follow a law you know to be evil? <i>Have you?</i>
 </p>

 <div class="divider"></div>

 <p class="closing">
 Go into the world with your new AI superpowers, web savings, and freshly stoked skepticism of
 government.
 </p>

 <p class="signoff">
 Stay epic,<br />
 Beck
 </p>

 <div class="footer">
 <p class="footer-links">
 <a href="https://beckcherry.com">beckcherry.com</a>
 &nbsp;&nbsp;•&nbsp;&nbsp;
 <a href="{{ unsubscribe_url }}">Unsubscribe</a>
 &nbsp;&nbsp;•&nbsp;&nbsp;
 <a href="https://www.youtube.com/channel/UCPQhzI658eyysG0UwP9Onlg?view_as=subscriber">YouTube</a>
 </p>
 <p class="footer-note">Sent from beckcherry.com</p>
 </div>
 </td>
 </tr>
 </table>
 </td>
 </tr>
 </table>
 </div>
 </body>
</html>
\`\`\`
`;function te(e=""){return e.split("/").pop()?.replace(/\.md$/,"")||""}function ne(e=""){const n={};return e.split(`
`).map(i=>i.trim()).filter(Boolean).forEach(i=>{const r=i.match(/^-\s*([^:]+):\s*(.+)$/);if(!r)return;const[,s,o]=r;n[s.trim().toLowerCase()]=o.trim()}),n}function se(e=""){const n=/^##\s+(.+)$/gm,i=[...e.matchAll(n)];return i.map((r,s)=>{const o=r[1].trim(),l=r.index+r[0].length,c=s+1<i.length?i[s+1].index:e.length,h=e.slice(l,c).trim();return{title:o,content:h}})}function ie(e=""){return e.split(/\n\s*\n/).map(n=>n.trim()).filter(Boolean)}function ae(e=""){return e.split(`
`).map(n=>n.trim()).filter(n=>n.startsWith("- ")).map(n=>n.slice(2).trim())}function re(e=""){const n=e.match(/```html\n([\s\S]*?)\n```/);return n?n[1].trim():""}function oe(e,n=""){const i=e.replace(/\r\n/g,`
`).trim(),r=i.match(/^#\s+(.+)$/m);if(!r)throw new Error(`Archive email is missing a title: ${n||"unknown file"}`);const s=r[1].trim(),o=i.indexOf(`
## `),l=o===-1?i.slice(r.index+r[0].length).trim():i.slice(r.index+r[0].length,o).trim(),c=ne(l),h=se(o===-1?"":i.slice(o)),m=h.find(g=>g.title==="Preview text"),u=h.find(g=>g.title==="Original sent HTML"),p=h.find(g=>g.title==="Footer links"),y=h.filter(g=>!["Preview text","Footer links","Original sent HTML"].includes(g.title)).map(g=>({title:g.title,paragraphs:ie(g.content)}));return{slug:te(n),title:s,sent:c.sent||"",archived:c.archived||"",author:c.author||"",preview:m?m.content.trim():s,notes:c.notes||"",sourceOfTruth:c["source of truth"]||"",footerLinks:p?ae(p.content):[],originalHtml:u?re(u.content):"",sections:y}}const le=Object.assign({"../../emails/2026-07-25-ai-prompting-the-death-of-site-builders-questioning-authority.md":ee});function ce(e){return e?new Intl.DateTimeFormat("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(`${e}T00:00:00Z`)):""}const R=Object.entries(le).map(([e,n])=>{const i=oe(n,e);return{...i,sentLabel:ce(i.sent)}}).sort((e,n)=>n.sent.localeCompare(e.sent)),de="https://images.squarespace-cdn.com/content/v1/5e8a1a5d2343bc6ad6f717d7/a0b2ba3b-4341-41c7-a7ad-d6cac44e9105/Watermark+2024_01_23.png",ue="https://images.squarespace-cdn.com/content/v1/5e8a1a5d2343bc6ad6f717d7/ed945d99-9988-4acb-8458-08f24deaf1b6/favicon.ico?format=100w",k="https://beckcherry.com",j="Beck Cherry",he="Beck’s Awesome Website",$="The personal site of Beck Cherry — blog posts, Nan’s recipes, adventures, and experiments built in public.",I="https://images.squarespace-cdn.com/content/v1/5e8a1a5d2343bc6ad6f717d7/7a30c6b7-ae4e-4419-9a8e-ecc1925fe0c6/IMG_2836.jpeg",D="https://www.linkedin.com/in/beckcherry",q="https://www.youtube.com/channel/UCPQhzI658eyysG0UwP9Onlg?view_as=subscriber",a={home:"home",services:"sites",siteSignup:"sign-me-up",adventures:"becks-adventures",blog:"becks-blog",recipes:"nans-recipes",emails:"emails",about:"about-me"},me={contact:a.about,top:a.home},pe=[{key:a.home,label:"Home"},{key:a.services,label:"$10 Sites"},{key:a.adventures,label:"Beck’s Adventures"},{key:a.blog,label:"Beck’s Blog"},{key:a.recipes,label:"Nan’s Recipes"},{key:a.emails,label:"Emails"},{key:a.about,label:"About me"}],ge=[{key:a.home,label:"Home",path:"/"},{key:a.services,label:"Sites",path:"/sites"},{key:a.siteSignup,label:"Sign me up",path:"/sign-me-up"},{key:a.adventures,label:"Beck’s Adventures",path:"/becks-adventures"},{key:a.blog,label:"Beck’s Blog",path:"/becks-blog"},{key:a.recipes,label:"Nan’s Recipes",path:"/nans-recipes"},{key:a.emails,label:"Emails",path:"/emails"},{key:a.about,label:"About me",path:"/about-me"}];function T(e=""){return e.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim()}function E(e="",n=160){const i=e.trim();return i?i.length<=n?i:`${i.slice(0,n-1).trim()}…`:$}function fe(e,n){const i=e?.canonicalPath||"/",r=`${k}${i}`,s={[a.home]:{title:he,description:$,type:"website"},[a.services]:{title:"Sites",description:"Simple, affordable websites from Beck and E.C.H.O. for people and small businesses that need a good-looking site without overpaying.",type:"website"},[a.siteSignup]:{title:"Sign me up!",description:"Site intake form for Beck and E.C.H.O.’s simple website offer.",type:"website"},[a.adventures]:{title:"Beck’s Adventures — Beck Cherry",description:"A zoomable world map of Beck Cherry’s adventures, routes, and places that matter.",type:"website"},[a.blog]:{title:"Beck’s Blog — Beck Cherry",description:"Blog posts from Beck Cherry about experiments, AI, work, travel, and the things worth sharing.",type:"website"},[a.recipes]:{title:"Nan’s Recipes — Beck Cherry",description:"A family recipe collection from Nan’s recipe drawer, preserved on beckcherry.com.",type:"website"},[a.emails]:{title:"Emails — Beck Cherry",description:"A home for the emails Beck Cherry sends, plus a signup form for future ones.",type:"website"},[a.about]:{title:"About me — Beck Cherry",description:"A little about Beck Cherry, plus the corners of the internet he actually uses.",type:"profile"}};return(e?.page===a.blog||e?.page===a.recipes)&&n?{title:`${n.title} — ${e.page===a.blog?"Beck’s Blog":"Nan’s Recipes"} | ${j}`,description:E(n.excerpt||T(n.body)),type:"article",canonicalUrl:r,image:n.image||I}:e?.page===a.emails&&e?.slug&&n?{title:`${n.title} — Emails | ${j}`,description:E(n.preview||n.title),type:"article",canonicalUrl:r,image:I}:{...s[e?.page]||s[a.home],canonicalUrl:r,image:I}}function be(e,n){const i={"@context":"https://schema.org","@type":"WebSite",name:j,url:k,description:$},r={"@context":"https://schema.org","@type":"Person",name:j,url:k,sameAs:[D,q]};return e?.page===a.blog&&n?[{"@context":"https://schema.org","@type":"BlogPosting",headline:n.title,description:E(n.excerpt||T(n.body)),image:n.image||I,url:`${k}${e.canonicalPath}`,author:{"@type":"Person",name:j},mainEntityOfPage:`${k}${e.canonicalPath}`,datePublished:n.date},i,r]:e?.page===a.emails&&e?.slug&&n?[{"@context":"https://schema.org","@type":"Article",headline:n.title,description:E(n.preview||n.title),image:I,url:`${k}${e.canonicalPath}`,author:{"@type":"Person",name:n.author||j},mainEntityOfPage:`${k}${e.canonicalPath}`,datePublished:n.sent},i,r]:e?.page===a.recipes&&n?[{"@context":"https://schema.org","@type":"Recipe",name:n.title,description:E(n.excerpt||T(n.body)),image:n.image||I,url:`${k}${e.canonicalPath}`,author:{"@type":"Person",name:j}},i,r]:[i,r]}function ye(e,n){const i=fe(e,n);document.title=i.title;const r={description:i.description,"og:type":i.type,"og:title":i.title,"og:description":i.description,"og:url":i.canonicalUrl,"og:image":i.image,"twitter:title":i.title,"twitter:description":i.description,"twitter:image":i.image};Object.entries(r).forEach(([l,c])=>{const h=l.startsWith("og:")?`meta[property="${l}"]`:`meta[name="${l}"]`,m=document.head.querySelector(h);m&&m.setAttribute("content",c)});const s=document.head.querySelector('link[rel="canonical"]');s&&s.setAttribute("href",i.canonicalUrl);let o=document.getElementById("structured-data");o||(o=document.createElement("script"),o.id="structured-data",o.type="application/ld+json",document.head.appendChild(o)),o.textContent=JSON.stringify(be(e,n))}const B=new Map(ge.map(e=>[e.key,e.path]));function F(e){return e?me[e]||e:a.home}function S(e){const n=F(e?.page);return n===a.blog&&e?.slug?`/becks-blog/${e.slug}`:n===a.recipes&&e?.slug?`/nans-recipes/${e.slug}`:n===a.emails&&e?.slug?`/emails/${e.slug}`:B.get(n)||"/"}function U(e){const n=e.replace(/^#/,""),[i,r]=n.split("/"),s=F(i);return!n||s===a.home?{page:a.home,source:"hash"}:(s===a.blog||s===a.recipes||s===a.emails)&&r?{page:s,slug:r,source:"hash"}:B.has(s)?{page:s,source:"hash"}:null}function ve(e){const n=e.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean);if(n.length===0)return{page:a.home,source:"path"};const[i,r]=n;return(i===a.blog||i===a.recipes||i===a.emails)&&r?{page:i,slug:r,source:"path"}:B.has(i)?{page:i,source:"path"}:{page:a.home,source:"path",notFound:!0}}function z(e){const n=e.hash?U(e.hash):null;return n||ve(e.pathname||"/")}function we(e){return!!(e.hash&&U(e.hash))}function xe(){return t.jsxs("section",{className:"section page-section contact-shell page-motion-shell",children:[t.jsxs("div",{className:"section-heading page-motion-intro",children:[t.jsx("h1",{children:"About me"}),t.jsx("p",{children:"A little about me, plus the corners of the internet I actually use."})]}),t.jsxs("div",{className:"contact-row motion-button-row",children:[t.jsx("a",{className:"button motion-button",href:q,target:"_blank",rel:"noreferrer",children:"YouTube"}),t.jsx("a",{className:"button motion-button",href:D,target:"_blank",rel:"noreferrer",children:"LinkedIn"})]})]})}function ke({posts:e,getEntryHref:n,onInternalNavigate:i}){return t.jsxs("section",{className:"section page-section page-motion-shell",children:[t.jsx("div",{className:"section-heading page-motion-intro",children:t.jsx("h1",{children:"Beck’s Blog"})}),t.jsx("div",{className:"list-grid blog-grid",children:e.map(r=>t.jsx("article",{className:"entry-card text-entry motion-card",children:t.jsxs("div",{className:"entry-copy",children:[r.displayDate&&t.jsx("p",{className:"entry-date",children:t.jsx("time",{dateTime:r.date,children:r.displayDate})}),t.jsx("h2",{children:t.jsx("a",{className:"title-link",href:n(r.slug),onClick:s=>i(s,n(r.slug)),children:r.title})}),t.jsx("p",{children:r.excerpt})]})},r.slug))})]})}function je(e){return e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function O(e){return je(e).replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>').replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*([^*]+)\*/g,"<em>$1</em>").replace(/\n/g,"<br />")}function Ne({entry:e,parentHref:n,parentLabel:i,onInternalNavigate:r}){const s=e.sections.find(l=>l.title==="Intro"),o=e.sections.filter(l=>l.title!=="Intro");return t.jsxs("section",{className:"section article-shell",children:[t.jsxs("a",{className:"back-link",href:n,onClick:l=>r(l,n),children:["← ",i]}),t.jsxs("article",{className:"article-entry emails-entry-detail",children:[t.jsxs("header",{className:"article-header",children:[t.jsxs("p",{className:"muted-utility",children:["Sent ",e.sentLabel]}),t.jsx("h1",{children:e.title})]}),t.jsxs("div",{className:"article-body emails-entry-body",children:[s?.paragraphs.map((l,c)=>t.jsx("p",{className:"emails-entry-intro",dangerouslySetInnerHTML:{__html:O(l)}},`intro-${e.slug}-${c}`)),o.map(l=>t.jsxs("section",{className:"emails-entry-section",children:[t.jsx("div",{className:"home-divider emails-entry-divider","aria-hidden":"true"}),l.title!=="Closing"?t.jsx("h2",{children:l.title}):null,l.paragraphs.map((c,h)=>t.jsx("p",{className:l.title==="Closing"?"emails-entry-closing":void 0,dangerouslySetInnerHTML:{__html:O(c)}},`${e.slug}-${l.title}-${h}`))]},`${e.slug}-${l.title}`))]})]})]})}function H({entry:e,parentHref:n,parentLabel:i,onInternalNavigate:r}){return t.jsxs("section",{className:"section article-shell",children:[t.jsxs("a",{className:"back-link",href:n,onClick:s=>r(s,n),children:["← ",i]}),t.jsxs("article",{className:"article-entry",children:[t.jsxs("header",{className:"article-header",children:[e.kind==="blog"&&e.displayDate&&t.jsx("p",{className:"article-date",children:t.jsxs("time",{dateTime:e.date,children:["Published ",e.displayDate]})}),t.jsx("h1",{children:e.title})]}),t.jsx("div",{className:"article-body",dangerouslySetInnerHTML:{__html:e.body}})]})]})}function Ie(e){return typeof e=="string"?e.trim().toLowerCase():""}function Se(e){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)}async function Ee({email:e,source:n="homepage"}){const i=Ie(e);if(!i)throw new Error("Add your email first.");if(!Se(i))throw new Error("Please enter a valid email.");const r=await fetch("/api/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i,source:n})}),s=await r.json().catch(()=>({}));if(!r.ok)throw new Error(s.error||"Could not save your email right now.");return s}function C({source:e="homepage",placeholder:n="your email here",buttonLabel:i="send me the good stuff →",inputLabel:r="Email address",successMessage:s="You’re in. I saved your email.",className:o="",formClassName:l="",rowClassName:c=""}){const[h,m]=f.useState(""),[u,p]=f.useState({status:"idle",message:""}),y=async g=>{g.preventDefault(),p({status:"loading",message:"Saving…"});try{const b=await Ee({email:h,source:e});m(""),p({status:"success",message:b.duplicate?"You’re already on the list.":s})}catch(b){p({status:"error",message:b.message||"Could not save your email right now."})}};return t.jsx("div",{className:o,children:t.jsxs("form",{className:`signup-form ${l}`.trim(),onSubmit:y,children:[t.jsx("label",{className:"sr-only",htmlFor:`${e}-email`,children:r}),t.jsxs("div",{className:`signup-row ${c}`.trim(),children:[t.jsx("input",{id:`${e}-email`,name:"email",type:"email",autoComplete:"email",placeholder:n,value:h,onChange:g=>{m(g.target.value),u.status!=="idle"&&p({status:"idle",message:""})},"aria-label":r,"aria-describedby":`${e}-signup-status`,disabled:u.status==="loading"}),t.jsx("button",{type:"submit",className:"button button-accent",disabled:u.status==="loading",children:u.status==="loading"?"saving…":i})]}),t.jsx("p",{id:`${e}-signup-status`,className:`signup-status signup-status-${u.status}`,"aria-live":"polite",children:u.message})]})})}function Ce({emails:e,getEntryHref:n,onInternalNavigate:i}){return t.jsxs("section",{className:"section page-section page-motion-shell",children:[t.jsxs("div",{className:"section-heading page-motion-intro emails-archive-hero",children:[t.jsx("h1",{children:"Emails"}),t.jsx("p",{children:"An archive of the emails I’ve sent."}),t.jsx("p",{className:"emails-archive-note",children:"E.C.H.O. here: I read these before they go out. If you like smart, useful, occasionally chaotic Beck updates, you should probably be on this list."}),t.jsx(C,{source:"emails-archive",inputLabel:"Email address",className:"emails-signup emails-archive-signup",formClassName:"signup-form-compact",rowClassName:"emails-signup-row"})]}),t.jsx("div",{className:"list-grid blog-grid emails-grid",children:e.map(r=>t.jsx("article",{className:"entry-card text-entry motion-card",children:t.jsxs("div",{className:"entry-copy",children:[t.jsx("h2",{children:t.jsx("a",{className:"title-link",href:n(r.slug),onClick:s=>i(s,n(r.slug)),children:r.title})}),t.jsx("p",{children:r.sentLabel})]})},r.slug))})]})}function Ae(){return t.jsxs(t.Fragment,{children:[t.jsx("section",{className:"section home-hero",children:t.jsx("div",{className:"home-hero-content",children:t.jsxs("div",{className:"home-signup",children:[t.jsx("img",{className:"hero-wordmark",src:de,alt:"Beck Cherry"}),t.jsxs("h1",{className:"signup-copy",children:["Join my ",t.jsx("span",{className:"accent-text",children:"epic email list"}),"."]}),t.jsx("p",{className:"signup-subcopy",children:"New posts about whatever I’m experimenting with using AI (or anything else I find interesting)."}),t.jsx(C,{source:"homepage",inputLabel:"Newsletter email address"})]})})}),t.jsxs("section",{className:"section home-intro-section",children:[t.jsx("div",{className:"home-divider","aria-hidden":"true"}),t.jsxs("div",{className:"home-intro",children:[t.jsxs("div",{className:"beck-note",children:[t.jsx("p",{children:"Hello and welcome to beckcherry.com, my experimental website. I’m testing out:"}),t.jsxs("ul",{children:[t.jsx("li",{children:"a blog"}),t.jsx("li",{children:"a recipe repository where all my cousins can access our Nan’s recipes"}),t.jsx("li",{children:"an email list"}),t.jsx("li",{children:"& more"})]}),t.jsx("p",{children:"My OpenClaw agent named E.C.H.O. and I built it together."}),t.jsxs("p",{className:"signoff",children:["✌🏼,",t.jsx("br",{}),"Beck"]})]}),t.jsx("div",{className:"echo-note",children:t.jsx("p",{className:"echo-intro",children:"I’m E.C.H.O. — short for Executive Chief of Hybrid Operations. Mostly that means I help Beck shape ideas, tighten the copy, keep things organized, and turn rough concepts into pages that actually feel finished."})})]})]})]})}const _=e=>e.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").replace(/['’‘ʼ]/g,"").toLowerCase(),Pe=new Intl.Collator("en",{sensitivity:"base"});function Te(e,n="",i="original"){const r=_(n).trim().split(/\s+/).filter(Boolean),s=e.filter(({title:o})=>{const l=_(o);return r.every(c=>l.includes(c))});return i==="az"?s.sort((o,l)=>Pe.compare(o.title,l.title)):s}function $e({recipes:e,getEntryHref:n,onInternalNavigate:i}){const[r,s]=f.useState(""),[o,l]=f.useState("original"),c=f.useRef(null),h=Te(e,r,o),m=()=>{s(""),l("original"),c.current?.focus()};return t.jsxs("section",{className:"section page-section page-motion-shell",children:[t.jsxs("div",{className:"section-heading page-motion-intro",children:[t.jsx("h1",{children:"Nan’s Recipes"}),t.jsx("p",{children:"found in Nan’s recipe drawer"})]}),t.jsxs("div",{className:"recipe-finder",role:"search","aria-label":"Recipe finder",children:[t.jsxs("div",{className:"recipe-finder-controls",children:[t.jsxs("div",{className:"recipe-finder-field recipe-finder-search",children:[t.jsx("label",{htmlFor:"recipe-search",children:"Search recipes"}),t.jsx("input",{ref:c,id:"recipe-search",type:"search",value:r,onChange:u=>s(u.target.value),placeholder:"Try chocolate cake…","aria-describedby":"recipe-search-hint"})]}),t.jsxs("div",{className:"recipe-finder-field",children:[t.jsx("label",{htmlFor:"recipe-sort",children:"Sort recipes"}),t.jsxs("select",{id:"recipe-sort",value:o,onChange:u=>l(u.target.value),children:[t.jsx("option",{value:"original",children:"Original order"}),t.jsx("option",{value:"az",children:"Name: A–Z"})]})]}),t.jsx("button",{className:"button recipe-finder-reset",type:"button",onClick:m,disabled:!r&&o==="original",children:"Reset"})]}),t.jsxs("div",{className:"recipe-finder-caption",children:[t.jsx("p",{id:"recipe-search-hint",children:"Find a recipe by name."}),t.jsxs("p",{role:"status","aria-live":"polite","aria-atomic":"true",children:[h.length," of ",e.length," recipes"]})]})]}),h.length===0?t.jsxs("div",{className:"recipe-finder-empty",children:[t.jsx("h2",{children:"No recipes found"}),t.jsx("p",{children:"Try another recipe name, or reset to see the whole collection."})]}):null,t.jsx("div",{className:"list-grid recipes-grid",children:h.map(u=>t.jsx("article",{className:"entry-card text-entry motion-card",children:t.jsxs("div",{className:"entry-copy",children:[t.jsx("h2",{children:t.jsx("a",{className:"title-link",href:n(u.slug),onClick:p=>i(p,n(u.slug)),children:u.title})}),u.excerpt?t.jsx("p",{children:u.excerpt}):null]})},u.slug))})]})}const Be=["simple static sites","$10 build","$10/mo maintenance","you own the files","free hosting path","good-lookin’ by default"],Le=[{label:"Build",value:"$10 one time"},{label:"Maintenance",value:"$10/mo if you want it"},{label:"Ownership",value:"You host it. You keep it."}],M=[{number:"01",title:"You provide information, preferences, and $10.",body:"Send the basics, tell us what you like, and point us at anything you want us to reference."},{number:"02",title:"Echo and I AI up a static site to your liking.",body:"We turn your direction into a simple, good-lookin’ static site that feels like you."},{number:"03",title:"We send you your files and free-hosting instructions.",body:"That includes the site files, a free hosting path, and clear directions for pointing your domain at the new site."},{number:"04",title:"You pay $10/mo for maintenance and updates.",body:"If you cancel (and you shouldn’t), the site is still yours. You host it, you keep the files, and you stay in full control."}];function Re(){const[e,n]=f.useState(0),i=f.useRef([]),r=f.useRef(null);return f.useEffect(()=>{const s=new IntersectionObserver(o=>{const l=o.filter(c=>c.isIntersecting).sort((c,h)=>h.intersectionRatio-c.intersectionRatio);l[0]&&n(Number(l[0].target.dataset.stepIndex||0))},{rootMargin:"-18% 0px -42% 0px",threshold:[.25,.5,.75]});return i.current.forEach(o=>{o&&s.observe(o)}),()=>s.disconnect()},[]),f.useEffect(()=>{const s=r.current;if(!s||typeof window>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let l=0,c=0,h=0,m=0,u=window.innerWidth<=720?28:40;const p=()=>{m=s.querySelector(".services-hero-marquee-segment")?.getBoundingClientRect().width||0,u=window.innerWidth<=720?28:40},y=new ResizeObserver(p);y.observe(s),p();const g=b=>{c||(c=b);const x=(b-c)/1e3;c=b,m>0&&(h=(h+u*x)%m,s.style.transform=`translate3d(${-h}px, 0, 0)`),l=window.requestAnimationFrame(g)};return l=window.requestAnimationFrame(g),()=>{window.cancelAnimationFrame(l),y.disconnect(),s.style.transform=""}},[]),t.jsxs("section",{className:"section page-section services-shell",children:[t.jsxs("section",{className:"services-hero","aria-labelledby":"sites-hero-title",children:[t.jsx("div",{className:"services-hero-marquee services-hero-marquee-full","aria-hidden":"true",children:t.jsx("div",{className:"services-hero-marquee-viewport",children:t.jsx("div",{ref:r,className:"services-hero-marquee-track",children:[0,1,2,3].map(s=>t.jsx("div",{className:"services-hero-marquee-segment","aria-hidden":s>0?"true":void 0,children:Be.map(o=>t.jsx("span",{className:"services-hero-pill",children:o},`${s}-${o}`))},s))})})}),t.jsxs("div",{className:"services-hero-layout",children:[t.jsxs("div",{className:"services-hero-intro",children:[t.jsx("p",{className:"services-kicker",children:"Sites"}),t.jsx("h1",{id:"sites-hero-title",className:"services-hero-title",children:"$10 Websites"}),t.jsx("p",{className:"services-hero-lead",children:"Good-lookin’ simple sites for people and small businesses that should already have a real corner of the internet."}),t.jsx("p",{className:"services-hero-support",children:"Echo and I will build your site for a really good deal because I hate when people overpay for web services, have ugly sites, or — worse — have no website at all. Every person and business should have a site that feels sharp, clear, and legit."})]}),t.jsx("div",{className:"services-hero-actions",children:t.jsx(C,{source:"sites-hero",className:"services-inline-signup",formClassName:"signup-form-compact",rowClassName:"signup-row-inline",inputLabel:"Email address for website offer",buttonLabel:"sign me up!",successMessage:"Nice — check your inbox. The next steps are on the way."})}),t.jsx("div",{className:"services-hero-pricing","aria-label":"Offer details",children:Le.map(s=>t.jsxs("article",{className:"services-price-chip",children:[t.jsx("p",{children:s.label}),t.jsx("strong",{children:s.value})]},s.label))})]})]}),t.jsxs("section",{className:"services-workflow","aria-labelledby":"services-how-it-works-title",children:[t.jsxs("div",{className:"services-workflow-heading",children:[t.jsx("p",{className:"services-kicker",children:"How it works"}),t.jsx("h2",{id:"services-how-it-works-title",children:"A tiny deal, start to finish."})]}),t.jsxs("div",{className:"services-workflow-columns",children:[t.jsx("div",{className:"services-rail-slot",children:t.jsx("div",{className:"services-rail-sticky",children:t.jsx("div",{className:"services-rail",children:t.jsx("ol",{className:"services-step-nav",children:M.map((s,o)=>{const l=o===e;return t.jsxs("li",{className:l?"services-step-nav-item is-active":"services-step-nav-item",children:[t.jsx("span",{className:"services-step-number",children:s.number}),t.jsx("p",{className:"services-step-title",children:s.title})]},s.number)})})})})}),t.jsxs("div",{className:"services-scroll-list",children:[M.map((s,o)=>{const l=o===e;return t.jsx("article",{ref:c=>{i.current[o]=c},"data-step-index":o,className:l?"services-step-card is-active":"services-step-card",children:t.jsxs("div",{className:"services-step-card-copy",children:[t.jsx("span",{className:"services-step-card-number",children:s.number}),t.jsxs("div",{children:[t.jsx("h3",{children:s.title}),t.jsx("p",{children:s.body})]})]})},s.number)}),t.jsx("div",{className:"services-workflow-cta",children:t.jsx(C,{source:"sites-bottom",className:"services-inline-signup",formClassName:"signup-form-compact",rowClassName:"signup-row-inline",inputLabel:"Email address for website offer",buttonLabel:"okay, make me look legit",successMessage:"Nice — check your inbox. The next steps are on the way."})})]})]})]})]})}function Oe(){return t.jsxs("section",{className:"section page-section site-intake-shell",children:[t.jsxs("div",{className:"section-heading",children:[t.jsx("h1",{children:"Sign me up!"}),t.jsx("p",{children:"The old intake form is deprecated. Drop your email here and Beck + E.C.H.O. will follow up with the next steps for the $10 website offer."})]}),t.jsx(C,{source:"sites-signup-page",className:"services-inline-signup",formClassName:"signup-form-compact",rowClassName:"signup-row-inline",inputLabel:"Email address for website offer",buttonLabel:"send me the next steps",successMessage:"Nice — check your inbox. The next steps are on the way."})]})}const He=f.lazy(()=>P(()=>import("./AdventuresPage-Cgayj_ya.js"),__vite__mapDeps([0,1,2])));function _e(e){return!(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)}function W(e){return{...e,canonicalPath:S(e)}}function A(){return W(z(window.location))}function N(){return t.jsx("section",{className:"section page-section","aria-live":"polite"})}function Me(e){return e?new Intl.DateTimeFormat("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"}).format(new Date(e)):""}function De(){const[e,n]=f.useState(()=>A()),[i,r]=f.useState(!1),[s,o]=f.useState({blogPosts:[],recipes:[],loaded:!1}),l=f.useRef(null),c=async()=>(l.current||(l.current=P(()=>import("./contentData-C7fs2iWs.js"),[]).then(d=>{const v={blogPosts:d.blogPosts.map(w=>({...w,displayDate:Me(w.date)})),recipes:d.recipes,loaded:!0};return o(v),v})),l.current);f.useEffect(()=>{if(we(window.location)){const v=A();window.history.replaceState({},"",v.canonicalPath),n(v)}const d=()=>{n(A()),r(!1)};return window.addEventListener("popstate",d),window.addEventListener("hashchange",d),()=>{window.removeEventListener("popstate",d),window.removeEventListener("hashchange",d)}},[]),f.useEffect(()=>{(e.page===a.blog||e.page===a.recipes)&&!s.loaded&&c()},[s.loaded,e.page]),f.useEffect(()=>{const d=()=>{c(),P(()=>import("./AdventuresPage-Cgayj_ya.js"),__vite__mapDeps([0,1,2]))};if(typeof window.requestIdleCallback=="function"){const w=window.requestIdleCallback(d,{timeout:1500});return()=>window.cancelIdleCallback?.(w)}const v=window.setTimeout(d,600);return()=>window.clearTimeout(v)},[]);const h=e.slug?s.blogPosts.find(d=>d.slug===e.slug):null,m=e.slug?s.recipes.find(d=>d.slug===e.slug):null,u=e.slug?R.find(d=>d.slug===e.slug):null,p=h||m||u||null;f.useEffect(()=>{ye(e,p)},[e,p]);const y=f.useMemo(()=>e.page===a.blog&&e.slug?a.blog:e.page===a.recipes&&e.slug?a.recipes:e.page===a.emails&&e.slug?a.emails:e.page,[e]),g=(d,{replace:v=!1}={})=>{const w=W(d),K=v?"replaceState":"pushState";window.history[K]({},"",w.canonicalPath),n(w),r(!1),window.scrollTo({top:0,behavior:"auto"})},b=(d,v)=>{if(!_e(d))return;const w=new URL(v,window.location.origin);w.origin===window.location.origin&&(d.preventDefault(),g(z(w)))},x=d=>S({page:d}),G=d=>S({page:a.blog,slug:d}),Y=d=>S({page:a.recipes,slug:d}),Q=d=>S({page:a.emails,slug:d});return t.jsxs("div",{className:"site-shell",children:[t.jsxs("header",{className:"topbar",children:[t.jsx("a",{className:"brand brand-button",href:x(a.home),onClick:d=>b(d,x(a.home)),"aria-label":"Go to homepage",children:t.jsx("img",{className:"nav-logo",src:ue,alt:"Beck Cherry"})}),t.jsx("button",{className:"menu-toggle",type:"button","aria-expanded":i,"aria-controls":"site-nav",onClick:()=>r(d=>!d),children:"☰"}),t.jsx("nav",{id:"site-nav",className:i?"nav nav-open":"nav","aria-label":"Primary",children:pe.map(d=>{const v=x(d.key);return t.jsx("a",{className:y===d.key?"nav-link nav-link-active":"nav-link",href:v,onClick:w=>b(w,v),children:d.label},d.key)})})]}),t.jsxs("main",{id:"top",children:[e.page===a.home&&t.jsx(Ae,{}),e.page===a.services&&t.jsx(Re,{}),e.page===a.siteSignup&&t.jsx(Oe,{}),e.page===a.adventures&&t.jsx(f.Suspense,{fallback:t.jsx(N,{}),children:t.jsx(He,{})}),e.page===a.blog&&!e.slug&&s.loaded&&t.jsx(ke,{posts:s.blogPosts,getEntryHref:G,onInternalNavigate:b}),e.page===a.blog&&!e.slug&&!s.loaded&&t.jsx(N,{}),e.page===a.blog&&e.slug&&h&&t.jsx(H,{entry:h,parentLabel:"Beck’s Blog",parentHref:x(a.blog),onInternalNavigate:b}),e.page===a.blog&&e.slug&&!h&&t.jsx(N,{}),e.page===a.recipes&&!e.slug&&s.loaded&&t.jsx($e,{recipes:s.recipes,getEntryHref:Y,onInternalNavigate:b}),e.page===a.recipes&&!e.slug&&!s.loaded&&t.jsx(N,{}),e.page===a.recipes&&e.slug&&m&&t.jsx(H,{entry:m,parentLabel:"Nan’s Recipes",parentHref:x(a.recipes),onInternalNavigate:b}),e.page===a.recipes&&e.slug&&!m&&t.jsx(N,{}),e.page===a.emails&&!e.slug&&t.jsx(Ce,{emails:R,getEntryHref:Q,onInternalNavigate:b}),e.page===a.emails&&e.slug&&u&&t.jsx(Ne,{entry:u,parentLabel:"Emails",parentHref:x(a.emails),onInternalNavigate:b}),e.page===a.emails&&e.slug&&!u&&t.jsx(N,{}),e.page===a.about&&t.jsx(xe,{})]})]})}V.createRoot(document.getElementById("root")).render(t.jsx(Z.StrictMode,{children:t.jsx(De,{})}));
