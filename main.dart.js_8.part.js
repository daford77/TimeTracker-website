((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
awP(){var x=null,w=null
return C.fgS()},
fgS(){var x=0,w=A.j(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$awP=A.e(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
f=null
u=4
x=7
return A.b(A.aP(),$async$awP)
case 7:s=a0
k=A.aa(J.n(s.a,"user_id"))
r=k==null?1:k
j=y.N
q=A.J(j,j)
J.v(q,"userId",A.k(r))
if(f!=null&&f>0)J.v(q,"propertyId",A.k(f))
if(g!=null&&B.b.gb2(g))J.v(q,"billingMonth",g)
p=q
i=A.ep(null,null,null,null,null,null,p,null,null).f
o=i==null?"":i
x=8
return A.b($.kV().a9(0,"/api/Reports/owner-statements?"+A.k(o)),$async$awP)
case 8:n=a0
if(n.b===200){q=n
q=A.R(A.Q(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=n
m=B.D.M(0,A.R(A.Q(q.e)).C(0,q.w),null)
if(y.j.b(m)){q=J.ba(m,y.P)
j=q.$ti
j=A.b4(q,j.i("wI(r.E)").a(C.f2x()),j.i("r.E"),y.t)
q=A.t(j,A.F(j).i("r.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.ae(e)
A.az().$1("Error fetching owner statements: "+A.k(l))
x=6
break
case 3:x=2
break
case 6:v=D.LO
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$awP,w)},
awM(){var x=null,w=null
return C.fgR()},
fgR(){var x=0,w=A.j(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$awM=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:i=null
h=null
u=4
x=7
return A.b(A.aP(),$async$awM)
case 7:s=e
m=A.aa(J.n(s.a,"user_id"))
r=m==null?1:m
l=$.kV()
k=A.k(r)
q=A.J(y.N,y.A)
J.v(q,"userId",r)
if(h!=null&&h>0)J.v(q,"propertyId",h)
if(i!=null&&B.b.gb2(i))J.v(q,"billingMonth",i)
x=8
return A.b(l.a8("/api/Reports/owner-statements/generate?userId="+k,q),$async$awM)
case 8:p=e
if(p.b===200){q=p
q=A.R(A.Q(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.D.M(0,A.R(A.Q(q.e)).C(0,q.w),null)
if(y.j.b(o)){q=J.ba(o,y.P)
l=q.$ti
l=A.b4(q,l.i("wI(r.E)").a(C.f2x()),l.i("r.E"),y.t)
q=A.t(l,A.F(l).i("r.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
n=A.ae(g)
A.az().$1("Error generating owner statements: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=D.LO
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$awM,w)},
awL(d){return C.fgQ(d)},
fgQ(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$awL=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.aP(),$async$awL)
case 7:s=f
o=A.aa(J.n(s.a,"user_id"))
r=o==null?1:o
x=8
return A.b($.kV().a9(0,"/api/Reports/owner-statements/"+d+"/pdf?userId="+A.k(r)),$async$awL)
case 8:q=f
if(q.b===200&&!B.az.gaj(q.w)){n=q.w
v=n
x=1
break}u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.ae(l)
A.az().$1("Error downloading owner statement PDF: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$awL,w)},
feR(d){var x,w
y.P.a(d)
x=J.ad(d)
w=x.h(d,"ownerName")
if(w==null)w=x.h(d,"OwnerName")
J.p(w==null?"Owner":w)
w=x.h(d,"ownerEmail")
if(w==null)w=x.h(d,"OwnerEmail")
J.p(w==null?"":w)
w=x.h(d,"ownershipPercent")
if(w==null)w=x.h(d,"OwnershipPercent")
A.cJ(w==null?100:w)
w=x.h(d,"netDistributionCad")
x=w==null?x.h(d,"NetDistributionCad"):w
A.cJ(x==null?0:x)
return new C.PZ()},
fe5(d){var x,w,v,u,t,s,r,q,p,o=y.P
o.a(d)
x=J.ad(d)
w=x.h(d,"ownerDistributions")
if(w==null)w=x.h(d,"OwnerDistributions")
y.g.a(w)
v=w==null?B.b5:w
w=x.h(d,"id")
if(w==null)w=x.h(d,"Id")
w=B.e.D(A.aj(w==null?0:w))
u=x.h(d,"propertyId")
if(u==null)u=x.h(d,"PropertyId")
u=B.e.D(A.aj(u==null?0:u))
t=x.h(d,"propertyName")
if(t==null)t=x.h(d,"PropertyName")
t=J.p(t==null?"Property":t)
s=x.h(d,"billingMonth")
if(s==null)s=x.h(d,"BillingMonth")
s=J.p(s==null?"":s)
r=x.h(d,"grossRentCollectedCad")
if(r==null)r=x.h(d,"GrossRentCollectedCad")
r=A.cJ(r==null?0:r)
q=x.h(d,"operatingExpensesCad")
if(q==null)q=x.h(d,"OperatingExpensesCad")
q=A.cJ(q==null?0:q)
p=x.h(d,"managementFeeCad")
if(p==null)p=x.h(d,"ManagementFeeCad")
A.cJ(p==null?0:p)
p=x.h(d,"netDistributableCashCad")
x=p==null?x.h(d,"NetDistributableCashCad"):p
x=A.cJ(x==null?0:x)
o=J.ba(v,o)
p=o.$ti
p=A.b4(o,p.i("PZ(r.E)").a(C.fuv()),p.i("r.E"),y.u)
A.t(p,A.F(p).i("r.E"))
return new C.wI(w,u,t,s,r,q,x)},
PZ:function PZ(){},
wI:function wI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j},
eVv(d,e){return new C.EQ(e,d,null)},
EQ:function EQ(d,e,f){this.c=d
this.d=e
this.a=f},
agz:function agz(d,e){var _=this
_.d=d
_.f=_.e=$
_.x=_.w=_.r=!1
_.z=_.y=null
_.Q=e
_.as=!1
_.c=_.a=null},
dnj:function dnj(d,e){this.a=d
this.b=e},
dnh:function dnh(d){this.a=d},
dni:function dni(d,e){this.a=d
this.b=e},
dnk:function dnk(d){this.a=d},
dnl:function dnl(d){this.a=d},
dnm:function dnm(d,e){this.a=d
this.b=e},
dnf:function dnf(d){this.a=d},
dng:function dng(d){this.a=d},
dnp:function dnp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dnn:function dnn(d){this.a=d},
dno:function dno(d){this.a=d},
dnu:function dnu(){},
dnv:function dnv(d){this.a=d},
dnt:function dnt(d,e){this.a=d
this.b=e},
dnw:function dnw(d){this.a=d},
dnx:function dnx(d){this.a=d},
dns:function dns(d){this.a=d},
dny:function dny(d){this.a=d},
dnr:function dnr(d){this.a=d},
dnz:function dnz(d,e){this.a=d
this.b=e},
dnA:function dnA(d,e){this.a=d
this.b=e},
dnB:function dnB(d){this.a=d},
dnq:function dnq(d){this.a=d},
SM:function SM(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aX6(d,e,f,g,h){return C.f98(d,e,f,g,h)},
f98(d,e,f,g,a0){var x=0,w=A.j(y.Y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aX6=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:u=4
s=A.bZ(2,B.b.j(a0),B.aj,!1)
r=A.bZ(2,B.b.j(g),B.aj,!1)
n=A.k(s)
m=A.k(r)
l=y.N
k=y.A
q=A.J(l,k)
j=B.b.j(e)
if(j.length!==0)J.v(q,"partnerName",j)
j=B.b.j(f)
if(j.length!==0)J.v(q,"paymentReference",j)
J.v(q,"stageToQuickBooks",!0)
x=7
return A.b(new A.ar().a8("/api/PropertyShares/partner-portal/"+n+"/settlements/"+m+"/sign-off",q),$async$aX6)
case 7:p=a2
if(p.b===200){q=p
q=A.R(A.Q(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.D.M(0,A.R(A.Q(q.e)).C(0,q.w),null)
if(y.f.b(o)){q=A.ap_(A.bp(o,l,k))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
h=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aX6,w)},
aX1(d,e,f){var x=null
return C.f94(d,e,f)},
f94(d,e,f){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aX1=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=null
u=4
s=A.bZ(2,B.b.j(f),B.aj,!1)
r=A.a([],y.s)
J.b_(r,"taxYear="+e)
if(m!=null)J.b_(r,"month="+A.k(m))
q=J.fh(r,"&")
p=J.al(q)===0?"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf":"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf?"+A.k(q)
x=7
return A.b(new A.ar().a9(0,p),$async$aX1)
case 7:o=h
if(o.b===200&&!B.az.gaj(o.w)){r=o.w
v=r
x=1
break}u=2
x=6
break
case 4:u=3
l=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aX1,w)}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[35]
C=a.updateHolder(c[5],C)
D=c[50]
F=c[48]
C.PZ.prototype={}
C.wI.prototype={
gbh(d){return this.a},
gah(){return this.b},
gbo(d){return this.c}}
C.EQ.prototype={
a_(){return new C.agz(A.eVZ(null),D.LO)}}
C.agz.prototype={
a6(){var x,w,v=this
v.aa()
x=v.a.d
v.f=x==null?A.bo(new A.W(Date.now(),0,!1)):x
x=v.a.c
if(x==null)x=""
w=$.aq()
v.e!==$&&A.bP()
v.e=new A.E(new A.am(x,B.Q,B.P),w)
if(B.b.j(x).length!==0)v.Bg()
v.abQ()},
abQ(){var x=0,w=A.j(y.H),v=this,u
var $async$abQ=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(C.awP(),$async$abQ)
case 2:u=e
if(v.c!=null)v.l(new C.dnj(v,u))
return A.h(null,w)}})
return A.i($async$abQ,w)},
aax(){var x=0,w=A.j(y.H),v,u=this,t
var $async$aax=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dnh(u))
x=3
return A.b(C.awM(),$async$aax)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dni(u,t))
case 1:return A.h(v,w)}})
return A.i($async$aax,w)},
u(){var x=this.e
x===$&&A.l()
x.K$=$.aq()
x.J$=0
this.af()},
Bg(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Bg=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.e
r===$&&A.l()
t=B.b.j(r.a.a)
if(t.length===0){u.l(new C.dnk(u))
x=1
break}u.l(new C.dnl(u))
r=u.f
r===$&&A.l()
x=3
return A.b(u.d.TR(t,r),$async$Bg)
case 3:s=e
if(u.c==null){x=1
break}u.l(new C.dnm(u,s))
case 1:return A.h(v,w)}})
return A.i($async$Bg,w)},
X3(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$X3=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.z
if(q==null){x=1
break}u.l(new C.dnf(u))
t=q.a
s=u.f
s===$&&A.l()
x=3
return A.b(C.aX1(u.d,s,t),$async$X3)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dng(u))
if(r==null||r.length===0){u.c.F(y.q).f.O(D.d0V)
x=1
break}x=4
return A.b(A.BD(r,"CRA_T776_CoOwner_Statement_"+q.b+"_"+A.k(u.f)+".pdf"),$async$X3)
case 4:case 1:return A.h(v,w)}})
return A.i($async$X3,w)},
O5(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$O5=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=u.z
if(o==null){x=1
break}t=o.d
s=$.aq()
r=new A.E(new A.am(t,B.Q,B.P),s)
q=new A.E(B.N,s)
t=u.c
t.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dnp(d,o,r,q),t,null,!0,!0,y.y),$async$O5)
case 3:if(f!==!0||u.c==null){x=1
break}t=o.a
x=4
return A.b(C.aX6(u.d,B.b.j(r.a.a),B.b.j(q.a.a),d.a,t),$async$O5)
case 4:p=f
t=u.c
if(t==null){x=1
break}s=y.q
x=p!=null?5:7
break
case 5:t.F(s).f.O(A.aK(null,null,null,null,null,B.k,null,A.c("Signed off settlement "+p.d+" ("+p.f+").",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.Bg(),$async$O5)
case 8:x=6
break
case 7:t.F(s).f.O(D.cZB)
case 6:case 1:return A.h(v,w)}})
return A.i($async$O5,w)},
P(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.mr(2,a1,"$"),a3=A.q(a6),a4=a0.z,a5=a0.f
a5===$&&A.l()
x=y.S
w=J.id(5,x)
for(v=0;v<5;++v)w[v]=A.bo(new A.W(Date.now(),0,!1))-v
u=A.C(w)
t=u.i("y<1,S<u>>")
u=A.t(new A.y(w,u.i("S<u>(1)").a(new C.dnu()),t),t.i("T.E"))
t=y.p
x=A.a([new A.kA(A.hn(a1,a1,a1,a1,!1,!1,u,new C.dnv(a0),a1,a1,a5,x),a1),B.M],t)
a5=a4!=null
if(a5){u=a0.w
s=u?a1:a0.gbsC()
x.push(new A.M(B.pp,A.bi(u?B.cs:B.kg,D.djh,s,a1),a1))}x=A.cA(x,a1,!0,a1,a1,a1,a1,a1,a1,a1,D.dCK,a1)
u=A.a([],t)
s=!a5||a0.x
r=a3.ax
if(s){s=A.a6(14)
q=r.to
if(q==null){q=r.I
if(q==null)q=r.k3}p=a0.e
p===$&&A.l()
p=A.Y(a1,B.v,!1,a1,!0,B.k,a1,A.Z(),p,a1,a1,a1,a1,a1,2,D.big,B.o,!0,a1,!0,a1,!1,a1,B.B,a1,a1,a1,a1,a1,a1,a1,a1,1,a1,a1,!1,"\u2022",a1,a1,a1,new C.dnw(a0),a1,!1,a1,a1,!1,a1,!0,a1,B.y,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,!0,B.p,a1,B.C,a1,a1,a1,a1)
p=A.a([new A.aZ(D.atW,p,a1),A.aX(B.zn,a1,D.dI3,a0.r?a1:a0.gaMY(),a1)],t)
if(a5)p.push(A.aJ(!1,B.a7,a1,a1,!0,a1,a1,new C.dnx(a0),a1,a1))
u.push(A.ay(new A.M(B.a8,A.a7(B.O,p,B.Z,10,12),a1),a1,a1,0,a1,new A.cT(s,new A.bC(q,1,B.ap,-1))))}else{s=r.RG
s=(s==null?r.k2:s).E(0.55)
q=A.a6(12)
u.push(A.ab(a1,A.a7(B.aq,A.a([A.H(A.a([A.a0(B.ez,r.b,a1,17),B.M,A.c("Verified Co-Owner Session ("+a4.d+")",a1,a1,a1,a1,B.bK,a1,a1,a1)],t),B.m,B.i,B.L,0,a1),A.bN(B.a_I,D.dR_,new C.dny(a0),A.kP(a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.a0))],t),B.Z,6,10),B.E,a1,a1,new A.ai(s,a1,a1,q,a1,a1,B.I),a1,a1,a1,a1,B.xM,a1,a1,a1))}if(a0.r)u.push(D.cMT)
else{s=a0.y
if(s!=null)u.push(new A.M(E.TO,new A.fr("Partner Portal Statement Unavailable",a1,s,a0.gaMY(),"Retry",a1),a1))
else if(a5){a5=r.d
a5=(a5==null?r.b:a5).E(0.35)
s=a4.c
q=a3.ok
p=q.f
s=A.a7(B.O,A.a([A.c(s,a1,a1,a1,a1,p==null?a1:p.aZ(B.K),a1,a1,a1),A.be(D.bbz,a1,A.c(a4.d+" \u2022 "+B.e.p(a4.f,1)+"% Share",a1,a1,a1,a1,A.aD(a1),a1,a1,a1),a1,a1,a1,a1,a1,a1,a1),A.be(a1,a1,A.c("Tax Year "+a4.r+" CAD",a1,a1,a1,a1,A.aD(a1),a1,a1,a1),a1,a1,a1,a1,a1,a1,a1)],t),B.Z,8,10)
p=a4.w
o=q.z
a5=A.ay(new A.M(B.ey,A.A(A.a([s,B.R,A.c(p,a1,a1,a1,a1,o==null?a1:o.aZ(B.a4),a1,a1,a1)],t),B.x,B.i,B.j,0,B.l),a1),a1,a5,a1,a1,a1)
s=a2.R(a4.as)
p=a2.R(a4.x)
o=r.b
n=a2.R(a4.at)
m=a2.R(a4.y)
l=r.CW
if(l==null)l=r.y
k=a2.R(a4.ax)
j=a2.R(a4.z)
i=a4.ay
h=i>=0
g=h?"Net Partner Payout (CAD)":"Net Capital Call (CAD)"
i=a2.R(i)
f=a2.R(a4.Q)
h=h?o:r.fy
h=A.a7(B.O,A.a([new C.SM("Allocated Gross Rent",s,"100% Property: "+p,o,B.fZ,a1),new C.SM("Allocated T776 Expenses & Fees","-"+n,"100% Property: -"+m,l,B.eo,a1),new C.SM("Allocated Capital Reserve","-"+k,"100% Holdback: -"+j,r.y,B.nG,a1),new C.SM(g,i,"100% Net Cash Flow: "+f,h,B.hI,a1)],t),B.V,12,12)
f=a4.CW
i=f.length
q=q.w
s=q==null?a1:q.aZ(B.K)
s=A.a([B.U,a5,B.U,h,B.bZ,A.c("Distribution Settlements & Co-Owner Sign-Offs ("+i+")",a1,a1,a1,a1,s,a1,a1,a1),B.R],t)
a5=f.length
if(a5===0)s.push(D.aOH)
else for(e=0;e<f.length;f.length===a5||(0,A.a1)(f),++e){d=f[e]
r=a2.R(d.e)
r=A.c(d.d+" \u2022 Net Distributable "+r+" CAD",a1,a1,a1,a1,B.bY.fD(B.cX),a1,a1,a1)
q=d.f
p=A.a([A.be(a1,a1,A.c(q,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1,a1,a1,a1,B.a0)],t)
if(q.toLowerCase()!=="settled")p.push(A.bi(B.zy,D.dLw,new C.dnz(a0,d),a1))
r=A.a([new A.oH(B.aq,10,8,B.Z,A.a([r,new A.oH(B.O,8,6,B.Z,p,a1)],t),a1)],t)
q=d.x
if(q.length!==0){p=A.C(q)
o=p.i("y<1,eN>")
q=A.t(new A.y(q,p.i("eN(1)").a(new C.dnA(a3,a2)),o),o.i("T.E"))
B.c.q(r,A.a([B.jW,new A.oH(B.O,8,6,B.V,q,a1)],t))}s.push(new A.df(a1,a1,a1,a1,B.bQ,new A.M(B.bf,A.A(r,B.x,B.i,B.j,0,B.l),a1),a1))}B.c.q(u,s)}}u.push(B.bZ)
a5=a0.as
s=a5?a1:a0.gbvq()
u.push(A.H(A.a([D.aPW,A.bi(D.aZm,A.c(a5?"Generating...":"Generate This Month",a1,a1,a1,a1,a1,a1,a1,a1),s,a1)],t),B.m,B.i,B.j,0,a1))
u.push(B.R)
if(J.bI(a0.Q))u.push(D.axz)
else B.c.q(u,J.b8(a0.Q,new C.dnB(a2),y.l))
return A.cd(x,a1,new A.cm(A.eS(u,a1,B.y,a1,a1,B.T,!1),1040,a1,a1),a1,a1,a1,a1)}}
C.SM.prototype={
P(d){var x=this,w=null,v=x.f,u=y.p
return A.aU(A.ay(new A.M(B.bf,A.A(A.a([A.H(A.a([A.a0(x.r,v,w,18),B.aF,A.a2(A.c(x.c,w,w,w,w,B.cf,w,w,w),1)],u),B.m,B.i,B.j,0,w),B.R,A.c(x.d,w,w,w,w,A.aD(A.O(w,w,v,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w),B.as,A.c(x.e,w,w,w,w,A.aD(A.O(w,w,A.q(d).cy,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],u),B.x,B.i,B.j,0,B.l),w),w,w,w,w,w),w,225)}}
var z=a.updateTypes(["b0<~>()","df(wI)","PZ(P<m,@>)","wI(P<m,@>)"])
C.dnj.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dnh.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dni.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
if(J.bW(x))w.Q=x},
$S:0}
C.dnk.prototype={
$0(){var x=this.a
x.y="Enter your scoped Co-Owner Partner Portal token (e.g., PARTNER-1-...)."
x.z=null},
$S:0}
C.dnl.prototype={
$0(){var x=this.a
x.r=!0
x.y=null},
$S:0}
C.dnm.prototype={
$0(){var x,w=this.a
w.r=!1
x=this.b
w.z=x
if(x!=null)w.x=!1
else w.y="Partner Portal link was not found, has expired, or has been revoked by the property manager."},
$S:0}
C.dnf.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dng.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dnp.prototype={
$1(d){var x,w,v,u=this,t=null
y.r.a(d)
x=A.c("Sign Off Distribution ("+u.a.d+")",t,t,t,t,t,t,t,t)
w=u.b
v=y.p
w=A.A(A.a([A.c("Confirm your "+B.e.p(w.f,1)+"% co-ownership allocation for "+w.c+".",t,t,t,t,B.bI,t,t,t),B.G,A.Y(t,B.v,!1,t,!0,B.k,t,A.Z(),u.c,t,t,t,t,t,2,D.bpY,B.o,!0,t,!0,t,!1,t,B.B,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.y,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.C,t,t,t,t),B.W,A.Y(t,B.v,!1,t,!0,B.k,t,A.Z(),u.d,t,t,t,t,t,2,D.bfW,B.o,!0,t,!0,t,!1,t,B.B,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.y,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.C,t,t,t,t)],v),B.ad,B.i,B.L,0,B.l)
return A.aR(A.a([A.aJ(!1,B.a7,t,t,!0,t,t,new C.dnn(d),t,t),A.aX(B.Ys,t,D.dX5,new C.dno(d),t)],v),new A.aZ(B.cV,w,t),t,t,x,t)},
$S:11}
C.dnn.prototype={
$0(){A.X(this.a,!1).L(!1,y.y)
return null},
$S:0}
C.dno.prototype={
$0(){A.X(this.a,!1).L(!0,y.y)
return null},
$S:0}
C.dnu.prototype={
$1(d){var x=null
A.at(d)
return A.bd(A.c("Tax Year "+d,x,x,x,x,A.aD(x),x,x,x),d,y.S)},
$S:90}
C.dnv.prototype={
$1(d){var x,w
A.aa(d)
if(d==null)return
x=this.a
x.l(new C.dnt(x,d))
w=x.e
w===$&&A.l()
if(B.b.j(w.a.a).length!==0)x.Bg()},
$S:4}
C.dnt.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dnw.prototype={
$1(d){return this.a.Bg()},
$S:2}
C.dnx.prototype={
$0(){var x=this.a
return x.l(new C.dns(x))},
$S:0}
C.dns.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dny.prototype={
$0(){var x=this.a
return x.l(new C.dnr(x))},
$S:0}
C.dnr.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dnz.prototype={
$0(){return this.a.O5(this.b)},
$S:0}
C.dnA.prototype={
$1(d){var x,w,v,u,t,s=null
y.i.a(d)
x=d.e
w=x.toLowerCase()==="signedoff"
v=w?B.de:B.j6
u=this.a.ax
if(w)u=u.b
else{t=u.CW
u=t==null?u.y:t}return A.be(A.a0(v,u,s,16),s,A.c(d.b+" ("+B.e.p(d.c,1)+"%): "+this.b.R(d.d)+" \u2022 "+x,s,s,s,s,A.aD(s),s,s,s),s,s,s,s,s,s,s)},
$S:2296}
C.dnB.prototype={
$1(d){var x,w,v=null
y.t.a(d)
x=A.c(d.c+" \u2022 "+d.d,v,v,v,v,v,v,v,v)
w=this.a
return A.ay(A.bw(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,A.c("Rent: "+w.R(d.e)+" \u2022 Exp: "+w.R(d.f)+" \u2022 Net: "+w.R(d.w),v,v,v,v,v,v,v,v),v,x,v,v,A.au(v,v,v,B.uw,v,v,new C.dnq(d),v,v,v,"Export PDF",v),v),v,v,v,B.bQ,v)},
$S:z+1}
C.dnq.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(C.awL(u.a),$async$$0)
case 2:t=e
x=t!=null&&!B.az.gaj(t)?3:4
break
case 3:x=5
return A.b(A.BD(t,"Owner_Statement_"+u.d+"_Prop_"+u.b+".pdf"),$async$$0)
case 5:case 4:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"fuv","feR",2)
x(C,"f2x","fe5",3)
var v
w(v=C.agz.prototype,"gbvq","aax",0)
w(v,"gaMY","Bg",0)
w(v,"gbsC","X3",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aw,[C.PZ,C.wI])
w(C.EQ,A.aB)
w(C.agz,A.a_)
x(A.lN,[C.dnj,C.dnh,C.dni,C.dnk,C.dnl,C.dnm,C.dnf,C.dng,C.dnn,C.dno,C.dnt,C.dnx,C.dns,C.dny,C.dnr,C.dnz,C.dnq])
x(A.ix,[C.dnp,C.dnu,C.dnv,C.dnw,C.dnA,C.dnB])
w(C.SM,A.bl)})()
A.oO(b.typeUniverse,JSON.parse('{"EQ":{"aB":[],"w":[],"G":[]},"agz":{"a_":["EQ"],"a_.T":"EQ"},"SM":{"bl":[],"w":[],"G":[]}}'))
var y=(function rtii(){var x=A.b2
return{r:x("a4"),i:x("w9"),s:x("a3<m>"),p:x("a3<w>"),z:x("V<wI>"),j:x("V<@>"),P:x("P<m,@>"),f:x("P<@,@>"),t:x("wI"),u:x("PZ"),N:x("m"),l:x("w"),q:x("nm"),y:x("x"),A:x("@"),S:x("u"),Y:x("wa?"),g:x("V<@>?"),K:x("hd?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.atW=new A.b9(240,680,0,1/0)
D.dyZ=new A.d('No monthly statements generated yet. Click "Generate This Month" to compute gross rent, CRA expenses, management fees, and co-owner % splits.',null,null,null,null,null,null,null,null,null,null)
D.cM_=new A.M(B.bf,D.dyZ,null)
D.axz=new A.df(null,null,null,null,null,D.cM_,null)
D.aOH=new A.dq(B.em,"No distribution settlements issued yet","Monthly or quarterly co-owner distribution settlements will appear here once finalized by the property manager.",null,null,null)
D.dqg=new A.d("Monthly Co-Owner Statements (CRA T776)",null,B.dE,null,null,null,null,null,null,null,null)
D.aPW=new A.bF(1,B.ao,D.dqg,null)
D.aZm=new A.z(B.Ia,18,null,null,null)
D.bbz=new A.z(B.tq,16,null,null,null)
D.bfW=new A.B(null,null,null,"Interac e-Transfer / EFT Reference (Optional)",null,null,null,null,null,null,"e.g., ET-904812",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.big=new A.B(null,null,null,"Scoped Partner Portal Token",null,null,null,null,null,null,"PARTNER-1-...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,B.ul,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpY=new A.B(null,null,null,"Co-Owner Legal / Sign-Off Name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.LO=x([],A.b2("a3<wI>"))
D.cMT=new A.M(F.TQ,B.Dw,null)
D.dsf=new A.d("Could not record settlement sign-off.",null,null,null,null,null,null,null,null,null,null)
D.cZB=new A.bm(D.dsf,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dkw=new A.d("Unable to generate PDF statement right now.",null,null,null,null,null,null,null,null,null,null)
D.d0V=new A.bm(D.dkw,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.djh=new A.d("CRA T776 PDF Statement",null,null,null,null,null,null,null,null,null,null)
D.dCK=new A.d("Co-Owner & JV Partner Financial Portal",null,null,null,null,null,B.a2,null,null,null,null)
D.dI3=new A.d("Load Statement",null,null,null,null,null,null,null,null,null,null)
D.dLw=new A.d("Sign Off Share",null,null,null,null,null,null,null,null,null,null)
D.dR_=new A.d("Switch Token",null,null,null,null,null,null,null,null,null,null)
D.dX5=new A.d("Approve & Sign Off",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["sk/SxN5V76xwnWAxgSLdDqop86c="]=a.current})($__dart_deferred_initializers__);