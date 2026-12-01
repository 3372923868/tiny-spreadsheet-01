import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[EV,DV,RF,NM,NA,NU,CI]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(x=>[x]);
const E=v=>Array.isArray(v);
const R=/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/;
function N(v){return typeof v=='number'?v:v===true?1:v===false||v===null?0:E(v)?v:((s)=>R.test(s)?s.at(-1)=='%'?+s.slice(0,-1)/100:+s:EV)(v.trim());}
function G(v){return typeof v=='string'?v:v===null?'':v===true?'TRUE':v===false?'FALSE':E(v)?v:''+ +v.toPrecision(15);}
function H(v){if(E(v))return v;if(typeof v!='string')return!!v;return/^true$/i.test(v)?true:/^false$/i.test(v)?false:EV;}
function K(v){return typeof v=='number'?0:typeof v=='string'?1:2;}
function D(a,b){return a===null?typeof b=='boolean'?false:typeof b=='number'?0:'':a;}
function M(a,b){if(E(a))return a;if(E(b))return b;a=D(a,b);b=D(b,a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);}
function F(w){const q=/^\$?([A-Z])\$?([0-9]+)$/.exec(w);return q?q[2]*26+q[1].charCodeAt()-91:-1;}
function J(s){return s[0]==="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;}
const TR=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Za-z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T=[],P=0,ED=[];
function t(s){T=[];P=0;ED=[];let q;TR.lastIndex=0;while(q=TR.exec(s))T.push(q[1]?[0,+q[1]]:q[2]?[1,q[2].slice(1,-1)]:q[3]?[2,q[3]]:q[4]);}
const OP=['<=><>=','&','+-','*/','^'];
function p(i){if(i>4)return u();let l=p(i+1);while(OP[i].includes(T[P]))l=[T[P++],l,p(i+1)];return l;}
function u(){const k=T[P];if('+-'.includes(k)){P++;return k=='-'?['~',u()]:u();}return q();}
function q(){let n=g();while(T[P]=='%'){P++;n=['%',n];}return n;}
function g(){const k=T[P++];if(!k)return['E'];if(k[0]<2)return k[1];if(k=='('){const n=p(0);P++;return n;}if(k[0]==2){const w=k[1],ci=w.indexOf(':');if(ci>0){const a=F(w.slice(0,ci)),b=F(w.slice(ci+1));ED.push(...S(['G',a,b]));return['G',a,b];}const idx=F(w);if(idx>=0){ED.push(idx);return['R',idx,idx];}const U=w.toUpperCase();if(U=='TRUE')return true;if(U=='FALSE')return false;if(T[P]=='('){P++;const a=[];while(T[P]!==')'){a.push(p(0));if(T[P]==',')P++;}P++;return['C',U,a];}return['E'];}return['E'];}
let V,W,X,Y,Z,E2;
function v(i){if(Z.has(i))return CI;if(W.has(i))return Y.has(i)?Y.get(i):Y.set(i,e(W.get(i))).get(i);return V.has(i)?V.get(i):null;}
function Q(x){if(!Array.isArray(x)||!'RG'.includes(x[0]))return null;const a=x[1],b=x[2],r1=~~(a/26),r2=~~(b/26),c1=a%26,c2=b%26;return[Math.min(r1,r2),Math.min(c1,c2),Math.max(r1,r2),Math.max(c1,c2)];}
function S(x){const r=Q(x);if(!r)return null;const o=[];for(let i=r[0];i<=r[2];i++)for(let j=r[1];j<=r[3];j++)o.push(i*26+j);return o;}
function C(){Z=new Set();for(const y of X){const s=[y],k=[...E2.get(y)];let c=false;while(k.length){const x=k.pop();if(x===y){c=true;break;}if(!s.includes(x)&&W.has(x)){s.push(x);k.push(...E2.get(x));}}if(c)Z.add(y);}}
function A(o,x,y){x=N(x);if(E(x))return x;y=N(y);if(E(y))return y;let r;if(o=='/'){if(y===0)return DV;r=x/y;}else if(o=='^'){if(x===0&&y<=0)return y?DV:NU;r=Math.pow(x,y);if(r!==r)return NU;}else r={'+':x+y,'-':x-y,'*':x*y}[o];return isFinite(r)?r:NU;}
function L(x,c,y){let b=-1;for(let i=0;i<c.length;i++){const z=v(c[i]);if(z===null||E(z)||typeof z!==typeof x)continue;const q=M(z,x);if(y===0){if(!q)return i;}else{if(q*y>0)break;b=i;}}return b;}
function B(a,R,V){for(const x of a){const c=S(x);for(const i of c||[0]){const r=(c?R:V)(c?v(i):e(x));if(r!==undefined)return r;}}}
function e(n){if(typeof n!='object')return n;const t=n[0];if(t=='R')return v(n[1]);if(t=='G'||t=='E')return t=='G'?EV:NM;if(t=='~'||t=='%'){const x=N(e(n[1]));if(E(x))return x;return t=='~'?-x:x/100;}if(t=='&'){const x=G(e(n[1]));if(E(x))return x;const y=G(e(n[2]));if(E(y))return y;return x+y;}if(t=='C')return f(n[1],n[2]);if('+-*/^'.includes(t))return A(t,e(n[1]),e(n[2]));const c=M(e(n[1]),e(n[2]));if(E(c))return c;return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[t];}
function f(n,a){
if(n=='IF'){const c=H(e(a[0]));if(E(c))return c;return c?e(a[1]):a.length>2?e(a[2]):false;}
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(n)){let s=0,k=0,mn=1/0,mx=-1/0;const U=y=>{if(E(y))return y;if(typeof y=='number'){s+=y;k++;if(y<mn)mn=y;if(y>mx)mx=y;}};const z=B(a,U,y=>U(N(y)));if(z!==undefined)return z;if(!isFinite(s))return NU;if(n=='SUM')return s;if(n=='AVERAGE')return k?s/k:DV;return k?n=='MIN'?mn:mx:0;}
if(n=='COUNT'){let k=0;B(a,y=>{if(typeof y=='number')k++;},y=>{if(typeof y=='number'||typeof y=='boolean'||typeof y=='string'&&!E(N(y)))k++;});return k;}
if(n=='CONCAT'){let s='';const U=y=>{if(E(y))return y;s+=G(y);};const z=B(a,U,U);if(z!==undefined)return z;return s;}
if(/^(LEFT|RIGHT)$/.test(n)){const x=G(e(a[0]));if(E(x))return x;let y=a.length>1?N(e(a[1])):1;if(E(y))return y;y|=0;if(y<0)return EV;return n=='LEFT'?x.slice(0,y):y?x.slice(-y):'';}
if(n=='LEN'){const x=G(e(a[0]));if(E(x))return x;return x.length;}
if(n=='DATE'){const y=N(e(a[0])),m=N(e(a[1])),d=N(e(a[2]));if(E(y))return y;if(E(m))return m;if(E(d))return d;const z=y|0;if(z<1900|z>9999)return NU;const s=Date.UTC(z,(m|0)-1,d|0)/864e5+25569;return s>=61&&s<=2958465?s:NU;}
if(/^(YEAR|MONTH|DAY)$/.test(n)){let s=N(e(a[0]));if(E(s))return s;s|=0;if(s<61||s>2958465)return NU;const d=new Date((s-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate();}
if(n=='VLOOKUP'){const x=e(a[0]);if(E(x))return x;if(x===null)return NA;const r=Q(a[1]);if(!r)return EV;let c=N(e(a[2]));if(E(c))return c;c|=0;let ap=a.length>3?H(e(a[3])):true;if(E(ap))return ap;if(c<1)return EV;if(c>r[3]-r[1]+1)return RF;const q=L(x,S(['G',r[0]*26+r[1],r[2]*26+r[1]]),ap?1:0);return q<0?NA:v((r[0]+q)*26+r[1]+c-1);}
if(n=='INDEX'){const r=Q(a[0]);if(!r)return EV;const h=r[2]-r[0]+1,j=r[3]-r[1]+1;let y,z;const x=N(e(a[1]));if(E(x))return x;if(a.length==2){if(h==1&&j>1){z=x|0;y=1;}else{y=x|0;z=1;}}else{y=x|0;z=N(e(a[2]));if(E(z))return z;z|=0;}if(y<1||z<1)return EV;if(y>h||z>j)return RF;return v((r[0]+y-1)*26+r[1]+z-1);}
if(n=='MATCH'){const x=e(a[0]);if(E(x))return x;if(x===null)return NA;const r=Q(a[1]);if(!r)return EV;let y=a.length>2?N(e(a[2])):1;if(E(y))return y;y=Math.sign(y|0);if(r[2]-r[0]+1>1&&r[3]-r[1]+1>1)return NA;const q=L(x,S(a[1]),y);return q<0?NA:q+1;}
return NM;}
function m(x){return x===null?'0':typeof x=='number'?''+(x||0):typeof x=='string'?JSON.stringify(x):typeof x=='boolean'?x?'TRUE':'FALSE':x[0];}
for(const id of a(I)){const s=b(I+'/'+id+'/workbook.txt','utf8');V=new Map(),W=new Map(),X=[],Y=new Map(),Z=new Set(),E2=new Map();const o=[];for(const l of s.split('\n')){if(!l)continue;const[r,c]=l.split('\t'),i=F(r);if(c[0]=='='){t(c.slice(1));W.set(i,p(0));E2.set(i,ED);X.push(i);o.push([r,i]);}else V.set(i,J(c));}C();d(O+'/'+id,{recursive:true});c(O+'/'+id+'/values.txt',o.map(([r,i])=>r+'\t'+m(v(i))).join('\n')+'\n');}
