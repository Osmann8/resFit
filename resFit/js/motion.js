// Local 3D exercise demonstrations. Coordinates in metres, y up.
const chestDemo=(()=>{
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1], PI=Math.PI,rad=PI/180
const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s],sub=(a,b)=>add(a,b,-1),mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),unit=a=>mul(a,1/(len(a)||1)),mix=(a,b,t)=>add(a,sub(b,a),t),mid=(a,b)=>mix(a,b,.5)
function bend(a,b,hint,upper=.314,lower=.343){
 const line=sub(b,a),d=len(line),v=unit(line),out=unit(add(hint,v,-dot(hint,v))),along=(upper*upper-lower*lower+d*d)/(2*d)
 return add(add(a,v,along),out,Math.sqrt(Math.max(0,upper*upper-along*along)))
}
const skin=0xced6df,midSkin=0xb8c3cf,pale=0xe4e9ed,dark=0x283341,shoe=0x354051,red=0xff704b,metal=0x647487,iron=0x363f4c,pad=0x394458,silver=0xa5b5c2,green=0xc1fa52
function scene(id,t,phase){
const obj=[]
let gear=false
function primitive(kind,pos,u,v,w,col){obj.push({kind,pos,u,v,w,col,gear})}
function ball(p,r,col=skin){primitive(0,p,mul(X,r),mul(Y,r),mul(Z,r),col)}
function oval(p,u,v,w,col){primitive(0,p,u,v,w,col)}
function frame(axis,ref){
 let a=unit(axis),b=unit(cross(a,ref|| (Math.abs(a[0])<.92?X:Y)))
 return [a,b,cross(a,b)]
}
function limb(a,b,r,col,r2=r,extend=0){
 let [u,v,w]=frame(sub(b,a))
 oval(mid(a,b),mul(u,len(sub(b,a))*.5+extend),mul(v,r),mul(w,r2),col)
}
function rod(a,b,r,col=metal){let [u,v,w]=frame(sub(b,a));primitive(1,mid(a,b),mul(u,len(sub(b,a))*.5),mul(v,r),mul(w,r),col)}
function axle(p,u,l,r,c){rod(add(p,u,-l*.5),add(p,u,l*.5),r,c)}
function block(p,x,y,z,col=iron,u=Y,v=Z){primitive(2,p,mul(X,x*.5),mul(u,y*.5),mul(v,z*.5),col)}
function db(p,axis){
 axle(p,axis,.31,.016,silver)
 for(let s of [-1,1]){
 let end=add(p,axis,s*.104)
 axle(end,axis,.079,.084,iron);axle(end,axis,.083,.064,metal);axle(end,axis,.086,.054,dark);axle(end,axis,.09,.021,green)
 }
}
// Local skeleton. Distal targets such as supporting hands, heels and bar grips
// stay in world coordinates. Solve each knee or elbow from the target.
function body(){
const has=(...ids)=>ids.includes(id),sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad),clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>.5-.5*Math.cos(PI*clamp(x))
const vec=(a,b,d)=>add(mul(a,cos(d)),b,sin(d))
const down=mul(Y,-1),back=mul(Z,-1),left=mul(X,-1)
const g=raw[id].g, color=(...groups)=>groups.includes(g)?red:skin
const bench=has(6,13,20,21,24,25,28,32,38,44,66,67,75,81,83,85,90,91,99,100,129,133,146,156)
const chin=has(7,70,71,109,142,154),prone=has(41,42,122),side=has(35,43,46,94,130,138,139),lying=has(14,15,17,33,34,105,124,127,144),plank=has(16,49,53,54,97),walk=has(26,48,151),dead=has(147,148,159),row=has(8,72,73,74,75,76,78,80,155,156)
let B=[0,.946,0],U=Y,N=Z,R=X,seat=bench,baseWidth=.155,ankZ=.035
const lean=d=>{U=vec(Y,Z,d);N=cross(X,U)}
const at=(x,y,z)=>add(add(add(B,R,x),U,y),N,z)
const pos=(x,y,z)=>add(B,[x,y,z])
const steel=(a,b,r=.027)=>rod(a,b,r,metal)
function support(p,w=.44,depth=.34){
 block(add(p,Y,-.04),w,.08,depth,pad)
 if(p[1]>.09){steel([p[0],.035,p[2]],p,.036);block([p[0],.027,p[2]],w*.9,.054,depth*.89,iron)}
}
function wheel(q,axis=X){axle(q,axis,.071,.07,metal);axle(q,axis,.077,.032,green)}
function pulley(q,w,band=false){
 if(band){rod(q,w,.011,green);if(id!==84){gear=true;steel([q[0],0,q[2]],q);gear=false}return}
 gear=true
 let m=[q[0],.024,q[2]]
 if(q[1]>.07){if(has(6,66,67,81,141,69)){m[2]+=.53;steel(m,add(q,Z,.53));steel(add(q,Z,.53),q)}else steel(m,q,.021)}
 block(m,.23,.048,.23);wheel(q);gear=false
 rod(q,w,.006,silver);ball(mix(w,q,.095),.014,green)
}
function loadBar(p,length=1.54,r=.15){
 axle(p,X,length,.016,silver)
 for(let sign of [-1,1]){
 let q=add(p,X,sign*(length*.5-.137))
 axle(q,X,.086,r,iron);axle(q,X,.092,r*.78,metal);axle(q,X,.098,r*.63,pad);axle(q,X,.116,.036,green)
 }
}
function rail(p,q,diam=.021){rod(p,q,diam,iron);ball(p,diam,green);ball(q,diam,green)}
let raise=0,step=0,shift=0
if(bench){B=[0,.557,0];ankZ=.518;baseWidth=.18;if(has(99))lean(-35);if(has(146))lean(37*(1-t));if(has(20,24,25))lean(26)}
if(has(8,80)){B=[0,id===8?.36:.118,0];ankZ=id===8?.811:.874;lean(-6);if(id===8)support([0,.25,0])}
if(has(6,66,67,81))lean(-8)
if(chin){
 let rise=id===109?.009*t:id===142?0:.544*t
 B=[0,1.226+rise,-.079-.071*t]
 if(id===142)B[2]=-.04
 let width=id===7?.31:id===154?.223:.188
 if(id===154)for(let s of [-1,1])axle([s*width,2.382,0],Z,.425,.018,metal)
 else axle([0,2.382,0],X,1.05,.019,silver)
 gear=true
 for(let s of [-1,1]){steel([s*.516,.015,0],[s*.516,2.38,0]);block([s*.516,.03,0],.128,.06,.69)}
 gear=false
 if(id===154){axle([0,2.382,-.21],X,1.075,.025,metal);for(let s of [-1,1])steel([s*.516,2.382,-.21],[s*.516,2.382,0])}
 if(id===71)support([0,B[1]-.5,B[2]],.49,.31)
}
if(has(12,72,73,74,76,87,106,136,155)){
 lean(id===155?81:has(74,76,87,136)?52:65)
 B=[0,id===155?.768:.837,-.19];ankZ=-.061
 if(has(74,76,87,136)){block(at(0,.338,.147),.283,.59,.065,pad,U,N);steel([0,0,.295],at(0,.38,.16),.04)}
}
if(has(68))lean(16)
if(has(69,141)){B=[0,.513,0];lean(id===141?18+48*t:0);block([0,.014,-.18],.57,.028,.771)}
if(has(24,25))ankZ=.372
if(has(27,29,111,112,114,118,119,52,150)){
 const squat=id===52?1-clamp(t*1.5):id===118?1-.009*t: id===150?(t<.63?sin(180*t/.63)**2:t>.89?.21*sin(180*(t-.89)/.11)**2:0):t
 const jump=id===150?.197*Math.sin(PI*clamp((t-.63)/.26)):0
 B=[0,.953-.394*squat+jump,-.266*squat];lean((id===118?0:has(112,52)?17:27)*squat)
 baseWidth=.212;ankZ=id===118?.164:.023;raise=jump
 if(id===27)support([0,.453,-.371],.48,.411)
 if(id===118)block([0,.821,-.411],.677,1.642,.067,pad)
 if(id===114){
 block([0,.017,.251],.69,.035,.463,pad)
 lean(-27);B=[0,.971-.389*t,-.024-.198*t];ankZ=.222
 let q=at(0,.321,-.157)
 block(q,.452,.81,.09,pad,U,N)
 for(let s of [-1,1]){block(at(.2*s,.595,.005),.134,.075,.32,pad,U,N);let a=at(.294*s,0,-.214);steel(add(a,U,-a[1]/U[1]),add(a,U,1.12))}
 }
}
if(has(30,115,116)){
 let stride=id===115?1:smooth(t/.44),sink=id===115?t:smooth((t-.2)/.8)
 B=[0,.945-.43*sink,id===116?.344*stride:-.278*stride]
 lean(9*sink);step=stride
 if(id===116){const v=phase??t;step=smooth(v/.42);shift=smooth((v-.58)/.42)
 const drop=Math.sin(PI*v)**2;B=[0,.944-.411*drop,.307*step+.307*shift];lean(10*drop)}
 if(id===115)support([0,.308,-.713],.712,.294)
}
if(id===117){
 const rise=smooth((t-.064)/.88)
 support([0,.29,.312],.724,.451)
 B=[0,.932+.303*rise,.296*rise];lean(17*(1-rise))
}
if(has(31,50,120,121,145,149)||dead){
 let h=dead?1-t:id===149?1-t:t
 B=[0,.955-(dead?.348:.134)*h,-.233*h];lean((dead?51:id===121?78:65)*h)
 if(id===148)baseWidth=.376
 if(id===50)block([0,.77,-.396],.688,1.54,.061,metal)
}
if(id===45){baseWidth=.526;B=[.331*t,.831-.31*t,-.155*t];lean(23*t)}
if(has(37,38,131,132,133)){
 raise=.085*t;if(!seat)B[1]+=raise
 if(id===131){for(let s of [-1,1]){block(at(.174*s,.612,0),.111,.077,.295,pad);steel([s*.294,.023,-.15],[s*.294,1.79,-.15]);steel(at(.174*s,.612,0),at(.294*s,.612,-.15))}}
 if(id===37)for(let s of [-1,1])steel([s*.231,0,.669],[s*.231,1.57,.669])
}
if(id===39){lean(-10);ankZ=.219;B[1]=.911;block([0,.911,-.256],.751,1.82,.044,iron)}
if(id===36){shift=.22*t;B=[shift,.831,-.17];lean(15)}
if(walk){
 const v=phase??(t*.5)
 step=v*2
 B=[0,.88+.025*Math.sin(2*PI*step)**2,-.4+.8*v]
 if(id===151){lean(41);B[1]-=.075}
}
if(id===51){
 steel([0,.026,-.704],[0,.552,-.093]);block([0,.04,-.611],.53,.075,.324,iron)
 B=[0,.751,0];lean(96-51*t)
 support([0,.576,-.093],.427,.224)
 axle([0,.186,-.655],X,.574,.062,pad)
}
if(id===113){
 B=[0,.475,0];lean(-42)
 block(at(0,.302,-.147),.435,.906,.085,pad,U,N);support([0,.358,0])
 let v=vec(Z,Y,44),n=cross(v,X),sled=add(B,v,.659+.29*t)
 block(sled,.586,.447,.068,iron,n,v)
 for(let s of [-1,1])steel([s*.402,.056,0],[s*.402,1.153,1.122])
}
if(lying){B=[0,id===105?.556:.119,0];lean(-90)
 if(id===105){block([0,.414,-.337],.329,.074,1.16,pad);support([0,.38,-.34])}
 if(id===14||id===144)lean(-90+t*27)
 if(id===15){B[1]+=.086*t;lean(-90-9*t)}
 if(id===144){R=vec(X,N,-23*t);N=cross(R,U)}

}
if(has(33,34,124,125,126,127)){
 let ht=has(125,126),ang=ht?(-40+40*t):(-90-33*t)
 if(ht)ang=-52-38*t
 lean(ang)
 let anchor=ht?[0,.556,-.454]:[0,.121,-.521]
 B=add(anchor,U,-.52)
 if(ht)support([0,.442,-.49],.91,.264)
}
if(prone){B=[0,id===122?.652:.119,0];lean(90)
 if(id===122){block([0,.502,.177],.38,.078,1.359,pad);support([0,.47,.237])}}
if(side){
 let angle=has(46,139,138)?(id===138?1+.33*t:id===139?3+12*t:15+.26*t):0
 R=vec(Y,back,angle);U=vec(Z,Y,angle);N=X
 B=[0,has(46,139,138)?(id===138?.507:.168+.865*sin(angle)):.191,0]
 if(id===138)support([0,.536,-.447],.51,.257)
}
if(plank){
 lean(71)
 B=[0,.41,0]
 if(id===16)B=[0,.283+.003*t,0],lean(82)
 if(id===49)B=[0,.548,0],lean(90)
 if(id===97){B=[0,.829,0];lean(107+25*t)}
 if(id===54){
 let a=smooth(t/.29),c=smooth((t-.54)/.46)
 B=[0,.945-.48*a-.073*c,-.074*a+.074*c]
 lean(72*a+1*c)
 }
}
if(id===77){let theta=73-23*t;lean(-theta);B=[0,.081+.89*cos(theta),.769-.89*sin(theta)];axle([0,1.104,-.427],X,1.27,.021,metal);for(let s of [-1,1])steel([s*.622,.03,-.427],[s*.622,1.104,-.427])}
if(id===123){B=[0,.5,0];lean(48*t);B=add([0,.066,0],U,.443);axle([0,.15,-.402],X,.51,.054,iron)}
if(id===143){lean(66+9*t);B=add([0,.069,0],vec(Y,Z,12+45*t),.443)}
if(id===95)for(let s of [-1,1])steel([s*.235,0,.486],[s*.235,2.057,.486],.018)
if(seat){
 support([0,.449,.073],.383,.358)
 if(has(13,90,91,99,146,28,32,44,129)){block(at(0,.308,-.146),.335,.695,.074,pad,U,N);steel([0,.4,-.087],at(0,.222,-.163))}
 if(has(6,66,67,81))axle([0,.671,.221],X,.603,.059,pad)
 if(has(75,85,156)){block([0,.906,.156],.267,.305,.084,pad);steel([0,.412,.201],[0,.921,.201])}
}
if(id===100){block([0,.856,.064],.525,.086,.41,pad,vec(Y,Z,50),vec(Z,down,50));steel([0,.03,.184],[0,.764,.127])}
const bridge=has(15,33,34,124,127)
const seg=(x,y,z,w,h,d,c)=>{
 let p=at(x,y,z)
 if(bridge&&y>.581){p=add(at(x,.52,0),[0,z,.52-y]);oval(p,mul(R,w),mul(back,h),mul(Y,d),c)}
 else oval(p,mul(R,w),mul(U,h),mul(N,d),c)
}
seg(0,.01,0,.161,.131,.113,dark)
seg(0,.195,0,.139,.21,.097,midSkin)
seg(0,.393,0,.194,.204,.115,skin)
seg(0,.498,0,.21,.085,.096,skin)
seg(0,.604,0,.061,.101,.067,midSkin)
seg(0,.732,.013,.085,.121,.098,skin)
seg(0,.693,.044,.075,.077,.077,skin)
seg(0,.708,.114,.016,.026,.019,midSkin)
const aSide=s=>mul(R,s)
for(let s of [-1,1]){
 let active=s===1,D=aSide(s),A=at(.104*s,0,0),S=at(.192*s,.514,0)
 if(has(40,134,135,110))S=add(S,U,(id===110?.006:.063)*t)
 seg(s*.082,.716,0,.014,.024,.017,midSkin)
 for(let j=0;j<3;j++)seg(s*.041,.312-j*.065,.088,.039,.038,.022,color(3))
 seg(.111*s,.217,.053,.028,.104,.024,color(13))
 seg(s*.086,.449,.079,.09,.072,.049,skin)
 seg(s*.087,.511,.065,.082,.035,.035,pale)
 seg(s*.107,.363,-.064,.073,.152,.049,color(1))
 seg(s*.053,.185,-.066,.041,.107,.034,color(14))
 limb(at(0,.609,-.054),add(S,N,-.045),.053,color(11))
 ball(S,.076,color(2))
 seg(.084*s,.002,-.061,.095,.103,.079,g===9?red:dark)
 let F=[s*baseWidth,.08+raise,ankZ],K,dir=Z,kn=[.107*s,0,1],lift=0
 if(seat)kn=unit([.08*s,.97,1])
 if(id===44||id===129){
 let theta=10+39*(id===44?1-t:t)
 K=add(A,vec(Z,D,theta),.448);F=add(K,down,.45)
 dir=vec(Z,D,theta)
 let contact=add(K,D,id===44?-.093:.093)
 axle(contact,Y,.223,.05,pad);steel(pos(0,-.187,0),add(contact,Y,-.117))
 }
 if(has(28,32)){
 K=add(A,Z,.448);F=add(K,vec(down,Z,id===28?86*t:85-101*t),.45)
 dir=vec(Z,Y,id===28?86*t:85-101*t)
 let link=mix(K,F,.824);link=add(link,dir,id===28?.093:-.093)
 if(active)axle([0,link[1],link[2]],X,.553,.047,pad)
 steel(add(K,D,.157),add(link,D,.157));ball(add(K,D,.157),.035,green)
 }
 if(chin){
 let a=id===142?103*t:id===71?0:9
 K=add(A,vec(down,Z,a),.44)
 F=add(K,vec(down,back,id===71?86:id===142?14-14*t:29),.45)
 dir=vec(Z,down,44)
 }
 if(has(69,141,123,143)){
 K=[s*.122,.067,0];F=[s*.122,.079,-.432];dir=back
 if(id===69&&active){K=[.13,.504,.439];F=[.13,.08,.526];dir=Z}
 }
 if(has(30,115,116)){
 if(active){F[2]=id===116?.665*step:.035}
 else{F[2]=id===116?.01:-.638*step;F[1]=id===115?.392:.08+.086*step;dir=vec(Z,down,id===115?22:33*step)}
 let moving=id===116?active:!active
 if(moving&&id!==115)F[1]+=.121*Math.sin(step*PI)
 if(id===116){const v=active?step:shift;F=[s*.134,.08+.127*sin(180*v)+(active?0:.064*sin(180*(phase??t))),.614*v];dir=vec(Z,down,active?0:27*sin(180*(phase??t)))}
 }
 if(id===117){let a=smooth((t-.018)/.951);F=active?[.133,.37,.305]:[-.136,.08+.29*a+.095*sin(180*a),.298*a]}
 if(id===36){F[0]=s*.175+.22*(active?smooth(t*2):smooth(2*t-1));F[1]+=.046*Math.abs(sin(t*360));}
 if(walk){
 let prog=active?smooth(step):smooth(step-1)
 F=[s*.116,.08+.108*sin(180*prog),-.4+.8*prog]
 }
 if(has(37,38,131,132,133)){
 dir=vec(Z,down,33*t);F[2]+=.148*(1-cos(33*t))-.059*sin(33*t);F[1]=.021+.148*sin(33*t)+.059*cos(33*t)
 if(has(38,133)){K=add(A,vec(Z,Y,9*t),.45);F=[s*.178,F[1],.478+.148*(1-cos(33*t))-.059*sin(33*t)]
 let top=add(K,Y,.105);if(id===38)db(top,X);else{axle(top,Z,.213,.065,pad);steel(add(top,Z,.092),[s*.186,.256,.581])}}
 if(id===132&&!active)F=[-.151,.309,-.219]
 }
 if(id===39){dir=vec(Z,Y,31*t);F[1]+=.026*t}
 if(id===121&&!active){K=add(A,U,-.445);F=add(K,U,-.45);dir=down}
 if(id===51){K=add(A,vec(down,back,45),.44);F=add(K,vec(down,back,45),.45);dir=vec(Z,down,43)}
 if(id===113){F=add(A,vec(Z,Y,44),.561+.29*t);kn=[s*.15,1,-.9];dir=vec(Y,back,44)}
 if(lying||has(125,126)){
 F=[s*.145,.081,id===105?.53:id===33?.727:id===124?.823-.346*t:.512];kn=Y
 if(has(15,17,144)){
 const moving=id===15||active
 let a= id===15?28*t:moving?-79*t:0
 K=add(A,vec(Y,back,a),.441)
 F=add(K,vec(Z,Y,id===15?24*t:moving?2:0),.45);dir=Y
 }
 if(id===127&&!active){K=add(A,Y,.44);F=add(K,Z,.45);dir=Y}
 }
 if(prone){K=add(A,back,.444);F=add(K,vec(back,Y,id===122?108*t:0),.45);dir=id===122?vec(down,back,108*t):vec(back,down,17);if(id===122){let q=add(mix(K,F,.818),vec(Y,back,-108*t),.092);axle(q,X,.249,.051,pad);steel(add(q,D,.126),add(K,D,.126))}}
 if(side){
 let angle=id===35&&active?36*t:id===43&&!active?-24*t:0
 let ext=vec(mul(U,-1),D,angle)
 K=add(A,ext,.443);F=add(K,ext,.45);dir=N
 if(has(94,130)||id===35&&!active){K=add(A,vec(back,X,40),.443);F=add(K,vec(back,left,39),.45)}
 if(id===130){
 let foot=add(A,back,.632);K=bend(A,foot,vec(X,Y,active?53*t:0),.443,.45);F=foot
 if(active)rod(add(K,Z,.057),[.308,.087,-.27],.017,green)
 }
 if(id===43){if(active){F=[.31,.075,-.243];K=bend(A,F,Y,.443,.45);dir=Z}else{K=add(A,vec(back,Y,t*27),.44);F=add(K,vec(back,Y,t*27),.45)}}
 if(id===138&&!active){K=add(A,back,.434);F=add(K,vec(back,down,52),.45)}
 }
 if(plank){
 K=add(A,U,-.435);F=add(K,U,-.444);dir=vec(back,down,68);if(has(16,53)){F[1]=.177;K=mix(A,F,.5)}
 if(id===49){K=[s*.107,.077,0];F=[s*.113,.077,-.447];dir=back
 if(!active){F=mix(F,[-.107,.549,-.888],t);K=bend(A,F,down,.448,.451)}}
 if(id===53&&active){K=add(A,vec(back,down,17+127*t),.427);K[1]=Math.max(.079,K[1]);F=add(K,vec(back,Y,2+12*t),.439)}
 if(id===97){F=[s*.127,.175,-.48];K=bend(A,F,Z,.443,.45)}
 if(id===54){let u=smooth((t-(active?.39:.62))/.35);F=[s*.16,.08+.062*sin(u*180)+.097*u,-.845*u];K=bend(A,F,[.36*s,0,1],.443,.45);dir=vec(Z,down,69*u)}
 }
 if(id===77){F=[s*.132,.081,.763];K=bend(A,F,Y,.455,.457);dir=Y}
 if(has(128,137)&&active){
 F=add(A,id===128?vec(down,back,31*t):vec(down,X,25-28*t),.874)
 K=mix(A,F,.492);let q=id===128?[.124,.104,.997]:[1.027,.101,.025];pulley(q,F)
 }
 if(!K)K=bend(A,F,kn,.454,.454)
 if(id===36){const a=add(mix(A,K,.775),Z,.095);ball(a,.028,green);if(s<0)B.band=a;else rod(B.band,a,.021,green)}
 limb(A,K,.086,color(7,12),.083,.028);limb(A,mix(A,K,.529),.103,dark,.106,.067)
 rod(mix(A,K,.48),mix(A,K,.584),.09,dark);rod(mix(A,K,.55),mix(A,K,.569),.091,green)
 if(g===8)limb(add(mix(A,K,.37),N,-.066),add(mix(A,K,.92),N,-.035),.052,red)
 ball(K,.063,midSkin);limb(K,F,.052,midSkin,.047,.028);limb(K,mix(K,F,.72),.063,color(10),.066,.006)
 limb(mix(K,F,.769),F,.044,pale,.046,.026)
 let tip=add(F,dir,.148)
 limb(add(F,dir,-.071),tip,.062,shoe,.057,.037)
 if(dir[2]>.63&&!side){
 let normal=[0,-dir[2],dir[1]]
 limb(add(add(F,dir,-.072),normal,.059),add(tip,normal,.059),.021,green,.055,.017)
 }
 let W,E,hint=add(down,D,.42),weight=null,axis=Z
 function reach(v1,v2=v1){E=add(S,v1,.314);W=add(E,v2,.343)}
 function target(p,h=hint){W=p;hint=h}
 function bar(p,w=.278,length=1.51,r=.14){target(add(p,D,w),back);if(active)loadBar(p,length,r)}
 if(has(6,66,67,81)){
 const w=id===66?.132:id===67?.188:id===81?.417:.305
 const grip=[0,1.666-.664*t,.094+.072*t]
 if(id===66){axle(grip,X,.301,.016,metal);axle(add(grip,D,w),Z,.179,.02,iron)}
 else if(active)axle(grip,X,1.114,.018,silver)
 if(active)pulley([0,2.062,.1],grip)
 target(add(grip,D,w),[s*(id===67?.35:1),-.86,-.56])
 }else if(chin){
 let width=id===7?.31:id===154?.223:.188
 target([s*width,2.382,0],[s*(id===70?.41:1),-.84,-.53])
 }else if(id===68){
 reach(vec(Z,Y,36-106*t),vec(Z,Y,29-106*t))
 let q=[0,W[1],W[2]]
 if(active){axle(q,X,.556,.019,metal);pulley([0,2.09,1.11],q)}
 }else if(id===69&&active){
 target(add(S,[.068,.612-.793*t,.167+.012*t]),[.52,-.58,-1]);pulley([.267,1.986,.461],W)
 }else if(row){
 if(has(73,78)&&!active){
 if(id===73){target([-.231,.465,.442]);support([-.236,.429,.439],.32,.632)}
 else reach(down,unit([-.083,-1,.18]))
 }else{
 let direction=id===156?vec(N,U,39):N
 let start=add(S,direction,.641),end=at(.245*s,.321,.172)
 if(has(72,73,74,76,155)){start=add(S,down,.643);if(id===155)start[1]=.192}
 W=mix(start,end,t);hint=unit(add(add(back,D,.38),down,.32))
 if(has(72,155)){W[0]=s*.274;if(active)loadBar([0,W[1],W[2]],1.491,id===155?.192:.154)}
 if(has(73,74)){weight='db';axis=Z}
 if(id===76){let c=[0,W[1],W[2]];if(active){rod([0,.042,-1.294],c,.025,metal);axle(c,X,.55,.021,metal);axle(add(c,Z,.143),Z,.105,.174,iron)}}
 if(has(8,80,78)){pulley([s*.16,S[1]-.084,1.247],W,id===80);axle(W,Y,.162,.016,metal)}
 if(has(75,156)){let base=[s*.431,.155,.811];steel(base,add(W,D,.117));axle(W,X,.294,.018,metal)}
 }
 }else if(id===77){
 target([s*.274,1.104,-.427],[s*.7,-1,.2])
 }else if(id===79){
 target([s*(.061+.274*t),1.471+.101*t,.615-.522*t],[s,.14,-.16])
 let c=[0,1.477,.772-.469*t];rod(c,W,.013,iron);if(active)pulley([0,1.52,1.16],c)
 }else if(has(9,12,41,42,85,86,87,136)){
 let y=has(42,136)?39:0
 if(has(41,42,136)){
 const spread=vec(D,U,y)
 reach(vec(spread,N,5-t*16),vec(spread,N,6-t*16))
 if(id===136){weight='db';axis=N}
 }else{
 let start=id===12?down:N,theta=-8+91*t
 reach(vec(start,D,theta),vec(start,D,theta-11))
 if(has(12,87)){weight='db';axis=U}
 if(id===9&&active)rod(W,[-W[0],W[1],W[2]],.015,green)
 if(id===85){axle(W,Y,.223,.023,dark);let q=[W[0],1.692,W[2]];steel(q,W);steel([s*.192,1.692,0],q);gear=true;steel([s*.19,.035,-.21],[s*.192,1.692,0]);gear=false}
 if(id===86)pulley([-s*.91,1.48,.906],W)
 }
 }else if(has(10,11,82,83,84,92,96)){
 if(!active&&has(82,92,84)){reach(down,unit([-.16,-1,.16]))}
 else{
 const front=has(10,92),out=front?Z:vec(D,Z,id===96?33:9)
 const theta=9+81*t
 reach(vec(down,out,theta),vec(down,out,theta+(id===83?0:9)))
 if(id===83){W=add(E,Z,.331);let q=add(E,unit(sub(E,S)),.032);axle(q,Z,.166,.045,pad);steel(q,add(S,back,.119));steel(add(S,back,.119),[s*.193,.058,-.12])}
 else if(has(82,84,92))pulley(id===82?[-.639,.073,.259]:id===92?[.237,.064,-.59]:F,W,id===84)
 else{weight='db';axis=front?X:Z}
 }
 }else if(has(13,88,89,90,91,158)){
 if(id===158){
 if(active){const anchor=[.211,.059,1.397],barDir=vec(back,Y,48+15*t);W=add(anchor,barDir,1.853);steel(anchor,add(W,barDir,.152),.018);axle(add(W,barDir,-.235),barDir,.091,.137,iron);ball(anchor,.068,pad)}
 else reach(down,unit([-.1,-1,.2]))
 }else{
 let c=add(S,[s*(.205-.151*t),.102+.529*t,.112*(1-t)])
 if(id===88){c[0]=.307*s;c[2]=.168*(1-smooth(t/.72));c[1]=S[1]-.044+.677*t;if(active)loadBar([0,c[1],c[2]])}
 if(id===91){c[0]=s*(.174+.161*sin(t*180));c[2]=.224*(1-t);c[1]-=.112*(1-t)}
 target(c,[s*(id===91?.18+sin(t*180):1),-1,id===91?.74-t:-.08])
 if(id===90){axle(W,X,.308,.022,iron);steel([s*.452,.387,-.25],add(W,D,.128));steel([s*.452,.387,-.25],[s*.452,.035,-.25])}
 else if(id!==88){weight='db';axis=id===91?vec(X,Z,s*(160-160*t)):X}
 }
 }else if(has(93,94)){
 if(active){reach(mul(U,-1),vec(N,D,-26+89*t));if(id===93)pulley([-.728,W[1],.211],W,true);else{weight='db';axis=Z}}
 else reach(mul(U,-1),N)
 }else if(id===95){
 target([s*.235,1.446+.484*t,.421],[s*.35,-1,.4])
 }else if(id===157){
 W=[.376*s,.843+.485*t,.198];hint=[s,1,-.15]
 if(active)loadBar([0,W[1],W[2]],1.305,.112)
 }else if(has(18,19,20,98,99,100,101,102,108)){
 if(id===20&&!active)target(add(K,Y,.092))
 else{
 let incline=id===100?39:id===20?15:5
 reach(vec(down,Z,incline),vec(down,Z,incline+6+(id===100?99:122)*t))
 if(id===20){W[0]+=.053;E[0]+=.033}
 if(has(98,108)){if(active)loadBar([0,W[1],W[2]],1.075,.109)}
 else if(has(101,102)){let p=[0,W[1]-.093,W[2]];if(active)pulley([0,.08,.641],p);rod(p,W,.014,iron)}
 else{weight='db';axis=id===19?unit(cross(X,sub(W,E))):X}
 }
 }else if(has(21,103,105)){
 let a=id===105?vec(Y,back,8):vec(Y,back,5)
 reach(a,vec(a,back,113-106*t))
 if(id===105){W[2]=E[2]-.334*sin(110-107*t);W[1]=E[1]+.334*cos(110-107*t);weight='db';axis=Z}
 else{W[0]=s*.052;E[0]=s*.128;W=add(E,unit(sub(W,E)),.339)
 if(id===21&&active)db([0,W[1],W[2]],unit([0,W[1]-E[1],W[2]-E[2]]))
 if(id===103){let q=add([0,W[1],W[2]],back,.121);rod(q,W,.015,dark);if(active)pulley([0,1.266,-.955],q)}
 }
 }else if(has(22,104)){
 reach(vec(down,Z,5),vec(down,Z,105-93*t))
 W[0]=s*(id===22?.092+.093*t:.174)
 let q=[0,W[1]+(id===22?.166:0),W[2]+.025]
 rod(W,q,.017,iron);if(active)pulley([0,2.09,.569],q)
 }else if(id===106){
 if(active){reach(mul(U,-1),vec(down,back,74*t));weight='db';axis=X}
 else{W=[-.216,.469,.454];support([-.218,.417,.461])}
 }else if(has(24,25)){
 if(active){
 E=add(S,[0,-.29,.08]);let wrist=add(E,Z,.279)
 W=add(wrist,vec(Z,Y,(id===25?-1:1)*(-41+82*t)),.085);weight='db';axis=X
 }else target(add(K,Y,.084))
 }else if(has(26,40,48,110,134,135)){
 reach(unit([s*.17,-1,.094]),unit([s*.068,-1,.124]))
 if(has(134,135)){W[2]=.17;W[0]=s*.26;W[1]+=.024
 if(active){let q=[0,W[1],W[2]];if(id===134)loadBar(q);else{axle(q,X,.676,.016,metal);pulley([0,.072,.338],q)}}}
 else if(active||id!==48)weight='db'
 }else if(has(31,120,121,147,148,155,159)){
 const grip=has(148)?.181:has(159)?.338:.268
 let z=dead?.138:.17-.081*t
 const y=S[1]-Math.sqrt(Math.max(.01,.649**2-(S[2]-z)**2-(grip-.192)**2))
 W=[grip*s,y,z];hint=back
 if(id===31||id===121){if(id===31||active)weight='db';axis=X}
 else if(id===159){
 axle(W,Z,.558,.022,silver)
 if(active)for(let z2 of [-.266,.266])axle([0,y,z+z2],X,.7,.016,metal)
 axle(add(W,D,.163),X,.35,.02,silver);axle(add(W,D,.229),X,.091,.218,iron)
 }else if(active)loadBar([0,y,z],1.682,dead?.223:.155)
 }else if(has(111,112,145)){
 const front=id===112
 let q=at(0,front?.545:.558,front?.128:-.118)
 W=add(q,D,front?.254:.424);hint=front?[s*.3,-.05,1]:[s*.21,-1,-.65]
 if(active)loadBar(q,1.64)
 }else if(has(29,52)){
 let u=id===52?smooth((t-.58)/.42):0
 target(add(S,[s*(id===29?-.125:.11),-.067+.701*u,.211-.192*u]),[s*.33,-1,.2])
 if(id===29){if(active)db([0,W[1],W[2]],Y)}
 else{weight='db';axis=X}
 }else if(has(115,116)){reach(unit([s*.223,-1,-.137]),down);weight='db'}
 else if(has(37,128,137))target([s*.231,1.408,.63])
 else if(has(38,133))target(add(K,Y,.161))
 else if(has(14,15,17,33,34,35,43,46,49,51,53,54,94,97,123,124,125,126,127,130,138,139,143,144,16)){
 if(has(16,46,138,139)){
 if(id!==16&&active)reach(D,D)
 else{E=[S[0],.049,S[2]];W=add(E,id===16?Z:X,.341)}
 }else if(id===49){W=[s*.19,.05,.521];hint=[s*.28,0,-1];if(active){W=add(S,vec(down,Z,90*t),.498+.154*t);hint=unit(add(back,down,t))}}
 else if(has(53,97)){W=[s*.21,.052,id===97?.681:.6];hint=[s*.39,0,-1]}
 else if(id===54){W=[s*.201,Math.max(.052,S[1]-.596),S[2]+.039+.076*smooth(t/.29)];if(t>.29)W[2]=.53;hint=[s*.4,-.09,-1]}
 else if(id===143){
 const dz=Math.sqrt(Math.max(.01,.65**2-(S[1]-.103)**2))
 W=[s*.145,.103,S[2]+dz];hint=down
 if(active){let q=[0,.103,W[2]];axle(q,X,.429,.017,silver);axle(q,X,.127,.104,dark);axle(q,X,.132,.078,green)}
 }else if(id===17){reach(vec(Y,back,active?0:84*t))}
 else if(id===144){W=at(s*.113,.707,.067);hint=[s,.16,.4]}
 else if(has(125,126)){W=at(s*.241,0,.167);if(active){let q=at(0,0,.167);if(id===125)loadBar(q,1.581,.172);else db(q,X)}}
 else if(has(33,34,124,127,15)){W=[s*.238,.046,-.013];hint=D}
 else if(id===123){W=at(.178*s,.317,.245);hint=back}
 else if(side){if(active)reach(mul(U,-1),unit(add(mul(U,-1),D,.1)));else reach(U,U)}
 else{W=at(-s*.093,.447,.161);hint=add(mul(U,-1),D,.45)}
 }else if(id===47){
 W=[.037*s,1.39,.175+.448*t];hint=[s,-.8,-.42];if(active)pulley([.949,1.39,.286],W)
 }else if(id===140){
 let q=[.255-.506*t,1.71-.618*t,.301]
 W=add(q,X,.039*s);if(active)pulley([1.18,2.031,.365],q)
 }else if(id===141){W=at(.112*s,.682,.092);hint=add(N,U,-.7);pulley([s*.102,1.973,.576],W)}
 else if(id===149){
 let q=add(at(0,.513,0),vec(down,Z,-46+134*t),.615)
 W=add(q,D,.068);let e=add(q,unit(sub(q,at(0,.513,0))),.182)
 steel(W,e,.014);if(active){ball(e,.105,iron);axle(q,X,.169,.019,green)}
 }else if(id===151){
 W=add(S,[s*.066,-.361,.532]);let q=[W[0],.085,W[2]+.192]
 steel(q,W);if(active){block([0,.058,q[2]],.776,.116,.609,metal);axle([0,.197,q[2]],Y,.159,.211,iron)}
 }else if(id===150)reach(vec(down,Z,-19+123*sin(t*180)**2),vec(down,Z,-14+123*sin(t*180)**2))
 else if(has(27,119,117,45,30))reach(vec(down,Z,16+70*t),vec(down,Z,26+60*t))
 else if(has(41,42,122))reach(U,unit(add(U,D,.23)))
 else if(has(44,129,28,32,113,114,131))target(at(s*.248,.01,.105),back)
 else{W=at(-s*.086,.453,.151);hint=add(mul(U,-1),D,.45)}
 if(!E)E=bend(S,W,hint)
 if(has(73,106)&&!active)E=bend(S,W,[-.3,0,-1])
 const handDir=unit(sub(W,E)),wrist=add(W,handDir,-.048)
 limb(S,E,.061,color(4,5),.063,.025);limb(mix(S,E,.135),mix(S,E,.855),.067,color(4,5),.065)
 ball(E,.047,midSkin);limb(E,wrist,.045,color(6),.046,.024)
 limb(E,mix(E,wrist,.702),.049,color(6),.049,.008)
 axle(wrist,handDir,.036,.038,dark);ball(W,.049,pale)
 if(has(24,25,98,108,67,6,70,7))ball(add(W,Z,(has(24,98,67,70)?1:-1)*.037),.019,skin)
 if(weight)db(W,axis)
}
return obj
}

if(raw[id].g!==0&&id!==23&&id!==107)return body()
const push=[2,4,64,23].includes(id),dip=id===63,cab=[1,5,62].includes(id),pec=id===55,machine=[58,59].includes(id),seat=machine||pec,floor=id===65,bar=[56,57,152,107].includes(id),fly=[60,61].includes(id),pull=id===153
const angle=rad*(id===152?-15:[0,57,61].includes(id)?30:seat?(id===59?68:90):cab?(id===5?102:94):dip?105:0)
let U=[0,Math.sin(angle),-Math.cos(angle)],N=[0,Math.cos(angle),Math.sin(angle)]
let hip=[0,cab?.938:seat?.585:floor?.111:id===152?.775:.565,0],foot,hand
const point=(a,x=0,y=0,z=0)=>add(add(add(a,X,x),U,y),N,z)
if(push){
 const fh=id===64?.31:0,hh=id===4?.46:0
 foot=[0,fh+.088,-.76]
 const y=hh+.222+(id===4?.42:id===64?.471:.47)*t,ang=Math.asin((y-foot[1])/1.387)
 U=[0,Math.sin(ang),Math.cos(ang)];N=[0,-Math.cos(ang),Math.sin(ang)]
 hip=add(foot,U,.867);hand=[0,hh+.048,id===4?.405:id===64?.606:.527]
}else if(dip){
 hand=[0,1.105,0]
 hip=add([0,1.445+.302*t,.242-.157*t],U,-.52)
}
const center=point(hip,0,.52),H=(x,y,z)=>point(hip,x,y,z)
gear=true
if(push&&id!==2&&id!==23){
 let height=id===4?.46:.31,z=id===4?.451:-.7
 block([0,height-.045,z],.93,.09,.4,pad)
 for(let side of [-1,1]){
 block([side*.34,height*.5-.038,z],.065,height-.075,.09,metal)
 block([side*.34,.027,z],.11,.054,.45,iron)
 block([side*.34,height-.112,z],.069,.022,.094,green)
 }
}
if(!push&&!dip&&!cab&&!floor){
 let pos=H(0,.355,-.134)
 block(pos,.29,.98,.075,pad,U,N)
 block(H(0,.348,-.191),.066,.946,.045,metal,U,N)
 if(seat||id===0||id===57||id===61){
 block(add(hip,[0,-.135,.12]),.324,.077,.36,pad)
 }
 if(!seat&&angle>0){block([0,.341,.085],.072,.199,.068,metal);block([0,.262,.126],.072,.066,.173,metal)}
 let z1=seat?-.21:pos[2]-.23,z2=seat?.18:.153
 for(let z of [z1,z2]){
 let anchor=seat?[0,.412,z]:[0,hip[1]-.178/Math.cos(angle)-z*Math.tan(angle),z]
 block([0,anchor[1]*.5,z],.085,anchor[1],.08,metal)
 block([0,.026,z],.515,.052,.1,iron)
 block([0,.092,z],.088,.027,.083,green)
 }
 if(seat)block([0,.388,0],.096,.077,.54,iron)
 if(id===152){
 block([0,.641,.211],.31,.08,.389,pad)
 rod([0,.57,.15],[0,.578,.56],.037)
 rod([0,.578,.56],[0,.365,.469],.03)
 axle([0,.669,.417],X,.456,.056,pad)
 axle([0,.365,.469],X,.46,.058,pad)
 }
}
if(dip)for(let s of [-1,1]){
 block([s*.296,.032,0],.125,.064,.96,iron)
 for(let z of [-.335,.335]){block([s*.296,.55,z],.054,1.1,.064,metal);block([s*.296,1.008,z],.057,.03,.067,green)}
 axle([s*.296,1.105,0],Z,.764,.024,metal);axle([s*.296,1.105,0],Z,.39,.031,dark)
}
if(cab)for(let s of [-1,1]){
 let x=s*.97
 block([x,1.065,-.48],.09,2.13,.11,iron);block([x,.04,-.41],.19,.08,.69)
 rod([x,.07,-.398],[x,2.09,-.398],.014,silver)
 rod([x,.07,-.56],[x,1.07,-.56],.011,silver)
 for(let i=0;i<10;i++)block([x,.103+i*.043+t*.17,-.56],.146,.039,.114,metal)
}
if(bar)for(let s of [-1,1]){
 let x=s*.584,z=center[2]-.285
 block([x,.027,z+.236],.116,.054,.947,iron)
 let h=center[1]+.733
 block([x,h*.5,z],.052,h,.057,metal)
 block([x,h-.16,z+.044],.05,.041,.116,iron)
 block([x,center[1]+.086,z+.296],.042,.045,.64,iron)
 block([x,h-.21,z],.058,.028,.058,green)
}
if(seat){
 let z=-.356
 block([0,.827,z],.137,1.65,.139,iron)
 block([0,.045,z],.615,.09,.356)
 for(let i=0;i<8;i++)block([0,.14+i*.052+t*.17,z-.1],.32,.043,.124,metal)
 if(machine)rod([0,.935,-.356],H(0,.412,-.17),.065,metal)
 if(pec){block([0,1.874,z],.112,.56,.095,metal);block([0,2.08,-.179],.104,.08,.465,metal);block([0,2.08,0],.52,.071,.077,metal)}
}
gear=false
function anatomy(x,y,z,w,h,d,c){oval(H(x,y,z),mul(X,w),mul(U,h),mul(N,d),c)}
anatomy(0,.03,0,.157,.134,.112,dark)
anatomy(0,.204,0,.138,.219,.093,midSkin)
anatomy(0,.39,0,.193,.211,.113,skin)
anatomy(0,.505,0,.208,.082,.092,midSkin)
anatomy(0,.607,0,.061,.107,.065,midSkin)
anatomy(0,.731,.012,.085,.119,.102,skin)
anatomy(0,.693,.046,.072,.076,.077,skin)
anatomy(0,.709,.111,.017,.024,.024,midSkin)
for(let s of [-1,1]){
 anatomy(s*.081,.711,.004,.013,.024,.017,midSkin)
 for(let k=0;k<3;k++)anatomy(s*.042,.302-k*.062,.087,.041,.039,.023,skin)
 anatomy(s*.085,.441,.079,.092,.078,.053,raw[id].g===5?skin:red)
 anatomy(s*.083,.5,.072,.087,.038,.043,raw[id].g===5?skin:0xff8961)
 anatomy(s*.189,.514,0,.077,.08,.077,skin)
 anatomy(s*.102,.014,-.036,.083,.113,.088,dark)
 let a=H(.104*s,0,0),k,f,toe
 if(push){
 f=add(foot,X,.105*s);k=mix(a,f,.49)
 toe=add(f,[0,-.051,.085])
 }else if(dip){
 k=add(a,[0,-.424,-.028]);f=add(k,[0,-.159,-.392]);toe=add(f,[0,-.146,-.083])
 }else if(cab){
 f=[.163*s,.079,.254*s];k=bend(a,f,Z,.454,.454);toe=add(f,[.018*s,-.036,.157])
 }else{
 f=[s*.194,.078,floor?.608:id===152?.451:.555]
 k=bend(a,f,[s*.22,1,.06],.45,.45)
 if(id===152){k=[s*.144,.786,.436];f=[s*.147,.358,.368]}
 toe=add(f,[s*.029,-.033,.157])
 }
 const short=mix(a,k,.56)
 limb(a,k,.081,skin,.084,.028);limb(a,short,.104,dark,.102,.074)
 rod(mix(a,k,.53),mix(a,k,.643),.088,dark);rod(mix(a,k,.606),mix(a,k,.625),.089,green)
 ball(k,.068,midSkin);limb(k,f,.052,midSkin,.054,.03);limb(k,mix(k,f,.71),.064,skin,.067,.005)
 limb(mix(k,f,.776),f,.044,pale,.043,.019)
 let shoeDir=unit(sub(toe,f))
 limb(add(f,shoeDir,-.052),toe,.064,shoe,.053,.043)
 if(!push&&!dip){
 limb(add(f,[0,-.058,-.058]),add(toe,[0,-.023,.025]),.021,green,.053,.015)
 }else ball(toe,.043,green)
 let S=add(center,X,.19*s),E,W
 if(push||dip){
 W=add(hand,X,(push?(id===23?.184:.292):.296)*s)
 E=bend(S,W,[s*(dip?.17:id===23?.17:.61),0,-1])
 if(push){limb(W,add(W,[0,-.024,.093]),.028,skin,.041,.018)}
 }else if(pec||fly||cab){
 let elev=(id===1?(-52+45*t):id===5?(20-46*t):id===62?-9:pec?-6:-4)*rad
 let a0=(cab?34:12)*rad,phi=a0+((fly?98:101)*rad-a0)*t
 let ray=b=>add(mul(X,s*Math.cos(b)*Math.cos(elev)),add(mul(N,Math.sin(b)*Math.cos(elev)),mul(U,Math.sin(elev))))
 E=add(S,ray(phi-.195),.314);W=add(E,ray(phi+.195),.343)
 if(fly)db(W,U)
 if(pec){
 gear=true
 let p=[S[0],2.08,S[2]],q=[W[0],2.08,W[2]]
 rod(p,q,.028,metal);axle(p,Y,.117,.05,green)
 rod(q,add(W,Y,-.127),.021,metal);axle(W,Y,.214,.026,dark)
 gear=false
 }
 if(cab){
 let pulley=[s*.97,id===1?.132:id===5?1.913:1.36,-.38],end=mix(W,pulley,.135)
 gear=true
 axle(pulley,X,.079,.064,metal);axle(pulley,X,.085,.033,green)
 rod(pulley,end,.007,silver)
 for(let dy of [-1,1])rod(end,add(W,Y,.068*dy),.008,green)
 axle(W,Y,.144,.016,dark)
 gear=false
 }
 }else if(pull){
 let phi=t*1.492
 const ray=b=>add(mul(N,Math.cos(b)),mul(U,Math.sin(b)))
 E=add(add(S,ray(phi+.19),.311),X,-s*.027)
 W=add(add(E,ray(phi-.19),.323),X,-s*.121)
 if(s===1)db(add(W,X,-W[0]),N)
 }else if(machine){
 W=point(S,s*(.135-.113*t),-.113+.116*t,.162+.475*t)
 E=bend(S,W,point([0,0,0],s*.9,-.69,-.16))
 gear=true
 let axleP=[.458*s,.29,-.225],joint=add(W,X,.147*s)
 rod(axleP,joint,.021,silver);rod(axleP,add(axleP,unit(sub(joint,axleP)),.616),.032,metal);axle(joint,X,.089,.04,green);axle(W,X,.321,.022,iron)
 rod([0,.29,-.225],axleP,.038,iron)
 gear=false
 }else{
 let low=[(bar?(id===107?.219:.399):.403)*s,center[1]+(bar?.166:floor?.316:.205),center[2]+(id===152?.245:id===57||id===0?.119:.178)]
 let top=[(bar?(id===107?.219:.399):.159)*s,center[1]+(bar?.617:.647),center[2]]
 W=mix(low,top,t)
 E=bend(S,W,[s*(id===107?.18:.88),-.56,.67])
 if(floor&&E[1]<.061){W[1]+=.061-E[1];E=bend(S,W,[s*(id===107?.18:.88),-.56,.67])}
 if(bar&&s===1){
 let C=[0,W[1],W[2]]
 axle(C,X,1.846,.016,silver)
 for(let d of [-1,1]){
 let end=add(C,X,.736*d)
 axle(end,X,.246,.027,metal)
 axle(end,X,.076,.167,iron);axle(end,X,.078,.143,dark);axle(end,X,.081,.105,metal);axle(end,X,.084,.09,iron);axle(end,X,.095,.042,green)
 }
 }else if(!bar)db(W,X)
 }
 const fore=unit(sub(W,E))
 limb(S,E,.059,midSkin,.063,.02);limb(mix(S,E,.11),mix(S,E,.91),.066,raw[id].g===5?red:skin,.063)
 ball(E,.048,midSkin)
 let wrist=add(W,fore,-.055)
 limb(E,wrist,.042,skin,.046,.028);limb(E,mix(E,wrist,.78),.049,skin,.051,.009)
 rod(add(wrist,fore,-.018),add(wrist,fore,.015),.037,dark)
 limb(wrist,W,.04,skin,.041,.014)
 if(!push)ball(W,.052,pale)
}
return obj
}
function mesh(kind){
 const pts=[],tri=[],ring=kind?14:18
 function quad(i,j,k,l){tri.push(i,j,k,i,k,l)}
 if(kind===2){
 for(let i=0;i<3;i++)for(let s of [-1,1]){
 let index=pts.length
 for(let [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
 let p=[s,a,b],n=[s,0,0]
 for(let u=0;u<i;u++){p.push(p.shift());n.push(n.shift())}
 pts.push(p.concat(n))
 }
 quad(index,index+1,index+2,index+3)
 }
 }else{
 const levels=kind?3:11
 for(let i=0;i<=levels;i++)for(let j=0;j<ring;j++){
 let t=i/levels*PI,az=j*2*PI/ring,x=kind?i<=1?1:-1:Math.cos(t),r=kind?i===0||i===3?0:1:Math.sin(t),y=Math.sin(az)*r,z=Math.cos(az)*r
 pts.push([x,y,z,kind?0:x,y,z])
 if(i>0){let a=i*ring+j,b=i*ring+(j+1)%ring;quad(a,b,b-ring,a-ring)}
 }
 }
 return {pts,tri}
}
const geometry=[mesh(0),mesh(1),mesh(2)]
function project(yaw,elev){
 const a=yaw*rad,b=elev*rad,C=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)],R=[Math.cos(a),0,-Math.sin(a)],V=cross(C,R)
 return p=>[dot(p,R),dot(p,V),dot(p,C)]
}
function camera(id,view){
 let prone=[2,4,23,64,14,15,16,17,33,34,35,41,42,43,46,49,53,77,94,97,105,107,122,124,125,126,127,130,138,139,143,144].includes(id),upright=[1,5,55,58,59,62,63].includes(id)||raw[id].g!==0&&!prone
 let yaw=view===0?(upright?(id===63?61:[58,59].includes(id)?59:26):prone?66:58):view===1?(id===153?90:86):0
 if(view===0&&raw[id].g!==0)yaw=[35,43,46,94,130,138,139].includes(id)?69:[9,11,36,44,45,79,82,83,84,85,86,93,96,129,137,140].includes(id)?24:[8,12,31,49,51,68,72,73,74,76,77,80,97,113,120,121,123,143,145,146,149,151,155,158].includes(id)?64:42
 if(view===2&&[1,11,14].includes(raw[id].g))yaw=180
 if([37,95,113].includes(id)&&view===0)yaw=109
 if([37,95,113].includes(id)&&view===2)yaw=180
 if([24,25,40,134,135].includes(id)&&view===0)yaw=62
 const convert=project(yaw,view===0?(upright?10:prone?15:23):view===1?4:uppitch())
 function uppitch(){return upright?5:prone?29:51}
 let left=100,right=-100,top=-100,bottom=100
 for(let t of [0,.125,.25,.375,.5,.625,.75,.875,1])for(let o of scene(id,t,t)){
 if(o.gear)continue
 const p=convert(o.pos),axes=[o.u,o.v,o.w].map(convert),r=i=>o.kind===1?Math.abs(axes[0][i])+Math.hypot(axes[1][i],axes[2][i]):Math.hypot(...axes.map(a=>a[i]))
 left=Math.min(left,p[0]-r(0));right=Math.max(right,p[0]+r(0));bottom=Math.min(bottom,p[1]-r(1));top=Math.max(top,p[1]+r(1))
 }
 if(cabView(id)){top=Math.max(top,2.13);bottom=Math.min(-.053,bottom)}
 function cabView(i){return [1,5,62].includes(i)&&view===0}
 return {convert,cx:(left+right)/2,cy:(top+bottom)/2,width:right-left,height:top-bottom}
}
const tmp=new Float32Array(2000)
function raster(w,h,cam){
 const {cx,cy,width,height,convert}=cam,scale=Math.min(w*.891/width,h*.867/height)
 const image=new Uint8ClampedArray(w*h*4),pixels=new Uint32Array(image.buffer),bg=new Uint32Array(w*h),depth=new Float32Array(w*h)
 const pack=(r,g,b)=>0xff000000|(Math.min(255,b)|0)<<16|(Math.min(255,g)|0)<<8|Math.min(255,r)|0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
 let k=Math.max(0,1-((x/w-.5)**2*2.8+(y/h-.4)**2*1.9))
 bg[y*w+x]=pack(16+k*24,19+k*26,24+k*31)
 }
 function screen(p){let q=convert(p);return [w*.5+(q[0]-cx)*scale,h*.5-(q[1]-cy)*scale,q[2]]}
 for(let i=-12;i<=12;i++)for(let d=0;d<2;d++){
 let start=screen(d?[i*.29,0,-4]:[-4,0,i*.29]),end=screen(d?[i*.29,0,4]:[4,0,i*.29])
 let n=Math.ceil(Math.hypot(end[0]-start[0],end[1]-start[1]))
 for(let j=0;j<n;j++){
 let k=j/n,x=Math.floor(start[0]+(end[0]-start[0])*k),y=Math.floor(start[1]+(end[1]-start[1])*k)
 if(x>=0&&x<w&&y>=0&&y<h)bg[y*w+x]+=0x050504
 }
 }
 function paint(items){
 pixels.set(bg);depth.fill(-99)
 for(let o of items){
 let {kind,col}=o,{pts,tri}=geometry[kind]
 let [px,py,pz]=screen(o.pos),u=convert(o.u),v=convert(o.v),a=convert(o.w)
 const iu=1/dot(u,u),iv=1/dot(v,v),ia=1/dot(a,a)
 let cr=(col>>16)&255,cg=(col>>8)&255,cb=col&255
 for(let i=0;i<pts.length;i++){
 let p=pts[i],x=p[0],y=p[1],z=p[2],idx=i*4
 tmp[idx]=px+scale*(x*u[0]+y*v[0]+z*a[0])
 tmp[idx+1]=py-scale*(x*u[1]+y*v[1]+z*a[1])
 tmp[idx+2]=pz+x*u[2]+y*v[2]+z*a[2]
 let f=p[3]*iu,g=p[4]*iv,b=p[5]*ia
 let nx=u[0]*f+v[0]*g+a[0]*b,ny=u[1]*f+v[1]*g+a[1]*b,nz=u[2]*f+v[2]*g+a[2]*b
 let inv=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1)
 nx*=inv;ny*=inv;nz*=inv
 tmp[idx+3]=.47+.53*Math.max(0,-nx*.46+ny*.68+nz*.57)+.13*Math.max(0,ny)+.29*Math.max(0,nx*.9+ny*.1-nz*.32)+.065*Math.max(0,nz)
 }
 for(let i=0;i<tri.length;i+=3){
 let A=tri[i]*4,B=tri[i+1]*4,C=tri[i+2]*4
 const ax=tmp[A],ay=tmp[A+1],bx=tmp[B],by=tmp[B+1],dx=tmp[C],dy=tmp[C+1]
 let xmin=Math.max(0,Math.ceil(Math.min(ax,bx,dx))),xmax=Math.min(w-1,Math.floor(Math.max(ax,bx,dx))),ymin=Math.max(0,Math.ceil(Math.min(ay,by,dy))),ymax=Math.min(h-1,Math.floor(Math.max(ay,by,dy)))
 if(xmax<xmin||ymax<ymin)continue
 let det=(by-dy)*(ax-dx)+(dx-bx)*(ay-dy)
 if(Math.abs(det)<.0001)continue
 const fa=(by-dy)/det,fb=(dx-bx)/det,ga=(dy-ay)/det,gb=(ax-dx)/det
 const z0=tmp[C+2],z1=tmp[A+2]-z0,z2=tmp[B+2]-z0,k0=tmp[C+3],k1=tmp[A+3]-k0,k2=tmp[B+3]-k0
 for(let y=ymin;y<=ymax;y++){
 let alpha=(xmin-dx)*fa+(y-dy)*fb,beta=(xmin-dx)*ga+(y-dy)*gb
 for(let x=xmin;x<=xmax;x++,alpha+=fa,beta+=ga){
 if(alpha<-.00001||beta<-.00001||alpha+beta>1.00001)continue
 let index=y*w+x,zz=z0+alpha*z1+beta*z2
 if(depth[index]>=zz)continue
 depth[index]=zz
 let k=k0+alpha*k1+beta*k2
 pixels[index]=pack(k*cr,k*cg,k*cb)
 }
 }
 }
 }
 return image
 }
 return paint
}
const cues={
0:'Sehpa 30° · Bilekler dirseklerin üzerinde/30° incline · Keep wrists above elbows',
1:'Elleri aşağıdan üst göğüs hizasına taşı/Sweep upward to upper chest height',
2:'Baş, kalça ve topuklar aynı çizgide/Align your head, hips and heels',
3:'Dambılları göğsün iki yanına indir/Lower the weights beside your chest',
4:'Eller sabit · Gövdeyi bir bütün olarak indir/Keep hands planted and lower as one unit',
5:'Kolları yukarıdan karnına doğru kapat/Sweep down toward your abdomen',
55:'Dirsek açısını koru · Üst kolları önde birleştir/Keep the elbow bend as you bring your arms together',
56:'Barı göğsünden sektirmeden yukarı it/Press the bar without bouncing it off your chest',
57:'Sehpa 30° · Barı üst göğsüne yaklaştır/30° incline · Lower the bar toward your upper chest',
58:'Sırtın minderde · Sapları göğüs hizasından it/Keep back supported and press from chest height',
59:'Gövdeni kaldırmadan yukarı ve ileri it/Press up and forward without lifting your torso',
60:'Kolları yay çizerek aç · Dirsekleri hafif bük/Open in an arc with elbows slightly bent',
61:'Dirsek açısını koru · Ağırlıkları savurma/Keep a steady elbow angle and avoid swinging',
62:'Bir ayak önde · Eller göğüs önünde buluşur/Stagger your feet and meet at chest height',
63:'Hafif öne eğil · Rahat bir derinlikte dur/Lean forward slightly and use a comfortable depth',
64:'Ayaklar basamakta · Kalçanı düşürme/Keep feet elevated and hips in line',
65:'Üst kolların zemine hafifçe değsin/Let upper arms touch the floor gently',
152:'Bacaklar sabit · Gözcüyle çalış/Secure your legs and use a spotter',
153:'Dirseklerini hafif bük · Belini çukurlaştırma/Keep elbows soft and avoid arching your back'
}
for(const x of raw)if(!cues[x.id])cues[x.id]=x.b
const holds=[16,46,109,110,118,138],steps=[26,48,116,151]
const pushing=[2,4,23,63,64],opening=[1,5,55,62],flyes=[60,61]
function phases(id){
 if([105,21,103].includes(id))return ['Dirsekleri bük/Bend elbows','Uzat/Extend']
 if(id===150)return ['Çömel/Squat','Sıçra ve in/Jump and land']
 if([13,52,88,89,90,91,113,158].includes(id))return ['İt/Press','Geri dön/Return']
 if([10,11,12,37,38,39,40,41,42,82,83,84,87,92,96,131,132,133,134,135,136,157].includes(id))return ['Kaldır/Raise','İndir/Lower']
 if([18,19,20,24,25,32,98,99,100,101,102,108,122].includes(id))return ['Bük/Curl','Geri dön/Return']
 if(holds.includes(id))return ['Sabit tut/Hold','Sabit tut/Hold']
 if(id===116)return ["Adım at/Step forward","Ayağa kalk/Stand up"]
 if(steps.includes(id))return ['Adım 1/Step 1','Adım 2/Step 2']
 if(id===54)return ['Geri adım/Step back','Ayağa kalk/Stand up']
 if([27,29,30,31,45,50,97,111,112,114,115,116,119,120,121,123,145].includes(id))return ['Alçal/Lower','Doğrul/Rise']
 if([6,7,8,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,154,155,156].includes(id))return ['Çek/Pull','Geri dön/Return']
 if(raw[id].g!==0&&![21,23,103,105,107].includes(id))return ['Uygula/Move','Geri dön/Return']
 if(opening.includes(id))return ['Birleştir/Bring together','Aç/Open']
 if(pushing.includes(id))return ['Alçal/Lower','Yüksel/Rise']
 if(flyes.includes(id))return ['Aç/Open','Birleştir/Bring together']
 if(id===153)return ['Geriye uzat/Reach back','Geri getir/Return']
 if([0,58,59].includes(id))return ['İt/Press','Geri dön/Return']
 return ['İndir/Lower','İt/Press']
}
const symbol=(path)=>'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+path+'"/></svg>'
function panel(id){
 if(!(id in cues))return ''
 return '<section class="demo" aria-label="'+L('Form animasyonu/Form animation')+'"><div class="demo-top"><strong>'+L('Form animasyonu/Form animation')+'</strong><div class="angles">'+['Çapraz/Angle','Yan/Side',([1,11,14].includes(raw[id].g)||[37,95,113].includes(id))?'Arka/Back':'Ön/Front'].map((s,i)=>'<button type="button" data-angle="'+i+'" aria-pressed="'+(i===0)+'">'+L(s)+'</button>').join('')+'</div></div><div class="stage"><canvas role="img" width="800" height="450" aria-label="'+L(raw[id].n)+' · '+L(cues[id])+'"></canvas><span class="phase"></span><button class="wide" aria-label="'+L('Büyüt/Enlarge')+'">'+symbol('M3 3H10V5H5V10H3ZM14 3H21V10H19V5H14ZM3 14H5V19H10V21H3ZM19 14H21V21H14V19H19Z')+'</button></div><div class="transport"><button class="play"></button><input type="range" min="0" max="1000" value="0" step="1" aria-label="'+L('Tekrarın ilerleyişi/Repetition progress')+'"><button class="speed" aria-label="'+L('Oynatma hızı/Playback speed')+'">1×</button><button class="restart" aria-label="'+L('Başa dön/Restart')+'">'+symbol('M12 4a8 8 0 1 1-7.7 10h2.2a6 6 0 1 0 1.3-6L11 11H3V3l3.1 3.1A8 8 0 0 1 12 4')+'</button></div><p class="demo-cue">'+L(cues[id])+'</p></section>'
}
let dispose=()=>{}
function stop(){dispose();dispose=()=>{}}
function mount(id,container){
 stop()
 if(!(id in cues))return
 const root=container.querySelector('.demo')
 if(!root||!root.querySelector('canvas')?.getContext)return
 const $=s=>root.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d',{alpha:false}),play=$('.play'),range=$('input'),speedBtn=$('.speed'),phase=$('.phase'),wide=$('.wide')
 let view=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,pos=0,speed=1,last=0,frame=0,visible=true,render,bitmap,big=false
 const [first,second]=phases(id).map(L),forward=(raw[id].g!==0&&![21,23,103,105,107].includes(id))||opening.includes(id)||[0,58,59,153].includes(id)
 function draw(){
 let fraction=pos<.5?2*pos:2-2*pos
 let amount=.5-.5*Math.cos(PI*Math.min(1,Math.max(0,(fraction-.055)/.89)))
 const px=render(scene(id,id===150?pos:forward?amount:1-amount,pos))
 if(!bitmap)bitmap=new ImageData(px,canvas.width,canvas.height)
 ctx.putImageData(bitmap,0,0)
 if(steps.includes(id))canvas.style.opacity=String(playing ? .15+.85*Math.min(1,Math.min(pos,1-pos)*18) : 1)
 let text=holds.includes(id)?first:id===150?(pos<.32?L('Çömel/Squat'):pos<.63?L('Yüksel/Rise'):pos<.89?L('Sıçra/Jump'):L('Yumuşak in/Land softly')):pos<.0275||pos>.9725?L('Başlangıç/Start'):pos<.5?first:second
 if(phase.textContent!==text)phase.textContent=text
 range.value=Math.round(pos*1000)
 }
 function setup(){
 canvas.width=big?1120:800;canvas.height=big?630:450
 bitmap=null;render=raster(canvas.width,canvas.height,camera(id,view));draw()
 }
 function tick(now){
 if(!last)last=now
 const dt=now-last
 if(dt>=30){pos=(pos+Math.min(dt,100)*speed/(id===54?7200:steps.includes(id)?3200:4800))%1;last=now;draw()}
 frame=requestAnimationFrame(tick)
 }
 function update(){
 cancelAnimationFrame(frame);last=0
 play.innerHTML=symbol(playing?'M5 4H10V20H5ZM14 4H19V20H14Z':'M6 3V21L21 12Z')
 play.setAttribute('aria-label',L(playing?'Duraklat/Pause':'Oynat/Play'))
 if(playing&&visible&&!document.hidden)frame=requestAnimationFrame(tick)
 }
 play.onclick=()=>{playing=!playing;draw();update()}
 $('.restart').onclick=()=>{pos=0;draw();update()}
 range.oninput=()=>{pos=Number(range.value)/1000;playing=false;update();draw()}
 speedBtn.onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;speedBtn.textContent=speed+'×';speedBtn.setAttribute('aria-label',L('Oynatma hızı/Playback speed')+' '+speed+'×')}
 root.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{
 view=Number(b.dataset.angle)
 root.querySelectorAll('[data-angle]').forEach(k=>k.setAttribute('aria-pressed',String(k===b)))
 setup()
 })
 wide.onclick=()=>{
 big=!big
 container.classList.toggle('demo-zoom',big)
 wide.setAttribute('aria-label',L(big?'Küçült/Reduce':'Büyüt/Enlarge'))
 wide.innerHTML=symbol(big?'M8 3H10V10H3V8H8ZM14 3H16V8H21V10H14ZM3 14H10V21H8V16H3ZM14 14H21V16H16V21H14Z':'M3 3H10V5H5V10H3ZM14 3H21V10H19V5H14ZM3 14H5V19H10V21H3ZM19 14H21V21H14V19H19Z')
 setup();root.scrollIntoView({block:'nearest'})
 }
 let alive=true
 const observer=new IntersectionObserver(entries=>{if(alive){visible=entries[0].isIntersecting;update()}})
 observer.observe(canvas)
 document.addEventListener('visibilitychange',update)
 dispose=()=>{alive=false;observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',update);container.classList.remove('demo-zoom')}
 setup();update()
}
return {mount,stop,panel}
})()
