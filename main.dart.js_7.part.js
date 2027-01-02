((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
aBy(){var x=null,w=null
return C.fPC()},
fPC(){var x=0,w=A.j(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aBy=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:h=null
g=null
u=4
x=7
return A.b(A.aK(),$async$aBy)
case 7:s=e
r=A.af(J.l(s.a,"user_id"))
if(r==null||r<=0){v=D.wL
x=1
break}k=y.N
q=A.C(k,k)
J.u(q,"userId",A.k(r))
if(g!=null&&g>0)J.u(q,"propertyId",A.k(g))
if(h!=null&&B.b.gaL(h))J.u(q,"billingMonth",h)
p=q
j=A.e5(null,null,null,null,null,null,p,null,null).f
o=j==null?"":j
x=8
return A.b($.lw().a7(0,"/api/Reports/owner-statements?"+A.k(o)),$async$aBy)
case 8:n=e
if(n.b===200){q=n
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=n
m=B.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.j.b(m)){q=J.b4(m,y.P)
k=q.$ti
k=A.b_(q,k.i("xO(q.E)").a(C.fAh()),k.i("q.E"),y.t)
q=A.t(k,A.F(k).i("q.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
f=t.pop()
l=A.aa(f)
A.ay().$1("Error fetching owner statements: "+A.k(l))
x=6
break
case 3:x=2
break
case 6:v=D.wL
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aBy,w)},
aBv(){var x=null,w=null
return C.fPB()},
fPB(){var x=0,w=A.j(y.z),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$aBv=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=null
j=null
u=4
x=7
return A.b(A.aK(),$async$aBv)
case 7:s=e
r=A.af(J.l(s.a,"user_id"))
if(r==null||r<=0){v=D.wL
x=1
break}m=$.lw()
q=A.C(y.N,y.A)
J.u(q,"userId",r)
if(j!=null&&j>0)J.u(q,"propertyId",j)
if(k!=null&&B.b.gaL(k))J.u(q,"billingMonth",k)
x=8
return A.b(m.a4("/api/Reports/owner-statements/generate?userId="+A.k(r),q),$async$aBv)
case 8:p=e
if(p.b===200){q=p
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.j.b(o)){q=J.b4(o,y.P)
m=q.$ti
m=A.b_(q,m.i("xO(q.E)").a(C.fAh()),m.i("q.E"),y.t)
q=A.t(m,A.F(m).i("q.E"))
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
i=t.pop()
n=A.aa(i)
A.ay().$1("Error generating owner statements: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=D.wL
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aBv,w)},
aBu(d){return C.fPA(d)},
fPA(d){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aBu=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.aK(),$async$aBu)
case 7:s=f
r=A.af(J.l(s.a,"user_id"))
if(r==null||r<=0){v=null
x=1
break}x=8
return A.b($.lw().a7(0,"/api/Reports/owner-statements/"+d+"/pdf?userId="+A.k(r)),$async$aBu)
case 8:q=f
if(q.b===200&&!B.ay.gaq(q.w)){o=q.w
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.aa(m)
A.ay().$1("Error downloading owner statement PDF: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aBu,w)},
fNu(d){var x,w
y.P.a(d)
x=J.ac(d)
w=x.h(d,"ownerName")
if(w==null)w=x.h(d,"OwnerName")
J.o(w==null?"Owner":w)
w=x.h(d,"ownerEmail")
if(w==null)w=x.h(d,"OwnerEmail")
J.o(w==null?"":w)
w=x.h(d,"ownershipPercent")
if(w==null)w=x.h(d,"OwnershipPercent")
A.cR(w==null?100:w)
w=x.h(d,"netDistributionCad")
x=w==null?x.h(d,"NetDistributionCad"):w
A.cR(x==null?0:x)
return new C.Sy()},
fMG(d){var x,w,v,u,t,s,r,q,p,o=y.P
o.a(d)
x=J.ac(d)
w=x.h(d,"ownerDistributions")
if(w==null)w=x.h(d,"OwnerDistributions")
y.g.a(w)
v=w==null?B.aV:w
w=x.h(d,"id")
if(w==null)w=x.h(d,"Id")
w=B.d.A(A.ag(w==null?0:w))
u=x.h(d,"propertyId")
if(u==null)u=x.h(d,"PropertyId")
u=B.d.A(A.ag(u==null?0:u))
t=x.h(d,"propertyName")
if(t==null)t=x.h(d,"PropertyName")
t=J.o(t==null?"Property":t)
s=x.h(d,"billingMonth")
if(s==null)s=x.h(d,"BillingMonth")
s=J.o(s==null?"":s)
r=x.h(d,"grossRentCollectedCad")
if(r==null)r=x.h(d,"GrossRentCollectedCad")
r=A.cR(r==null?0:r)
q=x.h(d,"operatingExpensesCad")
if(q==null)q=x.h(d,"OperatingExpensesCad")
q=A.cR(q==null?0:q)
p=x.h(d,"managementFeeCad")
if(p==null)p=x.h(d,"ManagementFeeCad")
A.cR(p==null?0:p)
p=x.h(d,"netDistributableCashCad")
x=p==null?x.h(d,"NetDistributableCashCad"):p
x=A.cR(x==null?0:x)
o=J.b4(v,o)
p=o.$ti
p=A.b_(o,p.i("Sy(q.E)").a(C.h3F()),p.i("q.E"),y.u)
A.t(p,A.F(p).i("q.E"))
return new C.xO(w,u,t,s,r,q,x)},
Sy:function Sy(){},
xO:function xO(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j},
frK(d,e){return new C.GJ(e,d,null)},
GJ:function GJ(d,e,f){this.c=d
this.d=e
this.a=f},
akv:function akv(d,e){var _=this
_.d=d
_.f=_.e=$
_.x=_.w=_.r=!1
_.z=_.y=null
_.Q=e
_.as=!1
_.c=_.a=null},
dJJ:function dJJ(d,e){this.a=d
this.b=e},
dJH:function dJH(d){this.a=d},
dJI:function dJI(d,e){this.a=d
this.b=e},
dJK:function dJK(d){this.a=d},
dJL:function dJL(d){this.a=d},
dJM:function dJM(d,e){this.a=d
this.b=e},
dJF:function dJF(d){this.a=d},
dJG:function dJG(d){this.a=d},
dJP:function dJP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJN:function dJN(d){this.a=d},
dJO:function dJO(d){this.a=d},
dJU:function dJU(){},
dJV:function dJV(d){this.a=d},
dJT:function dJT(d,e){this.a=d
this.b=e},
dJW:function dJW(d){this.a=d},
dJX:function dJX(d){this.a=d},
dJS:function dJS(d){this.a=d},
dJY:function dJY(d){this.a=d},
dJR:function dJR(d){this.a=d},
dJZ:function dJZ(d,e){this.a=d
this.b=e},
dK_:function dK_(d,e){this.a=d
this.b=e},
dK0:function dK0(d){this.a=d},
dJQ:function dJQ(d){this.a=d},
Vx:function Vx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b2W(d,e,f,g,h){return C.fHr(d,e,f,g,h)},
fHr(d,e,f,g,a0){var x=0,w=A.j(y.Y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$b2W=A.e(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:u=4
s=A.bQ(2,B.b.j(a0),B.ac,!1)
r=A.bQ(2,B.b.j(g),B.ac,!1)
n=A.k(s)
m=A.k(r)
l=y.N
k=y.A
q=A.C(l,k)
j=B.b.j(e)
if(j.length!==0)J.u(q,"partnerName",j)
j=B.b.j(f)
if(j.length!==0)J.u(q,"paymentReference",j)
J.u(q,"stageToQuickBooks",!0)
x=7
return A.b(new A.aq().a4("/api/PropertyShares/partner-portal/"+n+"/settlements/"+m+"/sign-off",q),$async$b2W)
case 7:p=a2
if(p.b===200){q=p
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=p
o=B.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.f.b(o)){q=A.atk(A.aY(o,l,k))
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
return A.i($async$b2W,w)},
b2R(d,e,f){var x=null
return C.fHn(d,e,f)},
fHn(d,e,f){var x=0,w=A.j(y.K),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$b2R=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=null
u=4
s=A.bQ(2,B.b.j(f),B.ac,!1)
r=A.a([],y.s)
J.aw(r,"taxYear="+e)
if(m!=null)J.aw(r,"month="+A.k(m))
q=J.fb(r,"&")
p=J.ai(q)===0?"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf":"/api/PropertyShares/partner-portal/"+A.k(s)+"/pdf?"+A.k(q)
x=7
return A.b(new A.aq().a7(0,p),$async$b2R)
case 7:o=h
if(o.b===200&&!B.ay.gaq(o.w)){r=o.w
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
return A.i($async$b2R,w)}},D,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[5],C)
D=c[53]
E=c[39]
C.Sy.prototype={}
C.xO.prototype={
gbm(d){return this.a},
gai(){return this.b},
gbw(d){return this.c}}
C.GJ.prototype={
a0(){return new C.akv(A.fsf(null),D.wL)}}
C.akv.prototype={
a9(){var x,w,v=this
v.ac()
x=v.a.d
v.f=x==null?A.bt(new A.Z(Date.now(),0,!1)):x
x=v.a.c
if(x==null)x=""
w=$.ar()
v.e!==$&&A.bV()
v.e=new A.H(new A.as(x,B.R,B.P),w)
if(B.b.j(x).length!==0)v.Di()
v.ahK()},
ahK(){var x=0,w=A.j(y.H),v=this,u
var $async$ahK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(C.aBy(),$async$ahK)
case 2:u=e
if(v.c!=null)v.l(new C.dJJ(v,u))
return A.h(null,w)}})
return A.i($async$ahK,w)},
agq(){var x=0,w=A.j(y.H),v,u=this,t
var $async$agq=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dJH(u))
x=3
return A.b(C.aBv(),$async$agq)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dJI(u,t))
case 1:return A.h(v,w)}})
return A.i($async$agq,w)},
B(){var x=this.e
x===$&&A.n()
x.K$=$.ar()
x.I$=0
this.af()},
Di(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Di=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.e
r===$&&A.n()
t=B.b.j(r.a.a)
if(t.length===0){u.l(new C.dJK(u))
x=1
break}u.l(new C.dJL(u))
r=u.f
r===$&&A.n()
x=3
return A.b(u.d.XQ(t,r),$async$Di)
case 3:s=e
if(u.c==null){x=1
break}u.l(new C.dJM(u,s))
case 1:return A.h(v,w)}})
return A.i($async$Di,w)},
a02(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$a02=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.z
if(q==null){x=1
break}u.l(new C.dJF(u))
t=q.a
s=u.f
s===$&&A.n()
x=3
return A.b(C.b2R(u.d,s,t),$async$a02)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dJG(u))
if(r==null||r.length===0){u.c.G(y.q).f.N(D.dcI)
x=1
break}x=4
return A.b(A.Dm(r,"CRA_T776_CoOwner_Statement_"+q.b+"_"+A.k(u.f)+".pdf"),$async$a02)
case 4:case 1:return A.h(v,w)}})
return A.i($async$a02,w)},
RB(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$RB=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:o=u.z
if(o==null){x=1
break}t=o.d
s=$.ar()
r=new A.H(new A.as(t,B.R,B.P),s)
q=new A.H(B.M,s)
t=u.c
t.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dJP(d,o,r,q),t,null,!0,!0,y.y),$async$RB)
case 3:if(f!==!0||u.c==null){x=1
break}t=o.a
x=4
return A.b(C.b2W(u.d,B.b.j(r.a.a),B.b.j(q.a.a),d.a,t),$async$RB)
case 4:p=f
t=u.c
if(t==null){x=1
break}s=y.q
x=p!=null?5:7
break
case 5:t.G(s).f.N(A.aL(null,null,null,null,null,B.k,null,A.c("Signed off settlement "+p.d+" ("+p.f+").",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.Di(),$async$RB)
case 8:x=6
break
case 7:t.G(s).f.N(D.dab)
case 6:case 1:return A.h(v,w)}})
return A.i($async$RB,w)},
P(a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="Co-Owner & JV Partner Financial Portal",a4=A.na(2,a2,"$"),a5=A.r(a9),a6=a1.z,a7=A.a6X(a9),a8=a1.f
a8===$&&A.n()
x=y.S
w=J.it(5,x)
for(v=0;v<5;++v)w[v]=A.bt(new A.Z(Date.now(),0,!1))-v
u=A.B(w)
t=u.i("y<1,V<v>>")
u=A.t(new A.y(w,u.i("V<v>(1)").a(new C.dJU()),t),t.i("Y.E"))
t=y.p
x=A.a([new A.kV(A.hR(a2,a2,a2,a2,!1,!1,u,new C.dJV(a1),a2,a2,a8,x),a2)],t)
a8=a6!=null
if(a8){u=a1.w
s=u?a2:a1.gbCW()
x.push(A.bh(u?B.cq:B.kZ,a2,D.dw1,s,a2))}u=A.a([],t)
s=!a8||a1.x
r=a5.ax
if(s){s=A.a_(14)
q=r.to
if(q==null){q=r.L
if(q==null)q=r.k3}p=a1.e
p===$&&A.n()
p=A.a2(a2,B.v,!1,a2,!0,B.k,a2,A.a3(),p,a2,a2,a2,a2,a2,2,D.bnd,B.n,!0,a2,!0,a2,!1,a2,B.D,a2,a2,a2,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,a2,a2,new C.dJW(a1),a2,!1,a2,a2,!1,a2,!0,a2,B.x,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,B.p,a2,B.E,a2,a2,a2,a2)
p=A.a([new A.aQ(D.axC,p,a2),A.aV(B.r8,a2,D.dW_,a1.r?a2:a1.gaUT(),a2)],t)
if(a8)p.push(A.aI(!1,B.a6,a2,a2,!0,a2,a2,new C.dJX(a1),a2,a2))
u.push(A.av(new A.P(B.a7,A.a6(B.N,p,B.Y,10,12),a2),a2,a2,0,a2,a2,new A.cG(s,new A.bv(q,1,B.ag,-1))))}else{s=r.RG
s=(s==null?r.k2:s).E(0.55)
q=A.a_(12)
u.push(A.a7(a2,A.a6(B.am,A.a([A.E(A.a([A.R(B.dI,r.b,a2,17),B.O,A.c("Verified Co-Owner Session ("+a6.d+")",a2,a2,a2,a2,B.bN,a2,a2,a2)],t),B.m,B.h,B.J,0,a2),A.bO(B.a2p,D.e4G,new C.dJY(a1),A.ih(a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,B.T))],t),B.Y,6,10),B.C,a2,a2,new A.ab(s,a2,a2,q,a2,a2,B.F),a2,a2,a2,a2,B.qp,a2,a2,a2))}if(a1.r)u.push(D.cVJ)
else{s=a1.y
if(s!=null)u.push(new A.P(E.Wm,new A.eC("Partner Portal Statement Unavailable",a2,s,a1.gaUT(),"Retry",a2),a2))
else if(a8){a8=r.d
a8=(a8==null?r.b:a8).E(0.35)
s=a6.c
q=a5.ok
p=q.f
s=A.a6(B.N,A.a([A.c(s,a2,a2,a2,a2,p==null?a2:p.aP(B.K),a2,a2,a2),A.bi(D.bgN,a2,A.c(a6.d+" \u2022 "+B.d.p(a6.f,1)+"% Share",a2,a2,a2,a2,A.aB(a2),a2,a2,a2),a2,a2,a2,a2,a2,a2,a2),A.bi(a2,a2,A.c("Tax Year "+a6.r+" CAD",a2,a2,a2,a2,A.aB(a2),a2,a2,a2),a2,a2,a2,a2,a2,a2,a2)],t),B.Y,8,10)
p=a6.w
o=q.z
a8=A.av(new A.P(B.dN,A.z(A.a([s,B.Q,A.c(p,a2,a2,a2,a2,o==null?a2:o.aP(B.a4),a2,a2,a2)],t),B.u,B.h,B.j,0,B.l),a2),a2,a8,a2,a2,a2,a2)
s=a4.R(a6.as)
p=a4.R(a6.x)
o=r.b
n=a4.R(a6.at)
m=a4.R(a6.y)
l=r.CW
if(l==null)l=r.y
k=a4.R(a6.ax)
j=a4.R(a6.z)
i=a6.ay
h=i>=0
g=h?"Net Partner Payout (CAD)":"Net Capital Call (CAD)"
i=a4.R(i)
f=a4.R(a6.Q)
h=h?o:r.fy
h=A.a6(B.N,A.a([new C.Vx("Allocated Gross Rent",s,"100% Property: "+p,o,B.eg,a2),new C.Vx("Allocated T776 Expenses & Fees","-"+n,"100% Property: -"+m,l,B.dR,a2),new C.Vx("Allocated Capital Reserve","-"+k,"100% Holdback: -"+j,r.y,B.oy,a2),new C.Vx(g,i,"100% Net Cash Flow: "+f,h,B.fU,a2)],t),B.W,12,12)
f=a6.CW
i=f.length
q=q.w
s=q==null?a2:q.aP(B.K)
s=A.a([B.Z,a8,B.Z,h,B.bZ,A.c("Distribution Settlements & Co-Owner Sign-Offs ("+i+")",a2,a2,a2,a2,s,a2,a2,a2),B.Q],t)
a8=f.length
if(a8===0)s.push(D.aTt)
else for(e=0;e<f.length;f.length===a8||(0,A.X)(f),++e){d=f[e]
r=a4.R(d.e)
r=A.c(d.d+" \u2022 Net Distributable "+r+" CAD",a2,a2,a2,a2,B.bV.fu(B.cK),a2,a2,a2)
q=d.f
p=A.a([A.bi(a2,a2,A.c(q,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2,a2,a2,a2,B.T)],t)
if(q.toLowerCase()!=="settled")p.push(A.bh(B.Bg,a2,D.dZG,new C.dJZ(a1,d),a2))
r=A.a([new A.nl(B.am,10,8,B.Y,A.a([r,new A.nl(B.N,8,6,B.Y,p,a2)],t),a2)],t)
q=d.x
if(q.length!==0){p=A.B(q)
o=p.i("y<1,eV>")
q=A.t(new A.y(q,p.i("eV(1)").a(new C.dK_(a5,a4)),o),o.i("Y.E"))
B.c.q(r,A.a([B.kr,new A.nl(B.N,8,6,B.W,q,a2)],t))}s.push(new A.cv(a2,a2,a2,a2,B.bA,new A.P(B.ba,A.z(r,B.u,B.h,B.j,0,B.l),a2),a2))}B.c.q(u,s)}}u.push(B.bZ)
a8=a1.as
s=a8?a2:a1.gbFS()
u.push(A.E(A.a([D.aUP,A.bh(D.b3v,a2,A.c(a8?"Generating...":"Generate This Month",a2,a2,a2,a2,a2,a2,a2,a2),s,a2)],t),B.m,B.h,B.j,0,a2))
u.push(B.Q)
if(J.bD(a1.Q))u.push(D.aBC)
else B.c.q(u,J.bb(a1.Q,new C.dK0(a4),y.l))
a0=new A.c9(A.eW(u,a2,B.x,a2,a2,B.U,!1),1040,a2,a2)
if(a7)return A.cL(x,a2,a0,a2,a2,a2,B.i5,!1,B.ax,a2,"Review co-ownership equity shares, CRA Form T776 allocations, and monthly partner settlements",a3)
a8=A.a([],t)
for(u=x.length,e=0;e<x.length;x.length===u||(0,A.X)(x),++e)a8.push(new A.P(B.IG,x[e],a2))
return A.kH(new A.Af(a3,"Canadian CRA Form T776 Partnership Splits & Settlements",B.i5,a8,a2,a2),a2,a0,a2,a2,a2,a2,a2,a2,!0)}}
C.Vx.prototype={
P(d){var x=this,w=null,v=x.f,u=y.p
return A.aU(A.av(new A.P(B.ba,A.z(A.a([A.E(A.a([A.R(x.r,v,w,18),B.aI,A.a1(A.c(x.c,w,w,w,w,B.c9,w,w,w),1)],u),B.m,B.h,B.j,0,w),B.Q,A.c(x.d,w,w,w,w,A.aB(A.K(w,w,v,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w),B.ar,A.c(x.e,w,w,w,w,A.aB(A.K(w,w,A.r(d).cy,w,w,w,w,w,w,w,w,11,w,w,w,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],u),B.u,B.h,B.j,0,B.l),w),w,w,w,w,w,w),w,225)}}
var z=a.updateTypes(["aZ<~>()","cv(xO)","Sy(Q<m,@>)","xO(Q<m,@>)"])
C.dJJ.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.dJH.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dJI.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
if(J.bK(x))w.Q=x},
$S:0}
C.dJK.prototype={
$0(){var x=this.a
x.y="Enter your scoped Co-Owner Partner Portal token (e.g., PARTNER-1-...)."
x.z=null},
$S:0}
C.dJL.prototype={
$0(){var x=this.a
x.r=!0
x.y=null},
$S:0}
C.dJM.prototype={
$0(){var x,w=this.a
w.r=!1
x=this.b
w.z=x
if(x!=null)w.x=!1
else w.y="Partner Portal link was not found, has expired, or has been revoked by the property manager."},
$S:0}
C.dJF.prototype={
$0(){return this.a.w=!0},
$S:0}
C.dJG.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dJP.prototype={
$1(d){var x,w,v,u=this,t=null
y.r.a(d)
x=A.c("Sign Off Distribution ("+u.a.d+")",t,t,t,t,t,t,t,t)
w=u.b
v=y.p
w=A.z(A.a([A.c("Confirm your "+B.d.p(w.f,1)+"% co-ownership allocation for "+w.c+".",t,t,t,t,B.bG,t,t,t),B.H,A.a2(t,B.v,!1,t,!0,B.k,t,A.a3(),u.c,t,t,t,t,t,2,D.buO,B.n,!0,t,!0,t,!1,t,B.D,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.x,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.E,t,t,t,t),B.V,A.a2(t,B.v,!1,t,!0,B.k,t,A.a3(),u.d,t,t,t,t,t,2,D.bl2,B.n,!0,t,!0,t,!1,t,B.D,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,t,t,t,t,!1,t,t,!1,t,!0,t,B.x,t,t,t,t,t,t,t,t,t,t,t,t,!0,B.p,t,B.E,t,t,t,t)],v),B.a8,B.h,B.J,0,B.l)
return A.aS(A.a([A.aI(!1,B.a6,t,t,!0,t,t,new C.dJN(d),t,t),A.aV(B.a08,t,D.ebc,new C.dJO(d),t)],v),t,new A.aQ(B.cG,w,t),t,t,t,!0,t,x,t)},
$S:12}
C.dJN.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dJO.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dJU.prototype={
$1(d){var x=null
A.az(d)
return A.bj(A.c("Tax Year "+d,x,x,x,x,A.aB(x),x,x,x),d,y.S)},
$S:99}
C.dJV.prototype={
$1(d){var x,w
A.af(d)
if(d==null)return
x=this.a
x.l(new C.dJT(x,d))
w=x.e
w===$&&A.n()
if(B.b.j(w.a.a).length!==0)x.Di()},
$S:4}
C.dJT.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dJW.prototype={
$1(d){return this.a.Di()},
$S:2}
C.dJX.prototype={
$0(){var x=this.a
return x.l(new C.dJS(x))},
$S:0}
C.dJS.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dJY.prototype={
$0(){var x=this.a
return x.l(new C.dJR(x))},
$S:0}
C.dJR.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dJZ.prototype={
$0(){return this.a.RB(this.b)},
$S:0}
C.dK_.prototype={
$1(d){var x,w,v,u,t,s=null
y.i.a(d)
x=d.e
w=x.toLowerCase()==="signedoff"
v=w?B.d4:B.jB
u=this.a.ax
if(w)u=u.b
else{t=u.CW
u=t==null?u.y:t}return A.bi(A.R(v,u,s,16),s,A.c(d.b+" ("+B.d.p(d.c,1)+"%): "+this.b.R(d.d)+" \u2022 "+x,s,s,s,s,A.aB(s),s,s,s),s,s,s,s,s,s,s)},
$S:2466}
C.dK0.prototype={
$1(d){var x,w,v=null
y.t.a(d)
x=A.c(d.c+" \u2022 "+d.d,v,v,v,v,v,v,v,v)
w=this.a
return A.av(A.bu(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,A.c("Rent: "+w.R(d.e)+" \u2022 Exp: "+w.R(d.f)+" \u2022 Net: "+w.R(d.w),v,v,v,v,v,v,v,v),v,x,v,v,A.au(v,v,v,B.w5,v,v,new C.dJQ(d),v,v,v,"Export PDF",v),v),v,v,v,v,B.bA,v)},
$S:z+1}
C.dJQ.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(C.aBu(u.a),$async$$0)
case 2:t=e
x=t!=null&&!B.ay.gaq(t)?3:4
break
case 3:x=5
return A.b(A.Dm(t,"Owner_Statement_"+u.d+"_Prop_"+u.b+".pdf"),$async$$0)
case 5:case 4:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"h3F","fNu",2)
x(C,"fAh","fMG",3)
var v
w(v=C.akv.prototype,"gbFS","agq",0)
w(v,"gaUT","Di",0)
w(v,"gbCW","a02",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aC,[C.Sy,C.xO])
w(C.GJ,A.aA)
w(C.akv,A.a0)
x(A.lC,[C.dJJ,C.dJH,C.dJI,C.dJK,C.dJL,C.dJM,C.dJF,C.dJG,C.dJN,C.dJO,C.dJT,C.dJX,C.dJS,C.dJY,C.dJR,C.dJZ,C.dJQ])
x(A.iQ,[C.dJP,C.dJU,C.dJV,C.dJW,C.dK_,C.dK0])
w(C.Vx,A.bl)})()
A.o0(b.typeUniverse,JSON.parse('{"GJ":{"aA":[],"x":[],"I":[]},"akv":{"a0":["GJ"],"a0.T":"GJ"},"Vx":{"bl":[],"x":[],"I":[]}}'))
var y=(function rtii(){var x=A.b2
return{r:x("a4"),i:x("x9"),s:x("a5<m>"),p:x("a5<x>"),z:x("U<xO>"),j:x("U<@>"),P:x("Q<m,@>"),f:x("Q<@,@>"),t:x("xO"),u:x("Sy"),N:x("m"),l:x("x"),q:x("np"),y:x("w"),A:x("@"),S:x("v"),Y:x("xa?"),g:x("U<@>?"),K:x("hA?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.axC=new A.b6(240,680,0,1/0)
D.dMO=new A.d('No monthly statements generated yet. Click "Generate This Month" to compute gross rent, CRA expenses, management fees, and co-owner % splits.',null,null,null,null,null,null,null,null,null,null)
D.cUB=new A.P(B.ba,D.dMO,null)
D.aBC=new A.cv(null,null,null,null,null,D.cUB,null)
D.aTt=new A.oX(B.ds,"No distribution settlements issued yet","Monthly or quarterly co-owner distribution settlements will appear here once finalized by the property manager.",null,null,null,null,null)
D.dDu=new A.d("Monthly Co-Owner Statements (CRA T776)",null,B.e4,null,null,null,null,null,null,null,null)
D.aUP=new A.by(1,B.ai,D.dDu,null)
D.b3v=new A.A(B.At,18,null,null,null)
D.bgN=new A.A(B.uO,16,null,null,null)
D.bl2=new A.J(null,null,null,"Interac e-Transfer / EFT Reference (Optional)",null,null,null,null,null,null,"e.g., ET-904812",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bnd=new A.J(null,null,null,"Scoped Partner Portal Token",null,null,null,null,null,null,"PARTNER-1-...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,B.rd,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.buO=new A.J(null,null,null,"Co-Owner Legal / Sign-Off Name",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.wL=x([],A.b2("a5<xO>"))
D.cVJ=new A.P(B.In,B.xI,null)
D.dFI=new A.d("Could not record settlement sign-off.",null,null,null,null,null,null,null,null,null,null)
D.dab=new A.bo(D.dFI,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dxo=new A.d("Unable to generate PDF statement right now.",null,null,null,null,null,null,null,null,null,null)
D.dcI=new A.bo(D.dxo,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dw1=new A.d("CRA T776 PDF Statement",null,null,null,null,null,null,null,null,null,null)
D.dW_=new A.d("Load Statement",null,null,null,null,null,null,null,null,null,null)
D.dZG=new A.d("Sign Off Share",null,null,null,null,null,null,null,null,null,null)
D.e4G=new A.d("Switch Token",null,null,null,null,null,null,null,null,null,null)
D.ebc=new A.d("Approve & Sign Off",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["DLNdRRRQUoT1IX1mENiBufKfzn8="]=a.current})($__dart_deferred_initializers__);