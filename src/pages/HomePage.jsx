import { useEffect, useRef, useState } from "react";

/* Influserv HOME PAGE, new glass design. Content only: your header and footer stay separate.
   One glass card travels down the page and changes at every stop. Title, description, schema and links are the same as before.
   Plain React, no extra libraries. All styles start with .ifh, so they cannot change your header or footer.
   CHANGE COLOURS: the two lines in BRAND below. The glass, the buttons and the moving ribbon all follow them. */
const BRAND = { pink: "#F2579A", purple: "#8A3FFC" }; // [CONFIRM] put the exact logo colours here

const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
const IM = { hero: "1524504388940-b1c1722653e1", a: "1522202176988-66273c2fd55f", b: "1534528741775-53994a69daeb", c: "1516321497487-e288fb19713f", d: "1542038784456-1ea8e935640e", e: "1540575467063-178a50c2df87", f: "1507003211169-0a1dd7228f2d", g: "1500648767791-00dcc994a43e", h: "1519085360753-af0119f7cbe7", i: "1517841905240-472988babdf9", j: "1506794778202-cad84cf45f1d", k: "1529626455594-4ff0802cfb7e" };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
.ifh{--ink:#fff;--soft:rgba(255,255,255,.78);--line:rgba(255,255,255,.18);--disp:'Unbounded',sans-serif;--pad:clamp(20px,5vw,80px);
 position:relative;isolation:isolate;overflow-x:clip;background:#000;color:var(--ink);font:400 1rem/1.65 'Plus Jakarta Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
:where(.ifh) *{box-sizing:border-box;margin:0;padding:0}
:where(.ifh) a{color:inherit;text-decoration:none}
:where(.ifh) ul,:where(.ifh) ol{list-style:none}
:where(.ifh) button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-align:left}
:where(.ifh) img{display:block;max-width:none}
.ifh :focus-visible{outline:3px solid #fff;outline-offset:4px}
.ifh h2,.ifh h3,.ifh .disp{font-family:var(--disp);font-weight:300;letter-spacing:-.035em;line-height:1.14;text-wrap:balance}
.ifh h2{font-size:clamp(1.75rem,3.7vw,3.5rem)}
.ifh h3{font-size:clamp(1.45rem,2.5vw,2.4rem)}
.ifh .sub{max-width:56ch;color:var(--soft);margin-top:20px}
.ifh .sec{position:relative;z-index:1;padding:clamp(90px,14vh,160px) var(--pad)}
.ifh .pin{position:relative;z-index:1}
.ifh .st{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;overflow:clip}
.ifh .fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* the ribbon canvas stays behind everything and ends with this page, so it never covers your footer */
.ifh .bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.ifh .bg canvas{position:sticky;top:0;display:block;width:100%;height:100vh}

/* glass */
.ifh .gl{position:relative;border-radius:28px;background:linear-gradient(140deg,rgba(255,255,255,.17),rgba(255,255,255,.03) 38%,color-mix(in srgb,var(--pu) 16%,transparent)),rgba(8,2,16,.42);
 -webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 1px 0 0 rgba(255,255,255,.16),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -30px 60px -30px color-mix(in srgb,var(--pk) 40%,transparent),0 40px 80px -30px rgba(0,0,0,.8)}
.ifh .gl:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .5s;background:radial-gradient(340px circle at var(--gx,50%) var(--gy,0%),rgba(255,255,255,.16),transparent 70%)}
@media(hover:hover){.ifh .gl:hover:after{opacity:1}}

.ifh .btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 28px;border-radius:99px;background:var(--pk);color:#000;font-weight:700;font-size:.95rem;line-height:1.25;text-align:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 12px 40px -10px var(--pk);transition:background .25s,box-shadow .25s}
.ifh .btn:hover{background:#fff;box-shadow:0 12px 50px -8px var(--pk)}
.ifh .btn.o{background:rgba(255,255,255,.1);color:#fff;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 0 0 1px rgba(255,255,255,.2)}
.ifh .btn.o:hover{background:#fff;color:#000}

/* section headings come into focus once */
.ifh .fo{opacity:0;filter:blur(18px);transform:scale(1.05);transform-origin:0 50%;transition:opacity .9s,filter 1.1s,transform 1.2s cubic-bezier(.2,.7,.2,1)}
.ifh .fo.in{opacity:1;filter:none;transform:none}

/* ---- the journey: one pinned scene, one glass card ---- */
.ifh .jr{height:calc(100vh + 6.6*105vh)}
.ifh .jr .st{perspective:1600px}

/* opening: the sentence reads across, through the card */
.ifh .op{position:absolute;inset:0;z-index:2;padding:100px var(--pad) clamp(24px,5vh,52px);display:grid;grid-template:auto 1fr auto/1fr min(25vw,41vh) 1fr;column-gap:clamp(20px,2.6vw,48px);align-items:center}
.ifh .op h1{grid-column:1/-1;font:600 clamp(.92rem,1.1vw,1.05rem)/1.5 'Plus Jakarta Sans',sans-serif;text-align:center}
.ifh .op .disp{display:contents}.ifh .op .disp span{font-size:clamp(1.9rem,3.2vw,3.7rem);line-height:1.14}
.ifh .op .a{text-align:right}
.ifh .op .slot{align-self:center;width:100%;aspect-ratio:.74;max-height:100%}
.ifh .op .ft{grid-column:1/-1;display:flex;justify-content:space-between;align-items:flex-end;gap:40px}
.ifh .op .ft p{max-width:56ch;color:var(--soft);font-size:.96rem}.ifh .op .row{display:flex;gap:12px;flex:none}

/* the card */
.ifh .card{position:absolute;left:50%;top:50%;z-index:4;will-change:transform,width,height;background:linear-gradient(140deg,rgba(255,255,255,.34),rgba(255,255,255,.06) 40%,color-mix(in srgb,var(--pu) 34%,transparent)),rgba(8,2,16,.3)}
.ifh .card .in2{position:absolute;inset:var(--fr,10px);border-radius:calc(var(--cr,30px) - var(--fr,10px));overflow:hidden;background:#000}
.ifh .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.ifh .card .ly{position:absolute;inset:0;isolation:isolate;transition:opacity .25s}
.ifh .card .fz{filter:blur(22px) brightness(.8) saturate(.9);transform:scale(1.15)}
.ifh .card .tint{position:absolute;inset:0;background:linear-gradient(150deg,rgba(255,255,255,.28),transparent 45%,color-mix(in srgb,var(--pk) 40%,transparent)),color-mix(in srgb,var(--pu) 26%,transparent)}
.ifh .card .clr{clip-path:circle(var(--lr,90px) at var(--sx,50%) var(--sy,40%))}
.ifh .card .rg{position:absolute;left:0;top:0;width:calc(2*var(--lr,90px));aspect-ratio:1;border-radius:50%;transform:translate(calc(var(--sx,50%) - 50%),calc(var(--sy,40%) - 50%));box-shadow:inset 0 2px 3px rgba(255,255,255,.8),inset 0 -14px 34px -8px var(--pk),inset 0 0 0 1px rgba(255,255,255,.35),0 24px 50px rgba(0,0,0,.4)}
.ifh .tag{position:absolute;left:12px;right:12px;bottom:12px;padding:12px 18px;border-radius:16px;font-size:.9rem;line-height:1.4;background:rgba(10,2,18,.5);-webkit-backdrop-filter:blur(14px) saturate(1.6);backdrop-filter:blur(14px) saturate(1.6);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 1px rgba(255,255,255,.12)}
.ifh .tag b{display:block;font:400 1.12rem/1.35 var(--disp);letter-spacing:-.03em}.ifh .tag b:first-letter{text-transform:uppercase}
.ifh .ly .fd0{opacity:0;transition:opacity .6s}.ifh .ly .fd0.on{opacity:1}
/* cards that fan out from behind it */
.ifh .gh{position:absolute;left:50%;top:50%;z-index:3;padding:8px;will-change:transform}
.ifh .gh img{width:100%;height:100%;object-fit:cover;border-radius:20px;filter:brightness(.62)}
/* phone feed */
.ifh .top{position:absolute;inset:0 0 auto;z-index:2;padding:15px 0 10px;text-align:center;font-weight:700;font-size:.82rem;background:rgba(0,0,0,.5);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
.ifh .pst{padding:0 8px 18px}.ifh .pst:first-child{padding-top:54px}.ifh .pst img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px}
.ifh .pst b{display:block;padding:10px 8px 0;font-size:.84rem}.ifh .pst p{padding:0 8px;font-size:.78rem;line-height:1.45;color:var(--soft)}
/* event photos open through ribbed glass */
.ifh .po{position:absolute;inset:0;overflow:hidden}
.ifh .rb{position:absolute;top:0;bottom:0;width:calc(12.5% + 1px);overflow:hidden}.ifh .rb i{position:absolute;inset:0}
.ifh .rb img{position:absolute;top:0;width:800%;height:100%;object-fit:cover}
.ifh .rb:after{content:"";position:absolute;inset:0;opacity:var(--f,0);background:linear-gradient(90deg,rgba(255,255,255,.5),transparent 22%,rgba(0,0,0,.1) 60%,color-mix(in srgb,var(--pu) 60%,rgba(0,0,0,.5)))}

/* words beside the card */
.ifh .pt{position:absolute;z-index:5;top:84px;bottom:100px;width:min(42vw,640px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;will-change:opacity}
.ifh .pt.l{left:var(--pad)}.ifh .pt.r{right:var(--pad)}
.ifh .pt .n{color:var(--pk);font-weight:700;margin-bottom:12px}
.ifh .pt h2{font-size:clamp(1.7rem,3.1vw,3.1rem)}
.ifh .pt h2 em{font-style:normal;display:block;font-size:1.5em;line-height:1.2;font-weight:500;letter-spacing:-.055em}
.ifh .pt .p{color:var(--soft);margin:18px 0;max-width:54ch}
.ifh .pt ul{display:flex;flex-wrap:wrap;gap:6px 26px;font-weight:600;font-size:.95rem;margin-bottom:26px}
.ifh .pt ul.two{display:grid;grid-template-columns:auto auto;gap:6px 34px}
.ifh .fine{font-size:.82rem;line-height:1.55;color:rgba(255,255,255,.66);max-width:58ch;margin-top:16px}
.ifh .ev{position:absolute;z-index:5;left:var(--pad);bottom:clamp(20px,5vh,52px);width:min(580px,calc(100vw - 2*var(--pad)));padding:clamp(22px,2.6vw,40px);display:grid;background-color:rgba(8,2,16,.5)}
.ifh .ev .n{color:#fff;font-weight:700;margin-bottom:10px}
.ifh .ev .tt{grid-area:2/1;opacity:0;filter:blur(12px);visibility:hidden;transition:opacity .5s,filter .5s,visibility .5s}.ifh .ev .tt.on{opacity:1;filter:none;visibility:visible}
.ifh .ev h3{font-size:clamp(1.65rem,3.4vw,3.1rem)}.ifh .ev .tt p{margin:12px 0 0;color:rgba(255,255,255,.88)}.ifh .ev .btn{grid-area:3/1;justify-self:start;margin-top:22px}

/* the path under the scene */
.ifh .path{position:absolute;z-index:6;left:50%;bottom:22px;transform:translateX(-50%);width:min(820px,calc(100vw - 2*var(--pad)));text-align:center}
.ifh .path .ln{height:2px;border-radius:2px;background:rgba(255,255,255,.22);margin-bottom:4px}.ifh .path .ln i{display:block;height:100%;background:var(--pk);box-shadow:0 0 14px var(--pk);transform-origin:0 50%;transform:scaleX(var(--go,0))}
.ifh .path div+div{display:grid;grid-template-columns:repeat(5,1fr)}
.ifh .path button{padding:10px 2px;font-size:.84rem;font-weight:600;text-align:center;color:rgba(255,255,255,.62);transition:color .3s}.ifh .path button:hover,.ifh .path button.on{color:#fff}

/* ---- people: a turning ring of portraits ---- */
.ifh .ppl{text-align:center;overflow:clip}
.ifh .ppl .sub{margin-inline:auto}
.ifh .car{position:relative;height:min(62vh,540px);margin-top:44px;perspective:1500px;touch-action:pan-y;cursor:grab;user-select:none}
.ifh .car:active{cursor:grabbing}
.ifh .car a{position:absolute;left:50%;top:0;height:100%;aspect-ratio:.72;margin-left:calc(min(62vh,540px)*-.36);padding:10px;border-radius:30px;will-change:transform}
.ifh .car img{width:100%;height:100%;object-fit:cover;border-radius:21px;pointer-events:none}
.ifh .who{display:flex;justify-content:center;align-items:center;gap:clamp(14px,3vw,40px);margin:26px 0 30px}
.ifh .who p{width:min(440px,56vw)}.ifh .who b{display:block;font:300 clamp(1.25rem,2.6vw,2.3rem)/1.25 var(--disp);letter-spacing:-.04em}.ifh .who span{color:var(--soft)}
.ifh .who button{flex:none;width:54px;height:54px;border-radius:50%;display:grid;place-items:center}.ifh .who button svg{width:20px}

/* ---- logos move by themselves ---- */
.ifh .brd{padding-inline:0;overflow:clip}.ifh .brd>h2,.ifh .brd>.sub{margin-inline:var(--pad)}
.ifh .belt{margin:46px 0 0;padding:26px 0;border-radius:0;display:grid;gap:18px}
.ifh .mq{display:flex;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}
.ifh .mq ul{display:flex;flex:none;gap:18px;padding-right:18px;animation:ifh-mq var(--sp) linear infinite}.ifh .mq.b ul{animation-direction:reverse}
.ifh .belt:hover ul{animation-play-state:paused}
@keyframes ifh-mq{to{transform:translateX(-100%)}}
.ifh .lg{flex:none;width:clamp(136px,13.5vw,196px);height:clamp(80px,7.6vw,108px);padding:16px;display:grid;place-items:center;border-radius:22px;background:#fff;color:#000}
.ifh .lg img{max-width:100%;max-height:100%;min-height:0;object-fit:contain}.ifh .lg span{display:none;font-weight:700;text-align:center;line-height:1.2}
.ifh .app{margin:clamp(60px,10vh,110px) var(--pad) 0;padding:clamp(24px,3vw,44px);display:flex;align-items:center;justify-content:space-between;gap:30px}
.ifh .app p{color:var(--soft);max-width:58ch;margin-top:8px}.ifh .app .btn{flex:none}

/* faq */
.ifh .faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(30px,6vw,100px);align-items:start;padding-bottom:clamp(120px,22vh,220px)}
.ifh .faq .gl{padding:6px clamp(18px,2.6vw,38px)}
.ifh .q+.q{border-top:1px solid var(--line)}
.ifh .q h3{font:600 1.08rem/1.4 'Plus Jakarta Sans',sans-serif;letter-spacing:-.01em}
.ifh .q button{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:20px;width:100%;padding:24px 0}
.ifh .q i{flex:none;width:16px;height:16px;background:linear-gradient(var(--pk) 0 0) 50%/100% 2px no-repeat,linear-gradient(var(--pk) 0 0) 50%/2px 100% no-repeat;transition:transform .4s}.ifh .q.o i{transform:rotate(45deg)}
.ifh .qa{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .45s,visibility .45s}.ifh .q.o .qa{grid-template-rows:1fr;visibility:visible}
.ifh .qa>div{overflow:hidden}.ifh .qa p{color:var(--soft);padding-bottom:26px;max-width:66ch}


/* ---- last step: choose who you are ---- */
.ifh .go{padding-bottom:clamp(90px,16vh,170px)}
.ifh .tabs{display:inline-flex;max-width:100%;padding:6px;border-radius:99px;margin:36px 0 18px}
.ifh .tabs i{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/3);border-radius:99px;background:#fff;transform:translateX(calc(var(--i)*100%));transition:transform .5s cubic-bezier(.3,1.3,.5,1)}
.ifh .tabs button{position:relative;z-index:1;width:250px;padding:13px 10px;text-align:center;font-weight:700;font-size:.95rem;line-height:1.25;transition:color .3s}.ifh .tabs button[aria-selected=true]{color:#000}
.ifh .sheet{display:grid;grid-template-columns:1.1fr .9fr;padding:14px;border-radius:40px;min-height:min(58vh,500px)}
.ifh .sheet .tx{display:grid;align-items:center;padding:clamp(20px,4vw,64px)}
.ifh .sheet .tx>div{grid-area:1/1;opacity:0;visibility:hidden;filter:blur(14px);transition:opacity .45s,filter .45s,visibility .45s}.ifh .sheet .tx>div.on{opacity:1;visibility:visible;filter:none}
.ifh .sheet h3{font-size:clamp(1.4rem,2.6vw,2.5rem)}.ifh .sheet p{color:var(--soft);margin:18px 0 28px;max-width:52ch}
.ifh .sheet .im{position:relative;overflow:hidden;border-radius:28px;min-height:240px}.ifh .sheet .im img{opacity:0;filter:blur(20px);transform:scale(1.08);transition:opacity .6s,filter .8s,transform 1s}.ifh .sheet .im img.on{opacity:1;filter:none;transform:none}

@media(max-width:900px){
 .ifh .op{grid-template:auto auto minmax(0,1fr) auto auto/1fr;padding:84px 20px 18px;gap:10px;text-align:center;justify-items:center}
 .ifh .op .a{text-align:center}.ifh .op .disp span{font-size:clamp(1.45rem,7vw,2.3rem);max-width:13em}
 .ifh .op h1{font-size:.84rem;max-width:34ch}.ifh .op .slot{width:auto;height:100%;max-height:300px}
 .ifh .op .ft{flex-direction:column;align-items:center;gap:12px}.ifh .op .ft p{font-size:.84rem;line-height:1.5}.ifh .op .row{flex-wrap:wrap;justify-content:center;gap:8px;width:100%}.ifh .op .btn{min-height:44px;padding:9px 18px;font-size:.86rem;width:100%}
 .ifh .pt,.ifh .pt.l,.ifh .pt.r{left:20px;right:20px;width:auto;top:calc(var(--zone,320px) + 18px);bottom:44px;justify-content:flex-start}
 .ifh .pt .n{margin-bottom:4px;font-size:.92rem}.ifh .pt h2{font-size:clamp(1.25rem,6vw,1.8rem)}.ifh .pt .p{margin:8px 0;font-size:.9rem;line-height:1.5}.ifh .pt ul,.ifh .pt ul.two{display:flex;gap:2px 14px;font-size:.82rem;margin-bottom:12px}.ifh .pt .btn{min-height:46px}.ifh .fine{font-size:.74rem;margin-top:8px;line-height:1.45}
 .ifh .path{bottom:6px}.ifh .path button{font-size:0;height:24px;padding:0}
 .ifh .tag{padding:8px 12px;font-size:.78rem;left:8px;right:8px;bottom:8px}.ifh .tag b{font-size:.92rem}
 .ifh .ev .tt p{font-size:.94rem}
 .ifh .car{height:min(52vh,400px)}.ifh .car a{margin-left:calc(min(52vh,400px)*-.36)}
 .ifh .app{flex-direction:column;align-items:flex-start}
 .ifh .faq{grid-template-columns:1fr}
 .ifh .tabs{display:flex;border-radius:26px}.ifh .tabs i{border-radius:20px}.ifh .tabs button{width:33.33%;font-size:.8rem;padding:12px 6px}
 .ifh .sheet{grid-template-columns:1fr;padding:10px;border-radius:30px}.ifh .sheet .im{order:-1;min-height:62vw;border-radius:22px}.ifh .sheet .tx{padding:24px 14px;align-items:start}
}
@media(max-height:700px) and (max-width:900px){.ifh .pt ul.two~.fine{font-size:.7rem}.ifh .pt:has(ul.two) .p{display:none}.ifh .pt ul.two{margin-top:8px}.ifh .card .tag{font-size:.68rem;padding:6px 9px}.ifh .card .tag b{font-size:.74rem}.ifh .op .ft p{font-size:.78rem;line-height:1.42}}
@media(max-height:720px) and (min-width:901px){.ifh .pt .p{margin:12px 0}.ifh .pt ul{margin-bottom:16px}.ifh .pt h2{font-size:clamp(1.5rem,2.5vw,2.4rem)}.ifh .op .ft p{font-size:.88rem;line-height:1.5}}
@media(prefers-reduced-motion:reduce){.ifh *{transition-duration:.01s!important;animation:none!important}.ifh .fo{opacity:1;filter:none;transform:none}.ifh .mq{overflow-x:auto}}
`;

const DIVS = [
  ["Influserv Social", "Influencer marketing and digital media: news, reels and a showcase of every brand campaign across Instagram, Facebook and YouTube.", IM.c, ["Influencer marketing", "Reels", "Campaign portfolio"], "/social", "Explore influencer marketing", "Influserv Social: influencer marketing and digital media"],
  ["Influserv Talents", "Exclusive, long-term artist management for models, actors, influencers and creators, from personal branding to brand endorsements.", IM.d, ["Personal branding", "Brand endorsements", "Career growth"], "/talent", "Explore artist management", "Influserv Talents: modelling agency and artist management"],
  ["Talent Management", "A casting agency for brands, ad agencies and production houses: we source and book models, actors and influencers across India.", IM.k, ["Casting", "Model bookings", "Brand pitching"], "/talent-management", "Explore casting", "Talent Management: casting and talent booking agency"],
  ["Talent Academy", "A modelling academy with runway, pageant, acting, makeup and grooming classes. Build skills, confidence and a professional portfolio.", IM.i, ["Fashion modelling course", "Pageant training", "Acting"], "/academy", "Explore the academy", "Talent Academy: modelling academy and grooming classes"],
  ["Influserv Experiences", "Fashion show production, ad films, brand launch events and photoshoots, from first idea to final delivery.", IM.e, ["Fashion shows", "Ad films", "Brand activations"], "/experiences", "Explore events", "Influserv Experiences: fashion shows, ad films and brand events"],
  ["Influserv App", "Software web application for platform workflows, creator/brand operations, and digital tools.", IM.a, ["Web application", "Platform access", "Workflow tools"], "https://app.influserv.com/", "Launch software app", "Influserv App: software web application platform"],
];
// The journey: the glass card stops here in this order. Text comes from the SEO & Content document.
const STAGES = [
  { n: "Talent Academy", h: "Modelling academy & grooming classes", p: "Build skills, confidence and a professional portfolio. Learn how to become a model, actor or pageant contestant.", pts: "CURR", cta: "Enrol in a modelling course", href: "/academy", fine: "A course does not create an exclusive agreement or guarantee bookings. Selected participants may be introduced to opportunities through our talent divisions." },
  { n: "Influserv Talents", h: "Exclusive, long-term artist management", p: "For models, actors, influencers and creators, from personal branding to brand endorsements.", pts: ["Personal branding", "Brand endorsements", "Career growth"], cta: "Join our talent agency", href: "/talent" },
  { n: "Talent Management", h: "", p: "Our casting agency sources and books models, actors, influencers, artists and celebrities across India, from Kerala models to national names. Freelance and non-exclusive talent included.", pts: ["Casting", "Model bookings", "Brand pitching"], cta: "Hire models & influencers", href: "/talent-management" },
  { n: "Influserv Social", h: "Breaking news, fashion and influencer stories", p: "Real-time news from India and the world, plus fashion week coverage and campaigns with influencers in Kerala and across India.", pts: ["Instagram", "Facebook", "YouTube"], cta: "Follow Influserv Social", href: "/social" },
  { n: "Influserv Experiences" },
];
const LEN = 6.6; // length of the journey in screens: 5 stops, then 1.6 for the event photos
// the ribbon at each stop: shape, brightness, sideways position
const RIB = [[4, 0.8, 0], [6, 1, 0.46], [4, 1.1, -0.46], [1, 1.5, 0.44], [6, 1, -0.44], [6, 0, 0]];

const DOORS = [
  ["I'm a brand.", "Influencer campaigns, casting, events, ad films.", IM.e, "Share a brief and we run your influencer or celebrity campaign end to end: concept, casting, production and delivery.", "Start a campaign", "/contact"],
  ["I'm a creator or model.", "Talent management or bookings.", IM.b, "Sign with Influserv Talents for long-term talent management, or get booked for single assignments through our casting team.", "Join our talent agency", "/talent"],
  ["I want to become a model.", "Modelling and grooming classes.", IM.i, "Learn runway, pageant, acting, makeup and portfolio skills on a fashion modelling course at the Talent Academy. Bookings are not guaranteed.", "Join the modelling academy", "/academy"],
];
const POSTS = [["Breaking", "Live updates from across India.", IM.c], ["Fashion week", "Fashion week backstage and runway, as it happens.", IM.e], ["Creator collab", "A new influencer campaign with our creators.", IM.b], ["Brand film", "Behind the scenes of an ad film shoot.", IM.h], ["Launch day", "A brand launch event, live.", IM.d]];
// [CONFIRM] Replace these 8 with the real roster (name, category, photo, profile slug) and only people who agreed to be listed.
const CRE = [["Alex Carter", "Fashion Icon", IM.hero, "alex-carter"], ["Zoya Siddiqui", "Modest Fashion", IM.k, "zoya-siddiqui"], ["Meera Krishnan", "Beauty & Skincare", IM.b, "meera-krishnan"], ["Rohan Nair", "Tech & Gadgets", IM.f, "rohan-nair"], ["Vikram Rao", "Finance & Career", IM.j, "vikram-rao"], ["Ananya Sharma", "Dance & Reels", IM.i, "ananya-sharma"], ["Kabir Verma", "Lifestyle & Comedy", IM.g, "kabir-verma"], ["Arjun Menon", "Automobile & Bikes", IM.h, "arjun-menon"]];
const CURR = ["Runway & ramp walk classes", "Pageant training", "Acting & camera classes", "Hair & makeup", "Photography", "Grooming, personality & etiquette", "Model portfolio & test shoots", "Audition prep"];
const ROLES_R = [["model", IM.hero], ["actor", IM.g], ["influencer", IM.b], ["artist", IM.i], ["host", IM.f], ["celebrity", IM.d]];
const XP = [
  ["Fashion shows", "Fashion show organisers: concept, production and management for fashion events and fashion week.", IM.e, ["Runway", "Production", "Fashion week"], "Fashion show runway, Influserv Experiences"],
  ["Ad films", "Ad film production: advertising campaigns, ad films and branded content.", IM.h, ["Ad films", "Branded content"], "Ad film shoot, Influserv Experiences"],
  ["Brand launches", "Brand launch events, experiential marketing and on-ground brand activations, in Kochi and across India.", IM.d, ["Launch events", "Activations"], "Brand launch event, Influserv Experiences"],
  ["Celebrity campaigns", "Celebrity endorsements and model- and influencer-led campaigns matched to your audience.", IM.b, ["Celebrities", "Models", "Influencers"], "Celebrity campaign shoot, Influserv Experiences"],
  ["Photoshoots", "Fashion photoshoots, lifestyle and commercial shoots, with creative direction and production planning.", IM.k, ["Fashion", "Lifestyle", "Commercial"], "Fashion photoshoot, Influserv Experiences"],
];
// Logos from your site. If an image fails to load, the brand name shows instead.
// NOTE: two file names were cut off in what you sent (Peter England, Viviana Mall). Put the full file names.
const L = "/videos/logos/";
const BRANDS = [
  ["Amukti", "828c35e3-7d5d-46f0-b81f-ca6e1a071600_AMUKTI.jpg"], ["Brio", "14012020053719409_brio.png"], ["Caprese", "Caprese-Logo-Horizontal_1509x.webp"],
  ["De Moza", "De-Moza-Logo.png"], ["DHM", "DHM_Composite_Color.png"], ["GICW", "GICW (1) (1).jpg"], ["HiLite Mall", "HiLiteMall-Calicut-Logo (1).jpg"],
  ["Joyalukkas", "JOY_ALUKKAS (1).png"], ["LuLu Celebrate", "Lulu-celebrate (1).jpg"], ["LuLu Fashion Week", "lulu-fashion-week (1) (1).png"],
  ["Malabar Gold", "malabarloogooo.jpg"], ["American Tourister", "New-AT-Logo-with-red-patch-scaled.jpg"], ["NSE", "NSE_EQ_INE611L01021.png"],
  ["Peter England", "peter-england-logo-png_seeklogo-...png"], ["Viviana Mall", "Ruff-Viviana-Mall-Thane-Mumbai.w...png"], ["Safari", "Safari-1920-x1080-px.jpg"], ["Times of India", "TIMES OF INDIA (1).png"],
].map(([n, f]) => [n, encodeURI(L + f)]);

// ---------- SEO (from the SEO & Content document, section 1: Homepage) ----------
const DOMAIN = "https://www.yourdomain.in"; // [CONFIRM] final domain, no trailing slash
const BUSINESS = { phone: "", street: "", pin: "", hours: "" }; // [CONFIRM] fill in. Empty values are left out of the schema.
const SOCIAL_URLS = []; // [CONFIRM] Instagram, Facebook, YouTube, LinkedIn URLs
const SEO = {
  title: "Talent Management & Modelling Agency in Kerala | Influserv",
  description: "Talent management, modelling and influencer marketing agency in Kerala, India. We manage models and creators, book talent, train and run campaigns.",
};
const FAQ = [
  ["What does Influserv Collective do?", "Influserv Collective is a talent management and influencer marketing agency based in Kochi, Kerala. It manages and books models, actors and creators, runs a modelling academy, and produces influencer campaigns, fashion shows, ad films and brand events across India."],
  ["Is Influserv a modelling agency?", "Yes. Influserv Talents gives models, actors and influencers exclusive long-term management, and Talent Management books freelance models for single jobs. Both work with brands across Kerala and India."],
  ["How can brands hire models or influencers through Influserv?", "Send a brief through the contact page or WhatsApp with your dates, budget and the talent you need. Our casting team sends a shortlist, arranges auditions or look-tests if needed, and handles the booking."],
  ["Does Influserv offer modelling classes in Kochi?", "Yes. The Influserv Talent Academy runs fashion modelling and grooming classes covering runway, pageant, acting, makeup and portfolio shoots. Courses build skills and a portfolio but do not guarantee bookings."],
];
// sets the page title, description, canonical, share tags and schema. If you later use the <Seo> component from the document, delete this.
function useSeo() {
  useEffect(() => {
    document.documentElement.lang = "en-IN";
    document.title = SEO.title;
    const put = (sel, tag, attrs) => { let n = document.head.querySelector(sel); if (!n) { n = document.createElement(tag); document.head.appendChild(n); } Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    put('meta[name="description"]', "meta", { name: "description", content: SEO.description });
    put('link[rel="canonical"]', "link", { rel: "canonical", href: DOMAIN + "/" });
    [["og:type", "website"], ["og:site_name", "Influserv Collective"], ["og:title", SEO.title], ["og:description", SEO.description], ["og:url", DOMAIN + "/"], ["og:image", DOMAIN + "/og/home.jpg"], ["og:locale", "en_IN"]].forEach(([p, c]) => put(`meta[property="${p}"]`, "meta", { property: p, content: c }));
    put('meta[name="twitter:card"]', "meta", { name: "twitter:card", content: "summary_large_image" });
    const ctx = "https://schema.org", id = DOMAIN + "/#org";
    const data = [
      { "@context": ctx, "@type": "Organization", "@id": id, name: "Influserv Collective", legalName: "Influserv Social Ventures Private Limited", url: DOMAIN + "/", logo: DOMAIN + "/logo.png", description: "Talent management, modelling and influencer marketing agency in Kerala, India, with five divisions: Influserv Social, Influserv Talents, Talent Management, Talent Academy and Influserv Experiences.", areaServed: ["Kerala", "India"], ...(SOCIAL_URLS.length ? { sameAs: SOCIAL_URLS } : {}) },
      { "@context": ctx, "@type": "WebSite", name: "Influserv Collective", url: DOMAIN + "/", publisher: { "@id": id } },
      { "@context": ctx, "@type": "EntertainmentBusiness", name: "Influserv Collective", parentOrganization: { "@id": id }, url: DOMAIN + "/", image: DOMAIN + "/og/default.jpg", areaServed: ["Kerala", "India"], address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN", ...(BUSINESS.street ? { streetAddress: BUSINESS.street } : {}), ...(BUSINESS.pin ? { postalCode: BUSINESS.pin } : {}) }, ...(BUSINESS.phone ? { telephone: BUSINESS.phone } : {}), ...(BUSINESS.hours ? { openingHours: BUSINESS.hours } : {}) },
      { "@context": ctx, "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ];
    const nodes = data.map((o, i) => { const n = put(`script[data-ld="home-${i}"]`, "script", { type: "application/ld+json", "data-ld": "home-" + i }); n.textContent = JSON.stringify(o); return n; });
    return () => nodes.forEach((n) => n.remove());
  }, []);
}

// ---------- The ribbon: fine pink and purple threads that change shape from section to section ----------
// Shapes: 0 silk wave, 1 tunnel, 2 ring, 3 curtain, 4 twist, 5 low wave, 6 halo.
// A section picks one with data-k, its brightness with data-g and its sideways position with data-x. The journey uses RIB below.
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const VERT = `
attribute vec3 a; uniform float T,A,M,K0,K1,G,X; uniform vec2 P; uniform vec3 C0,C1; varying vec4 v;
vec2 shape(float k,float s,float t){
  float c=s-.5;
  if(k<.5){float w=t*4.2+T*.18;return vec2(mix(-1.3,1.3,t)*A+c*.5*sin(w),.42*sin(t*3.6-T*.13+.5)-.12+c*(.22+.72*cos(w+s*1.5))+.05*sin(s*9.+t*7.+T*.4));}
  if(k<1.5){float g=s*6.2832+t*1.7+T*.06,r=exp(mix(-2.4,1.1,t));return vec2(cos(g)*r*A*.75,sin(g)*r);}
  if(k<2.5){float g=t*6.2832+T*.07,r=.74+c*.46*sin(g*2.+T*.25+s*1.4)+c*.08;return vec2(cos(g)*r*max(A*.78,.72),sin(g)*r);}
  if(k<3.5){return vec2(c*2.3*A+.07*sin(t*5.+s*16.+T*.3),mix(-1.1,1.1,t));}
  if(k<4.5){float g=t*5.+T*.22;return vec2(c*1.15*cos(g+s*1.4)+.3*sin(t*2.6+T*.12),mix(1.15,-1.15,t)+c*.25*sin(g));}
  if(k>5.5){float g=t*6.2832+T*.07,r=.8+c*.34*sin(g*2.+T*.25+s*1.4)+c*.06;return vec2(cos(g)*r,sin(g)*r);}
  return vec2(mix(-1.2,1.2,t)*A,-.72+c*.55*cos(t*3.+T*.12+s*1.4)+.14*sin(t*5.+T*.18));
}
void main(){
  float s=a.x,t=a.y,r=a.z,m=smoothstep(r*.45,r*.45+.55,M);
  vec2 p=mix(shape(K0,s,t),shape(K1,s,t),m)+P*(.03+.07*s);
  p.x+=X*A;
  gl_Position=vec4(p.x/A,p.y,0.,1.);
  float e=smoothstep(0.,.16,t)*smoothstep(1.,.84,t);
  float ring=mix((K0>1.5&&K0<2.5)||K0>5.5?1.:0.,(K1>1.5&&K1<2.5)||K1>5.5?1.:0.,m);
  float spark=pow(max(0.,sin(t*5.-T*.5+r*6.2832)),24.);
  vec3 c=mix(C0,C1,clamp(s*.75+.35*sin(t*6.2832+T*.2)+.12,0.,1.));
  float l=mix(e,1.,ring)*G*mix(1.,mix(.2,1.,smoothstep(-.35*A,.3*A,p.x)),mix(K0<.5?1.:0.,K1<.5?1.:0.,m))*(.15+.22*r+.55*spark);
  v=vec4(mix(c,vec3(1.),spark*.35)*l,l);
}`;
const FRAG = "precision mediump float; varying vec4 v; void main(){ gl_FragColor=v; }";
function makeRibbon(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, powerPreference: "low-power" });
  if (!gl) return null; // very old device: the page simply stays black behind the glass
  const small = innerWidth < 900, S = small ? 90 : 170, N = 150;
  const pts = new Float32Array(S * N * 3), ix = new Uint16Array(S * (N - 1) * 2);
  let p = 0, q = 0;
  for (let s = 0; s < S; s++) {
    const r = (Math.sin(s * 127.1) * 43758.5453) % 1;
    for (let t = 0; t < N; t++) { pts[p++] = s / (S - 1); pts[p++] = t / (N - 1); pts[p++] = Math.abs(r); if (t) { ix[q++] = s * N + t - 1; ix[q++] = s * N + t; } }
  }
  const pr = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh); });
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
  const at = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 3, gl.FLOAT, false, 0, 0);
  const u = {}; ["T", "A", "M", "K0", "K1", "G", "X", "P", "C0", "C1"].forEach((n) => { u[n] = gl.getUniformLocation(pr, n); });
  gl.uniform3fv(u.C0, rgb(BRAND.pink)); gl.uniform3fv(u.C1, rgb(BRAND.purple));
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
  return (o) => {
    const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (o.G < 0.01) return;
    gl.uniform1f(u.T, o.T); gl.uniform1f(u.A, w / h); gl.uniform1f(u.M, o.M); gl.uniform1f(u.K0, o.K0); gl.uniform1f(u.K1, o.K1); gl.uniform1f(u.G, o.G); gl.uniform1f(u.X, o.X); gl.uniform2f(u.P, o.x, o.y);
    gl.drawElements(gl.LINES, ix.length, gl.UNSIGNED_SHORT, 0);
  };
}

const Arrow = ({ back }) => <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} /></svg>;

export default function InfluservHome() {
  const root = useRef(null), cv = useRef(null), ring = useRef({ i: 0, stop: false });
  const [sg, setSg] = useState(0), [ro, setRo] = useState(0), [xi, setXi] = useState(0), [who, setWho] = useState(0), [tab, setTab] = useState(0), [fq, setFq] = useState(0);
  useSeo();
  const turn = (d) => { ring.current.i += d; setWho((((ring.current.i % CRE.length) + CRE.length) % CRE.length)); };

  useEffect(() => {
    const el = root.current, q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t;
    const step = (v, rest) => { const f = Math.floor(v); return f + sm(cl((v - f - rest) / (1 - 2 * rest))); }; // moves, then rests at each stop
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.25 });
    qa(".fo").forEach((n) => io.observe(n));

    const draw = makeRibbon(cv.current), jr = q(".jr"), st = q(".jr .st"), op = q(".op"), slot = q(".slot"), card = q(".card"), path = q(".path"), ev = q(".ev"), feed = q(".fd");
    const layers = qa(".card .ly"), pts = qa(".pt"), gh = qa(".gh"), posts = qa(".po").map((n) => [...n.children].map((r) => [r, r.firstChild])), people = qa(".car a");
    const later = qa("[data-k]").map((n) => ({ n, v: [+n.dataset.k, +n.dataset.g, +(n.dataset.x || 0)] }));
    const ptr = { x: 0, y: 0, sx: 0, sy: 0 }, lens = { on: false, x: 0.5, y: 0.4, sx: 0.5, sy: 0.4 };
    let keys = [], W = 0, H = 0, spin = 0;

    // where the card is at each stop: x, y (from the centre), width, height, corner, frame, tilt
    const measure = () => {
      W = st.clientWidth; H = st.clientHeight;
      const a = slot.getBoundingClientRect(), b = st.getBoundingClientRect(), wide = W > 900;
      const z = H * (H < 700 ? 0.37 : 0.41), fit = wide ? 1 : 0.88; el.style.setProperty("--zone", z + "px");
      const first = [a.left - b.left + a.width / 2 - W / 2, a.top - b.top + a.height / 2 - H / 2, a.width * fit, a.height * fit, wide ? 30 : 22, wide ? 10 : 7, wide ? -3 : -2];
      const at = (x, h, r, c, tilt) => wide ? [x * W, -0.015 * H, Math.min(h * r, 0.4) * H, h * H, c, 11, tilt] : [0, -0.5 * H + 74 + (z - 74) / 2, (z - 74) * Math.min(r + 0.06, 0.78), z - 74, c * 0.66, 7, tilt * 0.6];
      keys = [first, at(0.235, 0.7, 0.8, 34, 3), at(-0.235, 0.7, 0.74, 34, -3), at(0.22, 0.56, 0.74, 32, 0), at(-0.235, 0.77, 0.49, 50, -4), [0, 0, W + 2, H + 2, 0, 0, 0]];
    };

    const journey = (p) => {
      const t = p * LEN, u = step(Math.min(t, 5), 0.24), a = Math.min(4, Math.floor(u)), f = u - a, k = keys[a].map((v, i) => mix(v, keys[a + 1][i], f));
      const turning = a >= 1 && a <= 3 ? (f < 0.5 ? f : f - 1) * 180 : 0, flat = 1 - cl(u - 4);
      card.style.width = k[2] + "px"; card.style.height = k[3] + "px"; card.style.borderRadius = k[4] + "px";
      card.style.setProperty("--fr", k[5] + "px"); card.style.setProperty("--cr", k[4] + "px");
      card.style.transform = `translate(-50%,-50%) translate(${k[0]}px,${k[1]}px) rotateY(${turning + ptr.sx * 9 * flat}deg) rotateX(${-ptr.sy * 7 * flat}deg) rotate(${k[6]}deg)`;
      // what is inside the card
      const now = u < 2.5 ? 0 : u < 3.5 ? 1 : 2;
      layers.forEach((l, i) => { l.style.opacity = i === 3 ? cl((u - 4.04) * 5) : i === now ? 1 : 0; });
      const diag = Math.hypot(k[2], k[3]);
      card.style.setProperty("--lr", (u < 1 ? mix(0.15, 0.24, u) : mix(0.24, 1.1, cl((u - 1) * 2.2))) * diag + "px");
      card.querySelector(".nm").style.opacity = u > 1.5 ? 1 : 0;
      feed.style.transform = `translateY(${-cl((t - 3.7) / 1) * Math.max(0, feed.scrollHeight - k[3])}px)`;
      // cards that fan out behind it at casting
      const fan = sm(cl(1 - Math.abs(u - 3) * 2.2)), wide = W > 900;
      gh.forEach((g, i) => {
        const s = [-2, -1, 1, 2][i];
        g.style.width = k[2] * 0.9 + "px"; g.style.height = k[3] * 0.9 + "px"; g.style.opacity = cl(fan * 3); g.style.visibility = fan ? "visible" : "hidden"; g.style.zIndex = 3 - Math.abs(s);
        g.style.transform = `translate(-50%,-50%) translate(${k[0] + s * k[2] * (wide ? 0.4 : 0.44) * fan}px,${k[1] + Math.abs(s) * k[3] * 0.05 * fan}px) rotate(${s * 8 * fan}deg)`;
      });
      // words
      const o0 = cl(1 - u * 2.6); op.style.opacity = o0; op.style.filter = o0 < 1 ? `blur(${(1 - o0) * 16}px)` : "none"; op.style.visibility = o0 ? "visible" : "hidden";
      pts.forEach((n, i) => { const d = Math.abs(u - i - 1), o = cl(1 - d * 2.5); n.style.opacity = o; n.style.filter = o < 1 ? `blur(${(1 - o) * 16}px)` : "none"; n.style.pointerEvents = o > 0.6 ? "" : "none"; n.style.visibility = o ? "visible" : "hidden"; });
      const oe = cl((u - 4.75) * 4); ev.style.opacity = oe; ev.style.visibility = oe ? "visible" : "hidden";
      path.style.opacity = Math.min(cl((u - 0.5) * 3), cl((4.6 - u) * 3)); path.style.visibility = path.style.opacity > 0 ? "visible" : "hidden"; path.style.setProperty("--go", cl((u - 0.5) / 5));
      setSg(Math.round(u));
      // event photos
      const P = step(cl((t - 5.15) / (LEN - 5.3)) * (XP.length - 1), 0.2);
      posts.forEach((ribs, i) => ribs.forEach(([r, inner], n) => {
        const m = i ? sm(cl((P - i + 1) * 1.7 - n * 0.1)) : 1;
        r.style.transform = `translateY(${(1 - m) * 100}%)`; inner.style.transform = `translate(${(1 - m) * (n % 2 ? 60 : -60)}px,${-(1 - m) * 100}%)`; r.style.setProperty("--f", 1 - m);
      }));
      setXi(Math.round(P));
      return [a, f];
    };

    const spinRing = () => {
      const gap = 6.2832 / people.length, R = Math.min(W * (W > 900 ? 0.36 : 0.62), 560);
      people.forEach((n, i) => {
        const g = (i - spin) * gap, z = Math.cos(g), far = (1 - z) / 2;
        n.style.transform = `translateX(${Math.sin(g) * R}px) rotateY(${-Math.sin(g) * 42}deg) scale(${1 - far * 0.52})`;
        n.style.zIndex = Math.round(z * 50) + 50; n.style.filter = far > 0.01 ? `blur(${far * 9}px) brightness(${1 - far * 0.65})` : "none";
      });
    };

    let raf = 0, last = 0, dirty = true, flow = scrollY, pos = -1, leg = [0, 0], t0 = performance.now();
    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const k = calm ? 1 : 1 - Math.exp(-dt * 9), vh = innerHeight, box = el.getBoundingClientRect(), s = calm ? 0 : (now - t0) / 1000;
      if (box.bottom > 0 && box.top < vh) {
        if (dirty) measure();
        if (!calm) { ptr.sx += (ptr.x - ptr.sx) * k * 0.5; ptr.sy += (ptr.y - ptr.sy) * k * 0.5; }
        const r = jr.getBoundingClientRect(), to = cl(-r.top / Math.max(1, r.height - H)), seen = r.bottom > 0;
        if (seen || dirty || pos !== to) { pos = pos < 0 || !seen || Math.abs(to - pos) < 0.00005 ? to : mix(pos, to, k); leg = journey(pos); }
        if (seen && pos * LEN < 2) { // the clear circle drifts until you move over the card
          const tx = lens.on ? lens.x : 0.5 + 0.2 * Math.sin(s * 0.7), ty = lens.on ? lens.y : 0.42 + 0.16 * Math.sin(s * 0.5 + 1);
          lens.sx = mix(lens.sx, tx, k); lens.sy = mix(lens.sy, ty, k); const c = layers[0];
          c.style.setProperty("--sx", lens.sx * c.clientWidth + "px"); c.style.setProperty("--sy", lens.sy * c.clientHeight + "px");
        }
        const i = ring.current.i; if (dirty || Math.abs(spin - i) > 0.0005) { spin = Math.abs(spin - i) < 0.001 || calm ? i : mix(spin, i, k * 0.6); spinRing(); }
        dirty = false;
        if (draw) {
          let a = RIB[leg[0]], b = RIB[leg[0] + 1], m = leg[1];
          later.forEach((l, n) => { const top = l.n.getBoundingClientRect().top; if (top < vh) { a = n ? later[n - 1].v : RIB[5]; b = l.v; m = cl(1 - top / vh); } });
          flow = mix(flow, scrollY, k); const big = W > 900;
          draw({ T: s + flow * 0.0022 + 4, K0: a[0], K1: b[0], M: m, G: mix(a[1], b[1], m) * (big ? 1 : 0.65), X: big ? mix(a[2], b[2], m) : 0, x: ptr.sx, y: -ptr.sy });
        }
      }
      if (!calm) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const resize = () => { dirty = true; wake(); };
    const move = (e) => {
      if (e.pointerType === "touch") return;
      ptr.x = (e.clientX / innerWidth) * 2 - 1; ptr.y = (e.clientY / innerHeight) * 2 - 1;
      const g = e.target.closest(".gl"); // light on the glass follows the cursor
      if (g) { const r = g.getBoundingClientRect(); g.style.setProperty("--gx", e.clientX - r.left + "px"); g.style.setProperty("--gy", e.clientY - r.top + "px"); }
      lens.on = g === card; if (lens.on) { const r = card.getBoundingClientRect(); lens.x = cl((e.clientX - r.left) / r.width); lens.y = cl((e.clientY - r.top) / r.height); }
    };
    const click = (e) => { const b = e.target.closest("[data-go]"); if (b) scrollTo({ top: jr.getBoundingClientRect().top + scrollY + (b.dataset.go / LEN) * (jr.offsetHeight - H), behavior: calm ? "auto" : "smooth" }); };

    // the ring of people: drag, or leave it and it moves on by itself
    const car = q(".car"); let sx = null, dragged = false;
    const dn = (e) => { sx = e.clientX; dragged = false; }, mv = (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 70) { turn(e.clientX < sx ? 1 : -1); wake(); sx = e.clientX; dragged = true; } }, up = () => { sx = null; };
    const pick = (e) => {
      const a = e.target.closest("a"); if (!a) return;
      const n = people.length, d = ((((people.indexOf(a) - ring.current.i) % n) + n + n / 2) % n) - n / 2;
      if (dragged || (d && e.detail)) e.preventDefault(); if (!dragged && d) { turn(d); wake(); }
    };
    const foc = (e) => { const n = people.length, i = people.indexOf(e.target); if (i >= 0 && e.target.matches(":focus-visible")) { turn(((((i - ring.current.i) % n) + n + n / 2) % n) - n / 2); wake(); } };
    const ppl = q(".ppl"), hold = () => { ring.current.stop = true; }, free = () => { ring.current.stop = !!ppl.querySelector(":focus-visible"); }, tabbed = (e) => { if (e.target.matches(":focus-visible")) hold(); };
    const auto = calm ? 0 : setInterval(() => { const r = car.getBoundingClientRect(); if (!ring.current.stop && !document.hidden && r.top < innerHeight && r.bottom > 0) turn(1); }, 3200);
    const roll = calm ? 0 : setInterval(() => setRo((v) => (v + 1) % ROLES_R.length), 1900);

    measure(); wake();
    const on = [[window, "scroll", wake], [window, "resize", resize], [window, "pointerup", up], [el, "pointermove", move], [el, "click", click], [car, "pointerdown", dn], [window, "pointermove", mv], [car, "click", pick], [car, "focusin", foc], [car, "dragstart", (e) => e.preventDefault()], [ppl, "pointerenter", hold], [ppl, "pointerleave", free], [ppl, "focusin", tabbed], [ppl, "focusout", free]];
    on.forEach(([n, t, fn]) => n.addEventListener(t, fn, { passive: t === "scroll" }));
    if (document.fonts) document.fonts.ready.then(resize);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearInterval(auto); clearInterval(roll); on.forEach(([n, t, fn]) => n.removeEventListener(t, fn)); };
  }, []);

  const role = ROLES_R[ro][0], app = DIVS.find((d) => d[0] === "Influserv App"), half = Math.ceil(BRANDS.length / 2);
  const noLogo = (e) => { e.currentTarget.style.display = "none"; e.currentTarget.nextElementSibling.style.display = "block"; };

  return (
    <div className="ifh" ref={root} style={{ "--pk": BRAND.pink, "--pu": BRAND.purple }}>
      <style>{CSS}</style>
      <div className="bg" aria-hidden="true"><canvas ref={cv} /></div>
      <main>
        {/* THE JOURNEY: opening and five divisions, with one glass card all the way */}
        <section className="pin jr" id="divisions">
          <div className="st">
            <div className="op">
              <h1>Talent Management, Modelling &amp; Influencer Marketing Agency in India</h1>
              <p className="disp"><span className="a">Where creators grow into </span><i className="slot" aria-hidden="true" /><span className="b">names everyone knows.</span></p>
              <div className="ft">
                <p>Influserv Collective is a talent management and influencer marketing agency connecting brands with models, actors, creators and artists across India and Kerala. We train talent at our modelling academy, manage and book it, and run the campaigns, fashion shows and ad films that get it seen.</p>
                <div className="row"><a href="/contact" className="btn">Hire talent for your brand</a><a href="/creators" className="btn o">Meet our models &amp; creators</a></div>
              </div>
            </div>

            {ROLES_R.slice(1, 5).map(([r, im]) => <div className="gl gh" key={r} aria-hidden="true"><img src={U(im, 500)} alt="" /></div>)}
            <div className="gl card" aria-hidden="true"><div className="in2">
              <div className="ly"><img className="fill fz" src={U(IM.hero, 900)} alt="" /><div className="tint" /><img className="fill clr" src={U(IM.hero, 900)} alt="" /><div className="rg" /><div className="tag nm"><b>{CRE[0][0]}</b>{CRE[0][1]}</div></div>
              <div className="ly">{ROLES_R.map(([r, im], i) => <img key={r} className={"fill fd0" + (ro === i ? " on" : "")} src={U(im, 900)} alt="" />)}<div className="tag"><b>{role}</b></div></div>
              <div className="ly"><div className="top">influserv.social</div><div className="fd">{[["Creator collab", "A new influencer campaign with our creators.", IM.hero], ...POSTS.filter((p) => p[0] !== "Creator collab")].map(([t, c, im]) => <div className="pst" key={t}><img src={U(im, 600)} alt="" /><b>{t}</b><p>{c}</p></div>)}</div></div>
              <div className="ly">{XP.map(([t, , im], i) => <div className="po" key={t}>{Array.from({ length: 8 }, (_, k) => <div className="rb" key={k} style={{ left: k * 12.5 + "%", transform: i ? "translateY(100%)" : undefined }}><i><img src={U(im, 1600)} alt="" style={{ left: -k * 100 + "%" }} /></i></div>)}</div>)}</div>
            </div></div>

            {STAGES.slice(0, 4).map((s, i) => (
              <div className={"pt " + (i % 2 ? "r" : "l")} key={s.n}>
                <p className="n">{s.n}</p>
                {s.h ? <h2>{s.h}</h2> : <h2><span className="sr">Need a model, actor, influencer, artist, host or celebrity for your next project?</span><span aria-hidden="true">Need {/^[aeiou]/.test(role) ? "an" : "a"} <em>{role}</em> for your next project?</span></h2>}
                <p className="p">{s.p}</p>
                <ul className={s.pts === "CURR" ? "two" : ""}>{(s.pts === "CURR" ? CURR : s.pts).map((x) => <li key={x}>{x}</li>)}</ul>
                <a className="btn" href={s.href}>{s.cta}</a>
                {s.fine && <p className="fine">{s.fine}</p>}
              </div>
            ))}
            <div className="gl ev">
              <h2 className="n" style={{ font: "700 1rem/1.4 'Plus Jakarta Sans',sans-serif", letterSpacing: 0 }}>Influserv Experiences: fashion shows, ad films &amp; events</h2>
              {XP.map(([t, d], i) => <div className={"tt" + (xi === i ? " on" : "")} key={t}><h3>{t}</h3><p>{d}</p></div>)}
              <a className="btn" href="/experiences">Explore Influserv Experiences</a>
            </div>
            <nav className="path" aria-label="Five divisions of one talent management agency"><div className="ln"><i /></div><div>{STAGES.map((s, i) => <button type="button" key={s.n} data-go={i + 1} className={sg === i + 1 ? "on" : ""} aria-current={sg === i + 1}>{s.n}</button>)}</div></nav>
          </div>
        </section>

        {/* PEOPLE */}
        <section className="sec ppl" id="creators" data-k="5" data-g="1">
          <h2 className="fo" style={{ transformOrigin: "50%" }}>Our models &amp; influencers</h2>
          <p className="sub">Meet the fashion, beauty, lifestyle and tech influencers we represent.</p>
          <div className="car">{CRE.map(([n, t, im, slug]) => <a className="gl" key={slug} href={`/creators/${slug}`} aria-label={`${n}, ${t}. View profile`}><img src={U(im, 800)} alt="" loading="lazy" /></a>)}</div>
          <div className="who">
            <button type="button" className="gl" onClick={() => turn(-1)} aria-label="Previous person"><Arrow back /></button>
            <p><b>{CRE[who][0]}</b><span>{CRE[who][1]}</span></p>
            <button type="button" className="gl" onClick={() => turn(1)} aria-label="Next person"><Arrow /></button>
          </div>
          <a className="btn" href="/creators">See all our models &amp; influencers</a>
        </section>

        {/* BRANDS: the logos move by themselves. Change the seconds in --sp to make them faster or slower */}
        <section className="sec brd" id="brands" data-k="0" data-g=".9">
          <h2 className="fo">{BRANDS.length} brands we've worked with</h2>
          <p className="sub">Influencer, celebrity and event campaigns for leading Indian brands.</p>
          <div className="gl belt">{[BRANDS.slice(0, half), BRANDS.slice(half)].map((row, r) => (
            <div className={"mq" + (r ? " b" : "")} key={r} style={{ "--sp": r ? "44s" : "38s" }}>{[0, 1, 2].map((c) => (
              <ul key={c} aria-hidden={c > 0}>{row.map(([n, src]) => <li className="lg" key={n}><img src={src} alt={c ? "" : n + " logo"} onError={noLogo} /><span>{n}</span></li>)}</ul>
            ))}</div>
          ))}</div>
          <div className="gl app"><div><h3>{app[0]}</h3><p>{app[1]}</p></div><a className="btn o" href={app[4]} target="_blank" rel="noopener noreferrer">{app[5]}</a></div>
        </section>

        {/* FAQ */}
        <section className="sec faq" id="faq" data-k="2" data-g=".85" data-x=".36">
          <h2 className="fo">Frequently asked questions</h2>
          <div className="gl">{FAQ.map(([q, a], k) => (
            <div className={"q" + (fq === k ? " o" : "")} key={q}>
              <h3><button type="button" aria-expanded={fq === k} onClick={() => setFq(fq === k ? -1 : k)}>{q}<i aria-hidden="true" /></button></h3>
              <div className="qa"><div><p>{a}</p></div></div>
            </div>
          ))}</div>
        </section>

        {/* LAST STEP */}
        <section className="sec go" id="start" data-k="0" data-g="1">
          <h2 className="fo">Brand, creator or aspiring model?</h2>
          <div className="gl tabs" role="tablist" aria-label="Who are you?" style={{ "--i": tab }}><i aria-hidden="true" />{DOORS.map(([t], i) => <button type="button" role="tab" id={"who-" + i} aria-controls={"for-" + i} aria-selected={tab === i} key={t} onClick={() => setTab(i)}>{t.replace(/\.$/, "")}</button>)}</div>
          <div className="gl sheet">
            <div className="tx">{DOORS.map(([t, s, , d, cta, href], i) => <div className={tab === i ? "on" : ""} role="tabpanel" id={"for-" + i} aria-labelledby={"who-" + i} key={t}><h3>{s}</h3><p>{d}</p><a className="btn" href={href}>{cta}</a></div>)}</div>
            <div className="im">{DOORS.map(([t, , im], i) => <img key={t} className={"fill" + (tab === i ? " on" : "")} src={U(im, 1000)} alt="" loading="lazy" />)}</div>
          </div>
        </section>
      </main>
    </div>
  );
}