const fs=require("fs");
const css=fs.readFileSync("styles/tokens.css","utf8");
function block(sel){const i=css.indexOf(sel+" {");let d=0,s=css.indexOf("{",i),e=s;for(let k=s;k<css.length;k++){if(css[k]=="{")d++;if(css[k]=="}"){d--;if(!d){e=k;break;}}}return css.slice(s,e)}
function vars(b){const o={};for(const m of b.matchAll(/--([\w-]+):\s*([^;]+);/g))o[m[1]]=m[2].trim();return o}
const root=vars(block(":root")),dark={...root,...vars(block(".dark"))};
function res(v,set){let x=set[v];let n=0;while(x&&x.startsWith("var(")&&n++<10){x=set[x.slice(6,-1)]}return x}
function lum(h){const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function cr(a,b){const x=lum(a),y=lum(b);return ((Math.max(x,y)+.05)/(Math.min(x,y)+.05))}
const pairs=[["text-primary","bg-canvas"],["text-secondary","bg-canvas"],["text-muted","bg-canvas"],["text-primary","bg-surface"],["text-secondary","bg-surface"],["text-muted","bg-surface"],["text-secondary","bg-subtle"],["accent-ink","bg-canvas"],["accent-ink","bg-surface"],["accent-ink","bg-subtle"],["accent-ink","bg-tint-orange"],["on-accent","accent-solid"],["on-accent","accent-hover"],["accent-primary","bg-canvas"],["accent-primary","bg-surface"],["text-inverse","bg-inverse"],["accent-primary","bg-inverse"],["border-subtle","bg-canvas"]];
for(const [n,set] of [["LIGHT",root],["DARK",dark]]){console.log(n);for(const [f,b] of pairs){const F=res(f,set),B=res(b,set);if(!F||!B||!F.startsWith("#")||!B.startsWith("#")){console.log("  skip",f,b,F,B);continue}const r=cr(F,B);console.log("  "+f.padEnd(16)+"on "+b.padEnd(15)+r.toFixed(2)+(r>=4.5?" AA":r>=3?" large-only":" FAIL"))}}
