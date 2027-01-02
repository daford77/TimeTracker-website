((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aZR(d,e){return C.fFW(d,e)},
fFW(d,e){var x=0,w=A.j(y.f),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aZR=A.e(function(f,a0){if(f===1){t.push(a0)
x=u}for(;;)switch(x){case 0:u=4
s=A.bQ(2,B.b.j(e),B.ac,!1)
x=7
return A.b(new A.aq().a7(0,"/api/v1/applications/reference-check/"+A.k(s)),$async$aZR)
case 7:r=a0
if(r.b===200){o=r
o=A.M(A.L(o.e)).v(0,o.w).length!==0}else o=!1
if(o){o=r
q=B.A.J(0,A.M(A.L(o.e)).v(0,o.w),null)
if(y.B.b(q)){o=A.aY(q,y.w,y.b)
n=o.h(0,"token")
if(n==null)n=o.h(0,"Token")
n=J.o(n==null?"":n)
m=o.h(0,"applicationId")
if(m==null)m=o.h(0,"ApplicationId")
B.d.A(A.ag(m==null?0:m))
m=o.h(0,"applicantName")
if(m==null)m=o.h(0,"ApplicantName")
m=J.o(m==null?"":m)
l=o.h(0,"unitName")
if(l==null)l=o.h(0,"UnitName")
l=J.o(l==null?"":l)
k=o.h(0,"referenceType")
if(k==null)k=o.h(0,"ReferenceType")
k=J.o(k==null?"PriorLandlord":k)
j=o.h(0,"contactName")
if(j==null)j=o.h(0,"ContactName")
j=J.o(j==null?"":j)
i=o.h(0,"status")
o=i==null?o.h(0,"Status"):i
o=J.o(o==null?"PendingResponse":o)
v=new C.aAG(n,m,l,k,j,o)
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
p=A.aa(g)
A.ay().$1("getPublicReferenceQuestionnaire error: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aZR,w)},
aZU(d,e,f,g,h,i,j,k,l,m){return C.fG_(d,e,f,g,h,i,j,k,l,m)},
fG_(d,e,f,g,h,i,a0,a1,a2,a3){var x=0,w=A.j(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aZU=A.e(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:u=4
s=A.bQ(2,B.b.j(a0),B.ac,!1)
n=A.k(s)
m=y.w
l=y.b
r=A.C(m,l)
J.u(r,"responderName",i)
J.u(r,"paidOnTime",g)
J.u(r,"wouldRentAgain",a2)
J.u(r,"priorEvictionsCount",h)
J.u(r,"yearsKnown",a3)
J.u(r,"employmentActive",f)
if(a1!=null&&a1>0)J.u(r,"verifiedMonthlyGrossIncomeCad",a1)
if(e.length!==0)J.u(r,"comments",e)
x=7
return A.b(new A.aq().a4("/api/v1/applications/reference-check/"+n,r),$async$aZU)
case 7:q=a5
if(q.b===200){r=q
r=A.M(A.L(r.e)).v(0,r.w).length!==0}else r=!1
if(r){r=q
p=B.A.J(0,A.M(A.L(r.e)).v(0,r.w),null)
if(y.B.b(p)){r=A.X6(A.aY(p,m,l))
v=r
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
o=A.aa(j)
A.ay().$1("submitPublicReferenceVerification error: "+A.k(o))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aZU,w)},
aAG:function aAG(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
fsK(d){return new C.H5(d,null)},
H5:function H5(d,e){this.c=d
this.a=e},
alG:function alG(d,e,f,g,h,i){var _=this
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
e8Z:function e8Z(d){this.a=d},
e8X:function e8X(d){this.a=d},
e8Y:function e8Y(d,e){this.a=d
this.b=e},
e9_:function e9_(d){this.a=d},
e90:function e90(d,e){this.a=d
this.b=e},
e9c:function e9c(d){this.a=d},
e94:function e94(d){this.a=d},
e95:function e95(d){this.a=d},
e93:function e93(d,e){this.a=d
this.b=e},
e96:function e96(d){this.a=d},
e92:function e92(d,e){this.a=d
this.b=e},
e97:function e97(d){this.a=d},
e98:function e98(d){this.a=d},
e99:function e99(d){this.a=d},
e91:function e91(d,e){this.a=d
this.b=e},
e9a:function e9a(d){this.a=d},
e9b:function e9b(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[6],C)
D=c[30]
C.aAG.prototype={
gbF(){return this.d},
gaW(d){return this.r}}
C.H5.prototype={
a0(){var x=$.ar()
return new C.alG(new A.vv(new A.aq()),new A.H(B.M,x),new A.H(B.M,x),new A.H(new A.as("2",B.R,B.P),x),new A.H(new A.as("0",B.R,B.P),x),new A.H(B.M,x))}}
C.alG.prototype={
DU(){var x=this
if(x.y||x.z||x.Q||x.as)return
x.l(new C.e8Z(x))},
a9(){this.ac()
this.ahV()},
B(){var x=this,w=x.e,v=w.K$=$.ar()
w.I$=0
w=x.f
w.K$=v
w.I$=0
w=x.r
w.K$=v
w.I$=0
w=x.w
w.K$=v
w.I$=0
w=x.x
w.K$=v
w.I$=0
x.af()},
ahV(){var x=0,w=A.j(y.v),v,u=this,t,s,r
var $async$ahV=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a.c
r=B.b.j(s==null?"":s)
if(r.length===0){u.l(new C.e8X(u))
x=1
break}x=3
return A.b(C.aZR(u.d,r),$async$ahV)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.e8Y(u,t))
case 1:return A.h(v,w)}})
return A.i($async$ahV,w)},
a3n(){var x=0,w=A.j(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$a3n=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:k=u.at
if(k==null||B.b.j(u.e.a.a).length===0){x=1
break}u.l(new C.e9_(u))
t=k.a
s=B.b.j(u.e.a.a)
r=u.ax
q=u.ay
p=A.aF(B.b.j(u.w.a.a),null)
if(p==null)p=0
o=A.aF(B.b.j(u.r.a.a),null)
if(o==null)o=2
n=u.ch
m=A.bq(u.f.a.a)
x=3
return A.b(C.aZU(u.d,B.b.j(u.x.a.a),n,r,p,s,t,m,q,o),$async$a3n)
case 3:l=e
if(u.c==null){x=1
break}u.l(new C.e90(u,l))
case 1:return A.h(v,w)}})
return A.i($async$a3n,w)},
P(d){var x,w,v,u,t=this,s=null,r=t.as&&!t.z&&!t.Q
if(t.y)x=B.mz
else{x=t.at
if(x==null)x=D.cVE
else if(t.Q)x=A.av(new A.P(B.of,A.z(A.a([D.bhS,B.H,A.c("Thank you! Your reference for "+x.c+" has been cryptographically recorded.",s,s,s,s,B.bT,B.bh,s,s),B.Q,D.dCr],y.u),B.m,B.h,B.J,0,B.l),s),s,s,s,s,B.aJ,s)
else{w=x.e
v=x.c
u=y.u
x=A.a([A.c(w.toLowerCase()==="priorlandlord"?"Prior Landlord Reference \u2014 "+v:"Employment & Income Verification \u2014 "+v,s,s,s,s,B.ek,s,s,s),B.ar,A.c("Target Unit: "+x.d,s,s,s,s,B.bG,s,s,s),B.bo,A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),t.e,s,s,s,s,s,2,D.bx6,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,new C.e94(t),s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s),B.H],u)
if(t.at.e.toLowerCase()==="priorlandlord")B.c.q(x,A.a([A.dK(s,B.X,s,s,new C.e95(t),s,s,s,s,D.dJc,t.ax),A.dK(s,B.X,s,s,new C.e96(t),s,s,s,s,D.doL,t.ay),B.Q,new A.ba(A.a([A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),t.r,s,s,s,s,s,2,D.bma,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,B.aN,s,s,s,1,s,s,!1,"\u2022",s,new C.e97(t),s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s),A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),t.w,s,s,s,s,s,2,D.bjm,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,B.aN,s,s,s,1,s,s,!1,"\u2022",s,new C.e98(t),s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s)],u),640,12,12,s,s)],u))
else B.c.q(x,A.a([A.dK(s,B.X,s,s,new C.e99(t),s,s,s,s,D.e7l,t.ch),B.Q,A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),t.f,s,s,s,s,s,2,D.bmK,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,B.ah,s,s,s,1,s,s,!1,"\u2022",s,new C.e9a(t),s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s)],u))
x.push(B.H)
x.push(A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),t.x,s,s,s,s,s,2,D.biH,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,s,s,s,s,3,s,s,!1,"\u2022",s,new C.e9b(t),s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s))
x.push(B.Z)
w=t.z
v=w?s:t.gbXG()
x.push(A.aV(B.B7,s,A.c(w?"Submitting...":"Submit Verified Reference",s,s,s,s,s,s,s,s),v,s))
x=A.b9(A.av(new A.P(B.IB,A.z(x,B.a8,B.h,B.j,0,B.l),s),s,s,s,s,s,s),s,B.n,B.x,s,s,s,B.U)}}return new A.kl(r,new C.e9c(t),s,s,A.kH(D.cYE,s,new A.c9(A.du(x,s,s),660,s,s),s,s,s,s,s,s,!0),s)}}
var z=a.updateTypes(["aZ<~>()"])
C.e8Z.prototype={
$0(){return this.a.as=!0},
$S:0}
C.e8X.prototype={
$0(){return this.a.y=!1},
$S:0}
C.e8Y.prototype={
$0(){var x=this.a,w=x.at=this.b,v=w==null
if(!v&&w.f.length!==0)x.e.sT(0,w.f)
x.Q=(v?null:w.r.toLowerCase())==="verified"
x.y=x.as=!1},
$S:0}
C.e9_.prototype={
$0(){return this.a.z=!0},
$S:0}
C.e90.prototype={
$0(){var x,w=this.a
w.z=!1
x=this.b!=null
w.Q=x
if(x)w.as=!1},
$S:0}
C.e9c.prototype={
$0(){var x=0,w=A.j(y.e),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(t.a3n(),$async$$0)
case 3:v=t.Q
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:26}
C.e94.prototype={
$1(d){return this.a.DU()},
$S:2}
C.e95.prototype={
$1(d){var x=this.a
x.l(new C.e93(x,A.bH(d)))
x.DU()},
$S:3}
C.e93.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.e96.prototype={
$1(d){var x=this.a
x.l(new C.e92(x,A.bH(d)))
x.DU()},
$S:3}
C.e92.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.e97.prototype={
$1(d){return this.a.DU()},
$S:2}
C.e98.prototype={
$1(d){return this.a.DU()},
$S:2}
C.e99.prototype={
$1(d){var x=this.a
x.l(new C.e91(x,A.bH(d)))
x.DU()},
$S:3}
C.e91.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.e9a.prototype={
$1(d){return this.a.DU()},
$S:2}
C.e9b.prototype={
$1(d){return this.a.DU()},
$S:2};(function installTearOffs(){var x=a._instance_0u
x(C.alG.prototype,"gbXG","a3n",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.aAG,A.aC)
x(C.H5,A.aA)
x(C.alG,A.a0)
w(A.lC,[C.e8Z,C.e8X,C.e8Y,C.e9_,C.e90,C.e9c,C.e93,C.e92,C.e91])
w(A.iQ,[C.e94,C.e95,C.e96,C.e97,C.e98,C.e99,C.e9a,C.e9b])})()
A.o0(b.typeUniverse,JSON.parse('{"H5":{"aA":[],"x":[],"I":[]},"alG":{"a0":["H5"],"a0.T":"H5"}}'))
var y={u:A.b2("a5<x>"),B:A.b2("Q<@,@>"),w:A.b2("m"),e:A.b2("w"),b:A.b2("@"),n:A.b2("mu?"),f:A.b2("aAG?"),v:A.b2("~")};(function constants(){D.bhS=new A.A(B.d5,52,B.au,null,null)
D.biH=new A.J(null,null,null,"Additional Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bjm=new A.J(null,null,null,"LTB/RTB Eviction Filings",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bma=new A.J(null,null,null,"Years of Tenancy",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmK=new A.J(null,null,null,"Verified Monthly Gross Income (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bx6=new A.J(null,null,null,"Your Full Name & Title",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.e9g=new A.d("This reference verification link is invalid or has expired.",null,null,B.bh,null,null,null,null,null,null,null)
D.cVE=new A.P(B.aJ,D.e9g,null)
D.cYE=new A.Af("Canadian Tenancy & Employment Reference Verification","PIPEDA-Compliant Confidential Reference Portal",B.dI,B.ax,null,null)
D.doL=new A.d("Would you rent to this resident again?",null,null,null,null,null,null,null,null,null,null)
D.dCr=new A.d("Handled in accordance with Canadian PIPEDA privacy standards.",null,B.b5,null,null,null,null,null,null,null,null)
D.dJc=new A.d("Did the applicant pay rent on time and in full?",null,null,null,null,null,null,null,null,null,null)
D.e7l=new A.d("Is the applicant currently employed in good standing?",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["73I2uViGo5HO4WHM7BgQPnfZEow="]=a.current})($__dart_deferred_initializers__);