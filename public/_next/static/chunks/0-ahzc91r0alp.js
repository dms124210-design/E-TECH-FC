(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,42947,e=>{"use strict";var t=e.i(56420);let a={name:"snowflake",size:24,node:[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]]};a.node;let i=(0,t.default)(a);e.s(["Snowflake",0,i],42947)},90137,e=>{"use strict";var t=e.i(43476),a=e.i(14721),i=e.i(71645),n=e.i(17255),r=e.i(18566),s=e.i(48070),o=e.i(13565);function l({children:e,features:a,strict:n=!1}){let[,r]=(0,i.useState)(!d(a)),c=(0,i.useRef)(void 0);if(!d(a)){let{renderer:e,...t}=a;c.current=e,(0,o.loadFeatures)(t)}return(0,i.useEffect)(()=>{d(a)&&a().then(({renderer:e,...t})=>{(0,o.loadFeatures)(t),c.current=e,r(!0)})},[]),(0,t.jsx)(s.LazyContext.Provider,{value:{renderer:c.current,strict:n},children:e})}function d(e){return"function"==typeof e}var c=e.i(23070),p=e.i(8149);let x={renderer:e.i(54505).createDomVisualElement,...c.animations,...p.gestureAnimations};var g=e.i(7051);let h=(0,e.i(50745).createMotionComponentFactory)(),m=(0,g.createDOMMotionComponentProxy)(h);var f=e.i(88653),u=e.i(70703),b=e.i(84026),w=e.i(79432),y=e.i(68877),v=e.i(32781),j=e.i(64569);let k="/profile",N="ntech-login-next",z="ntech-login-pending",S="ntech-tech-json-v1",C=i.useLayoutEffect,M=null,E=null;function T(){return M?Promise.resolve(M):(E||(E=fetch("/tech-animation.json",{cache:"force-cache"}).then(e=>e.ok?e.text():null).then(e=>{if(!e)return null;let t=JSON.parse(e);M=t;try{e.length<4e6&&localStorage.setItem(S,e)}catch{}return t}).catch(()=>null).finally(()=>{E=null})),E)}function A(){let[e,t]=(0,i.useState)(null);return C(()=>{let e=function(){if(M)return M;try{let e=localStorage.getItem(S);if(e)return M=JSON.parse(e)}catch{}return null}();if(e)return void t(e);let a=!0;return T().then(e=>{a&&e&&t(e)}),()=>{a=!1}},[]),e}e.A(40364),T();let L=(0,u.default)(()=>e.A(33543),{loadableGenerated:{modules:[70905]},ssr:!1,loading:()=>null});function I(e,t){if(!e)return null;let a=e.trim();if(!a||a.length>2048)return null;if(/^https?:\/\//i.test(a))try{let e=new URL(a);if(!t||e.origin!==t)return null;a=e.pathname+e.search}catch{return null}if(!a.startsWith("/")||a.startsWith("//")||a.includes("\\")||/[\u0000-\u001F\u007F]/.test(a))return null;try{let e=new URL(a,"http://localhost");if("http://localhost"!==e.origin||"/login"===e.pathname||e.pathname.startsWith("/login/"))return null;return e.pathname+e.search}catch{return null}}let R=(0,i.memo)(function(){return(0,t.jsxs)("svg",{viewBox:"0 0 24 24",width:"20",height:"20",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[(0,t.jsx)("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",fill:"#4285F4"}),(0,t.jsx)("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),(0,t.jsx)("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),(0,t.jsx)("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]})}),F={hidden:{opacity:0},visible:{opacity:1,transition:{staggerChildren:.08,delayChildren:.1}}},O={hidden:{opacity:0,y:15},visible:{opacity:1,y:0,transition:{type:"spring",stiffness:400,damping:30}}},P={hidden:{opacity:0,x:-40},visible:{opacity:1,x:0,transition:{duration:.7,ease:[.22,1,.36,1]}}},G={initial:{opacity:0},animate:{opacity:1},exit:{opacity:0}},U=(0,i.memo)(function(){return(0,t.jsx)("div",{className:"nl-logo-bg","aria-hidden":"true",children:(0,t.jsx)("img",{src:"/logo.png",alt:"",decoding:"async",draggable:!1})})}),H=(0,i.memo)(function(){return(0,t.jsx)(m.div,{className:"brand-panel",variants:P,initial:"hidden",animate:"visible",children:(0,t.jsxs)("div",{className:"brand-content-inner",children:[(0,t.jsxs)("div",{className:"brand-badge",children:[(0,t.jsx)(j.Zap,{size:14,className:"badge-icon"}),(0,t.jsxs)("span",{children:["E TECH ",(0,t.jsx)("b",{children:"OFC"})]})]}),(0,t.jsxs)("h1",{children:["Unlock Your ",(0,t.jsx)("br",{}),"Business Potential ",(0,t.jsx)("br",{}),(0,t.jsx)("span",{className:"text-gradient",children:"With Enterprise Tools."})]}),(0,t.jsx)("p",{children:"Access your professional customer engagement platform. Manage resources, scale your outreach, and control your communication effortlessly."}),(0,t.jsxs)("div",{className:"feature-list",children:[(0,t.jsxs)("div",{className:"feature-item",children:[(0,t.jsx)("div",{className:"icon-box",children:(0,t.jsx)(b.ShieldCheck,{size:18})}),(0,t.jsx)("span",{children:"Enterprise-Grade Security"})]}),(0,t.jsxs)("div",{className:"feature-item",children:[(0,t.jsx)("div",{className:"icon-box",children:(0,t.jsx)(w.Activity,{size:18})}),(0,t.jsx)("span",{children:"Lightning Fast Execution"})]})]})]})})}),Z=(0,i.memo)(function(){let e=A();return(0,t.jsxs)(m.div,{className:"hero-lottie-container",variants:O,children:[(0,t.jsx)("div",{className:"lottie-glow-bg"}),(0,t.jsx)("div",{className:"lottie-wrapper",children:e?(0,t.jsx)(L,{animationData:e,loop:!0,autoplay:!0,rendererSettings:{preserveAspectRatio:"xMidYMid meet",progressiveLoad:!0},style:{width:"100%",height:"100%"}}):(0,t.jsx)("div",{className:"lottie-fallback"})})]})}),W=(0,i.memo)(function(){return(0,t.jsxs)(m.div,{className:"trust-footer",variants:O,children:[(0,t.jsxs)("div",{className:"trust-item",children:[(0,t.jsx)(b.ShieldCheck,{size:13})," ",(0,t.jsx)("span",{children:"End-to-End Secure"})]}),(0,t.jsx)("div",{className:"trust-dot"}),(0,t.jsxs)("div",{className:"trust-item",children:[(0,t.jsx)(w.Activity,{size:13})," ",(0,t.jsx)("span",{children:"Zero Log Policy"})]})]})});function B({name:e,onDone:a}){let[n,r]=(0,i.useState)(!1),s=A(),o=(0,i.useRef)(a);return o.current=a,(0,i.useEffect)(()=>{let e=setTimeout(()=>r(!0),7500),t=setTimeout(()=>o.current(),8200);return()=>{clearTimeout(e),clearTimeout(t)}},[]),(0,t.jsxs)("div",{className:n?"nw-overlay nw-leave":"nw-overlay",role:"status","aria-live":"polite",onClick:()=>{r(!0),setTimeout(()=>o.current(),450)},children:[(0,t.jsx)("div",{className:"nw-logo","aria-hidden":"true",children:(0,t.jsx)("img",{src:"/logo.png",alt:"",decoding:"async",draggable:!1})}),(0,t.jsxs)("div",{className:"nw-card",children:[(0,t.jsx)("div",{className:s?"nw-anim is-on":"nw-anim",children:s&&(0,t.jsx)(L,{animationData:s,loop:!0,autoplay:!0,rendererSettings:{preserveAspectRatio:"xMidYMid meet",progressiveLoad:!0},style:{width:"100%",height:"100%"}})}),(0,t.jsx)("p",{className:"nw-kicker",children:"Login successful"}),(0,t.jsxs)("h2",{className:"nw-name",children:["Welcome",e?", ":"",e&&(0,t.jsx)("span",{children:e})]}),(0,t.jsx)("p",{className:"nw-sub",children:"Taking you to your control center"}),(0,t.jsx)("div",{className:"nw-bar",children:(0,t.jsx)("span",{style:{animationDuration:"7500ms"}})})]}),(0,t.jsx)("style",{dangerouslySetInnerHTML:{__html:D}})]})}let D=`
.nw-overlay{
  position:fixed;inset:0;z-index:1000000;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:20px;cursor:pointer;overflow:hidden;contain:strict;
  background:radial-gradient(900px 520px at 50% 50%,rgba(255,30,45,.12),transparent 65%),#030303;
  color:#fff;font-family:system-ui,-apple-system,sans-serif;
  animation:nw-in .5s ease both;transition:opacity .6s ease,visibility .6s;
  will-change:opacity,visibility;
}
.nw-overlay.nw-leave{opacity:0;visibility:hidden}

.nw-logo{
  position:absolute;inset:0;display:flex;justify-content:center;align-items:flex-start;
  padding-top: 12vh; 
  pointer-events:none;z-index:0;
}
.nw-logo img{
  width:min(88vw,52vh,600px);height:auto;opacity:0;
  animation:nw-logo-in 1.8s .05s ease forwards;will-change:opacity,transform;
  -webkit-mask-image:radial-gradient(ellipse at 50% 50%,#000 40%,transparent 70%);
  mask-image:radial-gradient(ellipse at 50% 50%,#000 40%,transparent 70%);
  transform: translateZ(0);
}
@keyframes nw-logo-in{to{opacity:.15}}

.nw-card{
  position:relative;z-index:1;text-align:center;display:flex;flex-direction:column;align-items:center;
  width:100%;max-width:560px;
  margin-top: 26vh; /* Pushed down more to give the bigger Lottie room */
  animation:nw-rise .8s .1s cubic-bezier(.22,1,.36,1) both;
  will-change:opacity,transform;
}

.nw-anim{
  width:min(80vw,32vh,320px);height:min(80vw,32vh,320px); /* INCREASED SIZE */
  opacity:0;transition:opacity .6s ease;contain:layout paint;transform:translateZ(0);
  margin-bottom:20px; /* Slightly more space between Lottie and Text */
  will-change:opacity;
}
.nw-anim.is-on{opacity:1}

.nw-kicker{margin:4px 0 0;font-size:clamp(9px,2.6vh,11px);font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#4cff87}
.nw-name{margin:clamp(6px,1.6vh,12px) 0 0;font-size:clamp(28px,6.4vw,46px);font-weight:900;letter-spacing:-.03em;line-height:1.1}
.nw-name span{background:linear-gradient(110deg,#ff4d5e 20%,#ff9baa 80%);-webkit-background-clip:text;background-clip:text;color:transparent;word-break:break-word}
.nw-sub{margin:clamp(6px,1.6vh,12px) 0 0;font-size:clamp(12px,2.4vh,14px);color:rgba(255,255,255,.5)}
.nw-bar{margin-top:clamp(14px,3vh,26px);width:min(240px,70vw);height:3px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}
.nw-bar span{display:block;height:100%;width:100%;background:linear-gradient(90deg,#ff3344,#ff9baa);transform-origin:left;animation:nw-fill linear both;will-change:transform}

@keyframes nw-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes nw-in{from{opacity:0}to{opacity:1}}
@keyframes nw-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}

@media(min-width:960px){
  .nw-logo{padding-top: 10vh;}
  .nw-logo img{width:min(50vh,600px)}
  .nw-card{margin-top: 28vh;}
  .nw-anim{width:min(38vh,340px);height:min(38vh,340px)} /* BIGGER ON DESKTOP */
}

@media(max-height:650px){
  .nw-logo{padding-top: 8vh;}
  .nw-card{margin-top: 18vh;}
  .nw-logo img{width:min(60vh,420px)}
  .nw-anim{width:min(26vh,240px);height:min(26vh,240px)}
}

@media(prefers-reduced-motion:reduce){
  .nw-overlay,.nw-card,.nw-logo img{animation:none}
  .nw-logo img{opacity:.15}
  .nw-bar span{animation-duration:.01ms!important}
}
`;function Y(){let[e,a]=(0,i.useState)(!1),[s,o]=(0,i.useState)(null),d=(0,i.useRef)(!1),c=(0,r.useSearchParams)(),p=(0,r.usePathname)(),g=(0,r.useRouter)();(0,i.useEffect)(()=>{let e=!1;try{e="1"===sessionStorage.getItem(z)}catch{}if(!e)return;let t=k;try{t=I(sessionStorage.getItem(N))||k,sessionStorage.removeItem(z),sessionStorage.removeItem(N)}catch{}o({name:"",next:t}),fetch("/api/auth/session",{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>{let a=e?.user;a?.email?o(e=>({name:a.name||"E TECH User",next:e?.next??t})):o(null)}).catch(()=>o(null))},[]),(0,i.useEffect)(()=>{s?.next&&g.prefetch(s.next)},[s?.next,g]);let h=async()=>{if(d.current)return;d.current=!0;let e=(()=>{let e=window.location.origin,t=I(c.get("callbackUrl"),e);if(t)return t;if(p&&"/login"!==p&&!p.startsWith("/login/")){let t=c.toString(),a=I(p+(t?`?${t}`:""),e);if(a)return a}return k})(),t=e;try{sessionStorage.setItem(N,e),sessionStorage.setItem(z,"1"),t="/login"}catch{}try{a(!0),await (0,n.signIn)("google",{callbackUrl:t})}catch{d.current=!1,a(!1)}};return(0,t.jsx)(l,{features:x,strict:!0,children:(0,t.jsxs)("main",{className:"ntech-login-wrapper",children:[(0,t.jsx)(U,{}),(0,t.jsx)("div",{className:"login-bg-glow"}),(0,t.jsx)("div",{className:"login-bg-grid"}),(0,t.jsx)("div",{className:"bg-orb orb-one"}),(0,t.jsx)("div",{className:"bg-orb orb-two"}),(0,t.jsxs)("section",{className:"login-layout",children:[(0,t.jsx)(H,{}),(0,t.jsx)("div",{className:"login-card-wrapper",children:(0,t.jsxs)(m.div,{className:"login-card",variants:F,initial:"hidden",animate:"visible",children:[(0,t.jsx)("div",{className:"card-top-accent"}),(0,t.jsx)(Z,{}),(0,t.jsxs)(m.div,{className:"text-center card-body",variants:O,children:[(0,t.jsxs)("div",{className:"status-badge",children:[(0,t.jsx)("div",{className:"status-dot"}),(0,t.jsx)("span",{children:"SECURE PORTAL"})]}),(0,t.jsx)("h2",{children:"Welcome Back"}),(0,t.jsx)("p",{children:"Access your E TECH control center. Fast, secure, and built for your needs."})]}),(0,t.jsx)(m.div,{className:"action-container",variants:O,children:(0,t.jsxs)("button",{type:"button",className:"google-btn",onClick:h,disabled:e,"aria-busy":e,children:[(0,t.jsx)("span",{className:"btn-shine"}),(0,t.jsx)(f.AnimatePresence,{mode:"wait",children:e?(0,t.jsxs)(m.div,{className:"btn-content",...G,children:[(0,t.jsx)(v.Loader2,{size:18,className:"spin"}),(0,t.jsx)("span",{children:"AUTHENTICATING..."})]},"loading"):(0,t.jsxs)(m.div,{className:"btn-content",...G,children:[(0,t.jsx)(R,{}),(0,t.jsx)("span",{children:"CONTINUE WITH GOOGLE"}),(0,t.jsx)(y.ArrowRight,{size:16,className:"btn-arrow"})]},"normal")})]})}),(0,t.jsx)(W,{})]})})]}),s&&(0,t.jsx)(B,{name:s.name,onDone:()=>g.replace(s.next)}),(0,t.jsx)("style",{dangerouslySetInnerHTML:X})]})})}let X={__html:`
  .ntech-login-wrapper, .ntech-login-wrapper *, .ntech-login-wrapper *::before, .ntech-login-wrapper *::after {
    box-sizing: border-box; margin: 0; padding: 0;
  }

  .ntech-login-wrapper {
    position: relative;
    width: 100%;
    min-height: calc(100dvh - 68px);
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    color: #fff;
    font-family: system-ui, -apple-system, sans-serif;
    overflow: hidden;
    z-index: 10;
  }

  .nl-logo-bg {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    display: grid; place-items: center;
  }
  .nl-logo-bg img {
    width: min(64vmin, 560px); height: auto; opacity: 0;
    filter: brightness(.8);
    -webkit-mask-image: radial-gradient(circle, #000 18%, transparent 66%);
    mask-image: radial-gradient(circle, #000 18%, transparent 66%);
    animation: nl-logo-in 2.6s .2s ease forwards;
    will-change: opacity;
    transform: translateZ(0);
  }
  @keyframes nl-logo-in { to { opacity: .16; } }

  .login-bg-glow {
    position: fixed; inset: 0; z-index: 0; pointer-events: none;
    background: radial-gradient(circle at 75% 20%, rgba(255, 30, 45, 0.08), transparent 40%),
                radial-gradient(circle at 20% 80%, rgba(255, 20, 30, 0.05), transparent 30%);
  }

  .login-bg-grid {
    position: fixed; inset: 0; z-index: 0; pointer-events: none; opacity: 0.03;
    background-image: radial-gradient(rgba(255, 255, 255, 0.8) 1px, transparent 1px);
    background-size: 32px 32px;
    mask-image: linear-gradient(to bottom, #000 10%, transparent 90%);
    -webkit-mask-image: linear-gradient(to bottom, #000 10%, transparent 90%);
  }

  .bg-orb {
    position: fixed; width: 500px; height: 500px; border-radius: 50%;
    z-index: 0; pointer-events: none; will-change: transform, opacity;
    transform: translateZ(0);
  }
  .orb-one {
    top: -20%; left: -10%;
    background: radial-gradient(circle, rgba(255, 35, 50, 0.4) 0%, transparent 60%);
    animation: orbOne 12s ease-in-out infinite alternate;
  }
  .orb-two {
    bottom: -20%; right: -10%;
    background: radial-gradient(circle, rgba(255, 15, 30, 0.3) 0%, transparent 60%);
    animation: orbTwo 15s ease-in-out infinite alternate;
  }
  @keyframes orbOne {
    0% { transform: translateZ(0) scale(1); opacity: 0.5; }
    100% { transform: translateZ(0) scale(1.1) translate(20px, 20px); opacity: 0.8; }
  }
  @keyframes orbTwo {
    0% { transform: translateZ(0) scale(1); opacity: 0.4; }
    100% { transform: translateZ(0) scale(1.15) translate(-20px, -20px); opacity: 0.7; }
  }
  @media (prefers-reduced-motion: reduce) {
    .orb-one, .orb-two, .status-dot, .spin, .nl-logo-bg img { animation: none; }
    .nl-logo-bg img { opacity: .16; }
  }

  .login-layout {
    position: relative; z-index: 20; width: 100%; max-width: 1250px;
    padding: 24px; display: grid; grid-template-columns: 1fr;
    gap: 40px; align-items: center;
  }

  @media (min-width: 960px) {
    .login-layout { grid-template-columns: 1.1fr 0.9fr; padding: 40px; gap: 60px; }
  }

  .brand-panel { display: none; }
  @media (min-width: 960px) {
    .brand-panel {
      display: flex; flex-direction: column; justify-content: center;
      padding: 50px; border-radius: 32px;
      background: linear-gradient(145deg, rgba(20,20,20,0.3), rgba(5,5,5,0.5));
      border: 1px solid rgba(255,255,255,0.03);
      box-shadow: inset 0 0 40px rgba(255,255,255,0.01);
    }
  }

  .brand-badge {
    width: fit-content; display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 14px 6px 8px; border-radius: 999px;
    border: 1px solid rgba(255, 60, 75, 0.25); background: rgba(255, 30, 45, 0.08);
    font-size: 11px; font-weight: 800; letter-spacing: 0.1em; color: rgba(255,255,255,0.9);
    box-shadow: 0 0 20px rgba(255,30,45,0.1);
  }
  .badge-icon { background: rgba(255, 30, 50, 0.2); color: #ff3344; border-radius: 50%; padding: 3px; width: 22px; height: 22px; }
  .brand-badge b { color: #ff3344; }

  .brand-panel h1 {
    margin-top: 28px; font-size: clamp(40px, 4.5vw, 60px); line-height: 1.05;
    font-weight: 900; letter-spacing: -0.04em; text-shadow: 0 10px 30px rgba(0,0,0,0.5);
  }
  .text-gradient { background: linear-gradient(110deg, #ff4d5e 20%, #ff9baa 80%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .brand-panel p { margin-top: 20px; max-width: 480px; font-size: 15px; color: rgba(255,255,255,0.5); line-height: 1.7; }

  .feature-list { display: flex; flex-direction: column; gap: 16px; margin-top: 35px; }
  .feature-item { display: flex; align-items: center; gap: 14px; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.7); }
  .icon-box { display: flex; align-items: center; justify-content: center; width: 40px; height: 40px; border-radius: 12px; background: rgba(76, 255, 135, 0.08); color: #4cff87; border: 1px solid rgba(76, 255, 135, 0.15); }

  .login-card-wrapper { display: flex; justify-content: center; width: 100%; perspective: 1000px; }

  .login-card {
    position: relative; width: 100%; max-width: 440px;
    padding: 0 35px 35px;
    margin-top: 30px;
    border: 1px solid rgba(255, 65, 85, 0.15); border-radius: 32px;
    background: linear-gradient(165deg, rgba(18,18,18,0.95) 0%, rgba(8,8,8,0.98) 100%);
    box-shadow: 0 40px 100px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.05);
    display: flex; flex-direction: column; align-items: center;
    transform: translateZ(0);
  }

  .card-top-accent { position: absolute; top: 0; left: 20%; right: 20%; height: 2px; background: linear-gradient(90deg, transparent, rgba(255, 55, 70, 0.9), transparent); box-shadow: 0 0 25px rgba(255,40,55,0.6); }

  .hero-lottie-container {
    position: relative; width: 100%; height: 280px; margin-top: -70px; margin-bottom: 0;
    display: flex; align-items: center; justify-content: center; z-index: 20;
  }
  .lottie-glow-bg {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -46%);
    width: 220px; height: 220px;
    background: radial-gradient(circle, rgba(255,45,60,0.18) 0%, rgba(255,45,60,0.04) 45%, transparent 70%);
    border-radius: 50%; z-index: 1; pointer-events: none;
  }
  .lottie-wrapper {
    position: relative; z-index: 2; width: 100%; max-width: 360px; height: 100%;
    display: flex; align-items: center; justify-content: center;
    contain: layout paint; transform: translateZ(0);
  }
  .lottie-fallback { width: 100%; height: 100%; }

  .card-body { position: relative; z-index: 10; width: 100%; text-align: center; }
  .status-badge { display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background: rgba(76, 255, 135, 0.08); border: 1px solid rgba(76, 255, 135, 0.2); margin-bottom: 18px; }
  .status-dot { width: 6px; height: 6px; border-radius: 50%; background: #4cff87; box-shadow: 0 0 12px #4cff87; animation: pulseDot 2s infinite; }
  .status-badge span { font-size: 9px; font-weight: 800; letter-spacing: 0.15em; color: #4cff87; }
  @keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }

  .login-card h2 { font-size: 32px; font-weight: 900; background: linear-gradient(110deg, #ffffff 30%, #ffb9c0); -webkit-background-clip: text; background-clip: text; color: transparent; margin-bottom: 10px; letter-spacing: -0.03em; }
  .login-card p { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.6; padding: 0 10px; }

  .action-container { width: 100%; margin-top: 35px; }
  .google-btn {
    position: relative; width: 100%; height: 56px; border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px; background: rgba(255,255,255,0.03); color: #fff; cursor: pointer;
    outline: none; overflow: hidden;
    transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  }
  .btn-shine { position: absolute; inset: 0; background: linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.08) 50%, transparent 80%); transform: translateX(-100%); transition: transform 0.6s; }
  .google-btn:hover:not(:disabled) { border-color: rgba(255, 55, 70, 0.5); background: rgba(255,255,255,0.06); transform: translateY(-2px); box-shadow: 0 15px 30px rgba(255,35,50,0.15); }
  .google-btn:hover:not(:disabled) .btn-shine { transform: translateX(100%); }
  .google-btn:active:not(:disabled) { transform: translateY(0); }
  .google-btn:disabled { opacity: 0.6; cursor: not-allowed; }

  .btn-content { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 12px; width: 100%; }
  .btn-content span { font-size: 12px; font-weight: 700; letter-spacing: 0.05em; }
  .btn-arrow { position: absolute; right: 22px; color: rgba(255,255,255,0.3); transition: color 0.2s ease, transform 0.2s ease; }
  .google-btn:hover .btn-arrow { color: #ff4d5e; transform: translateX(5px); }
  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .trust-footer { display: flex; align-items: center; justify-content: center; gap: 14px; margin-top: 28px; }
  .trust-item { display: flex; align-items: center; gap: 6px; font-size: 10px; font-weight: 600; color: rgba(255,255,255,0.35); text-transform: uppercase; letter-spacing: 0.05em; }
  .trust-item svg { color: rgba(255,255,255,0.4); }
  .trust-dot { width: 4px; height: 4px; border-radius: 50%; background: rgba(255,255,255,0.15); }

  @media (max-width: 600px) {
    .login-layout { padding: 16px; }
    .login-card { padding: 0 24px 30px; border-radius: 28px; margin-top: 20px; }
    .hero-lottie-container { height: 240px; margin-top: -56px; }
    .lottie-wrapper { max-width: 300px; }
    .login-card h2 { font-size: 28px; }
    .login-card p { font-size: 12px; padding: 0; }
    .google-btn { height: 52px; border-radius: 14px; }
    .btn-content span { font-size: 11px; }
    .trust-footer { gap: 10px; }
    .trust-item { font-size: 9px; }
  }
`};function _(){return(0,t.jsx)(i.Suspense,{fallback:(0,t.jsx)("div",{style:{background:"#050505",color:"#fff",height:"100dvh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(v.Loader2,{size:36,className:"spin",style:{color:"#ff4d5e"}})}),children:(0,t.jsx)(Y,{})})}var $=e.i(82625),J=e.i(42947),K=e.i(6537);let V="xmas-zanta-json-v1",q="xmas-intro-v1",Q=i.useLayoutEffect,ee=null,et=null;function ea(){return ee?Promise.resolve(ee):(et||(et=fetch("/christmas-zanta.json",{cache:"force-cache"}).then(e=>e.ok?e.text():null).then(e=>{if(!e)return null;let t=JSON.parse(e);ee=t;try{e.length<4e6&&localStorage.setItem(V,e)}catch{}return t}).catch(()=>null).finally(()=>{et=null})),et)}e.A(40364),ea();let ei=(0,u.default)(()=>e.A(33543),{loadableGenerated:{modules:[70905]},ssr:!1,loading:()=>null}),en=Array.from({length:12},(e,t)=>{let a=(9301*t+49297)%233280/233280;return{id:t,left:(100*a).toFixed(1),size:3+t%3,dur:(12+t%6).toFixed(1),delay:(-(14*a)).toFixed(2)}});function er(e,t){if(!e)return null;let a=e.trim();if(!a||a.length>2048)return null;if(/^https?:\/\//i.test(a))try{let e=new URL(a);if(!t||e.origin!==t)return null;a=e.pathname+e.search}catch{return null}if(!a.startsWith("/")||a.startsWith("//")||a.includes("\\")||/[\u0000-\u001F\u007F]/.test(a))return null;try{let e=new URL(a,"http://localhost");if("http://localhost"!==e.origin||"/login"===e.pathname||e.pathname.startsWith("/login/"))return null;return e.pathname+e.search}catch{return null}}function es({onDone:e}){let a=(0,i.useRef)(null),n=(0,i.useRef)(e);return n.current=e,(0,i.useEffect)(()=>{let e=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,t=a.current,i=t?.getContext("2d");if(!t||!i||e)return void n.current();let r=Math.min(window.devicePixelRatio||1,2),s=0,o=0,l=()=>{let e=t.getBoundingClientRect();s=e.width,o=e.height,t.width=Math.max(1,Math.round(s*r)),t.height=Math.max(1,Math.round(o*r)),i.setTransform(r,0,0,r,0,0)};l();let d=document.createElement("canvas");d.width=32,d.height=32;let c=d.getContext("2d");if(c){let e=c.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=e,c.fillRect(0,0,32,32)}let p=Array.from({length:110},()=>({x:Math.random(),y:1.2*Math.random()-.2,r:.9+2.8*Math.random(),vy:.5+1.1*Math.random(),sway:Math.random()*Math.PI*2,speed:.5+.9*Math.random(),a:.45+.55*Math.random()})),x=performance.now(),g=x,h=0,m=e=>{let t=e-x,a=Math.min(.05,(e-g)/1e3);g=e,i.clearRect(0,0,s,o);let r=t>1400?Math.max(0,(1900-t)/500):1;for(let e of p){e.y+=e.vy*a*.22,e.y>1.05&&(e.y=-.05,e.x=Math.random());let n=(e.x+.025*Math.sin(t/900*e.speed+e.sway))*s,l=e.y*o,p=5*e.r;i.globalAlpha=e.a*r,c&&i.drawImage(d,n-p/2,l-p/2,p,p)}i.globalAlpha=1,t<1900?h=requestAnimationFrame(m):n.current()};return h=requestAnimationFrame(m),window.addEventListener("resize",l,{passive:!0}),()=>{cancelAnimationFrame(h),window.removeEventListener("resize",l)}},[]),(0,t.jsx)("canvas",{ref:a,className:"xl-snowball","aria-hidden":"true"})}let eo=(0,i.memo)(function(){return(0,t.jsxs)("svg",{viewBox:"0 0 24 24",width:"20",height:"20",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[(0,t.jsx)("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",fill:"#4285F4"}),(0,t.jsx)("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),(0,t.jsx)("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),(0,t.jsx)("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]})});function el(){let[e,a]=(0,i.useState)(!1),[s,o]=(0,i.useState)(!1),l=(0,i.useRef)(!1),d=(0,r.useSearchParams)(),c=(0,r.usePathname)(),p=function(){let[e,t]=(0,i.useState)(null);return Q(()=>{let e=function(){if(ee)return ee;try{let e=localStorage.getItem(V);if(e)return ee=JSON.parse(e)}catch{}return null}();if(e)return void t(e);let a=!0;return ea().then(e=>{a&&e&&t(e)}),()=>{a=!1}},[]),e}();Q(()=>{try{if("1"===localStorage.getItem(q))return;localStorage.setItem(q,"1")}catch{return}o(!0)},[]);let x=async()=>{if(!l.current){l.current=!0;try{a(!0),await (0,n.signIn)("google",{callbackUrl:(()=>{let e=window.location.origin,t=er(d.get("callbackUrl"),e);if(t)return t;if(c&&"/login"!==c&&!c.startsWith("/login/")){let t=d.toString(),a=er(c+(t?`?${t}`:""),e);if(a)return a}return"/profile"})()})}catch{l.current=!1,a(!1)}}};return(0,t.jsxs)("div",{className:"xl-root",children:[(0,t.jsx)("div",{className:"xl-snow","aria-hidden":"true",children:en.map(e=>(0,t.jsx)("span",{style:{left:`${e.left}%`,width:e.size,height:e.size,animationDuration:`${e.dur}s`,animationDelay:`${e.delay}s`}},e.id))}),(0,t.jsxs)("section",{className:"xl-layout",children:[(0,t.jsxs)("div",{className:"xl-hero",children:[(0,t.jsxs)("div",{className:"xl-eyebrow",children:[(0,t.jsx)(J.Snowflake,{size:13}),(0,t.jsx)("span",{children:"Season's Greetings from E TECH OFC"})]}),(0,t.jsxs)("h1",{children:["Merry ",(0,t.jsx)("span",{className:"xl-gold",children:"Christmas"}),",",(0,t.jsx)("br",{}),"welcome to your ",(0,t.jsx)("span",{className:"xl-red",children:"control center"})]}),(0,t.jsx)("p",{className:"xl-desk-only",children:"Professional WhatsApp channel tools, bots and automation, all in one secure place."}),(0,t.jsxs)("div",{className:s?"xl-stage xl-stage-intro":"xl-stage",children:[(0,t.jsx)("div",{className:"xl-lottie",children:p?(0,t.jsx)(ei,{animationData:p,loop:!0,autoplay:!0,rendererSettings:{preserveAspectRatio:"xMidYMid meet",progressiveLoad:!0},style:{width:"100%",height:"100%"}}):(0,t.jsx)("div",{className:"xl-fallback","aria-hidden":"true",children:"★"})}),s&&(0,t.jsx)(es,{onDone:()=>o(!1)})]}),(0,t.jsxs)("ul",{className:"xl-features xl-desk-only",children:[(0,t.jsxs)("li",{children:[(0,t.jsx)("span",{className:"xl-feat-icon",children:(0,t.jsx)(b.ShieldCheck,{size:17})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Enterprise-grade security"}),(0,t.jsx)("small",{children:"Google sign-in with server-side session checks"})]})]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("span",{className:"xl-feat-icon",children:(0,t.jsx)(w.Activity,{size:17})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Fast, reliable execution"}),(0,t.jsx)("small",{children:"Optimised for speed, even under heavy load"})]})]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("span",{className:"xl-feat-icon",children:(0,t.jsx)($.Gift,{size:17})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("strong",{children:"Festive rewards"}),(0,t.jsx)("small",{children:"Refer friends and earn coins this season"})]})]})]})]}),(0,t.jsx)("div",{className:"xl-card-wrap",children:(0,t.jsxs)("div",{className:"xl-card",children:[(0,t.jsx)("div",{className:"xl-card-top"}),(0,t.jsxs)("div",{className:"xl-status",children:[(0,t.jsx)("span",{className:"xl-dot"}),(0,t.jsx)("span",{children:"SECURE PORTAL"})]}),(0,t.jsx)("h2",{children:"Welcome Back"}),(0,t.jsx)("p",{className:"xl-sub",children:"Sign in with your Google account to access your E TECH control center."}),(0,t.jsx)("button",{type:"button",className:"xl-google",onClick:x,disabled:e,"aria-busy":e,children:e?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(v.Loader2,{size:18,className:"xl-spin"}),(0,t.jsx)("span",{children:"AUTHENTICATING..."})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eo,{}),(0,t.jsx)("span",{children:"CONTINUE WITH GOOGLE"}),(0,t.jsx)(y.ArrowRight,{size:16,className:"xl-arrow"})]})}),(0,t.jsx)("div",{className:"xl-divider",children:(0,t.jsx)("span",{children:"trusted & encrypted"})}),(0,t.jsxs)("div",{className:"xl-trust",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)(K.Lock,{size:13}),(0,t.jsx)("span",{children:"End-to-end secure"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)(b.ShieldCheck,{size:13}),(0,t.jsx)("span",{children:"Zero log policy"})]})]}),(0,t.jsx)("p",{className:"xl-legal",children:"By continuing you agree to our terms and privacy policy."})]})})]}),(0,t.jsx)("style",{dangerouslySetInnerHTML:{__html:ed}})]})}let ed=`
.xl-root{position:relative;width:100%;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:92px 14px 22px;overflow:hidden;color:#fff7ed;font-family:Inter,system-ui,-apple-system,sans-serif;
  background:radial-gradient(900px 520px at 88% 0%,rgba(220,38,38,.2),transparent 60%),radial-gradient(800px 560px at 0% 100%,rgba(22,163,74,.18),transparent 60%),linear-gradient(180deg,#071a0f 0%,#03100a 100%)}
.xl-snow{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.xl-snow span{position:absolute;top:-12px;border-radius:50%;background:rgba(255,255,255,.7);animation:xl-fall linear infinite;will-change:transform}
@keyframes xl-fall{from{transform:translate3d(0,-12px,0)}to{transform:translate3d(22px,105vh,0)}}
.xl-layout{position:relative;z-index:2;width:100%;max-width:1180px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:16px}
.xl-hero{display:flex;flex-direction:column;align-items:center;text-align:center;opacity:0;animation:xl-fade .5s ease forwards}
.xl-eyebrow{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;border-radius:999px;border:1px solid rgba(250,204,21,.35);background:rgba(250,204,21,.08);color:#facc15;font-size:10px;font-weight:700;letter-spacing:.1em}
.xl-eyebrow svg{color:#86efac}
.xl-hero h1{margin:14px 0 0;font-family:Georgia,"Times New Roman",serif;font-size:clamp(26px,7vw,34px);line-height:1.12;font-weight:800;color:#fff7ed;text-shadow:0 4px 24px rgba(0,0,0,.45)}
.xl-gold{color:#facc15}
.xl-red{background:linear-gradient(100deg,#f87171,#ef4444 50%,#4ade80);-webkit-background-clip:text;background-clip:text;color:transparent}
.xl-hero>p{max-width:520px;margin:14px auto 0;font-size:14px;line-height:1.65;color:rgba(255,241,230,.62)}

/* Single Lottie layer: no glow or blur behind it, GPU-composited, contained. */
.xl-stage{position:relative;width:100%;height:170px;margin-top:4px;contain:layout paint;isolation:isolate}
.xl-lottie{position:absolute;inset:0;transform:translateZ(0);will-change:transform}
.xl-lottie svg{display:block;width:100%!important;height:100%!important}
.xl-fallback{display:grid;place-items:center;height:100%;font-size:56px;color:#facc15}
.xl-snowball{position:absolute;inset:-10%;width:120%;height:120%;pointer-events:none;z-index:2;
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 22%,transparent 68%);mask-image:radial-gradient(circle at 50% 50%,#000 22%,transparent 68%)}
.xl-stage-intro .xl-lottie{animation:xl-reveal 1.5s .2s cubic-bezier(.2,.7,.2,1) both}
@keyframes xl-reveal{0%{opacity:0;transform:scale(.92) translateZ(0);filter:blur(7px)}55%{opacity:.9;filter:blur(1px)}100%{opacity:1;transform:scale(1) translateZ(0);filter:blur(0)}}

.xl-features{list-style:none;margin:24px 0 0;padding:0;display:flex;flex-direction:column;gap:12px;text-align:left;max-width:440px}
.xl-features li{display:flex;align-items:center;gap:14px;padding:13px 15px;border-radius:16px;border:1px solid rgba(250,204,21,.14);background:rgba(10,50,28,.5)}
.xl-feat-icon{display:grid;place-items:center;flex:0 0 auto;width:38px;height:38px;border-radius:11px;background:rgba(220,38,38,.14);border:1px solid rgba(248,113,113,.3);color:#fca5a5}
.xl-features strong{display:block;font-size:14px;color:#fff7ed}
.xl-features small{display:block;margin-top:2px;font-size:12px;color:rgba(255,241,230,.5)}

.xl-card-wrap{width:100%;display:flex;justify-content:center;opacity:0;animation:xl-fade .5s .1s ease forwards}
.xl-card{position:relative;width:100%;max-width:420px;padding:0 24px 22px;border-radius:26px;border:1px solid rgba(250,204,21,.25);background:linear-gradient(180deg,rgba(14,46,28,.96),rgba(5,18,11,.98));box-shadow:0 24px 60px rgba(0,0,0,.5);text-align:center;display:flex;flex-direction:column;align-items:center}
.xl-card-top{position:absolute;top:0;left:12%;right:12%;height:3px;border-radius:0 0 4px 4px;background:linear-gradient(90deg,#15803d,#facc15,#dc2626,#facc15,#15803d)}
.xl-status{display:inline-flex;align-items:center;gap:7px;margin-top:28px;padding:6px 13px;border-radius:999px;border:1px solid rgba(74,222,128,.3);background:rgba(74,222,128,.08);color:#86efac;font-size:10px;font-weight:800;letter-spacing:.14em}
.xl-dot{width:6px;height:6px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80}
.xl-card h2{margin:12px 0 0;font-family:Georgia,"Times New Roman",serif;font-size:27px;font-weight:800;color:#fff7ed}
.xl-sub{max-width:320px;margin:8px 0 0;font-size:13px;line-height:1.55;color:rgba(255,241,230,.55)}
.xl-google{position:relative;width:100%;min-height:54px;margin-top:20px;display:flex;align-items:center;justify-content:center;gap:12px;padding:0 20px;border:0;border-radius:15px;background:#fff;color:#111827;font:inherit;font-size:13px;font-weight:800;letter-spacing:.04em;cursor:pointer;box-shadow:0 8px 20px rgba(0,0,0,.28);transition:transform .18s ease,box-shadow .18s ease}
.xl-google:hover:not(:disabled){transform:translateY(-1px);box-shadow:0 12px 26px rgba(0,0,0,.34)}
.xl-google:active:not(:disabled){transform:translateY(0)}
.xl-google:disabled{opacity:.75;cursor:not-allowed}
.xl-arrow{position:absolute;right:20px;color:#6b7280;transition:transform .2s ease,color .2s ease}
.xl-google:hover:not(:disabled) .xl-arrow{transform:translateX(3px);color:#dc2626}
.xl-spin{animation:xl-rot 1s linear infinite}
@keyframes xl-rot{to{transform:rotate(360deg)}}
.xl-divider{width:100%;display:flex;align-items:center;gap:12px;margin:18px 0 12px;color:rgba(255,241,230,.3);font-size:10px;letter-spacing:.14em;text-transform:uppercase}
.xl-divider::before,.xl-divider::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(250,204,21,.25),transparent)}
.xl-trust{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 16px}
.xl-trust div{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:rgba(255,241,230,.5)}
.xl-trust svg{color:#4ade80}
.xl-legal{margin:14px 0 0;font-size:10.5px;line-height:1.5;color:rgba(255,241,230,.35)}

@media(min-width:960px){
.xl-root{padding:110px 40px 50px}
.xl-layout{display:grid;grid-template-columns:1.05fr .95fr;gap:70px;align-items:center}
.xl-hero{align-items:flex-start;text-align:left}
.xl-hero h1{font-size:clamp(40px,4.2vw,56px);margin-top:18px}
.xl-hero>p{margin-left:0}
.xl-desk-only{display:block}
.xl-features{display:flex}
.xl-stage{height:380px;width:100%;max-width:520px;margin-top:8px}
.xl-card{padding:0 30px 26px}
.xl-card h2{font-size:30px}
.xl-status{margin-top:30px}
}
@media(max-width:959px){
.xl-desk-only{display:none}
}
@media(max-width:480px){
.xl-root{padding:88px 12px 16px}
.xl-hero h1{font-size:26px}
.xl-stage{height:160px}
.xl-card{padding:0 20px 18px}
.xl-card h2{font-size:24px}
.xl-sub{font-size:12.5px}
.xl-google{min-height:50px;font-size:12px}
.xl-divider{margin:14px 0 10px}
.xl-status{margin-top:22px}
}
@keyframes xl-fade{to{opacity:1}}
@media(prefers-reduced-motion:reduce){
.xl-snow span,.xl-spin,.xl-hero,.xl-card-wrap{animation:none!important;opacity:1}
.xl-stage-intro .xl-lottie{animation:none}
.xl-google{transition:none}
}
`;function ec(){return(0,t.jsx)(i.Suspense,{fallback:(0,t.jsx)("div",{style:{background:"#03100a",height:"100dvh",display:"flex",alignItems:"center",justifyContent:"center"},children:(0,t.jsx)(v.Loader2,{size:36,className:"xl-spin",style:{color:"#facc15"}})}),children:(0,t.jsx)(el,{})})}e.s(["default",0,function(){return a.isChristmasMode?(0,t.jsx)(ec,{}):(0,t.jsx)(_,{})}],90137)}]);