((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aSu(d,e){return C.eWx(d,e)},
eWx(d,e){var x=0,w=A.i(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSu=A.j(function(f,a0){if(f===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
s=A.bW(2,B.b.j(e),B.ai,!1)
x=7
return A.b(new A.at().a9(0,"/api/v1/applications/reference-check/"+A.k(s)),$async$aSu)
case 7:r=a0
if(r.b===200){o=r
o=A.V(A.U(o.e)).C(0,o.w).length!==0}else o=!1
if(o){o=r
q=B.D.N(0,A.V(A.U(o.e)).C(0,o.w),null)
if(y.B.b(q)){o=A.bq(q,y.w,y.b)
n=o.h(0,"token")
if(n==null)n=o.h(0,"Token")
n=J.p(n==null?"":n)
m=o.h(0,"applicationId")
if(m==null)m=o.h(0,"ApplicationId")
B.f.D(A.ak(m==null?0:m))
m=o.h(0,"applicantName")
if(m==null)m=o.h(0,"ApplicantName")
m=J.p(m==null?"":m)
l=o.h(0,"unitName")
if(l==null)l=o.h(0,"UnitName")
l=J.p(l==null?"":l)
k=o.h(0,"referenceType")
if(k==null)k=o.h(0,"ReferenceType")
k=J.p(k==null?"PriorLandlord":k)
j=o.h(0,"contactName")
if(j==null)j=o.h(0,"ContactName")
j=J.p(j==null?"":j)
i=o.h(0,"status")
o=i==null?o.h(0,"Status"):i
o=J.p(o==null?"PendingResponse":o)
v=new C.avi(n,m,l,k,j,o)
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
p=A.af(g)
A.aB().$1("getPublicReferenceQuestionnaire error: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aSu,w)},
aSx(d,e,f,g,h,i,j,k,l,m){return C.eWA(d,e,f,g,h,i,j,k,l,m)},
eWA(d,e,f,g,h,i,a0,a1,a2,a3){var x=0,w=A.i(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aSx=A.j(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=A.bW(2,B.b.j(a0),B.ai,!1)
n=A.k(s)
m=y.w
l=y.b
r=A.K(m,l)
J.w(r,"responderName",i)
J.w(r,"paidOnTime",g)
J.w(r,"wouldRentAgain",a2)
J.w(r,"priorEvictionsCount",h)
J.w(r,"yearsKnown",a3)
J.w(r,"employmentActive",f)
if(a1!=null&&a1>0)J.w(r,"verifiedMonthlyGrossIncomeCad",a1)
if(e.length!==0)J.w(r,"comments",e)
x=7
return A.b(new A.at().a8("/api/v1/applications/reference-check/"+n,r),$async$aSx)
case 7:q=a5
if(q.b===200){r=q
r=A.V(A.U(r.e)).C(0,r.w).length!==0}else r=!1
if(r){r=q
p=B.D.N(0,A.V(A.U(r.e)).C(0,r.w),null)
if(y.B.b(p)){r=A.TD(A.bq(p,m,l))
v=r
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.af(j)
A.aB().$1("submitPublicReferenceVerification error: "+A.k(o))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aSx,w)},
avi:function avi(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
eKu(d){return new C.EQ(d,null)},
EQ:function EQ(d,e){this.c=d
this.a=e},
agZ:function agZ(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=!0
_.as=_.Q=_.z=!1
_.at=null
_.ch=_.ay=_.ax=!0
_.c=_.a=null},
dDy:function dDy(d){this.a=d},
dDw:function dDw(d){this.a=d},
dDx:function dDx(d,e){this.a=d
this.b=e},
dDz:function dDz(d){this.a=d},
dDA:function dDA(d,e){this.a=d
this.b=e},
dDM:function dDM(d){this.a=d},
dDE:function dDE(d){this.a=d},
dDF:function dDF(d){this.a=d},
dDD:function dDD(d,e){this.a=d
this.b=e},
dDG:function dDG(d){this.a=d},
dDC:function dDC(d,e){this.a=d
this.b=e},
dDH:function dDH(d){this.a=d},
dDI:function dDI(d){this.a=d},
dDJ:function dDJ(d){this.a=d},
dDB:function dDB(d,e){this.a=d
this.b=e},
dDK:function dDK(d){this.a=d},
dDL:function dDL(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[6],C)
D=c[25]
C.avi.prototype={
gbC(){return this.d}}
C.EQ.prototype={
a0(){var x=$.aq()
return new C.agZ(new A.vE(new A.at()),new A.H(B.Q,x),new A.H(B.Q,x),new A.H(new A.al("2",B.M,B.L),x),new A.H(new A.al("0",B.M,B.L),x),new A.H(B.Q,x))}}
C.agZ.prototype={
B9(){var x=this
if(x.y||x.z||x.Q||x.as)return
x.l(new C.dDy(x))},
a6(){this.aa()
this.aa4()},
u(){var x=this,w=x.e,v=w.K$=$.aq()
w.J$=0
w=x.f
w.K$=v
w.J$=0
w=x.r
w.K$=v
w.J$=0
w=x.w
w.K$=v
w.J$=0
w=x.x
w.K$=v
w.J$=0
x.ag()},
aa4(){var x=0,w=A.i(y.v),v,u=this,t,s,r
var $async$aa4=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a.c
r=B.b.j(s==null?"":s)
if(r.length===0){u.l(new C.dDw(u))
x=1
break}x=3
return A.b(C.aSu(u.d,r),$async$aa4)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dDx(u,t))
case 1:return A.f(v,w)}})
return A.h($async$aa4,w)},
YF(){var x=0,w=A.i(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$YF=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:k=u.at
if(k==null||B.b.j(u.e.a.a).length===0){x=1
break}u.l(new C.dDz(u))
t=k.a
s=B.b.j(u.e.a.a)
r=u.ax
q=u.ay
p=A.aG(B.b.j(u.w.a.a),null)
if(p==null)p=0
o=A.aG(B.b.j(u.r.a.a),null)
if(o==null)o=2
n=u.ch
m=A.c0(u.f.a.a)
x=3
return A.b(C.aSx(u.d,B.b.j(u.x.a.a),n,r,p,s,t,m,q,o),$async$YF)
case 3:l=e
if(u.c==null){x=1
break}u.l(new C.dDA(u,l))
case 1:return A.f(v,w)}})
return A.h($async$YF,w)},
O(d){var x,w,v,u,t=this,s=null,r=t.as&&!t.z&&!t.Q,q=A.cD(s,s,!0,s,s,s,s,s,s,s,D.daY,s)
if(t.y)x=B.jG
else{x=t.at
if(x==null)x=D.cLx
else if(t.Q)x=A.ay(new A.M(B.pe,A.A(A.a([D.bc1,B.H,A.c("Thank you! Your reference for "+x.c+" has been cryptographically recorded.",s,s,s,s,B.bM,B.bO,s,s),B.R,D.dmy],y.u),B.l,B.i,B.P,0,B.m),s),s,s,s,B.aP,s)
else{w=x.e
v=x.c
u=y.u
x=A.a([A.c(w.toLowerCase()==="priorlandlord"?"Prior Landlord Reference \u2014 "+v:"Employment & Income Verification \u2014 "+v,s,s,s,s,B.dP,s,s,s),B.av,A.c("Target Unit: "+x.d,s,s,s,s,B.bJ,s,s,s),B.bm,A.Y(s,B.x,!1,s,!0,B.k,s,A.Z(),t.e,s,s,s,s,s,2,D.brw,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,new C.dDE(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),B.H],u)
if(t.at.e.toLowerCase()==="priorlandlord")B.c.q(x,A.a([A.e3(s,B.Z,s,new C.dDF(t),s,s,D.dsk,t.ax),A.e3(s,B.Z,s,new C.dDG(t),s,s,D.dac,t.ay),B.R,new A.bk(A.a([A.Y(s,B.x,!1,s,!0,B.k,s,A.Z(),t.r,s,s,s,s,s,2,D.bgg,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aH,s,s,s,1,s,s,!1,"\u2022",s,new C.dDH(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),A.Y(s,B.x,!1,s,!0,B.k,s,A.Z(),t.w,s,s,s,s,s,2,D.bdG,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aH,s,s,s,1,s,s,!1,"\u2022",s,new C.dDI(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u),640,12,12,s,s)],u))
else B.c.q(x,A.a([A.e3(s,B.Z,s,new C.dDJ(t),s,s,D.dPw,t.ch),B.R,A.Y(s,B.x,!1,s,!0,B.k,s,A.Z(),t.f,s,s,s,s,s,2,D.bgW,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.am,s,s,s,1,s,s,!1,"\u2022",s,new C.dDK(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u))
x.push(B.H)
x.push(A.Y(s,B.x,!1,s,!0,B.k,s,A.Z(),t.x,s,s,s,s,s,2,D.bcT,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,3,s,s,!1,"\u2022",s,new C.dDL(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s))
x.push(B.U)
w=t.z
v=w?s:t.gbHO()
x.push(A.b_(B.Yc,s,A.c(w?"Submitting...":"Submit Verified Reference",s,s,s,s,s,s,s,s),v,s))
x=A.b9(A.ay(new A.M(B.G8,A.A(x,B.ag,B.i,B.j,0,B.m),s),s,s,s,s,s),s,B.o,B.y,s,s,B.T)}}return new A.kG(r,new C.dDM(t),s,s,A.ck(q,s,new A.cX(A.dh(x,s,s),660,s,s),s,s,s,s),s)}}
var z=a.updateTypes(["aY<~>()"])
C.dDy.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dDw.prototype={
$0(){return this.a.y=!1},
$S:0}
C.dDx.prototype={
$0(){var x=this.a,w=x.at=this.b,v=w==null
if(!v&&w.f.length!==0)x.e.sT(0,w.f)
x.Q=(v?null:w.r.toLowerCase())==="verified"
x.y=x.as=!1},
$S:0}
C.dDz.prototype={
$0(){return this.a.z=!0},
$S:0}
C.dDA.prototype={
$0(){var x,w=this.a
w.z=!1
x=this.b!=null
w.Q=x
if(x)w.as=!1},
$S:0}
C.dDM.prototype={
$0(){var x=0,w=A.i(y.e),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(t.YF(),$async$$0)
case 3:v=t.Q
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:25}
C.dDE.prototype={
$1(d){return this.a.B9()},
$S:2}
C.dDF.prototype={
$1(d){var x=this.a
x.l(new C.dDD(x,A.bF(d)))
x.B9()},
$S:3}
C.dDD.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.dDG.prototype={
$1(d){var x=this.a
x.l(new C.dDC(x,A.bF(d)))
x.B9()},
$S:3}
C.dDC.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dDH.prototype={
$1(d){return this.a.B9()},
$S:2}
C.dDI.prototype={
$1(d){return this.a.B9()},
$S:2}
C.dDJ.prototype={
$1(d){var x=this.a
x.l(new C.dDB(x,A.bF(d)))
x.B9()},
$S:3}
C.dDB.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.dDK.prototype={
$1(d){return this.a.B9()},
$S:2}
C.dDL.prototype={
$1(d){return this.a.B9()},
$S:2};(function installTearOffs(){var x=a._instance_0u
x(C.agZ.prototype,"gbHO","YF",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.avi,A.ax)
x(C.EQ,A.aA)
x(C.agZ,A.a_)
w(A.m1,[C.dDy,C.dDw,C.dDx,C.dDz,C.dDA,C.dDM,C.dDD,C.dDC,C.dDB])
w(A.iq,[C.dDE,C.dDF,C.dDG,C.dDH,C.dDI,C.dDJ,C.dDK,C.dDL])})()
A.pr(b.typeUniverse,JSON.parse('{"EQ":{"aA":[],"v":[],"F":[]},"agZ":{"a_":["EQ"],"a_.T":"EQ"}}'))
var y={u:A.aZ("a2<v>"),B:A.aZ("P<@,@>"),w:A.aZ("m"),e:A.aZ("x"),b:A.aZ("@"),n:A.aZ("mv?"),f:A.aZ("avi?"),v:A.aZ("~")};(function constants(){D.bc1=new A.y(B.di,52,B.ah,null,null)
D.bcT=new A.B(null,null,null,"Additional Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bdG=new A.B(null,null,null,"LTB/RTB Eviction Filings",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bgg=new A.B(null,null,null,"Years of Tenancy",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bgW=new A.B(null,null,null,"Verified Monthly Gross Income (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.brw=new A.B(null,null,null,"Your Full Name & Title",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.dRb=new A.d("This reference verification link is invalid or has expired.",null,null,B.bO,null,null,null,null,null,null,null)
D.cLx=new A.M(B.aP,D.dRb,null)
D.dac=new A.d("Would you rent to this resident again?",null,null,null,null,null,null,null,null,null,null)
D.daY=new A.d("Canadian Tenancy & Employment Reference Verification",null,null,null,null,null,null,null,null,null,null)
D.dmy=new A.d("Handled in accordance with Canadian PIPEDA privacy standards.",null,B.b3,null,null,null,null,null,null,null,null)
D.dsk=new A.d("Did the applicant pay rent on time and in full?",null,null,null,null,null,null,null,null,null,null)
D.dPw=new A.d("Is the applicant currently employed in good standing?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["31wF9+K5LmERCmcy2UFURqzJDps="]=a.current})($__dart_deferred_initializers__);