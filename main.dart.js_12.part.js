((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aTd(d,e){return C.f7J(d,e)},
f7J(d,e){var x=0,w=A.j(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aTd=A.e(function(f,a0){if(f===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
s=A.bZ(2,B.b.j(e),B.aj,!1)
x=7
return A.b(new A.ar().a9(0,"/api/v1/applications/reference-check/"+A.k(s)),$async$aTd)
case 7:r=a0
if(r.b===200){o=r
o=A.R(A.Q(o.e)).C(0,o.w).length!==0}else o=!1
if(o){o=r
q=B.D.M(0,A.R(A.Q(o.e)).C(0,o.w),null)
if(y.B.b(q)){o=A.bp(q,y.w,y.b)
n=o.h(0,"token")
if(n==null)n=o.h(0,"Token")
n=J.p(n==null?"":n)
m=o.h(0,"applicationId")
if(m==null)m=o.h(0,"ApplicationId")
B.e.D(A.aj(m==null?0:m))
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
v=new C.aw_(n,m,l,k,j,o)
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
p=A.ae(g)
A.az().$1("getPublicReferenceQuestionnaire error: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aTd,w)},
aTg(d,e,f,g,h,i,j,k,l,m){return C.f7M(d,e,f,g,h,i,j,k,l,m)},
f7M(d,e,f,g,h,i,a0,a1,a2,a3){var x=0,w=A.j(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aTg=A.e(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=A.bZ(2,B.b.j(a0),B.aj,!1)
n=A.k(s)
m=y.w
l=y.b
r=A.J(m,l)
J.v(r,"responderName",i)
J.v(r,"paidOnTime",g)
J.v(r,"wouldRentAgain",a2)
J.v(r,"priorEvictionsCount",h)
J.v(r,"yearsKnown",a3)
J.v(r,"employmentActive",f)
if(a1!=null&&a1>0)J.v(r,"verifiedMonthlyGrossIncomeCad",a1)
if(e.length!==0)J.v(r,"comments",e)
x=7
return A.b(new A.ar().a8("/api/v1/applications/reference-check/"+n,r),$async$aTg)
case 7:q=a5
if(q.b===200){r=q
r=A.R(A.Q(r.e)).C(0,r.w).length!==0}else r=!1
if(r){r=q
p=B.D.M(0,A.R(A.Q(r.e)).C(0,r.w),null)
if(y.B.b(p)){r=A.U8(A.bp(p,m,l))
v=r
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.ae(j)
A.az().$1("submitPublicReferenceVerification error: "+A.k(o))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aTg,w)},
aw_:function aw_(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
eWw(d){return new C.F9(d,null)},
F9:function F9(d,e){this.c=d
this.a=e},
ahD:function ahD(d,e,f,g,h,i){var _=this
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
dLW:function dLW(d){this.a=d},
dLU:function dLU(d){this.a=d},
dLV:function dLV(d,e){this.a=d
this.b=e},
dLX:function dLX(d){this.a=d},
dLY:function dLY(d,e){this.a=d
this.b=e},
dM9:function dM9(d){this.a=d},
dM1:function dM1(d){this.a=d},
dM2:function dM2(d){this.a=d},
dM0:function dM0(d,e){this.a=d
this.b=e},
dM3:function dM3(d){this.a=d},
dM_:function dM_(d,e){this.a=d
this.b=e},
dM4:function dM4(d){this.a=d},
dM5:function dM5(d){this.a=d},
dM6:function dM6(d){this.a=d},
dLZ:function dLZ(d,e){this.a=d
this.b=e},
dM7:function dM7(d){this.a=d},
dM8:function dM8(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[6],C)
D=c[26]
C.aw_.prototype={
gbB(){return this.d}}
C.F9.prototype={
a_(){var x=$.aq()
return new C.ahD(new A.vZ(new A.ar()),new A.E(B.N,x),new A.E(B.N,x),new A.E(new A.am("2",B.Q,B.P),x),new A.E(new A.am("0",B.Q,B.P),x),new A.E(B.N,x))}}
C.ahD.prototype={
BM(){var x=this
if(x.y||x.z||x.Q||x.as)return
x.l(new C.dLW(x))},
a6(){this.aa()
this.abX()},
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
x.af()},
abX(){var x=0,w=A.j(y.v),v,u=this,t,s,r
var $async$abX=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a.c
r=B.b.j(s==null?"":s)
if(r.length===0){u.l(new C.dLU(u))
x=1
break}x=3
return A.b(C.aTd(u.d,r),$async$abX)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dLV(u,t))
case 1:return A.h(v,w)}})
return A.i($async$abX,w)},
a_2(){var x=0,w=A.j(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$a_2=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:k=u.at
if(k==null||B.b.j(u.e.a.a).length===0){x=1
break}u.l(new C.dLX(u))
t=k.a
s=B.b.j(u.e.a.a)
r=u.ax
q=u.ay
p=A.aH(B.b.j(u.w.a.a),null)
if(p==null)p=0
o=A.aH(B.b.j(u.r.a.a),null)
if(o==null)o=2
n=u.ch
m=A.bk(u.f.a.a)
x=3
return A.b(C.aTg(u.d,B.b.j(u.x.a.a),n,r,p,s,t,m,q,o),$async$a_2)
case 3:l=e
if(u.c==null){x=1
break}u.l(new C.dLY(u,l))
case 1:return A.h(v,w)}})
return A.i($async$a_2,w)},
P(d){var x,w,v,u,t=this,s=null,r=t.as&&!t.z&&!t.Q,q=A.cA(s,s,!0,s,s,s,s,s,s,s,D.ddj,s)
if(t.y)x=B.kR
else{x=t.at
if(x==null)x=D.cN2
else if(t.Q)x=A.ay(new A.M(B.pr,A.A(A.a([D.bcA,B.G,A.c("Thank you! Your reference for "+x.c+" has been cryptographically recorded.",s,s,s,s,B.bO,B.bu,s,s),B.R,D.dpf],y.u),B.m,B.i,B.L,0,B.l),s),s,s,s,B.aH,s)
else{w=x.e
v=x.c
u=y.u
x=A.a([A.c(w.toLowerCase()==="priorlandlord"?"Prior Landlord Reference \u2014 "+v:"Employment & Income Verification \u2014 "+v,s,s,s,s,B.dV,s,s,s),B.as,A.c("Target Unit: "+x.d,s,s,s,s,B.bI,s,s,s),B.bt,A.Y(s,B.v,!1,s,!0,B.k,s,A.Z(),t.e,s,s,s,s,s,2,D.bsq,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,new C.dM1(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),B.G],u)
if(t.at.e.toLowerCase()==="priorlandlord")B.c.q(x,A.a([A.dG(s,B.Y,s,s,new C.dM2(t),s,s,s,s,D.dvu,t.ax),A.dG(s,B.Y,s,s,new C.dM3(t),s,s,s,s,D.dcy,t.ay),B.R,new A.b6(A.a([A.Y(s,B.v,!1,s,!0,B.k,s,A.Z(),t.r,s,s,s,s,s,2,D.bh5,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aI,s,s,s,1,s,s,!1,"\u2022",s,new C.dM4(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),A.Y(s,B.v,!1,s,!0,B.k,s,A.Z(),t.w,s,s,s,s,s,2,D.bee,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aI,s,s,s,1,s,s,!1,"\u2022",s,new C.dM5(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u),640,12,12,s,s)],u))
else B.c.q(x,A.a([A.dG(s,B.Y,s,s,new C.dM6(t),s,s,s,s,D.dTy,t.ch),B.R,A.Y(s,B.v,!1,s,!0,B.k,s,A.Z(),t.f,s,s,s,s,s,2,D.bhJ,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.ai,s,s,s,1,s,s,!1,"\u2022",s,new C.dM7(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u))
x.push(B.G)
x.push(A.Y(s,B.v,!1,s,!0,B.k,s,A.Z(),t.x,s,s,s,s,s,2,D.bdr,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,3,s,s,!1,"\u2022",s,new C.dM8(t),s,s,s,!1,s,s,!1,s,!0,s,B.y,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s))
x.push(B.U)
w=t.z
v=w?s:t.gbMd()
x.push(A.aX(B.Jq,s,A.c(w?"Submitting...":"Submit Verified Reference",s,s,s,s,s,s,s,s),v,s))
x=A.bb(A.ay(new A.M(B.Gv,A.A(x,B.ad,B.i,B.j,0,B.l),s),s,s,s,s,s),s,B.o,B.y,s,s,B.T)}}return new A.jN(r,new C.dM9(t),s,s,A.cd(q,s,new A.cm(A.dh(x,s,s),660,s,s),s,s,s,s),s)}}
var z=a.updateTypes(["b0<~>()"])
C.dLW.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dLU.prototype={
$0(){return this.a.y=!1},
$S:0}
C.dLV.prototype={
$0(){var x=this.a,w=x.at=this.b,v=w==null
if(!v&&w.f.length!==0)x.e.sT(0,w.f)
x.Q=(v?null:w.r.toLowerCase())==="verified"
x.y=x.as=!1},
$S:0}
C.dLX.prototype={
$0(){return this.a.z=!0},
$S:0}
C.dLY.prototype={
$0(){var x,w=this.a
w.z=!1
x=this.b!=null
w.Q=x
if(x)w.as=!1},
$S:0}
C.dM9.prototype={
$0(){var x=0,w=A.j(y.e),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(t.a_2(),$async$$0)
case 3:v=t.Q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:24}
C.dM1.prototype={
$1(d){return this.a.BM()},
$S:2}
C.dM2.prototype={
$1(d){var x=this.a
x.l(new C.dM0(x,A.bE(d)))
x.BM()},
$S:3}
C.dM0.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.dM3.prototype={
$1(d){var x=this.a
x.l(new C.dM_(x,A.bE(d)))
x.BM()},
$S:3}
C.dM_.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dM4.prototype={
$1(d){return this.a.BM()},
$S:2}
C.dM5.prototype={
$1(d){return this.a.BM()},
$S:2}
C.dM6.prototype={
$1(d){var x=this.a
x.l(new C.dLZ(x,A.bE(d)))
x.BM()},
$S:3}
C.dLZ.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.dM7.prototype={
$1(d){return this.a.BM()},
$S:2}
C.dM8.prototype={
$1(d){return this.a.BM()},
$S:2};(function installTearOffs(){var x=a._instance_0u
x(C.ahD.prototype,"gbMd","a_2",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.aw_,A.aw)
x(C.F9,A.aB)
x(C.ahD,A.a_)
w(A.lN,[C.dLW,C.dLU,C.dLV,C.dLX,C.dLY,C.dM9,C.dM0,C.dM_,C.dLZ])
w(A.ix,[C.dM1,C.dM2,C.dM3,C.dM4,C.dM5,C.dM6,C.dM7,C.dM8])})()
A.oO(b.typeUniverse,JSON.parse('{"F9":{"aB":[],"w":[],"G":[]},"ahD":{"a_":["F9"],"a_.T":"F9"}}'))
var y={u:A.b2("a3<w>"),B:A.b2("P<@,@>"),w:A.b2("m"),e:A.b2("x"),b:A.b2("@"),n:A.b2("mM?"),f:A.b2("aw_?"),v:A.b2("~")};(function constants(){D.bcA=new A.z(B.dn,52,B.ak,null,null)
D.bdr=new A.B(null,null,null,"Additional Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bee=new A.B(null,null,null,"LTB/RTB Eviction Filings",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bh5=new A.B(null,null,null,"Years of Tenancy",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhJ=new A.B(null,null,null,"Verified Monthly Gross Income (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bsq=new A.B(null,null,null,"Your Full Name & Title",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dVm=new A.d("This reference verification link is invalid or has expired.",null,null,B.bu,null,null,null,null,null,null,null)
D.cN2=new A.M(B.aH,D.dVm,null)
D.dcy=new A.d("Would you rent to this resident again?",null,null,null,null,null,null,null,null,null,null)
D.ddj=new A.d("Canadian Tenancy & Employment Reference Verification",null,null,null,null,null,null,null,null,null,null)
D.dpf=new A.d("Handled in accordance with Canadian PIPEDA privacy standards.",null,B.b3,null,null,null,null,null,null,null,null)
D.dvu=new A.d("Did the applicant pay rent on time and in full?",null,null,null,null,null,null,null,null,null,null)
D.dTy=new A.d("Is the applicant currently employed in good standing?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["3fpzWT7nRaXZhewvUxSOJrc82X4="]=a.current})($__dart_deferred_initializers__);