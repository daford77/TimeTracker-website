((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aSF(d,e){return C.f5d(d,e)},
f5d(d,e){var x=0,w=A.i(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSF=A.j(function(f,a0){if(f===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
s=A.bZ(2,B.b.j(e),B.aj,!1)
x=7
return A.b(new A.aq().a8(0,"/api/v1/applications/reference-check/"+A.k(s)),$async$aSF)
case 7:r=a0
if(r.b===200){o=r
o=A.S(A.R(o.e)).C(0,o.w).length!==0}else o=!1
if(o){o=r
q=B.D.M(0,A.S(A.R(o.e)).C(0,o.w),null)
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
v=new C.avq(n,m,l,k,j,o)
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
p=A.af(g)
A.aA().$1("getPublicReferenceQuestionnaire error: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aSF,w)},
aSI(d,e,f,g,h,i,j,k,l,m){return C.f5g(d,e,f,g,h,i,j,k,l,m)},
f5g(d,e,f,g,h,i,a0,a1,a2,a3){var x=0,w=A.i(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aSI=A.j(function(a4,a5){if(a4===1){t.push(a5)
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
return A.b(new A.aq().a9("/api/v1/applications/reference-check/"+n,r),$async$aSI)
case 7:q=a5
if(q.b===200){r=q
r=A.S(A.R(r.e)).C(0,r.w).length!==0}else r=!1
if(r){r=q
p=B.D.M(0,A.S(A.R(r.e)).C(0,r.w),null)
if(y.B.b(p)){r=A.TM(A.bp(p,m,l))
v=r
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.af(j)
A.aA().$1("submitPublicReferenceVerification error: "+A.k(o))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aSI,w)},
avq:function avq(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
eU9(d){return new C.F0(d,null)},
F0:function F0(d,e){this.c=d
this.a=e},
ahc:function ahc(d,e,f,g,h,i){var _=this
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
dKk:function dKk(d){this.a=d},
dKi:function dKi(d){this.a=d},
dKj:function dKj(d,e){this.a=d
this.b=e},
dKl:function dKl(d){this.a=d},
dKm:function dKm(d,e){this.a=d
this.b=e},
dKy:function dKy(d){this.a=d},
dKq:function dKq(d){this.a=d},
dKr:function dKr(d){this.a=d},
dKp:function dKp(d,e){this.a=d
this.b=e},
dKs:function dKs(d){this.a=d},
dKo:function dKo(d,e){this.a=d
this.b=e},
dKt:function dKt(d){this.a=d},
dKu:function dKu(d){this.a=d},
dKv:function dKv(d){this.a=d},
dKn:function dKn(d,e){this.a=d
this.b=e},
dKw:function dKw(d){this.a=d},
dKx:function dKx(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[6],C)
D=c[25]
C.avq.prototype={
gbA(){return this.d}}
C.F0.prototype={
a0(){var x=$.ar()
return new C.ahc(new A.vR(new A.aq()),new A.E(B.N,x),new A.E(B.N,x),new A.E(new A.am("2",B.Q,B.P),x),new A.E(new A.am("0",B.Q,B.P),x),new A.E(B.N,x))}}
C.ahc.prototype={
BC(){var x=this
if(x.y||x.z||x.Q||x.as)return
x.l(new C.dKk(x))},
a6(){this.aa()
this.abC()},
u(){var x=this,w=x.e,v=w.L$=$.ar()
w.J$=0
w=x.f
w.L$=v
w.J$=0
w=x.r
w.L$=v
w.J$=0
w=x.w
w.L$=v
w.J$=0
w=x.x
w.L$=v
w.J$=0
x.ag()},
abC(){var x=0,w=A.i(y.v),v,u=this,t,s,r
var $async$abC=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a.c
r=B.b.j(s==null?"":s)
if(r.length===0){u.l(new C.dKi(u))
x=1
break}x=3
return A.b(C.aSF(u.d,r),$async$abC)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dKj(u,t))
case 1:return A.f(v,w)}})
return A.h($async$abC,w)},
ZS(){var x=0,w=A.i(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$ZS=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:k=u.at
if(k==null||B.b.j(u.e.a.a).length===0){x=1
break}u.l(new C.dKl(u))
t=k.a
s=B.b.j(u.e.a.a)
r=u.ax
q=u.ay
p=A.aH(B.b.j(u.w.a.a),null)
if(p==null)p=0
o=A.aH(B.b.j(u.r.a.a),null)
if(o==null)o=2
n=u.ch
m=A.bi(u.f.a.a)
x=3
return A.b(C.aSI(u.d,B.b.j(u.x.a.a),n,r,p,s,t,m,q,o),$async$ZS)
case 3:l=e
if(u.c==null){x=1
break}u.l(new C.dKm(u,l))
case 1:return A.f(v,w)}})
return A.h($async$ZS,w)},
P(d){var x,w,v,u,t=this,s=null,r=t.as&&!t.z&&!t.Q,q=A.cB(s,s,!0,s,s,s,s,s,s,s,D.dcZ,s)
if(t.y)x=B.kQ
else{x=t.at
if(x==null)x=D.cMI
else if(t.Q)x=A.ax(new A.M(B.pp,A.A(A.a([D.bcr,B.H,A.c("Thank you! Your reference for "+x.c+" has been cryptographically recorded.",s,s,s,s,B.bP,B.bx,s,s),B.R,D.doV],y.u),B.m,B.i,B.L,0,B.l),s),s,s,s,B.aH,s)
else{w=x.e
v=x.c
u=y.u
x=A.a([A.c(w.toLowerCase()==="priorlandlord"?"Prior Landlord Reference \u2014 "+v:"Employment & Income Verification \u2014 "+v,s,s,s,s,B.dV,s,s,s),B.as,A.c("Target Unit: "+x.d,s,s,s,s,B.bJ,s,s,s),B.bu,A.Y(s,B.w,!1,s,!0,B.k,s,A.Z(),t.e,s,s,s,s,s,2,D.bs9,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,new C.dKq(t),s,s,s,!1,s,s,!1,s,!0,s,B.z,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),B.H],u)
if(t.at.e.toLowerCase()==="priorlandlord")B.c.q(x,A.a([A.dH(s,B.Z,s,s,new C.dKr(t),s,s,s,s,D.dv7,t.ax),A.dH(s,B.Z,s,s,new C.dKs(t),s,s,s,s,D.dcd,t.ay),B.R,new A.b6(A.a([A.Y(s,B.w,!1,s,!0,B.k,s,A.Z(),t.r,s,s,s,s,s,2,D.bgV,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aK,s,s,s,1,s,s,!1,"\u2022",s,new C.dKt(t),s,s,s,!1,s,s,!1,s,!0,s,B.z,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s),A.Y(s,B.w,!1,s,!0,B.k,s,A.Z(),t.w,s,s,s,s,s,2,D.be3,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.aK,s,s,s,1,s,s,!1,"\u2022",s,new C.dKu(t),s,s,s,!1,s,s,!1,s,!0,s,B.z,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u),640,12,12,s,s)],u))
else B.c.q(x,A.a([A.dH(s,B.Z,s,s,new C.dKv(t),s,s,s,s,D.dT8,t.ch),B.R,A.Y(s,B.w,!1,s,!0,B.k,s,A.Z(),t.f,s,s,s,s,s,2,D.bhy,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,B.ai,s,s,s,1,s,s,!1,"\u2022",s,new C.dKw(t),s,s,s,!1,s,s,!1,s,!0,s,B.z,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s)],u))
x.push(B.H)
x.push(A.Y(s,B.w,!1,s,!0,B.k,s,A.Z(),t.x,s,s,s,s,s,2,D.bdh,B.o,!0,s,!0,s,!1,s,B.B,s,s,s,s,s,s,s,s,3,s,s,!1,"\u2022",s,new C.dKx(t),s,s,s,!1,s,s,!1,s,!0,s,B.z,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.C,s,s,s,s))
x.push(B.U)
w=t.z
v=w?s:t.gbLr()
x.push(A.aX(B.Jm,s,A.c(w?"Submitting...":"Submit Verified Reference",s,s,s,s,s,s,s,s),v,s))
x=A.bb(A.ax(new A.M(B.Gr,A.A(x,B.ae,B.i,B.j,0,B.l),s),s,s,s,s,s),s,B.o,B.z,s,s,B.T)}}return new A.jJ(r,new C.dKy(t),s,s,A.cd(q,s,new A.cl(A.dh(x,s,s),660,s,s),s,s,s,s),s)}}
var z=a.updateTypes(["b1<~>()"])
C.dKk.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dKi.prototype={
$0(){return this.a.y=!1},
$S:0}
C.dKj.prototype={
$0(){var x=this.a,w=x.at=this.b,v=w==null
if(!v&&w.f.length!==0)x.e.sT(0,w.f)
x.Q=(v?null:w.r.toLowerCase())==="verified"
x.y=x.as=!1},
$S:0}
C.dKl.prototype={
$0(){return this.a.z=!0},
$S:0}
C.dKm.prototype={
$0(){var x,w=this.a
w.z=!1
x=this.b!=null
w.Q=x
if(x)w.as=!1},
$S:0}
C.dKy.prototype={
$0(){var x=0,w=A.i(y.e),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(t.ZS(),$async$$0)
case 3:v=t.Q
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:22}
C.dKq.prototype={
$1(d){return this.a.BC()},
$S:2}
C.dKr.prototype={
$1(d){var x=this.a
x.l(new C.dKp(x,A.bE(d)))
x.BC()},
$S:3}
C.dKp.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.dKs.prototype={
$1(d){var x=this.a
x.l(new C.dKo(x,A.bE(d)))
x.BC()},
$S:3}
C.dKo.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dKt.prototype={
$1(d){return this.a.BC()},
$S:2}
C.dKu.prototype={
$1(d){return this.a.BC()},
$S:2}
C.dKv.prototype={
$1(d){var x=this.a
x.l(new C.dKn(x,A.bE(d)))
x.BC()},
$S:3}
C.dKn.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.dKw.prototype={
$1(d){return this.a.BC()},
$S:2}
C.dKx.prototype={
$1(d){return this.a.BC()},
$S:2};(function installTearOffs(){var x=a._instance_0u
x(C.ahc.prototype,"gbLr","ZS",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.avq,A.ay)
x(C.F0,A.aB)
x(C.ahc,A.a_)
w(A.ma,[C.dKk,C.dKi,C.dKj,C.dKl,C.dKm,C.dKy,C.dKp,C.dKo,C.dKn])
w(A.iv,[C.dKq,C.dKr,C.dKs,C.dKt,C.dKu,C.dKv,C.dKw,C.dKx])})()
A.pC(b.typeUniverse,JSON.parse('{"F0":{"aB":[],"w":[],"G":[]},"ahc":{"a_":["F0"],"a_.T":"F0"}}'))
var y={u:A.b2("a3<w>"),B:A.b2("P<@,@>"),w:A.b2("m"),e:A.b2("x"),b:A.b2("@"),n:A.b2("mF?"),f:A.b2("avq?"),v:A.b2("~")};(function constants(){D.bcr=new A.z(B.dn,52,B.ak,null,null)
D.bdh=new A.B(null,null,null,"Additional Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.be3=new A.B(null,null,null,"LTB/RTB Eviction Filings",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bgV=new A.B(null,null,null,"Years of Tenancy",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhy=new A.B(null,null,null,"Verified Monthly Gross Income (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bs9=new A.B(null,null,null,"Your Full Name & Title",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dUX=new A.d("This reference verification link is invalid or has expired.",null,null,B.bx,null,null,null,null,null,null,null)
D.cMI=new A.M(B.aH,D.dUX,null)
D.dcd=new A.d("Would you rent to this resident again?",null,null,null,null,null,null,null,null,null,null)
D.dcZ=new A.d("Canadian Tenancy & Employment Reference Verification",null,null,null,null,null,null,null,null,null,null)
D.doV=new A.d("Handled in accordance with Canadian PIPEDA privacy standards.",null,B.b3,null,null,null,null,null,null,null,null)
D.dv7=new A.d("Did the applicant pay rent on time and in full?",null,null,null,null,null,null,null,null,null,null)
D.dT8=new A.d("Is the applicant currently employed in good standing?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["tXpp1wNbmwP29BQj2O9fHv/fBQk="]=a.current})($__dart_deferred_initializers__);