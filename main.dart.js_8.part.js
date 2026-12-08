((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,C={
awf(){var x=null,w=null
return C.fem()},
fem(){var x=0,w=A.i(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$awf=A.j(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
f=null
u=4
x=7
return A.b(A.aP(),$async$awf)
case 7:s=a0
k=A.aa(J.n(s.a,"user_id"))
r=k==null?1:k
j=y.N
q=A.J(j,j)
J.v(q,"userId",A.k(r))
if(f!=null&&f>0)J.v(q,"propertyId",A.k(f))
if(g!=null&&B.b.gb2(g))J.v(q,"billingMonth",g)
p=q
i=A.eo(null,null,null,null,null,null,p,null,null).f
o=i==null?"":i
x=8
return A.b($.kR().a8(0,"/api/Reports/owner-statements?"+A.k(o)),$async$awf)
case 8:n=a0
if(n.b===200){q=n
q=A.S(A.R(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=n
m=B.D.M(0,A.S(A.R(q.e)).C(0,q.w),null)
if(y.j.b(m)){q=J.ba(m,y.P)
j=q.$ti
j=A.b4(q,j.i("wB(r.E)").a(C.f06()),j.i("r.E"),y.t)
q=A.t(j,A.F(j).i("r.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.af(e)
A.aA().$1("Error fetching owner statements: "+A.k(l))
x=6
break
case 3:x=2
break
case 6:v=D.LJ
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$awf,w)},
awc(){var x=null,w=null
return C.fel()},
fel(){var x=0,w=A.i(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$awc=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:i=null
h=null
u=4
x=7
return A.b(A.aP(),$async$awc)
case 7:s=e
m=A.aa(J.n(s.a,"user_id"))
r=m==null?1:m
l=$.kR()
k=A.k(r)
q=A.J(y.N,y.A)
J.v(q,"userId",r)
if(h!=null&&h>0)J.v(q,"propertyId",h)
if(i!=null&&B.b.gb2(i))J.v(q,"billingMonth",i)
x=8
return A.b(l.a9("/api/Reports/owner-statements/generate?userId="+k,q),$async$awc)
case 8:p=e
if(p.b===200){q=p
q=A.S(A.R(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.D.M(0,A.S(A.R(q.e)).C(0,q.w),null)
if(y.j.b(o)){q=J.ba(o,y.P)
l=q.$ti
l=A.b4(q,l.i("wB(r.E)").a(C.f06()),l.i("r.E"),y.t)
q=A.t(l,A.F(l).i("r.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
g=t.pop()
n=A.af(g)
A.aA().$1("Error generating owner statements: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=D.LJ
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$awc,w)},
awb(d){return C.fek(d)},
fek(d){var x=0,w=A.i(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$awb=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.aP(),$async$awb)
case 7:s=f
o=A.aa(J.n(s.a,"user_id"))
r=o==null?1:o
x=8
return A.b($.kR().a8(0,"/api/Reports/owner-statements/"+d+"/pdf?userId="+A.k(r)),$async$awb)
case 8:q=f
if(q.b===200&&!B.az.gai(q.w)){n=q.w
v=n
x=1
break}u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.af(l)
A.aA().$1("Error downloading owner statement PDF: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$awb,w)},
fck(d){var x,w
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
return new C.PI()},
fbA(d){var x,w,v,u,t,s,r,q,p,o=y.P
o.a(d)
x=J.ad(d)
w=x.h(d,"ownerDistributions")
if(w==null)w=x.h(d,"OwnerDistributions")
y.g.a(w)
v=w==null?B.b4:w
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
p=A.b4(o,p.i("PI(r.E)").a(C.frK()),p.i("r.E"),y.u)
A.t(p,A.F(p).i("r.E"))
return new C.wB(w,u,t,s,r,q,x)},
PI:function PI(){},
wB:function wB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j},
eT9(d,e){return new C.EH(e,d,null)},
EH:function EH(d,e,f){this.c=d
this.d=e
this.a=f},
ag8:function ag8(d,e){var _=this
_.d=d
_.f=_.e=$
_.x=_.w=_.r=!1
_.z=_.y=null
_.Q=e
_.as=!1
_.c=_.a=null},
dlJ:function dlJ(d,e){this.a=d
this.b=e},
dlH:function dlH(d){this.a=d},
dlI:function dlI(d,e){this.a=d
this.b=e},
dlK:function dlK(d){this.a=d},
dlL:function dlL(d){this.a=d},
dlM:function dlM(d,e){this.a=d
this.b=e},
dlF:function dlF(d){this.a=d},
dlG:function dlG(d){this.a=d},
dlP:function dlP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dlN:function dlN(d){this.a=d},
dlO:function dlO(d){this.a=d},
dlU:function dlU(){},
dlV:function dlV(d){this.a=d},
dlT:function dlT(d,e){this.a=d
this.b=e},
dlW:function dlW(d){this.a=d},
dlX:function dlX(d){this.a=d},
dlS:function dlS(d){this.a=d},
dlY:function dlY(d){this.a=d},
dlR:function dlR(d){this.a=d},
dlZ:function dlZ(d,e){this.a=d
this.b=e},
dm_:function dm_(d,e){this.a=d
this.b=e},
dm0:function dm0(d){this.a=d},
dlQ:function dlQ(d){this.a=d},
Sr:function Sr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aWA(d,e,f,g,h){return C.f6D(d,e,f,g,h)},
f6D(d,e,f,g,a0){var x=0,w=A.i(y.Y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aWA=A.j(function(a1,a2){if(a1===1){t.push(a2)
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
return A.b(new A.aq().a9("/api/PropertyShares/partner-portal/"+n+"/settlements/"+m+"/sign-off",q),$async$aWA)
case 7:p=a2
if(p.b===200){q=p
q=A.S(A.R(q.e)).C(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.D.M(0,A.S(A.R(q.e)).C(0,q.w),null)
if(y.f.b(o)){q=A.aow(A.bp(o,l,k))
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
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aWA,w)},
aWv(d,e,f){var x=null
return C.f6z(d,e,f)},
f6z(d,e,f){var x=0,w=A.i(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aWv=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=null
u=4
s=A.bZ(2,B.b.j(f),B.aj,!1)
r=A.a([],y.s)
J.b_(r,"taxYear="+e)
if(m!=null)J.b_(r,"month="+A.k(m))
q=J.fh(r,"&")
p=J.al(q)===0?"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf":"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf?"+A.k(q)
x=7
return A.b(new A.aq().a8(0,p),$async$aWv)
case 7:o=h
if(o.b===200&&!B.az.gai(o.w)){r=o.w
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
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$aWv,w)}},D,F
J=c[1]
A=c[0]
B=c[2]
E=c[34]
C=a.updateHolder(c[5],C)
D=c[49]
F=c[47]
C.PI.prototype={}
C.wB.prototype={
gbg(d){return this.a},
gah(){return this.b},
gbm(d){return this.c}}
C.EH.prototype={
a0(){return new C.ag8(A.eTD(null),D.LJ)}}
C.ag8.prototype={
a6(){var x,w,v=this
v.aa()
x=v.a.d
v.f=x==null?A.bn(new A.W(Date.now(),0,!1)):x
x=v.a.c
if(x==null)x=""
w=$.ar()
v.e!==$&&A.bU()
v.e=new A.E(new A.am(x,B.Q,B.P),w)
if(B.b.j(x).length!==0)v.B8()
v.abv()},
abv(){var x=0,w=A.i(y.H),v=this,u
var $async$abv=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:x=2
return A.b(C.awf(),$async$abv)
case 2:u=e
if(v.c!=null)v.l(new C.dlJ(v,u))
return A.f(null,w)}})
return A.h($async$abv,w)},
aae(){var x=0,w=A.i(y.H),v,u=this,t
var $async$aae=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u.l(new C.dlH(u))
x=3
return A.b(C.awc(),$async$aae)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dlI(u,t))
case 1:return A.f(v,w)}})
return A.h($async$aae,w)},
u(){var x=this.e
x===$&&A.l()
x.L$=$.ar()
x.J$=0
this.ag()},
B8(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$B8=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:r=u.e
r===$&&A.l()
t=B.b.j(r.a.a)
if(t.length===0){u.l(new C.dlK(u))
x=1
break}u.l(new C.dlL(u))
r=u.f
r===$&&A.l()
x=3
return A.b(u.d.TD(t,r),$async$B8)
case 3:s=e
if(u.c==null){x=1
break}u.l(new C.dlM(u,s))
case 1:return A.f(v,w)}})
return A.h($async$B8,w)},
WS(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q
var $async$WS=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.z
if(q==null){x=1
break}u.l(new C.dlF(u))
t=q.a
s=u.f
s===$&&A.l()
x=3
return A.b(C.aWv(u.d,s,t),$async$WS)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dlG(u))
if(r==null||r.length===0){u.c.F(y.q).f.O(D.d0A)
x=1
break}x=4
return A.b(A.Bs(r,"CRA_T776_CoOwner_Statement_"+q.b+"_"+A.k(u.f)+".pdf"),$async$WS)
case 4:case 1:return A.f(v,w)}})
return A.h($async$WS,w)},
NU(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o
var $async$NU=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:o=u.z
if(o==null){x=1
break}t=o.d
s=$.ar()
r=new A.E(new A.am(t,B.Q,B.P),s)
q=new A.E(B.N,s)
t=u.c
t.toString
x=3
return A.b(A.aO(null,null,!0,null,new C.dlP(d,o,r,q),t,null,!0,!0,y.y),$async$NU)
case 3:if(f!==!0||u.c==null){x=1
break}t=o.a
x=4
return A.b(C.aWA(u.d,B.b.j(r.a.a),B.b.j(q.a.a),d.a,t),$async$NU)
case 4:p=f
t=u.c
if(t==null){x=1
break}s=y.q
x=p!=null?5:7
break
case 5:t.F(s).f.O(A.aK(null,null,null,null,null,B.k,null,A.c("Signed off settlement "+p.d+" ("+p.f+").",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.B8(),$async$NU)
case 8:x=6
break
case 7:t.F(s).f.O(D.cZg)
case 6:case 1:return A.f(v,w)}})
return A.h($async$NU,w)},
P(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=null,a2=A.ml(2,a1,"$"),a3=A.q(a6),a4=a0.z,a5=a0.f
a5===$&&A.l()
x=y.S
w=J.ib(5,x)
for(v=0;v<5;++v)w[v]=A.bn(new A.W(Date.now(),0,!1))-v
u=A.D(w)
t=u.i("y<1,Q<u>>")
u=A.t(new A.y(w,u.i("Q<u>(1)").a(new C.dlU()),t),t.i("T.E"))
t=y.p
x=A.a([new A.ky(A.hj(a1,a1,a1,a1,!1,!1,u,new C.dlV(a0),a1,a1,a5,x),a1),B.M],t)
a5=a4!=null
if(a5){u=a0.w
s=u?a1:a0.gbs1()
x.push(new A.M(B.pn,A.bj(u?B.cE:B.kf,D.diX,s,a1),a1))}x=A.cB(x,a1,!0,a1,a1,a1,a1,a1,a1,a1,D.dCn,a1)
u=A.a([],t)
s=!a5||a0.x
r=a3.ax
if(s){s=A.a5(14)
q=r.to
if(q==null){q=r.I
if(q==null)q=r.k3}p=a0.e
p===$&&A.l()
p=A.Y(a1,B.w,!1,a1,!0,B.k,a1,A.Z(),p,a1,a1,a1,a1,a1,2,D.bi5,B.o,!0,a1,!0,a1,!1,a1,B.B,a1,a1,a1,a1,a1,a1,a1,a1,1,a1,a1,!1,"\u2022",a1,a1,a1,new C.dlW(a0),a1,!1,a1,a1,!1,a1,!0,a1,B.z,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,!0,B.p,a1,B.C,a1,a1,a1,a1)
p=A.a([new A.aZ(D.atN,p,a1),A.aX(B.zl,a1,D.dHG,a0.r?a1:a0.gaMs(),a1)],t)
if(a5)p.push(A.aI(!1,B.a7,a1,a1,!0,a1,a1,new C.dlX(a0),a1,a1))
u.push(A.ax(new A.M(B.a8,A.a7(B.O,p,B.Y,10,12),a1),a1,a1,0,a1,new A.cT(s,new A.bB(q,1,B.ap,-1))))}else{s=r.RG
s=(s==null?r.k2:s).E(0.55)
q=A.a5(12)
u.push(A.ab(a1,A.a7(B.aq,A.a([A.H(A.a([A.a0(B.ez,r.b,a1,17),B.M,A.c("Verified Co-Owner Session ("+a4.d+")",a1,a1,a1,a1,B.bL,a1,a1,a1)],t),B.m,B.i,B.L,0,a1),A.bN(B.a_D,D.dQA,new C.dlY(a0),A.kL(a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,a1,B.a0))],t),B.Y,6,10),B.E,a1,a1,new A.ai(s,a1,a1,q,a1,a1,B.I),a1,a1,a1,a1,B.xL,a1,a1,a1))}if(a0.r)u.push(D.cMx)
else{s=a0.y
if(s!=null)u.push(new A.M(E.TJ,new A.fp("Partner Portal Statement Unavailable",a1,s,a0.gaMs(),"Retry",a1),a1))
else if(a5){a5=r.d
a5=(a5==null?r.b:a5).E(0.35)
s=a4.c
q=a3.ok
p=q.f
s=A.a7(B.O,A.a([A.c(s,a1,a1,a1,a1,p==null?a1:p.aZ(B.K),a1,a1,a1),A.be(D.bbq,a1,A.c(a4.d+" \u2022 "+B.e.p(a4.f,1)+"% Share",a1,a1,a1,a1,A.aD(a1),a1,a1,a1),a1,a1,a1,a1,a1,a1,a1),A.be(a1,a1,A.c("Tax Year "+a4.r+" CAD",a1,a1,a1,a1,A.aD(a1),a1,a1,a1),a1,a1,a1,a1,a1,a1,a1)],t),B.Y,8,10)
p=a4.w
o=q.z
a5=A.ax(new A.M(B.ey,A.A(A.a([s,B.R,A.c(p,a1,a1,a1,a1,o==null?a1:o.aZ(B.a4),a1,a1,a1)],t),B.x,B.i,B.j,0,B.l),a1),a1,a5,a1,a1,a1)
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
h=A.a7(B.O,A.a([new C.Sr("Allocated Gross Rent",s,"100% Property: "+p,o,B.fY,a1),new C.Sr("Allocated T776 Expenses & Fees","-"+n,"100% Property: -"+m,l,B.eo,a1),new C.Sr("Allocated Capital Reserve","-"+k,"100% Holdback: -"+j,r.y,B.nF,a1),new C.Sr(g,i,"100% Net Cash Flow: "+f,h,B.hH,a1)],t),B.V,12,12)
f=a4.CW
i=f.length
q=q.w
s=q==null?a1:q.aZ(B.K)
s=A.a([B.U,a5,B.U,h,B.c_,A.c("Distribution Settlements & Co-Owner Sign-Offs ("+i+")",a1,a1,a1,a1,s,a1,a1,a1),B.R],t)
a5=f.length
if(a5===0)s.push(D.aOx)
else for(e=0;e<f.length;f.length===a5||(0,A.a1)(f),++e){d=f[e]
r=a2.R(d.e)
r=A.c(d.d+" \u2022 Net Distributable "+r+" CAD",a1,a1,a1,a1,B.bZ.fC(B.cY),a1,a1,a1)
q=d.f
p=A.a([A.be(a1,a1,A.c(q,a1,a1,a1,a1,a1,a1,a1,a1),a1,a1,a1,a1,a1,a1,B.a0)],t)
if(q.toLowerCase()!=="settled")p.push(A.bj(B.zw,D.dL7,new C.dlZ(a0,d),a1))
r=A.a([new A.oB(B.aq,10,8,B.Y,A.a([r,new A.oB(B.O,8,6,B.Y,p,a1)],t),a1)],t)
q=d.x
if(q.length!==0){p=A.D(q)
o=p.i("y<1,eM>")
q=A.t(new A.y(q,p.i("eM(1)").a(new C.dm_(a3,a2)),o),o.i("T.E"))
B.c.q(r,A.a([B.jV,new A.oB(B.O,8,6,B.V,q,a1)],t))}s.push(new A.df(a1,a1,a1,a1,B.bQ,new A.M(B.bf,A.A(r,B.x,B.i,B.j,0,B.l),a1),a1))}B.c.q(u,s)}}u.push(B.c_)
a5=a0.as
s=a5?a1:a0.gbuQ()
u.push(A.H(A.a([D.aPM,A.bj(D.aZc,A.c(a5?"Generating...":"Generate This Month",a1,a1,a1,a1,a1,a1,a1,a1),s,a1)],t),B.m,B.i,B.j,0,a1))
u.push(B.R)
if(J.bH(a0.Q))u.push(D.axq)
else B.c.q(u,J.b8(a0.Q,new C.dm0(a2),y.l))
return A.cd(x,a1,new A.cl(A.eT(u,a1,B.z,a1,a1,B.T,!1),1040,a1,a1),a1,a1,a1,a1)}}
C.Sr.prototype={
P(d){var x=this,w=null,v=x.f,u=y.p
return A.aU(A.ax(new A.M(B.bf,A.A(A.a([A.H(A.a([A.a0(x.r,v,w,18),B.aF,A.a2(A.c(x.c,w,w,w,w,B.cg,w,w,w),1)],u),B.m,B.i,B.j,0,w),B.R,A.c(x.d,w,w,w,w,A.aD(A.O(w,w,v,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w),B.as,A.c(x.e,w,w,w,w,A.aD(A.O(w,w,A.q(d).cy,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],u),B.x,B.i,B.j,0,B.l),w),w,w,w,w,w),w,225)}}
var z=a.updateTypes(["b1<~>()","df(wB)","PI(P<m,@>)","wB(P<m,@>)"])
C.dlJ.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dlH.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dlI.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
if(J.bW(x))w.Q=x},
$S:0}
C.dlK.prototype={
$0(){var x=this.a
x.y="Enter your scoped Co-Owner Partner Portal token (e.g., PARTNER-1-...)."
x.z=null},
$S:0}
C.dlL.prototype={
$0(){var x=this.a
x.r=!0
x.y=null},
$S:0}
C.dlM.prototype={
$0(){var x,w=this.a
w.r=!1
x=this.b
w.z=x
if(x!=null)w.x=!1
else w.y="Partner Portal link was not found, has expired, or has been revoked by the property manager."},
$S:0}
C.dlF.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dlG.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dlP.prototype={
$1(d){var x,w,v,u=this,t=null
y.r.a(d)
x=A.c("Sign Off Distribution ("+u.a.d+")",t,t,t,t,t,t,t,t)
w=u.b
v=y.p
w=A.A(A.a([A.c("Confirm your "+B.e.p(w.f,1)+"% co-ownership allocation for "+w.c+".",t,t,t,t,B.bJ,t,t,t),B.H,A.Y(t,B.w,!1,t,!0,B.k,t,A.Z(),u.c,t,t,t,t,t,2,D.bpH,B.o,!0,t,!0,t,!1,t,B.B,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.z,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.C,t,t,t,t),B.W,A.Y(t,B.w,!1,t,!0,B.k,t,A.Z(),u.d,t,t,t,t,t,2,D.bfL,B.o,!0,t,!0,t,!1,t,B.B,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.z,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.C,t,t,t,t)],v),B.ae,B.i,B.L,0,B.l)
return A.aR(A.a([A.aI(!1,B.a7,t,t,!0,t,t,new C.dlN(d),t,t),A.aX(B.Ym,t,D.dWG,new C.dlO(d),t)],v),new A.aZ(B.cW,w,t),t,t,x,t)},
$S:11}
C.dlN.prototype={
$0(){A.X(this.a,!1).K(!1,y.y)
return null},
$S:0}
C.dlO.prototype={
$0(){A.X(this.a,!1).K(!0,y.y)
return null},
$S:0}
C.dlU.prototype={
$1(d){var x=null
A.at(d)
return A.bd(A.c("Tax Year "+d,x,x,x,x,A.aD(x),x,x,x),d,y.S)},
$S:88}
C.dlV.prototype={
$1(d){var x,w
A.aa(d)
if(d==null)return
x=this.a
x.l(new C.dlT(x,d))
w=x.e
w===$&&A.l()
if(B.b.j(w.a.a).length!==0)x.B8()},
$S:4}
C.dlT.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dlW.prototype={
$1(d){return this.a.B8()},
$S:2}
C.dlX.prototype={
$0(){var x=this.a
return x.l(new C.dlS(x))},
$S:0}
C.dlS.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dlY.prototype={
$0(){var x=this.a
return x.l(new C.dlR(x))},
$S:0}
C.dlR.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dlZ.prototype={
$0(){return this.a.NU(this.b)},
$S:0}
C.dm_.prototype={
$1(d){var x,w,v,u,t,s=null
y.i.a(d)
x=d.e
w=x.toLowerCase()==="signedoff"
v=w?B.de:B.j3
u=this.a.ax
if(w)u=u.b
else{t=u.CW
u=t==null?u.y:t}return A.be(A.a0(v,u,s,16),s,A.c(d.b+" ("+B.e.p(d.c,1)+"%): "+this.b.R(d.d)+" \u2022 "+x,s,s,s,s,A.aD(s),s,s,s),s,s,s,s,s,s,s)},
$S:2286}
C.dm0.prototype={
$1(d){var x,w,v=null
y.t.a(d)
x=A.c(d.c+" \u2022 "+d.d,v,v,v,v,v,v,v,v)
w=this.a
return A.ax(A.bx(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,A.c("Rent: "+w.R(d.e)+" \u2022 Exp: "+w.R(d.f)+" \u2022 Net: "+w.R(d.w),v,v,v,v,v,v,v,v),v,x,v,v,A.au(v,v,v,B.uv,v,v,new C.dlQ(d),v,v,v,"Export PDF",v),v),v,v,v,B.bQ,v)},
$S:z+1}
C.dlQ.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(C.awb(u.a),$async$$0)
case 2:t=e
x=t!=null&&!B.az.gai(t)?3:4
break
case 3:x=5
return A.b(A.Bs(t,"Owner_Statement_"+u.d+"_Prop_"+u.b+".pdf"),$async$$0)
case 5:case 4:return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"frK","fck",2)
x(C,"f06","fbA",3)
var v
w(v=C.ag8.prototype,"gbuQ","aae",0)
w(v,"gaMs","B8",0)
w(v,"gbs1","WS",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ay,[C.PI,C.wB])
w(C.EH,A.aB)
w(C.ag8,A.a_)
x(A.ma,[C.dlJ,C.dlH,C.dlI,C.dlK,C.dlL,C.dlM,C.dlF,C.dlG,C.dlN,C.dlO,C.dlT,C.dlX,C.dlS,C.dlY,C.dlR,C.dlZ,C.dlQ])
x(A.iv,[C.dlP,C.dlU,C.dlV,C.dlW,C.dm_,C.dm0])
w(C.Sr,A.bl)})()
A.pC(b.typeUniverse,JSON.parse('{"EH":{"aB":[],"w":[],"G":[]},"ag8":{"a_":["EH"],"a_.T":"EH"},"Sr":{"bl":[],"w":[],"G":[]}}'))
var y=(function rtii(){var x=A.b2
return{r:x("a4"),i:x("w1"),s:x("a3<m>"),p:x("a3<w>"),z:x("V<wB>"),j:x("V<@>"),P:x("P<m,@>"),f:x("P<@,@>"),t:x("wB"),u:x("PI"),N:x("m"),l:x("w"),q:x("nf"),y:x("x"),A:x("@"),S:x("u"),Y:x("w2?"),g:x("V<@>?"),K:x("ho?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.atN=new A.b9(240,680,0,1/0)
D.dyC=new A.d('No monthly statements generated yet. Click "Generate This Month" to compute gross rent, CRA expenses, management fees, and co-owner % splits.',null,null,null,null,null,null,null,null,null,null)
D.cLE=new A.M(B.bf,D.dyC,null)
D.axq=new A.df(null,null,null,null,null,D.cLE,null)
D.aOx=new A.dp(B.em,"No distribution settlements issued yet","Monthly or quarterly co-owner distribution settlements will appear here once finalized by the property manager.",null,null,null)
D.dpW=new A.d("Monthly Co-Owner Statements (CRA T776)",null,B.dD,null,null,null,null,null,null,null,null)
D.aPM=new A.bF(1,B.an,D.dpW,null)
D.aZc=new A.z(B.I6,18,null,null,null)
D.bbq=new A.z(B.tp,16,null,null,null)
D.bfL=new A.B(null,null,null,"Interac e-Transfer / EFT Reference (Optional)",null,null,null,null,null,null,"e.g., ET-904812",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bi5=new A.B(null,null,null,"Scoped Partner Portal Token",null,null,null,null,null,null,"PARTNER-1-...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,B.uk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpH=new A.B(null,null,null,"Co-Owner Legal / Sign-Off Name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.LJ=x([],A.b2("a3<wB>"))
D.cMx=new A.M(F.TL,B.Dt,null)
D.drT=new A.d("Could not record settlement sign-off.",null,null,null,null,null,null,null,null,null,null)
D.cZg=new A.bm(D.drT,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dkb=new A.d("Unable to generate PDF statement right now.",null,null,null,null,null,null,null,null,null,null)
D.d0A=new A.bm(D.dkb,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.diX=new A.d("CRA T776 PDF Statement",null,null,null,null,null,null,null,null,null,null)
D.dCn=new A.d("Co-Owner & JV Partner Financial Portal",null,null,null,null,null,B.a2,null,null,null,null)
D.dHG=new A.d("Load Statement",null,null,null,null,null,null,null,null,null,null)
D.dL7=new A.d("Sign Off Share",null,null,null,null,null,null,null,null,null,null)
D.dQA=new A.d("Switch Token",null,null,null,null,null,null,null,null,null,null)
D.dWG=new A.d("Approve & Sign Off",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["gB5wybQylndcCNJH5iOlJwTpdnM="]=a.current})($__dart_deferred_initializers__);