import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'},X=v=>v?.e!==undefined,E=86400000,B=25569*E,J={SUM:ag,AVERAGE:ag,MIN:ag,MAX:ag,COUNT:cnt,CONCAT:jnc,LEFT:lft,RIGHT:lft,LEN:len,DATE:dat,YEAR:ydt,MONTH:ydt,DAY:ydt,VLOOKUP:vlk,INDEX:idx,MATCH:mch};
let T,W,M,G,H,S,P,DP;
function ri(s){s=s.replace(/\$/g,'');return(s.slice(1)-1)*26+s.charCodeAt(0)%32-1}
function ty(v){return v==null?9:typeof v=='number'?0:typeof v=='string'?1:2}
function tr(v){return Math.trunc(v)}
function kd(a,b){if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function rf(x){return typeof x=='object'&&(x[0]=='r'||x[0]=='g')}
function rq(a,i){let t=a[i];return rf(t)?t.slice(1,5):0}
function ae(k){if(T[k]!==undefined)DP.add(k)}
function tn(v){let t=ty(v);if(t==9)return 0;if(t==0)return v;if(t==2)return v?1:0;let m=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)(%)?$/.exec(v.trim());return m?+m[1]*(m[2]?0.01:1):V}
function tt(v){let t=ty(v);return t==9?'':t==1?v:t==0?''+ +v.toPrecision(15):v?'TRUE':'FALSE'}
function tb(v){let t=ty(v);return t==9?false:t==2?v:t==0?v!==0:{true:true,false:false}[v.toLowerCase()]??V}
function cp(a,b,o){let x=ty(a),y=ty(b);if(x==9&&y==9)return o=='='||o=='>='||o=='<=';if(x==9){a=[0,'',false][y];x=y}if(y==9){b=[0,'',false][x];y=x}let c=x!=y?x<y?-1:1:kd(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function lk(v,s,t){let w=ty(v),b=-1,i=-1;for(let c of s){i++;if(c==null||X(c)||ty(c)!=w)continue;let d=kd(v,c);if(d==0&&t==0)return i;if(t&&d*t<0)break;if(t)b=i}return b}
function sp(){while(S[P]<=' ')P++}
function lv(p){let n=p>2?sgn:()=>lv(p+1),o=['&','+-','*/','^'][p],l=n();for(sp();o.includes(S[P]);sp()){let c=S[P];P++;l=[c,l,n()]}return l}
function cmp(){let l=lv(0);for(;;){sp();let m=/^(<>|<=|>=|=|<|>)/.exec(S.slice(P));if(!m)break;P+=m[0].length;l=[m[0],l,lv(0)]}return l}
function sgn(){sp();if(S[P]=='-'||S[P]=='+'){P++;return[S[P-1]=='-'?'m':'p',sgn()]}let v=pri();for(sp();S[P]=='%';sp()){P++;v=['%',v]}return v}
function pri(){sp();let c=S[P];if(c=='('){P++;let v=cmp();if(S[P]==')')P++;return v}if(c=='"'){let m=/^"((?:[^"]|"")*)"/.exec(S.slice(P));P+=m[0].length;return m[1].replace(/""/g,'"')}if(c>='0'&&c<='9'){let m=/^\d+(?:\.\d*)?/.exec(S.slice(P));P+=m[0].length;return+m[0]}if(c=='$'||c>='A'&&c<='Z'||c>='a'&&c<='z'){let m=/^\$?[A-Za-z]\$?\d+/.exec(S.slice(P));if(m){P+=m[0].length;let q=ri(m[0]),a=(q/26|0)+1,b=q%26;sp();if(S[P]==':'){P++;let w=pri(),d=w[1],e=w[2],[r1,r2]=a<d?[a,d]:[d,a],[c1,c2]=b<e?[b,e]:[e,b],L=[];for(let i=r1;i<=r2;i++)for(let j=c1;j<=c2;j++){let k=(i-1)*26+j;ae(k);L.push(k)}return['g',r1,c1,r2,c2,L]}ae(q);return['r',a,b,a,b,[q]]}let m2=/^[A-Za-z][A-Za-z0-9]*/.exec(S.slice(P));P+=m2[0].length;let nm=m2[0].toUpperCase();sp();if(S[P]=='('){P++;let a=[];for(sp();S[P]!=')';sp()){a.push(cmp());S[P]==','&&P++}sp();if(S[P]==')')P++;return[nm,...a]}return nm=='TRUE'?true:nm=='FALSE'?false:N}return N}
function ev(n){if(typeof n!='object')return n;if(n.e!==undefined)throw n;let t=n[0];if(t=='r'){let v=cv(n[5][0]);if(X(v))throw v;return v}if(t=='g')throw V;if(t=='%'||t=='m'){let v=tn(ev(n[1]));return t=='%'?v/100:-v}if(t=='p')return tn(ev(n[1]));if(t>='A'&&t<='Z'){let a=n.slice(1),h=J[t];if(h){let r=h(t,a);if(X(r))throw r;return r}if(t!='IF')throw N;if(a.length<2||a.length>3)throw V;let c=tb(ev(a[0]));return c?ev(a[1]):a.length>2?ev(a[2]):false}let a=ev(n[1]),b=ev(n[2]);if(t=='&')return tt(a)+tt(b);if(!'+-*/^'.includes(t))return cp(a,b,t);let x=tn(a),y=tn(b);if(t=='^'&&x==0&&y==0)throw U;let r=t=='+'?x+y:t=='-'?x-y:t=='*'?x*y:t=='/'?x/y:x**y;if(!isFinite(r)){if((t=='/'&&y==0)||(t=='^'&&x==0))throw D;throw U}return r}
function ag(f,a){if(!a.length)return V;let s=0,n=0,mn=1/0,mx=-1/0;for(let x of a){let vs=rf(x)?x[5].map(cv):[tn(ev(x))];for(let v of vs){if(X(v))return v;if(typeof v=='number'){s+=v;n++;if(v<mn)mn=v;if(v>mx)mx=v}}}return!isFinite(s)?U:f=='SUM'?s:f=='AVERAGE'?n?s/n:D:f=='MIN'?n?mn:0:n?mx:0}
function cnt(f,a){if(!a.length)return V;let n=0;for(let x of a){if(rf(x)){for(let k of x[5])if(typeof cv(k)=='number')n++}else{let v,t;try{v=ev(x)}catch(e){continue}t=ty(v);n+=t==0||t==2||t==1&&!X(tn(v))?1:0}}return n}
function vlk(f,a){if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(v==null)return A;let q=rq(a,1);if(!q)return V;let c=tr(tn(ev(a[2])));let p=a.length<4||tb(ev(a[3]));if(c<1||c>q[3]-q[1]+1)return c<1?V:R;let s=[];for(let r=q[0];r<=q[2];r++)s.push(cv((r-1)*26+q[1]));let i=lk(v,s,p?1:0);if(i<0)return A;return cv((q[0]+i-1)*26+q[1]+c-1)}
function idx(f,a){if(a.length<2||a.length>3)return V;let q=rq(a,0);if(!q)return V;let h=q[2]-q[0]+1,w=q[3]-q[1]+1,r,c2;if(a.length==2){let v=tr(tn(ev(a[1])));r=v;c2=1;if(h==1&&w>1)r=1,c2=v}else{r=tr(tn(ev(a[1])));c2=tr(tn(ev(a[2])))}if(r<1)return V;if(r>h)return R;if(c2<1)return V;if(c2>w)return R;return cv((q[0]+r-2)*26+q[1]+c2-1)}
function mch(f,a){if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(v==null)return A;let q=rq(a,1);if(!q)return V;let y=a.length>2?Math.sign(tr(tn(ev(a[2])))):1;if(q[2]-q[0]+1>1&&q[3]-q[1]+1>1)return A;let i=lk(v,a[1][5].map(cv),y);return i<0?A:i+1}
function jnc(f,a){if(!a.length)return V;let s='';for(let x of a){let vs=rf(x)?x[5].map(cv):[ev(x)];for(let v of vs){if(X(v))return v;s+=tt(v)}}return s}
function lft(f,a){if(a.length<1||a.length>2)return V;let s=tt(ev(a[0]));let n=a.length>1?tr(tn(ev(a[1]))):1;if(n<0)return V;return f=='LEFT'?s.slice(0,n):n?s.slice(-n):''}
function len(f,a){if(a.length!=1)return V;return tt(ev(a[0])).length}
function dat(f,a){if(a.length!=3)return V;let y=tr(tn(ev(a[0]))),m=tr(tn(ev(a[1]))),d=tr(tn(ev(a[2])));if(y<1900||y>9999)return U;let s=(Date.UTC(y,m-1,d)+B)/E;return s>=61&&s<=2958465?s:U}
function ydt(f,a){if(a.length!=1)return V;let s=Math.floor(tn(ev(a[0])));if(s<61||s>2958465)return U;let d=new Date(-B+s*E);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
function cv(i){if(M[i]!==undefined)return M[i];try{M[i]=T[i]?ev(T[i]):W[i]??null}catch(e){M[i]=e}return M[i]}
function fm(v){return v==null?'0':v.e??(typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):''+v)}
for(let id of f.readdirSync(I)){T=[];W=[];M=[];G=[];H=[];for(let l of f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let[r,c]=l.split('\t');r=ri(r);if(c[0]=='='){T[r]=c.slice(1);H.push(r)}else W[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}for(let k of H){S=T[k];P=0;DP=new Set();T[k]=cmp();G[k]=DP}for(let k of H){let st=[...G[k]],sn=new Set(st);while(st.length){let x=st.pop();if(x==k){M[k]=C;break}for(let w of G[x])if(!sn.has(w)){sn.add(w);st.push(w)}}}let o='';for(let k of H)o+=String.fromCharCode(65+k%26)+(k/26+1|0)+'\t'+fm(cv(k))+'\n';f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',o)}
