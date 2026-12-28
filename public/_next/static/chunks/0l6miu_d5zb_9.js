(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,28835,2527,56889,65709,341,e=>{"use strict";let t,r;var n,a,i,s,o,l=e.i(71645),d=Object.defineProperty,c=Object.getOwnPropertySymbols,p=Object.prototype.hasOwnProperty,g=Object.prototype.propertyIsEnumerable,u=(e,t,r)=>t in e?d(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;(e=>{let t=class{constructor(e,r,n,i){if(this.version=e,this.errorCorrectionLevel=r,this.modules=[],this.isFunction=[],e<t.MIN_VERSION||e>t.MAX_VERSION)throw RangeError("Version value out of range");if(i<-1||i>7)throw RangeError("Mask value out of range");this.size=4*e+17;let s=[];for(let e=0;e<this.size;e++)s.push(!1);for(let e=0;e<this.size;e++)this.modules.push(s.slice()),this.isFunction.push(s.slice());this.drawFunctionPatterns();const o=this.addEccAndInterleave(n);if(this.drawCodewords(o),-1==i){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);const r=this.getPenaltyScore();r<e&&(i=t,e=r),this.applyMask(t)}}a(0<=i&&i<=7),this.mask=i,this.applyMask(i),this.drawFormatBits(i),this.isFunction=[]}static encodeText(r,n){let a=e.QrSegment.makeSegments(r);return t.encodeSegments(a,n)}static encodeBinary(r,n){let a=e.QrSegment.makeBytes(r);return t.encodeSegments([a],n)}static encodeSegments(e,n,i=1,o=40,l=-1,d=!0){let c,p;if(!(t.MIN_VERSION<=i&&i<=o&&o<=t.MAX_VERSION)||l<-1||l>7)throw RangeError("Invalid value");for(c=i;;c++){let r=8*t.getNumDataCodewords(c,n),a=s.getTotalBits(e,c);if(a<=r){p=a;break}if(c>=o)throw RangeError("Data too long")}for(let e of[t.Ecc.MEDIUM,t.Ecc.QUARTILE,t.Ecc.HIGH])d&&p<=8*t.getNumDataCodewords(c,e)&&(n=e);let g=[];for(let t of e)for(let e of(r(t.mode.modeBits,4,g),r(t.numChars,t.mode.numCharCountBits(c),g),t.getData()))g.push(e);a(g.length==p);let u=8*t.getNumDataCodewords(c,n);a(g.length<=u),r(0,Math.min(4,u-g.length),g),r(0,(8-g.length%8)%8,g),a(g.length%8==0);for(let e=236;g.length<u;e^=253)r(e,8,g);let h=[];for(;8*h.length<g.length;)h.push(0);return g.forEach((e,t)=>h[t>>>3]|=e<<7-(7&t)),new t(c,n,h,l)}getModule(e,t){return 0<=e&&e<this.size&&0<=t&&t<this.size&&this.modules[t][e]}getModules(){return this.modules}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0),this.setFunctionModule(e,6,e%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let r=0;r<t;r++)for(let n=0;n<t;n++)(0!=r||0!=n)&&(0!=r||n!=t-1)&&(r!=t-1||0!=n)&&this.drawAlignmentPattern(e[r],e[n]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.errorCorrectionLevel.formatBits<<3|e,r=t;for(let e=0;e<10;e++)r=r<<1^(r>>>9)*1335;let i=(t<<10|r)^21522;a(i>>>15==0);for(let e=0;e<=5;e++)this.setFunctionModule(8,e,n(i,e));this.setFunctionModule(8,7,n(i,6)),this.setFunctionModule(8,8,n(i,7)),this.setFunctionModule(7,8,n(i,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,n(i,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,n(i,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,n(i,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;a(t>>>18==0);for(let e=0;e<18;e++){let r=n(t,e),a=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(a,i,r),this.setFunctionModule(i,a,r)}}drawFinderPattern(e,t){for(let r=-4;r<=4;r++)for(let n=-4;n<=4;n++){let a=Math.max(Math.abs(n),Math.abs(r)),i=e+n,s=t+r;0<=i&&i<this.size&&0<=s&&s<this.size&&this.setFunctionModule(i,s,2!=a&&4!=a)}}drawAlignmentPattern(e,t){for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++)this.setFunctionModule(e+n,t+r,1!=Math.max(Math.abs(n),Math.abs(r)))}setFunctionModule(e,t,r){this.modules[t][e]=r,this.isFunction[t][e]=!0}addEccAndInterleave(e){let r=this.version,n=this.errorCorrectionLevel;if(e.length!=t.getNumDataCodewords(r,n))throw RangeError("Invalid argument");let i=t.NUM_ERROR_CORRECTION_BLOCKS[n.ordinal][r],s=t.ECC_CODEWORDS_PER_BLOCK[n.ordinal][r],o=Math.floor(t.getNumRawDataModules(r)/8),l=i-o%i,d=Math.floor(o/i),c=[],p=t.reedSolomonComputeDivisor(s);for(let r=0,n=0;r<i;r++){let a=e.slice(n,n+d-s+(r<l?0:1));n+=a.length;let i=t.reedSolomonComputeRemainder(a,p);r<l&&a.push(0),c.push(a.concat(i))}let g=[];for(let e=0;e<c[0].length;e++)c.forEach((t,r)=>{(e!=d-s||r>=l)&&g.push(t[e])});return a(g.length==o),g}drawCodewords(e){if(e.length!=Math.floor(t.getNumRawDataModules(this.version)/8))throw RangeError("Invalid argument");let r=0;for(let t=this.size-1;t>=1;t-=2){6==t&&(t=5);for(let a=0;a<this.size;a++)for(let i=0;i<2;i++){let s=t-i,o=(t+1&2)==0?this.size-1-a:a;!this.isFunction[o][s]&&r<8*e.length&&(this.modules[o][s]=n(e[r>>>3],7-(7&r)),r++)}}a(r==8*e.length)}applyMask(e){if(e<0||e>7)throw RangeError("Mask value out of range");for(let t=0;t<this.size;t++)for(let r=0;r<this.size;r++){let n;switch(e){case 0:n=(r+t)%2==0;break;case 1:n=t%2==0;break;case 2:n=r%3==0;break;case 3:n=(r+t)%3==0;break;case 4:n=(Math.floor(r/3)+Math.floor(t/2))%2==0;break;case 5:n=r*t%2+r*t%3==0;break;case 6:n=(r*t%2+r*t%3)%2==0;break;case 7:n=((r+t)%2+r*t%3)%2==0;break;default:throw Error("Unreachable")}!this.isFunction[t][r]&&n&&(this.modules[t][r]=!this.modules[t][r])}}getPenaltyScore(){let e=0;for(let r=0;r<this.size;r++){let n=!1,a=0,i=[0,0,0,0,0,0,0];for(let s=0;s<this.size;s++)this.modules[r][s]==n?5==++a?e+=t.PENALTY_N1:a>5&&e++:(this.finderPenaltyAddHistory(a,i),n||(e+=this.finderPenaltyCountPatterns(i)*t.PENALTY_N3),n=this.modules[r][s],a=1);e+=this.finderPenaltyTerminateAndCount(n,a,i)*t.PENALTY_N3}for(let r=0;r<this.size;r++){let n=!1,a=0,i=[0,0,0,0,0,0,0];for(let s=0;s<this.size;s++)this.modules[s][r]==n?5==++a?e+=t.PENALTY_N1:a>5&&e++:(this.finderPenaltyAddHistory(a,i),n||(e+=this.finderPenaltyCountPatterns(i)*t.PENALTY_N3),n=this.modules[s][r],a=1);e+=this.finderPenaltyTerminateAndCount(n,a,i)*t.PENALTY_N3}for(let r=0;r<this.size-1;r++)for(let n=0;n<this.size-1;n++){let a=this.modules[r][n];a==this.modules[r][n+1]&&a==this.modules[r+1][n]&&a==this.modules[r+1][n+1]&&(e+=t.PENALTY_N2)}let r=0;for(let e of this.modules)r=e.reduce((e,t)=>e+ +!!t,r);let n=this.size*this.size,i=Math.ceil(Math.abs(20*r-10*n)/n)-1;return a(0<=i&&i<=9),a(0<=(e+=i*t.PENALTY_N4)&&e<=2568888),e}getAlignmentPatternPositions(){if(1==this.version)return[];{let e=Math.floor(this.version/7)+2,t=32==this.version?26:2*Math.ceil((4*this.version+4)/(2*e-2)),r=[6];for(let n=this.size-7;r.length<e;n-=t)r.splice(1,0,n);return r}}static getNumRawDataModules(e){if(e<t.MIN_VERSION||e>t.MAX_VERSION)throw RangeError("Version number out of range");let r=(16*e+128)*e+64;if(e>=2){let t=Math.floor(e/7)+2;r-=(25*t-10)*t-55,e>=7&&(r-=36)}return a(208<=r&&r<=29648),r}static getNumDataCodewords(e,r){return Math.floor(t.getNumRawDataModules(e)/8)-t.ECC_CODEWORDS_PER_BLOCK[r.ordinal][e]*t.NUM_ERROR_CORRECTION_BLOCKS[r.ordinal][e]}static reedSolomonComputeDivisor(e){if(e<1||e>255)throw RangeError("Degree out of range");let r=[];for(let t=0;t<e-1;t++)r.push(0);r.push(1);let n=1;for(let a=0;a<e;a++){for(let e=0;e<r.length;e++)r[e]=t.reedSolomonMultiply(r[e],n),e+1<r.length&&(r[e]^=r[e+1]);n=t.reedSolomonMultiply(n,2)}return r}static reedSolomonComputeRemainder(e,r){let n=r.map(e=>0);for(let a of e){let e=a^n.shift();n.push(0),r.forEach((r,a)=>n[a]^=t.reedSolomonMultiply(r,e))}return n}static reedSolomonMultiply(e,t){if(e>>>8!=0||t>>>8!=0)throw RangeError("Byte out of range");let r=0;for(let n=7;n>=0;n--)r=r<<1^(r>>>7)*285^(t>>>n&1)*e;return a(r>>>8==0),r}finderPenaltyCountPatterns(e){let t=e[1];a(t<=3*this.size);let r=t>0&&e[2]==t&&e[3]==3*t&&e[4]==t&&e[5]==t;return(r&&e[0]>=4*t&&e[6]>=t?1:0)+(r&&e[6]>=4*t&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,r){return e&&(this.finderPenaltyAddHistory(t,r),t=0),t+=this.size,this.finderPenaltyAddHistory(t,r),this.finderPenaltyCountPatterns(r)}finderPenaltyAddHistory(e,t){0==t[0]&&(e+=this.size),t.pop(),t.unshift(e)}};function r(e,t,r){if(t<0||t>31||e>>>t!=0)throw RangeError("Value out of range");for(let n=t-1;n>=0;n--)r.push(e>>>n&1)}function n(e,t){return(e>>>t&1)!=0}function a(e){if(!e)throw Error("Assertion error")}t.MIN_VERSION=1,t.MAX_VERSION=40,t.PENALTY_N1=3,t.PENALTY_N2=3,t.PENALTY_N3=40,t.PENALTY_N4=10,t.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],t.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],e.QrCode=t;let i=class{constructor(e,t,r){if(this.mode=e,this.numChars=t,this.bitData=r,t<0)throw RangeError("Invalid argument");this.bitData=r.slice()}static makeBytes(e){let t=[];for(let n of e)r(n,8,t);return new i(i.Mode.BYTE,e.length,t)}static makeNumeric(e){if(!i.isNumeric(e))throw RangeError("String contains non-numeric characters");let t=[];for(let n=0;n<e.length;){let a=Math.min(e.length-n,3);r(parseInt(e.substr(n,a),10),3*a+1,t),n+=a}return new i(i.Mode.NUMERIC,e.length,t)}static makeAlphanumeric(e){let t;if(!i.isAlphanumeric(e))throw RangeError("String contains unencodable characters in alphanumeric mode");let n=[];for(t=0;t+2<=e.length;t+=2){let a=45*i.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t));r(a+=i.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t+1)),11,n)}return t<e.length&&r(i.ALPHANUMERIC_CHARSET.indexOf(e.charAt(t)),6,n),new i(i.Mode.ALPHANUMERIC,e.length,n)}static makeSegments(e){return""==e?[]:i.isNumeric(e)?[i.makeNumeric(e)]:i.isAlphanumeric(e)?[i.makeAlphanumeric(e)]:[i.makeBytes(i.toUtf8ByteArray(e))]}static makeEci(e){let t=[];if(e<0)throw RangeError("ECI assignment value out of range");if(e<128)r(e,8,t);else if(e<16384)r(2,2,t),r(e,14,t);else if(e<1e6)r(6,3,t),r(e,21,t);else throw RangeError("ECI assignment value out of range");return new i(i.Mode.ECI,0,t)}static isNumeric(e){return i.NUMERIC_REGEX.test(e)}static isAlphanumeric(e){return i.ALPHANUMERIC_REGEX.test(e)}getData(){return this.bitData.slice()}static getTotalBits(e,t){let r=0;for(let n of e){let e=n.mode.numCharCountBits(t);if(n.numChars>=1<<e)return 1/0;r+=4+e+n.bitData.length}return r}static toUtf8ByteArray(e){e=encodeURI(e);let t=[];for(let r=0;r<e.length;r++)"%"!=e.charAt(r)?t.push(e.charCodeAt(r)):(t.push(parseInt(e.substr(r+1,2),16)),r+=2);return t}},s=i;s.NUMERIC_REGEX=/^[0-9]*$/,s.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,s.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",e.QrSegment=s})(o||(o={})),a=(n=o||(o={})).QrCode||(n.QrCode={}),(t=class{constructor(e,t){this.ordinal=e,this.formatBits=t}}).LOW=new t(0,1),t.MEDIUM=new t(1,0),t.QUARTILE=new t(2,3),t.HIGH=new t(3,2),a.Ecc=t,s=(i=o||(o={})).QrSegment||(i.QrSegment={}),(r=class{constructor(e,t){this.modeBits=e,this.numBitsCharCount=t}numCharCountBits(e){return this.numBitsCharCount[Math.floor((e+7)/17)]}}).NUMERIC=new r(1,[10,12,14]),r.ALPHANUMERIC=new r(2,[9,11,13]),r.BYTE=new r(4,[8,16,16]),r.KANJI=new r(8,[8,10,12]),r.ECI=new r(7,[0,0,0]),s.Mode=r;var h=o,x={L:h.QrCode.Ecc.LOW,M:h.QrCode.Ecc.MEDIUM,Q:h.QrCode.Ecc.QUARTILE,H:h.QrCode.Ecc.HIGH};!function(){try{new Path2D().addPath(new Path2D)}catch(e){return!1}}(),e.s(["QRCodeSVG",0,function(e){let{value:t,size:r=128,level:n="L",bgColor:a="#FFFFFF",fgColor:i="#000000",includeMargin:s=!1,imageSettings:o}=e,d=((e,t)=>{var r={};for(var n in e)p.call(e,n)&&0>t.indexOf(n)&&(r[n]=e[n]);if(null!=e&&c)for(var n of c(e))0>t.indexOf(n)&&g.call(e,n)&&(r[n]=e[n]);return r})(e,["value","size","level","bgColor","fgColor","includeMargin","imageSettings"]),b=h.QrCode.encodeText(t,x[n]).getModules(),f=4*!!s,m=b.length+2*f,y=function(e,t,r,n){if(null==n)return null;let a=e.length+4*!!r*2,i=Math.floor(.1*t),s=a/t,o=(n.width||i)*s,l=(n.height||i)*s,d=null==n.x?e.length/2-o/2:n.x*s,c=null==n.y?e.length/2-l/2:n.y*s,p=null;if(n.excavate){let e=Math.floor(d),t=Math.floor(c),r=Math.ceil(o+d-e),n=Math.ceil(l+c-t);p={x:e,y:t,w:r,h:n}}return{x:d,y:c,h:l,w:o,excavation:p}}(b,r,s,o),v=null;if(null!=o&&null!=y){var w,j;null!=y.excavation&&(w=b,j=y.excavation,b=w.slice().map((e,t)=>t<j.y||t>=j.y+j.h?e:e.map((e,t)=>(t<j.x||t>=j.x+j.w)&&e))),v=l.default.createElement("image",{xlinkHref:o.src,height:y.h,width:y.w,x:y.x+f,y:y.y+f,preserveAspectRatio:"none"})}let C=function(e,t=0){let r=[];return e.forEach(function(e,n){let a=null;e.forEach(function(i,s){if(!i&&null!==a){r.push(`M${a+t} ${n+t}h${s-a}v1H${a+t}z`),a=null;return}if(s===e.length-1){if(!i)return;null===a?r.push(`M${s+t},${n+t} h1v1H${s+t}z`):r.push(`M${a+t},${n+t} h${s+1-a}v1H${a+t}z`);return}i&&null===a&&(a=s)})}),r.join("")}(b,f);return l.default.createElement("svg",((e,t)=>{for(var r in t||(t={}))p.call(t,r)&&u(e,r,t[r]);if(c)for(var r of c(t))g.call(t,r)&&u(e,r,t[r]);return e})({height:r,width:r,viewBox:`0 0 ${m} ${m}`},d),l.default.createElement("path",{fill:a,d:`M0,0 h${m}v${m}H0z`,shapeRendering:"crispEdges"}),l.default.createElement("path",{fill:i,d:C,shapeRendering:"crispEdges"}),v)}],28835);var b=e.i(95187);let f=(0,b.createServerReference)("4033037e527d47daafed861c641ea3b5943e157d95",b.callServer,void 0,b.findSourceMapURL,"generatePairingCode");e.s(["generatePairingCode",0,f],2527);let m=(0,b.createServerReference)("001049288d123098df5701279517f5e97699751976",b.callServer,void 0,b.findSourceMapURL,"generateQrCode");e.s(["generateQrCode",0,m],56889);let y=(0,b.createServerReference)("602c539bd76aaeeef1f8e71ef393270f46446f50ef",b.callServer,void 0,b.findSourceMapURL,"getQrStatus");e.s(["getQrStatus",0,y],65709);let v=(0,b.createServerReference)("40cc2ef449ab7025b541e61d67495d887e8df30424",b.callServer,void 0,b.findSourceMapURL,"rewardBotActivation");e.s(["rewardBotActivation",0,v],341)},12732,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(18566),a=e.i(28835),i=e.i(79432),s=e.i(68877),o=e.i(89664),l=e.i(8734),d=e.i(97142),c=e.i(90985),p=e.i(49817),g=e.i(10818),u=e.i(58925),h=e.i(32781),x=e.i(75387),b=e.i(66595),f=e.i(66794),m=e.i(84026),y=e.i(86206),v=e.i(28623),w=e.i(4139),j=e.i(66627),C=e.i(63676),k=e.i(64569),N=e.i(2527),S=e.i(56889),E=e.i(65709),L=e.i(341);let R=(0,e.i(70703).default)(()=>e.A(4001).then(e=>e.FeedbackPreview),{loadableGenerated:{modules:[68079]},ssr:!1}),A={en:{badge:"E TECH CORE V4.2",online:"Online • 14ms",title1:"Connect Your Bot",title2:"With Ultimate Power.",subtitle:"Instant WhatsApp pairing, 24/7 cloud uptime, and effortless automation control.",spec1:"E2E Encrypted",spec2:"Baileys Core",spec3:"99.9% Uptime",tabPair:"Pair Code",tabQr:"QR Scanner",authKicker:"AUTHENTICATION GATEWAY",pairHeading:"Generate Pair Code",qrHeading:"Scan QR Code",pairSub:"Enter your WhatsApp number to get an 8-digit link code.",qrSub:"Open WhatsApp > Linked Devices and scan the QR code.",inputLabel:"WhatsApp Number",inputHint:"Include country code without +",inputExample:"e.g. 94771234567",btnGenerate:"GET PAIRING CODE",btnGenerating:"GENERATING CODE...",connFailed:"CONNECTION FAILED",errInvalidNum:"Please enter a valid WhatsApp number.",errExpired:"Code expired. Please generate a new pairing code.",errServer:"Unable to connect to E TECH server.",errQrSession:"Unable to create QR session.",errQrConn:"QR connection failed.",botConnectedSmall:"BOT CONNECTED",botConnectedStrong:"Device linked successfully",statusOnline:"ONLINE",statusWaiting:"WAITING...",statusReady:"READY",codeGenSmall:"CODE GENERATED",codeGenStrong:"Ready to link device",btnCopy:"COPY PAIRING CODE",btnCopied:"COPIED TO CLIPBOARD",pairGuide:"Open WhatsApp → Linked Devices → Link with phone number and enter the code.",qrEstablished:"LINK ESTABLISHED",qrConnecting:"CONNECTING...",qrExpired:"QR EXPIRED",qrAwaiting:"AWAITING SCAN",qrSubConnected:"Device linked and active.",qrSubScan:"Scan the live QR code using WhatsApp.",qrDeviceConnected:"DEVICE CONNECTED",qrActiveMsg:"E TECH bot instance is now active.",qrGenerating:"GENERATING QR",qrInitMsg:"Initializing secure session...",btnRefreshQr:"REFRESH QR CODE",btnOpenSettings:"CONFIGURE BOT SETTINGS",footerEncrypted:"E2E ENCRYPTED",footerHome:"HOME",footerSettings:"SETTINGS",stepsHeader:"QUICK DEPLOYMENT GUIDE",stepsBadge:"3 SIMPLE STEPS",step1Title:"Enter Number / Scan",step1Desc:"Enter your WhatsApp number with country code (9477...) and generate the code.",step2Title:"Link on WhatsApp",step2Desc:"Go to WhatsApp → Linked Devices → Link with phone number and paste the code.",step3Title:"Manage in Settings",step3Desc:"Open Web Settings to customize prefix, auto-status, AI chat, and modules.",promoNote:"Since this bot is provided for free, a promotional status update from us will appear only once—at the moment the bot is successfully connected.",bannerTag:"E TECH CONTROL CENTER",bannerTitle:"Bot Configuration & Web Settings",bannerDesc:"Manage command prefix, auto-status view & react, AI chatbot, and active bot sessions.",btnDashboard:"Dashboard",btnWebSettings:"Open Web Settings",modalRegion:"REGION SELECT",modalChoose:"Choose Country Code",modalSearch:"Search country or code (+94)...",rewardAdded:e=>`🎉 10 coins added to your account!${"number"==typeof e?` Balance: ${e}`:""}`},si:{badge:"E TECH පද්ධතිය V4.2",online:"සක්‍රීයයි • 14ms",title1:"ඔබේ WhatsApp Bot",title2:"උපරිම බලය සමඟ සම්බන්ධ කරන්න.",subtitle:"ක්ෂණිකව Pair කිරීමේ හැකියාව, පැය 24 පුරා ක්‍රියාත්මක Cloud පද්ධතිය සහ පහසු පාලනය.",spec1:"පූර්ණ ආරක්ෂිතයි",spec2:"Baileys තාක්ෂණය",spec3:"99.9% ක්‍රියාකාරී",tabPair:"Pair කේතය",tabQr:"QR ස්කෑනරය",authKicker:"ආරක්ෂිත සම්බන්ධතා ද්වාරය",pairHeading:"Pair කේතය ලබාගන්න",qrHeading:"QR කේතය ස්කෑන් කරන්න",pairSub:"ඉලක්කම් 8ක කේතය ලබාගැනීමට ඔබේ WhatsApp අංකය ඇතුළත් කරන්න.",qrSub:"WhatsApp > Linked Devices වෙත ගොස් QR කේතය ස්කෑන් කරන්න.",inputLabel:"WhatsApp දුරකථන අංකය",inputHint:"+ ලකුණ නොමැතිව රටේ කේතය සමඟ",inputExample:"උදා: 94771234567",btnGenerate:"PAIR කේතය ලබාගන්න",btnGenerating:"කේතය සකසමින් පවතී...",connFailed:"සම්බන්ධතාවය අසාර්ථකයි",errInvalidNum:"කරුණාකර නිවැරදි WhatsApp අංකයක් ඇතුළත් කරන්න.",errExpired:"කේතය කල් ඉකුත් වී ඇත. කරුණාකර නව කේතයක් ලබාගන්න.",errServer:"E TECH සර්වරය හා සම්බන්ධ විය නොහැක.",errQrSession:"QR සැසිය ආරම්භ කළ නොහැක.",errQrConn:"QR සම්බන්ධතාවය අසාර්ථක විය.",botConnectedSmall:"බොට් සම්බන්ධ විය",botConnectedStrong:"උපාංගය සාර්ථකව සම්බන්ධ කරන ලදී",statusOnline:"සක්‍රීයයි",statusWaiting:"රැඳී සිටී...",statusReady:"සූදානම්",codeGenSmall:"කේතය සාදා ඇත",codeGenStrong:"උපාංගය සම්බන්ධ කිරීමට සූදානම්",btnCopy:"කේතය COPY කරගන්න",btnCopied:"කේතය COPY විය",pairGuide:"WhatsApp → Linked Devices → Link with phone number වෙත ගොස් ඉහත කේතය ඇතුළත් කරන්න.",qrEstablished:"සම්බන්ධතාවය සාර්ථකයි",qrConnecting:"සම්බන්ධ වෙමින්...",qrExpired:"QR කල් ඉකුත් විය",qrAwaiting:"ස්කෑන් කරන තෙක් රැඳී සිටී",qrSubConnected:"උපාංගය සාර්ථකව සම්බන්ධ වී ඇත.",qrSubScan:"WhatsApp මගින් මෙම QR කේතය ස්කෑන් කරන්න.",qrDeviceConnected:"සාර්ථකව සම්බන්ධ විය",qrActiveMsg:"E TECH බොට් දැන් ක්‍රියාත්මකයි.",qrGenerating:"QR සකසමින්...",qrInitMsg:"ආරක්ෂිත සැසිය ආරම්භ වෙමින් පවතී...",btnRefreshQr:"නව QR කේතයක් ගන්න",btnOpenSettings:"BOT SETTINGS වෙත යන්න",footerEncrypted:"පූර්ණ ආරක්ෂිතයි",footerHome:"මුල් පිටුව",footerSettings:"සැකසුම්",stepsHeader:"සම්බන්ධ කරන ආකාරය",stepsBadge:"සරල පියවර 3යි",step1Title:"අංකය ඇතුළත් කරන්න",step1Desc:"රටේ කේතය සමඟ ඔබේ WhatsApp අංකය (9477...) ඇතුළත් කර Pair කේතය ලබාගන්න.",step2Title:"WhatsApp හරහා අනුමත කරන්න",step2Desc:"WhatsApp → Linked Devices → Link with phone number වෙත ගොස් කේතය ඇතුළත් කරන්න.",step3Title:"Settings මගින් පාලනය කරන්න",step3Desc:"සම්බන්ධ වූ පසු Web Settings වෙත ගොස් Auto-status, AI සහ අනෙකුත් දෑ සකසන්න.",promoNote:"මෙම බොට් නොමිලේ ලබාදෙන නිසා, බොට් සාර්ථකව සම්බන්ධ වූ විට පලමු අවස්ථාවේ පමණක් අපගේ status promotion එකක් පළ වේ.",bannerTag:"E TECH පාලන මධ්‍යස්ථානය",bannerTitle:"Bot පාලන පුවරුව සහ Web Settings",bannerDesc:"Prefix වෙනස් කිරීම, Auto-status view, AI Chatbot, Anti-delete සහ සක්‍රීය බොට් සැසි පහසුවෙන් පාලනය කරන්න.",btnDashboard:"ප්‍රධාන පුවරුව",btnWebSettings:"Web Settings වෙත යන්න",modalRegion:"රට තෝරන්න",modalChoose:"රටේ කේතය තෝරන්න",modalSearch:"රට හෝ කේතය සොයන්න (+94)...",rewardAdded:e=>`🎉 ඔබේ ගිණුමට Coins 10ක් එකතු විය!${"number"==typeof e?` ශේෂය: ${e}`:""}`},ar:{badge:"نظام E TECH V4.2",online:"متصل • 14ms",title1:"اربط البوت الخاص بك",title2:"بقوة فائقة.",subtitle:"ربط فوري عبر واتساب، تشغيل سحابي على مدار الساعة، وتحكم كامل وسهل في الأتمتة.",spec1:"تشفير تام",spec2:"نواة Baileys",spec3:"تشغيل 99.9%",tabPair:"رمز الربط",tabQr:"ماسح QR",authKicker:"بوابة المصادقة الآمنة",pairHeading:"إنشاء رمز الربط",qrHeading:"مسح رمز QR",pairSub:"أدخل رقم واتساب الخاص بك للحصول على رمز ربط مكون من 8 أرقام.",qrSub:"افتح واتساب > الأجهزة المرتبطة وامسح رمز QR.",inputLabel:"رقم واتساب",inputHint:"أدخل رمز الدولة بدون علامة +",inputExample:"مثال: 94771234567",btnGenerate:"احصل على رمز الربط",btnGenerating:"جاري إنشاء الرمز...",connFailed:"فشل الاتصال",errInvalidNum:"يرجى إدخال رقم واتساب صحيح.",errExpired:"انتهت صلاحية الرمز. يرجى إنشاء رمز ربط جديد.",errServer:"تعذر الاتصال بخادم E TECH.",errQrSession:"تعذر إنشاء جلسة QR.",errQrConn:"فشل اتصال QR.",botConnectedSmall:"تم ربط البوت",botConnectedStrong:"تم ربط الجهاز بنجاح",statusOnline:"نشط",statusWaiting:"في الانتظار...",statusReady:"جاهز",codeGenSmall:"تم إنشاء الرمز",codeGenStrong:"جاهز لربط الجهاز",btnCopy:"نسخ رمز الربط",btnCopied:"تم النسخ إلى الحافظة",pairGuide:"افتح واتساب ← الأجهزة المرتبطة ← الربط برقم الهاتف وأدخل الرمز أعلاه.",qrEstablished:"تم الاتصال بنجاح",qrConnecting:"جاري الاتصال...",qrExpired:"انتهت صلاحية QR",qrAwaiting:"بانتظار المسح",qrSubConnected:"الجهاز مرتبط ونشط الآن.",qrSubScan:"امسح رمز QR المباشر باستخدام تطبيق واتساب.",qrDeviceConnected:"تم ربط الجهاز",qrActiveMsg:"نظام بوت E TECH نشط الآن.",qrGenerating:"جاري إنشاء QR",qrInitMsg:"جاري تهيئة الجلسة الآمنة...",btnRefreshQr:"تحديث رمز QR",btnOpenSettings:"إعدادات البوت (SETTINGS)",footerEncrypted:"مشفر بالكامل",footerHome:"الرئيسية",footerSettings:"الإعدادات",stepsHeader:"دليل التشغيل السريع",stepsBadge:"3 خطوات بسيطة",step1Title:"أدخل الرقم أو امسح",step1Desc:"أدخل رقم واتساب مع رمز الدولة (9477...) واضغط للحصول على الرمز.",step2Title:"اربط عبر واتساب",step2Desc:"انتقل إلى واتساب ← الأجهزة المرتبطة ← الربط برقم الهاتف والصق الرمز.",step3Title:"تحكم من الإعدادات",step3Desc:"افتح إعدادات الويب لتخصيص البادئة، الحالات التلقائية، والذكاء الاصطناعي.",promoNote:"هذا البوت مجاني، ويتم نشر حالة ترويجية منا فقط عند ربط البوت بنجاح.",bannerTag:"مركز تحكم E TECH",bannerTitle:"لوحة تحكم البوت وإعدادات الويب",bannerDesc:"تحكم في البادئة، مشاهدة الحالات التلقائية، الرد الذكي AI، وإدارة الجلسات النشطة.",btnDashboard:"لوحة التحكم",btnWebSettings:"فتح إعدادات الويب",modalRegion:"اختر المنطقة",modalChoose:"اختر رمز الدولة",modalSearch:"ابحث عن الدولة أو الرمز (+94)...",rewardAdded:e=>`🎉 تمت إضافة 10 عملات إلى حسابك!${"number"==typeof e?` الرصيد: ${e}`:""}`}},z={en:"NOTICE",si:"දැනුම්දීම",ar:"إشعار"},T=[["Sri Lanka","94","🇱🇰"],["United States","1","🇺🇸"],["United Kingdom","44","🇬🇧"],["India","91","🇮🇳"],["Pakistan","92","🇵🇰"],["Bangladesh","880","🇧🇩"],["Indonesia","62","🇮🇩"],["Malaysia","60","🇲🇾"],["Singapore","65","🇸🇬"],["United Arab Emirates","971","🇦🇪"],["Saudi Arabia","966","🇸🇦"],["Australia","61","🇦🇺"],["Canada","1","🇨🇦"],["Germany","49","🇩🇪"],["France","33","🇫🇷"],["Italy","39","🇮🇹"],["Spain","34","🇪🇸"],["Brazil","55","🇧🇷"],["South Africa","27","🇿🇦"],["Japan","81","🇯🇵"],["South Korea","82","🇰🇷"],["China","86","🇨🇳"],["Russia","7","🇷🇺"],["Afghanistan","93","🇦🇫"],["Åland Islands","358","🇦🇽"],["Albania","355","🇦🇱"],["Algeria","213","🇩🇿"],["American Samoa","1","🇦🇸"],["Andorra","376","🇦🇩"],["Angola","244","🇦🇴"],["Anguilla","1","🇦🇮"],["Antigua & Barbuda","1","🇦🇬"],["Argentina","54","🇦🇷"],["Armenia","374","🇦🇲"],["Aruba","297","🇦🇼"],["Ascension Island","247","🇦🇨"],["Austria","43","🇦🇹"],["Azerbaijan","994","🇦🇿"],["Bahamas","1","🇧🇸"],["Bahrain","973","🇧🇭"],["Barbados","1","🇧🇧"],["Belarus","375","🇧🇾"],["Belgium","32","🇧🇪"],["Belize","501","🇧🇿"],["Benin","229","🇧🇯"],["Bermuda","1","🇧🇲"],["Bhutan","975","🇧🇹"],["Bolivia","591","🇧🇴"],["Bosnia & Herzegovina","387","🇧🇦"],["Botswana","267","🇧🇼"],["British Indian Ocean Territory","246","🇮🇴"],["British Virgin Islands","1","🇻🇬"],["Brunei","673","🇧🇳"],["Bulgaria","359","🇧🇬"],["Burkina Faso","226","🇧🇫"],["Burundi","257","🇧🇮"],["Cambodia","855","🇰🇭"],["Cameroon","237","🇨🇲"],["Cape Verde","238","🇨🇻"],["Caribbean Netherlands","599","🇧🇶"],["Cayman Islands","1","🇰🇾"],["Central African Republic","236","🇨🇫"],["Chad","235","🇹🇩"],["Chile","56","🇨🇱"],["Christmas Island","61","🇨🇽"],["Cocos (Keeling) Islands","61","🇨🇨"],["Colombia","57","🇨🇴"],["Comoros","269","🇰🇲"],["Congo - Brazzaville","242","🇨🇬"],["Congo - Kinshasa","243","🇨🇩"],["Cook Islands","682","🇨🇰"],["Costa Rica","506","🇨🇷"],["Côte d’Ivoire","225","🇨🇮"],["Croatia","385","🇭🇷"],["Cuba","53","🇨🇺"],["Curaçao","599","🇨🇼"],["Cyprus","357","🇨🇾"],["Czechia","420","🇨🇿"],["Denmark","45","🇩🇰"],["Djibouti","253","🇩🇯"],["Dominica","1","🇩🇲"],["Dominican Republic","1","🇩🇴"],["Ecuador","593","🇪🇨"],["Egypt","20","🇪🇬"],["El Salvador","503","🇸🇻"],["Equatorial Guinea","240","🇬🇶"],["Eritrea","291","🇪🇷"],["Estonia","372","🇪🇪"],["Eswatini","268","🇸🇿"],["Ethiopia","251","🇪🇹"],["Falkland Islands","500","🇫🇰"],["Faroe Islands","298","🇫🇴"],["Fiji","679","🇫🇯"],["Finland","358","🇫🇮"],["French Guiana","594","🇬🇫"],["French Polynesia","689","🇵🇫"],["Gabon","241","🇬🇦"],["Gambia","220","🇬🇲"],["Georgia","995","🇬🇪"],["Ghana","233","🇬🇭"],["Gibraltar","350","🇬🇮"],["Greece","30","🇬🇷"],["Greenland","299","🇬🇱"],["Grenada","1","🇬🇩"],["Guadeloupe","590","🇬🇵"],["Guam","1","🇬🇺"],["Guatemala","502","🇬🇹"],["Guernsey","44","🇬🇬"],["Guinea","224","🇬🇳"],["Guinea-Bissau","245","🇬🇼"],["Guyana","592","🇬🇾"],["Haiti","509","🇭🇹"],["Honduras","504","🇭🇳"],["Hong Kong SAR China","852","🇭🇰"],["Hungary","36","🇭🇺"],["Iceland","354","🇮🇸"],["Iran","98","🇮🇷"],["Iraq","964","🇮🇶"],["Ireland","353","🇮🇪"],["Isle of Man","44","🇮🇲"],["Israel","972","🇮🇱"],["Jamaica","1","🇯🇲"],["Jersey","44","🇯🇪"],["Jordan","962","🇯🇴"],["Kazakhstan","7","🇰🇿"],["Kenya","254","🇰🇪"],["Kiribati","686","🇰🇮"],["Kosovo","383","🇽🇰"],["Kuwait","965","🇰🇼"],["Kyrgyzstan","996","🇰🇬"],["Laos","856","🇱🇦"],["Latvia","371","🇱🇻"],["Lebanon","961","🇱🇧"],["Lesotho","266","🇱🇸"],["Liberia","231","🇱🇷"],["Libya","218","🇱🇾"],["Liechtenstein","423","🇱🇮"],["Lithuania","370","🇱🇹"],["Luxembourg","352","🇱🇺"],["Macao SAR China","853","🇲🇴"],["Madagascar","261","🇲🇬"],["Malawi","265","🇲🇼"],["Maldives","960","🇲🇻"],["Mali","223","🇲🇱"],["Malta","356","🇲🇹"],["Marshall Islands","692","🇲🇭"],["Martinique","596","🇲🇶"],["Mauritania","222","🇲🇷"],["Mauritius","230","🇲🇺"],["Mayotte","262","🇾🇹"],["Mexico","52","🇲🇽"],["Micronesia","691","🇫🇲"],["Moldova","373","🇲🇩"],["Monaco","377","🇲🇨"],["Mongolia","976","🇲🇳"],["Montenegro","382","🇲🇪"],["Montserrat","1","🇲🇸"],["Morocco","212","🇲🇦"],["Mozambique","258","🇲🇿"],["Myanmar (Burma)","95","🇲🇲"],["Namibia","264","🇳🇦"],["Nauru","674","🇳🇷"],["Nepal","977","🇳🇵"],["Netherlands","31","🇳🇱"],["New Caledonia","687","🇳🇨"],["New Zealand","64","🇳🇿"],["Nicaragua","505","🇳🇮"],["Niger","227","🇳🇪"],["Nigeria","234","🇳🇬"],["Niue","683","🇳🇺"],["Norfolk Island","672","🇳🇫"],["North Korea","850","🇰🇵"],["North Macedonia","389","🇲🇰"],["Northern Mariana Islands","1","🇲🇵"],["Norway","47","🇳🇴"],["Oman","968","🇴🇲"],["Palau","680","🇵🇼"],["Palestinian Territories","970","🇵🇸"],["Panama","507","🇵🇦"],["Papua New Guinea","675","🇵🇬"],["Paraguay","595","🇵🇾"],["Peru","51","🇵🇪"],["Philippines","63","🇵🇭"],["Poland","48","🇵🇱"],["Portugal","351","🇵🇹"],["Puerto Rico","1","🇵🇷"],["Qatar","974","🇶🇦"],["Réunion","262","🇷🇪"],["Romania","40","🇷🇴"],["Rwanda","250","🇷🇼"],["Samoa","685","🇼🇸"],["San Marino","378","🇸🇲"],["São Tomé & Príncipe","239","🇸🇹"],["Senegal","221","🇸🇳"],["Serbia","381","🇷🇸"],["Seychelles","248","🇸🇨"],["Sierra Leone","232","🇸🇱"],["Sint Maarten","1","🇸🇽"],["Slovakia","421","🇸🇰"],["Slovenia","386","🇸🇮"],["Solomon Islands","677","🇸🇧"],["Somalia","252","🇸🇴"],["South Sudan","211","🇸🇸"],["St. Barthélemy","590","🇧🇱"],["St. Helena","290","🇸🇭"],["St. Kitts & Nevis","1","🇰🇳"],["St. Lucia","1","🇱🇨"],["St. Martin","590","🇲🇫"],["St. Pierre & Miquelon","508","🇵🇲"],["St. Vincent & Grenadines","1","🇻🇨"],["Sudan","249","🇸🇩"],["Suriname","597","🇸🇷"],["Svalbard & Jan Mayen","47","🇸🇯"],["Sweden","46","🇸🇪"],["Switzerland","41","🇨🇭"],["Syria","963","🇸🇾"],["Taiwan","886","🇹🇼"],["Tajikistan","992","🇹🇯"],["Tanzania","255","🇹🇿"],["Thailand","66","🇹🇭"],["Timor-Leste","670","🇹🇱"],["Togo","228","🇹🇬"],["Tokelau","690","🇹🇰"],["Tonga","676","🇹🇴"],["Trinidad & Tobago","1","🇹🇹"],["Tristan da Cunha","290","🇹🇦"],["Tunisia","216","🇹🇳"],["Türkiye","90","🇹🇷"],["Turkmenistan","993","🇹🇲"],["Turks & Caicos Islands","1","🇹🇨"],["Tuvalu","688","🇹🇻"],["U.S. Virgin Islands","1","🇻🇮"],["Uganda","256","🇺🇬"],["Ukraine","380","🇺🇦"],["Uruguay","598","🇺🇾"],["Uzbekistan","998","🇺🇿"],["Vanuatu","678","🇻🇺"],["Vatican City","39","🇻🇦"],["Venezuela","58","🇻🇪"],["Vietnam","84","🇻🇳"],["Wallis & Futuna","681","🇼🇫"],["Western Sahara","212","🇪🇭"],["Yemen","967","🇾🇪"],["Zambia","260","🇿🇲"],["Zimbabwe","263","🇿🇼"]],I=e=>"connected"===e||"open"===e;e.s(["default",0,function(){let e=(0,n.useRouter)(),[M,q]=(0,r.useState)("en"),[O,D]=(0,r.useState)("pair"),[G,Q]=(0,r.useState)(""),[P,B]=(0,r.useState)(!1),[H,W]=(0,r.useState)(null),[F,U]=(0,r.useState)("idle"),[K,_]=(0,r.useState)(void 0),[Y,V]=(0,r.useState)(void 0),[$,X]=(0,r.useState)(!1),[Z,J]=(0,r.useState)(null),[ee,et]=(0,r.useState)(null),[er,en]=(0,r.useState)("idle"),[ea,ei]=(0,r.useState)(30),[es,eo]=(0,r.useState)(!1),[el,ed]=(0,r.useState)(""),ec=(0,r.useRef)(null),ep=(0,r.useRef)(null),eg=(0,r.useRef)(null),eu=(0,r.useRef)(null),eh=(0,r.useRef)(!1),ex=(0,r.useRef)(!1),eb=A[M];(0,r.useEffect)(()=>{let e=e=>{if(!e)return null;let t=e.toLowerCase().trim();return"si"===t||t.startsWith("si-")||t.includes("sinhala")||t.includes("සිංහල")||t.includes("/si")?"si":"ar"===t||t.startsWith("ar-")||t.includes("arabic")||t.includes("العربية")||t.includes("/ar")?"ar":"en"===t||t.startsWith("en-")||t.includes("english")?"en":null},t=()=>{try{let t=document.documentElement;if(t.getAttribute("dir")?.toLowerCase()==="rtl")return void q("ar");let r=e(t.lang)||e(t.getAttribute("data-lang"))||e(t.getAttribute("data-language"))||e(document.body?.getAttribute("data-lang"));if(r)return void q(r);for(let t of["lang","language","locale","ntech_lang","ntech-lang","app_lang","selectedLanguage","NEXT_LOCALE","i18nextLng"]){let r=e(localStorage.getItem(t));if(r)return void q(r)}for(let t of document.cookie.split(";")){let[,r]=t.trim().split("="),n=e(decodeURIComponent(r||""));if(n)return void q(n)}let n=document.querySelector("header")||document.querySelector("nav");if(n){let e=n.textContent||"";if(/[\u0600-\u06FF]/.test(e))return void q("ar");if(/[\u0D80-\u0DFF]/.test(e))return void q("si")}}catch{}};t(),window.addEventListener("storage",t),window.addEventListener("languagechange",t),window.addEventListener("langchange",t);let r=()=>{setTimeout(t,40),setTimeout(t,180)};window.addEventListener("click",r,!0);let n=new MutationObserver(t);n.observe(document.documentElement,{attributes:!0,attributeFilter:["lang","dir","class","data-lang","data-language"]});let a=document.querySelector("header")||document.querySelector("nav");return a&&n.observe(a,{childList:!0,subtree:!0,characterData:!0}),()=>{window.removeEventListener("storage",t),window.removeEventListener("languagechange",t),window.removeEventListener("langchange",t),window.removeEventListener("click",r,!0),n.disconnect()}},[]),(0,r.useEffect)(()=>{(0,L.rewardBotActivation)().then(e=>{e?.rewarded&&V("number"==typeof e.coins?e.coins:null)}).catch(()=>{})},[]);let ef=(0,r.useCallback)(()=>{ec.current&&clearInterval(ec.current),ep.current&&clearInterval(ep.current),eg.current&&clearTimeout(eg.current),eu.current&&document.removeEventListener("visibilitychange",eu.current),ec.current=null,ep.current=null,eg.current=null,eu.current=null,eh.current=!1},[]),em=(0,r.useCallback)(async(e,t)=>{let r=e,n=t;if(!r)try{let e=await (0,L.rewardBotActivation)();e?.rewarded&&(r=!0,"number"==typeof e.coins&&(n=e.coins))}catch{}return r?n:void 0},[]),ey=(0,r.useCallback)(async e=>{try{return await navigator.clipboard.writeText(e),!0}catch{try{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();let r=document.execCommand("copy");return t.remove(),r}catch{return!1}}},[]),ev=(0,r.useCallback)(e=>{let t=Date.now(),r=async()=>{if(!eh.current){if(Date.now()-t>6e5){ef(),U("idle"),J(eb.errExpired);return}eh.current=!0;try{let t=await (0,E.getQrStatus)(e);if(t?.success&&I(t.status)){ef();let e=await em(!!t.rewarded,"number"==typeof t.coins?t.coins:null);_(e),U("connected");return}}catch{}eh.current=!1}},n=()=>{"visible"===document.visibilityState&&(eh.current=!1,r())};eu.current=n,document.addEventListener("visibilitychange",n),ec.current=setInterval(r,2500)},[ef,em,eb.errExpired]),ew=(0,r.useCallback)(async e=>{if(!ex.current){ef(),ex.current=!0,B(!0),J(null),W(null),U("idle"),_(void 0),X(!1),en("idle");try{let t=await (0,N.generatePairingCode)(e);if(t.success&&t.code){W(t.code);let e=await ey(t.code.replace(/-/g,""));X(e),t.sessionId&&(U("waiting"),ev(t.sessionId))}else J(t.error||eb.errServer)}catch{J(eb.errServer)}finally{B(!1),ex.current=!1}}},[ef,ey,ev,eb.errServer]),ej=(0,r.useCallback)(async()=>{if(!ex.current){ef(),ex.current=!0,B(!0),J(null),et(null),_(void 0),en("loading"),ei(30);try{let e=await (0,S.generateQrCode)();if(!e.success||!e.sessionId){en("error"),J(e.error||eb.errQrSession),ex.current=!1,B(!1);return}let t=e.sessionId;et(e.qr||null),en(e.qr?"waiting":"connecting");let r=async()=>{try{let e=await (0,E.getQrStatus)(t);if(!e.success){en("error"),J(e.error||eb.errQrSession),ef();return}if(I(e.status)){ef(),ex.current=!1;let t=await em(!!e.rewarded,"number"==typeof e.coins?e.coins:null);en("connected"),et(null),_(t);return}e.qr?(et(e.qr),en("waiting")):"connecting"===e.status&&en("connecting"),"expired"===e.status&&(en("expired"),et(null),ef(),eg.current=setTimeout(()=>{ej()},250))}catch{en("error"),J(eb.errQrConn),ef()}};e.qr||setTimeout(r,500),ec.current=setInterval(r,1200),ep.current=setInterval(()=>{ei(e=>e<=1?(ef(),eg.current=setTimeout(()=>{ej()},100),30):e-1)},1e3)}catch{en("error"),J(eb.errQrConn)}finally{B(!1),ex.current=!1}}},[ef,em,eb.errQrConn,eb.errQrSession]);(0,r.useEffect)(()=>()=>ef(),[ef]),(0,r.useEffect)(()=>{if(!es)return;let e=document.body.style.overflow,t=document.documentElement.style.overflow,r=document.body.style.overscrollBehavior;document.body.style.overflow="hidden",document.documentElement.style.overflow="hidden",document.body.style.overscrollBehavior="none";let n=e=>{"Escape"===e.key&&(eo(!1),ed(""))};return window.addEventListener("keydown",n),()=>{document.body.style.overflow=e,document.documentElement.style.overflow=t,document.body.style.overscrollBehavior=r,window.removeEventListener("keydown",n)}},[es]);let eC=e=>{e!==O&&(ef(),ex.current=!1,B(!1),J(null),W(null),U("idle"),_(void 0),X(!1),et(null),D(e),"qr"===e?(en("loading"),setTimeout(()=>ej(),0)):(en("idle"),ei(30)))},ek=(0,r.useCallback)(e=>{Q(e.target.value),Z&&J(null),H&&(ef(),W(null),U("idle"),_(void 0))},[Z,H,ef]),eN=()=>{let e=G.replace(/\D/g,"");(J(null),!e||e.length<8)?J(eb.errInvalidNum):e.startsWith("0")||e.length<11?eo(!0):ew(e)},eS=(0,r.useMemo)(()=>{let e=el.trim().toLowerCase().replace(/^\+/,"");return e?T.filter(([t,r])=>t.toLowerCase().includes(e)||r.includes(e)):T},[el]);return(0,t.jsxs)("main",{className:"ntech-page bot-blue-redesign notranslate",translate:"no",dir:"ar"===M?"rtl":"ltr",children:[(0,t.jsx)("div",{className:"page-bg","aria-hidden":"true"}),(0,t.jsxs)("section",{className:"bot-container",children:[(0,t.jsxs)("div",{className:"hero-grid",children:[(0,t.jsxs)("div",{className:"hero-left",children:[(0,t.jsxs)("div",{className:"status-group",children:[(0,t.jsxs)("div",{className:"secure-badge",children:[(0,t.jsx)(v.Sparkles,{size:11}),(0,t.jsx)("span",{children:eb.badge}),(0,t.jsx)("i",{className:"live-dot"})]}),(0,t.jsxs)("div",{className:"ping-pill",children:[(0,t.jsx)(i.Activity,{size:11}),(0,t.jsx)("span",{children:eb.online})]})]}),(0,t.jsxs)("div",{className:"hero-title-wrap",children:[(0,t.jsxs)("h1",{children:[eb.title1,(0,t.jsx)("strong",{children:eb.title2})]}),(0,t.jsx)("p",{children:eb.subtitle})]}),(0,t.jsxs)("div",{className:"micro-specs",children:[(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(m.ShieldCheck,{size:12}),eb.spec1]}),(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(d.Cpu,{size:12}),eb.spec2]}),(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(k.Zap,{size:12}),eb.spec3]})]})]}),(0,t.jsx)("div",{className:"hero-right",children:(0,t.jsxs)("div",{className:"system-card",children:[(0,t.jsx)("div",{className:"card-top-glow"}),(0,t.jsx)("div",{className:"card-tabs-wrap",children:(0,t.jsxs)("div",{className:"mode-switcher",children:[(0,t.jsxs)("button",{type:"button",className:"pair"===O?"active":"",onClick:()=>eC("pair"),children:[(0,t.jsx)(u.KeyRound,{size:14}),(0,t.jsx)("span",{children:eb.tabPair})]}),(0,t.jsxs)("button",{type:"button",className:"qr"===O?"active":"",onClick:()=>eC("qr"),children:[(0,t.jsx)(y.Smartphone,{size:14}),(0,t.jsx)("span",{children:eb.tabQr})]})]})}),(0,t.jsxs)("div",{className:"card-header",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"card-kicker",children:eb.authKicker}),(0,t.jsx)("h2",{children:"pair"===O?eb.pairHeading:eb.qrHeading}),(0,t.jsx)("p",{children:"pair"===O?eb.pairSub:eb.qrSub})]}),(0,t.jsx)("div",{className:"header-icon",children:"pair"===O?(0,t.jsx)(u.KeyRound,{size:17}):(0,t.jsx)(y.Smartphone,{size:17})})]}),(0,t.jsxs)("div",{className:"card-content",children:[void 0!==Y&&(0,t.jsxs)("div",{className:"bonus-banner",children:[(0,t.jsx)(v.Sparkles,{size:14}),(0,t.jsx)("span",{children:eb.rewardAdded(Y)})]}),"pair"===O?(0,t.jsxs)("div",{className:"fade-in",children:[(0,t.jsxs)("label",{className:"input-label",children:[eb.inputLabel," ",(0,t.jsx)("b",{children:"*"})]}),(0,t.jsxs)("div",{className:"number-input",dir:"ltr",children:[(0,t.jsx)(x.Phone,{size:16,className:"input-icon"}),(0,t.jsx)("input",{value:G,onChange:ek,onKeyDown:e=>{"Enter"===e.key&&eN()},type:"tel",inputMode:"numeric",autoComplete:"tel",placeholder:"94771234567",disabled:P}),G&&(0,t.jsx)("button",{type:"button",className:"clear-number",onClick:()=>{ef(),Q(""),W(null),U("idle"),_(void 0),J(null)},"aria-label":"Clear number",children:(0,t.jsx)(C.X,{size:14})})]}),(0,t.jsxs)("div",{className:"number-hint",children:[(0,t.jsxs)("span",{children:[(0,t.jsx)(c.Globe2,{size:11}),eb.inputHint]}),(0,t.jsx)("code",{dir:"ltr",children:eb.inputExample})]}),(0,t.jsx)("button",{type:"button",className:"primary-btn",onClick:eN,disabled:P||!G.trim(),children:P?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(h.Loader2,{size:15,className:"spin"}),(0,t.jsx)("span",{children:eb.btnGenerating})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.KeyRound,{size:15}),(0,t.jsx)("span",{children:eb.btnGenerate})]})}),Z&&(0,t.jsxs)("div",{className:"error-box fade-in",children:[(0,t.jsx)("strong",{children:eb.connFailed}),(0,t.jsx)("span",{children:Z})]}),H&&"connected"===F&&(0,t.jsxs)("div",{className:"success-box fade-in",children:[(0,t.jsxs)("div",{className:"success-head",children:[(0,t.jsx)("div",{className:"success-icon",children:(0,t.jsx)(o.Check,{size:16})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:eb.botConnectedSmall}),(0,t.jsx)("strong",{children:eb.botConnectedStrong})]}),(0,t.jsx)("span",{className:"status-tag",children:eb.statusOnline})]}),void 0!==K&&(0,t.jsxs)("div",{className:"guide-box",children:[(0,t.jsx)(v.Sparkles,{size:14}),(0,t.jsx)("span",{children:eb.rewardAdded(K)})]}),(0,t.jsxs)("button",{type:"button",className:"settings-after-btn",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:14}),(0,t.jsx)("span",{children:eb.btnOpenSettings}),(0,t.jsx)(s.ArrowRight,{size:14})]})]}),H&&"connected"!==F&&(0,t.jsxs)("div",{className:"success-box fade-in",children:[(0,t.jsxs)("div",{className:"success-head",children:[(0,t.jsx)("div",{className:"success-icon",children:(0,t.jsx)(o.Check,{size:16})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:eb.codeGenSmall}),(0,t.jsx)("strong",{children:eb.codeGenStrong})]}),(0,t.jsx)("span",{className:"status-tag",children:"waiting"===F?eb.statusWaiting:eb.statusReady})]}),(0,t.jsxs)("div",{className:"code-box",dir:"ltr",children:[(0,t.jsx)("strong",{children:H}),(0,t.jsx)("button",{type:"button",className:$?"copy-btn copied":"copy-btn",onClick:async()=>{let e=await ey(H.replace(/-/g,""));X(e),e&&setTimeout(()=>X(!1),2200)},children:$?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.Check,{size:13}),(0,t.jsx)("span",{children:eb.btnCopied})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.Copy,{size:13}),(0,t.jsx)("span",{children:eb.btnCopy})]})})]}),(0,t.jsxs)("div",{className:"guide-box",children:[(0,t.jsx)(y.Smartphone,{size:14}),(0,t.jsx)("span",{children:eb.pairGuide})]})]})]}):(0,t.jsxs)("div",{className:"fade-in",children:[(0,t.jsxs)("div",{className:"qr-top",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{className:"qr-state",children:[(0,t.jsx)("i",{className:"connected"===er?"connected":""}),"connected"===er?eb.qrEstablished:"connecting"===er?eb.qrConnecting:"expired"===er?eb.qrExpired:eb.qrAwaiting]}),(0,t.jsx)("p",{children:"connected"===er?eb.qrSubConnected:eb.qrSubScan})]}),"connected"!==er&&(0,t.jsxs)("strong",{className:"timer",children:[ea,"s"]})]}),(0,t.jsx)("div",{className:"qr-shell",children:(0,t.jsx)("div",{className:"qr-square",children:"connected"===er?(0,t.jsxs)("div",{className:"qr-connected fade-in",children:[(0,t.jsx)("div",{className:"connected-circle",children:(0,t.jsx)(o.Check,{size:30})}),(0,t.jsx)("strong",{children:eb.qrDeviceConnected}),(0,t.jsx)("span",{children:eb.qrActiveMsg}),void 0!==K&&(0,t.jsx)("span",{className:"reward-span",children:eb.rewardAdded(K)})]}):ee?(0,t.jsx)("div",{className:"qr-image fade-in",role:"img","aria-label":"WhatsApp QR Code",children:(0,t.jsx)(a.QRCodeSVG,{value:ee,size:512,level:"M",includeMargin:!0,bgColor:"#ffffff",fgColor:"#000000"})}):"error"===er?(0,t.jsxs)("div",{className:"qr-loading",children:[(0,t.jsx)("strong",{children:eb.connFailed}),(0,t.jsx)("span",{children:Z||eb.errQrSession})]}):(0,t.jsxs)("div",{className:"qr-loading",children:[(0,t.jsx)(h.Loader2,{size:26,className:"spin"}),(0,t.jsx)("strong",{children:eb.qrGenerating}),(0,t.jsx)("span",{children:eb.qrInitMsg})]})})}),"connected"===er?(0,t.jsxs)("button",{type:"button",className:"primary-btn",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:15}),(0,t.jsx)("span",{children:eb.btnOpenSettings}),(0,t.jsx)(s.ArrowRight,{size:15})]}):(0,t.jsxs)("button",{type:"button",className:"secondary-btn",onClick:ej,disabled:P,children:[(0,t.jsx)(j.Wifi,{size:14}),(0,t.jsx)("span",{children:eb.btnRefreshQr})]}),Z&&(0,t.jsxs)("div",{className:"error-box fade-in",children:[(0,t.jsx)("strong",{children:eb.connFailed}),(0,t.jsx)("span",{children:Z})]})]})]}),(0,t.jsxs)("div",{className:"card-footer",children:[(0,t.jsxs)("div",{className:"footer-left",children:[(0,t.jsx)(m.ShieldCheck,{size:13}),(0,t.jsx)("span",{children:eb.footerEncrypted})]}),(0,t.jsxs)("div",{className:"footer-actions",children:[(0,t.jsxs)("button",{type:"button",className:"footer-pill",onClick:()=>e.push("/"),children:[(0,t.jsx)(p.Home,{size:11}),(0,t.jsx)("span",{children:eb.footerHome})]}),(0,t.jsxs)("button",{type:"button",className:"footer-pill accent",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:11}),(0,t.jsx)("span",{children:eb.footerSettings})]})]})]})]})})]}),(0,t.jsxs)("div",{className:"workflow-section",children:[(0,t.jsxs)("div",{className:"workflow-header",children:[(0,t.jsxs)("div",{className:"wf-title",children:[(0,t.jsx)(w.Terminal,{size:14}),(0,t.jsx)("span",{children:eb.stepsHeader})]}),(0,t.jsx)("span",{className:"wf-badge",children:eb.stepsBadge})]}),(0,t.jsxs)("div",{className:"workflow-steps",children:[(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"01"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:eb.step1Title}),(0,t.jsx)("p",{children:eb.step1Desc})]})]}),(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"02"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:eb.step2Title}),(0,t.jsx)("p",{children:eb.step2Desc})]})]}),(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"03"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:eb.step3Title}),(0,t.jsx)("p",{children:eb.step3Desc})]})]})]})]}),(0,t.jsxs)("div",{className:"notice-card",children:[(0,t.jsx)("div",{className:"notice-icon",children:(0,t.jsx)(g.Info,{size:15})}),(0,t.jsxs)("div",{className:"notice-body",children:[(0,t.jsx)("span",{className:"notice-tag",children:z[M]}),(0,t.jsx)("p",{children:eb.promoNote})]})]}),(0,t.jsxs)("div",{className:"settings-banner",children:[(0,t.jsx)("div",{className:"banner-glow","aria-hidden":"true"}),(0,t.jsxs)("div",{className:"banner-left",children:[(0,t.jsx)("div",{className:"banner-icon",children:(0,t.jsx)(f.Settings,{size:20})}),(0,t.jsxs)("div",{className:"banner-text",children:[(0,t.jsx)("div",{className:"banner-tag",children:eb.bannerTag}),(0,t.jsx)("h3",{children:eb.bannerTitle}),(0,t.jsx)("p",{children:eb.bannerDesc})]})]}),(0,t.jsxs)("div",{className:"banner-actions",children:[(0,t.jsxs)("button",{type:"button",className:"btn-dashboard",onClick:()=>e.push("/"),children:[(0,t.jsx)(p.Home,{size:15}),(0,t.jsx)("span",{children:eb.btnDashboard})]}),(0,t.jsxs)("button",{type:"button",className:"btn-settings",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:15}),(0,t.jsx)("span",{children:eb.btnWebSettings}),(0,t.jsx)(s.ArrowRight,{size:15})]})]})]}),(0,t.jsx)(R,{})]}),es&&(0,t.jsx)("div",{className:"country-overlay fade-in",onMouseDown:e=>{e.target===e.currentTarget&&(eo(!1),ed(""))},children:(0,t.jsxs)("div",{className:"country-modal",children:[(0,t.jsxs)("div",{className:"modal-head",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:eb.modalRegion}),(0,t.jsx)("strong",{children:eb.modalChoose})]}),(0,t.jsx)("button",{type:"button",onClick:()=>{eo(!1),ed("")},children:(0,t.jsx)(C.X,{size:18})})]}),(0,t.jsxs)("div",{className:"country-search",children:[(0,t.jsx)(b.Search,{size:15}),(0,t.jsx)("input",{value:el,onChange:e=>ed(e.target.value),placeholder:eb.modalSearch,autoFocus:!0})]}),(0,t.jsx)("div",{className:"country-list",dir:"ltr",children:eS.map(([e,r,n])=>(0,t.jsxs)("button",{type:"button",onClick:()=>{let e,t;return(e=G.replace(/\D/g,"")).startsWith("0")&&(e=e.slice(1)),void(Q(t=`${r}${e}`),eo(!1),ed(""),J(null),ew(t))},children:[(0,t.jsxs)("span",{children:[(0,t.jsx)("b",{children:n}),(0,t.jsx)("strong",{children:e})]}),(0,t.jsxs)("small",{children:["+",r]})]},`${e}-${r}`))})]})}),(0,t.jsx)("style",{dangerouslySetInnerHTML:{__html:`
        * {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: transparent;
          color: var(--nt-text);
          font-family: "Outfit", "Inter", system-ui, -apple-system, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .ntech-page {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          background: transparent;
          overflow-x: hidden;
        }

        /* bot-blue-redesign: OFC blue/cyan, continuous global background, lag-free */
.page-bg{display:none}


        .bot-container {
          position: relative;
          z-index: 2;
          width: min(1180px, 100%);
          margin: 0 auto;
          padding: clamp(10px, 2vh, 24px) clamp(14px, 3vw, 36px) 38px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* === MAIN 2-COLUMN HERO GRID === */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 470px;
          align-items: center;
          gap: clamp(14px, 3.5vw, 42px);
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .status-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .secure-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 11px;
          border-radius: 999px;
          border: 1px solid rgba(34,211,238, 0.25);
          background: rgba(34,211,238, 0.08);
          color: var(--nt-blue);
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          white-space: nowrap;
        }

        .live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
        }

        .ping-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-muted);
          font-size: 10px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ping-pill svg { color: #4ade80; }

        .hero-title-wrap h1 {
          margin: 0;
          word-break: normal;
          overflow-wrap: normal;
          hyphens: none;
          font-size: clamp(24px, 3.8vw, 50px);
          line-height: 1.08;
          font-weight: 900;
          letter-spacing: -0.03em;
        }

        .hero-title-wrap h1 strong {
          display: block;
          margin-top: 2px;
          background: linear-gradient(95deg, var(--nt-blue) 0%, var(--nt-cyan) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero-title-wrap p {
          margin: 6px 0 0;
          max-width: 500px;
          color: var(--nt-muted);
          font-size: 12.5px;
          line-height: 1.5;
        }

        /* Single-Row Compact Micro Specs */
        .micro-specs {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
        }

        .m-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
          font-size: 10.5px;
          font-weight: 700;
          white-space: nowrap;
        }

        .m-chip svg {
          color: var(--nt-cyan);
          flex-shrink: 0;
        }

        /* === AUTHENTICATION CARD === */
        .hero-right {
          width: 100%;
        }

        .system-card {
          position: relative;
          width: 100%;
          border-radius: 22px;
          border: 1px solid rgba(34,211,238, 0.24);
          background: var(--nt-surface);
          box-shadow: none;
          overflow: hidden;
        }

        .card-top-glow {
          height: 2px;
          width: 100%;
          background: linear-gradient(90deg, transparent, var(--nt-cyan), transparent);
        }

        .card-tabs-wrap {
          padding: 13px 16px 0;
        }

        .mode-switcher {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5px;
          padding: 4px;
          border-radius: 13px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
        }

        .mode-switcher button {
          height: 38px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: var(--nt-muted);
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .mode-switcher button:hover {
          color: var(--nt-text);
        }

        .mode-switcher button.active {
          background: var(--nt-btn-blue);
          color: #ffffff;
          box-shadow: none;
        }

        .card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 16px 11px;
          border-bottom: 1px solid var(--nt-line);
        }

        .card-kicker {
          display: block;
          color: var(--nt-cyan);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.12em;
        }

        .card-header h2 {
          margin: 3px 0;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.01em;
        }

        .card-header p {
          margin: 0;
          color: var(--nt-muted);
          font-size: 11.5px;
          line-height: 1.4;
        }

        .header-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(34,211,238, 0.2);
          background: rgba(34,211,238, 0.07);
          color: var(--nt-cyan);
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .card-content {
          padding: 14px 16px 15px;
        }

        .bonus-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          padding: 9px 11px;
          border-radius: 10px;
          background: rgba(74, 222, 128, 0.08);
          border: 1px solid rgba(74, 222, 128, 0.2);
          color: var(--nt-cyan);
          font-size: 11.5px;
          font-weight: 600;
        }

        .input-label {
          display: block;
          margin-bottom: 6px;
          color: var(--nt-text);
          font-size: 12px;
          font-weight: 700;
        }

        .input-label b { color: var(--nt-cyan); }

        .number-input {
          position: relative;
          display: flex;
          align-items: center;
          height: 48px;
          border-radius: 12px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          transition: border-color 0.15s ease;
        }

        .number-input:focus-within {
          border-color: var(--nt-cyan);
          box-shadow: 0 0 0 3px rgba(34,211,238, 0.12);
        }

        .input-icon {
          margin-left: 14px;
          color: var(--nt-muted);
          flex-shrink: 0;
        }

        .number-input input {
          width: 100%;
          height: 100%;
          padding: 0 38px 0 11px;
          border: 0;
          outline: 0;
          background: transparent;
          color: var(--nt-text);
          font-family: inherit;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        .number-input input::placeholder {
          color: var(--nt-muted);
        }

        .clear-number {
          position: absolute;
          right: 9px;
          width: 26px;
          height: 26px;
          border-radius: 7px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-muted);
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .number-hint {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 6px;
          color: var(--nt-muted);
          font-size: 10.5px;
        }

        .number-hint span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .number-hint svg { color: var(--nt-cyan); }
        .number-hint code {
          color: var(--nt-blue);
          font-size: 10.5px;
          font-family: ui-monospace, monospace;
        }

        .primary-btn, .secondary-btn {
          width: 100%;
          min-height: 46px;
          margin-top: 12px;
          padding: 0 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 12px;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          white-space: nowrap;
          cursor: pointer;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }

        .primary-btn {
          border: 1px solid rgba(74, 168, 255, 0.32);
          background: var(--nt-btn-blue);
          color: #ffffff;
          box-shadow: none;
        }

        .primary-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          opacity: 0.92;
        }

        .primary-btn:disabled, .secondary-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .secondary-btn {
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
        }

        .error-box {
          margin-top: 12px;
          padding: 10px 12px;
          border-radius: 11px;
          border: 1px solid rgba(255, 90, 90, 0.35);
          background: rgba(255, 90, 90, 0.08);
        }

        .error-box strong {
          display: block;
          color: #ff6b6b;
          font-size: 9.5px;
          letter-spacing: 0.1em;
        }

        .error-box span {
          display: block;
          margin-top: 3px;
          color: var(--nt-muted);
          font-size: 11.5px;
        }

        .success-box {
          margin-top: 12px;
          padding: 12px;
          border-radius: 14px;
          border: 1px solid rgba(74, 222, 128, 0.22);
          background: rgba(74, 222, 128, 0.04);
        }

        .success-head {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .success-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(74, 222, 128, 0.12);
          color: #4ade80;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .success-head small {
          display: block;
          color: #4ade80;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .success-head strong {
          display: block;
          font-size: 12.5px;
          color: var(--nt-text);
        }

        .status-tag {
          margin-inline-start: auto;
          padding: 3px 7px;
          border-radius: 6px;
          background: rgba(74, 222, 128, 0.12);
          color: #4ade80;
          font-size: 8.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          white-space: nowrap;
        }

        .code-box {
          margin-top: 10px;
          padding: 10px;
          border-radius: 11px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
        }

        .code-box > strong {
          display: block;
          text-align: center;
          color: var(--nt-text);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: clamp(20px, 2.5vw, 26px);
          letter-spacing: 0.22em;
          padding-left: 0.22em;
        }

        .copy-btn {
          width: 100%;
          min-height: 36px;
          margin-top: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 8px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
          font-family: inherit;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
        }

        .copy-btn.copied {
          border-color: rgba(74, 222, 128, 0.35);
          background: rgba(74, 222, 128, 0.12);
          color: #4ade80;
        }

        .guide-box {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-top: 9px;
          padding: 9px 10px;
          border-radius: 9px;
          background: var(--nt-surface2);
          color: var(--nt-muted);
          font-size: 11px;
          line-height: 1.45;
        }

        .guide-box svg {
          color: var(--nt-cyan);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .settings-after-btn {
          width: 100%;
          min-height: 40px;
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border-radius: 9px;
          border: 1px solid rgba(74, 222, 128, 0.3);
          background: rgba(74, 222, 128, 0.12);
          color: #4ade80;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
        }

        /* QR Styles */
        .qr-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .qr-state {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--nt-text);
        }

        .qr-state i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--nt-cyan);
          box-shadow: 0 0 8px var(--nt-cyan);
        }

        .qr-state i.connected {
          background: #4ade80;
          box-shadow: 0 0 8px #4ade80;
        }

        .qr-top p {
          margin: 3px 0 0;
          color: var(--nt-muted);
          font-size: 11.5px;
        }

        .timer {
          padding: 4px 9px;
          border-radius: 7px;
          background: rgba(34,211,238, 0.12);
          color: var(--nt-cyan);
          font-family: ui-monospace, monospace;
          font-size: 12px;
        }

        .qr-shell {
          display: flex;
          justify-content: center;
          margin: 12px 0;
        }

        .qr-square {
          width: 215px;
          height: 215px;
          padding: 9px;
          border-radius: 16px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          display: flex;
          align-items: center;
          justify-content: center;
        }


        /* Subtle premium QR frame: animated OFC blue/cyan ring + soft pulse.
           Ring sits on the frame edge only — never over the QR modules. */
        .qr-square {
          position: relative;
          isolation: isolate;
        }
        .qr-square::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          padding: 2px;
          background: conic-gradient(from var(--qr-angle, 0deg),
            rgba(34,211,238,0) 0deg,
            rgba(34,211,238,.95) 55deg,
            rgba(76,168,255,.95) 110deg,
            rgba(34,211,238,0) 175deg,
            rgba(34,211,238,0) 205deg,
            rgba(76,168,255,.55) 265deg,
            rgba(34,211,238,0) 330deg);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
                  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                  mask-composite: exclude;
          pointer-events: none;
          animation: qr-frame-orbit 3.2s linear infinite;
        }
        .qr-square::after {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          border: 1px solid rgba(76,195,255,.55);
          pointer-events: none;
          opacity: .35;
          transform: scale(1);
          animation: qr-frame-pulse 2.6s ease-out infinite;
        }
        @property --qr-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes qr-frame-orbit {
          to { --qr-angle: 360deg; }
        }
        @keyframes qr-frame-pulse {
          0% { opacity: .4; transform: scale(1); }
          55% { opacity: 0; transform: scale(1.045); }
          100% { opacity: 0; transform: scale(1.045); }
        }
        @media (prefers-reduced-motion: reduce) {
          .qr-square::before, .qr-square::after { animation: none; }
          .qr-square::after { opacity: .25; }
        }

        .qr-image {
          width: 100%;
          height: 100%;
          padding: 7px;
          border-radius: 11px;
          background: #ffffff;
        }

        .qr-image svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .qr-loading, .qr-connected {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 5px;
        }

        .qr-loading svg { color: var(--nt-cyan); }
        .qr-loading strong, .qr-connected strong {
          font-size: 11.5px;
          letter-spacing: 0.06em;
        }
        .qr-loading span, .qr-connected span {
          font-size: 10.5px;
          color: var(--nt-muted);
        }

        .connected-circle {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(74, 222, 128, 0.1);
          border: 1px solid rgba(74, 222, 128, 0.3);
          color: #4ade80;
          display: grid;
          place-items: center;
        }

        /* Card Footer */
        .card-footer {
          min-height: 42px;
          padding: 6px 16px;
          border-top: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .footer-left {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--nt-muted);
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .footer-left svg {
          color: #4ade80;
          flex-shrink: 0;
        }

        .footer-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .footer-pill {
          height: 26px;
          padding: 0 9px;
          border-radius: 6px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
          font-family: inherit;
          font-size: 9.5px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          white-space: nowrap;
          cursor: pointer;
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .footer-pill:hover {
          background: var(--nt-surface2);
          color: var(--nt-text);
        }

        .footer-pill.accent {
          border-color: rgba(34,211,238, 0.25);
          background: rgba(34,211,238, 0.1);
          color: var(--nt-cyan);
        }

        .footer-pill.accent:hover {
          background: rgba(34,211,238, 0.18);
          color: var(--nt-text);
        }

        /* === WORKFLOW SECTION (BELOW AUTH CARD) === */
        .workflow-section {
          padding: 16px 18px;
          border-radius: 20px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .workflow-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .wf-title {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--nt-text);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .wf-title svg { color: var(--nt-cyan); }

        .wf-badge {
          padding: 3px 9px;
          border-radius: 999px;
          background: rgba(34,211,238, 0.1);
          border: 1px solid rgba(34,211,238, 0.22);
          color: var(--nt-cyan);
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .workflow-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .wf-step {
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          display: flex;
          align-items: flex-start;
          gap: 11px;
        }

        .step-num {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(34,211,238, 0.12);
          border: 1px solid rgba(34,211,238, 0.22);
          color: var(--nt-cyan);
          font-family: ui-monospace, monospace;
          font-size: 11px;
          font-weight: 800;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .step-body strong {
          display: block;
          font-size: 13px;
          font-weight: 800;
          color: var(--nt-text);
        }

        .step-body p {
          margin: 3px 0 0;
          font-size: 11.5px;
          line-height: 1.45;
          color: var(--nt-muted);
        }

        /* === PREMIUM BOTTOM SETTINGS BANNER === */
        .settings-banner {
          position: relative;
          overflow: hidden;
          padding: 18px 22px;
          border-radius: 20px;
          border: 1px solid rgba(34,211,238, 0.25);
          background: var(--nt-surface);
          box-shadow: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .banner-glow {
          position: absolute;
          top: 0;
          left: 15%;
          width: 70%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(34,211,238, 0.6), transparent);
        }

        .banner-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .banner-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          border: 1px solid rgba(34,211,238, 0.28);
          background: rgba(34,211,238, 0.12);
          color: var(--nt-cyan);
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .banner-tag {
          color: var(--nt-cyan);
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.12em;
          margin-bottom: 2px;
        }

        .banner-text h3 {
          margin: 0;
          font-size: 15.5px;
          font-weight: 800;
          color: var(--nt-text);
        }

        .banner-text p {
          margin: 3px 0 0;
          max-width: 540px;
          font-size: 12px;
          line-height: 1.45;
          color: var(--nt-muted);
        }

        .banner-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .btn-dashboard {
          min-height: 44px;
          padding: 0 16px;
          border-radius: 12px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          white-space: nowrap;
          cursor: pointer;
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .btn-dashboard:hover {
          background: var(--nt-surface2);
          color: var(--nt-text);
        }

        .btn-settings {
          min-height: 44px;
          padding: 0 20px;
          border-radius: 12px;
          border: 1px solid rgba(74, 168, 255, 0.35);
          background: var(--nt-btn-blue);
          color: #ffffff;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: none;
          transition: transform 0.15s ease, opacity 0.15s ease;
        }

        .btn-settings:hover {
          transform: translateY(-1px);
          opacity: 0.92;
        }

        /* === COUNTRY MODAL === */
        .country-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(2, 6, 16, 0.97);
          overscroll-behavior: contain;
          display: grid;
          place-items: start center;
          padding: calc(96px + env(safe-area-inset-top, 0px)) 14px 14px;
          box-sizing: border-box;
        }

        .country-modal {
          width: min(100%, 420px);
          max-height: calc(100dvh - 124px - env(safe-area-inset-top, 0px));
          border-radius: 20px;
          border: 1px solid rgba(34,211,238, 0.22);
          background: var(--nt-surface);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .modal-head {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 18px;
          border-bottom: 1px solid var(--nt-line);
        }

        .modal-head small {
          display: block;
          color: var(--nt-cyan);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .modal-head strong {
          display: block;
          margin-top: 2px;
          font-size: 15px;
        }

        .modal-head button {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-muted);
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .country-search {
          flex: 0 0 auto;
          position: relative;
          margin: 12px 16px;
        }

        .country-search svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--nt-muted);
        }

        .country-search input {
          width: 100%;
          height: 42px;
          padding: 0 12px 0 38px;
          border-radius: 10px;
          border: 1px solid var(--nt-line);
          background: var(--nt-surface2);
          color: var(--nt-text);
          font-family: inherit;
          font-size: 13px;
          outline: none;
        }

        .country-search input:focus {
          border-color: var(--nt-cyan);
        }

        .country-list {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
          padding: 0 10px 12px;
        }

        .country-list button {
          width: 100%;
          height: 44px;
          padding: 0 12px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: var(--nt-text);
          font-family: inherit;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        }

        .country-list button:hover {
          background: rgba(34,211,238, 0.08);
        }

        .country-list button > span {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .country-list button b { font-size: 18px; }
        .country-list button strong { font-size: 13px; font-weight: 600; color: var(--nt-text); }
        .country-list button small { font-size: 12px; color: var(--nt-muted); font-family: monospace; }

        .spin { animation: spin 0.9s linear infinite; }
        .fade-in { animation: fadeIn 0.2s ease-out; }

        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

        /* === MOBILE & TABLET OPTIMIZATION (ABOVE-THE-FOLD PRIORITY) === */
        @media (max-width: 1100px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .hero-left {
            text-align: center;
            align-items: center;
            gap: 8px;
          }

          .status-group {
            justify-content: center;
          }

          .hero-title-wrap p {
            margin-inline: auto;
          }

          .micro-specs {
            justify-content: center;
          }

          .workflow-steps {
            grid-template-columns: 1fr;
          }

          .settings-banner {
            flex-direction: column;
            align-items: stretch;
          }
        }

        @media (max-width: 640px) {
          .bot-container {
            padding: 8px 12px 32px;
            gap: 12px;
          }

          .hero-title-wrap h1 {
            font-size: 23px;
            line-height: 1.1;
          }

          .hero-title-wrap p {
            font-size: 11.5px;
            margin-top: 4px;
            line-height: 1.4;
          }

          .m-chip {
            padding: 3.5px 8px;
            font-size: 9.5px;
          }

          .card-tabs-wrap {
            padding: 11px 14px 0;
          }

          .card-header {
            padding: 11px 14px 9px;
          }

          .card-content {
            padding: 12px 14px 14px;
          }

          .card-footer {
            padding: 7px 14px;
          }

          .workflow-section {
            padding: 14px;
          }

          .settings-banner {
            padding: 15px 14px;
            gap: 14px;
          }

          .banner-left {
            align-items: flex-start;
          }

          .banner-actions {
            display: grid;
            grid-template-columns: 1fr 1.35fr;
            gap: 8px;
            width: 100%;
          }

          .btn-dashboard, .btn-settings {
            width: 100%;
            min-height: 44px;
            padding: 0 12px;
            font-size: 12px;
          }
        }
      
        /* restored small notice */
        .notice-card{display:flex;align-items:flex-start;gap:11px;padding:11px 14px;border-radius:16px;
          border:1px solid rgba(34,211,238,.28);background:var(--nt-surface)}
        .notice-icon{width:30px;height:30px;border-radius:9px;flex-shrink:0;display:grid;place-items:center;
          border:1px solid rgba(34,211,238,.3);background:rgba(34,211,238,.1);color:var(--nt-cyan)}
        .notice-body{min-width:0;flex:1}
        .notice-tag{display:inline-block;padding:2px 7px;margin-bottom:4px;border-radius:5px;
          background:rgba(34,211,238,.12);border:1px solid rgba(34,211,238,.3);color:var(--nt-blue);
          font-size:8.5px;font-weight:900;letter-spacing:.1em}
        .notice-body p{margin:0;font-size:11.5px;line-height:1.55;color:var(--nt-muted)}
        /* light mode: solid readable surfaces, dark text (washed-out fix) */
        :root[data-theme="light"] .bot-container{opacity:1}
        :root[data-theme="light"] .system-card,
        :root[data-theme="light"] .notice-card,
        :root[data-theme="light"] .settings-banner{background:#ffffff;border-color:rgba(31,90,180,.18)}
        :root[data-theme="light"] .hero-title-wrap h1,
        :root[data-theme="light"] .card-header h2,
        :root[data-theme="light"] .input-label{color:#0b1428}
        :root[data-theme="light"] .hero-title-wrap p,
        :root[data-theme="light"] .card-header p,
        :root[data-theme="light"] .notice-body p{color:#43536f}
        :root[data-theme="light"] .m-chip,
        :root[data-theme="light"] .ping-pill,
        :root[data-theme="light"] .mode-switcher,
        :root[data-theme="light"] .number-input{background:#eef4fc;border-color:rgba(31,90,180,.16)}
        :root[data-theme="light"] .m-chip{color:#0b2a52}
        :root[data-theme="light"] .primary-btn{background:linear-gradient(135deg,#4cc3ff,#1d6fe8)!important;color:#fff!important}
`}})]})}])},84466,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(18566),a=e.i(28835),i=e.i(79432),s=e.i(68877),o=e.i(89664),l=e.i(8734),d=e.i(97142),c=e.i(90985),p=e.i(49817),g=e.i(10818),u=e.i(58925),h=e.i(32781),x=e.i(75387),b=e.i(66595),f=e.i(66794),m=e.i(84026),y=e.i(86206),v=e.i(28623),w=e.i(4139),j=e.i(66627),C=e.i(63676),k=e.i(64569),N=e.i(2527),S=e.i(56889),E=e.i(65709),L=e.i(341);let R=(0,e.i(70703).default)(()=>e.A(4001).then(e=>e.FeedbackPreview),{loadableGenerated:{modules:[68079]},ssr:!1}),A={en:{badge:"E TECH CORE V4.2",online:"Online • 14ms",title1:"Connect Your Bot",title2:"With Ultimate Power.",subtitle:"Instant WhatsApp pairing, 24/7 cloud uptime, and effortless automation control.",spec1:"E2E Encrypted",spec2:"Baileys Core",spec3:"99.9% Uptime",tabPair:"Pair Code",tabQr:"QR Scanner",authKicker:"AUTHENTICATION GATEWAY",pairHeading:"Generate Pair Code",qrHeading:"Scan QR Code",pairSub:"Enter your WhatsApp number to get an 8-digit link code.",qrSub:"Open WhatsApp > Linked Devices and scan the QR code.",inputLabel:"WhatsApp Number",inputHint:"Include country code without +",inputExample:"e.g. 94771234567",btnGenerate:"GET PAIRING CODE",btnGenerating:"GENERATING CODE...",connFailed:"CONNECTION FAILED",errInvalidNum:"Please enter a valid WhatsApp number.",errExpired:"Code expired. Please generate a new pairing code.",errServer:"Unable to connect to E TECH server.",errQrSession:"Unable to create QR session.",errQrConn:"QR connection failed.",botConnectedSmall:"BOT CONNECTED",botConnectedStrong:"Device linked successfully",statusOnline:"ONLINE",statusWaiting:"WAITING...",statusReady:"READY",codeGenSmall:"CODE GENERATED",codeGenStrong:"Ready to link device",btnCopy:"COPY PAIRING CODE",btnCopied:"COPIED TO CLIPBOARD",pairGuide:"Open WhatsApp → Linked Devices → Link with phone number and enter the code.",qrEstablished:"LINK ESTABLISHED",qrConnecting:"CONNECTING...",qrExpired:"QR EXPIRED",qrAwaiting:"AWAITING SCAN",qrSubConnected:"Device linked and active.",qrSubScan:"Scan the live QR code using WhatsApp.",qrDeviceConnected:"DEVICE CONNECTED",qrActiveMsg:"E TECH bot instance is now active.",qrGenerating:"GENERATING QR",qrInitMsg:"Initializing secure session...",btnRefreshQr:"REFRESH QR CODE",btnOpenSettings:"CONFIGURE BOT SETTINGS",footerEncrypted:"E2E ENCRYPTED",footerHome:"HOME",footerSettings:"SETTINGS",stepsHeader:"QUICK DEPLOYMENT GUIDE",stepsBadge:"3 SIMPLE STEPS",step1Title:"Enter Number / Scan",step1Desc:"Enter your WhatsApp number with country code (9477...) and generate the code.",step2Title:"Link on WhatsApp",step2Desc:"Go to WhatsApp → Linked Devices → Link with phone number and paste the code.",step3Title:"Manage in Settings",step3Desc:"Open Web Settings to customize prefix, auto-status, AI chat, and modules.",promoNote:"Since this bot is provided for free, a promotional status update from us will appear only once—at the moment the bot is successfully connected.",bannerTag:"E TECH CONTROL CENTER",bannerTitle:"Bot Configuration & Web Settings",bannerDesc:"Manage command prefix, auto-status view & react, AI chatbot, and active bot sessions.",btnDashboard:"Dashboard",btnWebSettings:"Open Web Settings",modalRegion:"REGION SELECT",modalChoose:"Choose Country Code",modalSearch:"Search country or code (+94)...",rewardAdded:e=>`🎉 10 coins added to your account!${"number"==typeof e?` Balance: ${e}`:""}`},si:{badge:"E TECH පද්ධතිය V4.2",online:"සක්‍රීයයි • 14ms",title1:"ඔබේ WhatsApp Bot",title2:"උපරිම බලය සමඟ සම්බන්ධ කරන්න.",subtitle:"ක්ෂණිකව Pair කිරීමේ හැකියාව, පැය 24 පුරා ක්‍රියාත්මක Cloud පද්ධතිය සහ පහසු පාලනය.",spec1:"පූර්ණ ආරක්ෂිතයි",spec2:"Baileys තාක්ෂණය",spec3:"99.9% ක්‍රියාකාරී",tabPair:"Pair කේතය",tabQr:"QR ස්කෑනරය",authKicker:"ආරක්ෂිත සම්බන්ධතා ද්වාරය",pairHeading:"Pair කේතය ලබාගන්න",qrHeading:"QR කේතය ස්කෑන් කරන්න",pairSub:"ඉලක්කම් 8ක කේතය ලබාගැනීමට ඔබේ WhatsApp අංකය ඇතුළත් කරන්න.",qrSub:"WhatsApp > Linked Devices වෙත ගොස් QR කේතය ස්කෑන් කරන්න.",inputLabel:"WhatsApp දුරකථන අංකය",inputHint:"+ ලකුණ නොමැතිව රටේ කේතය සමඟ",inputExample:"උදා: 94771234567",btnGenerate:"PAIR කේතය ලබාගන්න",btnGenerating:"කේතය සකසමින් පවතී...",connFailed:"සම්බන්ධතාවය අසාර්ථකයි",errInvalidNum:"කරුණාකර නිවැරදි WhatsApp අංකයක් ඇතුළත් කරන්න.",errExpired:"කේතය කල් ඉකුත් වී ඇත. කරුණාකර නව කේතයක් ලබාගන්න.",errServer:"E TECH සර්වරය හා සම්බන්ධ විය නොහැක.",errQrSession:"QR සැසිය ආරම්භ කළ නොහැක.",errQrConn:"QR සම්බන්ධතාවය අසාර්ථක විය.",botConnectedSmall:"බොට් සම්බන්ධ විය",botConnectedStrong:"උපාංගය සාර්ථකව සම්බන්ධ කරන ලදී",statusOnline:"සක්‍රීයයි",statusWaiting:"රැඳී සිටී...",statusReady:"සූදානම්",codeGenSmall:"කේතය සාදා ඇත",codeGenStrong:"උපාංගය සම්බන්ධ කිරීමට සූදානම්",btnCopy:"කේතය COPY කරගන්න",btnCopied:"කේතය COPY විය",pairGuide:"WhatsApp → Linked Devices → Link with phone number වෙත ගොස් ඉහත කේතය ඇතුළත් කරන්න.",qrEstablished:"සම්බන්ධතාවය සාර්ථකයි",qrConnecting:"සම්බන්ධ වෙමින්...",qrExpired:"QR කල් ඉකුත් විය",qrAwaiting:"ස්කෑන් කරන තෙක් රැඳී සිටී",qrSubConnected:"උපාංගය සාර්ථකව සම්බන්ධ වී ඇත.",qrSubScan:"WhatsApp මගින් මෙම QR කේතය ස්කෑන් කරන්න.",qrDeviceConnected:"සාර්ථකව සම්බන්ධ විය",qrActiveMsg:"E TECH බොට් දැන් ක්‍රියාත්මකයි.",qrGenerating:"QR සකසමින්...",qrInitMsg:"ආරක්ෂිත සැසිය ආරම්භ වෙමින් පවතී...",btnRefreshQr:"නව QR කේතයක් ගන්න",btnOpenSettings:"BOT SETTINGS වෙත යන්න",footerEncrypted:"පූර්ණ ආරක්ෂිතයි",footerHome:"මුල් පිටුව",footerSettings:"සැකසුම්",stepsHeader:"සම්බන්ධ කරන ආකාරය",stepsBadge:"සරල පියවර 3යි",step1Title:"අංකය ඇතුළත් කරන්න",step1Desc:"රටේ කේතය සමඟ ඔබේ WhatsApp අංකය (9477...) ඇතුළත් කර Pair කේතය ලබාගන්න.",step2Title:"WhatsApp හරහා අනුමත කරන්න",step2Desc:"WhatsApp → Linked Devices → Link with phone number වෙත ගොස් කේතය ඇතුළත් කරන්න.",step3Title:"Settings මගින් පාලනය කරන්න",step3Desc:"සම්බන්ධ වූ පසු Web Settings වෙත ගොස් Auto-status, AI සහ අනෙකුත් දෑ සකසන්න.",promoNote:"මෙම බොට් නොමිලේ ලබාදෙන නිසා, බොට් සාර්ථකව සම්බන්ධ වූ විට පලමු අවස්ථාවේ පමණක් අපගේ status promotion එකක් පළ වේ.",bannerTag:"E TECH පාලන මධ්‍යස්ථානය",bannerTitle:"Bot පාලන පුවරුව සහ Web Settings",bannerDesc:"Prefix වෙනස් කිරීම, Auto-status view, AI Chatbot, Anti-delete සහ සක්‍රීය බොට් සැසි පහසුවෙන් පාලනය කරන්න.",btnDashboard:"ප්‍රධාන පුවරුව",btnWebSettings:"Web Settings වෙත යන්න",modalRegion:"රට තෝරන්න",modalChoose:"රටේ කේතය තෝරන්න",modalSearch:"රට හෝ කේතය සොයන්න (+94)...",rewardAdded:e=>`🎉 ඔබේ ගිණුමට Coins 10ක් එකතු විය!${"number"==typeof e?` ශේෂය: ${e}`:""}`},ar:{badge:"نظام E TECH V4.2",online:"متصل • 14ms",title1:"اربط البوت الخاص بك",title2:"بقوة فائقة.",subtitle:"ربط فوري عبر واتساب، تشغيل سحابي على مدار الساعة، وتحكم كامل وسهل في الأتمتة.",spec1:"تشفير تام",spec2:"نواة Baileys",spec3:"تشغيل 99.9%",tabPair:"رمز الربط",tabQr:"ماسح QR",authKicker:"بوابة المصادقة الآمنة",pairHeading:"إنشاء رمز الربط",qrHeading:"مسح رمز QR",pairSub:"أدخل رقم واتساب الخاص بك للحصول على رمز ربط مكون من 8 أرقام.",qrSub:"افتح واتساب > الأجهزة المرتبطة وامسح رمز QR.",inputLabel:"رقم واتساب",inputHint:"أدخل رمز الدولة بدون علامة +",inputExample:"مثال: 94771234567",btnGenerate:"احصل على رمز الربط",btnGenerating:"جاري إنشاء الرمز...",connFailed:"فشل الاتصال",errInvalidNum:"يرجى إدخال رقم واتساب صحيح.",errExpired:"انتهت صلاحية الرمز. يرجى إنشاء رمز ربط جديد.",errServer:"تعذر الاتصال بخادم E TECH.",errQrSession:"تعذر إنشاء جلسة QR.",errQrConn:"فشل اتصال QR.",botConnectedSmall:"تم ربط البوت",botConnectedStrong:"تم ربط الجهاز بنجاح",statusOnline:"نشط",statusWaiting:"في الانتظار...",statusReady:"جاهز",codeGenSmall:"تم إنشاء الرمز",codeGenStrong:"جاهز لربط الجهاز",btnCopy:"نسخ رمز الربط",btnCopied:"تم النسخ إلى الحافظة",pairGuide:"افتح واتساب ← الأجهزة المرتبطة ← الربط برقم الهاتف وأدخل الرمز أعلاه.",qrEstablished:"تم الاتصال بنجاح",qrConnecting:"جاري الاتصال...",qrExpired:"انتهت صلاحية QR",qrAwaiting:"بانتظار المسح",qrSubConnected:"الجهاز مرتبط ونشط الآن.",qrSubScan:"امسح رمز QR المباشر باستخدام تطبيق واتساب.",qrDeviceConnected:"تم ربط الجهاز",qrActiveMsg:"نظام بوت E TECH نشط الآن.",qrGenerating:"جاري إنشاء QR",qrInitMsg:"جاري تهيئة الجلسة الآمنة...",btnRefreshQr:"تحديث رمز QR",btnOpenSettings:"إعدادات البوت (SETTINGS)",footerEncrypted:"مشفر بالكامل",footerHome:"الرئيسية",footerSettings:"الإعدادات",stepsHeader:"دليل التشغيل السريع",stepsBadge:"3 خطوات بسيطة",step1Title:"أدخل الرقم أو امسح",step1Desc:"أدخل رقم واتساب مع رمز الدولة (9477...) واضغط للحصول على الرمز.",step2Title:"اربط عبر واتساب",step2Desc:"انتقل إلى واتساب ← الأجهزة المرتبطة ← الربط برقم الهاتف والصق الرمز.",step3Title:"تحكم من الإعدادات",step3Desc:"افتح إعدادات الويب لتخصيص البادئة، الحالات التلقائية، والذكاء الاصطناعي.",promoNote:"هذا البوت مجاني، ويتم نشر حالة ترويجية منا فقط عند ربط البوت بنجاح.",bannerTag:"مركز تحكم E TECH",bannerTitle:"لوحة تحكم البوت وإعدادات الويب",bannerDesc:"تحكم في البادئة، مشاهدة الحالات التلقائية، الرد الذكي AI، وإدارة الجلسات النشطة.",btnDashboard:"لوحة التحكم",btnWebSettings:"فتح إعدادات الويب",modalRegion:"اختر المنطقة",modalChoose:"اختر رمز الدولة",modalSearch:"ابحث عن الدولة أو الرمز (+94)...",rewardAdded:e=>`🎉 تمت إضافة 10 عملات إلى حسابك!${"number"==typeof e?` الرصيد: ${e}`:""}`}},z={en:"NOTICE",si:"දැනුම්දීම",ar:"إشعار"},T=[["Sri Lanka","94","🇱🇰"],["United States","1","🇺🇸"],["United Kingdom","44","🇬🇧"],["India","91","🇮🇳"],["Pakistan","92","🇵🇰"],["Bangladesh","880","🇧🇩"],["Indonesia","62","🇮🇩"],["Malaysia","60","🇲🇾"],["Singapore","65","🇸🇬"],["United Arab Emirates","971","🇦🇪"],["Saudi Arabia","966","🇸🇦"],["Australia","61","🇦🇺"],["Canada","1","🇨🇦"],["Germany","49","🇩🇪"],["France","33","🇫🇷"],["Italy","39","🇮🇹"],["Spain","34","🇪🇸"],["Brazil","55","🇧🇷"],["South Africa","27","🇿🇦"],["Japan","81","🇯🇵"],["South Korea","82","🇰🇷"],["China","86","🇨🇳"],["Russia","7","🇷🇺"],["Afghanistan","93","🇦🇫"],["Åland Islands","358","🇦🇽"],["Albania","355","🇦🇱"],["Algeria","213","🇩🇿"],["American Samoa","1","🇦🇸"],["Andorra","376","🇦🇩"],["Angola","244","🇦🇴"],["Anguilla","1","🇦🇮"],["Antigua & Barbuda","1","🇦🇬"],["Argentina","54","🇦🇷"],["Armenia","374","🇦🇲"],["Aruba","297","🇦🇼"],["Ascension Island","247","🇦🇨"],["Austria","43","🇦🇹"],["Azerbaijan","994","🇦🇿"],["Bahamas","1","🇧🇸"],["Bahrain","973","🇧🇭"],["Barbados","1","🇧🇧"],["Belarus","375","🇧🇾"],["Belgium","32","🇧🇪"],["Belize","501","🇧🇿"],["Benin","229","🇧🇯"],["Bermuda","1","🇧🇲"],["Bhutan","975","🇧🇹"],["Bolivia","591","🇧🇴"],["Bosnia & Herzegovina","387","🇧🇦"],["Botswana","267","🇧🇼"],["British Indian Ocean Territory","246","🇮🇴"],["British Virgin Islands","1","🇻🇬"],["Brunei","673","🇧🇳"],["Bulgaria","359","🇧🇬"],["Burkina Faso","226","🇧🇫"],["Burundi","257","🇧🇮"],["Cambodia","855","🇰🇭"],["Cameroon","237","🇨🇲"],["Cape Verde","238","🇨🇻"],["Caribbean Netherlands","599","🇧🇶"],["Cayman Islands","1","🇰🇾"],["Central African Republic","236","🇨🇫"],["Chad","235","🇹🇩"],["Chile","56","🇨🇱"],["Christmas Island","61","🇨🇽"],["Cocos (Keeling) Islands","61","🇨🇨"],["Colombia","57","🇨🇴"],["Comoros","269","🇰🇲"],["Congo - Brazzaville","242","🇨🇬"],["Congo - Kinshasa","243","🇨🇩"],["Cook Islands","682","🇨🇰"],["Costa Rica","506","🇨🇷"],["Côte d’Ivoire","225","🇨🇮"],["Croatia","385","🇭🇷"],["Cuba","53","🇨🇺"],["Curaçao","599","🇨🇼"],["Cyprus","357","🇨🇾"],["Czechia","420","🇨🇿"],["Denmark","45","🇩🇰"],["Djibouti","253","🇩🇯"],["Dominica","1","🇩🇲"],["Dominican Republic","1","🇩🇴"],["Ecuador","593","🇪🇨"],["Egypt","20","🇪🇬"],["El Salvador","503","🇸🇻"],["Equatorial Guinea","240","🇬🇶"],["Eritrea","291","🇪🇷"],["Estonia","372","🇪🇪"],["Eswatini","268","🇸🇿"],["Ethiopia","251","🇪🇹"],["Falkland Islands","500","🇫🇰"],["Faroe Islands","298","🇫🇴"],["Fiji","679","🇫🇯"],["Finland","358","🇫🇮"],["French Guiana","594","🇬🇫"],["French Polynesia","689","🇵🇫"],["Gabon","241","🇬🇦"],["Gambia","220","🇬🇲"],["Georgia","995","🇬🇪"],["Ghana","233","🇬🇭"],["Gibraltar","350","🇬🇮"],["Greece","30","🇬🇷"],["Greenland","299","🇬🇱"],["Grenada","1","🇬🇩"],["Guadeloupe","590","🇬🇵"],["Guam","1","🇬🇺"],["Guatemala","502","🇬🇹"],["Guernsey","44","🇬🇬"],["Guinea","224","🇬🇳"],["Guinea-Bissau","245","🇬🇼"],["Guyana","592","🇬🇾"],["Haiti","509","🇭🇹"],["Honduras","504","🇭🇳"],["Hong Kong SAR China","852","🇭🇰"],["Hungary","36","🇭🇺"],["Iceland","354","🇮🇸"],["Iran","98","🇮🇷"],["Iraq","964","🇮🇶"],["Ireland","353","🇮🇪"],["Isle of Man","44","🇮🇲"],["Israel","972","🇮🇱"],["Jamaica","1","🇯🇲"],["Jersey","44","🇯🇪"],["Jordan","962","🇯🇴"],["Kazakhstan","7","🇰🇿"],["Kenya","254","🇰🇪"],["Kiribati","686","🇰🇮"],["Kosovo","383","🇽🇰"],["Kuwait","965","🇰🇼"],["Kyrgyzstan","996","🇰🇬"],["Laos","856","🇱🇦"],["Latvia","371","🇱🇻"],["Lebanon","961","🇱🇧"],["Lesotho","266","🇱🇸"],["Liberia","231","🇱🇷"],["Libya","218","🇱🇾"],["Liechtenstein","423","🇱🇮"],["Lithuania","370","🇱🇹"],["Luxembourg","352","🇱🇺"],["Macao SAR China","853","🇲🇴"],["Madagascar","261","🇲🇬"],["Malawi","265","🇲🇼"],["Maldives","960","🇲🇻"],["Mali","223","🇲🇱"],["Malta","356","🇲🇹"],["Marshall Islands","692","🇲🇭"],["Martinique","596","🇲🇶"],["Mauritania","222","🇲🇷"],["Mauritius","230","🇲🇺"],["Mayotte","262","🇾🇹"],["Mexico","52","🇲🇽"],["Micronesia","691","🇫🇲"],["Moldova","373","🇲🇩"],["Monaco","377","🇲🇨"],["Mongolia","976","🇲🇳"],["Montenegro","382","🇲🇪"],["Montserrat","1","🇲🇸"],["Morocco","212","🇲🇦"],["Mozambique","258","🇲🇿"],["Myanmar (Burma)","95","🇲🇲"],["Namibia","264","🇳🇦"],["Nauru","674","🇳🇷"],["Nepal","977","🇳🇵"],["Netherlands","31","🇳🇱"],["New Caledonia","687","🇳🇨"],["New Zealand","64","🇳🇿"],["Nicaragua","505","🇳🇮"],["Niger","227","🇳🇪"],["Nigeria","234","🇳🇬"],["Niue","683","🇳🇺"],["Norfolk Island","672","🇳🇫"],["North Korea","850","🇰🇵"],["North Macedonia","389","🇲🇰"],["Northern Mariana Islands","1","🇲🇵"],["Norway","47","🇳🇴"],["Oman","968","🇴🇲"],["Palau","680","🇵🇼"],["Palestinian Territories","970","🇵🇸"],["Panama","507","🇵🇦"],["Papua New Guinea","675","🇵🇬"],["Paraguay","595","🇵🇾"],["Peru","51","🇵🇪"],["Philippines","63","🇵🇭"],["Poland","48","🇵🇱"],["Portugal","351","🇵🇹"],["Puerto Rico","1","🇵🇷"],["Qatar","974","🇶🇦"],["Réunion","262","🇷🇪"],["Romania","40","🇷🇴"],["Rwanda","250","🇷🇼"],["Samoa","685","🇼🇸"],["San Marino","378","🇸🇲"],["São Tomé & Príncipe","239","🇸🇹"],["Senegal","221","🇸🇳"],["Serbia","381","🇷🇸"],["Seychelles","248","🇸🇨"],["Sierra Leone","232","🇸🇱"],["Sint Maarten","1","🇸🇽"],["Slovakia","421","🇸🇰"],["Slovenia","386","🇸🇮"],["Solomon Islands","677","🇸🇧"],["Somalia","252","🇸🇴"],["South Sudan","211","🇸🇸"],["St. Barthélemy","590","🇧🇱"],["St. Helena","290","🇸🇭"],["St. Kitts & Nevis","1","🇰🇳"],["St. Lucia","1","🇱🇨"],["St. Martin","590","🇲🇫"],["St. Pierre & Miquelon","508","🇵🇲"],["St. Vincent & Grenadines","1","🇻🇨"],["Sudan","249","🇸🇩"],["Suriname","597","🇸🇷"],["Svalbard & Jan Mayen","47","🇸🇯"],["Sweden","46","🇸🇪"],["Switzerland","41","🇨🇭"],["Syria","963","🇸🇾"],["Taiwan","886","🇹🇼"],["Tajikistan","992","🇹🇯"],["Tanzania","255","🇹🇿"],["Thailand","66","🇹🇭"],["Timor-Leste","670","🇹🇱"],["Togo","228","🇹🇬"],["Tokelau","690","🇹🇰"],["Tonga","676","🇹🇴"],["Trinidad & Tobago","1","🇹🇹"],["Tristan da Cunha","290","🇹🇦"],["Tunisia","216","🇹🇳"],["Türkiye","90","🇹🇷"],["Turkmenistan","993","🇹🇲"],["Turks & Caicos Islands","1","🇹🇨"],["Tuvalu","688","🇹🇻"],["U.S. Virgin Islands","1","🇻🇮"],["Uganda","256","🇺🇬"],["Ukraine","380","🇺🇦"],["Uruguay","598","🇺🇾"],["Uzbekistan","998","🇺🇿"],["Vanuatu","678","🇻🇺"],["Vatican City","39","🇻🇦"],["Venezuela","58","🇻🇪"],["Vietnam","84","🇻🇳"],["Wallis & Futuna","681","🇼🇫"],["Western Sahara","212","🇪🇭"],["Yemen","967","🇾🇪"],["Zambia","260","🇿🇲"],["Zimbabwe","263","🇿🇼"]],I=e=>"connected"===e||"open"===e,M=e=>{let t=String(e||"").toLowerCase();return"expired"===t||"failed"===t||"timed_out"===t||"timeout"===t||"logged_out"===t||"not_found"===t};function q({size:e=20,className:r="",style:n}){return(0,t.jsx)("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",className:r,style:n,"aria-hidden":"true",children:(0,t.jsxs)("g",{stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round",children:[(0,t.jsx)("line",{x1:"12",y1:"2",x2:"12",y2:"22"}),(0,t.jsx)("line",{x1:"3.34",y1:"7",x2:"20.66",y2:"17"}),(0,t.jsx)("line",{x1:"3.34",y1:"17",x2:"20.66",y2:"7"}),(0,t.jsx)("path",{d:"M9.5 4 L12 6 L14.5 4"}),(0,t.jsx)("path",{d:"M9.5 20 L12 18 L14.5 20"}),(0,t.jsx)("path",{d:"M4.5 9 L7.5 10 L7.5 13"}),(0,t.jsx)("path",{d:"M19.5 15 L16.5 14 L16.5 11"}),(0,t.jsx)("path",{d:"M4.5 15 L7.5 14 L7.5 11"}),(0,t.jsx)("path",{d:"M19.5 9 L16.5 10 L16.5 13"}),(0,t.jsx)("circle",{cx:"12",cy:"12",r:"1.5",fill:"currentColor",stroke:"none"})]})})}function O({size:e=180,className:r=""}){return(0,t.jsxs)("svg",{width:e,height:e,viewBox:"0 0 200 200",fill:"none",className:r,"aria-hidden":"true",children:[(0,t.jsxs)("defs",{children:[(0,t.jsxs)("radialGradient",{id:"starCore",cx:"50%",cy:"50%",r:"50%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"#ffffff",stopOpacity:"1"}),(0,t.jsx)("stop",{offset:"15%",stopColor:"#fffbe6",stopOpacity:"1"}),(0,t.jsx)("stop",{offset:"40%",stopColor:"#ffd700",stopOpacity:"0.9"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"#ff9500",stopOpacity:"0"})]}),(0,t.jsxs)("linearGradient",{id:"starBodyGold",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"#fff8c4"}),(0,t.jsx)("stop",{offset:"30%",stopColor:"#ffd700"}),(0,t.jsx)("stop",{offset:"70%",stopColor:"#d4af37"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"#8b6508"})]}),(0,t.jsxs)("linearGradient",{id:"lensFlare",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"rgba(255,215,0,0)"}),(0,t.jsx)("stop",{offset:"50%",stopColor:"rgba(255,215,0,1)"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"rgba(255,215,0,0)"})]})]}),(0,t.jsx)("circle",{cx:"100",cy:"100",r:"80",fill:"url(#starCore)"}),(0,t.jsx)("rect",{x:"20",y:"99",width:"160",height:"2",fill:"url(#lensFlare)"}),(0,t.jsx)("rect",{x:"99",y:"20",width:"2",height:"160",fill:"url(#lensFlare)"}),(0,t.jsx)("path",{d:"M100 15 L118 75 L185 80 L130 120 L150 180 L100 145 L50 180 L70 120 L15 80 L82 75 Z",fill:"#8b6508",stroke:"#ffd700",strokeWidth:"1",strokeLinejoin:"round",transform:"translate(0, 2)"}),(0,t.jsx)("path",{d:"M100 15 L118 75 L185 80 L130 120 L150 180 L100 145 L50 180 L70 120 L15 80 L82 75 Z",fill:"url(#starBodyGold)",stroke:"#fff8c4",strokeWidth:"1.5",strokeLinejoin:"round"}),(0,t.jsx)("circle",{cx:"100",cy:"100",r:"4",fill:"#ffffff"})]})}function D({className:e=""}){return(0,t.jsxs)("svg",{viewBox:"0 0 300 150",fill:"none",className:e,"aria-hidden":"true",children:[(0,t.jsxs)("defs",{children:[(0,t.jsxs)("linearGradient",{id:"trailGlow",x1:"0%",y1:"0%",x2:"100%",y2:"0%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"rgba(255,215,0,0)"}),(0,t.jsx)("stop",{offset:"50%",stopColor:"rgba(255,215,0,0.4)"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"rgba(255,215,0,1)"})]}),(0,t.jsxs)("linearGradient",{id:"reindeerBody",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"#4a5568"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"#1a202c"})]}),(0,t.jsxs)("linearGradient",{id:"sleighBody",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[(0,t.jsx)("stop",{offset:"0%",stopColor:"#e53e3e"}),(0,t.jsx)("stop",{offset:"100%",stopColor:"#742a2a"})]})]}),(0,t.jsx)("path",{d:"M250 60 Q270 30 300 45",stroke:"url(#trailGlow)",strokeWidth:"3",strokeDasharray:"6 4",opacity:"0.9"}),(0,t.jsx)("circle",{cx:"260",cy:"40",r:"2",fill:"#ffe066"}),(0,t.jsx)("circle",{cx:"275",cy:"35",r:"1.5",fill:"#ffe066"}),(0,t.jsx)("circle",{cx:"290",cy:"42",r:"1",fill:"#ffe066"}),(0,t.jsx)("circle",{cx:"240",cy:"55",r:"1.5",fill:"#fff"}),(0,t.jsxs)("g",{opacity:"0.6",transform:"translate(15, -15) scale(0.85)",children:[(0,t.jsx)("path",{d:"M30 80 Q45 60 60 80 Q65 90 50 100 Q35 110 25 105 Q15 90 30 80 Z",fill:"#1a202c"}),(0,t.jsx)("path",{d:"M45 70 Q60 55 75 70",stroke:"#4a5568",strokeWidth:"3"}),(0,t.jsx)("path",{d:"M30 80 L15 65 M40 75 L25 60",stroke:"#1a202c",strokeWidth:"3"})]}),(0,t.jsxs)("g",{children:[(0,t.jsx)("path",{d:"M20 80 Q35 60 50 80 Q55 90 40 100 Q25 110 15 105 Q5 90 20 80 Z",fill:"url(#reindeerBody)"}),(0,t.jsx)("path",{d:"M35 70 Q50 55 65 70",stroke:"#a0aec0",strokeWidth:"2.5",fill:"none"}),(0,t.jsx)("path",{d:"M35 70 L25 55 M45 65 L40 50",stroke:"#a0aec0",strokeWidth:"2",fill:"none"}),(0,t.jsx)("path",{d:"M20 80 L10 65 M30 75 L20 60",stroke:"#1a202c",strokeWidth:"2.5",fill:"none"})]}),(0,t.jsx)("path",{d:"M50 80 Q80 50 110 80",stroke:"#f6e05e",strokeWidth:"1.5",strokeDasharray:"4 3",fill:"none"}),(0,t.jsx)("path",{d:"M110 80 Q135 60 180 80 L190 105 Q150 125 100 105 Z",fill:"url(#sleighBody)"}),(0,t.jsx)("path",{d:"M100 105 Q150 125 190 105 L200 115 Q150 135 90 115 Z",fill:"#742a2a"}),(0,t.jsx)("path",{d:"M110 80 Q135 60 180 80 L185 85 Q135 65 105 85 Z",fill:"#d4af37"}),(0,t.jsx)("path",{d:"M190 105 L220 95 L225 105 L200 115 Z",fill:"#d4af37"}),(0,t.jsx)("circle",{cx:"145",cy:"70",r:"12",fill:"#fbd38d"}),(0,t.jsx)("path",{d:"M133 70 Q145 50 157 70 Z",fill:"#e53e3e"}),(0,t.jsx)("circle",{cx:"140",cy:"70",r:"2",fill:"#fff"}),(0,t.jsx)("circle",{cx:"150",cy:"70",r:"2",fill:"#fff"}),(0,t.jsx)("path",{d:"M143 76 Q145 80 147 76",stroke:"#fff",strokeWidth:"2",fill:"none"}),(0,t.jsx)("path",{d:"M145 82 L130 105 L165 105 L155 82 Z",fill:"#e53e3e"}),(0,t.jsx)("path",{d:"M130 105 Q145 115 165 105",stroke:"#fff",strokeWidth:"4",fill:"none"}),(0,t.jsx)("rect",{x:"165",y:"88",width:"15",height:"15",fill:"#2a9d8f",rx:"2"}),(0,t.jsx)("path",{d:"M165 93 L180 93 M172.5 88 L172.5 103",stroke:"#f6e05e",strokeWidth:"2"}),(0,t.jsx)("rect",{x:"180",y:"85",width:"12",height:"12",fill:"#d4af37",rx:"2"}),(0,t.jsx)("path",{d:"M180 89 L192 89 M186 85 L186 97",stroke:"#fff",strokeWidth:"1.5"})]})}e.s(["default",0,function(){let e=(0,n.useRouter)(),[G,Q]=(0,r.useState)("en"),[P,B]=(0,r.useState)("pair"),[H,W]=(0,r.useState)(""),[F,U]=(0,r.useState)(!1),[K,_]=(0,r.useState)(null),[Y,V]=(0,r.useState)("idle"),[$,X]=(0,r.useState)(void 0),[Z,J]=(0,r.useState)(void 0),[ee,et]=(0,r.useState)(!1),[er,en]=(0,r.useState)(null),[ea,ei]=(0,r.useState)(null),[es,eo]=(0,r.useState)("idle"),[el,ed]=(0,r.useState)(30),[ec,ep]=(0,r.useState)(!1),[eg,eu]=(0,r.useState)(""),eh=(0,r.useRef)(null),ex=(0,r.useRef)(null),eb=(0,r.useRef)(null),ef=(0,r.useRef)(null),em=(0,r.useRef)(!1),ey=(0,r.useRef)(!1),ev=(0,r.useRef)(null),ew=A[G];(0,r.useEffect)(()=>{let e=e=>{if(!e)return null;let t=e.toLowerCase().trim();return"si"===t||t.startsWith("si-")||t.includes("sinhala")||t.includes("සිංහල")||t.includes("/si")?"si":"ar"===t||t.startsWith("ar-")||t.includes("arabic")||t.includes("العربية")||t.includes("/ar")?"ar":"en"===t||t.startsWith("en-")||t.includes("english")?"en":null},t=()=>{try{let t=document.documentElement;if(t.getAttribute("dir")?.toLowerCase()==="rtl")return void Q("ar");let r=e(t.lang)||e(t.getAttribute("data-lang"))||e(t.getAttribute("data-language"))||e(document.body?.getAttribute("data-lang"));if(r)return void Q(r);for(let t of["lang","language","locale","ntech_lang","ntech-lang","app_lang","selectedLanguage","NEXT_LOCALE","i18nextLng"]){let r=e(localStorage.getItem(t));if(r)return void Q(r)}for(let t of document.cookie.split(";")){let[,r]=t.trim().split("="),n=e(decodeURIComponent(r||""));if(n)return void Q(n)}let n=document.querySelector("header")||document.querySelector("nav");if(n){let e=n.textContent||"";if(/[\u0600-\u06FF]/.test(e))return void Q("ar");if(/[\u0D80-\u0DFF]/.test(e))return void Q("si")}}catch{}};t(),window.addEventListener("storage",t),window.addEventListener("languagechange",t),window.addEventListener("langchange",t);let r=()=>{setTimeout(t,40),setTimeout(t,180)};window.addEventListener("click",r,!0);let n=new MutationObserver(t);n.observe(document.documentElement,{attributes:!0,attributeFilter:["lang","dir","class","data-lang","data-language"]});let a=document.querySelector("header")||document.querySelector("nav");return a&&n.observe(a,{childList:!0,subtree:!0,characterData:!0}),()=>{window.removeEventListener("storage",t),window.removeEventListener("languagechange",t),window.removeEventListener("langchange",t),window.removeEventListener("click",r,!0),n.disconnect()}},[]),(0,r.useEffect)(()=>{(0,L.rewardBotActivation)().then(e=>{e?.rewarded&&J("number"==typeof e.coins?e.coins:null)}).catch(()=>{})},[]);let ej=(0,r.useCallback)(()=>{eh.current&&clearInterval(eh.current),ex.current&&clearInterval(ex.current),eb.current&&clearTimeout(eb.current),ef.current&&document.removeEventListener("visibilitychange",ef.current),eh.current=null,ex.current=null,eb.current=null,ef.current=null,em.current=!1,ev.current=null},[]),eC=(0,r.useCallback)(async(e,t)=>{let r=e,n=t;if(!r)try{let e=await (0,L.rewardBotActivation)();e?.rewarded&&(r=!0,"number"==typeof e.coins&&(n=e.coins))}catch{}return r?n:void 0},[]),ek=(0,r.useCallback)(async e=>{try{return await navigator.clipboard.writeText(e),!0}catch{try{let t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t),t.focus(),t.select();let r=document.execCommand("copy");return t.remove(),r}catch{return!1}}},[]),eN=(0,r.useCallback)(e=>{let t=Date.now(),r=async()=>{if(!em.current){if(Date.now()-t>6e5){ej(),V("idle"),en(ew.errExpired);return}em.current=!0;try{let t=await (0,E.getQrStatus)(e);if(t?.success&&I(t.status)){ej();let e=await eC(!!t.rewarded,"number"==typeof t.coins?t.coins:null);X(e),V("connected");return}}catch{}em.current=!1}},n=()=>{"visible"===document.visibilityState&&(em.current=!1,r())};ef.current=n,document.addEventListener("visibilitychange",n),eh.current=setInterval(r,2500)},[ej,eC,ew.errExpired]),eS=(0,r.useCallback)(async e=>{if(!ey.current){ej(),ey.current=!0,U(!0),en(null),_(null),V("idle"),X(void 0),et(!1),eo("idle");try{let t=await (0,N.generatePairingCode)(e);if(t.success&&t.code){_(t.code);let e=await ek(t.code.replace(/-/g,""));et(e),t.sessionId&&(V("waiting"),eN(t.sessionId))}else en(t.success?ew.errServer:t.error)}catch{en(ew.errServer)}finally{U(!1),ey.current=!1}}},[ej,ek,eN,ew.errServer]),eE=(0,r.useCallback)(async()=>{if(!ey.current){ej(),ey.current=!0,U(!0),en(null),ei(null),X(void 0),eo("loading"),ed(30);try{let e=await (0,S.generateQrCode)();if(!e.success||!e.sessionId){eo("error"),en(e.error||ew.errQrSession);return}let t=e.sessionId;ev.current=t,ei(e.qr||null),eo(e.qr?"waiting":"connecting");let r=async()=>{if(!em.current&&ev.current===t){em.current=!0;try{let e=await (0,E.getQrStatus)(t);if(ev.current!==t)return;if(!e?.success){ej(),e?.expired||M(e?.status)?(eo("expired"),ei(null),en(e?.error||ew.errExpired)):(eo("error"),en(e?.error||ew.errQrSession));return}if(I(e.status)){ej();let t=await eC(!!e.rewarded,"number"==typeof e.coins?e.coins:null);eo("connected"),ei(null),X(t);return}if(M(e.status)){ej(),eo("expired"),ei(null),en(e?.error||ew.errExpired);return}e.qr?(ei(e.qr),eo("waiting")):"connecting"===e.status&&eo("connecting")}catch{ej(),eo("error"),en(ew.errQrConn)}finally{em.current=!1}}};e.qr||(eb.current=setTimeout(()=>{r()},800)),eh.current=setInterval(r,4e3),ex.current=setInterval(()=>{ed(e=>e<=1?(ej(),eo("expired"),ei(null),0):e-1)},1e3)}catch{ej(),eo("error"),en(ew.errQrConn)}finally{U(!1),ey.current=!1}}},[ej,eC,ew.errExpired,ew.errQrConn,ew.errQrSession]);(0,r.useEffect)(()=>()=>ej(),[ej]),(0,r.useEffect)(()=>{if(!ec)return;let e=document.body.style.overflow,t=document.documentElement.style.overflow,r=document.body.style.overscrollBehavior;document.body.style.overflow="hidden",document.documentElement.style.overflow="hidden",document.body.style.overscrollBehavior="none";let n=e=>{"Escape"===e.key&&(ep(!1),eu(""))};return window.addEventListener("keydown",n),()=>{document.body.style.overflow=e,document.documentElement.style.overflow=t,document.body.style.overscrollBehavior=r,window.removeEventListener("keydown",n)}},[ec]);let eL=e=>{e!==P&&(ej(),ey.current=!1,U(!1),en(null),_(null),V("idle"),X(void 0),et(!1),ei(null),B(e),"qr"===e?(eo("loading"),ed(30),setTimeout(()=>eE(),0)):(eo("idle"),ed(30)))},eR=(0,r.useCallback)(e=>{W(e.target.value),er&&en(null),K&&(ej(),_(null),V("idle"),X(void 0))},[er,K,ej]),eA=()=>{let e=H.replace(/\D/g,"");(en(null),!e||e.length<8)?en(ew.errInvalidNum):e.startsWith("0")||e.length<11?ep(!0):eS(e)},ez=(0,r.useMemo)(()=>{let e=eg.trim().toLowerCase().replace(/^\+/,"");return e?T.filter(([t,r])=>t.toLowerCase().includes(e)||r.includes(e)):T},[eg]);return(0,t.jsxs)("main",{className:"ntech-page notranslate",translate:"no",dir:"ar"===G?"rtl":"ltr",children:[(0,t.jsxs)("div",{className:"nt-bg-layer","aria-hidden":"true",children:[(0,t.jsx)("div",{className:"nt-sky-gradient"}),(0,t.jsx)("div",{className:"nt-aurora-glow"}),(0,t.jsx)("div",{className:"nt-landscape",children:(0,t.jsxs)("svg",{viewBox:"0 0 1440 320",preserveAspectRatio:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,t.jsx)("path",{fill:"rgba(10, 18, 35, 0.6)",d:"M0,192L48,176C96,160,192,128,288,138.7C384,149,480,203,576,213.3C672,224,768,192,864,165.3C960,139,1056,117,1152,128C1248,139,1344,181,1392,202.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"}),(0,t.jsx)("path",{fill:"rgba(20, 35, 55, 0.8)",d:"M0,256L60,234.7C120,213,240,171,360,176C480,181,600,235,720,245.3C840,256,960,224,1080,197.3C1200,171,1320,149,1380,138.7L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"}),(0,t.jsx)("path",{fill:"#02050a",d:"M0,288L20,280L30,290L40,270L50,285L70,260L80,280L100,250L110,275L130,260L140,285L160,265L170,290L200,270L210,285L230,260L240,280L270,250L280,275L300,265L310,290L340,270L350,285L380,250L390,275L410,260L420,280L450,245L460,275L480,265L490,285L520,260L530,280L560,250L570,275L590,265L600,290L630,270L640,285L660,260L670,280L700,245L710,275L730,265L740,285L770,250L780,280L800,260L810,285L840,255L850,280L870,265L880,290L910,270L920,285L940,250L950,275L980,265L990,285L1020,260L1030,280L1060,250L1070,275L1090,265L1100,290L1130,270L1140,285L1160,260L1170,280L1200,245L1210,275L1230,265L1240,285L1270,250L1280,280L1300,260L1310,285L1340,255L1350,280L1370,265L1380,290L1410,270L1420,285L1440,260L1440,320L0,320Z"})]})}),(0,t.jsx)("div",{className:"nt-fog"}),(0,t.jsxs)("div",{className:"nt-starfield",children:[(0,t.jsx)("div",{className:"nt-shooting-star shoot-1"}),(0,t.jsx)("div",{className:"nt-shooting-star shoot-2"})]}),(0,t.jsx)("div",{className:"nt-snow-layer",children:Array.from({length:15}).map((e,r)=>(0,t.jsx)("span",{className:"nt-snowflake",style:{left:`${(37*r+13)%100}%`,animationDelay:`${.8*r%14}s`,animationDuration:`${15+r%6*4}s`,opacity:.3+r%4*.2},children:(0,t.jsx)(q,{size:12+r%3*4})},r))}),(0,t.jsx)("div",{className:"nt-santa-container",children:(0,t.jsx)(D,{className:"nt-santa"})})]}),(0,t.jsx)("div",{className:"nt-fixed-star","aria-hidden":"true",children:(0,t.jsxs)("div",{className:"nt-holo-core",children:[(0,t.jsx)("div",{className:"nt-ring-outer"}),(0,t.jsx)("div",{className:"nt-sparkle sp-1"}),(0,t.jsx)("div",{className:"nt-sparkle sp-2"}),(0,t.jsx)("div",{className:"nt-sparkle sp-3"}),(0,t.jsx)("div",{className:"nt-orbit-dot dot-1"}),(0,t.jsx)("div",{className:"nt-orbit-dot dot-2"}),(0,t.jsx)("div",{className:"nt-orbit-dot dot-3"}),(0,t.jsx)("div",{className:"nt-ring-a"}),(0,t.jsx)("div",{className:"nt-ring-b"}),(0,t.jsx)("div",{className:"nt-holo-center",children:(0,t.jsx)(O,{size:160})})]})}),(0,t.jsxs)("section",{className:"bot-container",children:[(0,t.jsxs)("div",{className:"hero-grid",children:[(0,t.jsxs)("div",{className:"hero-left",children:[(0,t.jsxs)("div",{className:"status-group",children:[(0,t.jsxs)("div",{className:"secure-badge",children:[(0,t.jsx)(v.Sparkles,{size:11}),(0,t.jsx)("span",{children:ew.badge}),(0,t.jsx)("i",{className:"live-dot"})]}),(0,t.jsxs)("div",{className:"ping-pill",children:[(0,t.jsx)(i.Activity,{size:11}),(0,t.jsx)("span",{children:ew.online})]})]}),(0,t.jsxs)("div",{className:"hero-title-wrap",children:[(0,t.jsxs)("h1",{children:[ew.title1,(0,t.jsx)("strong",{children:ew.title2})]}),(0,t.jsx)("p",{children:ew.subtitle})]}),(0,t.jsxs)("div",{className:"micro-specs",children:[(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(m.ShieldCheck,{size:12}),ew.spec1]}),(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(d.Cpu,{size:12}),ew.spec2]}),(0,t.jsxs)("span",{className:"m-chip",children:[(0,t.jsx)(k.Zap,{size:12}),ew.spec3]})]})]}),(0,t.jsx)("div",{className:"hero-right",children:(0,t.jsxs)("div",{className:"system-card",children:[(0,t.jsx)("div",{className:"card-top-glow"}),(0,t.jsx)("div",{className:"card-tabs-wrap",children:(0,t.jsxs)("div",{className:"mode-switcher",children:[(0,t.jsxs)("button",{type:"button",className:"pair"===P?"active":"",onClick:()=>eL("pair"),children:[(0,t.jsx)(u.KeyRound,{size:14}),(0,t.jsx)("span",{children:ew.tabPair})]}),(0,t.jsxs)("button",{type:"button",className:"qr"===P?"active":"",onClick:()=>eL("qr"),children:[(0,t.jsx)(y.Smartphone,{size:14}),(0,t.jsx)("span",{children:ew.tabQr})]})]})}),(0,t.jsxs)("div",{className:"card-header",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"card-kicker",children:ew.authKicker}),(0,t.jsx)("h2",{children:"pair"===P?ew.pairHeading:ew.qrHeading}),(0,t.jsx)("p",{children:"pair"===P?ew.pairSub:ew.qrSub})]}),(0,t.jsx)("div",{className:"header-icon",children:"pair"===P?(0,t.jsx)(u.KeyRound,{size:17}):(0,t.jsx)(y.Smartphone,{size:17})})]}),(0,t.jsxs)("div",{className:"card-content",children:[void 0!==Z&&(0,t.jsxs)("div",{className:"bonus-banner",children:[(0,t.jsx)(v.Sparkles,{size:14}),(0,t.jsx)("span",{children:ew.rewardAdded(Z)})]}),"pair"===P?(0,t.jsxs)("div",{className:"fade-in",children:[(0,t.jsxs)("label",{className:"input-label",children:[ew.inputLabel," ",(0,t.jsx)("b",{children:"*"})]}),(0,t.jsxs)("div",{className:"number-input",dir:"ltr",children:[(0,t.jsx)(x.Phone,{size:16,className:"input-icon"}),(0,t.jsx)("input",{value:H,onChange:eR,onKeyDown:e=>{"Enter"===e.key&&eA()},type:"tel",inputMode:"numeric",autoComplete:"tel",placeholder:"94771234567",disabled:F}),H&&(0,t.jsx)("button",{type:"button",className:"clear-number",onClick:()=>{ej(),W(""),_(null),V("idle"),X(void 0),en(null)},"aria-label":"Clear number",children:(0,t.jsx)(C.X,{size:14})})]}),(0,t.jsxs)("div",{className:"number-hint",children:[(0,t.jsxs)("span",{children:[(0,t.jsx)(c.Globe2,{size:11}),ew.inputHint]}),(0,t.jsx)("code",{dir:"ltr",children:ew.inputExample})]}),(0,t.jsx)("button",{type:"button",className:"primary-btn",onClick:eA,disabled:F||!H.trim(),children:F?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(h.Loader2,{size:15,className:"spin"}),(0,t.jsx)("span",{children:ew.btnGenerating})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(u.KeyRound,{size:15}),(0,t.jsx)("span",{children:ew.btnGenerate})]})}),er&&(0,t.jsxs)("div",{className:"error-box fade-in",children:[(0,t.jsx)("strong",{children:ew.connFailed}),(0,t.jsx)("span",{children:er})]}),K&&"connected"===Y&&(0,t.jsxs)("div",{className:"success-box fade-in",children:[(0,t.jsxs)("div",{className:"success-head",children:[(0,t.jsx)("div",{className:"success-icon",children:(0,t.jsx)(o.Check,{size:16})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:ew.botConnectedSmall}),(0,t.jsx)("strong",{children:ew.botConnectedStrong})]}),(0,t.jsx)("span",{className:"status-tag",children:ew.statusOnline})]}),void 0!==$&&(0,t.jsxs)("div",{className:"guide-box",children:[(0,t.jsx)(v.Sparkles,{size:14}),(0,t.jsx)("span",{children:ew.rewardAdded($)})]}),(0,t.jsxs)("button",{type:"button",className:"settings-after-btn",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:14}),(0,t.jsx)("span",{children:ew.btnOpenSettings}),(0,t.jsx)(s.ArrowRight,{size:14})]})]}),K&&"connected"!==Y&&(0,t.jsxs)("div",{className:"success-box fade-in",children:[(0,t.jsxs)("div",{className:"success-head",children:[(0,t.jsx)("div",{className:"success-icon",children:(0,t.jsx)(o.Check,{size:16})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:ew.codeGenSmall}),(0,t.jsx)("strong",{children:ew.codeGenStrong})]}),(0,t.jsx)("span",{className:"status-tag",children:"waiting"===Y?ew.statusWaiting:ew.statusReady})]}),(0,t.jsxs)("div",{className:"code-box",dir:"ltr",children:[(0,t.jsx)("strong",{children:K}),(0,t.jsx)("button",{type:"button",className:ee?"copy-btn copied":"copy-btn",onClick:async()=>{let e=await ek(K.replace(/-/g,""));et(e),e&&setTimeout(()=>et(!1),2200)},children:ee?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(o.Check,{size:13}),(0,t.jsx)("span",{children:ew.btnCopied})]}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(l.Copy,{size:13}),(0,t.jsx)("span",{children:ew.btnCopy})]})})]}),(0,t.jsxs)("div",{className:"guide-box",children:[(0,t.jsx)(y.Smartphone,{size:14}),(0,t.jsx)("span",{children:ew.pairGuide})]})]})]}):(0,t.jsxs)("div",{className:"fade-in",children:[(0,t.jsxs)("div",{className:"qr-top",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("div",{className:"qr-state",children:[(0,t.jsx)("i",{className:"connected"===es?"connected":""}),"connected"===es?ew.qrEstablished:"connecting"===es?ew.qrConnecting:"expired"===es?ew.qrExpired:ew.qrAwaiting]}),(0,t.jsx)("p",{children:"connected"===es?ew.qrSubConnected:ew.qrSubScan})]}),"connected"!==es&&(0,t.jsxs)("strong",{className:"timer",children:[el,"s"]})]}),(0,t.jsx)("div",{className:"qr-shell",children:(0,t.jsx)("div",{className:"qr-square",children:"connected"===es?(0,t.jsxs)("div",{className:"qr-connected fade-in",children:[(0,t.jsx)("div",{className:"connected-circle",children:(0,t.jsx)(o.Check,{size:30})}),(0,t.jsx)("strong",{children:ew.qrDeviceConnected}),(0,t.jsx)("span",{children:ew.qrActiveMsg}),void 0!==$&&(0,t.jsx)("span",{className:"reward-span",children:ew.rewardAdded($)})]}):ea?(0,t.jsx)("div",{className:"qr-image fade-in",role:"img","aria-label":"WhatsApp QR Code",children:(0,t.jsx)(a.QRCodeSVG,{value:ea,size:512,level:"M",includeMargin:!0,bgColor:"#ffffff",fgColor:"#000000"})}):"error"===es?(0,t.jsxs)("div",{className:"qr-loading",children:[(0,t.jsx)("strong",{children:ew.connFailed}),(0,t.jsx)("span",{children:er||ew.errQrSession})]}):(0,t.jsxs)("div",{className:"qr-loading",children:[(0,t.jsx)(h.Loader2,{size:26,className:"spin"}),(0,t.jsx)("strong",{children:ew.qrGenerating}),(0,t.jsx)("span",{children:ew.qrInitMsg})]})})}),"connected"===es?(0,t.jsxs)("button",{type:"button",className:"primary-btn",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:15}),(0,t.jsx)("span",{children:ew.btnOpenSettings}),(0,t.jsx)(s.ArrowRight,{size:15})]}):(0,t.jsxs)("button",{type:"button",className:"secondary-btn",onClick:eE,disabled:F,children:[(0,t.jsx)(j.Wifi,{size:14}),(0,t.jsx)("span",{children:ew.btnRefreshQr})]}),er&&(0,t.jsxs)("div",{className:"error-box fade-in",children:[(0,t.jsx)("strong",{children:ew.connFailed}),(0,t.jsx)("span",{children:er})]})]})]}),(0,t.jsxs)("div",{className:"card-footer",children:[(0,t.jsxs)("div",{className:"footer-left",children:[(0,t.jsx)(m.ShieldCheck,{size:13}),(0,t.jsx)("span",{children:ew.footerEncrypted})]}),(0,t.jsxs)("div",{className:"footer-actions",children:[(0,t.jsxs)("button",{type:"button",className:"footer-pill",onClick:()=>e.push("/"),children:[(0,t.jsx)(p.Home,{size:11}),(0,t.jsx)("span",{children:ew.footerHome})]}),(0,t.jsxs)("button",{type:"button",className:"footer-pill accent",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:11}),(0,t.jsx)("span",{children:ew.footerSettings})]})]})]})]})})]}),(0,t.jsxs)("div",{className:"workflow-section",children:[(0,t.jsxs)("div",{className:"workflow-header",children:[(0,t.jsxs)("div",{className:"wf-title",children:[(0,t.jsx)(w.Terminal,{size:14}),(0,t.jsx)("span",{children:ew.stepsHeader})]}),(0,t.jsx)("span",{className:"wf-badge",children:ew.stepsBadge})]}),(0,t.jsxs)("div",{className:"workflow-steps",children:[(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"01"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:ew.step1Title}),(0,t.jsx)("p",{children:ew.step1Desc})]})]}),(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"02"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:ew.step2Title}),(0,t.jsx)("p",{children:ew.step2Desc})]})]}),(0,t.jsxs)("div",{className:"wf-step",children:[(0,t.jsx)("div",{className:"step-num",children:"03"}),(0,t.jsxs)("div",{className:"step-body",children:[(0,t.jsx)("strong",{children:ew.step3Title}),(0,t.jsx)("p",{children:ew.step3Desc})]})]})]})]}),(0,t.jsxs)("div",{className:"notice-card",children:[(0,t.jsx)("div",{className:"notice-icon",children:(0,t.jsx)(g.Info,{size:15})}),(0,t.jsxs)("div",{className:"notice-body",children:[(0,t.jsx)("span",{className:"notice-tag",children:z[G]}),(0,t.jsx)("p",{children:ew.promoNote})]})]}),(0,t.jsxs)("div",{className:"settings-banner",children:[(0,t.jsx)("div",{className:"banner-glow","aria-hidden":"true"}),(0,t.jsxs)("div",{className:"banner-left",children:[(0,t.jsx)("div",{className:"banner-icon",children:(0,t.jsx)(f.Settings,{size:20})}),(0,t.jsxs)("div",{className:"banner-text",children:[(0,t.jsx)("div",{className:"banner-tag",children:ew.bannerTag}),(0,t.jsx)("h3",{children:ew.bannerTitle}),(0,t.jsx)("p",{children:ew.bannerDesc})]})]}),(0,t.jsxs)("div",{className:"banner-actions",children:[(0,t.jsxs)("button",{type:"button",className:"btn-dashboard",onClick:()=>e.push("/"),children:[(0,t.jsx)(p.Home,{size:15}),(0,t.jsx)("span",{children:ew.btnDashboard})]}),(0,t.jsxs)("button",{type:"button",className:"btn-settings",onClick:()=>e.push("/settings"),children:[(0,t.jsx)(f.Settings,{size:15}),(0,t.jsx)("span",{children:ew.btnWebSettings}),(0,t.jsx)(s.ArrowRight,{size:15})]})]})]}),(0,t.jsx)(R,{})]}),ec&&(0,t.jsx)("div",{className:"country-overlay fade-in",onMouseDown:e=>{e.target===e.currentTarget&&(ep(!1),eu(""))},children:(0,t.jsxs)("div",{className:"country-modal",children:[(0,t.jsxs)("div",{className:"modal-head",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("small",{children:ew.modalRegion}),(0,t.jsx)("strong",{children:ew.modalChoose})]}),(0,t.jsx)("button",{type:"button",onClick:()=>{ep(!1),eu("")},children:(0,t.jsx)(C.X,{size:18})})]}),(0,t.jsxs)("div",{className:"country-search",children:[(0,t.jsx)(b.Search,{size:15}),(0,t.jsx)("input",{value:eg,onChange:e=>eu(e.target.value),placeholder:ew.modalSearch,autoFocus:!0})]}),(0,t.jsx)("div",{className:"country-list",dir:"ltr",children:ez.map(([e,r,n])=>(0,t.jsxs)("button",{type:"button",onClick:()=>{let e,t;return(e=H.replace(/\D/g,"")).startsWith("0")&&(e=e.slice(1)),void(W(t=`${r}${e}`),ep(!1),eu(""),en(null),eS(t))},children:[(0,t.jsxs)("span",{children:[(0,t.jsx)("b",{children:n}),(0,t.jsx)("strong",{children:e})]}),(0,t.jsxs)("small",{children:["+",r]})]},`${e}-${r}`))})]})}),(0,t.jsx)("style",{dangerouslySetInnerHTML:{__html:`
        * {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: #02050a;
          color: #ffffff;
          font-family: "Outfit", "Inter", system-ui, -apple-system, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        .ntech-page {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          background: #02050a;
          overflow-x: hidden;
          isolation: isolate;
        }

        /* ============ CHRISTMAS BACKGROUND ============ */
        .nt-bg-layer {
          position: fixed;
          inset: 0;
          z-index: -20;
          pointer-events: none;
          overflow: hidden;
          background: #02050a;
        }

        .nt-sky-gradient {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 50% -20%, rgba(15, 35, 70, 0.7) 0%, transparent 60%),
            linear-gradient(180deg, #02050a 0%, #050c17 40%, #010204 100%);
        }

        .nt-aurora-glow {
          position: absolute;
          top: 0; left: 10%;
          width: 80%; height: 60%;
          background: radial-gradient(ellipse at 30% 20%, rgba(42, 157, 143, 0.08) 0%, transparent 60%),
                      radial-gradient(ellipse at 70% 30%, rgba(230, 57, 70, 0.05) 0%, transparent 60%);
          animation: nt-auroraMove 20s ease-in-out infinite alternate;
        }

        .nt-landscape {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 400px;
          display: flex;
          align-items: flex-end;
        }
        .nt-landscape svg { width: 100%; height: 100%; display: block; }

        .nt-fog {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 250px;
          background: linear-gradient(to top, rgba(2, 5, 10, 1) 0%, rgba(2, 5, 10, 0.8) 30%, transparent 100%);
        }

        .nt-starfield {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(1.5px 1.5px at 10% 20%, rgba(255,255,255,.9), transparent 100%),
            radial-gradient(1px 1px at 25% 45%, rgba(255,255,255,.7), transparent 100%),
            radial-gradient(2px 2px at 45% 15%, rgba(200,220,255,.9), transparent 100%),
            radial-gradient(1px 1px at 65% 35%, rgba(255,255,255,.8), transparent 100%),
            radial-gradient(1.5px 1.5px at 85% 25%, rgba(255,255,255,.6), transparent 100%);
          animation: nt-starTwinkle 5s ease-in-out infinite alternate;
        }

        .nt-shooting-star {
          position: absolute; width: 120px; height: 1.5px;
          background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,1));
          border-radius: 50%; opacity: 0;
        }
        .nt-shooting-star.shoot-1 { top: 12%; left: 20%; animation: nt-shootStar 10s linear infinite 3s; }
        .nt-shooting-star.shoot-2 { top: 30%; left: 70%; animation: nt-shootStar 15s linear infinite 8s; }

        .nt-snow-layer { position: absolute; inset: 0; overflow: hidden; }
        .nt-snowflake {
          position: absolute; top: -6vh; color: #fff;
          animation-name: nt-snowfall; animation-timing-function: linear; animation-iteration-count: infinite;
          will-change: transform, opacity; text-shadow: 0 0 6px rgba(255,255,255,0.8);
        }

        .nt-santa-container {
          position: absolute;
          z-index: 10;
          pointer-events: none;
          top: 20%;
          left: 0;
          width: 220px;
          will-change: transform;
          animation: nt-flySanta 28s linear infinite;
          filter: drop-shadow(0 15px 25px rgba(0,0,0,0.6));
        }

        /* ============ FIXED PREMIUM STAR ============ */
        .nt-fixed-star {
          position: fixed;
          top: 10%;
          right: 5%;
          width: 450px; height: 450px;
          z-index: -1; 
          pointer-events: none;
          display: flex; align-items: center; justify-content: center;
          opacity: 0.85;
        }

        .nt-holo-core {
          position: relative;
          width: 100%; height: 100%;
          display: flex; align-items: center; justify-content: center;
        }

        .nt-holo-center {
          position: absolute;
          animation: nt-starBob 6s ease-in-out infinite;
          filter: drop-shadow(0 0 30px rgba(255,215,0,0.4));
        }

        .nt-ring-outer {
          position: absolute; width: 500px; height: 500px; border-radius: 50%;
          border: 1px dashed rgba(212,175,55,0.15);
          animation: nt-holoSpin 40s linear infinite reverse;
        }

        .nt-ring-a, .nt-ring-b {
          position: absolute; border-radius: 50%;
          border: 1px solid rgba(212,175,55,.3);
        }
        .nt-ring-a { width: 280px; height: 280px; border-color: rgba(230,57,70,.4); border-style: dashed; animation: nt-holoSpin 20s linear infinite; }
        .nt-ring-b { width: 380px; height: 380px; border-color: rgba(212,175,55,.2); animation: nt-holoSpinReverse 30s linear infinite; }

        .nt-orbit-dot {
          position: absolute; width: 8px; height: 8px; border-radius: 50%;
          background: radial-gradient(circle, #fff 0%, #d4af37 50%, transparent 100%);
          box-shadow: 0 0 15px 3px rgba(212,175,55,0.6);
        }
        .nt-orbit-dot.dot-1 { animation: nt-orbit1 15s linear infinite; }
        .nt-orbit-dot.dot-2 { width: 6px; height: 6px; background: radial-gradient(circle, #fff 0%, #e63946 50%, transparent 100%); box-shadow: 0 0 15px 3px rgba(230,57,70,0.6); animation: nt-orbit2 20s linear infinite; }
        .nt-orbit-dot.dot-3 { width: 5px; height: 5px; animation: nt-orbit3 25s linear infinite; }

        .nt-sparkle {
          position: absolute; border-radius: 50%;
          background: #fff; box-shadow: 0 0 10px 2px rgba(255, 215, 0, 0.8);
          animation: nt-twinkle 3s ease-in-out infinite alternate;
        }
        .nt-sparkle.sp-1 { top: 10%; left: 20%; width: 6px; height: 6px; animation-delay: 0s; }
        .nt-sparkle.sp-2 { top: 80%; left: 15%; width: 4px; height: 4px; animation-delay: -1s; }
        .nt-sparkle.sp-3 { top: 15%; right: 25%; width: 5px; height: 5px; animation-delay: -2s; }

        /* ============ MAIN CONTAINER ============ */
        .bot-container {
          position: relative;
          z-index: 2;
          width: min(1180px, 100%);
          margin: 0 auto;
          padding: clamp(10px, 2vh, 24px) clamp(14px, 3vw, 36px) 38px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* === MAIN 2-COLUMN HERO GRID === */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 470px;
          align-items: center;
          gap: clamp(14px, 3.5vw, 42px);
        }

        .hero-left {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .status-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .secure-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 11px;
          border-radius: 999px;
          border: 1px solid rgba(212,175,55,.4);
          background: rgba(10,20,35,0.8);
          color: #ffe066;
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          white-space: nowrap;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
        }

        .live-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #3ddc97;
          box-shadow: 0 0 8px #3ddc97;
        }

        .ping-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(255, 255, 255, 0.65);
          font-size: 10px;
          font-weight: 600;
          white-space: nowrap;
        }

        .ping-pill svg { color: #3ddc97; }

        .hero-title-wrap h1 {
          margin: 0;
          word-break: normal;
          overflow-wrap: normal;
          hyphens: none;
          font-size: clamp(24px, 3.8vw, 50px);
          line-height: 1.08;
          font-weight: 900;
          letter-spacing: -0.03em;
          text-shadow: 0 4px 20px rgba(0,0,0,0.8);
        }

        .hero-title-wrap h1 strong {
          display: block;
          margin-top: 2px;
          background: linear-gradient(100deg, #e63946, #d4af37, #2a9d8f, #d4af37, #e63946);
          background-size: 300% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: nt-titleFlow 10s linear infinite;
          filter: drop-shadow(0 0 25px rgba(212,175,55,0.3));
        }

        .hero-title-wrap p {
          margin: 6px 0 0;
          max-width: 500px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 12.5px;
          line-height: 1.5;
          text-shadow: 0 2px 10px rgba(0,0,0,0.8);
        }

        .micro-specs {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 6px;
        }

        .m-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(10,20,35,0.6);
          color: rgba(255, 255, 255, 0.8);
          font-size: 10.5px;
          font-weight: 700;
          white-space: nowrap;
          backdrop-filter: blur(10px);
        }

        .m-chip svg {
          color: #d4af37;
          flex-shrink: 0;
          filter: drop-shadow(0 0 5px rgba(212,175,55,.5));
        }

        /* === AUTHENTICATION CARD === */
        .hero-right {
          width: 100%;
        }

        .system-card {
          position: relative;
          width: 100%;
          border-radius: 22px;
          border: 1px solid rgba(212,175,55,.35);
          background: linear-gradient(145deg, rgba(15,25,45,0.85) 0%, rgba(5,8,15,0.95) 100%);
          backdrop-filter: blur(20px);
          box-shadow: 0 40px 100px rgba(0,0,0,.9), 0 0 60px rgba(230,57,70,.1), inset 0 1px 0 rgba(255,255,255,.2), inset 0 -1px 0 rgba(212,175,55,.15);
          overflow: hidden;
        }

        .card-top-glow {
          height: 2px;
          width: 100%;
          background: linear-gradient(90deg, transparent, #d4af37, #e63946, transparent);
        }

        .card-tabs-wrap {
          padding: 13px 16px 0;
        }

        .mode-switcher {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5px;
          padding: 4px;
          border-radius: 13px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(0,0,0,0.4);
        }

        .mode-switcher button {
          height: 38px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: rgba(255, 255, 255, 0.5);
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .mode-switcher button:hover {
          color: #ffffff;
        }

        .mode-switcher button.active {
          background: linear-gradient(135deg, #e63946 0%, #a8222d 50%, #5e0b12 100%);
          border: 1px solid rgba(212,175,55,.6);
          color: #ffffff;
          box-shadow: 0 4px 15px rgba(230,57,70,.4), inset 0 1px 0 rgba(255,255,255,.2);
        }

        .card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 13px 16px 11px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .card-kicker {
          display: block;
          color: #d4af37;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.12em;
        }

        .card-header h2 {
          margin: 3px 0;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.01em;
        }

        .card-header p {
          margin: 0;
          color: rgba(255, 255, 255, 0.5);
          font-size: 11.5px;
          line-height: 1.4;
        }

        .header-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid rgba(212,175,55,.3);
          background: linear-gradient(135deg, rgba(230,57,70,.2), rgba(212,175,55,.15));
          color: #f0d883;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15);
        }

        .card-content {
          padding: 14px 16px 15px;
        }

        .bonus-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          padding: 9px 11px;
          border-radius: 10px;
          background: rgba(61,220,151,.1);
          border: 1px solid rgba(61,220,151,.3);
          color: #6fe499;
          font-size: 11.5px;
          font-weight: 600;
        }

        .input-label {
          display: block;
          margin-bottom: 6px;
          color: rgba(255, 255, 255, 0.88);
          font-size: 12px;
          font-weight: 700;
        }

        .input-label b { color: #ff4d4d; }

        .number-input {
          position: relative;
          display: flex;
          align-items: center;
          height: 48px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.13);
          background: rgba(0,0,0,0.4);
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .number-input:focus-within {
          border-color: #d4af37;
          box-shadow: 0 0 0 3px rgba(212,175,55,.15);
        }

        .input-icon {
          margin-left: 14px;
          color: rgba(255, 255, 255, 0.42);
          flex-shrink: 0;
        }

        .number-input input {
          width: 100%;
          height: 100%;
          padding: 0 38px 0 11px;
          border: 0;
          outline: 0;
          background: transparent;
          color: #ffffff;
          font-family: inherit;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.04em;
        }

        .number-input input::placeholder {
          color: rgba(255, 255, 255, 0.24);
        }

        .clear-number {
          position: absolute;
          right: 9px;
          width: 26px;
          height: 26px;
          border-radius: 7px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.55);
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .number-hint {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 6px;
          color: rgba(255, 255, 255, 0.48);
          font-size: 10.5px;
        }

        .number-hint span {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .number-hint svg { color: #d4af37; }
        .number-hint code {
          color: #d4af37;
          font-size: 10.5px;
          font-family: ui-monospace, monospace;
        }

        .primary-btn, .secondary-btn {
          width: 100%;
          min-height: 46px;
          margin-top: 12px;
          padding: 0 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 12px;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          white-space: nowrap;
          cursor: pointer;
          transition: transform 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
        }

        .primary-btn {
          border: 1px solid rgba(212,175,55,.5);
          background: linear-gradient(135deg, #e63946 0%, #a8222d 50%, #5e0b12 100%);
          color: #ffffff;
          box-shadow: 0 8px 22px rgba(230,57,70,.4), inset 0 1px 0 rgba(255,255,255,.3);
        }

        .primary-btn::before {
          content: "";
          position: absolute; inset: 0;
          background: linear-gradient(120deg, transparent 30%, rgba(212,175,55,.4) 50%, transparent 70%);
          transform: translateX(-100%); animation: nt-buttonShimmer 4s ease-in-out infinite;
          pointer-events: none;
        }

        .primary-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(230,57,70,.5), 0 0 30px rgba(212,175,55,.3);
        }

        .primary-btn:disabled, .secondary-btn:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .secondary-btn {
          border: 1px solid rgba(212,175,55,.3);
          background: rgba(10,20,35,0.7);
          color: #f3f4f6;
          backdrop-filter: blur(10px);
        }

        .secondary-btn:hover:not(:disabled) {
          border-color: rgba(212,175,55,.5);
          background: rgba(212,175,55,.15);
        }

        .error-box {
          margin-top: 12px;
          padding: 10px 12px;
          border-radius: 11px;
          border: 1px solid rgba(239, 68, 68, 0.3);
          background: rgba(239, 68, 68, 0.08);
        }

        .error-box strong {
          display: block;
          color: #ff6b6b;
          font-size: 9.5px;
          letter-spacing: 0.1em;
        }

        .error-box span {
          display: block;
          margin-top: 3px;
          color: rgba(255, 220, 220, 0.85);
          font-size: 11.5px;
        }

        .success-box {
          margin-top: 12px;
          padding: 12px;
          border-radius: 14px;
          border: 1px solid rgba(61,220,151,.3);
          background: rgba(61,220,151,.08);
        }

        .success-head {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .success-icon {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          background: rgba(61,220,151,.15);
          color: #6fe499;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .success-head small {
          display: block;
          color: #6fe499;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .success-head strong {
          display: block;
          font-size: 12.5px;
          color: #ffffff;
        }

        .status-tag {
          margin-inline-start: auto;
          padding: 3px 7px;
          border-radius: 6px;
          background: rgba(61,220,151,.15);
          color: #6fe499;
          font-size: 8.5px;
          font-weight: 800;
          letter-spacing: 0.06em;
          white-space: nowrap;
        }

        .code-box {
          margin-top: 10px;
          padding: 10px;
          border-radius: 11px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(0,0,0,0.4);
        }

        .code-box > strong {
          display: block;
          text-align: center;
          color: #ffffff;
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          font-size: clamp(20px, 2.5vw, 26px);
          letter-spacing: 0.22em;
          padding-left: 0.22em;
          text-shadow: 0 0 20px rgba(212,175,55,.4);
        }

        .copy-btn {
          width: 100%;
          min-height: 36px;
          margin-top: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #e5e7eb;
          font-family: inherit;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
        }

        .copy-btn.copied {
          border-color: rgba(61,220,151,.4);
          background: rgba(61,220,151,.15);
          color: #6fe499;
        }

        .guide-box {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          margin-top: 9px;
          padding: 9px 10px;
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.03);
          color: rgba(255, 255, 255, 0.65);
          font-size: 11px;
          line-height: 1.45;
        }

        .guide-box svg {
          color: #d4af37;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .settings-after-btn {
          width: 100%;
          min-height: 40px;
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border-radius: 9px;
          border: 1px solid rgba(61,220,151,.4);
          background: rgba(61,220,151,.15);
          color: #6fe499;
          font-family: inherit;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.05em;
          cursor: pointer;
        }

        /* QR Styles */
        .qr-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .qr-state {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: #e5e7eb;
        }

        .qr-state i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ef4444;
          box-shadow: 0 0 8px #ef4444;
        }

        .qr-state i.connected {
          background: #3ddc97;
          box-shadow: 0 0 8px #3ddc97;
        }

        .qr-top p {
          margin: 3px 0 0;
          color: rgba(255, 255, 255, 0.48);
          font-size: 11.5px;
        }

        .timer {
          padding: 4px 9px;
          border-radius: 7px;
          background: rgba(239, 68, 68, 0.12);
          color: #ff6b6b;
          font-family: ui-monospace, monospace;
          font-size: 12px;
        }

        .qr-shell {
          display: flex;
          justify-content: center;
          margin: 12px 0;
        }

        .qr-square {
          width: 215px;
          height: 215px;
          padding: 9px;
          border-radius: 16px;
          border: 1px solid rgba(212,175,55,.3);
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1);
        }


        /* Subtle premium QR frame: animated OFC blue/cyan ring + soft pulse.
           Ring sits on the frame edge only — never over the QR modules. */
        .qr-square {
          position: relative;
          isolation: isolate;
        }
        .qr-square::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          padding: 2px;
          background: conic-gradient(from var(--qr-angle, 0deg),
            rgba(34,211,238,0) 0deg,
            rgba(34,211,238,.95) 55deg,
            rgba(76,168,255,.95) 110deg,
            rgba(34,211,238,0) 175deg,
            rgba(34,211,238,0) 205deg,
            rgba(76,168,255,.55) 265deg,
            rgba(34,211,238,0) 330deg);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
                  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                  mask-composite: exclude;
          pointer-events: none;
          animation: qr-frame-orbit 3.2s linear infinite;
        }
        .qr-square::after {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 18px;
          border: 1px solid rgba(76,195,255,.55);
          pointer-events: none;
          opacity: .35;
          transform: scale(1);
          animation: qr-frame-pulse 2.6s ease-out infinite;
        }
        @property --qr-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes qr-frame-orbit {
          to { --qr-angle: 360deg; }
        }
        @keyframes qr-frame-pulse {
          0% { opacity: .4; transform: scale(1); }
          55% { opacity: 0; transform: scale(1.045); }
          100% { opacity: 0; transform: scale(1.045); }
        }
        @media (prefers-reduced-motion: reduce) {
          .qr-square::before, .qr-square::after { animation: none; }
          .qr-square::after { opacity: .25; }
        }

        .qr-image {
          width: 100%;
          height: 100%;
          padding: 7px;
          border-radius: 11px;
          background: #ffffff;
        }

        .qr-image svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .qr-loading, .qr-connected {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 5px;
        }

        .qr-loading svg { color: #d4af37; }
        .qr-loading strong, .qr-connected strong {
          font-size: 11.5px;
          letter-spacing: 0.06em;
        }
        .qr-loading span, .qr-connected span {
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.48);
        }

        .connected-circle {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: rgba(61,220,151,.15);
          border: 1px solid rgba(61,220,151,.4);
          color: #6fe499;
          display: grid;
          place-items: center;
        }

        /* Card Footer */
        .card-footer {
          min-height: 42px;
          padding: 6px 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .footer-left {
          display: flex;
          align-items: center;
          gap: 6px;
          color: rgba(255, 255, 255, 0.48);
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .footer-left svg {
          color: #3ddc97;
          flex-shrink: 0;
        }

        .footer-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .footer-pill {
          height: 26px;
          padding: 0 9px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          color: rgba(255, 255, 255, 0.7);
          font-family: inherit;
          font-size: 9.5px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .footer-pill:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
        }

        .footer-pill.accent {
          border-color: rgba(212,175,55,.3);
          background: rgba(212,175,55,.1);
          color: #f0d883;
        }

        .footer-pill.accent:hover {
          background: rgba(212,175,55,.2);
          color: #ffffff;
        }

        /* === WORKFLOW SECTION (BELOW AUTH CARD) === */
        .workflow-section {
          padding: 16px 18px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: linear-gradient(145deg, rgba(15,25,45,0.85), rgba(5,8,15,0.95));
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          gap: 12px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.1), 0 25px 50px rgba(0,0,0,.6);
        }

        .workflow-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .wf-title {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #e5e7eb;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
        }

        .wf-title svg { color: #d4af37; }

        .wf-badge {
          padding: 3px 9px;
          border-radius: 999px;
          background: rgba(212,175,55,.1);
          border: 1px solid rgba(212,175,55,.3);
          color: #f0d883;
          font-size: 9px;
          font-weight: 800;
          white-space: nowrap;
        }

        .workflow-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .wf-step {
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: flex-start;
          gap: 11px;
        }

        .step-num {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(212,175,55,.15);
          border: 1px solid rgba(212,175,55,.3);
          color: #f0d883;
          font-family: ui-monospace, monospace;
          font-size: 11px;
          font-weight: 800;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .step-body strong {
          display: block;
          font-size: 13px;
          font-weight: 800;
          color: #ffffff;
        }

        .step-body p {
          margin: 3px 0 0;
          font-size: 11.5px;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.5);
        }

        /* === NOTICE CARD === */
        .notice-card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px 14px;
          border-radius: 16px;
          border: 1px solid rgba(212,175,55,.28);
          background: linear-gradient(145deg, rgba(20,30,50,.75), rgba(5,8,15,.92));
          box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 14px 34px rgba(0,0,0,.5);
        }

        .notice-icon {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          border: 1px solid rgba(212,175,55,.35);
          background: linear-gradient(135deg, rgba(230,57,70,.2), rgba(212,175,55,.15));
          color: #f0d883;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15);
        }

        .notice-body {
          min-width: 0;
          flex: 1;
        }

        .notice-tag {
          display: inline-block;
          padding: 2px 7px;
          margin-bottom: 4px;
          border-radius: 5px;
          background: rgba(230,57,70,.15);
          border: 1px solid rgba(230,57,70,.3);
          color: #ff8a94;
          font-size: 8.5px;
          font-weight: 900;
          letter-spacing: .1em;
        }

        .notice-body p {
          margin: 0;
          font-size: 11.5px;
          line-height: 1.5;
          color: rgba(255,255,255,.72);
        }

        /* === PREMIUM BOTTOM SETTINGS BANNER === */
        .settings-banner {
          position: relative;
          overflow: hidden;
          padding: 18px 22px;
          border-radius: 20px;
          border: 1px solid rgba(212,175,55,.3);
          background: linear-gradient(135deg, rgba(20,30,50,0.9) 0%, rgba(5,8,15,0.98) 100%);
          backdrop-filter: blur(20px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.15), 0 30px 80px rgba(0,0,0,.8);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .banner-glow {
          position: absolute;
          top: 0;
          left: 15%;
          width: 70%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(212,175,55,.6), transparent);
        }

        .banner-left {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .banner-icon {
          width: 46px;
          height: 46px;
          border-radius: 13px;
          border: 1px solid rgba(212,175,55,.4);
          background: linear-gradient(135deg, rgba(230,57,70,.3), rgba(212,175,55,.2));
          color: #f0d883;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.2);
        }

        .banner-tag {
          color: #d4af37;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.12em;
          margin-bottom: 2px;
        }

        .banner-text h3 {
          margin: 0;
          font-size: 15.5px;
          font-weight: 800;
          color: #ffffff;
        }

        .banner-text p {
          margin: 3px 0 0;
          max-width: 540px;
          font-size: 12px;
          line-height: 1.45;
          color: rgba(255, 255, 255, 0.54);
        }

        .banner-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .btn-dashboard {
          min-height: 44px;
          padding: 0 16px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.04);
          color: #e5e7eb;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-dashboard:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
        }

        .btn-settings {
          min-height: 44px;
          padding: 0 20px;
          border-radius: 12px;
          border: 1px solid rgba(212,175,55,.5);
          background: linear-gradient(135deg, #e63946, #8b0000);
          color: #ffffff;
          font-family: inherit;
          font-size: 12.5px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(230,57,70,.3);
          transition: transform 0.2s ease, filter 0.2s ease;
        }

        .btn-settings:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
          box-shadow: 0 12px 30px rgba(230,57,70,.4);
        }

        /* === COUNTRY MODAL === */
        .country-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(2, 6, 16, 0.97);
          overscroll-behavior: contain;
          display: grid;
          place-items: start center;
          padding: calc(96px + env(safe-area-inset-top, 0px)) 14px 14px;
          box-sizing: border-box;
        }

        .country-modal {
          width: min(100%, 420px);
          max-height: calc(100dvh - 124px - env(safe-area-inset-top, 0px));
          border-radius: 20px;
          border: 1px solid rgba(212,175,55,.3);
          background: linear-gradient(145deg, rgba(15,25,45,0.95), rgba(5,8,15,0.98));
          backdrop-filter: blur(20px);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,.9);
        }

        .modal-head {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 18px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .modal-head small {
          display: block;
          color: #d4af37;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.12em;
        }

        .modal-head strong {
          display: block;
          margin-top: 2px;
          font-size: 15px;
        }

        .modal-head button {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #9ca3af;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .country-search {
          flex: 0 0 auto;
          position: relative;
          margin: 12px 16px;
        }

        .country-search svg {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(255, 255, 255, 0.35);
        }

        .country-search input {
          width: 100%;
          height: 42px;
          padding: 0 12px 0 38px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0,0,0,0.4);
          color: #ffffff;
          font-family: inherit;
          font-size: 13px;
          outline: none;
        }

        .country-search input:focus {
          border-color: #d4af37;
          box-shadow: 0 0 0 3px rgba(212,175,55,.15);
        }

        .country-list {
          flex: 1 1 auto;
          min-height: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          touch-action: pan-y;
          -webkit-overflow-scrolling: touch;
          padding: 0 10px 12px;
        }

        .country-list button {
          width: 100%;
          height: 44px;
          padding: 0 12px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: #ffffff;
          font-family: inherit;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
        }

        .country-list button:hover {
          background: rgba(212,175,55,.1);
        }

        .country-list button > span {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .country-list button b { font-size: 18px; }
        .country-list button strong { font-size: 13px; font-weight: 600; color: #e5e7eb; }
        .country-list button small { font-size: 12px; color: #9ca3af; font-family: monospace; }

        .spin { animation: nt-spin 0.9s linear infinite; }
        .fade-in { animation: nt-fadeIn 0.3s ease-out; }

        /* ============ KEYFRAMES ============ */
        @keyframes nt-spin { to { transform: rotate(360deg); } }
        @keyframes nt-fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes nt-auroraMove {
          0% { transform: translate3d(-2%, 0, 0) scale(1); opacity: .7; }
          50% { transform: translate3d(2%, -2%, 0) scale(1.02); opacity: 1; }
          100% { transform: translate3d(0, 2%, 0) scale(1); opacity: .7; }
        }
        @keyframes nt-titleFlow { to { background-position: 300% center; } }
        @keyframes nt-buttonShimmer { 0%, 60% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes nt-starBob { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-8px) scale(1.02); } }
        @keyframes nt-holoSpin { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes nt-holoSpinReverse { from { transform: translate(-50%,-50%) rotate(360deg); } to { transform: translate(-50%,-50%) rotate(0deg); } }
        @keyframes nt-starTwinkle { 0% { opacity: .6; } 100% { opacity: 1; } }
        @keyframes nt-shootStar {
          0% { transform: translate3d(0, 0, 0) rotate(-35deg); opacity: 0; }
          10% { opacity: 1; }
          30% { transform: translate3d(-250px, 180px, 0) rotate(-35deg); opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes nt-snowfall {
          0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: .8; }
          100% { transform: translate3d(var(--drift, 20px), 115vh, 0) rotate(360deg); opacity: 0; }
        }
        @keyframes nt-flySanta {
          0% { transform: translate3d(-30vw, 0, 0) rotate(-5deg) scale(0.8); opacity: 0; }
          5% { opacity: 1; }
          35% { transform: translate3d(120vw, -12vh, 0) rotate(5deg) scale(0.9); opacity: 1; }
          40% { opacity: 0; }
          100% { transform: translate3d(120vw, -12vh, 0) rotate(5deg) scale(0.9); opacity: 0; }
        }
        @keyframes nt-twinkle {
          0% { transform: scale(0.5); opacity: 0.3; }
          100% { transform: scale(1.5); opacity: 1; }
        }
        @keyframes nt-orbit1 {
          0% { transform: rotate(0deg) translateX(250px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(250px) rotate(-360deg); }
        }
        @keyframes nt-orbit2 {
          0% { transform: rotate(120deg) translateX(190px) rotate(-120deg); }
          100% { transform: rotate(480deg) translateX(190px) rotate(-480deg); }
        }
        @keyframes nt-orbit3 {
          0% { transform: rotate(240deg) translateX(140px) rotate(-240deg); }
          100% { transform: rotate(600deg) translateX(140px) rotate(-600deg); }
        }

        /* === MOBILE & TABLET OPTIMIZATION (ABOVE-THE-FOLD PRIORITY) === */
        @media (max-width: 1100px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .hero-left {
            text-align: center;
            align-items: center;
            gap: 8px;
          }

          .status-group {
            justify-content: center;
          }

          .hero-title-wrap p {
            margin-inline: auto;
          }

          .micro-specs {
            justify-content: center;
          }

          .workflow-steps {
            grid-template-columns: 1fr;
          }

          .settings-banner {
            flex-direction: column;
            align-items: stretch;
          }

          .nt-fixed-star { right: 2%; width: 400px; height: 400px; opacity: 0.8; }
          .nt-ring-outer { width: 450px; height: 450px; }
          .nt-orbit-dot.dot-1 { animation: nt-orbit1-sm 15s linear infinite; }
          .nt-orbit-dot.dot-2 { animation: nt-orbit2-sm 20s linear infinite; }
          .nt-orbit-dot.dot-3 { animation: nt-orbit3-sm 25s linear infinite; }
        }

        @media (max-width: 640px) {
          .bot-container {
            padding: 8px 12px 32px;
            gap: 12px;
          }

          .hero-title-wrap h1 {
            font-size: 23px;
            line-height: 1.1;
          }

          .hero-title-wrap p {
            font-size: 11.5px;
            margin-top: 4px;
            line-height: 1.4;
          }

          .m-chip {
            padding: 3.5px 8px;
            font-size: 9.5px;
          }

          .card-tabs-wrap {
            padding: 11px 14px 0;
          }

          .card-header {
            padding: 11px 14px 9px;
          }

          .card-content {
            padding: 12px 14px 14px;
          }

          .card-footer {
            padding: 7px 14px;
          }

          .workflow-section {
            padding: 14px;
          }

          .notice-card { padding: 10px 12px; }
          .notice-body p { font-size: 11px; }

          .settings-banner {
            padding: 15px 14px;
            gap: 14px;
          }

          .banner-left {
            align-items: flex-start;
          }

          .banner-actions {
            display: grid;
            grid-template-columns: 1fr 1.35fr;
            gap: 8px;
            width: 100%;
          }

          .btn-dashboard, .btn-settings {
            width: 100%;
            min-height: 44px;
            padding: 0 12px;
            font-size: 12px;
          }

          .nt-fixed-star { top: 5%; right: -25%; width: 300px; height: 300px; opacity: 0.6; z-index: -1; }
          .nt-holo-center svg { width: 140px; height: 140px; }
          .nt-ring-a { width: 200px; height: 200px; }
          .nt-ring-b { width: 280px; height: 280px; }
          .nt-ring-outer { width: 340px; height: 340px; }
          .nt-orbit-dot.dot-1 { animation: nt-orbit1-xs 15s linear infinite; }
          .nt-orbit-dot.dot-2 { animation: nt-orbit2-xs 20s linear infinite; }
          .nt-orbit-dot.dot-3 { animation: nt-orbit3-xs 25s linear infinite; }
          .nt-sparkle.sp-1, .nt-sparkle.sp-2, .nt-sparkle.sp-3 { transform: scale(0.7); }
          .nt-santa-container { width: 140px; animation-duration: 22s; top: 25%; }
        }

        /* Responsive Orbit Keyframes */
        @keyframes nt-orbit1-sm { 0% { transform: rotate(0deg) translateX(200px) rotate(0deg); } 100% { transform: rotate(360deg) translateX(200px) rotate(-360deg); } }
        @keyframes nt-orbit2-sm { 0% { transform: rotate(120deg) translateX(160px) rotate(-120deg); } 100% { transform: rotate(480deg) translateX(160px) rotate(-480deg); } }
        @keyframes nt-orbit3-sm { 0% { transform: rotate(240deg) translateX(120px) rotate(-240deg); } 100% { transform: rotate(600deg) translateX(120px) rotate(-600deg); } }
        @keyframes nt-orbit1-xs { 0% { transform: rotate(0deg) translateX(150px) rotate(0deg); } 100% { transform: rotate(360deg) translateX(150px) rotate(-360deg); } }
        @keyframes nt-orbit2-xs { 0% { transform: rotate(120deg) translateX(120px) rotate(-120deg); } 100% { transform: rotate(480deg) translateX(120px) rotate(-480deg); } }
        @keyframes nt-orbit3-xs { 0% { transform: rotate(240deg) translateX(90px) rotate(-240deg); } 100% { transform: rotate(600deg) translateX(90px) rotate(-600deg); } }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
          .nt-ring-outer, .nt-orbit-dot, .nt-sparkle, .nt-holo-center, .nt-ring-a, .nt-ring-b,
          .nt-snowflake, .nt-starfield, .nt-shooting-star, .nt-santa-container, .nt-aurora-glow,
          .primary-btn::before { animation: none !important; }
        }
      `}})]})}])}]);