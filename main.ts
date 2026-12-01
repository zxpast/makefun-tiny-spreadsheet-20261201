import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',F=Math.floor;
const V1={e:'#VALUE!'},NA={e:'#N/A'},RF={e:'#REF!'},NU={e:'#NUM!'},DV={e:'#DIV/0!'},NM={e:'#NAME?'},CI={e:'#CIRC!'};
const e$=v=>typeof v?.e=='string',tn=v=>typeof v=='number',ts=v=>typeof v=='string',tb=v=>typeof v=='boolean';
let m;
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/yg;
const P=s=>{const t=[...s.matchAll(K)];let i=0;
const o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const A=y=>[y.charCodeAt(0)-64,+y.slice(1)];
const q=()=>{const g=t[i++];if(g[1])return['l',+g[1]];
if(g[2])return['l',g[2].slice(1,-1).replaceAll('""','"')];
if(g[3]){const s=g[3].replaceAll('$','').split(':'),p=A(s[0]),z=A(s[1]||s[0]);return['g',Math.min(p[0],z[0]),Math.min(p[1],z[1]),Math.max(p[0],z[0]),Math.max(p[1],z[1])]}
if(g[4]){const w=g[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w]}
const e=C();i++;return e};
const p=()=>{let a=o('-')||o('+')?['n',t[i++][5],p()]:q();for(;o('%');i++)a=['p',a];return a};
const C=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
return C()};
const dc=(y,mo,d)=>{const f=F(y/400);return Date.UTC(y-f*400+400,mo-1,d)/864e5-146097*(1-f)};
const cv=n=>{const d=new Date(n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
let M;

const N=v=>tn(v)?v:v===null?0:e$(v)?v:tb(v)?v?1:0:((m=R.exec(v))?m[2]?+m[1]/100:+m[1]:V1);
const T=v=>ts(v)?v:v===null?'':e$(v)?v:tb(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>tb(v)?v:e$(v)?v:v===null?!1:tn(v)?v!==0:(v=v.toUpperCase())==='TRUE'?!0:v==='FALSE'?!1:V1;
const rk=v=>tn(v)?0:ts(v)?1:2;
const od=(a,b)=>{a=a??(tn(b)?0:ts(b)?'':!1);b=b??(tn(a)?0:ts(a)?'':!1);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),n=b.toLowerCase();return(l>n)-(l<n)}return(a>b)-(a<b)};
const get=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v!==undefined)return x.v;if(x.s)return CI;x.s=1;const v=ev(x.a);x.v=v;return x.v};
const rc=n=>n[0]==='g'?[n[1],n[2],n[3],n[4]]:null;
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||e$(x)||e$(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(!o)return k;continue}if(o<=0)f=k;else break}return f};
const sm=x=>x.reduce((s,y)=>s+y,0);
const nm=a=>{const o=[];let e;for(const n of a){const q=rc(n);if(q)for(const v of cl(q)){if(v===CI)return CI;if(e$(v)&&!e)e=v;else if(tn(v))o.push(v)}else{const v=N(ev(n));if(v===CI)return CI;if(e$(v)&&!e)e=v;else o.push(v)}}return e||o};
const Z=n=>{const x=N(ev(n));return e$(x)?x:Math.trunc(x)};
const cn=v=>tn(v)?1:tb(v)?1:ts(v)&&!e$(N(v))?1:0;
const sd=(a,l)=>{const t=T(ev(a[0]));if(e$(t))return t;const n=a.length>1?Z(a[1]):1;if(e$(n))return n;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{let n=N(ev(a[0]));if(e$(n))return n;return cv(F(n)-25569)[k]};
const ag=(a,d)=>{const x=nm(a);return e$(x)?x:d?x.length?sm(x)/x.length:DV:sm(x)};
const mm=(a,h)=>{const x=nm(a);return e$(x)?x:x.length?Math[h?'max':'min'](...x):0};
const H={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const y of a){const q=rc(y);if(q)for(const v of cl(q))n+=tn(v)?1:0;else n+=cn(ev(y))}return n},
IF:a=>{const c=B(ev(a[0]));return e$(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):!1},
VLOOKUP:a=>{const v=ev(a[0]);if(e$(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V1;const c=Z(a[2]);if(e$(c))return c;const p=a.length>3?B(ev(a[3])):!0;if(e$(p))return p;if(c>q[2]-q[0]+1)return RF;const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:get(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=rc(a[0]);if(!q)return V1;let r=Z(a[1]);if(e$(r))return r;let c=1;if(a.length>2){c=Z(a[2]);if(e$(c))return c}if(r<1||c<1)return V1;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=ev(a[0]);if(e$(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V1;let t=1;if(a.length>2){t=Z(a[2]);if(e$(t))return t}const k=lk(v,cl(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cl(q):[ev(n)]){const t=T(v);if(e$(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return e$(t)?t:t.length},
DATE:a=>{const p=[];for(const n of a){const x=Z(n);if(e$(x))return x;p.push(x)}if(p[0]<1900||p[0]>9999)return NU;const o=p[0]*12+p[1]-1,yy=F(o/12),s=dc(yy,o-yy*12+1,1)+p[2]-1+25569;return s>=61&&s<=2958465?s:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[1]===n[3]&&n[2]===n[4]?get(n[1],n[2]):V1;
if(k==='m')return NM;
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e$(x)?x:-x}
if(k==='p'){const x=N(ev(n[1]));return e$(x)?x:x/100}
if(k==='f')return Object.hasOwn(H,n[1])?H[n[1]](n[2]):NM;
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=T(a);if(e$(s))return s;const t=T(b);return e$(t)?t:s+t}
if(o[0]==='='||o[0]==='<'||o[0]==='>'){if(e$(a))return a;if(e$(b))return b;const d=od(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}
const x=N(a);if(e$(x))return x;const y=N(b);if(e$(y))return y;
if(o==='+')return x+y;if(o==='-')return x-y;if(o==='*')return x*y;
if(o==='/')return y===0?DV:x/y;
if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;
const p=Math.pow(x,y);return p!==p?NU:p}
const fm=v=>e$(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):v===null?'0':String(v);
function wb(text){
M=new Map();const ord=[];
for(const l of text.split('\n'))if(l){const p=l.split('\t'),f=p[0],s=p[1],c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r,f};
if(s[0]==='='){x.a=P(s.slice(1));ord.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1 :R.test(s)?+s:s;
M.set(r*32+c,x)}
return ord.map(x=>`${x.f}\t${fm(get(x.c,x.r))}\n`).join('')}
for(const id of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
