(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,71028,41220,24574,e=>{"use strict";var a=e.i(56420);let t={name:"gauge",size:24,node:[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]};t.node;let i=(0,a.default)(t);e.s(["Gauge",0,i],71028);let n={name:"server",size:24,node:[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]};n.node;let s=(0,a.default)(n);e.s(["Server",0,s],41220);var r=e.i(43476),o=e.i(71645),l=e.i(14721),d=e.i(95187);let c=(0,d.createServerReference)("008ca7982b85b0a34a27def2c072241ce73e03684c",d.callServer,void 0,d.findSourceMapURL,"fetchAnalysisData"),p={eyebrow:"LIVE TELEMETRY",title:"Real-time Active Analysis",subtitle:"Active WhatsApp bots, tracked across the last 30 days."};function x(){return(0,r.jsx)("div",{className:"an-decor","aria-hidden":"true",children:(0,r.jsx)("div",{className:"an-grid"})})}let h=Array.from({length:16},(e,a)=>({id:a,left:37*a%100,delay:(.9*a%7).toFixed(2),duration:(9+a%5*1.7).toFixed(2),size:3+a%3*2})),g={eyebrow:"❄ FESTIVE LIVE TELEMETRY",title:"Real-time Active Analysis",subtitle:"Active WhatsApp bots this season, tracked across the last 30 days."};function m(){return(0,r.jsxs)("div",{className:"an-decor","aria-hidden":"true",children:[(0,r.jsx)("div",{className:"an-candy"}),h.map(e=>(0,r.jsx)("span",{className:"an-flake",style:{left:`${e.left}%`,width:e.size,height:e.size,animationDelay:`${e.delay}s`,animationDuration:`${e.duration}s`}},e.id))]})}let f={"24h":1,"7d":7,"30d":30},b={"24h":"Today","7d":"7D","30d":"30D"},u={"24h":"last 24 hours","7d":"7 days","30d":"30 days"},y=e=>Math.round(e).toLocaleString(),v=(e,a,t)=>Math.min(Math.max(e,a),t);function j({points:e}){let a=(0,o.useRef)(null),[t,i]=(0,o.useState)(640),[n,s]=(0,o.useState)(null);(0,o.useEffect)(()=>{let e=a.current;if(!e)return;let t=()=>{let a=e.getBoundingClientRect().width;a&&i(a)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let l=Math.round(v(.24*t,118,152)),d=Math.max(t-40-10,1),c=Math.max(l-10-18,1),p=(0,o.useMemo)(()=>{if(!e.length)return null;let a=e[0].t,i=e[e.length-1].t,n=Math.min(...e.map(e=>e.v)),s=Math.max(...e.map(e=>e.v));if(s-n<4){let e=(s+n)/2;n=e-2,s=e+2}let r=(s-n)*.12,o=Math.max(0,n-r),l=s+r,p=e=>i===a?40+d/2:40+(e-a)/(i-a)*d,x=e=>10+c-(e-o)/Math.max(l-o,1e-9)*c,h=e.map(e=>({x:p(e.t),y:x(e.v)})),g=h.map((e,a)=>`${0===a?"M":"L"}${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(" "),m=10+c,f=`${g} L${h[h.length-1].x.toFixed(1)} ${m} L${h[0].x.toFixed(1)} ${m} Z`,b=[0,1,2].map(e=>{let a=l-(l-o)*e/2;return{y:x(a),label:y(a)}}),u=t>480?4:3,v=i-a;return{xy:h,line:g,area:f,yTicks:b,xTicks:Array.from({length:u},(e,t)=>{let i,n=a+v*t/Math.max(u-1,1);return{x:p(n),label:(i=new Date(n),v<=1728e5?i.toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"}):i.toLocaleDateString(void 0,{month:"short",day:"numeric"}))}}),base:m}},[e,d,c,t]),x=e=>{if(!p)return;let a=e.currentTarget.getBoundingClientRect(),t=e.clientX-a.left,i=0,n=1/0;p.xy.forEach((e,a)=>{let s=Math.abs(e.x-t);s<n&&(n=s,i=a)}),s(i)};if(!p)return(0,r.jsx)("div",{className:"an-chart",ref:a});let h=p.xy[p.xy.length-1],g=null!==n?p.xy[n]:null;return(0,r.jsxs)("div",{className:"an-chart",ref:a,children:[(0,r.jsxs)("svg",{width:t,height:l,viewBox:`0 0 ${t} ${l}`,className:"an-svg",onPointerMove:x,onPointerDown:x,onPointerLeave:()=>s(null),role:"img","aria-label":"Active bots trend",children:[(0,r.jsxs)("defs",{children:[(0,r.jsxs)("linearGradient",{id:"an-area-grad",x1:"0",x2:"0",y1:"0",y2:"1",children:[(0,r.jsx)("stop",{offset:"0%",stopColor:"#4aa8ff",stopOpacity:"0.34"}),(0,r.jsx)("stop",{offset:"100%",stopColor:"#22d3ee",stopOpacity:"0"})]}),(0,r.jsxs)("linearGradient",{id:"an-line-grad",x1:"0",x2:"1",y1:"0",y2:"0",children:[(0,r.jsx)("stop",{offset:"0%",stopColor:"#4aa8ff"}),(0,r.jsx)("stop",{offset:"100%",stopColor:"#22d3ee"})]})]}),p.yTicks.map((e,a)=>(0,r.jsxs)("g",{children:[(0,r.jsx)("line",{x1:40,x2:t-10,y1:e.y,y2:e.y,className:"an-grid-line"}),(0,r.jsx)("text",{x:34,y:e.y+3,textAnchor:"end",className:"an-tick",children:e.label})]},`y${a}`)),p.xTicks.map((e,a)=>(0,r.jsx)("text",{x:e.x,y:l-6,textAnchor:0===a?"start":a===p.xTicks.length-1?"end":"middle",className:"an-tick",children:e.label},`x${a}`)),(0,r.jsx)("path",{d:p.area,fill:"url(#an-area-grad)"}),(0,r.jsx)("path",{d:p.line,className:"an-line",pathLength:1},e.length),g&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("line",{x1:g.x,x2:g.x,y1:10,y2:p.base,className:"an-cursor"}),(0,r.jsx)("circle",{cx:g.x,cy:g.y,r:4,className:"an-hi"})]}),(0,r.jsx)("circle",{cx:h.x,cy:h.y,r:3.5,className:"an-end"})]}),g&&null!==n&&(0,r.jsxs)("div",{className:"an-tip",style:{left:v(g.x,70,t-70),top:2},children:[(0,r.jsx)("b",{children:y(e[n].v)}),(0,r.jsx)("span",{children:new Date(e[n].t).toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})})]})]})}e.s(["default",0,function(){let e=l.isChristmasMode?g:p,a=l.isChristmasMode?m:x,t=l.isChristmasMode?"christmas":"normal",[i,n]=(0,o.useState)("24h"),[s,d]=(0,o.useState)([]),[h,v]=(0,o.useState)(null),[w,k]=(0,o.useState)(null),[N,L]=(0,o.useState)(!0),[z,S]=(0,o.useState)(!1),[C,M]=(0,o.useState)(!1),A=(0,o.useCallback)(async()=>{M(!0);try{let e=await c();if(!e.ok)throw Error(e.error);d(e.history.map(e=>({t:Date.parse(e.t),v:e.v})).filter(e=>Number.isFinite(e.t))),v(e.current),k(Date.parse(e.fetchedAt)),S(!1)}catch{S(!0)}finally{L(!1),M(!1)}},[]);(0,o.useEffect)(()=>{A();let e=setInterval(()=>void A(),6e4);return()=>clearInterval(e)},[A]);let R=(0,o.useMemo)(()=>{let e=[...s].sort((e,a)=>e.t-a.t);if(null!==h&&null!==w){let a=e[e.length-1];a&&w-a.t<=6e4?e[e.length-1]={t:w,v:h}:e.push({t:w,v:h})}return e},[s,h,w]),T=(0,o.useMemo)(()=>{if(!R.length)return[];let e=R[R.length-1].t-864e5*f[i];return R.filter(a=>a.t>=e)},[R,i]),E=(0,o.useMemo)(()=>(function(e){if(!e.length)return null;let a=e.map(e=>e.v),t=e[e.length-1],i=e[0],n=t.t-864e5,s=e[0];for(let a of e)if(a.t<=n)s=a;else break;let r=t.v-s.v,o=0===s.v?100*(t.v>0):r/s.v*100;return{latest:t.v,peak:Math.max(...a),low:Math.min(...a),avg:a.reduce((e,a)=>e+a,0)/a.length,delta24:r,pct24:Number.isFinite(o)?o:0,deltaRange:t.v-i.v,points:e.length,since:i.t}})(T),[T]),B=h??E?.latest??null,F=(E?.delta24??0)>=0,I=e=>e>=0?"+":"";return(0,r.jsxs)("section",{className:`an-root an-${t}`,"data-variant":t,children:[(0,r.jsx)(a,{}),(0,r.jsxs)("div",{className:"an-top",children:[(0,r.jsxs)("div",{className:"an-heading",children:[(0,r.jsx)("span",{className:"an-eyebrow",children:e.eyebrow}),(0,r.jsx)("h2",{className:"an-title",children:e.title})]}),(0,r.jsxs)("div",{className:"an-live","aria-live":"polite",children:[(0,r.jsx)("span",{className:"an-pulse"}),(0,r.jsx)("b",{children:null===B?"—":y(B)}),(0,r.jsx)("span",{children:"active"})]})]}),N&&!R.length?(0,r.jsx)("div",{className:"an-sk","aria-busy":"true"}):z&&!R.length?(0,r.jsxs)("div",{className:"an-msg",children:[(0,r.jsx)("span",{children:"Unable to load right now."}),(0,r.jsx)("button",{type:"button",onClick:()=>void A(),children:"Retry"})]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{className:"an-stats",children:[(0,r.jsxs)("div",{className:"an-stat",children:[(0,r.jsx)("span",{children:"24h"}),(0,r.jsx)("b",{className:F?"pos":"neg",children:E?`${I(E.delta24)}${y(E.delta24)}`:"—"}),(0,r.jsx)("small",{children:E?`${I(E.pct24)}${E.pct24.toFixed(1)}%`:"no data"})]}),(0,r.jsxs)("div",{className:"an-stat",children:[(0,r.jsx)("span",{children:"Peak"}),(0,r.jsx)("b",{children:E?y(E.peak):"—"}),(0,r.jsx)("small",{children:u[i]})]}),(0,r.jsxs)("div",{className:"an-stat",children:[(0,r.jsx)("span",{children:"Average"}),(0,r.jsx)("b",{children:E?y(E.avg):"—"}),(0,r.jsx)("small",{children:E?`low ${y(E.low)}`:"—"})]}),(0,r.jsx)("div",{className:"an-seg",role:"tablist","aria-label":"Range",children:["24h","7d","30d"].map(e=>(0,r.jsx)("button",{type:"button",role:"tab","aria-selected":i===e,className:i===e?"on":"",onClick:()=>n(e),children:b[e]},e))})]}),(0,r.jsxs)("div",{className:"an-card",children:[(0,r.jsxs)("div",{className:"an-card-head",children:[(0,r.jsx)("span",{children:"Trend"}),(0,r.jsxs)("span",{className:"an-meta",children:[E&&(0,r.jsxs)("em",{className:E.deltaRange>=0?"pos":"neg",children:[I(E.deltaRange),y(E.deltaRange)]}),(0,r.jsx)("i",{children:C?"updating…":w?`live \xb7 ${new Date(w).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"})}`:""}),(0,r.jsx)("button",{type:"button",onClick:()=>void A(),disabled:C,"aria-label":"Refresh",children:"↻"})]})]}),T.length?(0,r.jsx)(j,{points:T},i):(0,r.jsx)("div",{className:"an-empty",children:"No history yet. It fills in as visitors open the site."})]})]}),(0,r.jsx)("style",{children:`
        .an-root {
          --an-card: var(--nt-surface2, rgba(30,36,68,.86));
          --an-border: rgba(74,168,255,.28);
          --an-text: var(--nt-text, #f2f5fb);
          --an-muted: var(--nt-muted, #a4acc6);
          --an-line: #4aa8ff;
          --an-cyan: #22d3ee;
          --an-up: #34d399;
          --an-down: #fb7185;
          position: relative;
          overflow: hidden;
          width: 100%;
          max-width: 760px;
          margin: 0 auto;
          padding: 12px;
          border-radius: 18px;
          color: var(--an-text);
          background: radial-gradient(120% 100% at 85% 0%, rgba(34,211,238,.10), transparent 55%), radial-gradient(100% 90% at 0% 0%, rgba(74,168,255,.12), transparent 55%), var(--nt-surface, rgba(20,24,48,.88));
          border: 1px solid var(--an-border);
          isolation: isolate;
          box-sizing: border-box;
        }
        .an-root[data-variant="christmas"] {
          --an-card: rgba(255,255,255,.035);
          --an-text: #f4f4f5;
          --an-muted: #8b9099;
          --an-line: #22c55e;
          --an-cyan: #22c55e;
          --an-border: rgba(34,197,94,.25);
          background: radial-gradient(120% 90% at 50% 0%, rgba(34,197,94,.07), transparent 60%), #070b09;
        }
        .an-root * { box-sizing: border-box; }
        .an-root > *:not(.an-decor) { position: relative; z-index: 2; }

        .an-decor { position: absolute; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
        .an-grid {
          position: absolute; inset: 0; opacity: .3;
          background-image: linear-gradient(rgba(74,168,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(74,168,255,.05) 1px, transparent 1px);
          background-size: 26px 26px;
        }
        .an-candy { position: absolute; left: 0; right: 0; top: 0; height: 3px; background: repeating-linear-gradient(135deg, #5f9e12 0 8px, #fff 8px 16px); opacity: .8; }
        .an-flake { position: absolute; top: -8px; border-radius: 50%; background: rgba(255,255,255,.7); animation: an-fall linear infinite; }
        @keyframes an-fall { to { transform: translateY(260px); } }

        .an-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .an-eyebrow { display: block; font-size: 8.5px; font-weight: 850; letter-spacing: .22em; background: linear-gradient(90deg,#4aa8ff,#22d3ee); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .an-title { margin: 2px 0 0; font-size: clamp(14px,4vw,17px); font-weight: 900; letter-spacing: -.02em; white-space: nowrap; }
        .an-live {
          display: inline-flex; align-items: center; gap: 7px; padding: 6px 11px; border-radius: 999px;
          border: 1px solid var(--an-border); background: rgba(74,168,255,.10); font-size: 11px; color: var(--an-muted); white-space: nowrap;
        }
        .an-live b { font-size: 14px; color: var(--an-text); font-variant-numeric: tabular-nums; }
        .an-pulse { width: 7px; height: 7px; border-radius: 50%; background: #22c55e; animation: an-pulse 1.8s infinite; }
        @keyframes an-pulse { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,.55);} 70% { box-shadow: 0 0 0 7px rgba(34,197,94,0);} 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0);} }

        .an-stats { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)) auto; gap: 6px; margin-top: 9px; align-items: stretch; }
        .an-stat {
          padding: 6px 9px; border-radius: 12px; background: var(--an-card); border: 1px solid var(--nt-line, rgba(150,160,255,.12));
          display: flex; flex-direction: column; min-width: 0;
        }
        .an-stat span { font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; color: var(--an-muted); }
        .an-stat b { font-size: 15px; font-weight: 800; font-variant-numeric: tabular-nums; margin-top: 2px; }
        .an-stat small { font-size: 10px; color: var(--an-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .an-seg { display: flex; flex-direction: row; align-items: center; justify-content: center; gap: 3px; padding: 3px; border-radius: 12px; background: var(--an-card); border: 1px solid var(--nt-line, rgba(150,160,255,.12)); }
        .an-seg button { border: 0; background: transparent; color: var(--an-muted); font-size: 10px; font-weight: 800; padding: 5px 10px; min-height: 0; white-space: nowrap; border-radius: 8px; cursor: pointer; transition: color .2s ease, background .2s ease; }
        .an-seg button.on { background: linear-gradient(135deg,#6fd3ff,#2f80ff); color: #fff; box-shadow: 0 4px 12px rgba(47,128,255,.35); }

        .an-card { margin-top: 7px; padding: 7px 10px 2px; border-radius: 14px; background: var(--an-card); border: 1px solid var(--nt-line, rgba(150,160,255,.12)); }
        .an-card-head { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 700; color: var(--an-muted); letter-spacing: .04em; }
        .an-meta { display: inline-flex; align-items: center; gap: 8px; }
        .an-meta em { font-style: normal; font-weight: 800; font-variant-numeric: tabular-nums; }
        .an-meta i { font-style: normal; font-size: 10px; }
        .an-meta button { border: 1px solid var(--an-border); background: transparent; color: var(--an-text); border-radius: 999px; width: 22px; height: 22px; font-size: 12px; cursor: pointer; line-height: 1; padding: 0; }
        .an-meta button:disabled { opacity: .5; }

        .an-chart { position: relative; width: 100%; }
        .an-svg { display: block; width: 100%; height: auto; touch-action: none; user-select: none; }
        .an-grid-line { stroke: var(--nt-line, rgba(150,160,255,.14)); stroke-width: 1; }
        .an-tick { fill: var(--an-muted); font-size: 9.5px; font-variant-numeric: tabular-nums; }
        .an-line { fill: none; stroke: url(#an-line-grad); stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: an-draw 1.1s ease-out forwards; filter: drop-shadow(0 0 4px rgba(74,168,255,.55)); }
        @keyframes an-draw { to { stroke-dashoffset: 0; } }
        .an-cursor { stroke: rgba(74,168,255,.45); stroke-dasharray: 3 3; }
        .an-hi { fill: #fff; stroke: #22d3ee; stroke-width: 2.5; }
        .an-end { fill: #22d3ee; stroke: #fff; stroke-width: 1.5; }
        .an-tip { position: absolute; transform: translateX(-50%); display: flex; gap: 6px; align-items: baseline; padding: 4px 8px; border-radius: 8px; background: var(--nt-surface, rgba(20,24,48,.95)); color: var(--an-text); border: 1px solid var(--an-border); font-size: 11px; white-space: nowrap; pointer-events: none; }
        .an-tip span { color: var(--an-muted); font-size: 10px; }

        .an-empty, .an-msg, .an-sk { border-radius: 14px; }
        .an-empty { margin: 6px 0 8px; padding: 16px 12px; text-align: center; font-size: 12px; color: var(--an-muted); border: 1px dashed var(--an-border); }
        .an-msg { margin-top: 10px; padding: 14px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; color: var(--an-muted); border: 1px dashed var(--an-border); }
        .an-msg button { border: 1px solid var(--an-border); background: transparent; color: var(--an-text); border-radius: 999px; padding: 4px 10px; font-size: 11px; cursor: pointer; }
        .an-sk { margin-top: 9px; height: 150px; background: linear-gradient(90deg, rgba(74,168,255,.05), rgba(74,168,255,.13), rgba(74,168,255,.05)); background-size: 200% 100%; animation: an-shine 1.4s infinite; }
        @keyframes an-shine { to { background-position: -200% 0; } }

        .pos { color: var(--an-up) !important; }
        .neg { color: var(--an-down) !important; }

        @media (max-width: 480px) {
          .an-root { padding: 11px; border-radius: 16px; }
          .an-stats { grid-template-columns: repeat(3, minmax(0,1fr)); }
          .an-seg { grid-column: 1 / -1; flex-direction: row; }
          .an-seg button { flex: 1; }
          .an-stat b { font-size: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .an-line, .an-pulse, .an-sk, .an-flake { animation: none !important; }
          .an-line { stroke-dashoffset: 0; }
        }
      `})]})}],24574)},7849,e=>{"use strict";var a=e.i(43476),t=e.i(22016),i=e.i(79432),n=e.i(68877),s=e.i(71567),r=e.i(51757),o=e.i(67927),l=e.i(52330),d=e.i(97142),c=e.i(71028),p=e.i(68590),x=e.i(41220),h=e.i(66794),g=e.i(84026),m=e.i(28623),f=e.i(64569),b=e.i(46932),u=e.i(72328),y=e.i(24574),v=e.i(85728),j=e.i(53303),w=e.i(71645),k=e.i(56420);let N={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};N.node;let L=(0,k.default)(N);var z=e.i(82022),S=e.i(65489),C=e.i(95187);let M=(0,C.createServerReference)("007f805fd517b884ca3b9c545656fd4bd383d0dd98",C.callServer,void 0,C.findSourceMapURL,"getPublicHomeAds"),A={en:{eyebrow:"Sponsored",titleA:"Featured",titleB:"Promotions",learn:"Learn more",prev:"Previous ad",next:"Next ad",showAd:"Show ad",promo:"Promotion"},si:{eyebrow:"අනුග්‍රහය ලත්",titleA:"විශේෂ",titleB:"ප්‍රවර්ධන",learn:"වැඩි විස්තර",prev:"පෙර දැන්වීම",next:"ඊළඟ දැන්වීම",showAd:"දැන්වීම පෙන්වන්න",promo:"ප්‍රවර්ධනය"},ar:{eyebrow:"برعاية",titleA:"عروض",titleB:"مميزة",learn:"اعرف المزيد",prev:"الإعلان السابق",next:"الإعلان التالي",showAd:"عرض الإعلان",promo:"عرض"}};function R(){let{language:e}=(0,v.useLanguage)(),t=A[e]??A.en,i="ar"===e,[n,s]=(0,w.useState)([]),[r,l]=(0,w.useState)(0),[d,c]=(0,w.useState)(!1),p=(0,w.useRef)(null);(0,w.useEffect)(()=>{let e=!0;return M().then(a=>e&&s(a.ads)).catch(()=>{}),()=>{e=!1}},[]);let x=n.length,h=(0,w.useCallback)(e=>l(a=>x?(a+e+x)%x:0),[x]);if((0,w.useEffect)(()=>{if(d||x<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=setInterval(()=>h(1),5e3);return()=>clearInterval(e)},[d,x,h,r]),0===x)return null;let g=Math.min(r,x-1);return(0,a.jsxs)("section",{className:"ntech-ads",dir:i?"rtl":"ltr",onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),children:[(0,a.jsx)("style",{children:`
        .ntech-ads{position:relative;padding:34px 0 6px;color:var(--nt-text)}
        .ntech-ads-inner{width:min(1200px,calc(100% - 40px));margin:0 auto}
        .ntech-ads-head{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:14px}
        .ntech-ads-head-left{display:flex;align-items:center;gap:12px;min-width:0;flex-wrap:wrap}
        .ntech-ads-eyebrow{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;
          border:1px solid rgba(74,168,255,.38);background:rgba(74,168,255,.09);color:var(--nt-blue);
          font:800 9.5px/1 system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase}
        .ntech-ads-title{margin:0;font:950 clamp(20px,3vw,30px)/1.05 system-ui,sans-serif;letter-spacing:-.03em;white-space:nowrap}
        .ntech-ads-title span{color:transparent;background:linear-gradient(100deg,#4aa8ff,#22d3ee);
          -webkit-background-clip:text;background-clip:text}
        .ntech-ads-controls{display:flex;align-items:center;gap:8px;flex:none}
        .ntech-nav{width:34px;height:34px;min-width:34px;min-height:34px;flex:none;padding:0;appearance:none;border-radius:50%;display:grid;place-items:center;cursor:pointer;
          border:1px solid var(--nt-line);background:var(--nt-surface);color:var(--nt-blue);
          transition:transform .2s ease,border-color .2s ease,background .2s ease}
        .ntech-nav:hover{transform:translateY(-2px);border-color:rgba(74,168,255,.55)}
        .ntech-nav:active{transform:scale(.94)}
        .ntech-viewport{position:relative;overflow:hidden;border-radius:22px;border:1px solid var(--nt-line);
          background:var(--nt-surface);box-shadow:none;touch-action:pan-y}
        .ntech-viewport::before{content:"";position:absolute;left:5%;right:5%;top:0;height:1px;z-index:4;
          background:linear-gradient(90deg,transparent,rgba(74,168,255,.8),rgba(34,211,238,.8),transparent)}
        .ntech-track{display:flex;transition:transform .65s cubic-bezier(.22,1,.36,1);will-change:transform}
        .ntech-slide{position:relative;flex:0 0 100%;min-width:0;
          display:flex;flex-direction:column;text-decoration:none;color:inherit;overflow:hidden;background:var(--nt-surface)}
        .ntech-slide-media{position:relative;flex:none;width:100%;aspect-ratio:16/9;overflow:hidden;background:var(--nt-surface)}
        .ntech-slide-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;display:block}
        .ntech-slide-body{position:relative;flex:none;display:flex;align-items:center;justify-content:space-between;gap:14px;
          padding:12px 18px;border-top:1px solid var(--nt-line);
          background:var(--nt-surface)}
        .ntech-slide-meta{display:flex;flex-direction:column;gap:3px;min-width:0}
        .ntech-slide[data-on="true"] .ntech-slide-meta{animation:ntechAdUp .55s cubic-bezier(.22,1,.36,1) both}
        .ntech-slide[data-on="true"] .ntech-cta{animation:ntechAdUp .55s .07s cubic-bezier(.22,1,.36,1) both}
        @keyframes ntechAdUp{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:translateY(0)}}
        .ntech-tag{display:inline-flex;align-items:center;gap:6px;width:max-content;
          font:800 9px/1 system-ui,sans-serif;letter-spacing:.16em;color:var(--nt-blue);text-transform:uppercase}
        .ntech-slide-title{margin:0;font:900 clamp(13.5px,1.7vw,17px)/1.2 system-ui,sans-serif;letter-spacing:-.02em;
          white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ntech-cap{margin:0;color:var(--nt-muted);font:400 11.5px/1.45 system-ui,sans-serif;
          white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ntech-cta{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:7px;
          width:max-content;flex:none;padding:10px 17px;border-radius:12px;color:#fff;
          background:var(--nt-btn-blue);font:800 12px/1 system-ui,sans-serif;
          box-shadow:none;transition:transform .2s ease,filter .2s ease}
        .ntech-slide:hover .ntech-cta{transform:translateY(-2px);filter:brightness(1.07)}
        .ntech-dots{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:10px;height:14px}
        .ntech-dot{height:6px;width:6px;min-width:6px;min-height:6px;flex:none;appearance:none;
          border-radius:999px;border:0;padding:0;cursor:pointer;opacity:.55;
          background:rgba(120,150,255,.55);transition:width .4s cubic-bezier(.22,1,.36,1),opacity .3s ease,background .3s ease}
        .ntech-dot:hover{opacity:.9}
        .ntech-dot[data-on="true"]{width:22px;opacity:1;background:linear-gradient(90deg,#4aa8ff,#22d3ee);
          box-shadow:none}
        @media(max-width:780px){
          .ntech-ads{padding:26px 0 2px}
          .ntech-ads-inner{width:calc(100% - 28px)}
          .ntech-slide-body{padding:11px 14px;gap:10px}
          .ntech-cap{-webkit-line-clamp:2;font-size:11.5px}
          .ntech-cta{padding:9px 13px;font-size:11px}
          .ntech-nav{width:31px;height:31px}
        }
        @media(max-width:460px){
          .ntech-ads-inner{width:calc(100% - 22px)}
          .ntech-ads-title{font-size:19px}
          .ntech-viewport{border-radius:18px}
          .ntech-slide-title{font-size:13.5px}
          .ntech-cap{display:none}
        }
        @media (prefers-reduced-motion:reduce){
          .ntech-track,.ntech-slide-media img,.ntech-dot{transition:none}
          .ntech-slide[data-on="true"] .ntech-slide-meta,.ntech-slide[data-on="true"] .ntech-cta{animation:none}
        }
      `}),(0,a.jsxs)("div",{className:"ntech-ads-inner",children:[(0,a.jsxs)("div",{className:"ntech-ads-head",children:[(0,a.jsxs)("div",{className:"ntech-ads-head-left",children:[(0,a.jsxs)("span",{className:"ntech-ads-eyebrow",children:[(0,a.jsx)(S.Megaphone,{size:11})," ",t.eyebrow]}),(0,a.jsxs)("h2",{className:"ntech-ads-title",children:[t.titleA," ",(0,a.jsx)("span",{children:t.titleB})]})]}),x>1&&(0,a.jsxs)("div",{className:"ntech-ads-controls",children:[(0,a.jsx)("button",{className:"ntech-nav",onClick:()=>h(-1),"aria-label":t.prev,children:i?(0,a.jsx)(o.ChevronRight,{size:17}):(0,a.jsx)(L,{size:17})}),(0,a.jsx)("button",{className:"ntech-nav",onClick:()=>h(1),"aria-label":t.next,children:i?(0,a.jsx)(L,{size:17}):(0,a.jsx)(o.ChevronRight,{size:17})})]})]}),(0,a.jsx)("div",{className:"ntech-viewport",onTouchStart:e=>{p.current=e.touches[0].clientX,c(!0)},onTouchEnd:e=>{let a=p.current;if(p.current=null,c(!1),null==a)return;let t=e.changedTouches[0].clientX-a;Math.abs(t)>42&&h(t<0?1:-1)},children:(0,a.jsx)("div",{className:"ntech-track",style:{transform:`translateX(${i?100*g:-(100*g)}%)`},children:n.map((e,i)=>(0,a.jsxs)("a",{className:"ntech-slide","data-on":i===g,href:e.targetUrl,target:"_blank",rel:"noopener noreferrer","aria-hidden":i!==g,tabIndex:i===g?0:-1,children:[(0,a.jsx)("span",{className:"ntech-slide-media",children:(0,a.jsx)("img",{src:e.imageUrl,alt:e.title||t.promo,loading:"lazy",draggable:!1})}),(0,a.jsxs)("span",{className:"ntech-slide-body",children:[(0,a.jsxs)("span",{className:"ntech-slide-meta",children:[(0,a.jsxs)("span",{className:"ntech-tag",children:[(0,a.jsx)(S.Megaphone,{size:10})," ",t.eyebrow]}),e.title&&(0,a.jsx)("span",{className:"ntech-slide-title",children:e.title}),e.caption&&(0,a.jsx)("span",{className:"ntech-cap",children:e.caption})]}),(0,a.jsxs)("span",{className:"ntech-cta",children:[t.learn," ",(0,a.jsx)(z.ExternalLink,{size:13})]})]})]},e.id||i))})}),x>1&&(0,a.jsx)("div",{className:"ntech-dots",children:n.map((e,i)=>(0,a.jsx)("button",{className:"ntech-dot","data-on":i===g,onClick:()=>l(i),"aria-label":`${t.showAd} ${i+1}`},i))})]})]})}let T=[26,42,35,58,48,73,57,82,67,92,62,78,52,88,69,96,73,84,59,76,50,67],E=[.22,1,.36,1];e.s(["default",0,function(){let e=(0,u.useReducedMotion)(),{t:w}=(0,v.useLanguage)(),k=(0,j.useAdAllowed)("native-banner"),N=(0,j.useAdAllowed)("smartlink"),L=[{icon:f.Zap,title:w("featureUltraFastTitle"),text:w("featureUltraFastText")},{icon:g.ShieldCheck,title:w("featureSecureSystemTitle"),text:w("featureSecureSystemText")},{icon:x.Server,title:w("featureAlwaysReadyTitle"),text:w("featureAlwaysReadyText")}],z=[{icon:s.Bot,value:w("statBotAvailabilityValue"),label:w("statBotAvailabilityLabel")},{icon:c.Gauge,value:w("statFastResponseValue"),label:w("statFastResponseLabel")},{icon:i.Activity,value:w("statSystemMonitoringValue"),label:w("statSystemMonitoringLabel")},{icon:d.Cpu,value:w("statSmartPlatformValue"),label:w("statSmartPlatformLabel")}],S=e=>({initial:!1,animate:{opacity:1,y:0},transition:{duration:0}});return(0,a.jsxs)("main",{className:"nh-page",children:[(0,a.jsxs)("div",{className:"nh-aurora","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"nh-orb nh-orb-blue"}),(0,a.jsx)("span",{className:"nh-orb nh-orb-violet"}),(0,a.jsx)("span",{className:"nh-orb nh-orb-cyan"}),(0,a.jsx)("span",{className:"nh-grid"}),(0,a.jsx)("i",{className:"nh-star s1"}),(0,a.jsx)("i",{className:"nh-star s2"}),(0,a.jsx)("i",{className:"nh-star s3"}),(0,a.jsx)("i",{className:"nh-star s4"}),(0,a.jsx)("i",{className:"nh-star s5"}),(0,a.jsx)("i",{className:"nh-star s6"})]}),(0,a.jsxs)("section",{className:"nh-hero",children:[(0,a.jsxs)("div",{className:"nh-hero-orbit","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"nh-orbit-ring r1"}),(0,a.jsx)("span",{className:"nh-orbit-ring r2"}),(0,a.jsx)("span",{className:"nh-orbit-ring r3"}),(0,a.jsx)("span",{className:"nh-orbit-core"}),(0,a.jsx)("span",{className:"nh-orbit-dot d1",children:(0,a.jsx)("i",{})}),(0,a.jsx)("span",{className:"nh-orbit-dot d2",children:(0,a.jsx)("i",{})}),(0,a.jsx)("span",{className:"nh-orbit-dot d3",children:(0,a.jsx)("i",{})})]}),(0,a.jsxs)("div",{className:"nh-hero-inner",children:[(0,a.jsxs)("div",{className:"nh-copy",children:[(0,a.jsxs)(b.motion.div,{className:"nh-welcome",...S(0),children:[(0,a.jsx)("span",{className:"nh-welcome-logo",children:(0,a.jsx)("img",{src:"/logo-intro.webp",alt:"E TECH OFC",width:56,height:56,fetchPriority:"high"})}),(0,a.jsxs)("span",{className:"nh-welcome-text",children:[(0,a.jsx)("small",{children:"Welcome to"}),(0,a.jsxs)("strong",{dir:"ltr",className:"nt-brand",children:["E TECH ",(0,a.jsx)("em",{children:"OFC"})]})]}),(0,a.jsx)("span",{className:"nh-welcome-line","aria-hidden":"true"})]}),(0,a.jsxs)(b.motion.div,{className:"nh-badge",...S(.08),children:[(0,a.jsx)(m.Sparkles,{size:14}),w("badge"),(0,a.jsx)("span",{className:"nh-badge-dot"})]}),(0,a.jsxs)("h1",{className:"nh-title",children:[[w("heroTitleLine1"),w("heroTitleLine2")].map((e,t)=>(0,a.jsx)("span",{className:"nh-title-mask",children:(0,a.jsx)(b.motion.span,{className:"nh-title-line",initial:!1,animate:{y:0,opacity:1},transition:{duration:.85,delay:.14+.12*t,ease:E},children:e})},t)),(0,a.jsx)("span",{className:"nh-title-mask",children:(0,a.jsx)(b.motion.strong,{className:"nh-title-strong",initial:!1,animate:{y:0,opacity:1},transition:{duration:.85,delay:.38,ease:E},children:w("heroTitleStrong")})})]}),(0,a.jsx)(b.motion.p,{className:"nh-text",...S(.5),children:w("heroText")}),(0,a.jsxs)(b.motion.div,{className:"nh-actions",...S(.6),children:[(0,a.jsxs)(t.default,{href:"/bot",className:"nh-btn-primary",prefetch:!0,children:[(0,a.jsx)(s.Bot,{size:19}),(0,a.jsx)("span",{children:w("ctaCreateBot")}),(0,a.jsx)(o.ChevronRight,{size:18,className:"nh-btn-arrow"}),(0,a.jsx)("span",{className:"nh-btn-shine","aria-hidden":"true"})]}),(0,a.jsxs)(t.default,{href:"/settings",className:"nh-btn-ghost",prefetch:!0,children:[(0,a.jsx)(h.Settings,{size:19,className:"nh-settings-icon"}),(0,a.jsx)("span",{children:w("ctaSystemSettings")}),(0,a.jsx)("span",{className:"nh-btn-shine nh-btn-shine-soft","aria-hidden":"true"})]})]}),(0,a.jsxs)(b.motion.div,{className:"nh-trust",...S(.7),children:[(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:15})," ",w("trustFastPairing")]}),(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:15})," ",w("trustSecureSystem")]}),(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:15})," ",w("trustEasyControl")]})]})]}),(0,a.jsxs)(b.motion.div,{className:"nh-stage",initial:!1,animate:{opacity:1,y:0,scale:1},transition:{duration:.9,delay:.35,ease:E},children:[(0,a.jsx)("div",{className:"nh-ring nh-ring-a","aria-hidden":"true"}),(0,a.jsx)("div",{className:"nh-ring nh-ring-b","aria-hidden":"true"}),(0,a.jsxs)("div",{className:"nh-chip nh-chip-top",children:[(0,a.jsx)("span",{className:"nh-live-dot"}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:w("floatingBotStatusLabel")}),(0,a.jsx)("b",{children:w("floatingBotStatusValue")})]})]}),(0,a.jsxs)("div",{className:"nh-card",children:[(0,a.jsx)("div",{className:"nh-card-glow","aria-hidden":"true"}),(0,a.jsxs)("div",{className:"nh-card-head",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:w("statusLabel")}),(0,a.jsx)("h2",{children:w("statusSystemName")})]}),(0,a.jsxs)("div",{className:"nh-online",children:[(0,a.jsx)("i",{}),w("statusOnline")]})]}),(0,a.jsx)("div",{className:"nh-stats",children:z.map((e,t)=>{let i=e.icon;return(0,a.jsxs)(b.motion.div,{className:"nh-stat",initial:!1,animate:{opacity:1,y:0},transition:{duration:.55,delay:.65+.09*t,ease:E},children:[(0,a.jsx)("div",{className:"nh-stat-icon",children:(0,a.jsx)(i,{size:15})}),(0,a.jsx)("strong",{children:e.value}),(0,a.jsx)("span",{children:e.label})]},e.label)})}),(0,a.jsxs)("div",{className:"nh-activity",children:[(0,a.jsxs)("div",{className:"nh-activity-head",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:w("activityLabel")}),(0,a.jsx)("b",{children:w("activityTitle")})]}),(0,a.jsxs)("div",{className:"nh-live",children:[(0,a.jsx)("i",{}),w("activityLive")]})]}),(0,a.jsxs)("div",{className:"nh-chart",children:[(0,a.jsxs)("div",{className:"nh-chart-grid",children:[(0,a.jsx)("span",{}),(0,a.jsx)("span",{}),(0,a.jsx)("span",{}),(0,a.jsx)("span",{})]}),(0,a.jsx)("div",{className:"nh-bars",children:T.map((e,t)=>(0,a.jsx)("span",{className:e>=88?"peak":void 0,style:{height:`${e}%`,animationDelay:`${.7+.045*t}s`}},t))})]})]}),(0,a.jsxs)("div",{className:"nh-engines",children:[(0,a.jsxs)("div",{className:"nh-engine",children:[(0,a.jsx)("div",{className:"nh-engine-icon",children:(0,a.jsx)(p.MessageSquare,{size:16})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:w("engineResponseLabel")}),(0,a.jsxs)("strong",{children:[w("engineResponseValue"),(0,a.jsx)("em",{children:w("engineResponseStatus")})]})]})]}),(0,a.jsxs)("div",{className:"nh-engine",children:[(0,a.jsx)("div",{className:"nh-engine-icon",children:(0,a.jsx)(g.ShieldCheck,{size:16})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:w("engineSecurityLabel")}),(0,a.jsxs)("strong",{children:[w("engineSecurityValue"),(0,a.jsx)("em",{children:w("engineSecurityStatus")})]})]})]})]}),!e&&(0,a.jsx)("div",{className:"nh-scan","aria-hidden":"true"})]})]})]})]}),(0,a.jsx)(R,{}),(0,a.jsx)("section",{className:"nh-section",children:(0,a.jsxs)("div",{className:"nh-inner",children:[(0,a.jsxs)(b.motion.div,{className:"nh-heading",initial:e?{opacity:1}:{opacity:1,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.3},transition:{duration:.65,ease:E},children:[(0,a.jsxs)("div",{className:"nh-kicker",children:[(0,a.jsx)("span",{}),w("featuresKicker")]}),(0,a.jsxs)("h2",{children:[w("featuresHeadingLine1"),(0,a.jsx)("span",{children:w("featuresHeadingLine2")})]}),(0,a.jsx)("p",{children:w("featuresSubtitle")})]}),(0,a.jsx)("div",{className:"nh-features",children:L.map((t,i)=>{let s=t.icon;return(0,a.jsxs)(b.motion.div,{className:"nh-feature",initial:e?{opacity:1}:{opacity:1,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.6,delay:.12*i,ease:E},whileHover:e?void 0:{y:-7},children:[(0,a.jsx)("span",{className:"nh-feature-accent","aria-hidden":"true"}),(0,a.jsx)("div",{className:"nh-feature-icon",children:(0,a.jsx)(s,{size:21})}),(0,a.jsx)("h3",{children:t.title}),(0,a.jsx)("p",{children:t.text}),(0,a.jsxs)("div",{className:"nh-feature-link",children:[w("featureExplore"),(0,a.jsx)(n.ArrowRight,{size:13})]})]},t.title)})})]})}),(0,a.jsx)("section",{className:"nh-section nh-diag",children:(0,a.jsxs)("div",{className:"nh-inner",children:[(0,a.jsxs)(b.motion.div,{className:"nh-diag-head",initial:e?{opacity:1}:{opacity:1,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.3},transition:{duration:.6,ease:E},children:[(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"nh-kicker",children:[(0,a.jsx)("span",{}),w("diagnosticsKicker")]}),(0,a.jsx)("h2",{children:w("diagnosticsHeading")}),(0,a.jsx)("p",{children:w("diagnosticsSubtitle")})]}),(0,a.jsxs)("div",{className:"nh-online",children:[(0,a.jsx)("i",{}),w("diagnosticsOperational")]})]}),(0,a.jsx)(b.motion.div,{className:"nh-analysis-stage",initial:e?{opacity:1}:{opacity:1,y:44,scale:.97},whileInView:{opacity:1,y:0,scale:1},viewport:{once:!0,amount:.1,margin:"0px 0px -60px 0px"},transition:{duration:.85,ease:E},children:(0,a.jsx)("div",{className:"nh-analysis-box",children:(0,a.jsx)(y.default,{})})})]})}),(k||N)&&(0,a.jsx)("section",{className:"nh-ad-section",children:(0,a.jsxs)("div",{className:"nh-inner",children:[k&&(0,a.jsx)(j.NativeBannerAd,{}),N&&(0,a.jsx)(j.SmartLinkAd,{})]})}),(0,a.jsx)("section",{className:"nh-section nh-dev-section",children:(0,a.jsx)("div",{className:"nh-inner",children:(0,a.jsxs)(b.motion.div,{className:"nh-dev",initial:e?{opacity:1}:{opacity:1,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.65,ease:E},children:[(0,a.jsx)("div",{className:"nh-dev-glow","aria-hidden":"true"}),(0,a.jsxs)("div",{className:"nh-dev-main",children:[(0,a.jsx)("div",{className:"nh-dev-icon",children:(0,a.jsx)(l.Code2,{size:23})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:w("developedByLabel")}),(0,a.jsx)("h2",{children:w("developerName")}),(0,a.jsx)("p",{children:w("developerDescription")})]})]}),(0,a.jsxs)(t.default,{href:"/bot",className:"nh-launch",prefetch:!0,children:[w("launchSystem"),(0,a.jsx)(o.ChevronRight,{size:16}),(0,a.jsx)("span",{className:"nh-btn-shine","aria-hidden":"true"})]})]})})})]})}],7849)},35907,e=>{"use strict";var a=e.i(43476),t=e.i(22016),i=e.i(79432),n=e.i(68877),s=e.i(71567),r=e.i(51757),o=e.i(67927),l=e.i(52330),d=e.i(97142),c=e.i(71028),p=e.i(68590),x=e.i(41220),h=e.i(66794),g=e.i(84026),m=e.i(28623),f=e.i(64569),b=e.i(46932),u=e.i(72328),y=e.i(24574),v=e.i(85728);let j=[26,42,35,58,48,73,57,82,67,92,62,78,52,88,69,96,73,84,59,76,50,67],w=Array.from({length:20},(e,a)=>({id:a,left:(37*a+13)%100,delay:.8*a%14,duration:15+a%6*4,size:2+a%4*2.5,drift:(a%2==0?1:-1)*(15+a%3*12),opacity:.2+a%4*.2}));function k({size:e=20,className:t="",style:i}){return(0,a.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",className:t,style:i,"aria-hidden":"true",children:(0,a.jsxs)("g",{stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,a.jsx)("line",{x1:"12",y1:"2",x2:"12",y2:"22"}),(0,a.jsx)("line",{x1:"3.34",y1:"7",x2:"20.66",y2:"17"}),(0,a.jsx)("line",{x1:"3.34",y1:"17",x2:"20.66",y2:"7"}),(0,a.jsx)("path",{d:"M9.5 4 L12 6 L14.5 4"}),(0,a.jsx)("path",{d:"M9.5 20 L12 18 L14.5 20"}),(0,a.jsx)("path",{d:"M4.5 9 L7.5 10 L7.5 13"}),(0,a.jsx)("path",{d:"M19.5 15 L16.5 14 L16.5 11"}),(0,a.jsx)("path",{d:"M4.5 15 L7.5 14 L7.5 11"}),(0,a.jsx)("path",{d:"M19.5 9 L16.5 10 L16.5 13"}),(0,a.jsx)("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor",stroke:"none"})]})})}function N({size:e=180,className:t=""}){return(0,a.jsxs)("svg",{width:e,height:e,viewBox:"0 0 200 200",fill:"none",className:t,"aria-hidden":"true",children:[(0,a.jsxs)("defs",{children:[(0,a.jsxs)("radialGradient",{id:"starCore",cx:"50%",cy:"50%",r:"50%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"#ffffff",stopOpacity:"1"}),(0,a.jsx)("stop",{offset:"15%",stopColor:"#fffbe6",stopOpacity:"1"}),(0,a.jsx)("stop",{offset:"40%",stopColor:"#ffd700",stopOpacity:"0.9"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"#ff9500",stopOpacity:"0"})]}),(0,a.jsxs)("linearGradient",{id:"starBodyGold",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"#fff8c4"}),(0,a.jsx)("stop",{offset:"30%",stopColor:"#ffd700"}),(0,a.jsx)("stop",{offset:"70%",stopColor:"#d4af37"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"#8b6508"})]}),(0,a.jsxs)("linearGradient",{id:"lensFlare",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"rgba(255,215,0,0)"}),(0,a.jsx)("stop",{offset:"50%",stopColor:"rgba(255,215,0,1)"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"rgba(255,215,0,0)"})]})]}),(0,a.jsx)("circle",{cx:"100",cy:"100",r:"80",fill:"url(#starCore)"}),(0,a.jsx)("rect",{x:"20",y:"99",width:"160",height:"2",fill:"url(#lensFlare)"}),(0,a.jsx)("rect",{x:"99",y:"20",width:"2",height:"160",fill:"url(#lensFlare)"}),(0,a.jsx)("path",{d:"M100 15 L118 75 L185 80 L130 120 L150 180 L100 145 L50 180 L70 120 L15 80 L82 75 Z",fill:"#8b6508",stroke:"#ffd700",strokeWidth:"1",strokeLinejoin:"round",transform:"translate(0, 2)"}),(0,a.jsx)("path",{d:"M100 15 L118 75 L185 80 L130 120 L150 180 L100 145 L50 180 L70 120 L15 80 L82 75 Z",fill:"url(#starBodyGold)",stroke:"#fff8c4",strokeWidth:"1.5",strokeLinejoin:"round"}),(0,a.jsx)("circle",{cx:"100",cy:"100",r:"4",fill:"#ffffff"})]})}function L({className:e=""}){return(0,a.jsxs)("svg",{viewBox:"0 0 300 150",fill:"none",className:e,"aria-hidden":"true",children:[(0,a.jsxs)("defs",{children:[(0,a.jsxs)("linearGradient",{id:"trailGlow",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"rgba(255,215,0,0)"}),(0,a.jsx)("stop",{offset:"50%",stopColor:"rgba(255,215,0,0.4)"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"rgba(255,215,0,1)"})]}),(0,a.jsxs)("linearGradient",{id:"reindeerBody",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"#4a5568"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"#1a202c"})]}),(0,a.jsxs)("linearGradient",{id:"sleighBody",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,a.jsx)("stop",{offset:"0%",stopColor:"#e53e3e"}),(0,a.jsx)("stop",{offset:"100%",stopColor:"#742a2a"})]})]}),(0,a.jsx)("path",{d:"M250 60 Q270 30 300 45",stroke:"url(#trailGlow)",strokeWidth:"3",strokeDasharray:"6 4",opacity:"0.9"}),(0,a.jsx)("circle",{cx:"260",cy:"40",r:"2",fill:"#ffe066"}),(0,a.jsx)("circle",{cx:"275",cy:"35",r:"1.5",fill:"#ffe066"}),(0,a.jsx)("circle",{cx:"290",cy:"42",r:"1",fill:"#ffe066"}),(0,a.jsx)("circle",{cx:"240",cy:"55",r:"1.5",fill:"#fff"}),(0,a.jsxs)("g",{opacity:"0.6",transform:"translate(15, -15) scale(0.85)",children:[(0,a.jsx)("path",{d:"M30 80 Q45 60 60 80 Q65 90 50 100 Q35 110 25 105 Q15 90 30 80 Z",fill:"#1a202c"}),(0,a.jsx)("path",{d:"M45 70 Q60 55 75 70",stroke:"#4a5568",strokeWidth:"3"}),(0,a.jsx)("path",{d:"M30 80 L15 65 M40 75 L25 60",stroke:"#1a202c",strokeWidth:"3"})]}),(0,a.jsxs)("g",{children:[(0,a.jsx)("path",{d:"M20 80 Q35 60 50 80 Q55 90 40 100 Q25 110 15 105 Q5 90 20 80 Z",fill:"url(#reindeerBody)"}),(0,a.jsx)("path",{d:"M35 70 Q50 55 65 70",stroke:"#a0aec0",strokeWidth:"2.5",fill:"none"}),(0,a.jsx)("path",{d:"M35 70 L25 55 M45 65 L40 50",stroke:"#a0aec0",strokeWidth:"2",fill:"none"}),(0,a.jsx)("path",{d:"M20 80 L10 65 M30 75 L20 60",stroke:"#1a202c",strokeWidth:"2.5",fill:"none"})]}),(0,a.jsx)("path",{d:"M50 80 Q80 50 110 80",stroke:"#f6e05e",strokeWidth:"1.5",strokeDasharray:"4 3",fill:"none"}),(0,a.jsx)("path",{d:"M110 80 Q135 60 180 80 L190 105 Q150 125 100 105 Z",fill:"url(#sleighBody)"}),(0,a.jsx)("path",{d:"M100 105 Q150 125 190 105 L200 115 Q150 135 90 115 Z",fill:"#742a2a"}),(0,a.jsx)("path",{d:"M110 80 Q135 60 180 80 L185 85 Q135 65 105 85 Z",fill:"#d4af37"}),(0,a.jsx)("path",{d:"M190 105 L220 95 L225 105 L200 115 Z",fill:"#d4af37"}),(0,a.jsx)("circle",{cx:"145",cy:"70",r:"12",fill:"#fbd38d"}),(0,a.jsx)("path",{d:"M133 70 Q145 50 157 70 Z",fill:"#e53e3e"}),(0,a.jsx)("circle",{cx:"140",cy:"70",r:"2",fill:"#fff"}),(0,a.jsx)("circle",{cx:"150",cy:"70",r:"2",fill:"#fff"}),(0,a.jsx)("path",{d:"M143 76 Q145 80 147 76",stroke:"#fff",strokeWidth:"2",fill:"none"}),(0,a.jsx)("path",{d:"M145 82 L130 105 L165 105 L155 82 Z",fill:"#e53e3e"}),(0,a.jsx)("path",{d:"M130 105 Q145 115 165 105",stroke:"#fff",strokeWidth:"4",fill:"none"}),(0,a.jsx)("rect",{x:"165",y:"88",width:"15",height:"15",fill:"#2a9d8f",rx:"2"}),(0,a.jsx)("path",{d:"M165 93 L180 93 M172.5 88 L172.5 103",stroke:"#f6e05e",strokeWidth:"2"}),(0,a.jsx)("rect",{x:"180",y:"85",width:"12",height:"12",fill:"#d4af37",rx:"2"}),(0,a.jsx)("path",{d:"M180 89 L192 89 M186 85 L186 97",stroke:"#fff",strokeWidth:"1.5"})]})}function z({size:e=20,className:t=""}){return(0,a.jsxs)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",className:t,"aria-hidden":"true",children:[(0,a.jsx)("path",{d:"M12 22 Q8 16 4 14 Q8 12 12 14 Q10 10 12 6 Q14 10 12 14 Q16 12 20 14 Q16 16 12 22 Z",fill:"#2a9d8f",stroke:"#1e7a6e",strokeWidth:"0.5"}),(0,a.jsx)("circle",{cx:"8",cy:"16",r:"1.4",fill:"#e63946"}),(0,a.jsx)("circle",{cx:"12",cy:"18",r:"1.4",fill:"#e63946"}),(0,a.jsx)("circle",{cx:"16",cy:"16",r:"1.4",fill:"#e63946"})]})}e.s(["default",0,function(){let e=(0,u.useReducedMotion)(),{t:S}=(0,v.useLanguage)(),C=[{icon:f.Zap,title:S("featureUltraFastTitle"),text:S("featureUltraFastText")},{icon:g.ShieldCheck,title:S("featureSecureSystemTitle"),text:S("featureSecureSystemText")},{icon:x.Server,title:S("featureAlwaysReadyTitle"),text:S("featureAlwaysReadyText")}],M=[{icon:s.Bot,value:S("statBotAvailabilityValue"),label:S("statBotAvailabilityLabel")},{icon:c.Gauge,value:S("statFastResponseValue"),label:S("statFastResponseLabel")},{icon:i.Activity,value:S("statSystemMonitoringValue"),label:S("statSystemMonitoringLabel")},{icon:d.Cpu,value:S("statSmartPlatformValue"),label:S("statSmartPlatformLabel")}];return(0,a.jsxs)("main",{className:"ntech-page",children:[(0,a.jsxs)("div",{className:"page-bg",children:[(0,a.jsx)("div",{className:"sky-gradient"}),(0,a.jsx)("div",{className:"aurora-glow"}),(0,a.jsx)("div",{className:"landscape",children:(0,a.jsxs)("svg",{viewBox:"0 0 1440 320",preserveAspectRatio:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,a.jsx)("path",{fill:"rgba(10, 18, 35, 0.6)",d:"M0,192L48,176C96,160,192,128,288,138.7C384,149,480,203,576,213.3C672,224,768,192,864,165.3C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"}),(0,a.jsx)("path",{fill:"rgba(20, 35, 55, 0.8)",d:"M0,256L60,234.7C120,213,240,171,360,176C480,181,600,235,720,245.3C840,256,960,224,1080,197.3C1200,171,1320,149,1380,138.7L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"}),(0,a.jsx)("path",{fill:"#02050a",d:"M0,288L20,280L30,290L40,270L50,285L70,260L80,280L100,250L110,275L130,260L140,285L160,265L170,290L200,270L210,285L230,260L240,280L270,250L280,275L300,265L310,290L340,270L350,285L380,250L390,275L410,260L420,280L450,245L460,275L480,265L490,285L520,260L530,280L560,250L570,275L590,265L600,290L630,270L640,285L660,260L670,280L700,245L710,275L730,265L740,285L770,250L780,280L800,260L810,285L840,255L850,280L870,265L880,290L910,270L920,285L940,250L950,275L980,265L990,285L1020,260L1030,280L1060,250L1070,275L1090,265L1100,290L1130,270L1140,285L1160,260L1170,280L1200,245L1210,275L1230,265L1240,285L1270,250L1280,280L1300,260L1310,285L1340,255L1350,280L1370,265L1380,290L1410,270L1420,285L1440,260L1440,320L0,320Z"})]})}),(0,a.jsx)("div",{className:"fog"})]}),(0,a.jsxs)("div",{className:"starfield","aria-hidden":"true",children:[(0,a.jsx)("div",{className:"shooting-star shoot-1"}),(0,a.jsx)("div",{className:"shooting-star shoot-2"})]}),(0,a.jsx)("div",{className:"snow-layer","aria-hidden":"true",children:w.map(e=>(0,a.jsx)("span",{className:"snowflake",style:{left:`${e.left}%`,animationDelay:`${e.delay}s`,animationDuration:`${e.duration}s`,width:e.size,height:e.size,opacity:e.opacity,"--drift":`${e.drift}px`},children:(0,a.jsx)(k,{size:e.size})},e.id))}),(0,a.jsx)("div",{className:"flying-santa-container","aria-hidden":"true",children:(0,a.jsx)(L,{className:"flying-santa"})}),(0,a.jsx)("div",{className:"fixed-star-scene","aria-hidden":"true",children:(0,a.jsxs)("div",{className:"holo-core",children:[(0,a.jsx)("div",{className:"ring-outer"}),(0,a.jsx)("div",{className:"sparkle sp-1"}),(0,a.jsx)("div",{className:"sparkle sp-2"}),(0,a.jsx)("div",{className:"sparkle sp-3"}),(0,a.jsx)("div",{className:"sparkle sp-4"}),(0,a.jsx)("div",{className:"sparkle sp-5"}),(0,a.jsx)("div",{className:"orbit-dot dot-1"}),(0,a.jsx)("div",{className:"orbit-dot dot-2"}),(0,a.jsx)("div",{className:"orbit-dot dot-3"}),(0,a.jsx)("div",{className:"ring-a"}),(0,a.jsx)("div",{className:"ring-b"}),(0,a.jsx)("div",{className:"holo-center",children:(0,a.jsx)(N,{size:180})})]})}),(0,a.jsxs)("section",{className:"hero",children:[(0,a.jsx)("div",{className:"hero-grid"}),(0,a.jsxs)("div",{className:"hero-inner",children:[(0,a.jsxs)("div",{className:"hero-copy",children:[(0,a.jsxs)(b.motion.div,{className:"hero-badge",initial:{opacity:0,y:10},animate:{opacity:1,y:0},transition:{duration:.45},children:[(0,a.jsx)(m.Sparkles,{size:14}),S("badge")]}),(0,a.jsxs)(b.motion.div,{initial:{opacity:0,y:16},animate:{opacity:1,y:0},transition:{duration:.6,delay:.04},children:[(0,a.jsxs)("div",{className:"brand-line",children:[(0,a.jsx)("span",{}),"E TECH OFC",(0,a.jsx)(z,{size:16})]}),(0,a.jsxs)("div",{className:"headline-zone",children:[(0,a.jsx)("div",{className:"headline-backdrop",children:(0,a.jsx)("div",{className:"aura-glow"})}),(0,a.jsxs)("h1",{className:"hero-title",children:[(0,a.jsx)("span",{children:S("heroTitleLine1")}),(0,a.jsx)("span",{children:S("heroTitleLine2")}),(0,a.jsx)("strong",{children:S("heroTitleStrong")})]}),(0,a.jsx)("div",{className:"headline-glass"})]}),(0,a.jsx)("p",{className:"hero-text",children:S("heroText")})]}),(0,a.jsxs)(b.motion.div,{className:"hero-actions",initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.5,delay:.13},children:[(0,a.jsxs)(t.default,{href:"/bot",className:"primary-btn",prefetch:!0,children:[(0,a.jsx)(s.Bot,{size:19}),(0,a.jsx)("span",{children:S("ctaCreateBot")}),(0,a.jsx)(o.ChevronRight,{size:18})]}),(0,a.jsxs)(t.default,{href:"/settings",className:"secondary-btn",prefetch:!0,children:[(0,a.jsx)(h.Settings,{size:19}),(0,a.jsx)("span",{children:S("ctaSystemSettings")})]})]}),(0,a.jsxs)("div",{className:"trust-row",children:[(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:14})," ",S("trustFastPairing")]}),(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:14})," ",S("trustSecureSystem")]}),(0,a.jsxs)("span",{children:[(0,a.jsx)(r.CheckCircle2,{size:14})," ",S("trustEasyControl")]})]})]}),(0,a.jsxs)(b.motion.div,{className:"system-wrap",initial:{opacity:0,scale:.97,y:18},animate:{opacity:1,scale:1,y:0},transition:{duration:.75,delay:.1},children:[(0,a.jsxs)("div",{className:"floating-card floating-left",children:[(0,a.jsx)("span",{}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:S("floatingBotStatusLabel")}),(0,a.jsx)("b",{children:S("floatingBotStatusValue")})]})]}),(0,a.jsxs)("div",{className:"system-card",children:[(0,a.jsx)("div",{className:"system-glow"}),(0,a.jsxs)("div",{className:"system-header",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:S("statusLabel")}),(0,a.jsx)("h2",{children:S("statusSystemName")})]}),(0,a.jsxs)("div",{className:"online-pill",children:[(0,a.jsx)("i",{}),S("statusOnline")]})]}),(0,a.jsx)("div",{className:"stats-grid",children:M.map(e=>{let t=e.icon;return(0,a.jsxs)("div",{className:"stat-card",children:[(0,a.jsx)("div",{className:"stat-icon",children:(0,a.jsx)(t,{size:14})}),(0,a.jsx)("strong",{children:e.value}),(0,a.jsx)("span",{children:e.label})]},e.label)})}),(0,a.jsxs)("div",{className:"activity-card",children:[(0,a.jsxs)("div",{className:"activity-header",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:S("activityLabel")}),(0,a.jsx)("b",{children:S("activityTitle")})]}),(0,a.jsxs)("div",{className:"live",children:[(0,a.jsx)("i",{}),S("activityLive")]})]}),(0,a.jsxs)("div",{className:"chart",children:[(0,a.jsxs)("div",{className:"chart-grid",children:[(0,a.jsx)("span",{}),(0,a.jsx)("span",{}),(0,a.jsx)("span",{}),(0,a.jsx)("span",{})]}),(0,a.jsx)("div",{className:"chart-bars",children:j.map((e,t)=>(0,a.jsx)("span",{style:{height:`${e}%`,animationDelay:`${45*t}ms`}},t))})]})]}),(0,a.jsxs)("div",{className:"status-grid",children:[(0,a.jsxs)("div",{className:"engine-card",children:[(0,a.jsx)("div",{className:"engine-icon",children:(0,a.jsx)(p.MessageSquare,{size:16})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:S("engineResponseLabel")}),(0,a.jsxs)("strong",{children:[S("engineResponseValue"),(0,a.jsx)("em",{children:S("engineResponseStatus")})]})]})]}),(0,a.jsxs)("div",{className:"engine-card",children:[(0,a.jsx)("div",{className:"engine-icon",children:(0,a.jsx)(g.ShieldCheck,{size:16})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("small",{children:S("engineSecurityLabel")}),(0,a.jsxs)("strong",{children:[S("engineSecurityValue"),(0,a.jsx)("em",{children:S("engineSecurityStatus")})]})]})]})]}),!e&&(0,a.jsx)("div",{className:"scan-line"})]})]})]})]}),(0,a.jsx)("section",{className:"features-section",children:(0,a.jsxs)("div",{className:"section-inner",children:[(0,a.jsxs)(b.motion.div,{className:"section-heading",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.2},transition:{duration:.55},children:[(0,a.jsxs)("div",{className:"kicker",children:[(0,a.jsx)("span",{}),S("featuresKicker")]}),(0,a.jsxs)("h2",{children:[S("featuresHeadingLine1"),(0,a.jsx)("span",{children:S("featuresHeadingLine2")})]}),(0,a.jsx)("p",{children:S("featuresSubtitle")})]}),(0,a.jsx)("div",{className:"feature-grid",children:C.map((t,i)=>{let s=t.icon;return(0,a.jsxs)(b.motion.div,{className:"feature-card",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.15},transition:{duration:.45,delay:.06*i},whileHover:e?void 0:{y:-5},children:[(0,a.jsx)("div",{className:"feature-icon",children:(0,a.jsx)(s,{size:20})}),(0,a.jsx)("h3",{children:t.title}),(0,a.jsx)("p",{children:t.text}),(0,a.jsxs)("div",{className:"feature-link",children:[S("featureExplore"),(0,a.jsx)(n.ArrowRight,{size:13})]}),(0,a.jsx)("div",{className:"feature-deco","aria-hidden":"true",children:(0,a.jsx)(k,{size:80})})]},t.title)})})]})}),(0,a.jsx)("section",{className:"diagnostics-section",children:(0,a.jsxs)("div",{className:"section-inner diagnostics-inner",children:[(0,a.jsxs)(b.motion.div,{className:"diagnostics-header",initial:{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.18},transition:{duration:.5,ease:[.22,1,.36,1]},children:[(0,a.jsxs)("div",{children:[(0,a.jsxs)("div",{className:"kicker",children:[(0,a.jsx)("span",{}),S("diagnosticsKicker")]}),(0,a.jsx)("h2",{children:S("diagnosticsHeading")}),(0,a.jsx)("p",{children:S("diagnosticsSubtitle")})]}),(0,a.jsxs)("div",{className:"operational",children:[(0,a.jsx)("span",{}),S("diagnosticsOperational")]})]}),(0,a.jsxs)(b.motion.div,{className:"analysis-stage",initial:e?{opacity:0}:{opacity:0,y:45,scale:.965},whileInView:e?{opacity:1}:{opacity:1,y:0,scale:1},viewport:{once:!0,amount:.12,margin:"0px 0px -80px 0px"},transition:{duration:e?.2:.8,ease:[.16,1,.3,1]},children:[(0,a.jsx)("div",{className:"analysis-glow"}),(0,a.jsx)("div",{className:"analysis-top-line"}),(0,a.jsx)("div",{className:"analysis-box",children:(0,a.jsx)(y.default,{})}),!e&&(0,a.jsx)(b.motion.div,{className:"analysis-scan",initial:{top:"0%",opacity:0},whileInView:{top:"100%",opacity:[0,.75,0]},viewport:{once:!0,amount:.12},transition:{duration:1.8,ease:"linear",delay:.25}})]})]})}),(0,a.jsx)("section",{className:"developer-section",children:(0,a.jsx)("div",{className:"section-inner",children:(0,a.jsxs)(b.motion.div,{className:"developer-card",initial:{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.15},transition:{duration:.55},children:[(0,a.jsx)("div",{className:"developer-glow"}),(0,a.jsxs)("div",{className:"developer-main",children:[(0,a.jsx)("div",{className:"developer-icon",children:(0,a.jsx)(l.Code2,{size:23})}),(0,a.jsxs)("div",{children:[(0,a.jsx)("span",{children:S("developedByLabel")}),(0,a.jsx)("h2",{children:S("developerName")}),(0,a.jsx)("p",{children:S("developerDescription")})]})]}),(0,a.jsxs)(t.default,{href:"/bot",className:"launch-button",prefetch:!0,children:[S("launchSystem"),(0,a.jsx)(o.ChevronRight,{size:16})]})]})})}),(0,a.jsx)("style",{dangerouslySetInnerHTML:{__html:`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        html { scroll-behavior: auto; }
        body { margin: 0; background: #02050a; overflow-x: hidden; }

        .ntech-page {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          overflow-x: clip;
          color: #fff;
          background: transparent;
          font-family: "Outfit","Inter",system-ui,sans-serif;
          isolation: isolate;
          -webkit-font-smoothing: antialiased;
          text-rendering: optimizeLegibility;
        }

        /* ============ REALISTIC CINEMATIC BACKGROUND ============ */
        .page-bg {
          position: fixed;
          inset: 0;
          z-index: -20;
          pointer-events: none;
          overflow: hidden;
          background: #02050a;
        }

        .sky-gradient {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 50% -20%, rgba(15, 35, 70, 0.7) 0%, transparent 60%),
            linear-gradient(180deg, #02050a 0%, #050c17 40%, #010204 100%);
        }

        .aurora-glow {
          position: absolute;
          top: 0; left: 10%;
          width: 80%; height: 60%;
          background: radial-gradient(ellipse at 30% 20%, rgba(42, 157, 143, 0.08) 0%, transparent 60%),
                      radial-gradient(ellipse at 70% 30%, rgba(230, 57, 70, 0.05) 0%, transparent 60%);
          animation: auroraMove 20s ease-in-out infinite alternate;
        }

        .landscape {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 400px;
          display: flex;
          align-items: flex-end;
        }
        .landscape svg { width: 100%; height: 100%; display: block; }

        .fog {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 250px;
          background: linear-gradient(to top, rgba(2, 5, 10, 1) 0%, rgba(2, 5, 10, 0.8) 30%, transparent 100%);
          pointer-events: none;
        }

        .starfield {
          position: fixed;
          inset: 0;
          z-index: -18;
          pointer-events: none;
          background-image:
            radial-gradient(1.5px 1.5px at 10% 20%, rgba(255,255,255,.9), transparent 100%),
            radial-gradient(1px 1px at 25% 45%, rgba(255,255,255,.7), transparent 100%),
            radial-gradient(2px 2px at 45% 15%, rgba(200,220,255,.9), transparent 100%),
            radial-gradient(1px 1px at 65% 35%, rgba(255,255,255,.8), transparent 100%),
            radial-gradient(1.5px 1.5px at 85% 25%, rgba(255,255,255,.6), transparent 100%);
          animation: starTwinkle 5s ease-in-out infinite alternate;
        }

        .shooting-star {
          position: absolute; width: 120px; height: 1.5px;
          background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,1));
          border-radius: 50%; opacity: 0;
        }
        .shoot-1 { top: 12%; left: 20%; animation: shootStar 10s linear infinite 3s; }
        .shoot-2 { top: 30%; left: 70%; animation: shootStar 15s linear infinite 8s; }

        .snow-layer { position: fixed; inset: 0; z-index: -15; pointer-events: none; overflow: hidden; }
        .snowflake {
          position: absolute; top: -6vh; color: #fff;
          animation-name: snowfall; animation-timing-function: linear; animation-iteration-count: infinite;
          will-change: transform, opacity; text-shadow: 0 0 6px rgba(255,255,255,0.8);
        }
        @keyframes snowfall {
          0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: .8; }
          100% { transform: translate3d(var(--drift, 20px), 115vh, 0) rotate(360deg); opacity: 0; }
        }

        /* ============ PREMIUM FLYING SANTA (Pure CSS Animation) ============ */
        .flying-santa-container {
          position: fixed;
          z-index: 10;
          pointer-events: none;
          top: 20%;
          left: 0;
          width: 220px;
          will-change: transform;
          animation: flySanta 28s linear infinite;
          filter: drop-shadow(0 15px 25px rgba(0,0,0,0.6));
        }
        
        @keyframes flySanta {
          0% { transform: translate3d(-30vw, 0, 0) rotate(-5deg) scale(0.8); opacity: 0; }
          5% { opacity: 1; }
          35% { transform: translate3d(120vw, -12vh, 0) rotate(5deg) scale(0.9); opacity: 1; }
          40% { opacity: 0; }
          100% { transform: translate3d(120vw, -12vh, 0) rotate(5deg) scale(0.9); opacity: 0; }
        }

        /* ============ UPGRADED FIXED STAR SCENE ============ */
        .fixed-star-scene {
          position: fixed;
          top: 10%;
          right: 5%;
          width: 450px; height: 450px;
          z-index: -1; 
          pointer-events: none;
          display: flex; align-items: center; justify-content: center;
          opacity: 0.85;
        }

        .holo-core {
          position: relative;
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
        }
        
        .holo-center {
          position: absolute;
          animation: starBob 6s ease-in-out infinite;
          filter: drop-shadow(0 0 30px rgba(255,215,0,0.4));
        }

        /* New Outer Premium Ring */
        .ring-outer {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          border: 1px dashed rgba(212,175,55,0.15);
          animation: holoSpin 40s linear infinite reverse;
        }
        
        .ring-a, .ring-b {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(212,175,55,.3);
        }
        .ring-a { width: 280px; height: 280px; border-color: rgba(230,57,70,.4); border-style: dashed; animation: holoSpin 20s linear infinite; }
        .ring-b { width: 380px; height: 380px; border-color: rgba(212,175,55,.2); animation: holoSpinReverse 30s linear infinite; }

        /* New Orbiting Stars (Premium Vibe) */
        .orbit-dot {
          position: absolute; width: 8px; height: 8px; border-radius: 50%;
          background: radial-gradient(circle, #fff 0%, #d4af37 50%, transparent 100%);
          box-shadow: 0 0 15px 3px rgba(212,175,55,0.6);
        }
        .dot-1 { animation: orbit1 15s linear infinite; }
        .dot-2 { width: 6px; height: 6px; background: radial-gradient(circle, #fff 0%, #e63946 50%, transparent 100%); box-shadow: 0 0 15px 3px rgba(230,57,70,0.6); animation: orbit2 20s linear infinite; }
        .dot-3 { width: 5px; height: 5px; animation: orbit3 25s linear infinite; }

        /* New Twinkling Sparkles */
        .sparkle {
          position: absolute; border-radius: 50%;
          background: #fff; box-shadow: 0 0 10px 2px rgba(255, 215, 0, 0.8);
          animation: twinkle 3s ease-in-out infinite alternate;
        }
        .sp-1 { top: 10%; left: 20%; width: 6px; height: 6px; animation-delay: 0s; }
        .sp-2 { top: 80%; left: 15%; width: 4px; height: 4px; animation-delay: -1s; }
        .sp-3 { top: 15%; right: 25%; width: 5px; height: 5px; animation-delay: -2s; }
        .sp-4 { bottom: 10%; right: 20%; width: 7px; height: 7px; animation-delay: -0.5s; }
        .sp-5 { top: 50%; left: 5%; width: 3px; height: 3px; animation-delay: -1.5s; }

        @keyframes twinkle {
          0% { transform: scale(0.5); opacity: 0.3; }
          100% { transform: scale(1.5); opacity: 1; }
        }
        @keyframes orbit1 {
          0% { transform: rotate(0deg) translateX(250px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(250px) rotate(-360deg); }
        }
        @keyframes orbit2 {
          0% { transform: rotate(120deg) translateX(190px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(190px) rotate(-480deg); }
        }
        @keyframes orbit3 {
          0% { transform: rotate(240deg) translateX(140px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(140px) rotate(-600deg); }
        }

        /* ============ HERO ============ */
        .hero { position: relative; min-height: 780px; overflow: hidden; }
        
        .hero-grid {
          position: absolute; inset: 0; opacity: .03; z-index: 0;
          background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px);
          background-size: 80px 80px; mask-image: linear-gradient(to bottom, black, transparent 80%);
        }

        .hero-inner {
          position: relative; z-index: 4;
          width: min(1220px,calc(100% - 40px));
          min-height: 780px; margin: 0 auto;
          padding: 20px 0 80px;
          display: grid; grid-template-columns: 1.02fr .98fr;
          align-items: center; gap: 70px;
        }
        .hero-copy { max-width: 650px; }

        .hero-badge {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 10px 16px;
          border: 1px solid rgba(212,175,55,.4);
          border-radius: 999px;
          background: rgba(10,20,35,0.8);
          color: #ffe066; font-size: 10px; font-weight: 800;
          letter-spacing: .14em; text-transform: uppercase;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1), 0 0 20px rgba(212,175,55,.15);
          backdrop-filter: blur(10px);
        }

        .brand-line {
          display: flex; align-items: center; gap: 9px;
          margin-top: 22px; color: rgba(255,255,255,.7);
          font-size: 10px; font-weight: 900; letter-spacing: .24em;
        }
        .brand-line span { width: 30px; height: 1px; background: #e63946; box-shadow: 0 0 10px #e63946; }

        .headline-zone { position: relative; margin-top: 9px; isolation: isolate; }
        .headline-glass {
          position: absolute; left: -12%; right: -12%; top: 8%; bottom: 3%;
          z-index: 1; border-radius: 45%;
          background: radial-gradient(ellipse at center, rgba(2,5,10,.2) 0%, rgba(2,5,10,.4) 38%, transparent 74%);
          pointer-events: none;
        }
        .headline-backdrop {
          position: absolute; left: 0; right: 0; top: -10%; bottom: -10%;
          z-index: 0; overflow: hidden; pointer-events: none;
        }

        .hero-title {
          position: relative; z-index: 3; margin: 0;
          font-size: clamp(48px,6vw,86px);
          font-weight: 950; line-height: .96; letter-spacing: -.06em;
        }
        .hero-title > span, .hero-title strong { display: block; position: relative; }
        .hero-title > span { text-shadow: 0 4px 20px rgba(0,0,0,0.8); }
        .hero-title strong {
          margin-top: 6px;
          background: linear-gradient(100deg, #e63946, #d4af37, #2a9d8f, #d4af37, #e63946);
          background-size: 300% auto; color: transparent;
          -webkit-background-clip: text; background-clip: text;
          animation: titleFlow 10s linear infinite;
          filter: drop-shadow(0 0 25px rgba(212,175,55,0.3));
        }
        .hero-text {
          position: relative; z-index: 4;
          max-width: 610px; margin: 18px 0 0;
          color: rgba(255,255,255,.75); font-size: 15px; line-height: 1.85;
          text-shadow: 0 2px 10px rgba(0,0,0,0.8);
        }

        .hero-actions {
          position: relative; z-index: 5;
          display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px;
        }
        .primary-btn, .secondary-btn, .launch-button {
          position: relative; overflow: hidden; text-decoration: none;
          touch-action: manipulation; -webkit-tap-highlight-color: transparent;
          user-select: none; transition: transform .3s cubic-bezier(0.175, 0.885, 0.32, 1.275), background .3s ease, border-color .3s ease, box-shadow .3s ease;
          will-change: transform;
        }
        .primary-btn, .secondary-btn {
          min-height: 56px; display: inline-flex; align-items: center; justify-content: center;
          gap: 10px; padding: 0 24px; border-radius: 16px;
          font-size: 13px; font-weight: 850; cursor: pointer;
        }

        .primary-btn {
          color: #fff;
          background: linear-gradient(135deg, #e63946 0%, #a8222d 50%, #5e0b12 100%);
          border: 1px solid rgba(212,175,55,.6);
          box-shadow: 0 10px 30px rgba(230,57,70,.4), inset 0 1px 0 rgba(255,255,255,.3);
        }
        .primary-btn::before {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(212,175,55,.4) 50%, transparent 70%);
          transform: translateX(-100%); animation: buttonShimmer 4s ease-in-out infinite;
          pointer-events: none;
        }
        .primary-btn:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 15px 40px rgba(230,57,70,.5), 0 0 30px rgba(212,175,55,.3), inset 0 1px 0 rgba(255,255,255,.4);
        }
        .primary-btn:active { transform: translateY(0) scale(1); }

        .secondary-btn {
          color: rgba(255,255,255,.95);
          border: 1px solid rgba(212,175,55,.3);
          background: rgba(10,20,35,0.7);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
          backdrop-filter: blur(10px);
        }
        .secondary-btn:hover {
          transform: translateY(-3px) scale(1.02); border-color: rgba(212,175,55,.5); background: rgba(212,175,55,.15);
          box-shadow: 0 10px 30px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.2);
        }
        .secondary-btn:active { transform: translateY(0) scale(1); }

        .trust-row {
          position: relative; z-index: 5;
          display: flex; flex-wrap: wrap; gap: 16px; margin-top: 23px;
          color: rgba(255,255,255,.6); font-size: 9px; font-weight: 700;
          letter-spacing: .10em; text-transform: uppercase;
        }
        .trust-row span { display: flex; align-items: center; gap: 6px; }
        .trust-row svg { color: #d4af37; filter: drop-shadow(0 0 5px rgba(212,175,55,.5)); }

        /* ============ SYSTEM CARD (UPGRADED PREMIUM GLASS) ============ */
        .system-wrap { position: relative; z-index: 5; width: 100%; max-width: 590px; margin-left: auto; }

        .system-card {
          position: relative; overflow: hidden; padding: 20px;
          border: 1px solid rgba(212,175,55,.35);
          border-radius: 30px;
          background: linear-gradient(145deg, rgba(15,25,45,0.85) 0%, rgba(5,8,15,0.95) 100%);
          backdrop-filter: blur(20px);
          box-shadow: 0 40px 100px rgba(0,0,0,.9), 0 0 60px rgba(230,57,70,.1), inset 0 1px 0 rgba(255,255,255,.2), inset 0 -1px 0 rgba(212,175,55,.15);
          animation: systemCardBob 8s ease-in-out infinite; will-change: transform;
        }
        .system-glow {
          position: absolute; width: 350px; height: 250px;
          left: 20%; top: -120px; border-radius: 50%;
          background: radial-gradient(circle, rgba(212,175,55,.2) 0%, rgba(230,57,70,.1) 45%, transparent 70%);
          pointer-events: none;
        }

        .system-header {
          position: relative; z-index: 2;
          display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
        }
        .system-header small, .activity-header small, .engine-card small {
          display: block; color: rgba(255,255,255,.5);
          font-size: 7px; font-weight: 800; letter-spacing: .20em; text-transform: uppercase;
        }
        .system-header h2 { margin: 6px 0 0; font-size: 22px; font-weight: 950; letter-spacing: -.025em; text-shadow: 0 2px 10px rgba(0,0,0,.5); }
        .online-pill, .operational {
          display: flex; align-items: center; gap: 7px;
          border: 1px solid rgba(61,220,151,.4); border-radius: 999px;
          background: rgba(61,220,151,.15); color: #6fe499;
          font-size: 8px; font-weight: 900; letter-spacing: .14em; white-space: nowrap;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
        }
        .online-pill { padding: 8px 12px; }
        .online-pill i, .live i, .operational span {
          width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%;
          background: #3ddc97; box-shadow: 0 0 8px rgba(61,220,151,.8);
        }

        .stats-grid {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; margin-top: 16px;
        }
        .stat-card {
          padding: 12px; border: 1px solid rgba(255,255,255,.08); border-radius: 16px;
          background: rgba(255,255,255,.03); box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
        }
        .stat-icon {
          display: flex; align-items: center; justify-content: center;
          width: 30px; height: 30px; border-radius: 9px;
          background: linear-gradient(135deg, rgba(230,57,70,.3), rgba(212,175,55,.2));
          color: #f0d883; border: 1px solid rgba(212,175,55,.3);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15);
        }
        .stat-card strong { display: block; margin-top: 10px; font-size: 17px; font-weight: 950; text-shadow: 0 2px 5px rgba(0,0,0,.5); }
        .stat-card span {
          display: block; margin-top: 2px; overflow: hidden; color: rgba(255,255,255,.5);
          font-size: 6.5px; font-weight: 700; letter-spacing: .08em; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap;
        }

        .activity-card {
          position: relative; z-index: 2; overflow: hidden; margin-top: 10px; padding: 15px;
          border: 1px solid rgba(212,175,55,.2); border-radius: 20px;
          background: rgba(0,0,0,.4); box-shadow: inset 0 2px 10px rgba(0,0,0,.5);
        }
        .activity-header { display: flex; align-items: center; justify-content: space-between; }
        .activity-header b { display: block; margin-top: 5px; font-size: 12px; font-weight: 850; }
        .live {
          display: flex; align-items: center; gap: 5px; color: #ff6b6b;
          font-size: 7px; font-weight: 900; letter-spacing: .13em;
        }
        .live i {
          background: #ff4757; box-shadow: 0 0 8px rgba(255,71,87,.8);
          animation: livePulse 1.7s ease-in-out infinite;
        }

        .chart { position: relative; height: 160px; margin-top: 14px; }
        .chart-grid { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; }
        .chart-grid span { width: 100%; height: 1px; border-top: 1px dashed rgba(255,255,255,.1); }
        .chart-bars { position: absolute; inset: 0; display: flex; align-items: flex-end; gap: 5px; padding: 2px 0; }
        .chart-bars span {
          flex: 1; min-width: 3px; border-radius: 8px 8px 2px 2px;
          background: linear-gradient(to top, rgba(230,57,70,1), rgba(212,175,55,.9));
          transform-origin: bottom; animation: barAppear .6s ease-out both;
          will-change: transform, opacity; box-shadow: 0 0 10px rgba(212,175,55,.2);
        }

        .status-grid {
          position: relative; z-index: 2; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;
        }
        .engine-card {
          display: flex; align-items: center; gap: 10px; padding: 12px;
          border: 1px solid rgba(255,255,255,.08); border-radius: 16px;
          background: rgba(255,255,255,.03); box-shadow: inset 0 1px 0 rgba(255,255,255,.05);
        }
        .engine-icon {
          display: flex; align-items: center; justify-content: center;
          width: 32px; height: 32px; flex-shrink: 0; border-radius: 10px;
          background: linear-gradient(135deg, rgba(230,57,70,.3), rgba(212,175,55,.2));
          color: #f0d883; border: 1px solid rgba(212,175,55,.3);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15);
        }
        .engine-card strong { display: flex; align-items: baseline; gap: 6px; margin-top: 4px; font-size: 13px; font-weight: 900; }
        .engine-card em { color: #3ddc97; font-size: 7px; font-style: normal; text-shadow: 0 0 5px rgba(61,220,151,.5); }

        .scan-line {
          position: absolute; left: 0; top: 15%; width: 100%; height: 1px; z-index: 5;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.8), transparent);
          pointer-events: none; animation: scanMove 6s linear infinite; will-change: top, opacity;
        }

        .floating-card {
          position: absolute; z-index: 8; display: flex; align-items: center; gap: 9px; padding: 10px 12px;
          border: 1px solid rgba(212,175,55,.4); border-radius: 12px; background: rgba(5,10,15,0.95);
          box-shadow: 0 15px 30px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.15);
        }
        .floating-left { left: -35px; bottom: 40px; }
        .floating-card > span {
          width: 6px; height: 6px; flex-shrink: 0; border-radius: 50%;
          background: #3ddc97; box-shadow: 0 0 8px rgba(61,220,151,.8);
        }
        .floating-card small { display: block; color: rgba(255,255,255,.6); font-size: 6px; font-weight: 800; letter-spacing: .13em; }
        .floating-card b { display: block; margin-top: 3px; color: rgba(255,255,255,.95); font-size: 8px; font-weight: 900; }

        /* ============ FEATURES ============ */

        .features-section { position: relative; z-index: 6; padding: 100px 0 85px; }
        .section-inner { width: min(1200px,calc(100% - 40px)); margin: 0 auto; }
        .kicker { display: flex; align-items: center; gap: 8px; color: #d4af37; font-size: 9px; font-weight: 900; letter-spacing: .22em; text-shadow: 0 0 10px rgba(212,175,55,.3); }
        .kicker span { width: 25px; height: 1px; background: linear-gradient(90deg, #e63946, #d4af37); }
        .section-heading { max-width: 700px; }
        .section-heading h2 { margin: 15px 0 0; font-size: clamp(32px,4.7vw,52px); font-weight: 950; line-height: 1; letter-spacing: -.05em; }
        .section-heading h2 span { display: block; color: rgba(255,255,255,.45); }
        .section-heading p { margin: 17px 0 0; color: rgba(255,255,255,.55); font-size: 13px; line-height: 1.8; }

        .feature-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; margin-top: 45px; }
        .feature-card {
          position: relative; overflow: hidden; min-height: 230px; padding: 28px;
          border: 1px solid rgba(255,255,255,.1); border-radius: 24px;
          background: linear-gradient(145deg, rgba(15,25,45,0.85), rgba(5,8,15,0.95));
          backdrop-filter: blur(10px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1), 0 25px 50px rgba(0,0,0,.6);
          transition: transform .4s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color .4s ease, box-shadow .4s ease; will-change: transform;
        }
        .feature-card:hover {
          border-color: rgba(212,175,55,.4);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.2), 0 30px 60px rgba(0,0,0,.8), 0 0 40px rgba(212,175,55,.15);
          transform: translateY(-8px) scale(1.02);
        }
        .feature-icon {
          display: flex; align-items: center; justify-content: center;
          width: 50px; height: 50px; border: 1px solid rgba(212,175,55,.4); border-radius: 15px;
          background: linear-gradient(135deg, rgba(230,57,70,.3), rgba(212,175,55,.2));
          color: #f0d883; box-shadow: inset 0 1px 0 rgba(255,255,255,.2);
        }
        .feature-card h3 { margin: 22px 0 0; font-size: 19px; font-weight: 900; position: relative; z-index: 2; }
        .feature-card p { max-width: 290px; margin: 10px 0 0; color: rgba(255,255,255,.55); font-size: 12.5px; line-height: 1.75; position: relative; z-index: 2; }
        .feature-link { display: flex; align-items: center; gap: 6px; margin-top: 24px; color: #d4af37; font-size: 8.5px; font-weight: 900; letter-spacing: .16em; text-transform: uppercase; position: relative; z-index: 2; text-shadow: 0 0 10px rgba(212,175,55,.3); }
        
        .feature-deco {
          position: absolute; right: -20px; bottom: -20px; color: rgba(212,175,55,.05); pointer-events: none;
          transform: rotate(-15deg); transition: transform .6s cubic-bezier(0.175, 0.885, 0.32, 1.275), color .6s ease;
        }
        .feature-card:hover .feature-deco { transform: rotate(0deg) scale(1.2); color: rgba(212,175,55,.2); }

        /* ============ DIAGNOSTICS & DEVELOPER ============ */
        .diagnostics-section { position: relative; z-index: 6; padding: 15px 0 110px; }
        .diagnostics-inner { position: relative; }
        .diagnostics-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 25px; margin-bottom: 30px; }
        .diagnostics-header h2 { margin: 12px 0 0; font-size: clamp(29px,4vw,46px); font-weight: 950; letter-spacing: -.045em; }
        .diagnostics-header p { margin: 7px 0 0; color: rgba(255,255,255,.55); font-size: 12px; }
        .operational { padding: 10px 14px; }

        .analysis-stage { position: relative; width: 100%; min-height: 560px; isolation: isolate; transform-origin: center top; will-change: transform, opacity; }
        .analysis-box {
          position: relative; width: 100%; min-height: 560px; overflow: hidden; padding: 12px;
          border: 1px solid rgba(212,175,55,.35); border-radius: 32px; 
          background: rgba(4,8,15,.95); backdrop-filter: blur(20px);
          box-shadow: 0 50px 120px rgba(0,0,0,.9), 0 0 80px rgba(230,57,70,.15), inset 0 1px 0 rgba(212,175,55,.25);
          isolation: isolate;
        }
        .analysis-box > * { position: relative; z-index: 2; width: 100%; max-width: none; }
        .analysis-glow {
          position: absolute; left: 50%; top: 0; width: 70%; height: 200px; transform: translateX(-50%); border-radius: 50%;
          background: radial-gradient(circle, rgba(212,175,55,.2) 0%, rgba(230,57,70,.08) 40%, transparent 65%);
          pointer-events: none; z-index: -2;
        }
        .analysis-top-line {
          position: absolute; left: 5%; right: 5%; top: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(212,175,55,.7), transparent);
          z-index: 3; pointer-events: none;
        }
        .analysis-scan {
          position: absolute; left: 2%; right: 2%; height: 2px; z-index: 8; border-radius: 999px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.3), rgba(240,216,131,1), rgba(212,175,55,.3), transparent);
          box-shadow: 0 0 15px rgba(212,175,55,.9); pointer-events: none; transform: translateY(-50%); will-change: top, opacity;
        }

        .developer-section { position: relative; z-index: 6; padding: 0 0 100px; }
        .developer-card {
          position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between;
          gap: 30px; padding: 32px; border: 1px solid rgba(212,175,55,.3); border-radius: 28px;
          background: linear-gradient(135deg, rgba(15,25,45,0.9) 0%, rgba(5,8,15,0.98) 100%);
          backdrop-filter: blur(20px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15), 0 30px 80px rgba(0,0,0,.8);
        }
        .developer-glow {
          position: absolute; right: -60px; top: -100px; width: 280px; height: 280px; border-radius: 50%;
          background: radial-gradient(circle, rgba(212,175,55,.25) 0%, rgba(230,57,70,.1) 40%, transparent 70%);
          pointer-events: none;
        }
        .developer-main { position: relative; z-index: 2; display: flex; align-items: center; gap: 18px; }
        .developer-icon {
          display: flex; align-items: center; justify-content: center; width: 60px; height: 60px; flex-shrink: 0;
          border: 1px solid rgba(212,175,55,.4); border-radius: 18px;
          background: linear-gradient(135deg, rgba(230,57,70,.3), rgba(212,175,55,.2));
          color: #f0d883; box-shadow: inset 0 1px 0 rgba(255,255,255,.2);
        }
        .developer-main > div > span { color: #d4af37; font-size: 9px; font-weight: 900; letter-spacing: .17em; }
        .developer-main h2 { margin: 5px 0 0; font-size: 22px; font-weight: 950; }
        .developer-main p { max-width: 650px; margin: 8px 0 0; color: rgba(255,255,255,.55); font-size: 12.5px; line-height: 1.7; }
        
        .launch-button {
          position: relative; z-index: 2; min-height: 48px; display: inline-flex; align-items: center; justify-content: center;
          gap: 8px; flex-shrink: 0; padding: 0 20px; border-radius: 14px; color: #fff;
          background: linear-gradient(135deg, #ff4d5a, #8b0000); border: 1px solid rgba(212,175,55,.5);
          font-size: 11px; font-weight: 900; cursor: pointer; box-shadow: 0 10px 30px rgba(230,57,70,.4), inset 0 1px 0 rgba(255,255,255,.3);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .launch-button::before {
          content: ""; position: absolute; inset: 0; background: linear-gradient(120deg, transparent 30%, rgba(212,175,55,.5) 50%, transparent 70%);
          transform: translateX(-100%); animation: buttonShimmer 4s ease-in-out infinite; border-radius: inherit; pointer-events: none;
        }
        .launch-button:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 15px 40px rgba(230,57,70,.5), 0 0 30px rgba(212,175,55,.4); }
        .launch-button:active { transform: translateY(0) scale(1); }

        /* ============ KEYFRAMES ============ */
        @keyframes auroraMove {
          0% { transform: translate3d(-2%, 0, 0) scale(1); opacity: .7; }
          50% { transform: translate3d(2%, -2%, 0) scale(1.02); opacity: 1; }
          100% { transform: translate3d(0, 2%, 0) scale(1); opacity: .7; }
        }
        @keyframes titleFlow { to { background-position: 300% center; } }
        @keyframes buttonShimmer { 0%, 60% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes starBob { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-8px) scale(1.02); } }
        @keyframes holoSpin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes holoSpinReverse { from { transform: translate(-50%,-50%) rotate(360deg); } to { transform: translate(-50%,-50%) rotate(0deg); } }
        @keyframes livePulse { 0%, 100% { transform: scale(.8); opacity: .4; } 50% { transform: scale(1.2); opacity: 1; } }
        @keyframes barAppear { from { transform: scaleY(.08); opacity: .2; } to { transform: scaleY(1); opacity: 1; } }
        @keyframes scanMove { 0% { top: 15%; opacity: 0; } 15% { opacity: .6; } 50% { opacity: .4; } 85% { opacity: .6; } 100% { top: 88%; opacity: 0; } }
        @keyframes systemCardBob { 0%, 100% { transform: translate3d(0, 0, 0); } 50% { transform: translate3d(0, -6px, 0); } }
        @keyframes starTwinkle { 0% { opacity: .6; } 100% { opacity: 1; } }
        @keyframes shootStar {
          0% { transform: translate3d(0, 0, 0) rotate(-35deg); opacity: 0; }
          10% { opacity: 1; }
          30% { transform: translate3d(-250px, 180px, 0) rotate(-35deg); opacity: 0; }
          100% { opacity: 0; }
        }

        /* ============ RESPONSIVE ============ */
        @media (max-width: 1250px) {
          .hero-inner { gap: 45px; }
          .fixed-star-scene { right: 2%; width: 400px; height: 400px; opacity: 0.8; }
          .ring-outer { width: 450px; height: 450px; }
          .dot-1 { animation: orbit1-sm 15s linear infinite; }
          .dot-2 { animation: orbit2-sm 20s linear infinite; }
          .dot-3 { animation: orbit3-sm 25s linear infinite; }
        }
        @media (max-width: 1050px) {
          .hero-inner { grid-template-columns: 1fr; gap: 42px; padding-top: 20px; padding-bottom: 70px; }
          .hero-copy { max-width: 760px; }
          .system-wrap { width: min(760px,100%); margin: 0 auto; }
          .hero { min-height: auto; }
          .hero-inner { min-height: auto; }
          .analysis-stage, .analysis-box { min-height: 500px; }
          .fixed-star-scene { top: 5%; right: -10%; opacity: 0.5; }
        }
        @media (max-width: 780px) {
          .snow-layer { opacity: .7; }
          
          /* Disable expensive animations on mobile */
          .aurora-glow { animation: none; }
          
          .hero-inner, .section-inner { width: calc(100% - 28px); }
          .hero-inner { padding-top: 6px; padding-bottom: 55px; gap: 34px; }
          .hero-badge { max-width: 100%; padding: 9px 12px; font-size: 8px; letter-spacing: .09em; }
          .brand-line { margin-top: 18px; }
          .headline-zone { margin-top: 7px; }
          .hero-title { font-size: clamp(43px,11.8vw,64px); }
          .headline-backdrop { display: none; }
          .hero-text { font-size: 13px; line-height: 1.8; }
          .hero-actions { flex-direction: column; }
          .primary-btn, .secondary-btn { width: 100%; }
          .trust-row { gap: 10px 13px; font-size: 8px; }
          .system-card { padding: 14px; border-radius: 22px; }
          .system-header h2 { font-size: 18px; }
          .stats-grid { grid-template-columns: repeat(2,1fr); }
          .chart { height: 125px; }
          .status-grid { grid-template-columns: 1fr; }
          .floating-card { display: none; }
          .features-section { padding: 70px 0 60px; }
          .feature-grid { grid-template-columns: 1fr; gap: 11px; margin-top: 31px; }
          .feature-card { min-height: auto; padding: 23px; }
          .diagnostics-section { padding: 5px 0 70px; }
          .diagnostics-header { flex-direction: column; align-items: flex-start; margin-bottom: 19px; }
          .analysis-stage { min-height: auto; }
          .analysis-box { min-height: 0; padding: 6px; border-radius: 22px; }
          .analysis-glow { width: 90%; height: 130px; }
          .analysis-scan { display: none; }
          .developer-section { padding-bottom: 68px; }
          .developer-card { flex-direction: column; align-items: stretch; padding: 22px; }
          .launch-button { width: 100%; }

          /* Mobile Star Adjustments */
          .fixed-star-scene { top: 5%; right: -25%; width: 300px; height: 300px; opacity: 0.6; z-index: -1; }
          .holo-center svg { width: 140px; height: 140px; }
          .ring-a { width: 200px; height: 200px; }
          .ring-b { width: 280px; height: 280px; }
          .ring-outer { width: 340px; height: 340px; }
          
          /* Scale down orbiting stars for mobile */
          .dot-1 { animation: orbit1-xs 15s linear infinite; }
          .dot-2 { animation: orbit2-xs 20s linear infinite; }
          .dot-3 { animation: orbit3-xs 25s linear infinite; }
          
          .sp-1, .sp-2, .sp-3, .sp-4, .sp-5 { transform: scale(0.7); }

          /* Mobile Santa Speed/Size */
          .flying-santa-container { width: 140px; animation-duration: 22s; top: 25%; }
        }
        @media (max-width: 460px) {
          .hero-inner, .section-inner { width: calc(100% - 22px); }
          .hero-inner { padding-top: 2px; }
          .hero-title { font-size: 41px; }
          .hero-text { font-size: 12.5px; }
          .trust-row { display: grid; grid-template-columns: 1fr 1fr; }
          .trust-row span:last-child { grid-column: 1 / -1; }
          .stat-card { padding: 10px; }
          .stat-card strong { font-size: 15px; }
          .stat-card span { font-size: 6px; }
          .activity-card { padding: 12px; }
          .chart { height: 105px; }
          .chart-bars { gap: 4px; }
          .developer-main { align-items: flex-start; gap: 12px; }
          .developer-icon { width: 48px; height: 48px; border-radius: 14px; }
          .developer-main h2 { font-size: 18px; }
          .developer-main p { font-size: 11px; }
          .analysis-box { padding: 4px; border-radius: 18px; }
        }

        /* Responsive Orbit Keyframes */
        @keyframes orbit1-sm {
          0% { transform: rotate(0deg) translateX(200px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(200px) rotate(-360deg); }
        }
        @keyframes orbit2-sm {
          0% { transform: rotate(120deg) translateX(160px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(160px) rotate(-480deg); }
        }
        @keyframes orbit3-sm {
          0% { transform: rotate(240deg) translateX(120px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(120px) rotate(-600deg); }
        }

        @keyframes orbit1-xs {
          0% { transform: rotate(0deg) translateX(150px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(150px) rotate(-360deg); }
        }
        @keyframes orbit2-xs {
          0% { transform: rotate(120deg) translateX(120px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(120px) rotate(-480deg); }
        }
        @keyframes orbit3-xs {
          0% { transform: rotate(240deg) translateX(90px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(90px) rotate(-600deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
          .hero-title strong, .holo-ring, .holo-orbits, .orbit, .chart-bars span,
          .scan-line, .scene-particle, .ambient-dot, .system-card,
          .snowflake, .star-field, .holo-halo, .holo-center,
          .aurora-glow, .cinematic-fog, .shooting-star, .flying-santa-container,
          .ring-outer, .orbit-dot, .sparkle,
          .primary-btn::before, .launch-button::before { animation: none !important; }
        }
      `}})]})}])}]);