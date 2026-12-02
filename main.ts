import*as f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
const E={};'#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').forEach(c=>E[c]={e:c})
const G=v=>v&&v.e
const J=c=>{throw E[c]}
const nu=v=>typeof v=='number',bo=v=>typeof v=='boolean',st=v=>typeof v=='string'
let m,Y
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i
const N=v=>nu(v)?v:v==null?0:bo(v)?v?1:0:(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:J('#VALUE!')
const T=v=>st(v)?v:v==null?'':bo(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const B=v=>bo(v)?v:v==null?false:nu(v)?v!=0:(v=v.toUpperCase())=='TRUE'|v=='FALSE'?v[0]=='T':J('#VALUE!')
const K=v=>nu(v)?0:st(v)?1:2
const C=(a,b)=>{a??=[0,'',false][K(b)];b??=[0,'',false][K(a)];const r=K(a)-K(b);if(r)return r<0?-1:1;if(st(a)){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const F=x=>isFinite(x)?x:J('#NUM!')
const D0=Date.UTC(1899,11,30)
const bn=(o,a,b)=>{if(o=='&')return T(a)+T(b);if('<=>=<>'.includes(o)){const r=C(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=N(a),y=N(b);if(o=='+')return F(x+y);if(o=='-')return F(x-y);if(o=='*')return F(x*y);if(o=='/')return y==0?J('#DIV/0!'):F(x/y);if(!x&&!y)J('#NUM!');if(!x&&y<0)J('#DIV/0!');const p=x**y;if(isNaN(p))J('#NUM!');return F(p)}
const lk=(v,l,t)=>{let g=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||G(x)||K(x)!=K(v))continue;const o=C(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)g=k;else break}if(g<0)J('#N/A');return g}
const tk=s=>[...s.matchAll(/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g)].map(q=>q[1]?['n',+q[1]]:q[2]?['s',q[2].slice(1,-1).replaceAll('""','"')]:q[3]?['r',q[3].replaceAll('$','')]:q[4]?['w',q[4].toUpperCase()]:['o',q[5]])
const co=s=>[s.charCodeAt()-64,+s.slice(1)]
const ps=s=>{const t=tk(s);let i=0;const is=v=>t[i]?.[0]=='o'&&t[i][1]==v;const ex=v=>{if(!is(v))J('#VALUE!');i++};const bi=(n,o)=>()=>{let a=n();while(t[i]?.[0]=='o'&&o.includes(t[i][1])){const p=t[i++][1];a=['b',p,a,n()]}return a};const pr=()=>{const x=t[i++];if(!x)J('#VALUE!');if(x[0]=='n'||x[0]=='s')return['l',x[1]];if(x[0]=='r'){const p=x[1].split(':'),a=co(p[0]),b=co(p[1]||p[0]),n=p.length<2?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];Y.push(n);return n}if(x[0]=='w'){if(is('(')){i++;const a=[];if(!is(')')){a.push(cm());while(is(',')){i++;a.push(cm())}}ex(')');return['f',x[1],a]}if(x[1]=='TRUE'|x[1]=='FALSE')return['l',x[1][0]=='T'];return['m',x[1]]}if(x[1]=='('){const e=cm();ex(')');return e}J('#VALUE!')};const un=()=>is('-')|is('+')?['n',t[i++][1],un()]:pr();const pc=()=>{let a=un();while(is('%')){i++;a=['p',a]}return a};const pw=bi(pc,['^']),pd=bi(pw,['*','/']),sm=bi(pd,['+','-']),cc=bi(sm,['&']),cm=bi(cc,['=','<>','<','>','<=','>=']);const y=cm();if(t[i])J('#VALUE!');return y}
for(const id of f.readdirSync(I).sort()){
const at=new Map(),Q=[]
for(const ln of f.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n'))if(ln){const b=ln.indexOf('\t'),rf=ln.slice(0,b),ct=ln.slice(b+1),c=rf.charCodeAt()-64,r=+rf.slice(1),g=ct[0]=='=';Y=[];const cl={c,r,rf,g,a:g?ps(ct.slice(1)):null,y:Y,v:g?void 0:ct[0]=="'"?ct.slice(1):ct=='TRUE'|ct=='FALSE'?ct[0]=='T':/^-?\d+\.?\d*$/.test(ct)?+ct:ct};at.set(r*32+c,cl);if(g)Q.push(cl)}
const D=new Map()
for(const q of Q){const o=[];for(const x of q.y){if(x[0]=='r'){const c=at.get(x[2]*32+x[1]);if(c&&c.g)o.push(c)}else for(const y of Q)if(y.c>=x[1]&y.c<=x[3]&y.r>=x[2]&y.r<=x[4])o.push(y)}D.set(q,o)}
const CI=new Set()
for(const v of Q){const s=new Set([v]);let a=[...D.get(v)],h=0,w;while(w=a.pop()){if(w==v){h=1;break}if(!s.has(w))s.add(w),a.push(...D.get(w))}if(h)CI.add(v)}
const cell=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.g)return x.v;if(CI.has(x))return E['#CIRC!'];if(x.v==void 0){try{x.v=ev(x.a)??0}catch(e){if(!G(e))throw e;x.v=e}}return x.v}
const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null
const cs=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(cell(c,r));return o}
const ns=a=>{let o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(G(v))throw v;else nu(v)&&o.push(v)}else o.push(N(ev(x)))}return o}
const ev=n=>{switch(n[0]){case'l':return n[1];case'r':const v=cell(n[1],n[2]);return G(v)?J(v.e):v;case'g':J('#VALUE!');case'm':J('#NAME?');case'n':if(n[1]=='+')return ev(n[2]);const x=N(ev(n[2]));return -x||0;case'p':return N(ev(n[1]))/100;case'f':const h=H[n[1]];return h?h(n[2]):J('#NAME?');default:return bn(n[1],ev(n[2]),ev(n[3]))}}
const ac=(a,l,h)=>{if(a.length<l|a.length>h)J('#VALUE!')}
const A=(a,k)=>Math.trunc(N(ev(a[k])))
const sd=(a,l)=>{ac(a,1,2);const t=T(ev(a[0]));const n=a.length==2?A(a,1):1;if(n<0)J('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)}
const pt=(a,k)=>{ac(a,1,1);const n=Math.floor(N(ev(a[0])));if(n<61|n>2958465)J('#NUM!');const d=new Date(D0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const mm=(a,g)=>{const x=ns(a);let y=x.length?x[0]:0;for(const v of x)if(g?v<y:v>y)y=v;return y}
const H={SUM:a=>F(ns(a).reduce((s,v)=>s+v,0)),AVERAGE:a=>{const x=ns(a);return x.length?F(x.reduce((s,v)=>s+v,0)/x.length):J('#DIV/0!')},MIN:a=>mm(a,1),MAX:a=>mm(a,0),COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(nu(v))n++}else{try{const v=ev(x);if(nu(v)||bo(v))n++;else if(st(v)&&!G(N(v)))n++}catch(e){if(!G(e))throw e}}}return n},IF:a=>{ac(a,2,3);const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false},VLOOKUP:a=>{ac(a,3,4);const v=ev(a[0]);if(v==null)J('#N/A');const q=rc(a[1]);if(!q)J('#VALUE!');const c=A(a,2);const p=a.length==4?B(ev(a[3])):true;if(c<1)J('#VALUE!');if(c>q[2]-q[0]+1)J('#REF!');const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return cell(q[0]+c-1,q[1]+k)},INDEX:a=>{ac(a,2,3);const q=rc(a[0]);if(!q)J('#VALUE!');let r=A(a,1),c=1;if(a.length==3)c=A(a,2);else if(q[1]==q[3]&q[2]>q[0]){c=r;r=1}if(r<1|c<1)J('#VALUE!');if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)J('#REF!');return cell(q[0]+c-1,q[1]+r-1)},MATCH:a=>{ac(a,2,3);const v=ev(a[0]);if(v==null)J('#N/A');const q=rc(a[1]);if(!q)J('#VALUE!');let t=1;if(a.length==3)t=Math.sign(A(a,2));if(q[1]!=q[3]&q[0]!=q[2])J('#N/A');return lk(v,cs(q),t)+1},CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){if(G(v))throw v;s+=T(v)}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{ac(a,1,1);return T(ev(a[0])).length},DATE:a=>{ac(a,3,3);const y=A(a,0);if(y<1900|y>9999)J('#NUM!');const s=(Date.UTC(y,A(a,1)-1,A(a,2))-D0)/864e5;if(s<61|s>2958465)J('#NUM!');return s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
const fm=v=>G(v)?v.e:bo(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):''+(v||0)
f.mkdirSync(`${O}/${id}`,{recursive:true})
f.writeFileSync(`${O}/${id}/values.txt`,Q.map(q=>q.rf+'\t'+fm(cell(q.c,q.r))+'\n').join(''))
}
