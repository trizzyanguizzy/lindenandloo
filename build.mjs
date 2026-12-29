// node build.mjs  ->  writes the finished site to _site
import fs from 'node:fs'; import path from 'node:path';
import cfg from './site.config.mjs'; import * as art from './src/art.mjs'; import { pages } from './src/pages.mjs';
const out='_site'; fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out+'/media',{recursive:true});
fs.cpSync('src/assets',out+'/assets',{recursive:true});
for (const f of ['style.css','app.js','quote.mjs']) fs.copyFileSync('src/'+f,`${out}/assets/${f}`);
fs.writeFileSync(out+'/assets/paper-night.svg',art.paper(art.PAL.night)); fs.writeFileSync(out+'/assets/paper-day.svg',art.paper(art.PAL.day));
fs.writeFileSync(out+'/.nojekyll','');
const media={}; for (const f of fs.existsSync('src/media')?fs.readdirSync('src/media'):[]) {
  const {name,ext}=path.parse(f); const e=ext.toLowerCase(); if(!name||name.startsWith('.')||name==='README') continue;
  if(!cfg.slots[name]) console.warn(`media: "${f}" does not match a slot name in site.config.mjs, skipped`);
  else if(!['.jpg','.jpeg','.png','.webp','.mp4'].includes(e)) console.warn(`media: "${f}" must be jpg, png, webp or mp4, skipped`);
  else { fs.copyFileSync('src/media/'+f,`${out}/media/${f}`); media[name]=f; } }
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ver=Date.now().toString(36); const base=new URL(cfg.url).pathname.replace(/\/?$/,'/');
const slotNote=id=>`<div class="slot" hidden><strong>${id}</strong><span>${esc(cfg.slots[id])}</span></div>`;
// photo/video if you've added it; otherwise the fallback drawing (or nothing)
const slot=(id,{alt='',fallback='',cls='',caption=''}={})=>{ const f=media[id];
  if(f?.toLowerCase().endsWith('.mp4')) return `<figure class="media video ${cls}"><video controls playsinline preload="metadata" src="media/${f}#t=0.1"></video>${caption?`<figcaption>${caption}</figcaption>`:''}</figure>`;
  if(f) return `<figure class="media ${cls}"><img src="media/${f}" alt="${esc(alt)}" loading="lazy">${caption?`<figcaption>${caption}</figcaption>`:''}</figure>`;
  return (fallback?`<div class="media drawn ${cls}">${fallback}</div>`:'')+slotNote(id); };
const mark=(c='#2F6B50',v='#fff')=>`<svg class="mark" viewBox="-50 -52 100 114" aria-hidden="true">${art.leaf(0,0,0,1,c,v,3.4)}</svg>`;
const nav=[['trailers','Trailers'],['pricing','Pricing'],['weddings','Weddings'],['how','How it works'],['story','Our story'],['faq','Questions']];
const tel=cfg.phone&&`<a href="tel:${cfg.phone.replace(/[^\d+]/g,'')}">${cfg.phone}</a>`, mail=cfg.email&&`<a href="mailto:${cfg.email}">${cfg.email}</a>`;
const biz={'@context':'https://schema.org','@type':'LocalBusiness',name:cfg.name,url:cfg.url,description:'Private restroom trailers for weddings and gatherings around Omaha, Nebraska.',areaServed:cfg.places.map(p=>p[0]),priceRange:`$${cfg.trailers[0].price} to $${cfg.trailers.at(-1).price}`,...(cfg.phone&&{telephone:cfg.phone}),...(cfg.email&&{email:cfg.email}),sameAs:[cfg.instagram,cfg.facebook,cfg.tiktok].filter(Boolean)};
const track=(cfg.googleTag?`<script async src="https://www.googletagmanager.com/gtag/js?id=${cfg.googleTag}"></script><script>window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${cfg.googleTag}')</script>`:'')+(cfg.metaPixel?`<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${cfg.metaPixel}');fbq('track','PageView')</script>`:'');
const shell=(id,p)=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${id==='404'?`<base href="${base}">`:''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${cfg.preLaunch||p.noindex?'<meta name="robots" content="noindex">':''}
<link rel="canonical" href="${cfg.url}/${id==='index'?'':id+'.html'}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${cfg.url}/assets/share.png"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#1D4A38">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/icon-180.png"><link rel="preload" href="assets/young-serif.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css?${ver}"><script type="application/ld+json">${JSON.stringify(biz)}</script>${p.head||''}${track}</head>
<body class="p-${id}"><a class="skip" href="#main">Skip to the page</a>
${cfg.preLaunch?`<p class="soon">${cfg.openingLine}</p>`:''}
<header class="top"><a class="brand" href="index.html">${mark()}<span>${esc(cfg.name)}</span></a>
<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([h,t])=>`<a href="${h}.html"${h===id?' aria-current="page"':''}>${t}</a>`).join('')}<a class="btn small" href="book.html"${id==='book'?' aria-current="page"':''}>Check your date</a></nav></header>
<main id="main">${p.body}</main>
<footer><div class="foot"><div><p class="fname">${esc(cfg.name)}</p><p>Private restroom trailers for weddings and gatherings around Omaha, Nebraska.</p>${tel||mail?`<p>${[tel,mail].filter(Boolean).join('<br>')}</p>`:''}</div>
<nav aria-label="More pages">${[...nav,['events','Other events'],['guide','How many do I need?'],['book','Check your date'],['policies','Rental terms and privacy']].map(([h,t])=>`<a href="${h}.html">${t}</a>`).join('')}</nav>
${[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['googleReviews','Google reviews']].some(([k])=>cfg[k])?`<nav aria-label="Social">${[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['googleReviews','Google reviews']].filter(([k])=>cfg[k]).map(([k,t])=>`<a href="${cfg[k]}">${t}</a>`).join('')}</nav>`:''}</div></footer>
<script>window.LL=${JSON.stringify({trailers:cfg.trailers,extras:cfg.extras,includedMiles:cfg.includedMiles,perMile:cfg.perMile,deposit:cfg.deposit,weekdayDiscount:cfg.weekdayDiscount,formEndpoint:cfg.formEndpoint,email:cfg.email,name:cfg.name}).replace(/</g,'\\u003c')}</script><script type="module" src="assets/app.js?${ver}"></script></body></html>`;
const all=pages({cfg,art,slot,mark,media,esc,tel,mail});
for(const [id,p] of Object.entries(all)) fs.writeFileSync(`${out}/${id}.html`,shell(id,p));
fs.writeFileSync(out+'/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${cfg.url}/sitemap.xml\n`);
fs.writeFileSync(out+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(all).filter(k=>!all[k].noindex).map(k=>`<url><loc>${cfg.url}/${k==='index'?'':k+'.html'}</loc></url>`).join('')}</urlset>`);
console.log('built',Object.keys(all).length,'pages;',Object.keys(media).length,'of',Object.keys(cfg.slots).length,'photo/video slots filled');
