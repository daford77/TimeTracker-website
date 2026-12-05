((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,C={
eJ1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){return new C.En(i,a4,x,a0,k,d,m,t,f,j,e,a3,w,v,n,a1,a2,h,l,a6,r,s,u,o,g,a5)},
oW(d,e){var x
if(typeof d=="number")x=d
else{x=A.bA(A.k(d==null?"":d))
if(x==null)x=e}return x},
f1S(d){return C.eJ2(y.P.a(d))},
eJ2(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=J.aa(a8),a7=a6.h(a8,"id")
if(a7==null)a7=a6.h(a8,"Id")
a7=B.f.D(A.ak(a7==null?0:a7))
x=a6.h(a8,"remoteKey")
if(x==null)x=a6.h(a8,"RemoteKey")
x=J.p(x==null?"":x)
w=a6.h(a8,"propertyId")
if(w==null)w=a6.h(a8,"PropertyId")
w=B.f.D(A.ak(w==null?0:w))
v=a6.h(a8,"propertyName")
if(v==null)v=a6.h(a8,"PropertyName")
v=J.p(v==null?"":v)
u=a6.h(a8,"lenderName")
if(u==null)u=a6.h(a8,"LenderName")
u=J.p(u==null?"":u)
t=a6.h(a8,"accountLast4")
if(t==null)t=a6.h(a8,"AccountLast4")
t=J.p(t==null?"":t)
s=a6.h(a8,"loanType")
if(s==null)s=a6.h(a8,"LoanType")
s=J.p(s==null?"FixedMortgage":s)
r=a6.h(a8,"originalPrincipalCad")
r=C.oW(r==null?a6.h(a8,"OriginalPrincipalCad"):r,0)
q=a6.h(a8,"currentBalanceCad")
q=C.oW(q==null?a6.h(a8,"CurrentBalanceCad"):q,0)
p=a6.h(a8,"interestRatePercent")
p=C.oW(p==null?a6.h(a8,"InterestRatePercent"):p,4.49)
o=a6.h(a8,"compoundingMode")
if(o==null)o=a6.h(a8,"CompoundingMode")
o=J.p(o==null?"SemiAnnualCanadian":o)
n=a6.h(a8,"remainingAmortizationMonths")
if(n==null)n=a6.h(a8,"RemainingAmortizationMonths")
n=B.f.D(A.ak(n==null?264:n))
m=a6.h(a8,"paymentFrequency")
if(m==null)m=a6.h(a8,"PaymentFrequency")
m=J.p(m==null?"Monthly":m)
l=a6.h(a8,"paymentDayOfMonth")
if(l==null)l=a6.h(a8,"PaymentDayOfMonth")
l=B.f.D(A.ak(l==null?1:l))
k=a6.h(a8,"maturityOrRenewalDateUtc")
if(k==null)k=a6.h(a8,"MaturityOrRenewalDateUtc")
k=k==null?null:J.p(k)
j=a6.h(a8,"refinanceCashOutCad")
j=C.oW(j==null?a6.h(a8,"RefinanceCashOutCad"):j,0)
i=a6.h(a8,"refinanceIncomeProducingTracedCad")
i=C.oW(i==null?a6.h(a8,"RefinanceIncomeProducingTracedCad"):i,0)
h=a6.h(a8,"financingFeesPaidCad")
h=C.oW(h==null?a6.h(a8,"FinancingFeesPaidCad"):h,0)
g=a6.h(a8,"linkedBankAccountId")
if(g==null)g=A.ap(a6.h(a8,"LinkedBankAccountId"))
g=g==null?null:J.f0(g)
f=a6.h(a8,"syncToCashFlowGuardian")
f=J.D(f==null?a6.h(a8,"SyncToCashFlowGuardian"):f,!1)
e=a6.h(a8,"monthlyPaymentCad")
e=C.oW(e==null?a6.h(a8,"MonthlyPaymentCad"):e,0)
d=a6.h(a8,"monthlyInterestPortionCad")
d=C.oW(d==null?a6.h(a8,"MonthlyInterestPortionCad"):d,0)
a0=a6.h(a8,"monthlyPrincipalPortionCad")
a0=C.oW(a0==null?a6.h(a8,"MonthlyPrincipalPortionCad"):a0,0)
a1=a6.h(a8,"overallLine8710DeductiblePercent")
a1=C.oW(a1==null?a6.h(a8,"OverallLine8710DeductiblePercent"):a1,100)
a2=a6.h(a8,"monthlyDeductibleInterestLine8710Cad")
a2=C.oW(a2==null?a6.h(a8,"MonthlyDeductibleInterestLine8710Cad"):a2,0)
a3=a6.h(a8,"monthlyIta201eFinancingFeeSliceCad")
a3=C.oW(a3==null?a6.h(a8,"MonthlyIta201eFinancingFeeSliceCad"):a3,0)
a4=a6.h(a8,"daysUntilRenewal")
if(a4==null)a4=A.ap(a6.h(a8,"DaysUntilRenewal"))
a4=a4==null?null:J.f0(a4)
a5=a6.h(a8,"renewalAlertSeverity")
a6=a5==null?a6.h(a8,"RenewalAlertSeverity"):a5
return C.eJ1(t,o,q,a4,h,a7,p,u,g,s,k,a2,d,a3,e,a0,r,a1,l,m,w,v,j,i,n,x,J.p(a6==null?"Healthy":a6),!f)},
eJ3(d){var x,w,v,u,t,s,r=J.aa(d),q=r.h(d,"loans")
if(q==null)q=r.h(d,"Loans")
x=r.h(d,"totalActiveLoans")
if(x==null)x=r.h(d,"TotalActiveLoans")
B.f.D(A.ak(x==null?0:x))
x=r.h(d,"totalMortgageBalanceCad")
x=C.oW(x==null?r.h(d,"TotalMortgageBalanceCad"):x,0)
w=r.h(d,"totalMonthlyDebtServiceCad")
w=C.oW(w==null?r.h(d,"TotalMonthlyDebtServiceCad"):w,0)
v=r.h(d,"totalMonthlyInterestCad")
C.oW(v==null?r.h(d,"TotalMonthlyInterestCad"):v,0)
v=r.h(d,"totalMonthlyPrincipalPaydownCad")
v=C.oW(v==null?r.h(d,"TotalMonthlyPrincipalPaydownCad"):v,0)
u=r.h(d,"totalMonthlyDeductibleLine8710Cad")
u=C.oW(u==null?r.h(d,"TotalMonthlyDeductibleLine8710Cad"):u,0)
t=r.h(d,"weightedAverageRatePercent")
t=C.oW(t==null?r.h(d,"WeightedAverageRatePercent"):t,0)
s=r.h(d,"upcomingRenewalsCount")
r=s==null?r.h(d,"UpcomingRenewalsCount"):s
B.f.D(A.ak(r==null?0:r))
if(y.j.b(q)){r=J.b8(q,y.P)
s=r.$ti
s=A.b4(r,s.i("En(q.E)").a(C.fhc()),s.i("q.E"),y.m)
r=A.t(s,A.G(s).i("q.E"))}else r=D.a7l
return new C.a6U(x,w,v,u,t,r)},
En:function En(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dy=a0
_.fr=a1
_.fx=a2
_.go=a3
_.id=a4},
a6U:function a6U(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.x=i},
bd5:function bd5(d){this.a=d},
auP(a1){var x=0,w=A.i(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$auP=A.j(function(a2,a3){if(a2===1)return A.e(a3,w)
for(;;)switch(x){case 0:e=new A.fn(new A.at())
a0=J
x=3
return A.b(e.azN(a1>0?a1:null),$async$auP)
case 3:d=a0.ar(a3,new C.bh7())
d=A.v2(d,80,d.$ti.i("q.E"))
u=A.t(d,A.G(d).i("q.E"))
d=A.E(u)
x=4
return A.b(A.db(new A.z(u,d.i("aY<mk?>(1)").a(new C.bh8(e)),d.i("z<1,aY<mk?>>")),y.W),$async$auP)
case 4:t=a3
s=A.a([],y.Z)
for(d=J.aa(t),r=0;r<u.length;++r){q=u[r]
p=d.h(t,r)
o=q.z
if(o==null){o=p==null?null:p.ay
n=o}else n=o
if(n==null)n=0
o=q.a
m=q.b
if(m==null)m=p==null?null:p.a
l=q.e
if(l==null)l="Property"
k=q.f
if(k==null)k="Unit "+o
j=q.x
if(j==null)j=p==null?null:p.y
if(j==null)j="\u2014"
i=p==null
h=i?null:p.CW
if(h==null)h=n
g=q.y
if(g==null)g=0
f=i?null:p.cy
if(f==null)f=0
i=i?null:p.aw
if((i==null?0:i)>0){i=p.aw
i.toString}else i=1
B.c.n(s,new C.jC(o,m,l,k,j,h,n,g,f,i))}B.c.b8(s,new C.bh9())
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$auP,w)},
f3k(d){var x,w=d.at
if(w==null)w=""
x=(d.y+" "+w+" "+d.z).toLowerCase()
if(B.b.m(x,"water")||B.b.m(x,"sewer"))return"Water & Sewer"
if(B.b.m(x,"gas"))return"Natural Gas"
if(B.b.m(x,"hydro")||B.b.m(x,"electric"))return"Electricity"
if(B.b.m(x,"trash")||B.b.m(x,"waste"))return"Waste"
return"Other Utilities"},
f3j(d){var x,w
y._.a(d)
x=d.at
if(x==null)x=""
w=(d.y+" "+x).toLowerCase()
return B.b.m(w,"util")||B.b.m(w,"water")||B.b.m(w,"hydro")||B.b.m(w,"electric")},
f3l(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=Date.now(),k=new C.bh6(),j=k.$1(new A.X(l,0,!1))
l=y.N
x=A.K(l,y.o)
w=y.cn
v=A.K(l,w)
for(l=J.ar(d,C.fhK()),u=J.as(l.a),l=new A.hR(u,l.b,l.$ti.i("hR<1>"));l.B();){t=u.gG(u)
s=C.f3k(t)
r=t.b
q=""+r+"|"+s
v.k(0,q,new A.aU(r,s,w))
p=x.bu(0,q,new C.bh3())
r=t.x
o=k.$1(r)
n=J.aa(p)
r=n.h(p,k.$1(r))
if(r==null)r=0
n.k(p,o,r+t.r)}m=A.a([],y.ah)
x.bb(0,new C.bh4(j,v,m,e))
B.c.b8(m,new C.bh5())
return m},
jC:function jC(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
v8:function v8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bh7:function bh7(){},
bh8:function bh8(d){this.a=d},
bh9:function bh9(){},
bh6:function bh6(){},
bh3:function bh3(){},
bh4:function bh4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bh0:function bh0(d){this.a=d},
bh1:function bh1(){},
bh2:function bh2(){},
bh5:function bh5(){},
aQy(d,e){return C.fir(d,e)},
fir(d,e){var x=0,w=A.i(y.H),v,u,t,s,r,q
var $async$aQy=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u={}
t=new A.Nv(new A.at())
s=A.mO(2,null,"$")
x=3
return A.b(t.Tf(null,e),$async$aQy)
case 3:r=g
q=$.aq()
u.a=null
if(d.e==null){x=1
break}x=4
return A.b(A.aP(null,null,!0,null,new C.eur(u,e,r,new A.H(B.Q,q),new A.H(B.Q,q),new A.H(B.Q,q),new A.H(B.Q,q),new A.H(B.Q,q),new A.H(B.Q,q),t,s),d,null,!0,!0,y.H),$async$aQy)
case 4:case 1:return A.f(v,w)}})
return A.h($async$aQy,w)},
eur:function eur(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
euq:function euq(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
eun:function eun(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
eum:function eum(d,e){this.a=d
this.b=e},
euo:function euo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eup:function eup(d){this.a=d},
f_u(){return new C.DH(null)},
DH:function DH(d){this.a=d},
adW:function adW(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=$
_.f=null
_.r=6
_.w=55
_.x=250
_.y=e
_.z=f
_.Q="By Occupant Headcount"
_.as="Water/Sewer"
_.at=10
_.ax=null
_.ay=g
_.ch=h
_.CW=i
_.cy=_.cx=null
_.db="All"
_.dx=!0
_.dy=null
_.fr=j
_.go=_.fy=_.fx=null
_.id=k
_.k1=l
_.k2=m
_.k3=!1
_.k4=null
_.ok=n
_.c=_.a=null},
cqR:function cqR(d){this.a=d},
cqS:function cqS(d,e){this.a=d
this.b=e},
cqT:function cqT(d,e){this.a=d
this.b=e},
cr8:function cr8(d){this.a=d},
cr9:function cr9(d){this.a=d},
cpv:function cpv(){},
cpw:function cpw(){},
cpx:function cpx(){},
cpB:function cpB(){},
cpC:function cpC(d,e){this.a=d
this.b=e},
cpD:function cpD(d){this.a=d},
cpu:function cpu(d){this.a=d},
cpE:function cpE(d){this.a=d},
cpt:function cpt(d,e){this.a=d
this.b=e},
cpq:function cpq(d,e){this.a=d
this.b=e},
cpF:function cpF(d){this.a=d},
cpG:function cpG(d,e,f){this.a=d
this.b=e
this.c=f},
cps:function cps(d,e,f){this.a=d
this.b=e
this.c=f},
cpH:function cpH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cpr:function cpr(d,e,f){this.a=d
this.b=e
this.c=f},
cpI:function cpI(){},
cpy:function cpy(){},
cpz:function cpz(){},
cpA:function cpA(){},
cp7:function cp7(){},
cp8:function cp8(d){this.a=d},
cp9:function cp9(){},
cpp:function cpp(d){this.a=d},
cph:function cph(d){this.a=d},
cpi:function cpi(d,e,f){this.a=d
this.b=e
this.c=f},
cp6:function cp6(d){this.a=d},
cpj:function cpj(){},
cpk:function cpk(d,e,f){this.a=d
this.b=e
this.c=f},
cpl:function cpl(){},
cpm:function cpm(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cpn:function cpn(d){this.a=d},
cp5:function cp5(d,e){this.a=d
this.b=e},
cpo:function cpo(d){this.a=d},
cp4:function cp4(d,e){this.a=d
this.b=e},
cpa:function cpa(d,e){this.a=d
this.b=e},
cp3:function cp3(d,e){this.a=d
this.b=e},
cpb:function cpb(d,e){this.a=d
this.b=e},
cp2:function cp2(d,e){this.a=d
this.b=e},
cpc:function cpc(){},
cpd:function cpd(d){this.a=d},
cp1:function cp1(d,e){this.a=d
this.b=e},
cpe:function cpe(d){this.a=d},
cp0:function cp0(d,e){this.a=d
this.b=e},
cpf:function cpf(d){this.a=d},
cp_:function cp_(d,e){this.a=d
this.b=e},
cpg:function cpg(d){this.a=d},
coZ:function coZ(d,e){this.a=d
this.b=e},
cqQ:function cqQ(d,e,f){this.a=d
this.b=e
this.c=f},
cqN:function cqN(d){this.a=d},
cqO:function cqO(d,e){this.a=d
this.b=e},
cqP:function cqP(d,e,f){this.a=d
this.b=e
this.c=f},
cqg:function cqg(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cpY:function cpY(){},
cpZ:function cpZ(){},
cq_:function cq_(d,e){this.a=d
this.b=e},
cpU:function cpU(d,e,f){this.a=d
this.b=e
this.c=f},
cpV:function cpV(d){this.a=d},
cpN:function cpN(d,e){this.a=d
this.b=e},
cpW:function cpW(d){this.a=d},
cpM:function cpM(d,e){this.a=d
this.b=e},
cpX:function cpX(d){this.a=d},
cpL:function cpL(d,e){this.a=d
this.b=e},
cq8:function cq8(d){this.a=d},
cq9:function cq9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cpT:function cpT(d){this.a=d},
cqa:function cqa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqb:function cqb(d,e){this.a=d
this.b=e},
cqc:function cqc(d,e,f){this.a=d
this.b=e
this.c=f},
cpS:function cpS(d,e){this.a=d
this.b=e},
cqd:function cqd(d,e){this.a=d
this.b=e},
cqe:function cqe(d,e){this.a=d
this.b=e},
cpR:function cpR(){},
cqf:function cqf(d){this.a=d},
cq0:function cq0(d){this.a=d},
cq1:function cq1(d,e){this.a=d
this.b=e},
cq2:function cq2(d,e){this.a=d
this.b=e},
cq3:function cq3(d,e){this.a=d
this.b=e},
cpQ:function cpQ(){},
cq4:function cq4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cq5:function cq5(){},
cq6:function cq6(){},
cq7:function cq7(d,e,f){this.a=d
this.b=e
this.c=f},
cpP:function cpP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cpK:function cpK(d){this.a=d},
cpJ:function cpJ(){},
cpO:function cpO(d){this.a=d},
cr5:function cr5(d){this.a=d},
cr6:function cr6(d,e){this.a=d
this.b=e},
cr7:function cr7(d){this.a=d},
cqp:function cqp(){},
cqq:function cqq(d){this.a=d},
cqr:function cqr(){},
cqC:function cqC(){},
cqL:function cqL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqE:function cqE(){},
cqF:function cqF(){},
cqG:function cqG(){},
cqH:function cqH(){},
cqI:function cqI(d){this.a=d},
cqJ:function cqJ(d,e,f){this.a=d
this.b=e
this.c=f},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqK:function cqK(d){this.a=d},
cqs:function cqs(d){this.a=d},
cqt:function cqt(){},
cqu:function cqu(d){this.a=d},
cqn:function cqn(d,e){this.a=d
this.b=e},
cqv:function cqv(d){this.a=d},
cqm:function cqm(d,e){this.a=d
this.b=e},
cqw:function cqw(d){this.a=d},
cql:function cql(){},
cqx:function cqx(d){this.a=d},
cqk:function cqk(d,e){this.a=d
this.b=e},
cqy:function cqy(d){this.a=d},
cqj:function cqj(d,e){this.a=d
this.b=e},
cqz:function cqz(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cqh:function cqh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqi:function cqi(d,e){this.a=d
this.b=e},
cqA:function cqA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cqB:function cqB(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cqD:function cqD(d,e,f){this.a=d
this.b=e
this.c=f},
coY:function coY(d,e){this.a=d
this.b=e},
coV:function coV(d){this.a=d},
coU:function coU(d){this.a=d},
coW:function coW(d){this.a=d},
coT:function coT(d){this.a=d},
coX:function coX(d,e,f){this.a=d
this.b=e
this.c=f},
cqM:function cqM(d){this.a=d},
cr4:function cr4(d,e,f){this.a=d
this.b=e
this.c=f},
cr3:function cr3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqY:function cqY(d,e){this.a=d
this.b=e},
cqX:function cqX(d,e){this.a=d
this.b=e},
cqZ:function cqZ(d,e){this.a=d
this.b=e},
cqW:function cqW(d,e){this.a=d
this.b=e},
cr_:function cr_(d,e,f){this.a=d
this.b=e
this.c=f},
cqU:function cqU(d){this.a=d},
cqV:function cqV(d,e){this.a=d
this.b=e},
cr0:function cr0(d){this.a=d},
cr1:function cr1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cr2:function cr2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Wr:function Wr(d){this.a=d},
afr:function afr(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
d7o:function d7o(d){this.a=d},
d7p:function d7p(d,e){this.a=d
this.b=e},
d7D:function d7D(d){this.a=d},
d7E:function d7E(d){this.a=d},
d7C:function d7C(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
d7B:function d7B(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
d7u:function d7u(d){this.a=d},
d7v:function d7v(){},
d7w:function d7w(d,e){this.a=d
this.b=e},
d7t:function d7t(d,e){this.a=d
this.b=e},
d7x:function d7x(d,e){this.a=d
this.b=e},
d7s:function d7s(d,e){this.a=d
this.b=e},
d7y:function d7y(d,e,f){this.a=d
this.b=e
this.c=f},
d7r:function d7r(d,e){this.a=d
this.b=e},
d7z:function d7z(d){this.a=d},
d7A:function d7A(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
d7q:function d7q(d){this.a=d},
d7n:function d7n(d,e){this.a=d
this.b=e},
d7l:function d7l(d){this.a=d},
d7m:function d7m(d){this.a=d},
d7F:function d7F(d){this.a=d},
d7G:function d7G(d,e){this.a=d
this.b=e},
d7H:function d7H(d,e,f){this.a=d
this.b=e
this.c=f},
bmr(d,e,f){var x=0,w=A.i(y.V),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bmr=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=$.lW()
l=$.qA
k=l==null?$.k4().a:l
l=y.N
p=y.z
o=A.K(l,p)
o.k(0,"taxYear",f)
if(k!=null&&k>0)o.k(0,"portfolioId",k)
o.k(0,"includeExpenses",d)
o.k(0,"includeRentPayments",e)
s=o
u=4
x=7
return A.b(m.a8("/api/v1/quickbooks/export-iif",s),$async$bmr)
case 7:r=h
if(r.b===200){m=r
m=A.V(A.U(m.e)).C(0,m.w).length!==0}else m=!1
if(m){m=r
q=B.D.N(0,A.V(A.U(m.e)).C(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.bC.b(q)){m=A.bq(q,l,p)
v=m
x=1
break}}u=2
x=6
break
case 4:u=3
j=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$bmr,w)}},D,F,E,I,K,L,M,N
J=c[1]
A=c[0]
B=c[2]
G=c[40]
H=c[23]
C=a.updateHolder(c[10],C)
D=c[35]
F=c[20]
E=c[36]
I=c[19]
K=c[38]
L=c[39]
M=c[41]
N=c[37]
C.En.prototype={
ad(){var x,w=this,v=A.K(y.N,y.z)
v.k(0,"id",w.a)
x=w.b
if(x.length!==0)v.k(0,"remoteKey",x)
v.k(0,"propertyId",w.c)
v.k(0,"propertyName",w.d)
v.k(0,"lenderName",w.e)
v.k(0,"accountLast4",w.f)
v.k(0,"loanType",w.r)
v.k(0,"originalPrincipalCad",w.w)
v.k(0,"currentBalanceCad",w.x)
v.k(0,"interestRatePercent",w.y)
v.k(0,"compoundingMode",w.z)
v.k(0,"remainingAmortizationMonths",w.Q)
v.k(0,"paymentFrequency",w.as)
v.k(0,"paymentDayOfMonth",w.at)
x=w.ax
if(x!=null)v.k(0,"maturityOrRenewalDateUtc",x)
v.k(0,"refinanceCashOutCad",w.ay)
v.k(0,"refinanceIncomeProducingTracedCad",w.ch)
v.k(0,"financingFeesPaidCad",w.CW)
x=w.cx
if(x!=null)v.k(0,"linkedBankAccountId",x)
v.k(0,"syncToCashFlowGuardian",w.cy)
v.k(0,"isActive",!0)
return v},
gbi(d){return this.a},
gah(){return this.c},
gbk(d){return this.d},
gOV(){return this.f}}
C.a6U.prototype={}
C.bd5.prototype={
FB(){var x=0,w=A.i(y.s),v,u,t,s
var $async$FB=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=A
s=J
x=3
return A.b(A.aO(),$async$FB)
case 3:u=t.ad(s.n(e.a,"user_id"))
if(u==null)u=1
v=u>0?u:1
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$FB,w)},
DM(d){return this.b2J(d)},
b2J(d){var x=0,w=A.i(y.ab),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$DM=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.aO(),$async$DM)
case 3:n=f
j=A
i=A
x=4
return A.b(s.FB(),$async$DM)
case 4:m=j.a(["userId="+i.k(f)],y.T)
l=B.c.Z(m,"&")
u=6
x=9
return A.b(s.a.a9(0,"/api/v1/mortgages?"+A.k(l)),$async$DM)
case 9:r=f
if(r.b===200){m=r
m=B.b.j(A.V(A.U(m.e)).C(0,m.w)).length!==0}else m=!1
x=m?10:11
break
case 10:m=r
x=12
return A.b(n.aL("String","offline_mortgage_summary_v1_0",A.V(A.U(m.e)).C(0,m.w)),$async$DM)
case 12:m=r
m=C.eJ3(y.P.a(B.D.N(0,A.V(A.U(m.e)).C(0,m.w),null)))
v=m
x=1
break
case 11:u=2
x=8
break
case 6:u=5
k=t.pop()
q=A.af(k)
A.aB().$1("MortgageService.getMortgages offline fallback: "+A.k(q))
x=8
break
case 5:x=2
break
case 8:p=A.I(J.n(n.a,"offline_mortgage_summary_v1_0"))
if(p!=null&&p.length!==0)try{m=C.eJ3(y.P.a(B.D.N(0,p,null)))
v=m
x=1
break}catch(h){}v=D.afs
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$DM,w)},
a4u(d){return this.chC(d)},
chC(d){var x=0,w=A.i(y.bL),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a4u=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.FB(),$async$a4u)
case 7:r=f
x=8
return A.b(s.a.a8("/api/v1/mortgages?userId="+A.k(r),d.ad()),$async$a4u)
case 8:q=f
if(q.b===200||q.b===201){o=q
o=B.b.j(A.V(A.U(o.e)).C(0,o.w)).length!==0}else o=!1
if(o){o=q
o=C.eJ2(y.P.a(B.D.N(0,A.V(A.U(o.e)).C(0,o.w),null)))
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.af(m)
A.aB().$1("Error saving mortgage loan: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a4u,w)},
a0Q(d){return this.c3Z(d)},
c3Z(d){var x=0,w=A.i(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a0Q=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.FB(),$async$a0Q)
case 7:r=f
x=8
return A.b(s.a.c1(0,"/api/v1/mortgages/"+d+"?userId="+A.k(r)),$async$a0Q)
case 8:q=f
o=q.b===200||q.b===204
v=o
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.af(m)
A.aB().$1("Error deleting mortgage "+d+": "+A.k(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a0Q,w)},
a3c(d){var x=null
return this.cds(d)},
cds(d){var x=0,w=A.i(y.V),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a3c=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=null
u=4
x=7
return A.b(s.FB(),$async$a3c)
case 7:r=f
q=A.a(["userId="+A.k(r)],y.T)
if(l!=null&&B.b.gb_(l))J.b2(q,"billingMonth="+A.bW(2,l,B.ai,!1))
p=J.fp(q,"&")
x=8
return A.b(s.a.a8("/api/v1/mortgages/post-all-monthly-interest?"+A.k(p),A.K(y.N,y.z)),$async$a3c)
case 8:o=f
if(o.b===200){q=o
q=B.b.j(A.V(A.U(q.e)).C(0,q.w)).length!==0}else q=!1
if(q){q=o
q=y.P.a(B.D.N(0,A.V(A.U(q.e)).C(0,q.w),null))
v=q
x=1
break}u=2
x=6
break
case 4:u=3
k=t.pop()
n=A.af(k)
A.aB().$1("Error posting monthly Line 8710 interest: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a3c,w)}}
C.jC.prototype={
gaig(){var x,w=this.r,v=this.w
v=v>0?v:0
x=w>0?w:0
return B.f.ak(w-v,0,x)},
gq5(){var x,w,v=this.r
if(v>0){x=this.w
w=x>0
if((w?x:0)<v)v=w?x:0}else{v=this.w
v=v>0?v:0}return v},
gq6(){var x,w,v,u=this,t=u.r
if(t>0){x=u.w
w=x>0
v=w?x:0
if(v-u.gq5()<t){t=w?x:0
t-=u.gq5()}}else t=0
return t},
gaYF(){return B.f.ak(this.f-this.r,0,1e9)},
gaT(){return this.a},
gah(){return this.b},
gbk(d){return this.c},
gbC(){return this.d}}
C.v8.prototype={
gSs(){var x=this.e
return x>0?(this.d-x)/x*100:0},
gahj(){return this.e>0&&this.gSs()>=25},
gah(){return this.a},
gbk(d){return this.b}}
C.DH.prototype={
a0(){var x=Date.now(),w=Date.now(),v=Date.now()
return new C.adW(new A.kQ(new A.at()),A.bj(new A.X(x,0,!1)),A.cb(new A.X(w,0,!1)),B.aqe,B.Et,D.ckS,A.bj(new A.X(v,0,!1)),new A.nj(new A.at()),new A.kt(),B.uL,new A.H(B.Q,$.aq()))}}
C.adW.prototype={
a6(){var x=this
x.aa()
x.e=y.b.a(x.d.tD())
x.fx=A.a9h(45,null,x.fr)
$.dS().al(0,x.gaa_())
x.Fj()},
u(){$.dS().a4(0,this.gaa_())
var x=this.ok
x.K$=$.aq()
x.J$=0
this.ag()},
Fj(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Fj=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new C.cqR(s))
u=4
r=$.dS().a
l=s.c
l.toString
q=A.ac(l,!1,y.w)
l=s.c
l.toString
p=A.ac(l,!1,y.J)
l=q
if(l==null)l=null
else{k=p
l=l.ii(k==null?null:k.gdr())}o=l===!0
l=C.auP(r)
k=F.aw4(r,null)
j=s.id.b2E("Expense")
i=s.d
h=i.a5_(r)
g=o?A.a9i(r,s.fr):A.hq(null,y.M)
f=o?A.XI(r,!0,s.fr):A.hq(null,y.Q)
x=7
return A.b(A.db(A.a([l,k,j,h,g,f,i.azi(s.fr),i.a5C()],y.b_),y.X),$async$Fj)
case 7:n=a1
if(s.c==null){x=1
break}s.l(new C.cqS(s,n))
u=2
x=6
break
case 4:u=3
d=t.pop()
m=A.af(d)
if(s.c==null){x=1
break}s.l(new C.cqT(s,m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$Fj,w)},
O(d){var x,w,v,u=this,t=null
u.a.toString
x=B.v.ak(0,0,6)
w=y.p
v=A.re(t,!0,A.a([D.d1e,D.d1i,D.d0O,A.iB(B.Yz,new C.cr8(d).$0()),D.d18,D.d0P,D.d0W],w))
return A.A4(A.ck(A.cD(A.a([A.bf(B.dv,E.api,new C.cr9(d),t),B.aD],w),t,!0,t,v,t,t,t,t,t,D.dcC,t),t,A.mY(A.a([u.bj7(d),D.cLW,u.bix(d),u.bjX(d),u.bkv(d),u.bfZ(d),D.cOx],w),t),t,t,t,t),x,7)},
bj7(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=A.r(a3).ax.a===B.c3,a2=A.r(a3).ax
if(d.dx)return B.bK
if(d.dy!=null&&J.bK(d.CW))return new A.fJ("Unable to load rent roll",a0,d.dy,d.gaa_(),"Retry",a0)
if(J.bK(d.CW))return new A.dB(B.yC,"No Occupied Units Found","No occupied units were found for the active portfolio.","Refresh",d.gaa_(),a0)
x=y.i
w=J.ox(d.CW,0,new C.cpv(),x)
v=J.ox(d.CW,0,new C.cpw(),x)
u=J.ox(d.CW,0,new C.cpx(),x)
t=J.ox(d.CW,0,new C.cpB(),x)
s=B.f.p(v,2)
r=y.e
q=r.i("au.T")
if(a1){q=B.afd.h(0,q.a(300))
q.toString}else{q=B.db.h(0,q.a(700))
q.toString}q=d.Ma("Scheduled Lease Rent","$"+s,q)
s=B.f.p(w,2)
p=r.i("au.T")
if(a1){p=B.co.h(0,p.a(200))
p.toString}else{p=B.co.h(0,p.a(700))
p.toString}p=d.Ma("Gross Market Potential","$"+s,p)
s=B.f.p(u,2)
if(a1){o=B.fS.h(0,y.f.i("au.T").a(200))
o.toString}else{o=B.au.h(0,r.i("au.T").a(700))
o.toString}o=d.Ma("Collected This Month","$"+s,o)
s=B.f.p(t,2)
n=r.i("au.T")
if(a1){n=B.as.h(0,n.a(300))
n.toString}else{n=B.as.h(0,n.a(700))
n.toString}m=y.p
n=A.a([q,p,o,d.Ma("Total Delinquent Arrears","$"+s,n)],m)
s=d.cx
if(s!=null){s=B.f.p(s.w,2)
if(a1){q=B.lh.h(0,y.f.i("au.T").a(200))
q.toString}else{q=B.b5.h(0,r.i("au.T").a(700))
q.toString}n.push(d.Ma("Collected YTD (SQL)","$"+s,q))}s=d.cy
if(s!=null){s=B.f.p(s.f,2)
q=r.i("au.T")
if(a1){q=B.bb.h(0,q.a(300))
q.toString}else{q=B.dZ.h(0,q.a(700))
q.toString}n.push(d.Ma("Calculated Late Fees","$"+s,q))}s=A.a([A.ae(B.O,n,B.W,16,16),D.cIJ],m)
q=d.cy
if(q!=null&&q.w.length!==0){q=A.a([A.ae(B.aE,A.a([D.dr6,A.c("Grace Period: "+q.a+"d \u2022 Total w/ Late Fees: $"+B.f.p(q.r,2),a0,a0,a0,a0,A.b3(A.R(a0,a0,a2.fy,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,B.a5,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.W,6,12),B.R],m)
for(p=d.cy.w,p=A.dz(p,0,A.es(6,"count",y.s),A.E(p).c),o=p.$ti,p=new A.cp(p,p.gF(0),o.i("cp<S.E>")),n=r.i("au.T"),o=o.i("S.E");p.B();){l=p.d
if(l==null)l=o.a(l)
if(a1){k=B.as.h(0,n.a(300))
k.toString}else{k=B.as.h(0,n.a(700))
k.toString}k=A.a7(B.eI,k,a0,a0)
j=A.c(l.c+" \u2022 "+l.d+" \u2014 "+l.r,a0,a0,a0,a0,B.az,a0,a0,a0)
i=B.f.p(l.y,2)
h=B.f.p(l.at,2)
g=l.ax
f=B.f.p(l.ay,2)
e=l.Q
q.push(new A.c7(k,j,A.c("Rent Arrears: $"+i+" + Late Fee: $"+h+" ("+g+") = $"+f+" ("+e+"d past due)",a0,a0,a0,a0,B.hg.li(B.eN),a0,a0,a0),A.bf(B.m4,D.ddb,new C.cpC(a3,l),a0),a0,!0,a0,a0,a0,a0,B.Z,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}B.c.q(s,A.a([B.U,A.ay(new A.M(B.a8,A.A(q,B.z,B.i,B.j,0,B.m),a0),a0,a0,a0,a0,a0)],m))}q=d.cx
if(q!=null){q=q.y
q=q.gb_(q)}else q=!1
if(q){q=d.cx
p=q.e
q=q.d
o=a2.rx
q=A.ae(B.aE,A.a([D.dmf,A.c(""+p+" Delinquent / "+q+" Occupied Units",a0,a0,a0,a0,A.b3(A.R(a0,a0,o==null?a2.k3:o,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.W,6,12)
p=A.a([A.cI(a0,a0,D.dp8,a0,new C.cpD(d),d.db==="All",a0,a0)],m)
o=d.cx.y
o=o.gdE(o)
B.c.q(p,o.bp(o,new C.cpE(d),y.l))
p=A.a([q,B.H,A.ae(B.O,p,B.W,8,8)],m)
if(d.db!=="All"){q=A.a([B.cO],m)
o=d.cx.z
n=A.E(o)
B.c.q(q,new A.bD(new A.J(o,n.i("x(1)").a(new C.cpF(d)),n.i("J<1>")),n.i("v(1)").a(new C.cpG(d,a1,a3)),n.i("bD<1,v>")))
B.c.q(p,q)}B.c.q(s,A.a([B.U,A.ay(new A.M(B.a8,A.A(p,B.z,B.i,B.j,0,B.m),a0),a0,a0,a0,a0,a0)],m))}s.push(B.cY)
q=a2.rx
q=A.c("Live from SQL units. Aging is estimated from the unit running balance: first month owed is 0-30d, second is 31-60d, remainder is 60+d.",a0,a0,a0,a0,A.R(a0,a0,q==null?a2.k3:q,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
p=y.aE
p=A.t(J.b6(d.CW,new C.cpH(d,a2,a1,a3),p),p)
o=a2.RG
o=(o==null?a2.k2:o).E(0.72)
n=A.cj(A.c("Totals ("+J.an(d.CW)+" units)",a0,a0,a0,a0,B.oz,a0,a0,a0),a0)
l=A.cj(A.c("$"+B.f.p(w,0),a0,a0,a0,a0,A.b3(B.oz),a0,a0,a0),a0)
k=A.cj(A.c("$"+B.f.p(v,0),a0,a0,a0,a0,A.b3(B.oz),a0,a0,a0),a0)
j=J.lX(J.ox(d.CW,0,new C.cpI(),x),0)
i=r.i("au.T")
if(a1){i=B.bb.h(0,i.a(300))
i.toString}else{i=B.bb.h(0,i.a(800))
i.toString}i=A.cj(A.c("-$"+j,a0,a0,a0,a0,A.b3(A.R(a0,a0,i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=B.f.p(u,0)
if(a1){h=B.fS.h(0,y.f.i("au.T").a(200))
h.toString}else{h=B.au.h(0,r.i("au.T").a(800))
h.toString}h=A.cj(A.c("$"+j,a0,a0,a0,a0,A.b3(A.R(a0,a0,h,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.lX(J.ox(d.CW,0,new C.cpy(),x),0)
g=r.i("au.T")
if(a1){g=B.bb.h(0,g.a(300))
g.toString}else{g=B.bb.h(0,g.a(900))
g.toString}g=A.cj(A.c("$"+j,a0,a0,a0,a0,A.b3(A.R(a0,a0,g,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.lX(J.ox(d.CW,0,new C.cpz(),x),0)
f=r.i("au.T")
if(a1){f=B.as.h(0,f.a(300))
f.toString}else{f=B.as.h(0,f.a(700))
f.toString}f=A.cj(A.c("$"+j,a0,a0,a0,a0,A.b3(A.R(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=J.lX(J.ox(d.CW,0,new C.cpA(),x),0)
j=r.i("au.T")
if(a1){j=B.as.h(0,j.a(200))
j.toString}else{j=B.as.h(0,j.a(900))
j.toString}j=A.cj(A.c("$"+x,a0,a0,a0,a0,A.b3(A.R(a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=B.f.p(t,0)
if(t>0){r=r.i("au.T")
if(a1){r=B.as.h(0,r.a(300))
r.toString}else{r=B.as.h(0,r.a(800))
r.toString}}else if(a1){r=B.fS.h(0,y.f.i("au.T").a(200))
r.toString}else{r=B.au.h(0,r.i("au.T").a(800))
r.toString}p.push(A.m3(A.a([n,E.Fn,l,k,i,h,g,f,j,A.cj(A.c("Arrears: $"+x,a0,a0,a0,a0,A.b3(A.R(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bB,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)],y.F),new A.cH(o,y.x),a0,!1))
s.push(A.ay(new A.M(B.a8,A.A(A.a([D.dv5,B.av,q,B.bm,A.b9(A.nR(a0,D.chu,a0,a0,a0,a0,p,!0),a0,B.o,a0,a0,a0,B.ao)],m),B.z,B.i,B.j,0,B.m),a0),a0,a0,a0,a0,a0))
return A.b9(new A.cX(A.A(s,B.z,B.i,B.j,0,B.m),1480,a0,a0),a0,B.o,B.aP,a0,a0,B.T)},
a9M(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p
var $async$a9M=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:p=e.b
if(p==null)p=0
u=e.w
t=u>0
s=t?u:0
r=e.gaig()
q=t?u:0
if(q-e.gq5()-e.gq6()>0)q=65
else q=e.gq6()>0?35:15
u=t?u:0
if(u-e.gq5()-e.gq6()>0)u="60+ Days"
else u=e.gq6()>0?"31-60 Days":"1-30 Days"
x=2
return A.b(v.Y4(d,F.eLv(u,s,e.r,q,!0,null,null,null,e.f,null,r,0,p,e.c,"Form N4 / 10-Day Statutory Notice",e.e,e.a,e.d)),$async$a9M)
case 2:return A.f(null,w)}})
return A.h($async$a9M,w)},
Y4(d,e){var x=0,w=A.i(y.H),v,u
var $async$Y4=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=e.b
u=u>0?u:null
v=e.a
v=v>0?v:null
x=2
return A.b(A.alL(d,e.y,e.at,null,null,null,e.w,u,e.c,e.e,v,e.d),$async$Y4)
case 2:return A.f(null,w)}})
return A.h($async$Y4,w)},
bix(b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=A.ac(b3,!0,y.d),a9=A.ac(b3,!0,y.aK),b0=y.N,b1=J.b6(a6.CW,new C.cp7(),b0).eb(0),b2=A.t(b1,A.G(b1).c)
B.c.hg(b2)
b1=a6.f
x=a6.CW
if(!(b1==null)){b1=J.ar(x,new C.cp8(a6))
x=A.t(b1,b1.$ti.i("q.E"))}b1=J.c1(x)
w=y.aa
v=A.dH(new A.eH(b1.bp(x,new C.cp9(),y.a3),w),w.i("q.E"))
u=A.aW(a6.y,a6.z,1,0,0,0,0)
t=new A.X(Date.now(),0,!1)
s=new C.cpp(a6)
r=a6.y===A.bj(t)&&a6.z===A.cb(t)
w=y.i
q=b1.b5(x,0,new C.cph(r),w)
p=q*(a6.r/100)
o=J.ar(a9.e,new C.cpi(a6,s,x)).b5(0,0,new C.cpj(),w)
n=o*a6.w
m=J.ar(a8.b,new C.cpk(a6,s,v)).b5(0,0,new C.cpl(),w)
l=q-p-n-m-a6.x
k=A.r(b3).ax.a===B.c3
j=A.r(b3).ax
w=A.r(b3).ok.r
b1=y.p
w=A.ae(B.aE,A.a([A.A(A.a([A.c("Monthly Owner Packet & Distribution Statement Generator",a7,a7,a7,a7,w==null?a7:w.aX(B.K),a7,a7,a7),D.dJo],b1),B.z,B.i,B.j,0,B.m),A.b_(D.aYh,a7,D.d9R,new C.cpm(a6,q,p,o,n,m,l,u),a7)],b1),B.a3,12,12)
i=a6.z
h=y.u
g=A.a([],h)
for(f=y.c,e=1;e<=12;++e)g.push(new A.T(e,A.c(A.bH("MMMM",a7).R(A.aW(2026,e,1,0,0,0,0)),a7,a7,a7,a7,a7,a7,a7,a7),B.S,a7,f))
d=y.s
g=A.aI(A.aT(B.a0B,i,!0,!1,g,a7,new C.cpn(a6),a7,d),a7,150)
i=a6.y
h=A.a([],h)
for(a0=A.bj(t);a0>=A.bj(t)-5;--a0)h.push(new A.T(a0,A.c(""+a0,a7,a7,a7,a7,B.hg.li(B.eN),a7,a7,a7),B.S,a7,f))
i=A.a([D.b5i,D.dRm,g,A.aI(A.aT(B.K1,i,!0,!1,h,a7,new C.cpo(a6),a7,d),a7,115),A.aH(D.b5O,a7,D.dab,new C.cpa(a6,t),a7)],b1)
if(!r)i.push(A.aL(!1,D.diX,a7,a7,!0,a7,a7,new C.cpb(a6,t),a7,a7))
i=A.ay(new A.M(B.f5,A.ae(B.O,i,B.a3,10,12),a7),a7,a7,a7,a7,a7)
h=B.c.m(b2,a6.f)?a6.f:a7
g=A.a([D.aKx],y.I)
f=A.E(b2)
B.c.q(g,new A.z(b2,f.i("T<m>(1)").a(new C.cpc()),f.i("z<1,T<m>>")))
b0=A.ay(new A.M(B.a8,A.A(A.a([D.dLX,B.bm,A.aT(D.bt2,h,!0,!1,g,a7,new C.cpd(a6),a7,b0),B.U,A.c("Property Management Fee: "+B.f.p(a6.r,1)+"%",a7,a7,a7,a7,A.b3(a7),a7,a7,a7),A.uZ(22,a7,15,4,a7,new C.cpe(a6),a6.r),A.c("In-House Maintenance Billable Rate: $"+B.f.p(a6.w,0)+"/hr",a7,a7,a7,a7,A.b3(a7),a7,a7,a7),A.uZ(19,a7,120,25,a7,new C.cpf(a6),a6.w),A.c("Monthly CapEx Reserve Holdback: $"+B.f.p(a6.x,0),a7,a7,a7,a7,A.b3(a7),a7,a7,a7),A.uZ(20,a7,1000,0,a7,new C.cpg(a6),a6.x)],b1),B.z,B.i,B.j,0,B.m),a7),a7,a7,a7,a7,a7)
g=a6.f
h=A.c("OWNER DISTRIBUTION STATEMENT \u2014 "+(g==null?"All properties":g),a7,a7,a7,a7,B.bM,a7,a7,a7)
g=A.bH("MMMM yyyy",a7).R(u)
f=r?"rent = est. collected this cycle":"rent = scheduled lease rent"
d=j.rx
g=A.c("Statement Period: "+g+" ("+f+")",a7,a7,a7,a7,A.R(a7,a7,d==null?j.k3:d,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
if(k){f=B.fS.h(0,y.f.i("au.T").a(200))
f.toString}else{f=B.au.h(0,y.e.i("au.T").a(800))
f.toString}f=a6.Y5("1. Gross Rent & Parking Collected",q,f)
d=B.f.p(a6.r,1)
a1=y.e
a2=a1.i("au.T")
if(k){a2=B.as.h(0,a2.a(300))
a2.toString}else{a2=B.as.h(0,a2.a(700))
a2.toString}a2=a6.Y5("2. Less: Management Fee ("+d+"%)",-p,a2)
d=B.f.p(o,1)
a3=B.f.p(a6.w,0)
a4=a1.i("au.T")
if(k){a4=B.as.h(0,a4.a(300))
a4.toString}else{a4=B.as.h(0,a4.a(700))
a4.toString}a4=a6.Y5("3. Less: Maintenance Tech Time ("+d+" hrs @ $"+a3+"/hr)",-n,a4)
d=a1.i("au.T")
if(k){d=B.as.h(0,d.a(300))
d.toString}else{d=B.as.h(0,d.a(700))
d.toString}d=a6.Y5("4. Less: Materials, Invoices & Vendor Expenses",-m,d)
a3=a6.x
a5=a1.i("au.T")
if(k){a5=B.bb.h(0,a5.a(300))
a5.toString}else{a5=B.bb.h(0,a5.a(800))
a5.toString}a5=a6.Y5("5. Less: Monthly CapEx Reserve Holdback",-a3,a5)
a1=a1.i("au.T")
if(k){a1=B.co.h(0,a1.a(200))
a1.toString}else{a1=B.co.h(0,a1.a(900))
a1.toString}a1=A.a([b0,A.ay(new A.M(B.y,A.A(A.a([h,g,B.fD,f,a2,a4,d,a5,D.aFU,a6.aLM("NET OWNER DISTRIBUTION PAYOUT (EFT / Interac e-Transfer)",l,a1,!0)],b1),B.z,B.i,B.j,0,B.m),a7),a7,a7,a7,a7,a7)],b1)
b0=v.a!==0?v.gS(0):a7
h=a6.f
return A.b9(new A.cX(A.A(A.a([w,B.U,i,B.U,new A.bk(a1,860,16,12,B.KD,a7),B.cY,A.eyK(a7,a7,a6.r,a7,b0,h,a7,a7,a7)],b1),B.z,B.i,B.j,0,B.m),1480,a7,a7),a7,B.o,B.aP,a7,a7,B.T)},
aLM(d,e,f,g){var x,w=null,v=e<0?"-$":"$",u=g?B.K:B.bT
u=A.O(A.c(d,w,w,w,w,A.R(w,w,w,w,w,w,w,w,w,w,w,g?16:14,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
x=B.f.p(Math.abs(e),2)
return new A.M(B.f3,A.C(A.a([u,B.aD,A.c(v+x,w,w,w,w,A.b3(A.R(w,w,f,w,w,w,w,w,w,w,w,g?18:14,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.l,B.aI,B.j,0,w),w)},
Y5(d,e,f){return this.aLM(d,e,f,!1)},
bqf(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f
if(l==null)l="All properties"
x=A.bH("MMMM yyyy",m).R(j)
w=B.f.p(d,2)
v=B.f.p(n.r,1)
u=B.f.p(h,2)
t=B.f.p(f,1)
s=B.f.p(e,2)
r=B.f.p(g,2)
q=B.f.p(n.x,2)
p=B.f.p(i,2)
o=n.c
o.toString
A.aP(m,m,!0,m,new C.cqQ(n,"================================================================\nMONTHLY OWNER DISTRIBUTION PACKET\nProperty: "+l+"\nPeriod:   "+x+"\n================================================================\nGross Rent Collected:                      $"+w+"\nLess Property Management Fee ("+v+"%):     -$"+u+"\nLess Field Maintenance Labor ("+t+"h):      -$"+s+"\nLess Vendor & Material Receipts:          -$"+r+"\nLess CapEx Reserve Contribution:          -$"+q+"\n----------------------------------------------------------------\nNET OWNER PAYOUT (EFT / Interac e-Transfer): $"+p+"\n================================================================\n",j),o,m,!0,!0,y.z)},
bjX(d){var x,w,v,u,t,s,r=null,q=A.ac(d,!0,y.w),p=A.ac(d,!0,y.J)
if(q==null)x=r
else{w=q.vN(p==null?r:p.gdr())
x=w}if(x==null)x="CA"
v=x==="CA"||x==="BOTH"
u=x==="US"||x==="BOTH"
t=v&&!u
w=A.r(d)
s=A.r(d)
return new A.fa(this.fx,new C.cqg(this,t,u,v,s.ax,w.ax.a===B.c3,q),r,r,y.a4)},
OL(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$OL=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.k1.z4(82,1400),$async$OL)
case 7:r=e
if(J.bK(r)){x=1
break}s.l(new C.cr5(s))
q=A.a([],y.Y)
l=J.as(r),k=y.B.i("f3.S"),j=s.id
case 8:if(!l.B()){x=9
break}p=l.gG(l)
x=10
return A.b(p.iE(),$async$OL)
case 10:o=e
i=k.a(o)
n="data:image/jpeg;base64,"+B.d3.geS().by(i)
i=p.b.length!==0?p.b:"receipt.jpg"
x=11
return A.b(j.chu(n,"Tax Year "+s.fr+" Receipt ("+p.b+")","receipt",0,"Expense",i),$async$OL)
case 11:m=e
if(m!=null)J.b2(q,m)
x=8
break
case 9:if(s.c!=null)s.l(new C.cr6(s,q))
u=2
x=6
break
case 4:u=3
g=t.pop()
if(s.c!=null)s.l(new C.cr7(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$OL,w)},
bkv(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=A.r(b5).ax.a===B.c3,a9=A.r(b5).ax,b0=A.ac(b5,!0,y.d),b1=A.ac(b5,!0,y.ck),b2=y.s,b3=y.N,b4=A.K(b2,b3)
for(x=J.as(b1.gaZ());x.B();){w=x.gG(x)
v=w.a
if(v!=null)b4.k(0,v,w.Q)}u=C.f3l(b0.b,b4)
b4=J.b6(a5.CW,new C.cqp(),b3).eb(0)
t=A.t(b4,A.G(b4).c)
B.c.hg(t)
if(B.c.m(t,a5.k4))s=a5.k4
else s=t.length===0?a6:B.c.gS(t)
b4=J.ar(a5.CW,new C.cqq(s))
r=A.t(b4,b4.$ti.i("q.E"))
a7.a=null
for(b4=r.length,q=0;q<b4;++q){x=r[q].b
if((x==null?0:x)>0){a7.a=x
break}}if(a7.a==null&&s!=null)for(b4=J.as(b1.gaZ());b4.B();){x=b4.gG(b4)
if(x.Q===s){w=x.a
w=(w==null?0:w)>0}else w=!1
if(w){a7.a=x.a
break}}b4=y.i
p=B.c.b5(r,0,new C.cqr(),b4)
o=B.c.b5(r,0,new C.cqC(),b2)
x=a5.ok
n=A.c0(x.a.a)
if(n==null)n=0
m=n*(a5.at/100)
l=B.f.ak(n-m,0,1/0)
w=new C.cqL(a5,r,p,o)
v=A.E(r)
k=v.i("J<1>")
j=A.t(new A.J(r,v.i("x(1)").a(new C.cqE()),k),k.i("q.E"))
i=!1
if(j.length!==0)if(n>0){k=a7.a
k=k!=null&&k>0
i=k}k=A.E(u)
h=k.i("J<1>")
g=A.t(new A.J(u,k.i("x(1)").a(new C.cqF()),h),h.i("q.E"))
h=J.ar(a5.CW,new C.cqG())
f=A.t(h,h.$ti.i("q.E"))
h=y.p
e=A.a([],h)
if(f.length!==0){d=B.bo.E(a8?0.16:0.12)
a0=y.e
a1=a0.i("au.T")
if(a8){a1=B.bd.h(0,a1.a(300))
a1.toString}else{a1=B.bb.h(0,a1.a(900))
a1.toString}a1=A.a7(D.aXs,a1,a6,30)
a2=f.length
a0=a0.i("au.T")
if(a8){a0=B.bd.h(0,a0.a(200))
a0.toString}else{a0=B.bb.h(0,a0.a(900))
a0.toString}a0=A.c("Vacant Unit Utility Guard: "+a2+" Vacant Unit(s) Monitored for Silent Leaks / HVAC Waste",a6,a6,a6,a6,A.R(a6,a6,a0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
a2=A.E(f)
a3=a2.i("z<1,m>")
e.push(A.ay(A.bv(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,a1,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("Vacant units ("+A.dz(new A.z(f,a2.i("m(1)").a(new C.cqH()),a3),0,A.es(3,"count",b2),a3.i("S.E")).Z(0,", ")+") are excluded from occupant headcount RUBS splits and flagged if daily water/electric draw exceeds vacant baseline ($1.50/day).",a6,a6,a6,a6,a6,a6,a6,a6),a6,a0,a6,a6,A.aH(B.pP,a6,D.dRP,new C.cqI(b5),a6),a6),a6,d,a6,B.bY,a6))}b2=a5.ay.c
if(b2.length!==0){d=A.E(b2)
B.c.q(e,new A.z(b2,d.i("v(1)").a(new C.cqJ(a9,a8,b5)),d.i("z<1,v>")))}if(g.length!==0){b2=a9.id
if(b2==null)b2=a9.fy
b2=b2.E(a8?0.3:0.45)
d=A.a7(B.bU,a9.fy,a6,32)
a0=B.c.gS(g)
a1=B.c.gS(g)
a2=B.f.p(B.c.gS(g).gSs(),1)
a3=a9.k1
a0=A.c("Utility spike: "+a0.b+" "+a1.c+" is +"+a2+"% vs. recent average",a6,a6,a6,a6,A.R(a6,a6,a3==null?a9.go:a3,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
e.push(A.ay(A.bv(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("$"+B.f.p(B.c.gS(g).d,2)+" this month vs. $"+B.f.p(B.c.gS(g).e,2)+" average. Possible leak or equipment fault.",a6,a6,a6,a6,A.b3(a6),a6,a6,a6),a6,a0,a6,a6,A.bf(D.Za,D.dIN,new C.cqK(b5),a6),a6),a6,b2,a6,B.dT,a6))}b2=a9.rx
b2=A.a([D.dgV,A.c("Based on expenses categorised as utilities (current month vs. previous 3 months).",a6,a6,a6,a6,A.R(a6,a6,b2==null?a9.k3:b2,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.bm],h)
if(u.length===0)b2.push(D.cL5)
B.c.q(b2,new A.z(u,k.i("v(1)").a(new C.cqs(a8)),k.i("z<1,v>")))
b2=A.ay(new A.M(B.a8,A.A(b2,B.z,B.i,B.j,0,B.m),a6),a6,a6,a6,a6,a6)
k=A.E(t)
d=k.i("z<1,T<m>>")
k=A.t(new A.z(t,k.i("T<m>(1)").a(new C.cqt()),d),d.i("S.E"))
k=A.aT(B.un,s,!0,!1,k,a6,new C.cqu(a5),a6,b3)
d=A.aT(D.bs2,a5.as,!0,!1,D.cgd,a6,new C.cqv(a5),a6,b3)
x=A.Y(a6,B.x,!1,a6,!0,B.k,a6,A.Z(),x,a6,a6,a6,a6,a6,2,D.biq,B.o,!0,a6,!0,a6,!1,a6,B.B,a6,a6,a6,a6,B.am,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new C.cqw(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,B.y,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,A.b3(a6),!0,B.p,a6,B.C,a6,a6,a6,a6)
b3=A.hf(a6,a6,a6,a6,!1,!1,D.cjE,new C.cqx(a5),a6,a6,a5.Q,b3)
b4=A.hf(a6,a6,a6,a6,!1,!1,D.cjY,new C.cqy(a5),a6,a6,a5.at,b4)
a0=A.bf(B.a_5,D.diA,!i?a6:new C.cqz(a7,a5,n,j,w,o,p,l,b5),a6)
a1=A.aH(B.zI,a6,D.dfp,j.length===0||n<=0?a6:new C.cqA(a5,j,w,l,n,b5),a6)
b3=A.a([D.dMU,B.H,A.ae(B.O,A.a([new A.bm(D.atu,k,a6),new A.bm(B.Qo,d,a6),new A.bm(B.Qq,x,a6),b3,b4,a0,a1,A.aH(B.pQ,a6,D.ddL,r.length===0?a6:new C.cqB(a7,a5,r,w,l,n,b5),a6)],h),B.a3,12,12)],h)
if(r.length!==0){b4=a7.a
b4=b4==null||b4<=0}else b4=!1
if(b4)B.c.q(b3,A.a([B.R,A.c("Select a SQL-synced property with valid PropertyID and UnitIDs to commit RUBS splits to SQL Server.",a6,a6,a6,a6,A.R(a6,a6,a9.fy,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],h))
b3.push(B.bm)
if(n>0)b3.push(new A.M(B.bX,A.c(a5.as+": Master $"+B.f.p(n,2)+" \u2212 Owner Common ("+B.f.p(a5.at,0)+"%): $"+B.f.p(m,2)+" = Tenant Allocable: $"+B.f.p(l,2),a6,a6,a6,a6,A.b3(A.R(a6,a6,a9.b,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,B.a5,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),a6))
if(a5.ax!=null){b4=B.ah.E(a8?0.2:0.1)
x=A.a5(8)
k=A.b5(B.ah.E(a8?0.5:0.35),1)
d=a5.ax
a0=d.r
a1=d.y
d=B.f.p(d.z,2)
a2=B.f.p(a5.ax.Q,2)
a3=B.f.p(a5.ax.as,2)
if(a8){a4=B.lh.h(0,y.f.i("au.T").a(100))
a4.toString}else{a4=B.b5.h(0,y.e.i("au.T").a(900))
a4.toString}B.c.q(b3,A.a([A.ah(a6,A.c("SQL Persisted RUBS Split ("+a0+" \u2022 "+a1+"): Master $"+d+" - Owner Common Area $"+a2+" = Allocable $"+a3,a6,a6,a6,a6,A.b3(A.R(a6,a6,a4,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,B.a5,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),B.E,a6,a6,new A.aj(b4,a6,k,x,a6,a6,B.I),a6,a6,a6,B.bY,B.bc,a6,a6,1/0)],h))}if(r.length===0)b3.push(D.dCH)
else B.c.q(b3,new A.z(r,v.i("v(1)").a(new C.cqD(w,l,n)),v.i("z<1,v>")))
e.push(new A.bk(A.a([b2,A.ay(new A.M(B.a8,A.A(b3,B.z,B.i,B.j,0,B.m),a6),a6,a6,a6,a6,a6)],h),960,16,12,B.c1g,a6))
return A.b9(new A.cX(A.A(e,B.z,B.i,B.j,0,B.m),1480,a6,a6),a6,B.o,B.aP,a6,a6,B.T)},
bfZ(d){var x=A.r(d),w=this.e
w===$&&A.l()
return new A.fa(w,new C.coY(this,x.ax),null,null,y.bd)},
amy(d,e){var x,w,v=null,u=this.c
u.toString
x=A.r(u).ax
u=A.c(e,v,v,v,v,A.b3(B.bM),v,v,v)
w=x.rx
return A.A(A.a([u,A.c(d,v,v,v,v,A.R(v,v,w==null?x.k3:w,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],y.p),B.l,B.i,B.j,0,B.m)},
XB(d){switch(B.b.j(d)){case"5":return"Line 8521 (Advertising)"
case"6":return"Line 9281 (Motor Vehicle / Travel)"
case"7":return"Line 8960 (Cleaning & Maintenance)"
case"9":return"Line 8690 (Insurance)"
case"10":return"Line 8860 (Legal & Professional)"
case"11":return"Line 8871 (Management & Admin)"
case"12":return"Line 8710 (Interest & Bank Charges)"
case"14":return"Line 8960 (Repairs & Maintenance)"
case"15":return"Line 8810 (Office / Supplies)"
case"16":return"Line 9180 (Property Taxes)"
case"17":return"Line 9220 (Utilities)"
case"18":return"Line 9936 (CCA Depreciation)"
default:return"Line 9270 (Other Expenses)"}},
VL(c2){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$VL=A.j(function(c3,c4){if(c3===1)return A.e(c4,w)
for(;;)switch(x){case 0:c0=A.ac(c2,!1,y.w)
c1=A.ac(c2,!1,y.J)
if(c0==null)t=null
else t=c0.ii(c1==null?null:c1.gdr())
s=t!==!0
t=y.q
r=c2.H(t).f
q=""+u.fr
r.P(A.aN(null,null,null,null,null,B.k,null,A.c(s?"Building 5-File CRA Form T776 Audit Defense .ZIP Package for Tax Year "+q+"...":"Building 5-File CPA Audit Defense .ZIP Package for Tax Year "+q+"...",null,null,null,null,null,null,null,null),null,B.hN,null,null,null,null,null,null,null,null,null,null))
r=u.fr
x=3
return A.b(A.a9g("US",!0,u.w,null,null,r),$async$VL)
case 3:p=c4
r=p==null
q=r?null:p.x
o=q==null?u.fy:q
if(o==null)o=new A.F6(null,0,0,0,0,0,B.a7W,"","")
q=r?null:p.z
n=q==null?u.go:q
if(n==null)n=A.eyq(null,B.a7X,0,!0,B.qr,0,!0,!1,!1,0,100,0,B.a7Y,!1,750,750,u.fr,0,0,0)
q=y.N
m=new A.MQ(A.a([],y.bc),A.K(q,y.s))
l=new C.cqM(m)
if(s){k=y.T
j=A.a(["CRA T776 Line,Category Description,Transactions,AmountCAD"],k)
for(i=o.Q,h=i.length,g=0;g<i.length;i.length===h||(0,A.a1)(i),++g){f=i[g]
e=u.XB(f.b)
j.push('"'+e+'","'+A.bU(f.c,'"','""')+'",'+f.e+","+B.f.p(f.d,2))}d=B.c.Z(j,"\n")
a0=n.ay*1.60934
j=""+u.fr
i=r?null:p.c
if(i==null)i="CRA-T776-"+j
h=B.f.p(o.e,2)
e=B.f.p(o.f,2)
a1=B.f.p(u.ch.d,2)
a2=B.f.p(o.w,2)
a3=n.f
a4=B.f.p(a3,1)
a5=B.f.p(a0,1)
a6=u.fr
a7=r?null:p.c
if(a7==null)a7="CRA-T776-"+a6
a8=A.a02(A.aD(["jurisdiction","CA-CRA","form","T776","taxYear",a6,"certificateId",a7,"activeRentalOperationsHours",a3,"estimatedTravelHours",n.r,"totalLoggedHours",n.e,"totalMotorVehicleKilometres",A.eM(B.f.p(a0,1)),"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=A.a(["ID,Date,Property,Kilometres,AllowanceCAD,Purpose,RouteSummary"],k)
r=!r
if(r)for(a3=p.at,a6=a3.length,g=0;g<a3.length;a3.length===a6||(0,A.a1)(a3),++g){a9=a3[g]
a7=A.bH("yyyy-MM-dd",null).R(a9.b)
b0=A.bU(a9.d,'"','""')
b1=B.f.p(a9.e*1.60934,1)
b2=B.f.p(a9.f,2)
b3=A.bU(a9.r,'"','""')
q.push(""+a9.a+","+a7+',"'+b0+'",'+b1+","+b2+',"'+b3+'","'+A.bU(a9.w,'"','""')+'"')}k=A.a(["ExpenseID,Date,Property,Category,CRAT776Line,AmountCAD,HasReceiptPhoto,ReceiptUrl,Description"],k)
if(r)for(r=p.as,a3=r.length,g=0;g<r.length;r.length===a3||(0,A.a1)(r),++g){b4=r[g]
a6=A.bH("yyyy-MM-dd",null).R(b4.b)
a7=A.bU(b4.d,'"','""')
b0=B.f.p(b4.x,2)
b1=b4.z
if(b1==null)b1=""
k.push(""+b4.a+","+a6+',"'+a7+'","'+b4.e+'","'+b4.f+'",'+b0+","+b4.y+',"'+b1+'","'+A.bU(b4.w,'"','""')+'"')}l.$2("01_CRA_Form_T776_Summary_"+u.fr+".csv",d)
l.$2("02_CRA_T776_Audit_Defense_Binder_"+u.fr+".html",'<html><body style="font-family:sans-serif;padding:24px;"><h1>CRA Form T776 \u2014 Statement of Real Estate Rentals Audit Defense Binder ('+j+")</h1><p><strong>Certificate ID:</strong> "+i+"</p><p><strong>Gross Rental Income (Line 8299):</strong> $"+h+" CAD</p><p><strong>Total T776 Operating Expenses:</strong> $"+e+" CAD</p><p><strong>CCA Claim (Area A / Line 9936):</strong> $"+a1+" CAD</p><p><strong>Net Rental Income (Line 9946):</strong> $"+a2+" CAD</p><p><strong>Active Rental Management Hours:</strong> "+a4+" hrs \u2022 Motor Vehicle Log: "+a5+" km</p></body></html>")
l.$2("03_CRA_Active_Management_Hours_"+u.fr+".json",a8)
l.$2("04_CRA_Line_9281_Motor_Vehicle_Log_"+u.fr+".csv",B.c.Z(q,"\n"))
l.$2("05_CRA_T776_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(k,"\n"))}else{b5=o.as
if(!(b5.length!==0)){k=A.a(["IRS Line,Description,CRA T776 Line,Transactions,Amount"],y.T)
for(j=o.Q,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){f=j[g]
h=f.b
k.push('"Line '+h+'","'+f.c+'","'+u.XB(h)+'",'+f.e+","+B.f.p(f.d,2))}b5=B.c.Z(k,"\n")}k=!r
b6=k&&p.ax.length!==0?p.ax:"<html><body><h1>IRS Schedule E &amp; REPS Audit Defense Binder ("+u.fr+")</h1><p>Total Rents (Line 3): $"+B.f.p(o.e,2)+"</p><p>Total Deductible Expenses (Line 20): $"+B.f.p(o.f,2)+"</p><p>REPS 750-Hour Total: "+B.f.p(n.e,1)+" hrs</p></body></html>"
j=u.fr
r=r?null:p.c
if(r==null)r="CPA-"+j+"-AUDIT"
b7=A.a02(A.aD(["taxYear",j,"certificateId",r,"qualifiesAsRealEstateProfessional",n.at,"totalRealPropertyTradeHours",n.e,"totalRentalOperationsHours",n.f,"estimatedTravelHours",n.r,"totalGpsMiles",n.ay,"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=y.T
r=A.a(["ID,Date,Property,Miles,DeductionUSD,Purpose,RouteSummary"],q)
if(k)for(j=p.at,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){a9=j[g]
h=A.bH("yyyy-MM-dd",null).R(a9.b)
e=A.bU(a9.d,'"','""')
a1=B.f.p(a9.e,1)
a2=B.f.p(a9.f,2)
a3=A.bU(a9.r,'"','""')
r.push(""+a9.a+","+h+',"'+e+'",'+a1+","+a2+',"'+a3+'","'+A.bU(a9.w,'"','""')+'"')}q=A.a(["ExpenseID,Date,Property,Category,ScheduleELine,Amount,HasReceiptPhoto,ReceiptUrl,Description"],q)
if(k)for(k=p.as,j=k.length,g=0;g<k.length;k.length===j||(0,A.a1)(k),++g){b4=k[g]
i=A.bH("yyyy-MM-dd",null).R(b4.b)
h=A.bU(b4.d,'"','""')
e=B.f.p(b4.x,2)
a1=b4.z
if(a1==null)a1=""
q.push(""+b4.a+","+i+',"'+h+'","'+b4.e+'","'+b4.f+'",'+e+","+b4.y+',"'+a1+'","'+A.bU(b4.w,'"','""')+'"')}l.$2("01_IRS_Schedule_E_Summary_"+u.fr+".csv",b5)
l.$2("02_IRS_Audit_Defense_Binder_"+u.fr+".html",b6)
l.$2("03_REPS_750Hr_Participation_"+u.fr+".json",b7)
l.$2("04_GPS_Mileage_Audit_Log_"+u.fr+".csv",B.c.Z(r,"\n"))
l.$2("05_Expense_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(q,"\n"))}b8=A.eAV().mH(m)
if(b8==null){x=1
break}r=""+u.fr
b9=s?"CRA_T776_Audit_Defense_Package_"+r+".zip":"CPA_Audit_Defense_Package_"+r+".zip"
r=new Uint8Array(A.kn(b8))
q=""+u.fr
x=4
return A.b(A.Tg(r,b9,"application/zip",s?"CRA Form T776 Audit Defense Package ("+q+")":"IRS Schedule E & CPA Audit Defense Package ("+q+")",null),$async$VL)
case 4:if(c2.e==null){x=1
break}t=c2.H(t).f
r=B.b5.h(0,y.e.i("au.T").a(700))
r.toString
t.P(A.aN(null,null,null,r,null,B.k,null,A.c("Exported "+b9+" (5 audit files, "+B.f.p(b8.length/1024,1)+" KB)!",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$VL,w)},
aaP(d){return this.bEf(d)},
bEf(d){var x=0,w=A.i(y.H),v=this,u
var $async$aaP=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:u={}
u.a=u.b=!0
u.c=!1
u.d=null
x=2
return A.b(A.aP(null,null,!0,null,new C.cr4(u,v,d),d,null,!0,!0,y.H),$async$aaP)
case 2:return A.f(null,w)}})
return A.h($async$aaP,w)},
Ma(d,e,f){var x,w=null,v=this.c
v.toString
x=A.r(v).ax
v=x.rx
return new A.bm(D.atA,A.ay(new A.M(B.a8,A.A(A.a([A.c(d,w,w,w,w,A.R(w,w,v==null?x.k3:v,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ae,A.c(e,w,w,w,w,A.b3(A.R(w,w,f,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.z,B.i,B.j,0,B.m),w),w,w,w,w,w),w)}}
C.Wr.prototype={
a0(){return new C.afr(new C.bd5(new A.at()),D.afs)},
gah(){return null}}
C.afr.prototype={
a6(){this.aa()
this.FA()},
FA(){var x=0,w=A.i(y.H),v,u=this,t
var $async$FA=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u.l(new C.d7o(u))
u.a.toString
x=3
return A.b(u.d.DM(null),$async$FA)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.d7p(u,t))
case 1:return A.f(v,w)}})
return A.h($async$FA,w)},
Yp(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o
var $async$Yp=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u.l(new C.d7D(u))
u.a.toString
x=3
return A.b(u.d.a3c(null),$async$Yp)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.d7E(u))
x=t!=null?4:5
break
case 4:s=J.aa(t)
r=s.h(t,"postedExpensesCount")
q=r==null?s.h(t,"PostedExpensesCount"):r
if(q==null)q=0
r=s.h(t,"totalPostedLine8710Cad")
if(r==null)r=s.h(t,"TotalPostedLine8710Cad")
p=A.ak(r==null?0:r)
r=s.h(t,"skippedAlreadyPostedCount")
o=r==null?s.h(t,"SkippedAlreadyPostedCount"):r
if(o==null)o=0
s=u.c.H(y.q).f
r=B.b5.h(0,y.e.i("au.T").a(800))
r.toString
s.P(A.aN(null,null,null,r,null,B.k,null,A.c("CRA Form T776 Line 8710: Posted "+A.k(q)+" deductible interest entry(ies) ($"+B.f.p(p,2)+" CAD; "+A.k(o)+" already posted this month).",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
x=6
return A.b(u.FA(),$async$Yp)
case 6:case 5:case 1:return A.f(v,w)}})
return A.h($async$Yp,w)},
FQ(d){return this.bEv(d)},
bEu(){return this.FQ(null)},
bEv(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FQ=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:h={}
x=3
return A.b(new A.iw(new A.at()).jW(0),$async$FQ)
case 3:g=f
if(u.c==null){x=1
break}t=d==null
s=t?null:d.c
if(s==null){u.a.toString
r=null}else r=s
if(r==null){s=J.aa(g)
r=s.gb_(g)?s.gS(g).a:1}h.a=r
s=t?null:d.e
if(s==null)s=""
q=$.aq()
p=!t
o=p?B.f.p(d.x,2):""
n=p?B.f.p(d.y,2):""
m=p?""+d.Q:""
l=p?B.f.p(d.ay,0):""
k=p?B.f.p(d.ch,0):""
p=p?B.f.p(d.CW,0):""
j=t?null:d.r
h.b=j==null?"FixedMortgage":j
if((t?null:d.ax)!=null){t=d.ax
t.toString
t=A.bV(t)
i=t==null?new A.X(Date.now(),0,!1).aP(31536e9):t}else i=new A.X(Date.now(),0,!1).aP(31536e9)
h.c=i
t=u.c
t.toString
x=6
return A.b(A.aP(null,null,!0,null,new C.d7C(h,u,d,g,new A.H(new A.al(s,B.M,B.L),q),new A.H(new A.al(o,B.M,B.L),q),new A.H(new A.al(n,B.M,B.L),q),new A.H(new A.al(m,B.M,B.L),q),new A.H(new A.al(l,B.M,B.L),q),new A.H(new A.al(k,B.M,B.L),q),new A.H(new A.al(p,B.M,B.L),q)),t,null,!0,!0,y.y),$async$FQ)
case 6:x=f===!0?4:5
break
case 4:x=7
return A.b(u.FA(),$async$FQ)
case 7:case 5:case 1:return A.f(v,w)}})
return A.h($async$FQ,w)},
Lo(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$Lo=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=4
return A.b(A.aP(null,null,!0,null,new C.d7n(d,e),u,null,!0,!0,y.y),$async$Lo)
case 4:x=g===!0&&v.c!=null?2:3
break
case 2:x=5
return A.b(v.d.a0Q(d.a),$async$Lo)
case 5:x=6
return A.b(v.FA(),$async$Lo)
case 6:case 3:return A.f(null,w)}})
return A.h($async$Lo,w)},
O(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.mO(2,j,"$"),h=B.co.h(0,y.e.i("au.T").a(700))
h.toString
x=y.p
h=A.C(A.a([A.a7(B.pC,h,j,j),B.J,D.dpK],x),B.l,B.i,B.P,0,j)
w=A.a([],x)
if(k.e.x.length!==0){v=k.r
u=v?j:k.gbGk()
w.push(A.bf(B.ZB,A.c(v?"Posting...":"Post Month Line 8710 Interest",j,j,j,j,j,j,j,j),u,j))}w.push(A.b_(B.dj,j,D.dDt,new C.d7F(k),j))
h=A.a([A.ae(B.aE,A.a([h,A.ae(B.O,w,B.W,8,8)],x),B.a3,8,12),B.R],x)
if(k.f)h.push(D.cKC)
else{w=k.e
if(w.x.length===0){x=A.r(d).ax
w=x.rx
h.push(A.c("No persisted mortgages or HELOCs yet. Add your property loans to split monthly P&I into non-deductible equity paydown vs. CRA Form T776 Line 8710 deductible interest and track renewal cliffs.",j,j,j,j,A.R(j,j,w==null?x.k3:w,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j))}else{w=A.bb(j,j,A.c("Total Debt: "+i.R(w.b)+" @ "+B.f.p(k.e.r,2)+"%",j,j,j,j,A.b3(j),j,j,j),j,j,j,j,j,j,j)
v=A.bb(j,j,A.c("Monthly P&I: "+i.R(k.e.c),j,j,j,j,A.b3(j),j,j,j),j,j,j,j,j,j,j)
u=A.r(d).ax
t=u.cy
if(t==null){t=u.CW
u=t==null?u.y:t}else u=t
t=i.R(k.e.f)
s=A.r(d).ax
r=s.db
if(r==null){r=s.cx
s=r==null?s.z:r}else s=r
s=A.a([A.ae(B.O,A.a([w,v,A.bb(j,u,A.c("CRA Line 8710 Deductible/mo: "+t,j,j,j,j,A.b3(A.R(j,j,s,j,j,j,j,j,j,j,j,j,j,j,B.a5,j,j,!0,j,j,j,j,j,j,j,j)),j,j,j),j,j,j,j,j,j,j),A.bb(j,j,A.c("Equity Paydown/mo: "+i.R(k.e.e),j,j,j,j,A.b3(j),j,j,j),j,j,j,j,j,j,j)],x),B.W,8,16),B.R],x)
for(w=k.e.x,v=w.length,q=0;q<w.length;w.length===v||(0,A.a1)(w),++q){p=w[q]
u=p.id==="Urgent"
t=u?B.bU:B.VV
t=A.a7(t,u?A.r(d).ax.fy:A.r(d).ax.b,j,j)
u=p.d
u=u.length!==0?u+" \u2022 ":""
r=i.R(p.x)
o=B.f.p(p.y,2)
u=A.c(u+p.e+" ("+p.r+") \u2014 "+r+" @ "+o+"%",j,j,j,j,B.aF.li(B.eN),j,j,j)
r=i.R(p.db)
o=i.R(p.fx)
n=B.f.p(p.fr,0)
m=i.R(p.dy)
l=p.go
l=l!=null?" \u2022 Renews in "+A.k(l)+"d":""
s.push(new A.c7(t,u,A.c("P&I: "+r+"/mo \u2022 Line 8710 Interest: "+o+" ("+n+"% traced) \u2022 Principal: "+m+l,j,j,j,j,B.hg.li(B.eN),j,j,j),A.C(A.a([A.aw(j,j,j,B.eJ,j,j,new C.d7G(k,p),j,j,j,"Edit Loan",j),A.aw(j,j,j,B.eM,j,j,new C.d7H(k,p,i),j,j,j,"Delete Loan",j)],x),B.l,B.i,B.P,0,j),j,!0,j,j,j,j,B.Z,!0,j,j,j,!1,j,j,j,!1,j,j,j,j,j,j,j,j,!0,j,j))}B.c.q(h,s)}}return A.ay(new A.M(B.a8,A.A(h,B.z,B.i,B.j,0,B.m),j),j,j,j,N.Tc,j)}}
var z=a.updateTypes(["a8(a8,jC)","x(jC)","aY<~>()","m(jC)","u(jC,jC)","u(v8,v8)","x(kC)","c7(kC)","dN(jC)","u?(jC)","u(u,jC)","a8(jC)","x(v8)","c7(v8)","P<m,ax>(jC)","c7(jC)","En(P<m,@>)","x(ha)"])
C.bh7.prototype={
$1(d){return y.G.a(d).Q},
$S:15}
C.bh8.prototype={
$1(d){return this.b0s(y.G.a(d))},
b0s(d){var x=0,w=A.i(y.W),v,u=2,t=[],s=this,r,q,p
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.fh(d.a),$async$$1)
case 7:r=f
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$$1,w)},
$S:599}
C.bh9.prototype={
$2(d,e){var x,w=y.S
w.a(d)
w.a(e)
x=B.b.aA(d.c,e.c)
return x!==0?x:B.b.aA(d.d,e.d)},
$S:z+4}
C.bh6.prototype={
$1(d){return A.bj(d)*12+A.cb(d)},
$S:2227}
C.bh3.prototype={
$0(){return A.K(y.s,y.i)},
$S:2228}
C.bh4.prototype={
$2(d,e){var x,w,v,u,t,s,r=this
A.a6(d)
y.o.a(e)
x=r.a
w=J.aa(e)
v=w.h(e,x)
if(v==null)return
w=w.gdE(e)
u=w.co(w,new C.bh0(x)).bp(0,new C.bh1(),y.i).dM(0)
t=u.length===0?0:B.c.eo(u,new C.bh2())/u.length
s=r.b.h(0,d)
x=s.a
w=r.d.h(0,x)
if(w==null)w="Property "+x
B.c.n(r.c,new C.v8(x,w,s.b,v,t))},
$S:2229}
C.bh0.prototype={
$1(d){var x=y.n.a(d).a,w=this.a
return x<w&&x>=w-3},
$S:2230}
C.bh1.prototype={
$1(d){return y.n.a(d).b},
$S:2231}
C.bh2.prototype={
$2(d,e){return A.ai(d)+A.ai(e)},
$S:80}
C.bh5.prototype={
$2(d,e){var x=y.t
x.a(d)
return B.f.aA(x.a(e).gSs(),d.gSs())},
$S:z+5}
C.eur.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bX(new C.euq(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:8}
C.euq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="\u2022"
y.r.a(d)
y.D.a(e)
x=A.r(d).ax
w=A.r(d).ax.a===B.c3
v=j.b
u=y.p
t=A.C(A.a([D.b_0,B.J,A.O(A.c("Qu\xe9bec Relev\xe9 31 (RL-31) & TAL Rent-Fixing Worksheet ("+v+")",i,i,i,i,i,i,i,i),1)],u),B.l,B.i,B.j,0,i)
s=A.bu(d,B.bg,y.bN).w
r=x.d
if(r==null)r=x.b
r=A.a([A.ah(i,D.dS0,B.E,i,i,new A.aj(r.E(w?0.25:0.45),i,i,A.a5(10),i,i,B.I),i,i,i,i,B.ap,i,i,i),B.R],u)
q=j.c
p=J.aa(q)
if(p.gaj(q)){q=x.rx
r.push(new A.M(B.f3,A.c("No occupied Qu\xe9bec (CA-QC) dwellings found for Dec 31, or connect CoreApi to export XML/PDF RL-31 slips.",i,i,i,i,A.R(i,i,q==null?x.k3:q,i,i,i,i,i,i,i,i,12.5,i,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),i))}else for(q=p.gap(q);q.B();){p=q.gG(q)
o=A.c(p.b+" \u2014 Dwelling #"+p.c,i,i,i,i,B.az,i,i,i)
n=A.c("Dec 31 Tenants: "+p.d+" \u2022 "+p.e,i,i,i,i,i,i,i,i)
r.push(new A.c7(B.uj,o,n,A.bb(i,i,A.c(p.f?"RL-31 Issued":"Ready",i,i,i,i,i,i,i,i),i,i,i,i,i,i,B.a0),i,!0,i,i,i,i,B.Z,!0,i,i,i,!1,i,i,i,!1,i,i,i,i,i,i,i,i,!0,i,i))}r.push(B.bm)
r.push(D.dug)
r.push(B.R)
q=j.d
p=j.e
o=j.f
r.push(new A.bk(A.a([A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),q,i,i,i,i,i,2,D.bgq,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.am,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),p,i,i,i,i,i,2,D.bi6,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.aH,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),o,i,i,i,i,i,2,D.blz,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.am,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.Y)
n=j.r
m=j.w
l=j.x
r.push(new A.bk(A.a([A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),n,i,i,i,i,i,2,D.blk,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.am,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),m,i,i,i,i,i,2,D.bqm,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.am,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.x,!1,i,!0,B.k,i,A.Z(),l,i,i,i,i,i,2,D.bhb,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.am,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.b3(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.Y)
k=j.a
r.push(new A.dK(B.d2,i,i,A.bf(D.bbh,D.dHU,new C.eun(k,q,d,j.y,o,n,m,l,p,e),i),i))
if(k.a!=null){q=B.ah.E(w?0.2:0.1)
p=A.a5(10)
o=A.b5(B.ah,1)
n=j.z
n=A.c("TAL Recommended Rent: "+n.R(k.a.c)+"/mo (+"+n.R(k.a.b)+"/mo \u2022 +"+B.f.p(k.a.d,2)+"%)",i,i,i,i,A.b3(B.cl),i,i,i)
m=k.a
B.c.q(r,A.a([B.H,A.ah(i,A.A(A.a([n,B.av,A.c(m.e+" Tenant response window: "+m.f+" days.",i,i,i,i,B.b3,i,i,i)],u),B.z,B.i,B.j,0,B.m),B.E,i,i,new A.aj(q,i,o,p,i,i,B.I),i,i,i,i,B.bn,i,i,i)],u))}r=A.b9(A.A(r,B.ag,B.i,B.P,0,B.m),i,B.o,i,i,i,B.T)
u=A.a([],u)
if(k.a!=null)u.push(A.aH(B.pQ,i,D.duZ,new C.euo(k,v,j.z,d),i))
u.push(A.bT(B.bQ,new C.eup(d),i))
return A.aV(u,new A.bm(new A.b7(0,720,0,s.a.b*0.82),r,i),i,i,t,i)},
$S:9}
C.eun.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:n=A.c0(u.b.a.a)
if(n==null)n=0
if(n<=0){u.c.H(y.q).f.P(D.cYy)
x=1
break}t=A.c0(u.e.a.a)
if(t==null)t=0
s=A.c0(u.f.a.a)
if(s==null)s=0
r=A.c0(u.r.a.a)
if(r==null)r=0
q=A.c0(u.w.a.a)
if(q==null)q=0
p=A.aG(B.b.j(u.x.a.a),null)
if(p==null)p=1
x=3
return A.b(u.d.a1s(n,r,q,t,s,p),$async$$0)
case 3:o=e
if(u.c.e!=null)u.y.$1(new C.eum(u.a,o))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.eum.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.euo.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=""+v.b
t=v.c
s=v.a
r="AVIS DE MODIFICATION DU BAIL (Art. 1942 C.c.Q.)\nTax Year: "+u+"\nCurrent Rent: "+t.R(s.a.a)+"\nProposed New Monthly Rent: "+t.R(s.a.c)+" (+"+B.f.p(s.a.d,2)+"%)\n"+s.a.e
x=2
return A.b(A.cW(new A.cT(r)),$async$$0)
case 2:x=3
return A.b(A.jX(r,"Quebec_TAL_Art1942_Notice_"+u+".txt","text/plain;charset=utf-8","Qu\xe9bec TAL Art. 1942 C.c.Q. Lease Modification Notice ("+u+")",null),$async$$0)
case 3:u=v.d
if(u.e!=null)u.H(y.q).f.P(D.cXl)
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.eup.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cqR.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
C.cqS.prototype={
$0(){var x=this.a,w=this.b,v=J.aa(w)
x.CW=y.R.a(v.h(w,0))
x.cx=y.d4.a(v.h(w,1))
x.k2=y.b6.a(v.h(w,2))
x.cy=y.bf.a(v.h(w,3))
x.fy=y.M.a(v.h(w,4))
x.go=y.Q.a(v.h(w,5))
x.ch=y.a.a(v.h(w,6))
x.ay=y.aN.a(v.h(w,7))
x.dx=!1},
$S:0}
C.cqT.prototype={
$0(){var x=this.a
x.dy="Could not load rent roll: "+A.k(this.b)
x.dx=!1},
$S:0}
C.cr8.prototype={
$0(){var x,w=this.a,v=A.ac(w,!0,y.w),u=A.ac(w,!0,y.J)
if(v==null)x=null
else{w=v.vN(u==null?null:u.gdr())
x=w}if(x==null)x="CA"
A:{if("CA"===x){w="CRA T776 / Tax Bundler (#7)"
break A}if("US"===x){w="Schedule E / Tax Bundler (#7)"
break A}w="Schedule E / T776 Tax Bundler (#7)"
break A}return w},
$S:50}
C.cr9.prototype={
$0(){return A.am(this.a).V(0,"/payments/new",null)},
$S:0}
C.cpv.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).f},
$S:z+0}
C.cpw.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).r},
$S:z+0}
C.cpx.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).gaig()},
$S:z+0}
C.cpB.prototype={
$2(d,e){var x
A.ai(d)
x=y.S.a(e).w
return d+(x>0?x:0)},
$S:z+0}
C.cpC.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.alL(v.a,u.y,u.Q,null,u.at,u.f,u.w,u.b,u.c,u.r,u.a,u.d),$async$$0)
case 2:return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cpD.prototype={
$1(d){var x=this.a
return x.l(new C.cpu(x))},
$S:3}
C.cpu.prototype={
$0(){return this.a.db="All"},
$S:0}
C.cpE.prototype={
$1(d){var x,w,v=null
y.U.a(d)
x=d.a
w=this.a
return A.cI(v,v,A.c(x+": $"+B.f.p(d.b,0),v,v,v,v,A.b3(v),v,v,v),v,new C.cpt(w,d),w.db===x,v,v)},
$S:840}
C.cpt.prototype={
$1(d){var x=this.a
return x.l(new C.cpq(x,this.b))},
$S:3}
C.cpq.prototype={
$0(){return this.a.db=this.b.a},
$S:0}
C.cpF.prototype={
$1(d){return y.E.a(d).ax===this.a.db},
$S:z+6}
C.cpG.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
y.E.a(d)
x=d.y
w=x>0
v=w?B.bU:B.ds
if(w){u=y.e.i("au.T")
if(q.b){u=B.as.h(0,u.a(300))
u.toString}else{u=B.as.h(0,u.a(700))
u.toString}}else if(q.b){u=B.fS.h(0,y.f.i("au.T").a(200))
u.toString}else{u=B.au.h(0,y.e.i("au.T").a(700))
u.toString}u=A.a7(v,u,p,p)
v=A.c(d.c+" \u2022 "+d.d+" \u2014 "+d.e,p,p,p,p,B.aF,p,p,p)
x=B.f.p(x,2)
t=d.ay
s=t.length===0
r=s?"None":t
r=A.c("Balance: $"+x+" \u2022 "+d.at+"d past due \u2022 Recommended: "+r,p,p,p,p,A.b3(p),p,p,p)
if(w)x=A.bf(B.l3,A.c(!s?t:"Serve Statutory Notice",p,p,p,p,p,p,p,p),new C.cps(q.a,q.c,d),p)
else x=p
return A.bv(!1,B.Z,!0,p,!0,p,p,p,!0,p,p,u,p,p,p,p,p,p,!1,p,p,p,p,p,r,p,v,p,p,x,p)},
$S:z+7}
C.cps.prototype={
$0(){return this.a.Y4(this.b,this.c)},
$S:0}
C.cpH.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
y.S.a(d)
x=d.w
w=x>0
v=(w?x:0)>0
if(v){u=h.b
t=u.id
u=t==null?u.fy:t
u=new A.cH(u.E(h.c?0.22:0.28),y.x)}else u=g
t=A.cj(A.c(d.c+" \u2022 "+d.d,g,g,g,g,B.az,g,g,g),g)
s=A.cj(A.c(d.e,g,g,g,g,g,g,g,g),g)
r=A.cj(A.c("$"+B.f.p(d.f,0),g,g,g,g,A.b3(g),g,g,g),g)
q=A.cj(A.c("$"+B.f.p(d.r,0),g,g,g,g,A.b3(g),g,g,g),g)
p=B.f.p(d.gaYF(),0)
o=h.c
n=y.e
m=n.i("au.T")
if(o){m=B.bb.h(0,m.a(300))
m.toString}else{m=B.bb.h(0,m.a(800))
m.toString}m=A.cj(A.c("-$"+p,g,g,g,g,A.b3(A.R(g,g,m,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.f.p(d.gaig(),0)
if(o){l=B.fS.h(0,y.f.i("au.T").a(200))
l.toString}else{l=B.au.h(0,n.i("au.T").a(800))
l.toString}l=A.cj(A.c("$"+p,g,g,g,g,A.b3(A.R(g,g,l,g,g,g,g,g,g,g,g,g,g,g,B.a5,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.f.p(d.gq5(),0)
if(d.gq5()>0){k=n.i("au.T")
if(o){k=B.bb.h(0,k.a(300))
k.toString}else{k=B.bb.h(0,k.a(900))
k.toString}}else{k=h.b
j=k.rx
k=j==null?k.k3:j}p=A.cj(A.c("$"+p,g,g,g,g,A.b3(A.R(g,g,k,g,g,g,g,g,g,g,g,g,g,g,d.gq5()>0?B.K:B.b6,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
k=B.f.p(d.gq6(),0)
if(d.gq6()>0){j=n.i("au.T")
if(o){j=B.as.h(0,j.a(300))
j.toString}else{j=B.as.h(0,j.a(700))
j.toString}}else{j=h.b
i=j.rx
j=i==null?j.k3:i}k=A.cj(A.c("$"+k,g,g,g,g,A.b3(A.R(g,g,j,g,g,g,g,g,g,g,g,g,g,g,d.gq6()>0?B.K:B.b6,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
j=w?x:0
j=B.f.p(j-d.gq5()-d.gq6(),0)
i=w?x:0
if(i-d.gq5()-d.gq6()>0){n=n.i("au.T")
if(o){o=B.as.h(0,n.a(200))
o.toString}else{o=B.as.h(0,n.a(900))
o.toString}}else{o=h.b
n=o.rx
o=n==null?o.k3:n}x=w?x:0
w=A.cj(A.c("$"+j,g,g,g,g,A.b3(A.R(g,g,o,g,g,g,g,g,g,g,g,g,g,g,x-d.gq5()-d.gq6()>0?B.K:B.b6,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
return A.m3(A.a([t,s,r,q,m,l,p,k,w,A.cj(v?A.bf(B.l3,D.dCP,new C.cpr(h.a,h.d,d),g):D.ayy,g)],y.F),u,g,!1)},
$S:z+8}
C.cpr.prototype={
$0(){return this.a.a9M(this.b,this.c)},
$S:0}
C.cpI.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).gaYF()},
$S:z+0}
C.cpy.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).gq5()},
$S:z+0}
C.cpz.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).gq6()},
$S:z+0}
C.cpA.prototype={
$2(d,e){var x
A.ai(d)
y.S.a(e)
x=e.w
x=x>0?x:0
return d+(x-e.gq5()-e.gq6())},
$S:z+0}
C.cp7.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cp8.prototype={
$1(d){return y.S.a(d).c===this.a.f},
$S:z+1}
C.cp9.prototype={
$1(d){return y.S.a(d).b},
$S:z+9}
C.cpp.prototype={
$1(d){var x=this.a
return d.gb0()===x.y&&d.gbc()===x.z},
$S:2233}
C.cph.prototype={
$2(d,e){A.ai(d)
y.S.a(e)
return d+(this.a?e.gaig():e.r)},
$S:z+0}
C.cpi.prototype={
$1(d){var x
y.A.a(d)
if(this.b.$1(d.x))x=this.a.f==null||J.cM(this.c,new C.cp6(d))
else x=!1
return x},
$S:17}
C.cp6.prototype={
$1(d){return y.S.a(d).c===this.a.r},
$S:z+1}
C.cpj.prototype={
$2(d,e){A.ai(d)
y.A.a(e)
return d+B.v.ar(e.y.bo(e.x).a,6e7)/60},
$S:101}
C.cpk.prototype={
$1(d){var x
y._.a(d)
if(this.b.$1(d.x))x=this.a.f==null||this.c.m(0,d.b)
else x=!1
return x},
$S:45}
C.cpl.prototype={
$2(d,e){return A.ai(d)+y._.a(e).r},
$S:143}
C.cpm.prototype={
$0(){var x=this
return x.a.bqf(x.b,x.e,x.d,x.f,x.c,x.r,x.w)},
$S:0}
C.cpn.prototype={
$1(d){var x
A.ad(d)
if(d!=null){x=this.a
x.l(new C.cp5(x,d))}},
$S:5}
C.cp5.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cpo.prototype={
$1(d){var x
A.ad(d)
if(d!=null){x=this.a
x.l(new C.cp4(x,d))}},
$S:5}
C.cp4.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cpa.prototype={
$0(){var x=this.b,w=this.a
w.l(new C.cp3(w,A.aW(A.bj(x),A.cb(x)-1,1,0,0,0,0)))},
$S:0}
C.cp3.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bj(w)
x.z=A.cb(w)},
$S:0}
C.cpb.prototype={
$0(){var x=this.a
x.l(new C.cp2(x,this.b))},
$S:0}
C.cp2.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bj(w)
x.z=A.cb(w)},
$S:0}
C.cpc.prototype={
$1(d){var x=null
A.a6(d)
return A.be(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cpd.prototype={
$1(d){var x=this.a
x.l(new C.cp1(x,A.I(d)))},
$S:7}
C.cp1.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cpe.prototype={
$1(d){var x=this.a
return x.l(new C.cp0(x,A.ai(d)))},
$S:66}
C.cp0.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cpf.prototype={
$1(d){var x=this.a
return x.l(new C.cp_(x,A.ai(d)))},
$S:66}
C.cp_.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cpg.prototype={
$1(d){var x=this.a
return x.l(new C.coZ(x,A.ai(d)))},
$S:66}
C.coZ.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cqQ.prototype={
$1(d){var x,w,v=null
y.r.a(d)
x=this.b
w=A.hb(x,K.On)
return A.aV(A.a([A.aL(!1,B.bQ,v,v,!0,v,v,new C.cqN(d),v,v),A.aH(B.pR,v,D.dRt,new C.cqO(this.c,x),v),A.b_(B.m2,v,D.dQ6,new C.cqP(this.a,x,d),v)],y.p),new A.bm(B.rn,w,v),v,v,D.dLb,v)},
$S:11}
C.cqN.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cqO.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.jX(v.b,"Owner_Distribution_Statement_"+A.bH("yyyy_MM",null).R(u)+".txt","text/plain;charset=utf-8","Owner Distribution Statement ("+A.bH("MMMM yyyy",null).R(u)+")",null),$async$$0)
case 2:return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqP.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cW(new A.cT(u.b)),$async$$0)
case 3:t=u.c
if(t.e==null||u.a.c==null){x=1
break}A.a0(t,!1).M(null,y.X)
u.a.c.H(y.q).f.P(D.cYX)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqg.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="Total Capitalized Cost Basis: $",d="CRA Form T776 (Statement of Real Estate Rentals) Line-by-Line Tax Matrix ("
y.v.a(a1)
x=a1.b
w=g.b
v=f
if(w){if(!(x==null)){v=x.ax
v=v.gdE(v)
v=v.dM(v)}u=v}else{if(!(x==null)){v=x.at
v=v.gdE(v)
v=v.dM(v)}u=v}if(u==null)u=A.a([],y.cW)
B.c.b8(u,new C.cpY())
t=B.c.b5(u,0,new C.cpZ(),y.i)
if(w)v="CRA Form T776 Tax Bundle"
else v=g.c&&!g.d?"IRS Schedule E Tax Bundle":"Schedule E / T776 Tax Bundle"
s=A.r(a0).ok.r
v=A.c(v,f,f,f,f,s==null?f:s.aX(B.K),f,f,f)
s=g.a
r=s.fr
q=A.a([],y.u)
for(p=A.bj(new A.X(Date.now(),0,!1)),o=y.c;p>=A.bj(new A.X(Date.now(),0,!1))-5;--p)q.push(new A.T(p,A.c("Tax year "+p,f,f,f,f,B.hg.li(B.eN),f,f,f),B.S,f,o))
o=g.c
r=A.hf(f,f,f,f,!1,!1,q,new C.cq_(s,o),f,f,r,y.s)
q=A.aH(B.XL,f,D.dER,new C.cq8(a0),f)
n=u.length===0&&s.fy==null?f:new C.cq9(s,o,u,a0)
m=!o
l=y.p
n=A.a([v,r,q,A.b_(B.Xo,f,A.c(m?"Export T776 CSV":"Export CPA CSV",f,f,f,f,f,f,f,f),n,f)],l)
if(s.fy!=null||u.length!==0)n.push(A.aH(D.b3F,f,A.c(m?"Export T776 JSON":"Export CPA JSON",f,f,f,f,f,f,f,f),new C.cqa(s,o,x,t,u,a0),f))
n.push(A.b_(D.bba,f,D.dCM,new C.cqb(s,a0),f))
n.push(A.bf(B.a_p,A.c(w?"CRA Audit Defense Dossier":"IRS Audit Defense Dossier",f,f,f,f,f,f,f,f),new C.cqc(s,w,a0),f))
n.push(A.bf(B.tX,D.dwg,new C.cqd(s,a0),f))
n.push(A.bf(D.b8o,A.c(w?"CapEx & CRA CCA Wizard":"CapEx & Depreciation Wizard ($2,500 Safe Harbor)",f,f,f,f,f,f,f,f),new C.cqe(s,a0),f))
v=s.k3
r=v?f:s.gbRO()
q=v?B.cR:B.u8
n.push(A.bf(q,A.c(v?"Uploading Receipt...":"Attach Receipt Photo ("+J.an(s.k2)+")",f,f,f,f,f,f,f,f),r,f))
v=g.d
if(v)B.c.q(n,A.a([A.aH(D.b6N,f,D.dlc,new C.cqf(a0),f),A.aH(D.aZ5,f,D.doP,new C.cq0(a0),f),A.aH(D.b0r,f,A.c("Tax-Year Lock ("+s.fr+")",f,f,f,f,f,f,f,f),new C.cq1(s,a0),f),A.aH(B.q4,f,D.dmL,new C.cq2(s,a0),f)],l))
r=A.ae(B.O,n,B.a3,12,12)
q=g.e
n=q.d
if(n==null)n=q.b
m=g.f
n=n.E(m?0.25:0.45)
k=A.a7(B.xR,q.b,f,28)
j=s.ch
i=j.a
i=A.c(w?"CRA Capital Cost Allowance (CCA) Asset Schedule ("+i+")":"MACRS / CRA CCA Asset Depreciation Schedule ("+i+")",f,f,f,f,B.cl,f,f,f)
j=j.c
j=w?e+B.f.p(j,2)+" \u2022 Current Year CCA Deduction (T776 Line 9936): $"+B.f.p(s.ch.d,2)+" ("+s.ch.f.length+" assets)":e+B.f.p(j,2)+" \u2022 Current Year Deduction (Line 18 / 9936): $"+B.f.p(s.ch.d,2)+" \u2022 IRS Sec. 1.263(a)-1(f) De Minimis Safe Harbor (<= $2,500): $"+B.f.p(s.ch.e,2)+" ("+s.ch.f.length+" assets)"
n=A.a([r,B.U,A.ay(A.bv(!1,f,f,f,!0,f,f,f,!0,f,f,k,f,f,f,f,f,f,!1,f,f,f,f,f,A.c(j,f,f,f,f,A.b3(B.b3),f,f,f),f,i,f,f,A.aH(B.Y_,f,D.dr1,new C.cq3(s,a0),f),f),f,n,f,f,f),B.U],l)
r=s.fy
if(r!=null&&r.Q.length!==0){if(w)k=d+s.fr+")"
else{k=o&&!v
j=""+s.fr
k=k?"IRS Form 1040 Schedule E Line-by-Line Tax Matrix ("+j+")":"IRS Form 1040 Schedule E & CRA Form T776 Line-by-Line Tax Matrix ("+j+")"}k=A.c(k,f,f,f,f,B.bV,f,f,f)
j=w?"Gross Rents":"Line 3 Rents"
r=A.bb(f,f,A.c(j+": $"+B.f.p(r.e,2),f,f,f,f,A.b3(B.bi),f,f,f),f,f,f,f,f,f,f)
j=w?"Total T776 Expenses":"Line 20 Expenses"
j=A.bb(f,f,A.c(j+": $"+B.f.p(s.fy.f,2),f,f,f,f,A.b3(B.bi),f,f,f),f,f,f,f,f,f,f)
if(s.fy.w>=0)i=B.ah.E(m?0.25:0.14)
else i=B.bw.E(m?0.25:0.14)
h=w?"Net Rental Income (Line 9946)":"Net Schedule E"
h=A.ae(B.aE,A.a([k,A.ae(B.O,A.a([r,j,A.bb(f,i,A.c(h+": $"+B.f.p(s.fy.w,2),f,f,f,f,A.b3(B.ls),f,f,f),f,f,f,f,f,f,f)],l),B.W,6,8)],l),B.a3,8,12)
i=A.a([],y.C)
if(o)i.push(D.aEO)
i.push(new A.cP(A.c(w?"Expense Category Description":"Schedule E Category Description",f,f,f,f,f,f,f,f),!1))
if(v)i.push(D.Sc)
i.push(D.aFk)
i.push(D.aER)
r=s.fy.Q
k=A.E(r)
j=k.i("z<1,dN>")
r=A.t(new A.z(r,k.i("dN(1)").a(new C.cq4(s,o,v,w)),j),j.i("S.E"))
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([h,B.Y,A.b9(A.nR(f,i,42,36,f,38,r,!0),f,B.o,f,f,f,B.ao)],l),B.z,B.i,B.j,0,B.m),f),f,f,f,f,f),B.U],l))}else if(w&&x!=null&&u.length!==0){r=A.c(d+s.fr+")",f,f,f,f,B.bV,f,f,f)
k=x.e
j=A.bb(f,f,A.c("Gross Rents (Line 8299): $"+B.f.p(k,2),f,f,f,f,A.b3(B.bi),f,f,f),f,f,f,f,f,f,f)
i=A.bb(f,f,A.c("Total T776 Expenses: $"+B.f.p(t,2),f,f,f,f,A.b3(B.bi),f,f,f),f,f,f,f,f,f,f)
k-=t
if(k>=0)h=B.ah.E(m?0.25:0.14)
else h=B.bw.E(m?0.25:0.14)
k=A.ae(B.aE,A.a([r,A.ae(B.O,A.a([j,i,A.bb(f,h,A.c("Net Rental Income (Line 9946): $"+B.f.p(k,2),f,f,f,f,A.b3(B.ls),f,f,f),f,f,f,f,f,f,f)],l),B.W,6,8)],l),B.a3,8,12)
h=A.E(u)
i=h.i("z<1,dN>")
r=A.t(new A.z(u,h.i("dN(1)").a(new C.cq5()),i),i.i("S.E"))
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([k,B.Y,A.b9(A.nR(f,D.chc,42,36,f,38,r,!0),f,B.o,f,f,f,B.ao)],l),B.z,B.i,B.j,0,B.m),f),f,f,f,f,f),B.U],l))}if(o&&s.go!=null){r=s.go
k=A.c("IRS 750-Hour Real Estate Professional (REP) & Material Participation Tracker ("+r.a+")",f,f,f,f,B.bV,f,f,f)
if(r.at)r=B.ah.E(m?0.25:0.14)
else r=B.bo.E(m?0.25:0.18)
j=s.go
j=j.at?"750-Hr REP Qualified":B.f.p(j.e,1)+" / 750.0 hrs ("+B.f.p(s.go.y,1)+"%)"
j=A.ae(B.aE,A.a([k,A.bb(f,r,A.c(j,f,f,f,f,A.b3(B.de),f,f,f),f,f,f,f,f,f,f)],l),B.W,8,12)
r=B.f.ak(s.go.e/750,0,1)
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([j,B.R,A.oU(f,A.a5(4),f,8,r),B.R,A.c("Rental Operations: "+B.f.p(s.go.f,1)+"h \u2022 Travel ("+B.f.p(s.go.ay,0)+" mi): "+B.f.p(s.go.r,1)+"h \u2022 50%+ Personal Services Test: "+B.f.p(s.go.x,1)+"% \u2022 Linked Work Orders: "+s.go.ch,f,f,f,f,A.b3(B.b3),f,f,f)],l),B.z,B.i,B.j,0,B.m),f),f,f,f,f,f),B.U],l))}if(v)r=x!=null||s.fy!=null
else r=!1
if(r){r=s.fr
k=s.fy
j=k==null
i=j?f:k.e
if(i==null)i=x==null?f:x.e
if(i==null)i=0
k=j?f:k.f
if(k==null){k=x==null
j=k?f:x.f
if(j==null)j=0
k=k?f:x.z
k=j+(k==null?0:k)}j=x==null?f:x.r
if(j==null)j=0
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.eFU(j,i,k,s.ch.d,r),f),f,f,f,f,f),B.U],l))}r=g.r
r=r==null?f:r.b.fr
if(r!==!0)v=v&&o
else v=!0
if(v)v=x!=null||s.fy!=null
else v=!1
if(v){v=s.fr
r=s.fy
o=r==null
k=o?f:r.e
if(k==null)k=x==null?f:x.e
if(k==null)k=0
j=o?f:r.f
if(j==null){j=x==null
i=j?f:x.f
if(i==null)i=0
j=j?f:x.z
j=i+(j==null?0:j)}r=o?f:r.w
if(r==null){r=x==null
o=r?f:x.e
if(o==null)o=0
i=r?f:x.f
if(i==null)i=0
r=r?f:x.z
r=o-(i+(r==null?0:r))}o=x==null?f:x.ax
B.c.q(n,A.a([new A.a40(v,k,j,r,o==null?B.qr:o,f),B.U],l))}if(a1.a!==B.x7)n.push(B.bK)
else if(x==null)n.push(D.axj)
else if(u.length===0)n.push(A.ay(A.bv(!1,f,f,f,!0,f,f,f,!0,f,f,H.z8,f,f,f,f,f,f,!1,f,f,f,f,f,f,f,A.c("No deductible expenses, supplies or mileage recorded for "+s.fr+".",f,f,f,f,f,f,f,f),f,f,f,f),f,f,f,f,f))
else{v=A.E(u)
v=A.t(new A.z(u,v.i("v(1)").a(new C.cq6()),v.i("z<1,v>")),y.l)
v.push(B.aS)
r=x.y
r=A.c(w?"Total CRA Form T776 Deductible ("+B.f.p(r*1.60934,1)+" km Line 9281 included)":"Total deductible ("+B.f.p(r,1)+" mi @ $"+B.f.p(x.d,2)+"/mi included)",f,f,f,f,B.az,f,f,f)
o=B.f.p(t,2)
if(m){w=B.fS.h(0,y.f.i("au.T").a(200))
w.toString}else{w=B.au.h(0,y.e.i("au.T").a(800))
w.toString}v.push(A.bv(!1,f,f,f,!0,f,f,f,!0,f,f,f,f,f,f,f,f,f,!1,f,f,f,f,f,f,f,r,f,f,A.c("$"+o,f,f,f,f,A.b3(A.R(f,f,w,f,f,f,f,f,f,f,f,18,f,f,B.K,f,f,!0,f,f,f,f,f,f,f,f)),f,f,f),f))
n.push(A.ay(new A.M(B.a8,A.A(v,B.l,B.i,B.j,0,B.m),f),f,f,f,f,f))}if(J.bY(s.k2)){w=A.c("Synced Expense Receipt Vault ("+J.an(s.k2)+" in CoreApi /api/Media)",f,f,f,f,B.bV,f,f,f)
v=J.kq(s.k2,8)
r=v.$ti
o=r.i("z<S.E,dl>")
v=A.t(new A.z(v,r.i("dl(S.E)").a(new C.cq7(s,a0,q)),o),o.i("S.E"))
B.c.q(n,A.a([B.U,A.ay(new A.M(B.a8,A.A(A.a([w,B.H,A.ae(B.O,v,B.W,12,12)],l),B.z,B.i,B.j,0,B.m),f),f,f,f,f,f)],l))}return A.b9(new A.cX(A.A(n,B.z,B.i,B.j,0,B.m),1480,f,f),f,B.o,B.aP,f,f,B.T)},
$S:2234}
C.cpY.prototype={
$2(d,e){var x=y.U
return B.b.aA(x.a(d).a,x.a(e).a)},
$S:298}
C.cpZ.prototype={
$2(d,e){return A.ai(d)+y.U.a(e).b},
$S:378}
C.cq_.prototype={
$1(d){var x,w,v,u
A.ad(d)
if(d==null)return
x=this.a
w=this.b
x.l(new C.cpU(x,d,w))
v=y.as
x.d.azi(d).bN(new C.cpV(x),v)
if(w){u=$.dS().a
A.a9i(u,d).bN(new C.cpW(x),v)
A.XI(u,!0,d).bN(new C.cpX(x),v)}},
$S:5}
C.cpU.prototype={
$0(){var x=this.a,w=this.b
x.fr=w
x.fx=A.a9h(45,null,w)
if(!this.c)x.go=x.fy=null},
$S:0}
C.cpV.prototype={
$1(d){var x
y.a.a(d)
x=this.a
if(x.c!=null)x.l(new C.cpN(x,d))},
$S:2235}
C.cpN.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.cpW.prototype={
$1(d){var x
y.M.a(d)
x=this.a
if(x.c!=null)x.l(new C.cpM(x,d))},
$S:2236}
C.cpM.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.cpX.prototype={
$1(d){var x
y.Q.a(d)
x=this.a
if(x.c!=null)x.l(new C.cpL(x,d))},
$S:2237}
C.cpL.prototype={
$0(){return this.a.go=this.b},
$S:0}
C.cq8.prototype={
$0(){return A.am(this.a).V(0,"/property-profitability",null)},
$S:0}
C.cq9.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:j=!u.b
if(j){t=u.a
s=t.fy
r="CRA T776 Line,Category Description,Transactions,AmountCAD\n"
if(s!=null&&s.Q.length!==0){for(s=s.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.a1)(s),++p){o=s[p]
n=t.XB(o.b)
r+='"'+n+'","'+A.bU(o.c,'"','""')+'",'+o.e+","+B.f.p(o.d,2)+"\n"}t=r}else{for(t=u.c,s=t.length,p=0;p<t.length;t.length===s||(0,A.a1)(t),++p){m=t[p]
r+='"'+A.bU(m.a,'"','""')+'","CRA Form T776",1,'+B.f.p(m.b,2)+"\n"}t=r}l=t.charCodeAt(0)==0?t:t}else{t=u.a.fy
l=t!=null&&t.as.length!==0?t.as:new C.cpT(u.c).$0()}x=3
return A.b(A.cW(new A.cT(l)),$async$$0)
case 3:t=u.a.fr
k=j?"01_CRA_Form_T776_Summary_"+t+".csv":"01_IRS_Schedule_E_Summary_"+t+".csv"
t=""+t
x=4
return A.b(A.jX(l,k,"text/csv;charset=utf-8",j?"CRA Form T776 Summary ("+t+")":"Schedule E CPA CSV ("+t+")",null),$async$$0)
case 4:t=u.d
if(t.e==null){x=1
break}t=t.H(y.q).f
t.P(A.aN(null,null,null,null,null,B.k,null,A.c(j?"CRA Form T776 CPA CSV exported & copied to clipboard":"Schedule E CPA CSV package exported & copied to clipboard",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cpT.prototype={
$0(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0,u="TaxLine,Amount\n";v<x.length;x.length===w||(0,A.a1)(x),++v){t=x[v]
u+='"'+t.a+'",'+B.f.p(t.b,2)+"\n"}return u.charCodeAt(0)==0?u:u},
$S:50}
C.cqa.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.j(function(a0,a1){if(a0===1)return A.e(a1,w)
for(;;)switch(x){case 0:f=!u.b
e=u.a
d=e.fy
if(f){t=e.fr
s=d==null
r=s?null:d.e
if(r==null){r=u.c
r=r==null?null:r.e}if(r==null)r=0
q=s?null:d.f
if(q==null)q=u.d
p=e.ch
d=s?null:d.w
if(d==null){d=u.c
d=d==null?null:d.e
if(d==null)d=0
d-=u.d}s=A.a([],y.cR)
o=e.fy
if(o!=null&&o.Q.length!==0)for(o=o.Q,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.a1)(o),++k){j=o[k]
s.push(A.aD(["craT776Line",e.XB(j.b),"description",j.c,"transactions",j.e,"amountCad",j.d],m,l))}else for(o=u.e,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.a1)(o),++k){i=o[k]
s.push(A.aD(["craT776Line",i.a,"amountCad",i.b],m,l))}h=A.a02(A.aD(["jurisdiction","CA-CRA","form","CRA Form T776 \u2014 Statement of Real Estate Rentals","currency","CAD","taxYear",t,"grossRentalIncome",r,"totalT776Expenses",q,"ccaClaimLine9936",p.d,"netRentalIncomeLine9946",d,"t776Lines",s],y.N,y.K),null,"  ")}else{h=d==null?null:d.at
if(h==null)h="{}"}x=3
return A.b(A.cW(new A.cT(h)),$async$$0)
case 3:e=e.fr
g=f?"CRA_Form_T776_Bundle_"+e+".json":"IRS_Schedule_E_Bundle_"+e+".json"
e=""+e
x=4
return A.b(A.jX(h,g,"application/json;charset=utf-8",f?"CRA Form T776 JSON Bundle ("+e+")":"Schedule E CPA JSON Bundle ("+e+")",null),$async$$0)
case 4:e=u.f
if(e.e==null){x=1
break}e=e.H(y.q).f
e.P(A.aN(null,null,null,null,null,B.k,null,A.c(f?"CRA Form T776 CPA JSON bundle downloaded & copied to clipboard":"Schedule E CPA JSON bundle downloaded & copied to clipboard",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqb.prototype={
$0(){return this.a.VL(this.b)},
$S:0}
C.cqc.prototype={
$0(){var x,w=this.b?"CA":"US",v=this.c,u=A.am(v),t=this.a
if(u!=null)u.cM("/audit-defense-dossier?year="+t.fr+"&country="+w,y.X)
else{x=y.H
A.a0(v,!1).cM(A.fe(new C.cpS(t,w),null,x),x)}},
$S:0}
C.cpS.prototype={
$1(d){y.r.a(d)
return A.amX(this.b,this.a.fr)},
$S:436}
C.cqd.prototype={
$0(){return this.a.aaP(this.b)},
$S:0}
C.cqe.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=v.b
x=2
return A.b(A.aP(null,null,!0,null,new C.cpR(),t,null,!0,!0,y.P),$async$$0)
case 2:s=e
if(s!=null&&t.e!=null){t=t.H(y.q).f
u=J.n(s,"assetName")
t.P(A.aN(null,null,null,null,null,B.k,null,A.c('Promoted CapEx Asset "'+A.k(u==null?"":u)+'" & updated Depreciation Schedule!',null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
v.a.Fj()}return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cpR.prototype={
$1(d){y.r.a(d)
return B.EQ},
$S:435}
C.cqf.prototype={
$0(){return A.alI(this.a,null)},
$S:0}
C.cq0.prototype={
$0(){return A.a2e(this.a,null)},
$S:0}
C.cq1.prototype={
$0(){return A.alJ(this.b,null,this.a.fr)},
$S:0}
C.cq2.prototype={
$0(){return C.aQy(this.b,this.a.fr)},
$S:0}
C.cq3.prototype={
$0(){var x=0,w=A.i(y.H),v=this
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aP(null,null,!0,null,new C.cpQ(),v.b,null,!0,!0,y.P),$async$$0)
case 2:if(e!=null)v.a.Fj()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cpQ.prototype={
$1(d){y.r.a(d)
return B.EQ},
$S:435}
C.cq4.prototype={
$1(d){var x,w,v=this,u=null
y.bZ.a(d)
x=A.a([],y.F)
if(v.b)x.push(A.cj(A.c("Line "+d.b,u,u,u,u,B.az,u,u,u),u))
x.push(A.cj(A.c(d.c,u,u,u,u,u,u,u,u),u))
if(v.c){w=v.a.XB(d.b)
x.push(A.cj(A.c(w,u,u,u,u,A.R(u,u,u,u,u,u,u,u,u,u,u,u,u,u,v.d?B.K:B.b6,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))}x.push(A.cj(A.c(""+d.e,u,u,u,u,A.b3(u),u,u,u),u))
x.push(A.cj(A.c("$"+B.f.p(d.d,2),u,u,u,u,A.b3(B.aF),u,u,u),u))
return A.m3(x,u,u,!1)},
$S:2238}
C.cq5.prototype={
$1(d){var x=null
y.U.a(d)
return A.m3(A.a([A.cj(A.c(d.a,x,x,x,x,B.az,x,x,x),x),A.cj(A.c("$"+B.f.p(d.b,2),x,x,x,x,A.b3(B.aF),x,x,x),x)],y.F),x,x,!1)},
$S:2239}
C.cq6.prototype={
$1(d){var x=null
y.U.a(d)
return A.bv(!1,x,!0,x,!0,x,x,x,!0,x,x,B.Jc,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.aF,x,x,x),x,x,A.c("$"+B.f.p(d.b,2),x,x,x,x,A.b3(B.bV),x,x,x),x)},
$S:2240}
C.cq7.prototype={
$1(d){var x,w,v,u=null
y.k.a(d)
x=d.a
w=A.td(x,u)
x=A.c6(!1,u,!0,A.aI(A.zK(new C.cpO(this.c),B.dR,u,x,w,u),95,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cpP(this.a,this.b,w,d),u,u,u,u,u,u,u)
v=d.x
return A.aI(A.ay(A.A(A.a([x,new A.M(B.kU,A.c(v.length!==0?v:d.f,1,B.a2,u,u,B.aQ,u,u,u),u)],y.p),B.ag,B.i,B.j,0,B.m),B.bP,u,u,u,u),u,150)},
$S:2241}
C.cpP.prototype={
$0(){var x=this,w=x.d,v=w.x
v=v.length!==0?v:w.f
A.ld(x.b,x.c,null,!1,0,w.a,null,new C.cpK(x.a),"Expense Receipt",v)},
$S:0}
C.cpK.prototype={
$2(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$$2=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=v.a
if(u.c!=null)u.l(new C.cpJ())
return A.f(null,w)}})
return A.h($async$$2,w)},
$S:112}
C.cpJ.prototype={
$0(){},
$S:0}
C.cpO.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=this.a
w=x.RG
if(w==null)w=x.k2
v=x.rx
return A.ah(u,A.a7(B.eG,v==null?x.k3:v,u,u),B.E,w,u,u,u,u,u,u,u,u,u,u)},
$S:193}
C.cr5.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.cr6.prototype={
$0(){var x,w,v=this.a
v.k3=!1
w=this.b
if(w.length!==0){w=A.t(w,y.k)
x=w
J.fx(x,v.k2)
v.k2=x}},
$S:0}
C.cr7.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.cqp.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cqq.prototype={
$1(d){return y.S.a(d).c===this.a},
$S:z+1}
C.cqr.prototype={
$2(d,e){return A.ai(d)+y.S.a(e).x},
$S:z+0}
C.cqC.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).y},
$S:z+10}
C.cqL.prototype={
$1(d){var x,w,v,u=this,t=u.b.length
if(t===0)return 0
x=1/t
t=u.c
w=t>0?d.x/t:x
t=u.d
v=t>0?d.y/t:x
switch(u.a.Q){case"By Square Footage":return w
case"By Occupant Headcount":return v
case"Equal Split (Per Unit)":return x
default:return(w+v)/2}},
$S:z+11}
C.cqE.prototype={
$1(d){return y.S.a(d).a>0},
$S:z+1}
C.cqF.prototype={
$1(d){return y.t.a(d).gahj()},
$S:z+12}
C.cqG.prototype={
$1(d){y.S.a(d)
return d.y===0||B.b.m(d.e.toLowerCase(),"vacant")},
$S:z+1}
C.cqH.prototype={
$1(d){y.S.a(d)
return d.c+" "+d.d},
$S:z+3}
C.cqI.prototype={
$0(){return A.am(this.a).V(0,"/inspections",null)},
$S:0}
C.cqJ.prototype={
$1(d){var x,w,v,u,t,s=null
y.c9.a(d)
x=this.a
w=x.id
if(w==null)w=x.fy
w=w.E(this.b?0.3:0.45)
v=A.a7(B.bU,x.fy,s,32)
u=B.f.p(d.x,1)
t=x.k1
x=A.c("CoreApi Leak Sentinel ("+d.y+"): "+d.c+" \u2014 "+d.e+" (+"+u+"%)",s,s,s,s,A.R(s,s,t==null?x.go:t,s,s,s,s,s,s,s,s,s,s,s,B.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
return A.ay(A.bv(!1,s,s,s,!0,s,s,s,!0,s,s,v,s,s,s,s,s,s,!1,s,s,s,s,s,A.c("Current Bill: $"+B.f.p(d.r,2)+" vs. Trailing Avg: $"+B.f.p(d.w,2)+" \u2022 "+d.Q,s,s,s,s,A.b3(s),s,s,s),s,x,s,s,A.bf(D.Za,D.dDv,new C.cqo(d,this.c),s),s),s,w,s,B.bY,s)},
$S:2242}
C.cqo.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.b
r=r>0?r:null
x=3
return A.b(new A.lq(new A.at()).Hw(new A.lQ(0,r,s.d,null,null,null,null,1,s.y+" (+"+B.f.p(s.x,1)+"%, Bill $"+B.f.p(s.r,2)+" vs Avg $"+B.f.p(s.w,2)+"). "+s.Q,null,null,null,null,"EMERGENCY Utility Spike / Leak Investigation: "+s.e)),$async$$0)
case 3:t=e
r=u.b
if(r.e==null){x=1
break}r=r.H(y.q).f
s=s.c
r.P(A.aN(null,null,null,null,null,B.k,null,A.c(t!=null?"Dispatched Emergency Leak Inspection Work Order #"+t.a+" for "+s+"!":"Queued Emergency Leak Inspection Work Order for "+s+".",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqK.prototype={
$0(){return A.am(this.a).V(0,"/work-orders/new",null)},
$S:0}
C.cqs.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null
y.t.a(d)
x=d.gahj()?B.Ij:B.ds
if(d.gahj()){w=this.a
v=y.e.i("au.T")
if(w){v=B.as.h(0,v.a(300))
v.toString}else{v=B.as.h(0,v.a(700))
v.toString}u=v
v=w
w=u}else{w=this.a
if(w){v=B.fS.h(0,y.f.i("au.T").a(200))
v.toString}else{v=B.au.h(0,y.e.i("au.T").a(700))
v.toString}u=v
v=w
w=u}w=A.a7(x,w,o,o)
x=A.c(d.b+"  -  "+d.c,o,o,o,o,o,o,o,o)
t=d.e
s=t>0
t=s?"Recent avg: $"+B.f.p(t,2):"No prior months to compare"
t=A.c(t,o,o,o,o,A.b3(o),o,o,o)
r=A.a([A.c("$"+B.f.p(d.d,2),o,o,o,o,A.b3(B.az),o,o,o)],y.p)
if(s){s=d.gSs()>=0?"+":""
q=B.f.p(d.gSs(),1)
if(d.gahj()){p=y.e.i("au.T")
if(v){v=B.as.h(0,p.a(300))
v.toString}else{v=B.as.h(0,p.a(700))
v.toString}}else if(v){v=B.fS.h(0,y.f.i("au.T").a(200))
v.toString}else{v=B.au.h(0,y.e.i("au.T").a(700))
v.toString}r.push(A.c(s+q+"%",o,o,o,o,A.b3(A.R(o,o,v,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o))}return A.bv(!1,o,o,o,!0,o,o,o,!0,o,o,w,o,o,o,o,o,o,!1,o,o,o,o,o,t,o,x,o,o,A.A(r,B.d6,B.ca,B.j,0,B.m),o)},
$S:z+13}
C.cqt.prototype={
$1(d){var x=null
A.a6(d)
return A.be(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cqu.prototype={
$1(d){var x=this.a
return x.l(new C.cqn(x,A.I(d)))},
$S:7}
C.cqn.prototype={
$0(){var x=this.a
x.k4=this.b
x.ax=null},
$S:0}
C.cqv.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new C.cqm(x,d))}},
$S:7}
C.cqm.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cqw.prototype={
$1(d){return this.a.l(new C.cql())},
$S:2}
C.cql.prototype={
$0(){},
$S:0}
C.cqx.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new C.cqk(x,d))}},
$S:7}
C.cqk.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.cqy.prototype={
$1(d){var x
A.dC(d)
if(d!=null){x=this.a
x.l(new C.cqj(x,d))}},
$S:434}
C.cqj.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cqz.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:l=u.a.a
if(l==null||l<=0){x=1
break}t=u.b
s=t.Q
if(s==="By Square Footage")r="SquareFootage"
else if(s==="By Occupant Headcount")r="Occupancy"
else{s=s==="Equal Split (Per Unit)"?"EqualSplit":"Hybrid_50_50"
r=s}s=t.as
q=t.at
p=u.d
o=A.E(p)
n=o.i("z<1,P<m,ax>>")
p=A.t(new A.z(p,o.i("P<m,ax>(1)").a(new C.cqh(u.e,u.f,u.r,u.w)),n),n.i("S.E"))
x=3
return A.b(t.d.bTX(r,q,!0,l,u.c,p,s),$async$$0)
case 3:m=e
s=u.x
if(s.e==null){x=1
break}t.l(new C.cqi(t,m))
s=s.H(y.q).f
s.P(A.aN(null,null,null,null,null,B.k,null,A.c(m!=null?"Committed "+t.as+" RUBS Split to SQL Property #"+A.k(l)+": Allocable $"+B.f.p(m.as,2)+" (Owner Common: $"+B.f.p(m.Q,2)+") across "+m.CW.length+" units!":"Saved RUBS Split calculation locally.",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqh.prototype={
$1(d){var x,w,v,u=this
y.S.a(d)
x=u.a.$1(d)
w=u.b>0?d.y:1
v=u.c>0?d.x:1
return A.aD(["unitId",d.a,"unitNumber",d.d,"tenantName",d.e,"occupantCount",w,"squareFootage",v,"sharePct",A.eM(B.f.p(x*100,2)),"allocatedAmount",A.eM(B.f.p(u.d*x,2))],y.N,y.K)},
$S:z+14}
C.cqi.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cqA.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=u.b,s=t.length,r=u.c,q=u.d,p=u.a,o=u.e,n=0,m=0
case 3:if(!(m<t.length)){x=5
break}l=t[m]
k=l.a
if(k<=0){x=4
break}j=r.$1(l)
i=$.e4()
h=p.as
g=l.d
x=6
return A.b(i.b5i("Your monthly "+h+" RUBS utility share for "+l.c+" ("+g+") is $"+B.f.p(q*j,2)+" ("+B.f.p(j*100,1)+"% of $"+B.f.p(q,2)+" allocable; Master Bill: $"+B.f.p(o,2)+", Owner Common Area Deduction: "+B.f.p(p.at,0)+"%, Mode: "+p.Q+").",l.e,!1,"Monthly "+h+" RUBS Statement ("+g+")",k),$async$$0)
case 6:++n
case 4:t.length===s||(0,A.a1)(t),++m
x=3
break
case 5:t=u.f
if(t.e==null){x=1
break}t.H(y.q).f.P(A.aN(null,null,null,null,null,B.k,null,A.c("Dispatched "+p.as+" RUBS Statements to "+n+" resident portal(s)!",null,null,null,null,null,null,null,null),null,B.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqB.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.j(function(d,a0){if(d===1)return A.e(a0,w)
for(;;)switch(x){case 0:for(t=u.c,s=t.length,r=u.b,q=u.f,p=u.e,o=u.a,n=u.d,m=0,l="Property,PropertyID,UnitID,Unit,Tenant,UtilityType,SqFt,Occupants,SplitMode,MasterBillCAD,OwnerCommonPct,AllocableCAD,SharePct,AllocatedShareCAD\n";m<t.length;t.length===s||(0,A.a1)(t),++m){k=t[m]
j=n.$1(k)
i=A.bU(k.c,'"','""')
h=o.a
h=A.k(h==null?"":h)
g=k.a
g=A.k(g>0?g:"")
f=A.bU(k.d,'"','""')
l+='"'+i+'",'+h+","+g+',"'+f+'","'+A.bU(k.e,'"','""')+'","'+r.as+'",'+B.f.p(k.x,0)+","+k.y+',"'+r.Q+'",'+B.f.p(q,2)+","+B.f.p(r.at,1)+"%,"+B.f.p(p,2)+","+B.f.p(j*100,1)+"%,"+B.f.p(p*j,2)+"\n"}e=l.charCodeAt(0)==0?l:l
x=3
return A.b(A.cW(new A.cT(e)),$async$$0)
case 3:t=r.as
s=A.bg("[^A-Za-z0-9]+",!0,!1)
x=4
return A.b(A.jX(e,"RUBS_"+A.bU(t,s,"_")+"_Schedule.csv","text/csv;charset=utf-8","RUBS "+r.as+" Allocation Schedule",null),$async$$0)
case 4:t=u.r
if(t.e==null){x=1
break}t.H(y.q).f.P(D.cXi)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqD.prototype={
$1(d){var x,w,v,u,t=null
y.S.a(d)
x=this.a.$1(d)
w=A.c(d.d+" ("+d.e+")",t,t,t,t,B.aF,t,t,t)
v=d.x
v=v>0?B.f.p(v,0)+" sq ft":"sq ft n/a"
v=A.c(v+" | "+d.y+" occupant(s) | "+B.f.p(x*100,1)+"% of allocable",t,t,t,t,A.b3(t),t,t,t)
u=this.c>0?"$"+B.f.p(this.b*x,2):" - "
return A.bv(!1,t,!0,t,!0,t,t,t,!0,t,t,t,t,t,t,t,t,t,!1,t,t,t,t,t,v,t,w,t,t,A.c(u,t,t,t,t,A.b3(B.bV),t,t,t),t)},
$S:z+15}
C.coY.prototype={
$2(d,e){var x,w,v=this,u=null
y.g.a(e)
if(e.a===B.fj)return B.bK
x=e.c
if(x!=null)return new A.fJ("Unable to load accounts",u,x,new C.coV(v.a),"Retry",u)
w=e.b
if(w==null)w=A.a([],y.ay)
x=J.aa(w)
if(x.gaj(w))return new A.dB(B.hu,"No Accounts Found","No portfolio financial accounts were returned.","Refresh",new C.coW(v.a),u)
return new A.cX(A.y2(u,B.o,D.cVU,new C.coX(v.a,w,v.b),x.gF(w),B.a8,u,!1),1480,u,u)},
$S:2243}
C.coV.prototype={
$0(){var x=this.a
return x.l(new C.coU(x))},
$S:0}
C.coU.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tD())},
$S:0}
C.coW.prototype={
$0(){var x=this.a
return x.l(new C.coT(x))},
$S:0}
C.coT.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tD())},
$S:0}
C.coX.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
y.r.a(d)
x=J.n(this.b,A.ao(e))
w=this.c
v=A.a7(B.H1,w.b,q,q)
u=x.b
if(u==null)u="Unknown Account"
t=y.p
u=A.C(A.a([v,B.J,A.O(A.c(u,1,B.a2,q,q,A.r(d).ok.w,q,q,q),1)],t),B.l,B.i,B.j,0,q)
v=x.c
if(v==null)v="No description"
s=w.rx
r=this.a
return A.ay(new A.M(B.a8,A.A(A.a([u,B.R,A.c(v,q,q,q,q,A.R(q,q,s==null?w.k3:s,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.dJ,B.aS,A.C(A.a([r.amy("Properties",B.v.t(x.r)),r.amy("Users",B.v.t(x.e)),r.amy("Contacts",B.v.t(x.f))],t),B.l,B.aI,B.j,0,q)],t),B.z,B.i,B.j,0,B.m),q),q,q,q,q,q)},
$S:38}
C.cqM.prototype={
$2(d,e){var x=B.dz.by(e)
this.a.H0(0,A.a2M(d,x.length,x,0))},
$S:134}
C.cr4.prototype={
$1(d){return new A.bX(new C.cr3(this.a,this.b,A.r(y.r.a(d)).ax,this.c),null)},
$S:8}
C.cr3.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
y.r.a(d)
y.D.a(e)
x=n.b
w=y.p
v=A.C(A.a([D.b1s,B.J,new A.df(1,B.b4,A.c("QuickBooks General Journal Hub ("+x.fr+")",m,m,m,m,m,m,m,m),m)],w),B.l,B.i,B.j,0,m)
u=n.a
t=A.d_(B.Z,m,!0,m,m,m,new C.cqY(u,e),m,m,D.dz6,u.b,m)
s=A.d_(B.Z,m,!0,m,m,m,new C.cqZ(u,e),m,m,D.dLI,u.a,m)
r=u.c
q=r?m:new C.cr_(u,x,e)
t=A.a([D.dq7,B.H,t,s,B.R,A.dh(A.b_(D.b49,m,A.c(r?"Building QuickBooks General Journal...":"Generate QuickBooks .IIF & .CSV Journal",m,m,m,m,m,m,m,m),q,m),m,m)],w)
s=u.d
if(s!=null){s=A.k(J.n(s,"fileName"))
r=u.d
r.toString
r=A.k(J.n(r,"entryCount"))
q=u.d
q.toString
q=A.c("File: "+s+" \u2022 "+r+" entries \u2022 Total: $"+A.k(J.n(q,"totalAmount")),m,m,m,m,A.b3(B.az),m,m,m)
r=n.c
s=r.RG
if(s==null)s=r.k2
p=A.a5(8)
o=r.to
if(o==null){o=r.I
r=o==null?r.k3:o}else r=o
r=A.b5(r,1)
o=u.d
o.toString
o=J.n(o,"iifContent")
B.c.q(t,A.a([B.bm,q,B.R,A.ah(m,A.b9(A.hb(J.p(o==null?"":o),B.Dq),m,B.o,m,m,m,B.T),B.E,m,m,new A.aj(s,m,r,p,m,m,B.I),m,220,m,m,B.bc,m,m,1/0)],w))}t=A.b9(A.A(t,B.z,B.i,B.P,0,B.m),m,B.o,m,m,m,B.T)
s=A.a([A.aL(!1,B.bQ,m,m,!0,m,m,new C.cr0(d),m,m)],w)
if(u.d!=null){r=n.d
B.c.q(s,A.a([A.aH(B.pQ,m,L.anu,new C.cr1(u,x,d,r),m),A.b_(E.XH,m,D.dfJ,new C.cr2(u,x,d,r),m)],w))}return A.aV(s,new A.bm(B.mR,t,m),m,m,v,m)},
$S:9}
C.cqY.prototype={
$1(d){return this.b.$1(new C.cqX(this.a,d))},
$S:12}
C.cqX.prototype={
$0(){return this.a.b=this.b!==!1},
$S:0}
C.cqZ.prototype={
$1(d){return this.b.$1(new C.cqW(this.a,d))},
$S:12}
C.cqW.prototype={
$0(){return this.a.a=this.b!==!1},
$S:0}
C.cr_.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=v.c
s=v.a
t.$1(new C.cqU(s))
u=v.b.fr
r=t
q=C
p=s
x=2
return A.b(C.bmr(s.b,s.a,u),$async$$0)
case 2:r.$1(new q.cqV(p,e))
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cqU.prototype={
$0(){return this.a.c=!0},
$S:0}
C.cqV.prototype={
$0(){var x=this.a
x.c=!1
x.d=this.b},
$S:0}
C.cr0.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cr1.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.d
r.toString
r=J.n(r,"csvContent")
t=J.p(r==null?"":r)
x=3
return A.b(A.cW(new A.cT(t)),$async$$0)
case 3:s=s.d
s.toString
s=J.n(s,"fileName")
s=J.p(s==null?"QuickBooks_Journal_"+u.b.fr:s)
r=A.bg("\\.(iif|csv)$",!1,!1)
x=4
return A.b(A.jX(t,A.bU(s,r,"")+".csv","text/csv;charset=utf-8","QuickBooks General Journal ("+u.b.fr+")",null),$async$$0)
case 4:if(u.c.e==null||u.d.e==null){x=1
break}u.d.H(y.q).f.P(D.cZq)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cr2.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.a
p=q.d
p.toString
p=J.n(p,"iifContent")
t=J.p(p==null?"":p)
x=3
return A.b(A.cW(new A.cT(t)),$async$$0)
case 3:q=q.d
q.toString
q=J.n(q,"fileName")
s=J.p(q==null?"QuickBooks_Journal_"+u.b.fr+".iif":q)
r=B.b.cP(s.toLowerCase(),".iif")?s:s+".iif"
x=4
return A.b(A.jX(t,r,"text/plain;charset=utf-8","QuickBooks Desktop .IIF Journal ("+u.b.fr+")",null),$async$$0)
case 4:q=u.c
if(q.e==null){x=1
break}A.a0(q,!1).M(null,y.X)
q=u.d
if(q.e==null){x=1
break}q.H(y.q).f.P(D.cXp)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.d7o.prototype={
$0(){return this.a.f=!0},
$S:0}
C.d7p.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.d7D.prototype={
$0(){return this.a.r=!0},
$S:0}
C.d7E.prototype={
$0(){return this.a.r=!1},
$S:0}
C.d7C.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bX(new C.d7B(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:8}
C.d7B.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
y.r.a(d)
y.D.a(e)
x=k.c
w=A.c(x==null?"Add Canadian Mortgage / HELOC Loan":"Edit Loan \u2014 "+x.e,j,j,j,j,j,j,j,j)
v=y.p
u=A.a([],v)
t=k.d
s=J.aa(t)
if(s.gb_(t)){r=k.a
q=s.aJ(t,new C.d7u(r))?r.a:s.gS(t).a
s=s.bp(t,new C.d7v(),y.c)
s=A.t(s,s.$ti.i("S.E"))
u.push(A.aT(B.un,q,!0,!0,s,j,new C.d7w(r,e),j,y.s))}u.push(B.Y)
s=k.e
r=k.a
u.push(new A.bk(A.a([A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),s,j,j,j,j,j,2,D.bhl,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.aT(D.bjf,r.b,!0,!0,D.ckn,j,new C.d7x(r,e),j,y.N)],v),480,12,12,j,j))
u.push(B.Y)
q=k.f
p=k.r
o=k.w
u.push(new A.bk(A.a([A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),q,j,j,j,j,j,2,D.bh7,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.am,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),p,j,j,j,j,j,2,D.beU,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.am,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),o,j,j,j,j,j,2,D.bin,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.aH,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j)],v),500,12,12,j,j))
u.push(B.Y)
n=k.x
m=k.y
u.push(new A.bk(A.a([A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),n,j,j,j,j,j,2,D.bm1,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.am,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),m,j,j,j,j,j,2,D.blD,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.am,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j)],v),480,12,12,j,j))
u.push(B.Y)
l=k.z
u.push(new A.bk(A.a([A.Y(j,B.x,!1,j,!0,B.k,j,A.Z(),l,j,j,j,j,j,2,D.bp3,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.am,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.aH(D.aYT,j,A.c("Renewal: "+A.bH("yyyy-MM-dd",j).R(r.c),j,j,j,j,j,j,j,j),new C.d7y(r,d,e),j)],v),480,12,12,j,j))
u=A.aI(A.b9(A.A(u,B.l,B.i,B.P,0,B.m),j,B.o,j,j,j,B.T),j,17976931348623157e292)
return A.aV(A.a([A.aL(!1,B.a9,j,j,!0,j,j,new C.d7z(d),j,j),A.bT(D.dGn,new C.d7A(r,k.b,s,q,p,t,x,o,n,m,l,d),j)],v),new A.bm(B.wB,u,j),j,j,w,j)},
$S:9}
C.d7u.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:40}
C.d7v.prototype={
$1(d){var x,w,v=null
y.L.a(d)
x=d.a
w=d.x
return A.be(A.c(w==null?"Property #"+x:w,v,B.a2,v,v,v,v,v,v),x,y.s)},
$S:2244}
C.d7w.prototype={
$1(d){A.ad(d)
if(d!=null)this.b.$1(new C.d7t(this.a,d))},
$S:5}
C.d7t.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.d7x.prototype={
$1(d){A.I(d)
if(d!=null)this.b.$1(new C.d7s(this.a,d))},
$S:7}
C.d7s.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.d7y.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c
x=2
return A.b(A.dJ(v.b,A.aW(2024,1,1,0,0,0,0),null,t,A.aW(2040,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null)v.c.$1(new C.d7r(u,s))
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.d7r.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.d7z.prototype={
$0(){A.a0(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.d7A.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:h=B.b.j(u.c.a.a)
g=A.c0(u.d.a.a)
if(g==null)g=0
t=A.c0(u.e.a.a)
if(h.length===0||g<=0||t==null){u.b.c.H(y.q).f.P(D.cWU)
x=1
break}s=u.a
r=A.aF(J.ar(u.f,new C.d7q(s)),y.L)
q=u.r
p=q==null
o=p?null:q.a
if(o==null)o=0
q=p?null:q.b
if(q==null)q=""
p=s.a
n=r==null?null:r.x
if(n==null)n=""
m=s.b
l=A.aG(B.b.j(u.w.a.a),null)
if(l==null)l=300
s=s.c.ac().a7()
k=A.c0(u.x.a.a)
if(k==null)k=0
j=A.c0(u.y.a.a)
if(j==null)j=0
i=A.c0(u.z.a.a)
x=3
return A.b(u.b.d.a4u(C.eJ1("","SemiAnnualCanadian",g,null,i==null?0:i,o,t,h,null,m,s,0,0,0,0,0,0,100,1,"Monthly",p,n,k,j,l,q,"Healthy",!0)),$async$$0)
case 3:s=u.Q
if(s.e!=null)A.a0(s,!1).M(!0,y.y)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.d7q.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:40}
C.d7n.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.C(A.a([A.a7(B.bU,A.r(d).ax.fy,u,u),B.J,D.aPi],x),B.l,B.i,B.j,0,u)
v=this.a
v=A.c('Remove "'+v.e+'" ('+this.b.R(v.x)+") from the Canadian Mortgage & HELOC Ledger?",u,u,u,u,u,u,u,u)
return A.aV(A.a([A.aL(!1,B.a9,u,u,!0,u,u,new C.d7l(d),u,u),A.b_(B.eM,u,D.dsM,new C.d7m(d),A.da(A.r(d).ax.fy,A.r(d).ax.go,u,u,u,u))],x),new A.bm(B.kC,v,u),u,u,w,u)},
$S:11}
C.d7l.prototype={
$0(){A.a0(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.d7m.prototype={
$0(){A.a0(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.d7F.prototype={
$0(){return this.a.bEu()},
$S:0}
C.d7G.prototype={
$0(){return this.a.FQ(this.b)},
$S:0}
C.d7H.prototype={
$0(){return this.a.Lo(this.b,this.c)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"fhc","f1S",16)
x(C,"fhK","f3j",17)
var v
w(v=C.adW.prototype,"gaa_","Fj",2)
w(v,"gbRO","OL",2)
w(C.afr.prototype,"gbGk","Yp",2)})();(function inheritance(){var x=a.inheritMany
x(A.ax,[C.En,C.a6U,C.bd5,C.jC,C.v8])
x(A.iq,[C.bh7,C.bh8,C.bh6,C.bh0,C.bh1,C.eur,C.cpD,C.cpE,C.cpt,C.cpF,C.cpG,C.cpH,C.cp7,C.cp8,C.cp9,C.cpp,C.cpi,C.cp6,C.cpk,C.cpn,C.cpo,C.cpc,C.cpd,C.cpe,C.cpf,C.cpg,C.cqQ,C.cq_,C.cpV,C.cpW,C.cpX,C.cpS,C.cpR,C.cpQ,C.cq4,C.cq5,C.cq6,C.cq7,C.cpO,C.cqp,C.cqq,C.cqL,C.cqE,C.cqF,C.cqG,C.cqH,C.cqJ,C.cqs,C.cqt,C.cqu,C.cqv,C.cqw,C.cqx,C.cqy,C.cqh,C.cqD,C.cr4,C.cqY,C.cqZ,C.d7C,C.d7u,C.d7v,C.d7w,C.d7x,C.d7q,C.d7n])
x(A.qG,[C.bh9,C.bh4,C.bh2,C.bh5,C.euq,C.cpv,C.cpw,C.cpx,C.cpB,C.cpI,C.cpy,C.cpz,C.cpA,C.cph,C.cpj,C.cpl,C.cqg,C.cpY,C.cpZ,C.cpK,C.cqr,C.cqC,C.coY,C.coX,C.cqM,C.cr3,C.d7B])
x(A.m1,[C.bh3,C.eun,C.eum,C.euo,C.eup,C.cqR,C.cqS,C.cqT,C.cr8,C.cr9,C.cpC,C.cpu,C.cpq,C.cps,C.cpr,C.cpm,C.cp5,C.cp4,C.cpa,C.cp3,C.cpb,C.cp2,C.cp1,C.cp0,C.cp_,C.coZ,C.cqN,C.cqO,C.cqP,C.cpU,C.cpN,C.cpM,C.cpL,C.cq8,C.cq9,C.cpT,C.cqa,C.cqb,C.cqc,C.cqd,C.cqe,C.cqf,C.cq0,C.cq1,C.cq2,C.cq3,C.cpP,C.cpJ,C.cr5,C.cr6,C.cr7,C.cqI,C.cqo,C.cqK,C.cqn,C.cqm,C.cql,C.cqk,C.cqj,C.cqz,C.cqi,C.cqA,C.cqB,C.coV,C.coU,C.coW,C.coT,C.cqX,C.cqW,C.cr_,C.cqU,C.cqV,C.cr0,C.cr1,C.cr2,C.d7o,C.d7p,C.d7D,C.d7E,C.d7t,C.d7s,C.d7y,C.d7r,C.d7z,C.d7A,C.d7l,C.d7m,C.d7F,C.d7G,C.d7H])
x(A.aA,[C.DH,C.Wr])
x(A.a_,[C.adW,C.afr])})()
A.pr(b.typeUniverse,JSON.parse('{"DH":{"aA":[],"v":[],"F":[]},"adW":{"a_":["DH"],"a_.T":"DH"},"Wr":{"aA":[],"v":[],"F":[]},"afr":{"a_":["Wr"],"a_.T":"Wr"}}'))
var y=(function rtii(){var x=A.aZ
return{a:x("He"),g:x("dm<W<kL>>"),v:x("dm<KI?>"),B:x("Hn"),r:x("a3"),aE:x("dN"),O:x("T<m>"),h:x("T<a8>"),c:x("T<u>"),k:x("kP"),_:x("ha"),d:x("DA"),bd:x("fa<W<kL>>"),a4:x("fa<KI?>"),b:x("aY<W<kL>>"),ay:x("a2<kL>"),bc:x("a2<vF>"),F:x("a2<A1>"),C:x("a2<cP>"),I:x("a2<T<m>>"),u:x("a2<T<u>>"),Y:x("a2<kP>"),b_:x("a2<aY<ax?>>"),cW:x("a2<aU<m,a8>>"),cR:x("a2<P<m,ax>>"),Z:x("a2<jC>"),T:x("a2<m>"),ah:x("a2<v8>"),p:x("a2<v>"),b6:x("W<kP>"),R:x("W<jC>"),j:x("W<@>"),U:x("aU<m,a8>"),cn:x("aU<u,m>"),n:x("aU<u,a8>"),P:x("P<m,@>"),bC:x("P<@,@>"),o:x("P<u,a8>"),f:x("wk"),e:x("iu"),bN:x("ni"),m:x("En"),ab:x("a6U"),as:x("d1"),K:x("ax"),L:x("fT"),ck:x("lI"),S:x("jC"),bZ:x("Qq"),E:x("kC"),N:x("m"),A:x("f5"),aK:x("mi"),G:x("dn"),t:x("v8"),c9:x("RD"),aN:x("ZM"),aa:x("eH<u>"),l:x("v"),x:x("cH<az?>"),q:x("n4"),y:x("x"),i:x("a8"),z:x("@"),s:x("u"),bf:x("a4i?"),Q:x("OH?"),V:x("P<m,@>?"),bL:x("En?"),X:x("ax?"),J:x("lI?"),M:x("F6?"),w:x("BM?"),d4:x("YA?"),W:x("mk?"),a3:x("u?"),H:x("~"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.atu=new A.b7(0,240,0,1/0)
D.atA=new A.b7(190,260,0,1/0)
D.b0d=new A.y(B.xX,null,null,null,null)
D.dvQ=new A.d("Could not load the tax report from the server.",null,null,null,null,null,null,null,null,null,null)
D.bvm=new A.c7(D.b0d,D.dvQ,null,null,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.axj=new A.de(null,null,null,null,null,D.bvm,null)
D.dDT=new A.d("Paid in Full",null,null,null,null,null,null,null,null,null,null)
D.ayy=new A.ez(null,D.dDT,null,null,null,null,null,B.a0,null,null,null)
D.dLN=new A.d("CRA T776 Line",null,null,null,null,null,null,null,null,null,null)
D.Sc=new A.cP(D.dLN,!1)
D.dnP=new A.d("IRS Line",null,null,null,null,null,null,null,null,null,null)
D.aEO=new A.cP(D.dnP,!1)
D.dCQ=new A.d("Deductible $",null,null,null,null,null,null,null,null,null,null)
D.aER=new A.cP(D.dCQ,!0)
D.dwx=new A.d("Tx Count",null,null,null,null,null,null,null,null,null,null)
D.aFk=new A.cP(D.dwx,!0)
D.aFU=new A.kO(28,1.5,null,null,null,null,null)
D.dMy=new A.d("All properties",null,null,null,null,null,null,null,null,null,null)
D.aKx=new A.T(null,D.dMy,B.S,null,y.O)
D.dOe=new A.d("Delete Mortgage / HELOC?",null,null,null,null,null,null,null,null,null,null)
D.aPi=new A.bJ(1,B.at,D.dOe,null)
D.aXs=new A.Q(983717,"MaterialIcons",null,!1)
D.aWw=new A.Q(63526,"MaterialIcons",null,!1)
D.aYh=new A.y(D.aWw,null,null,null,null)
D.aYT=new A.y(B.Ip,16,null,null,null)
D.aZ5=new A.y(B.pO,18,null,null,null)
D.b_0=new A.y(B.jZ,null,B.ax,null,null)
D.b0r=new A.y(B.pw,18,null,null,null)
D.b1s=new A.y(B.xR,null,B.ah,null,null)
D.b3F=new A.y(B.WU,null,null,null,null)
D.b49=new A.y(B.V9,18,null,null,null)
D.b5i=new A.y(B.pM,20,null,null,null)
D.Za=new A.y(B.WF,18,null,null,null)
D.b5O=new A.y(B.tF,18,null,null,null)
D.b6N=new A.y(B.HF,18,null,null,null)
D.b8o=new A.y(B.Hr,null,null,null,null)
D.bba=new A.y(B.WV,null,null,null,null)
D.bbh=new A.y(B.nr,16,null,null,null)
D.beU=new A.B(null,null,null,"Interest Rate (%) *",null,null,null,null,null,null,"e.g. 4.49",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bgq=new A.B(null,null,null,"Current Monthly Rent ($)",null,null,null,null,null,null,"1450.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bh7=new A.B(null,null,null,"Current Balance ($ CAD) *",null,null,null,null,null,null,"e.g. 420,000",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bhb=new A.B(null,null,null,"Major CapEx Repairs ($)",null,null,null,null,null,null,"3500.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bhl=new A.B(null,null,null,"Lender *",null,null,null,null,null,null,"e.g. RBC Royal Bank, TD, First National",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bi6=new A.B(null,null,null,"Units in Building",null,null,null,null,null,null,"4",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bin=new A.B(null,null,null,"Amort. Months",null,null,null,null,null,null,"e.g. 264",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.biq=new A.B(null,null,null,"Master bill",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bjf=new A.B(null,null,null,"Facility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.blk=new A.B(null,null,null,"School Tax \u0394 ($)",null,null,null,null,null,null,"65.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.blz=new A.B(null,null,null,"Municipal Tax \u0394 ($)",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.blD=new A.B(null,null,null,"Rental-Traced Use ($)",null,null,null,"Portion deductible on Line 8710",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bm1=new A.B(null,null,null,"Cash-Out Refi Slice ($)",null,null,null,"CRA Folio S3-F6-C1 tracing",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bp3=new A.B(null,null,null,"Financing Fees ($)",null,null,null,"ITA s.20(1)(e) 20%/yr over 5 yrs",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bqm=new A.B(null,null,null,"Insurance Premium \u0394 ($)",null,null,null,null,null,null,"180.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bs2=new A.B(null,null,null,"Utility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.bt2=new A.B(null,null,null,"Property Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.r,!0,null,null,null,null)
D.duK=new A.d("Water/Sewer",null,null,null,null,null,null,null,null,null,null)
D.aIS=new A.T("Water/Sewer",D.duK,B.S,null,y.O)
D.aJG=new A.T("Natural Gas",B.anC,B.S,null,y.O)
D.cgd=x([D.aIS,D.aJG,G.FK,E.SP],y.I)
D.dsz=new A.d("Deductible CAD",null,null,null,null,null,null,null,null,null,null)
D.aE4=new A.cP(D.dsz,!0)
D.chc=x([D.Sc,D.aE4],y.C)
D.dso=new A.d("Property / Unit",null,null,null,null,null,null,null,null,null,null)
D.aFn=new A.cP(D.dso,!1)
D.dy2=new A.d("Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aEf=new A.cP(D.dy2,!0)
D.dnj=new A.d("Lease Rent",null,null,null,null,null,null,null,null,null,null)
D.aFt=new A.cP(D.dnj,!0)
D.dza=new A.d("Loss-to-Lease",null,null,null,null,null,null,null,null,null,null)
D.aEn=new A.cP(D.dza,!0)
D.dhr=new A.d("Paid (est.)",null,null,null,null,null,null,null,null,null,null)
D.aF_=new A.cP(D.dhr,!0)
D.dSD=new A.d("0\u201330d Late",null,null,null,null,null,null,null,null,null,null)
D.aFi=new A.cP(D.dSD,!0)
D.dof=new A.d("31\u201360d Late",null,null,null,null,null,null,null,null,null,null)
D.aEo=new A.cP(D.dof,!0)
D.dFT=new A.d("60+d Late",null,null,null,null,null,null,null,null,null,null)
D.aEI=new A.cP(D.dFT,!0)
D.chu=x([D.aFn,B.Sm,D.aEf,D.aFt,D.aEn,D.aF_,D.aFi,D.aEo,D.aEI,B.lM],y.C)
D.dn2=new A.d("By Occupant Headcount",null,null,null,null,null,null,null,null,null,null)
D.aK0=new A.T("By Occupant Headcount",D.dn2,B.S,null,y.O)
D.dQi=new A.d("By Square Footage",null,null,null,null,null,null,null,null,null,null)
D.aGZ=new A.T("By Square Footage",D.dQi,B.S,null,y.O)
D.dBB=new A.d("Equal Split (Per Unit)",null,null,null,null,null,null,null,null,null,null)
D.aKl=new A.T("Equal Split (Per Unit)",D.dBB,B.S,null,y.O)
D.dhU=new A.d("50/50 Hybrid",null,null,null,null,null,null,null,null,null,null)
D.aGM=new A.T("50/50 Hybrid (SqFt + Occupants)",D.dhU,B.S,null,y.O)
D.cjE=x([D.aK0,D.aGZ,D.aKl,D.aGM],y.I)
D.ddH=new A.d("0% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aHC=new A.T(0,D.ddH,B.S,null,y.h)
D.d9k=new A.d("5% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKa=new A.T(5,D.d9k,B.S,null,y.h)
D.dL6=new A.d("10% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKg=new A.T(10,D.dL6,B.S,null,y.h)
D.dRa=new A.d("15% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aIJ=new A.T(15,D.dRa,B.S,null,y.h)
D.cjY=x([D.aHC,D.aKa,D.aKg,D.aIJ],A.aZ("a2<T<a8>>"))
D.dfS=new A.d("Fixed (Semi-Annual s.6)",null,null,null,null,null,null,null,null,null,null)
D.aH8=new A.T("FixedMortgage",D.dfS,B.S,null,y.O)
D.dIQ=new A.d("Variable Mortgage",null,null,null,null,null,null,null,null,null,null)
D.aGc=new A.T("VariableMortgage",D.dIQ,B.S,null,y.O)
D.dSB=new A.d("HELOC (Interest-Only)",null,null,null,null,null,null,null,null,null,null)
D.aKD=new A.T("HELOC",D.dSB,B.S,null,y.O)
D.ckn=x([D.aH8,D.aGc,D.aKD],y.I)
D.a7l=x([],A.aZ("a2<En>"))
D.ckS=x([],y.Z)
D.cIJ=new C.Wr(null)
D.afs=new C.a6U(0,0,0,0,0,D.a7l)
D.cKC=new A.M(B.c4,B.hY,null)
D.dzs=new A.d("No utility expenses recorded this month.",null,null,null,null,null,null,null,null,null,null)
D.cL5=new A.M(B.c4,D.dzs,null)
D.cLW=new A.EA(!0,null)
D.cOx=new I.Bs(!0,null,null)
D.cVU=new A.v_(400,16,16,1,180)
D.dJi=new A.d("Please enter a lender name, positive balance, and interest rate.",null,null,null,null,null,null,null,null,null,null)
D.cWU=new A.br(D.dJi,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.djD=new A.d("RUBS Utility Allocation Schedule CSV downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cXi=new A.br(D.djD,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.dyR=new A.d("Downloaded & copied Art. 1942 C.c.Q. TAL Notice!",null,null,null,null,null,null,null,null,null,null)
D.cXl=new A.br(D.dyR,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.dQG=new A.d("QuickBooks .IIF Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cXp=new A.br(D.dQG,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.dQp=new A.d("Enter Current Monthly Rent (> $0) to compute the TAL rent adjustment.",null,null,null,null,null,null,null,null,null,null)
D.cYy=new A.br(D.dQp,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.dnN=new A.d("Owner Distribution Packet copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.cYX=new A.br(D.dnN,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.dzM=new A.d("QuickBooks .CSV Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cZq=new A.br(D.dzM,null,null,null,null,null,null,null,null,null,null,null,null,B.N,!1,null,null,null,B.k,null)
D.bao=new A.y(B.W2,null,null,null,null)
D.d0O=new A.eW("Owner Packet Generator (#6)",D.bao,null)
D.d0P=new A.eW("Accounts",B.ze,null)
D.b3C=new A.y(B.yF,null,null,null,null)
D.d0W=new A.eW("QuickBooks Hub",D.b3C,null)
D.d18=new A.eW("Utility Anomaly & RUBS (#8)",M.a_g,null)
D.b04=new A.y(B.yC,null,null,null,null)
D.d1e=new A.eW("Rent Roll & Aging (#5)",D.b04,null)
D.d1i=new A.eW("Payments Ledger",B.JC,null)
D.d9R=new A.d("Export Branded Owner Packet",null,null,null,null,null,null,null,null,null,null)
D.dab=new A.d("Previous Month",null,null,null,null,null,null,null,null,null,null)
D.dcC=new A.d("Financials, Rent Roll, Owner Packets & Tax Center",null,null,null,null,null,null,null,null,null,null)
D.ddb=new A.d("Apply Fee & Serve Pay/Quit",null,null,null,null,null,null,null,null,null,null)
D.ddL=new A.d("Export RUBS CSV",null,null,null,null,null,null,null,null,null,null)
D.dfp=new A.d("Notify Residents",null,null,null,null,null,null,null,null,null,null)
D.dfJ=new A.d("Download .IIF Journal",null,null,null,null,null,null,null,null,null,null)
D.dgV=new A.d("Utility Anomaly Monitor",null,B.bM,null,null,null,null,null,null,null,null)
D.diA=new A.d("Commit RUBS Split to SQL",null,null,null,null,null,null,null,null,null,null)
D.diX=new A.d("Current Month",null,null,null,null,null,null,null,null,null,null)
D.dlc=new A.d("GST/HST ITC Guardrail",null,null,null,null,null,null,null,null,null,null)
D.dmf=new A.d("Arrears Aging Buckets & Legal Notice Triage",null,B.bV,null,null,null,null,null,null,null,null)
D.dmL=new A.d("Qu\xe9bec RL-31 & TAL Grid",null,null,null,null,null,null,null,null,null,null)
D.doP=new A.d("ITA s. 45(2)/45(3) Elections",null,null,null,null,null,null,null,null,null,null)
D.dp8=new A.d("All Buckets",null,null,null,null,null,null,null,null,null,null)
D.dpK=new A.d("Canadian Mortgage & HELOC Ledger (CRA Form T776 Line 8710)",null,B.bV,null,null,null,null,null,null,null,null)
D.dq7=new A.d("Generate QuickBooks Desktop (.IIF) and (.CSV) General Journal entries from cloud operating expenses and tenant rent deposits.",null,B.bJ,null,null,null,null,null,null,null,null)
D.dr1=new A.d("Promote Asset",null,null,null,null,null,null,null,null,null,null)
D.dr6=new A.d("Automated Late Fee Assessment & 1-Click Pay-or-Quit Notice Queue",null,B.bV,null,null,null,null,null,null,null,null)
D.dsM=new A.d("Delete Loan",null,null,null,null,null,null,null,null,null,null)
D.dug=new A.d("2. Tribunal administratif du logement (TAL) Rent-Fixing Grid & Art. 1942 C.c.Q. Notice",null,B.cl,null,null,null,null,null,null,null,null)
D.duZ=new A.d("Download Art. 1942 Notice",null,null,null,null,null,null,null,null,null,null)
D.dv5=new A.d("Interactive Rent Roll & Delinquency Aging Matrix (0\u201330 / 31\u201360 / 60+ Days)",null,B.bM,null,null,null,null,null,null,null,null)
D.dwg=new A.d("QuickBooks .IIF / .CSV Journal Hub",null,null,null,null,null,null,null,null,null,null)
D.dz6=new A.d("Include Operating & CapEx Expenses (with HST/GST & 50% Meals Rules)",null,null,null,null,null,null,null,null,null,null)
D.dCH=new A.d("No occupied units for this property.",null,null,null,null,null,null,null,null,null,null)
D.dCM=new A.d("1-Click CPA Audit Defense .ZIP",null,null,null,null,null,null,null,null,null,null)
D.dCP=new A.d("Late Fee + Pay/Quit Notice",null,null,null,null,null,null,null,null,null,null)
D.dDt=new A.d("Add Mortgage / HELOC",null,null,null,null,null,null,null,null,null,null)
D.dDv=new A.d("1-Click Leak Work Order",null,null,null,null,null,null,null,null,null,null)
D.dER=new A.d("Full ROI & tax analytics",null,null,null,null,null,null,null,null,null,null)
D.dGn=new A.d("Save Loan",null,null,null,null,null,null,null,null,null,null)
D.dHU=new A.d("Compute TAL Grid Adjustment",null,null,null,null,null,null,null,null,null,null)
D.dIN=new A.d("Dispatch inspection",null,null,null,null,null,null,null,null,null,null)
D.dJo=new A.d("Automatically calculate Gross Collected Rent \u2212 Management Fee % \u2212 Field Tech Labor \u2212 Expenses = Net Owner Payout.",null,null,null,null,null,null,null,null,null,null)
D.dLb=new A.d("Owner Distribution Statement Ready",null,null,null,null,null,null,null,null,null,null)
D.dLI=new A.d("Include Tenant Rent Deposits (Debit Property Bank / Credit Rental Income)",null,null,null,null,null,null,null,null,null,null)
D.dLX=new A.d("Owner Fee & Holdback Controls",null,B.bM,null,null,null,null,null,null,null,null)
D.dMU=new A.d("RUBS Utility Splitter",null,B.bM,null,null,null,null,null,null,null,null)
D.dQ6=new A.d("Copy Statement",null,null,null,null,null,null,null,null,null,null)
D.dRm=new A.d("Statement Period:",null,B.az,null,null,null,null,null,null,null,null)
D.dRt=new A.d("Download .TXT",null,null,null,null,null,null,null,null,null,null)
D.dRP=new A.d("Verify Shutoffs",null,null,null,null,null,null,null,null,null,null)
D.dS0=new A.d("1. Revenu Qu\xe9bec Relev\xe9 31 (RL-31) \u2014 Solidarity Tax Credit Dwelling Slips\nMust be filed with Revenu Qu\xe9bec and delivered to every tenant on the lease as of December 31 by the last day of February.",null,B.b3,null,null,null,null,null,null,null,null)})()};
(a=>{a["EkMtz0TFqNevSBOQrpb9ick8t6k="]=a.current})($__dart_deferred_initializers__);