((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
eV9(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u){return new B.kI(t,p,q,u,s,h,f,l,e,n,o,g,d,r)},
eVa(a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g="occupancyId",f="OccupancyId",e="monthlyRent",d="MonthlyRent",a0="collectedRentToDate",a1="CollectedRentToDate",a2=new B.btc(),a3=J.ad(a5),a4=a3.h(a5,"unitId")
a4=A.h0(a4==null?a3.h(a5,"UnitId"):a4)
x=a3.h(a5,"propertyId")
x=A.h0(x==null?a3.h(a5,"PropertyId"):x)
w=a3.h(a5,"propertyName")
if(w==null)w=a3.h(a5,"PropertyName")
w=J.p(w==null?"Property":w)
v=a3.h(a5,"unitName")
if(v==null)v=a3.h(a5,"UnitName")
v=J.p(v==null?"Unit":v)
u=a3.h(a5,"tenantName")
if(u==null)u=a3.h(a5,"TenantName")
u=J.p(u==null?"Vacant":u)
t=a3.h(a5,"isRented")
if(t==null)t=a3.h(a5,"IsRented")
if(t==null)t=a3.h(a5,"isOccupied")
t=J.C(t==null?a3.h(a5,"IsOccupied"):t,!0)
s=a3.h(a5,g)
if((s==null?a3.h(a5,f):s)!=null){s=a3.h(a5,g)
s=A.h0(s==null?a3.h(a5,f):s)}else s=null
r=a3.h(a5,"baseRent")
if(r==null)r=a3.h(a5,"BaseRent")
if(r==null)r=a3.h(a5,e)
r=A.cJ(r==null?a3.h(a5,d):r)
q=a3.h(a5,"marketRent")
if(q==null)q=a3.h(a5,"MarketRent")
if(q==null)q=a3.h(a5,e)
q=A.cJ(q==null?a3.h(a5,d):q)
p=a3.h(a5,"balance")
if(p==null)p=a3.h(a5,"Balance")
if(p==null)p=a3.h(a5,"arrearsBalance")
p=A.cJ(p==null?a3.h(a5,"ArrearsBalance"):p)
o=a3.h(a5,"paidThisMonth")
if(o==null)o=a3.h(a5,"PaidThisMonth")
if(o==null)o=a3.h(a5,a0)
o=A.cJ(o==null?a3.h(a5,a1):o)
n=a3.h(a5,"paidYtd")
if(n==null)n=a3.h(a5,"PaidYtd")
if(n==null)n=a3.h(a5,a0)
n=A.cJ(n==null?a3.h(a5,a1):n)
m=a3.h(a5,"lastPaymentDate")
m=a2.$1(m==null?a3.h(a5,"LastPaymentDate"):m)
l=a3.h(a5,"daysPastDue")
l=A.h0(l==null?a3.h(a5,"DaysPastDue"):l)
k=a3.h(a5,"agingBucket")
if(k==null)k=a3.h(a5,"AgingBucket")
k=J.p(k==null?"Current":k)
j=a3.h(a5,"recommendedNoticeType")
if(j==null)j=a3.h(a5,"RecommendedNoticeType")
j=J.p(j==null?"":j)
i=a3.h(a5,"leaseStartDate")
i=a2.$1(i==null?a3.h(a5,"LeaseStartDate"):i)
h=a3.h(a5,"leaseEndDate")
return B.eV9(k,p,r,l,t,m,a2.$1(h==null?a3.h(a5,"LeaseEndDate"):h),i,q,s,o,n,x,w,j,u,a4,v)},
eVb(d){var x,w,v,u,t,s,r,q,p,o,n,m="portfolioId",l="PortfolioId",k="propertyId",j="PropertyId",i="totalCollectedRentToDate",h="TotalCollectedRentToDate",g=J.ad(d),f=g.h(d,"items")
if(f==null)f=g.h(d,"Items")
x=A.a([],y.D)
if(y.i.b(f))for(w=J.as(f),v=y.B,u=y.y,t=y.w,s=y.b;w.A();){r=w.gG(w)
if(u.b(r))C.c.n(x,B.eVa(r))
else if(v.b(r))C.c.n(x,B.eVa(A.bp(r,t,s)))}w=g.h(d,m)
if((w==null?g.h(d,l):w)!=null){w=g.h(d,m)
A.h0(w==null?g.h(d,l):w)}w=g.h(d,k)
if((w==null?g.h(d,j):w)!=null){w=g.h(d,k)
w=A.h0(w==null?g.h(d,j):w)}else w=null
v=g.h(d,"totalUnits")
v=A.h0(v==null?g.h(d,"TotalUnits"):v)
u=g.h(d,"occupiedUnits")
u=A.h0(u==null?g.h(d,"OccupiedUnits"):u)
t=g.h(d,"delinquentUnits")
t=A.h0(t==null?g.h(d,"DelinquentUnits"):t)
s=g.h(d,"totalScheduledMonthlyRent")
if(s==null)s=g.h(d,"TotalScheduledMonthlyRent")
if(s==null)s=g.h(d,"totalMonthlyScheduledRent")
s=A.cJ(s==null?g.h(d,"TotalMonthlyScheduledRent"):s)
q=g.h(d,"totalCollectedThisMonth")
if(q==null)q=g.h(d,"TotalCollectedThisMonth")
if(q==null)q=g.h(d,i)
q=A.cJ(q==null?g.h(d,h):q)
p=g.h(d,"totalCollectedYtd")
if(p==null)p=g.h(d,"TotalCollectedYtd")
if(p==null)p=g.h(d,i)
p=A.cJ(p==null?g.h(d,h):p)
o=g.h(d,"totalArrears")
if(o==null)o=g.h(d,"TotalArrears")
if(o==null)o=g.h(d,"totalArrearsBalance")
o=A.cJ(o==null?g.h(d,"TotalArrearsBalance"):o)
n=g.h(d,"arrearsByBucket")
return new B.YO(w,v,u,t,s,q,p,o,A.KQ(n==null?g.h(d,"ArrearsByBucket"):n),x)},
awg(d,e){var x=0,w=A.i(y.q),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$awg=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:n=y.w
m=A.J(n,n)
if(d>0)m.k(0,"portfolioId",C.t.t(d))
if(e!=null&&e>0)m.k(0,"propertyId",C.t.t(e))
p=A.eo(null,null,null,null,null,null,m,null,null).f
if(p==null)p=""
s=p.length===0?"/api/v1/reports/rent-roll":"/api/v1/reports/rent-roll?"+p
u=4
x=7
return A.b($.kR().a8(0,s),$async$awg)
case 7:r=g
if(r.b===200){m=r
m=A.S(A.R(m.e)).C(0,m.w).length!==0}else m=!1
if(m){m=r
q=C.D.M(0,A.S(A.R(m.e)).C(0,m.w),null)
if(y.y.b(q)){n=B.eVb(q)
v=n
x=1
break}else if(y.B.b(q)){n=B.eVb(A.bp(q,n,y.b))
v=n
x=1
break}}u=2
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
return A.h($async$awg,w)},
kI:function kI(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.at=o
_.ax=p
_.ay=q},
btc:function btc(){},
YO:function YO(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[20],B)
D=c[33]
B.kI.prototype={
gaU(){return this.a},
gah(){return this.b},
gbm(d){return this.c},
gbA(){return this.d},
gCv(){return this.w}}
B.YO.prototype={
gah(){return this.b}}
var z=a.updateTypes([])
B.btc.prototype={
$1(d){if(d==null)return null
return A.bV(J.p(d))},
$S:2280};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.ay,[B.kI,B.YO])
w(B.btc,A.iv)})()
var y={D:A.b2("a3<kI>"),i:A.b2("V<@>"),y:A.b2("P<m,@>"),B:A.b2("P<@,@>"),w:A.b2("m"),b:A.b2("@"),q:A.b2("YO?")};(function constants(){var x=a.makeConstList
D.FA=new A.Ae(C.b6,null)
D.Yg=new A.z(C.Im,16,null,null,null)
D.dur=new A.d("Heating Oil / Waste",null,null,null,null,null,null,null,null,null,null)
D.Tm=new A.Q("Heating Oil / Waste",D.dur,C.S,null,A.b2("Q<m>"))
D.clx=x([],y.D)
D.apQ=new A.d("Record Payment",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["fl7fU0DaHvkZeOz3h8hCixstAMk="]=a.current})($__dart_deferred_initializers__);