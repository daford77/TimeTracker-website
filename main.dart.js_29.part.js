((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,C={
eSG(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){return new C.Ev(i,a4,x,a0,k,d,m,t,f,j,e,a3,w,v,n,a1,a2,h,l,a6,r,s,u,o,g,a5)},
p4(d,e){var x
if(typeof d=="number")x=d
else{x=A.co(A.k(d==null?"":d))
if(x==null)x=e}return x},
fbB(d){return C.eSH(y.P.a(d))},
eSH(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=J.ad(a8),a7=a6.h(a8,"id")
if(a7==null)a7=a6.h(a8,"Id")
a7=B.e.D(A.aj(a7==null?0:a7))
x=a6.h(a8,"remoteKey")
if(x==null)x=a6.h(a8,"RemoteKey")
x=J.p(x==null?"":x)
w=a6.h(a8,"propertyId")
if(w==null)w=a6.h(a8,"PropertyId")
w=B.e.D(A.aj(w==null?0:w))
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
r=C.p4(r==null?a6.h(a8,"OriginalPrincipalCad"):r,0)
q=a6.h(a8,"currentBalanceCad")
q=C.p4(q==null?a6.h(a8,"CurrentBalanceCad"):q,0)
p=a6.h(a8,"interestRatePercent")
p=C.p4(p==null?a6.h(a8,"InterestRatePercent"):p,4.49)
o=a6.h(a8,"compoundingMode")
if(o==null)o=a6.h(a8,"CompoundingMode")
o=J.p(o==null?"SemiAnnualCanadian":o)
n=a6.h(a8,"remainingAmortizationMonths")
if(n==null)n=a6.h(a8,"RemainingAmortizationMonths")
n=B.e.D(A.aj(n==null?264:n))
m=a6.h(a8,"paymentFrequency")
if(m==null)m=a6.h(a8,"PaymentFrequency")
m=J.p(m==null?"Monthly":m)
l=a6.h(a8,"paymentDayOfMonth")
if(l==null)l=a6.h(a8,"PaymentDayOfMonth")
l=B.e.D(A.aj(l==null?1:l))
k=a6.h(a8,"maturityOrRenewalDateUtc")
if(k==null)k=a6.h(a8,"MaturityOrRenewalDateUtc")
k=k==null?null:J.p(k)
j=a6.h(a8,"refinanceCashOutCad")
j=C.p4(j==null?a6.h(a8,"RefinanceCashOutCad"):j,0)
i=a6.h(a8,"refinanceIncomeProducingTracedCad")
i=C.p4(i==null?a6.h(a8,"RefinanceIncomeProducingTracedCad"):i,0)
h=a6.h(a8,"financingFeesPaidCad")
h=C.p4(h==null?a6.h(a8,"FinancingFeesPaidCad"):h,0)
g=a6.h(a8,"linkedBankAccountId")
if(g==null)g=A.ap(a6.h(a8,"LinkedBankAccountId"))
g=g==null?null:J.ff(g)
f=a6.h(a8,"syncToCashFlowGuardian")
f=J.C(f==null?a6.h(a8,"SyncToCashFlowGuardian"):f,!1)
e=a6.h(a8,"monthlyPaymentCad")
e=C.p4(e==null?a6.h(a8,"MonthlyPaymentCad"):e,0)
d=a6.h(a8,"monthlyInterestPortionCad")
d=C.p4(d==null?a6.h(a8,"MonthlyInterestPortionCad"):d,0)
a0=a6.h(a8,"monthlyPrincipalPortionCad")
a0=C.p4(a0==null?a6.h(a8,"MonthlyPrincipalPortionCad"):a0,0)
a1=a6.h(a8,"overallLine8710DeductiblePercent")
a1=C.p4(a1==null?a6.h(a8,"OverallLine8710DeductiblePercent"):a1,100)
a2=a6.h(a8,"monthlyDeductibleInterestLine8710Cad")
a2=C.p4(a2==null?a6.h(a8,"MonthlyDeductibleInterestLine8710Cad"):a2,0)
a3=a6.h(a8,"monthlyIta201eFinancingFeeSliceCad")
a3=C.p4(a3==null?a6.h(a8,"MonthlyIta201eFinancingFeeSliceCad"):a3,0)
a4=a6.h(a8,"daysUntilRenewal")
if(a4==null)a4=A.ap(a6.h(a8,"DaysUntilRenewal"))
a4=a4==null?null:J.ff(a4)
a5=a6.h(a8,"renewalAlertSeverity")
a6=a5==null?a6.h(a8,"RenewalAlertSeverity"):a5
return C.eSG(t,o,q,a4,h,a7,p,u,g,s,k,a2,d,a3,e,a0,r,a1,l,m,w,v,j,i,n,x,J.p(a6==null?"Healthy":a6),!f)},
eSI(d){var x,w,v,u,t,s,r=J.ad(d),q=r.h(d,"loans")
if(q==null)q=r.h(d,"Loans")
x=r.h(d,"totalActiveLoans")
if(x==null)x=r.h(d,"TotalActiveLoans")
B.e.D(A.aj(x==null?0:x))
x=r.h(d,"totalMortgageBalanceCad")
x=C.p4(x==null?r.h(d,"TotalMortgageBalanceCad"):x,0)
w=r.h(d,"totalMonthlyDebtServiceCad")
w=C.p4(w==null?r.h(d,"TotalMonthlyDebtServiceCad"):w,0)
v=r.h(d,"totalMonthlyInterestCad")
C.p4(v==null?r.h(d,"TotalMonthlyInterestCad"):v,0)
v=r.h(d,"totalMonthlyPrincipalPaydownCad")
v=C.p4(v==null?r.h(d,"TotalMonthlyPrincipalPaydownCad"):v,0)
u=r.h(d,"totalMonthlyDeductibleLine8710Cad")
u=C.p4(u==null?r.h(d,"TotalMonthlyDeductibleLine8710Cad"):u,0)
t=r.h(d,"weightedAverageRatePercent")
t=C.p4(t==null?r.h(d,"WeightedAverageRatePercent"):t,0)
s=r.h(d,"upcomingRenewalsCount")
r=s==null?r.h(d,"UpcomingRenewalsCount"):s
B.e.D(A.aj(r==null?0:r))
if(y.j.b(q)){r=J.ba(q,y.P)
s=r.$ti
s=A.b4(r,s.i("Ev(r.E)").a(C.fqW()),s.i("r.E"),y.m)
r=A.t(s,A.F(s).i("r.E"))}else r=D.a7U
return new C.a71(x,w,v,u,t,r)},
Ev:function Ev(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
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
a71:function a71(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.x=i},
bdu:function bdu(d){this.a=d},
auY(a1){var x=0,w=A.i(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$auY=A.j(function(a2,a3){if(a2===1)return A.e(a3,w)
for(;;)switch(x){case 0:e=new A.fd(new A.aq())
a0=J
x=3
return A.b(e.aBE(a1>0?a1:null),$async$auY)
case 3:d=a0.ao(a3,new C.bhy())
d=A.tT(d,80,d.$ti.i("r.E"))
u=A.t(d,A.F(d).i("r.E"))
d=A.D(u)
x=4
return A.b(A.d5(new A.y(u,d.i("b1<le?>(1)").a(new C.bhz(e)),d.i("y<1,b1<le?>>")),y.W),$async$auY)
case 4:t=a3
s=A.a([],y.Z)
for(d=J.ad(t),r=0;r<u.length;++r){q=u[r]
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
i=i?null:p.av
if((i==null?0:i)>0){i=p.av
i.toString}else i=1
B.c.n(s,new C.jG(o,m,l,k,j,h,n,g,f,i))}B.c.b9(s,new C.bhA())
v=s
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$auY,w)},
fd4(d){var x,w=d.at
if(w==null)w=""
x=(d.y+" "+w+" "+d.z).toLowerCase()
if(B.b.m(x,"water")||B.b.m(x,"sewer"))return"Water & Sewer"
if(B.b.m(x,"gas"))return"Natural Gas"
if(B.b.m(x,"hydro")||B.b.m(x,"electric"))return"Electricity"
if(B.b.m(x,"trash")||B.b.m(x,"waste"))return"Waste"
return"Other Utilities"},
fd3(d){var x,w
y._.a(d)
x=d.at
if(x==null)x=""
w=(d.y+" "+x).toLowerCase()
return B.b.m(w,"util")||B.b.m(w,"water")||B.b.m(w,"hydro")||B.b.m(w,"electric")},
fd5(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=Date.now(),k=new C.bhx(),j=k.$1(new A.W(l,0,!1))
l=y.N
x=A.J(l,y.A)
w=y.cn
v=A.J(l,w)
for(l=J.ao(d,C.frt()),u=J.as(l.a),l=new A.fW(u,l.b,l.$ti.i("fW<1>"));l.A();){t=u.gG(u)
s=C.fd4(t)
r=t.b
q=""+r+"|"+s
v.k(0,q,new A.aW(r,s,w))
p=x.bu(0,q,new C.bhu())
r=t.x
o=k.$1(r)
n=J.ad(p)
r=n.h(p,k.$1(r))
if(r==null)r=0
n.k(p,o,r+t.r)}m=A.a([],y.ah)
x.bi(0,new C.bhv(j,v,m,e))
B.c.b9(m,new C.bhw())
return m},
jG:function jG(d,e,f,g,h,i,j,k,l,m){var _=this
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
vk:function vk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bhy:function bhy(){},
bhz:function bhz(d){this.a=d},
bhA:function bhA(){},
bhx:function bhx(){},
bhu:function bhu(){},
bhv:function bhv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhr:function bhr(d){this.a=d},
bhs:function bhs(){},
bht:function bht(){},
bhw:function bhw(){},
aQJ(d,e){return C.fsb(d,e)},
fsb(d,e){var x=0,w=A.i(y.H),v,u,t,s,r,q
var $async$aQJ=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u={}
t=new A.A9(new A.aq())
s=A.ml(2,null,"$")
x=3
return A.b(t.Ub(null,e),$async$aQJ)
case 3:r=g
q=$.ar()
u.a=null
if(d.e==null){x=1
break}x=4
return A.b(A.aO(null,null,!0,null,new C.eDE(u,e,r,new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),t,s),d,null,!0,!0,y.H),$async$aQJ)
case 4:case 1:return A.f(v,w)}})
return A.h($async$aQJ,w)},
eDE:function eDE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eDD:function eDD(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eDA:function eDA(d,e,f,g,h,i,j,k,l,m){var _=this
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
eDz:function eDz(d,e){this.a=d
this.b=e},
eDB:function eDB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eDC:function eDC(d){this.a=d},
f9b(){return new C.DM(null)},
DM:function DM(d){this.a=d},
ae5:function ae5(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ctF:function ctF(d){this.a=d},
ctG:function ctG(d,e){this.a=d
this.b=e},
ctH:function ctH(d,e){this.a=d
this.b=e},
ctX:function ctX(d){this.a=d},
ctY:function ctY(d){this.a=d},
csg:function csg(){},
csh:function csh(){},
csi:function csi(){},
csm:function csm(){},
csn:function csn(d,e){this.a=d
this.b=e},
cso:function cso(d){this.a=d},
csf:function csf(d){this.a=d},
csp:function csp(d){this.a=d},
cse:function cse(d,e){this.a=d
this.b=e},
csb:function csb(d,e){this.a=d
this.b=e},
csq:function csq(d){this.a=d},
csr:function csr(d,e,f){this.a=d
this.b=e
this.c=f},
csd:function csd(d,e,f){this.a=d
this.b=e
this.c=f},
css:function css(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csc:function csc(d,e,f){this.a=d
this.b=e
this.c=f},
cst:function cst(){},
csj:function csj(){},
csk:function csk(){},
csl:function csl(){},
crT:function crT(){},
crU:function crU(d){this.a=d},
crV:function crV(){},
csa:function csa(d){this.a=d},
cs2:function cs2(d){this.a=d},
cs3:function cs3(d,e,f){this.a=d
this.b=e
this.c=f},
crS:function crS(d){this.a=d},
cs4:function cs4(){},
cs5:function cs5(d,e,f){this.a=d
this.b=e
this.c=f},
cs6:function cs6(){},
cs7:function cs7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cs8:function cs8(d){this.a=d},
crR:function crR(d,e){this.a=d
this.b=e},
cs9:function cs9(d){this.a=d},
crQ:function crQ(d,e){this.a=d
this.b=e},
crW:function crW(d,e){this.a=d
this.b=e},
crP:function crP(d,e){this.a=d
this.b=e},
crX:function crX(d,e){this.a=d
this.b=e},
crO:function crO(d,e){this.a=d
this.b=e},
crY:function crY(){},
crZ:function crZ(d){this.a=d},
crN:function crN(d,e){this.a=d
this.b=e},
cs_:function cs_(d){this.a=d},
crM:function crM(d,e){this.a=d
this.b=e},
cs0:function cs0(d){this.a=d},
crL:function crL(d,e){this.a=d
this.b=e},
cs1:function cs1(d){this.a=d},
crK:function crK(d,e){this.a=d
this.b=e},
ctE:function ctE(d,e,f){this.a=d
this.b=e
this.c=f},
ctB:function ctB(d){this.a=d},
ctC:function ctC(d,e){this.a=d
this.b=e},
ctD:function ctD(d,e,f){this.a=d
this.b=e
this.c=f},
ct4:function ct4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
csL:function csL(){},
csM:function csM(){},
csN:function csN(d,e){this.a=d
this.b=e},
csI:function csI(d,e,f){this.a=d
this.b=e
this.c=f},
csJ:function csJ(d){this.a=d},
csy:function csy(d,e){this.a=d
this.b=e},
csK:function csK(d){this.a=d},
csx:function csx(d,e){this.a=d
this.b=e},
csC:function csC(d){this.a=d},
csw:function csw(d,e){this.a=d
this.b=e},
csX:function csX(d){this.a=d},
csY:function csY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csH:function csH(d){this.a=d},
csZ:function csZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ct_:function ct_(d,e){this.a=d
this.b=e},
ct0:function ct0(d,e,f){this.a=d
this.b=e
this.c=f},
csG:function csG(d,e){this.a=d
this.b=e},
ct1:function ct1(d,e){this.a=d
this.b=e},
ct2:function ct2(d,e){this.a=d
this.b=e},
csF:function csF(){},
ct3:function ct3(d){this.a=d},
csO:function csO(d){this.a=d},
csP:function csP(d,e){this.a=d
this.b=e},
csQ:function csQ(d,e){this.a=d
this.b=e},
csR:function csR(d,e){this.a=d
this.b=e},
csE:function csE(){},
csS:function csS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csT:function csT(){},
csU:function csU(d,e){this.a=d
this.b=e},
csB:function csB(d){this.a=d},
csD:function csD(){},
csV:function csV(){},
csW:function csW(d,e,f){this.a=d
this.b=e
this.c=f},
csA:function csA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
csv:function csv(d){this.a=d},
csu:function csu(){},
csz:function csz(d){this.a=d},
ctU:function ctU(d){this.a=d},
ctV:function ctV(d,e){this.a=d
this.b=e},
ctW:function ctW(d){this.a=d},
ctd:function ctd(){},
cte:function cte(d){this.a=d},
ctf:function ctf(){},
ctq:function ctq(){},
ctz:function ctz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cts:function cts(){},
ctt:function ctt(){},
ctu:function ctu(){},
ctv:function ctv(){},
ctw:function ctw(d){this.a=d},
ctx:function ctx(d,e,f){this.a=d
this.b=e
this.c=f},
ctc:function ctc(d,e){this.a=d
this.b=e},
cty:function cty(d){this.a=d},
ctg:function ctg(d){this.a=d},
cth:function cth(){},
cti:function cti(d){this.a=d},
ctb:function ctb(d,e){this.a=d
this.b=e},
ctj:function ctj(d){this.a=d},
cta:function cta(d,e){this.a=d
this.b=e},
ctk:function ctk(d){this.a=d},
ct9:function ct9(){},
ctl:function ctl(d){this.a=d},
ct8:function ct8(d,e){this.a=d
this.b=e},
ctm:function ctm(d){this.a=d},
ct7:function ct7(d,e){this.a=d
this.b=e},
ctn:function ctn(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
ct5:function ct5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ct6:function ct6(d,e){this.a=d
this.b=e},
cto:function cto(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ctp:function ctp(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ctr:function ctr(d,e,f){this.a=d
this.b=e
this.c=f},
crJ:function crJ(d,e){this.a=d
this.b=e},
crG:function crG(d){this.a=d},
crF:function crF(d){this.a=d},
crH:function crH(d){this.a=d},
crE:function crE(d){this.a=d},
crI:function crI(d,e,f){this.a=d
this.b=e
this.c=f},
ctA:function ctA(d){this.a=d},
ctT:function ctT(d,e,f){this.a=d
this.b=e
this.c=f},
ctS:function ctS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctM:function ctM(d,e){this.a=d
this.b=e},
ctL:function ctL(d,e){this.a=d
this.b=e},
ctN:function ctN(d,e){this.a=d
this.b=e},
ctK:function ctK(d,e){this.a=d
this.b=e},
ctO:function ctO(d,e,f){this.a=d
this.b=e
this.c=f},
ctI:function ctI(d){this.a=d},
ctJ:function ctJ(d,e){this.a=d
this.b=e},
ctP:function ctP(d){this.a=d},
ctQ:function ctQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctR:function ctR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
WD:function WD(d){this.a=d},
afC:function afC(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
dbZ:function dbZ(d){this.a=d},
dc_:function dc_(d,e){this.a=d
this.b=e},
dcd:function dcd(d){this.a=d},
dce:function dce(d){this.a=d},
dcc:function dcc(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dcb:function dcb(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dc4:function dc4(d){this.a=d},
dc5:function dc5(){},
dc6:function dc6(d,e){this.a=d
this.b=e},
dc3:function dc3(d,e){this.a=d
this.b=e},
dc7:function dc7(d,e){this.a=d
this.b=e},
dc2:function dc2(d,e){this.a=d
this.b=e},
dc8:function dc8(d,e,f){this.a=d
this.b=e
this.c=f},
dc1:function dc1(d,e){this.a=d
this.b=e},
dc9:function dc9(d){this.a=d},
dca:function dca(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dc0:function dc0(d){this.a=d},
dbY:function dbY(d,e){this.a=d
this.b=e},
dbW:function dbW(d){this.a=d},
dbX:function dbX(d){this.a=d},
dcf:function dcf(d){this.a=d},
dcg:function dcg(d,e){this.a=d
this.b=e},
dch:function dch(d,e,f){this.a=d
this.b=e
this.c=f},
bmV(d,e,f){var x=0,w=A.i(y.V),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bmV=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=$.kR()
l=$.qP
k=l==null?$.kr().a:l
l=y.N
p=y.z
o=A.J(l,p)
o.k(0,"taxYear",f)
if(k!=null&&k>0)o.k(0,"portfolioId",k)
o.k(0,"includeExpenses",d)
o.k(0,"includeRentPayments",e)
s=o
u=4
x=7
return A.b(m.a9("/api/v1/quickbooks/export-iif",s),$async$bmV)
case 7:r=h
if(r.b===200){m=r
m=A.S(A.R(m.e)).C(0,m.w).length!==0}else m=!1
if(m){m=r
q=B.D.M(0,A.S(A.R(m.e)).C(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.bC.b(q)){m=A.bp(q,l,p)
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
return A.h($async$bmV,w)}},D,F,E,L,M,N,O
J=c[1]
A=c[0]
B=c[2]
G=c[34]
H=c[38]
I=c[37]
K=c[23]
C=a.updateHolder(c[10],C)
D=c[32]
F=c[20]
E=c[33]
L=c[19]
M=c[35]
N=c[36]
O=c[39]
C.Ev.prototype={
ac(){var x,w=this,v=A.J(y.N,y.z)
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
gbg(d){return this.a},
gah(){return this.c},
gbm(d){return this.d},
gPK(){return this.f}}
C.a71.prototype={}
C.bdu.prototype={
G4(){var x=0,w=A.i(y.s),v,u,t,s
var $async$G4=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=A
s=J
x=3
return A.b(A.aP(),$async$G4)
case 3:u=t.aa(s.n(e.a,"user_id"))
if(u==null)u=1
v=u>0?u:1
x=1
break
case 1:return A.f(v,w)}})
return A.h($async$G4,w)},
Eg(d){return this.b50(d)},
b50(d){var x=0,w=A.i(y.ab),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Eg=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.aP(),$async$Eg)
case 3:n=f
j=A
i=A
x=4
return A.b(s.G4(),$async$Eg)
case 4:m=j.a(["userId="+i.k(f)],y.T)
l=B.c.Z(m,"&")
u=6
x=9
return A.b(s.a.a8(0,"/api/v1/mortgages?"+A.k(l)),$async$Eg)
case 9:r=f
if(r.b===200){m=r
m=B.b.j(A.S(A.R(m.e)).C(0,m.w)).length!==0}else m=!1
x=m?10:11
break
case 10:m=r
x=12
return A.b(n.aK("String","offline_mortgage_summary_v1_0",A.S(A.R(m.e)).C(0,m.w)),$async$Eg)
case 12:m=r
m=C.eSI(y.P.a(B.D.M(0,A.S(A.R(m.e)).C(0,m.w),null)))
v=m
x=1
break
case 11:u=2
x=8
break
case 6:u=5
k=t.pop()
q=A.af(k)
A.aA().$1("MortgageService.getMortgages offline fallback: "+A.k(q))
x=8
break
case 5:x=2
break
case 8:p=A.K(J.n(n.a,"offline_mortgage_summary_v1_0"))
if(p!=null&&p.length!==0)try{m=C.eSI(y.P.a(B.D.M(0,p,null)))
v=m
x=1
break}catch(h){}v=D.ag2
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$Eg,w)},
a5L(d){return this.clI(d)},
clI(d){var x=0,w=A.i(y.bL),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a5L=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.G4(),$async$a5L)
case 7:r=f
x=8
return A.b(s.a.a9("/api/v1/mortgages?userId="+A.k(r),d.ac()),$async$a5L)
case 8:q=f
if(q.b===200||q.b===201){o=q
o=B.b.j(A.S(A.R(o.e)).C(0,o.w)).length!==0}else o=!1
if(o){o=q
o=C.eSH(y.P.a(B.D.M(0,A.S(A.R(o.e)).C(0,o.w),null)))
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.af(m)
A.aA().$1("Error saving mortgage loan: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a5L,w)},
a26(d){return this.c8_(d)},
c8_(d){var x=0,w=A.i(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a26=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.G4(),$async$a26)
case 7:r=f
x=8
return A.b(s.a.c1(0,"/api/v1/mortgages/"+d+"?userId="+A.k(r)),$async$a26)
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
A.aA().$1("Error deleting mortgage "+d+": "+A.k(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a26,w)},
a4t(d){var x=null
return this.chv(d)},
chv(d){var x=0,w=A.i(y.V),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a4t=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=null
u=4
x=7
return A.b(s.G4(),$async$a4t)
case 7:r=f
q=A.a(["userId="+A.k(r)],y.T)
if(l!=null&&B.b.gb2(l))J.b_(q,"billingMonth="+A.bZ(2,l,B.aj,!1))
p=J.fh(q,"&")
x=8
return A.b(s.a.a9("/api/v1/mortgages/post-all-monthly-interest?"+A.k(p),A.J(y.N,y.z)),$async$a4t)
case 8:o=f
if(o.b===200){q=o
q=B.b.j(A.S(A.R(q.e)).C(0,q.w)).length!==0}else q=!1
if(q){q=o
q=y.P.a(B.D.M(0,A.S(A.R(q.e)).C(0,q.w),null))
v=q
x=1
break}u=2
x=6
break
case 4:u=3
k=t.pop()
n=A.af(k)
A.aA().$1("Error posting monthly Line 8710 interest: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$a4t,w)}}
C.jG.prototype={
gajV(){var x,w=this.r,v=this.w
v=v>0?v:0
x=w>0?w:0
return B.e.al(w-v,0,x)},
gqc(){var x,w,v=this.r
if(v>0){x=this.w
w=x>0
if((w?x:0)<v)v=w?x:0}else{v=this.w
v=v>0?v:0}return v},
gqd(){var x,w,v,u=this,t=u.r
if(t>0){x=u.w
w=x>0
v=w?x:0
if(v-u.gqc()<t){t=w?x:0
t-=u.gqc()}}else t=0
return t},
gb_M(){return B.e.al(this.f-this.r,0,1e9)},
gaU(){return this.a},
gah(){return this.b},
gbm(d){return this.c},
gbA(){return this.d}}
C.vk.prototype={
gTm(){var x=this.e
return x>0?(this.d-x)/x*100:0},
gaj_(){return this.e>0&&this.gTm()>=25},
gah(){return this.a},
gbm(d){return this.b}}
C.DM.prototype={
a0(){var x=Date.now(),w=Date.now(),v=Date.now()
return new C.ae5(new A.kY(new A.aq()),A.bn(new A.W(x,0,!1)),A.cc(new A.W(w,0,!1)),B.aqL,B.EG,D.cly,A.bn(new A.W(v,0,!1)),new A.ls(new A.aq()),new A.lq(),B.v8,new A.E(B.N,$.ar()))}}
C.ae5.prototype={
a6(){var x=this
x.aa()
x.e=y.b.a(x.d.tP())
x.fx=A.a9o(45,null,x.fr)
$.dT().an(0,x.gabu())
x.FN()},
u(){$.dT().a4(0,this.gabu())
var x=this.ok
x.L$=$.ar()
x.J$=0
this.ag()},
FN(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$FN=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new C.ctF(s))
u=4
r=$.dT().a
l=s.c
l.toString
q=A.ac(l,!1,y.w)
l=s.c
l.toString
p=A.ac(l,!1,y.J)
l=q
if(l==null)l=null
else{k=p
l=l.hb(k==null?null:k.gd6())}o=l===!0
l=C.auY(r)
k=F.awg(r,null)
j=s.id.b4W("Expense")
i=s.d
h=i.a6i(r)
g=o?A.a9p(r,s.fr):A.he(null,y.M)
f=o?A.XW(r,!0,s.fr):A.he(null,y.Q)
x=7
return A.b(A.d5(A.a([l,k,j,h,g,f,i.aB7(s.fr),i.a6X()],y.b_),y.X),$async$FN)
case 7:n=a1
if(s.c==null){x=1
break}s.l(new C.ctG(s,n))
u=2
x=6
break
case 4:u=3
d=t.pop()
m=A.af(d)
if(s.c==null){x=1
break}s.l(new C.ctH(s,m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$FN,w)},
P(d){var x,w,v,u=this,t=null
u.a.toString
x=B.t.al(0,0,6)
w=y.p
v=A.rw(t,!0,A.a([D.d3r,D.d3v,D.d30,A.iE(B.Z7,new C.ctX(d).$0()),D.d3l,D.d31,D.d38],w))
return A.Ah(A.cd(A.cB(A.a([A.bj(B.dp,E.apQ,new C.ctY(d),t),B.aZ],w),t,!0,t,v,t,t,t,t,t,D.deK,t),t,A.n7(A.a([u.blR(d),D.cN6,u.blf(d),u.bmG(d),u.bnf(d),u.biG(d),D.cPI],w),t),t,t,t,t),x,7)},
blR(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=A.q(a3).ax.a===B.bi,a2=A.q(a3).ax
if(d.dx)return B.bN
if(d.dy!=null&&J.bH(d.CW))return new A.fp("Unable to load rent roll",a0,d.dy,d.gabu(),"Retry",a0)
if(J.bH(d.CW))return new A.dp(B.yQ,"No Occupied Units Found","No occupied units were found for the active portfolio.","Refresh",d.gabu(),a0)
x=y.i
w=J.nW(d.CW,0,new C.csg(),x)
v=J.nW(d.CW,0,new C.csh(),x)
u=J.nW(d.CW,0,new C.csi(),x)
t=J.nW(d.CW,0,new C.csm(),x)
s=B.e.p(v,2)
r=y.e
q=r.i("aG.T")
if(a1){q=B.afO.h(0,q.a(300))
q.toString}else{q=B.er.h(0,q.a(700))
q.toString}q=d.MR("Scheduled Lease Rent","$"+s,q)
s=B.e.p(w,2)
p=r.i("aG.T")
if(a1){p=B.cR.h(0,p.a(200))
p.toString}else{p=B.cR.h(0,p.a(700))
p.toString}p=d.MR("Gross Market Potential","$"+s,p)
s=B.e.p(u,2)
if(a1){o=B.h3.h(0,y.f.i("aG.T").a(200))
o.toString}else{o=B.aw.h(0,r.i("aG.T").a(700))
o.toString}o=d.MR("Collected This Month","$"+s,o)
s=B.e.p(t,2)
n=r.i("aG.T")
if(a1){n=B.aG.h(0,n.a(300))
n.toString}else{n=B.aG.h(0,n.a(700))
n.toString}m=y.p
n=A.a([q,p,o,d.MR("Total Delinquent Arrears","$"+s,n)],m)
s=d.cx
if(s!=null){s=B.e.p(s.w,2)
if(a1){q=B.ls.h(0,y.f.i("aG.T").a(200))
q.toString}else{q=B.bk.h(0,r.i("aG.T").a(700))
q.toString}n.push(d.MR("Collected YTD (SQL)","$"+s,q))}s=d.cy
if(s!=null){s=B.e.p(s.f,2)
q=r.i("aG.T")
if(a1){q=B.bF.h(0,q.a(300))
q.toString}else{q=B.dU.h(0,q.a(700))
q.toString}n.push(d.MR("Calculated Late Fees","$"+s,q))}s=A.a([A.a7(B.O,n,B.V,16,16),D.cJQ],m)
q=d.cy
if(q!=null&&q.w.length!==0){q=A.a([A.a7(B.aq,A.a([D.dtQ,A.c("Grace Period: "+q.a+"d \u2022 Total w/ Late Fees: $"+B.e.p(q.r,2),a0,a0,a0,a0,A.aD(A.O(a0,a0,a2.fy,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,B.a4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.V,6,12),B.R],m)
for(p=d.cy.w,p=A.dE(p,0,A.ey(6,"count",y.s),A.D(p).c),o=p.$ti,p=new A.cp(p,p.gH(0),o.i("cp<T.E>")),n=r.i("aG.T"),o=o.i("T.E");p.A();){l=p.d
if(l==null)l=o.a(l)
if(a1){k=B.aG.h(0,n.a(300))
k.toString}else{k=B.aG.h(0,n.a(700))
k.toString}k=A.a0(B.dS,k,a0,a0)
j=A.c(l.c+" \u2022 "+l.d+" \u2014 "+l.r,a0,a0,a0,a0,B.ax,a0,a0,a0)
i=B.e.p(l.y,2)
h=B.e.p(l.at,2)
g=l.ax
f=B.e.p(l.ay,2)
e=l.Q
q.push(new A.c6(k,j,A.c("Rent Arrears: $"+i+" + Late Fee: $"+h+" ("+g+") = $"+f+" ("+e+"d past due)",a0,a0,a0,a0,B.et.fC(B.cY),a0,a0,a0),A.bj(B.kg,D.dfk,new C.csn(a3,l),a0),a0,!0,a0,a0,a0,a0,B.Z,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}B.c.q(s,A.a([B.U,A.ax(new A.M(B.a8,A.A(q,B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}q=d.cx
if(q!=null){q=q.y
q=q.gb2(q)}else q=!1
if(q){q=d.cx
p=q.e
q=q.d
o=a2.rx
q=A.a7(B.aq,A.a([D.doD,A.c(""+p+" Delinquent / "+q+" Occupied Units",a0,a0,a0,a0,A.aD(A.O(a0,a0,o==null?a2.k3:o,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.V,6,12)
p=A.a([A.cF(a0,a0,D.drK,a0,new C.cso(d),d.db==="All",a0,a0)],m)
o=d.cx.y
o=o.gdE(o)
B.c.q(p,o.br(o,new C.csp(d),y.l))
p=A.a([q,B.H,A.a7(B.O,p,B.V,8,8)],m)
if(d.db!=="All"){q=A.a([B.cJ],m)
o=d.cx.z
n=A.D(o)
B.c.q(q,new A.bv(new A.I(o,n.i("x(1)").a(new C.csq(d)),n.i("I<1>")),n.i("w(1)").a(new C.csr(d,a1,a3)),n.i("bv<1,w>")))
B.c.q(p,q)}B.c.q(s,A.a([B.U,A.ax(new A.M(B.a8,A.A(p,B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}s.push(B.d1)
q=a2.rx
q=A.c("Live from SQL units. Aging is estimated from the unit running balance: first month owed is 0-30d, second is 31-60d, remainder is 60+d.",a0,a0,a0,a0,A.O(a0,a0,q==null?a2.k3:q,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
p=y.aE
p=A.t(J.b8(d.CW,new C.css(d,a2,a1,a3),p),p)
o=a2.RG
o=(o==null?a2.k2:o).E(0.72)
n=A.cj(A.c("Totals ("+J.al(d.CW)+" units)",a0,a0,a0,a0,B.oK,a0,a0,a0),a0)
l=A.cj(A.c("$"+B.e.p(w,0),a0,a0,a0,a0,A.aD(B.oK),a0,a0,a0),a0)
k=A.cj(A.c("$"+B.e.p(v,0),a0,a0,a0,a0,A.aD(B.oK),a0,a0,a0),a0)
j=J.kw(J.nW(d.CW,0,new C.cst(),x),0)
i=r.i("aG.T")
if(a1){i=B.bF.h(0,i.a(300))
i.toString}else{i=B.bF.h(0,i.a(800))
i.toString}i=A.cj(A.c("-$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=B.e.p(u,0)
if(a1){h=B.h3.h(0,y.f.i("aG.T").a(200))
h.toString}else{h=B.aw.h(0,r.i("aG.T").a(800))
h.toString}h=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,h,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kw(J.nW(d.CW,0,new C.csj(),x),0)
g=r.i("aG.T")
if(a1){g=B.bF.h(0,g.a(300))
g.toString}else{g=B.bF.h(0,g.a(900))
g.toString}g=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,g,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kw(J.nW(d.CW,0,new C.csk(),x),0)
f=r.i("aG.T")
if(a1){f=B.aG.h(0,f.a(300))
f.toString}else{f=B.aG.h(0,f.a(700))
f.toString}f=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=J.kw(J.nW(d.CW,0,new C.csl(),x),0)
j=r.i("aG.T")
if(a1){j=B.aG.h(0,j.a(200))
j.toString}else{j=B.aG.h(0,j.a(900))
j.toString}j=A.cj(A.c("$"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=B.e.p(t,0)
if(t>0){r=r.i("aG.T")
if(a1){r=B.aG.h(0,r.a(300))
r.toString}else{r=B.aG.h(0,r.a(800))
r.toString}}else if(a1){r=B.h3.h(0,y.f.i("aG.T").a(200))
r.toString}else{r=B.aw.h(0,r.i("aG.T").a(800))
r.toString}p.push(A.mc(A.a([n,E.FA,l,k,i,h,g,f,j,A.cj(A.c("Arrears: $"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bA,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)],y.F),new A.cV(o,y.x),a0,!1))
s.push(A.ax(new A.M(B.a8,A.A(A.a([D.dxZ,B.as,q,B.bu,A.bb(A.o1(a0,D.cie,a0,a0,a0,a0,p,!0),a0,B.o,a0,a0,a0,B.ar)],m),B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0))
return A.bb(new A.cl(A.A(s,B.x,B.i,B.j,0,B.l),1480,a0,a0),a0,B.o,B.aH,a0,a0,B.T)},
abd(d,e){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p
var $async$abd=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:p=e.b
if(p==null)p=0
u=e.w
t=u>0
s=t?u:0
r=e.gajV()
q=t?u:0
if(q-e.gqc()-e.gqd()>0)q=65
else q=e.gqd()>0?35:15
u=t?u:0
if(u-e.gqc()-e.gqd()>0)u="60+ Days"
else u=e.gqd()>0?"31-60 Days":"1-30 Days"
x=2
return A.b(v.Z9(d,F.eV9(u,s,e.r,q,!0,null,null,null,e.f,null,r,0,p,e.c,"Form N4 / 10-Day Statutory Notice",e.e,e.a,e.d)),$async$abd)
case 2:return A.f(null,w)}})
return A.h($async$abd,w)},
Z9(d,e){var x=0,w=A.i(y.H),v,u
var $async$Z9=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=e.b
u=u>0?u:null
v=e.a
v=v>0?v:null
x=2
return A.b(A.am1(d,e.y,e.at,null,null,null,e.w,u,e.c,e.e,v,e.d),$async$Z9)
case 2:return A.f(null,w)}})
return A.h($async$Z9,w)},
blf(b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=A.ac(b3,!0,y.d),a9=A.ac(b3,!0,y.aK),b0=y.N,b1=J.b8(a6.CW,new C.crT(),b0).ea(0),b2=A.t(b1,A.F(b1).c)
B.c.hl(b2)
b1=a6.f
x=a6.CW
if(!(b1==null)){b1=J.ao(x,new C.crU(a6))
x=A.t(b1,b1.$ti.i("r.E"))}b1=J.c3(x)
w=y.aa
v=A.dC(new A.eL(b1.br(x,new C.crV(),y.a3),w),w.i("r.E"))
u=A.aV(a6.y,a6.z,1,0,0,0,0)
t=new A.W(Date.now(),0,!1)
s=new C.csa(a6)
r=a6.y===A.bn(t)&&a6.z===A.cc(t)
w=y.i
q=b1.b1(x,0,new C.cs2(r),w)
p=q*(a6.r/100)
o=J.ao(a9.e,new C.cs3(a6,s,x)).b1(0,0,new C.cs4(),w)
n=o*a6.w
m=J.ao(a8.b,new C.cs5(a6,s,v)).b1(0,0,new C.cs6(),w)
l=q-p-n-m-a6.x
k=A.q(b3).ax.a===B.bi
j=A.q(b3).ax
w=A.q(b3).ok.r
b1=y.p
w=A.a7(B.aq,A.a([A.A(A.a([A.c("Monthly Owner Packet & Distribution Statement Generator",a7,a7,a7,a7,w==null?a7:w.aZ(B.K),a7,a7,a7),D.dME],b1),B.x,B.i,B.j,0,B.l),A.aX(D.aYW,a7,D.dbS,new C.cs7(a6,q,p,o,n,m,l,u),a7)],b1),B.Y,12,12)
i=a6.z
h=y.u
g=A.a([],h)
for(f=y.c,e=1;e<=12;++e)g.push(new A.Q(e,A.c(A.bI("MMMM",a7).R(A.aV(2026,e,1,0,0,0,0)),a7,a7,a7,a7,a7,a7,a7,a7),B.S,a7,f))
d=y.s
g=A.aU(A.aQ(B.Ku,i,!0,!1,g,a7,new C.cs8(a6),a7,d),a7,150)
i=a6.y
h=A.a([],h)
for(a0=A.bn(t);a0>=A.bn(t)-5;--a0)h.push(new A.Q(a0,A.c(""+a0,a7,a7,a7,a7,B.et.fC(B.cY),a7,a7,a7),B.S,a7,f))
i=A.a([D.b5K,D.dV9,g,A.aU(A.aQ(B.zY,i,!0,!1,h,a7,new C.cs9(a6),a7,d),a7,115),A.aJ(D.b6d,a7,D.dcc,new C.crW(a6,t),a7)],b1)
if(!r)i.push(A.aI(!1,D.dl9,a7,a7,!0,a7,a7,new C.crX(a6,t),a7,a7))
i=A.ax(new A.M(B.eU,A.a7(B.O,i,B.Y,10,12),a7),a7,a7,a7,a7,a7)
h=B.c.m(b2,a6.f)?a6.f:a7
g=A.a([D.aKM],y.I)
f=A.D(b2)
B.c.q(g,new A.y(b2,f.i("Q<m>(1)").a(new C.crY()),f.i("y<1,Q<m>>")))
b0=A.ax(new A.M(B.a8,A.A(A.a([D.dPf,B.bu,A.aQ(D.btJ,h,!0,!1,g,a7,new C.crZ(a6),a7,b0),B.U,A.c("Property Management Fee: "+B.e.p(a6.r,1)+"%",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.v8(22,a7,15,4,a7,new C.cs_(a6),a6.r),A.c("In-House Maintenance Billable Rate: $"+B.e.p(a6.w,0)+"/hr",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.v8(19,a7,120,25,a7,new C.cs0(a6),a6.w),A.c("Monthly CapEx Reserve Holdback: $"+B.e.p(a6.x,0),a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.v8(20,a7,1000,0,a7,new C.cs1(a6),a6.x)],b1),B.x,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)
g=a6.f
h=A.c("OWNER DISTRIBUTION STATEMENT \u2014 "+(g==null?"All properties":g),a7,a7,a7,a7,B.bP,a7,a7,a7)
g=A.bI("MMMM yyyy",a7).R(u)
f=r?"rent = est. collected this cycle":"rent = scheduled lease rent"
d=j.rx
g=A.c("Statement Period: "+g+" ("+f+")",a7,a7,a7,a7,A.O(a7,a7,d==null?j.k3:d,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
if(k){f=B.h3.h(0,y.f.i("aG.T").a(200))
f.toString}else{f=B.aw.h(0,y.e.i("aG.T").a(800))
f.toString}f=a6.Zc("1. Gross Rent & Parking Collected",q,f)
d=B.e.p(a6.r,1)
a1=y.e
a2=a1.i("aG.T")
if(k){a2=B.aG.h(0,a2.a(300))
a2.toString}else{a2=B.aG.h(0,a2.a(700))
a2.toString}a2=a6.Zc("2. Less: Management Fee ("+d+"%)",-p,a2)
d=B.e.p(o,1)
a3=B.e.p(a6.w,0)
a4=a1.i("aG.T")
if(k){a4=B.aG.h(0,a4.a(300))
a4.toString}else{a4=B.aG.h(0,a4.a(700))
a4.toString}a4=a6.Zc("3. Less: Maintenance Tech Time ("+d+" hrs @ $"+a3+"/hr)",-n,a4)
d=a1.i("aG.T")
if(k){d=B.aG.h(0,d.a(300))
d.toString}else{d=B.aG.h(0,d.a(700))
d.toString}d=a6.Zc("4. Less: Materials, Invoices & Vendor Expenses",-m,d)
a3=a6.x
a5=a1.i("aG.T")
if(k){a5=B.bF.h(0,a5.a(300))
a5.toString}else{a5=B.bF.h(0,a5.a(800))
a5.toString}a5=a6.Zc("5. Less: Monthly CapEx Reserve Holdback",-a3,a5)
a1=a1.i("aG.T")
if(k){a1=B.cR.h(0,a1.a(200))
a1.toString}else{a1=B.cR.h(0,a1.a(900))
a1.toString}a1=A.a([b0,A.ax(new A.M(B.z,A.A(A.a([h,g,B.fM,f,a2,a4,d,a5,D.aFW,a6.aNV("NET OWNER DISTRIBUTION PAYOUT (EFT / Interac e-Transfer)",l,a1,!0)],b1),B.x,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)],b1)
b0=v.a!==0?v.gS(0):a7
h=a6.f
return A.bb(new A.cl(A.A(A.a([w,B.U,i,B.U,new A.b6(a1,860,16,12,B.L2,a7),B.d1,A.eIs(a7,a7,a6.r,a7,b0,h,a7,a7,a7)],b1),B.x,B.i,B.j,0,B.l),1480,a7,a7),a7,B.o,B.aH,a7,a7,B.T)},
aNV(d,e,f,g){var x,w=null,v=e<0?"-$":"$",u=g?B.K:B.bX
u=A.a2(A.c(d,w,w,w,w,A.O(w,w,w,w,w,w,w,w,w,w,w,g?16:14,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
x=B.e.p(Math.abs(e),2)
return new A.M(B.f9,A.H(A.a([u,B.aZ,A.c(v+x,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,g?18:14,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.m,B.aU,B.j,0,w),w)},
Zc(d,e,f){return this.aNV(d,e,f,!1)},
btj(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f
if(l==null)l="All properties"
x=A.bI("MMMM yyyy",m).R(j)
w=B.e.p(d,2)
v=B.e.p(n.r,1)
u=B.e.p(h,2)
t=B.e.p(f,1)
s=B.e.p(e,2)
r=B.e.p(g,2)
q=B.e.p(n.x,2)
p=B.e.p(i,2)
o=n.c
o.toString
A.aO(m,m,!0,m,new C.ctE(n,"================================================================\nMONTHLY OWNER DISTRIBUTION PACKET\nProperty: "+l+"\nPeriod:   "+x+"\n================================================================\nGross Rent Collected:                      $"+w+"\nLess Property Management Fee ("+v+"%):     -$"+u+"\nLess Field Maintenance Labor ("+t+"h):      -$"+s+"\nLess Vendor & Material Receipts:          -$"+r+"\nLess CapEx Reserve Contribution:          -$"+q+"\n----------------------------------------------------------------\nNET OWNER PAYOUT (EFT / Interac e-Transfer): $"+p+"\n================================================================\n",j),o,m,!0,!0,y.z)},
bmG(d){var x,w,v,u,t=null,s=A.ac(d,!0,y.w),r=A.ac(d,!0,y.J),q=s==null
if(q)x=t
else{w=s.JA(r==null?t:r.gd6())
x=w}if(x==null)x="CA"
if(q)q=t
else q=s.hb(r==null?t:r.gd6())
v=q===!0
u=!v||x==="CA"||x==="BOTH"
q=A.q(d)
w=A.q(d)
return new A.fb(this.fx,new C.ct4(this,!v,v,u,w.ax,q.ax.a===B.bi,s),t,t,y.a4)},
PA(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$PA=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.k1.zk(82,1400),$async$PA)
case 7:r=e
if(J.bH(r)){x=1
break}s.l(new C.ctU(s))
q=A.a([],y.Y)
l=J.as(r),k=y.B.i("eu.S"),j=s.id
case 8:if(!l.A()){x=9
break}p=l.gG(l)
x=10
return A.b(p.i5(),$async$PA)
case 10:o=e
i=k.a(o)
n="data:image/jpeg;base64,"+B.cq.ge1().bs(i)
i=p.b.length!==0?p.b:"receipt.jpg"
x=11
return A.b(j.clA(n,"Tax Year "+s.fr+" Receipt ("+p.b+")","receipt",0,"Expense",i),$async$PA)
case 11:m=e
if(m!=null)J.b_(q,m)
x=8
break
case 9:if(s.c!=null)s.l(new C.ctV(s,q))
u=2
x=6
break
case 4:u=3
g=t.pop()
if(s.c!=null)s.l(new C.ctW(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$PA,w)},
bnf(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=A.q(b5).ax.a===B.bi,a9=A.q(b5).ax,b0=A.ac(b5,!0,y.d),b1=A.ac(b5,!0,y.ck),b2=y.s,b3=y.N,b4=A.J(b2,b3)
for(x=J.as(b1.gaP());x.A();){w=x.gG(x)
v=w.a
if(v!=null)b4.k(0,v,w.Q)}u=C.fd5(b0.b,b4)
b4=J.b8(a5.CW,new C.ctd(),b3).ea(0)
t=A.t(b4,A.F(b4).c)
B.c.hl(t)
if(B.c.m(t,a5.k4))s=a5.k4
else s=t.length===0?a6:B.c.gS(t)
b4=J.ao(a5.CW,new C.cte(s))
r=A.t(b4,b4.$ti.i("r.E"))
a7.a=null
for(b4=r.length,q=0;q<b4;++q){x=r[q].b
if((x==null?0:x)>0){a7.a=x
break}}if(a7.a==null&&s!=null)for(b4=J.as(b1.gaP());b4.A();){x=b4.gG(b4)
if(x.Q===s){w=x.a
w=(w==null?0:w)>0}else w=!1
if(w){a7.a=x.a
break}}b4=y.i
p=B.c.b1(r,0,new C.ctf(),b4)
o=B.c.b1(r,0,new C.ctq(),b2)
x=a5.ok
n=A.bi(x.a.a)
if(n==null)n=0
m=n*(a5.at/100)
l=B.e.al(n-m,0,1/0)
w=new C.ctz(a5,r,p,o)
v=A.D(r)
k=v.i("I<1>")
j=A.t(new A.I(r,v.i("x(1)").a(new C.cts()),k),k.i("r.E"))
i=!1
if(j.length!==0)if(n>0){k=a7.a
k=k!=null&&k>0
i=k}k=A.D(u)
h=k.i("I<1>")
g=A.t(new A.I(u,k.i("x(1)").a(new C.ctt()),h),h.i("r.E"))
h=J.ao(a5.CW,new C.ctu())
f=A.t(h,h.$ti.i("r.E"))
h=y.p
e=A.a([],h)
if(f.length!==0){d=B.bB.E(a8?0.16:0.12)
a0=y.e
a1=a0.i("aG.T")
if(a8){a1=B.b9.h(0,a1.a(300))
a1.toString}else{a1=B.bF.h(0,a1.a(900))
a1.toString}a1=A.a0(D.aY5,a1,a6,30)
a2=f.length
a0=a0.i("aG.T")
if(a8){a0=B.b9.h(0,a0.a(200))
a0.toString}else{a0=B.bF.h(0,a0.a(900))
a0.toString}a0=A.c("Vacant Unit Utility Guard: "+a2+" Vacant Unit(s) Monitored for Silent Leaks / HVAC Waste",a6,a6,a6,a6,A.O(a6,a6,a0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
a2=A.D(f)
a3=a2.i("y<1,m>")
e.push(A.ax(A.bx(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,a1,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("Vacant units ("+A.dE(new A.y(f,a2.i("m(1)").a(new C.ctv()),a3),0,A.ey(3,"count",b2),a3.i("T.E")).Z(0,", ")+") are excluded from occupant headcount RUBS splits and flagged if daily water/electric draw exceeds vacant baseline ($1.50/day).",a6,a6,a6,a6,a6,a6,a6,a6),a6,a0,a6,a6,A.aJ(B.pZ,a6,D.dVB,new C.ctw(b5),a6),a6),a6,d,a6,B.bT,a6))}b2=a5.ay.c
if(b2.length!==0){d=A.D(b2)
B.c.q(e,new A.y(b2,d.i("w(1)").a(new C.ctx(a9,a8,b5)),d.i("y<1,w>")))}if(g.length!==0){b2=a9.id
if(b2==null)b2=a9.fy
b2=b2.E(a8?0.3:0.45)
d=A.a0(B.bM,a9.fy,a6,32)
a0=B.c.gS(g)
a1=B.c.gS(g)
a2=B.e.p(B.c.gS(g).gTm(),1)
a3=a9.k1
a0=A.c("Utility spike: "+a0.b+" "+a1.c+" is +"+a2+"% vs. recent average",a6,a6,a6,a6,A.O(a6,a6,a3==null?a9.go:a3,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
e.push(A.ax(A.bx(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("$"+B.e.p(B.c.gS(g).d,2)+" this month vs. $"+B.e.p(B.c.gS(g).e,2)+" average. Possible leak or equipment fault.",a6,a6,a6,a6,A.aD(a6),a6,a6,a6),a6,a0,a6,a6,A.bj(D.ZH,D.dM1,new C.cty(b5),a6),a6),a6,b2,a6,B.dA,a6))}b2=a9.rx
b2=A.a([D.dj9,A.c("Based on expenses categorised as utilities (current month vs. previous 3 months).",a6,a6,a6,a6,A.O(a6,a6,b2==null?a9.k3:b2,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.bu],h)
if(u.length===0)b2.push(D.cMf)
B.c.q(b2,new A.y(u,k.i("w(1)").a(new C.ctg(a8)),k.i("y<1,w>")))
b2=A.ax(new A.M(B.a8,A.A(b2,B.x,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)
k=A.D(t)
d=k.i("y<1,Q<m>>")
k=A.t(new A.y(t,k.i("Q<m>(1)").a(new C.cth()),d),d.i("T.E"))
k=A.aQ(B.uH,s,!0,!1,k,a6,new C.cti(a5),a6,b3)
d=A.aQ(D.bsF,a5.as,!0,!1,D.cgZ,a6,new C.ctj(a5),a6,b3)
x=A.Y(a6,B.w,!1,a6,!0,B.k,a6,A.Z(),x,a6,a6,a6,a6,a6,2,D.biZ,B.o,!0,a6,!0,a6,!1,a6,B.B,a6,a6,a6,a6,B.ai,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new C.ctk(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,B.z,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,A.aD(a6),!0,B.p,a6,B.C,a6,a6,a6,a6)
b3=A.hj(a6,a6,a6,a6,!1,!1,D.cki,new C.ctl(a5),a6,a6,a5.Q,b3)
b4=A.hj(a6,a6,a6,a6,!1,!1,D.ckC,new C.ctm(a5),a6,a6,a5.at,b4)
a0=A.bj(B.a_F,D.dkL,!i?a6:new C.ctn(a7,a5,n,j,w,o,p,l,b5),a6)
a1=A.aJ(B.zQ,a6,D.dhE,j.length===0||n<=0?a6:new C.cto(a5,j,w,l,n,b5),a6)
b3=A.a([D.dQh,B.H,A.a7(B.O,A.a([new A.aZ(D.atx,k,a6),new A.aZ(B.QX,d,a6),new A.aZ(B.R_,x,a6),b3,b4,a0,a1,A.aJ(B.i_,a6,D.dfX,r.length===0?a6:new C.ctp(a7,a5,r,w,l,n,b5),a6)],h),B.Y,12,12)],h)
if(r.length!==0){b4=a7.a
b4=b4==null||b4<=0}else b4=!1
if(b4)B.c.q(b3,A.a([B.R,A.c("Select a SQL-synced property with valid PropertyID and UnitIDs to commit RUBS splits to SQL Server.",a6,a6,a6,a6,A.O(a6,a6,a9.fy,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],h))
b3.push(B.bu)
if(n>0)b3.push(new A.M(B.bQ,A.c(a5.as+": Master $"+B.e.p(n,2)+" \u2212 Owner Common ("+B.e.p(a5.at,0)+"%): $"+B.e.p(m,2)+" = Tenant Allocable: $"+B.e.p(l,2),a6,a6,a6,a6,A.aD(A.O(a6,a6,a9.b,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),a6))
if(a5.ax!=null){b4=B.ak.E(a8?0.2:0.1)
x=A.a5(8)
k=A.b3(B.ak.E(a8?0.5:0.35),1)
d=a5.ax
a0=d.r
a1=d.y
d=B.e.p(d.z,2)
a2=B.e.p(a5.ax.Q,2)
a3=B.e.p(a5.ax.as,2)
if(a8){a4=B.ls.h(0,y.f.i("aG.T").a(100))
a4.toString}else{a4=B.bk.h(0,y.e.i("aG.T").a(900))
a4.toString}B.c.q(b3,A.a([A.ab(a6,A.c("SQL Persisted RUBS Split ("+a0+" \u2022 "+a1+"): Master $"+d+" - Owner Common Area $"+a2+" = Allocable $"+a3,a6,a6,a6,a6,A.aD(A.O(a6,a6,a4,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),B.E,a6,a6,new A.ai(b4,a6,k,x,a6,a6,B.I),a6,a6,a6,B.bT,B.b0,a6,a6,1/0)],h))}if(r.length===0)b3.push(D.dFO)
else B.c.q(b3,new A.y(r,v.i("w(1)").a(new C.ctr(w,l,n)),v.i("y<1,w>")))
e.push(new A.b6(A.a([b2,A.ax(new A.M(B.a8,A.A(b3,B.x,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)],h),960,16,12,B.c22,a6))
return A.bb(new A.cl(A.A(e,B.x,B.i,B.j,0,B.l),1480,a6,a6),a6,B.o,B.aH,a6,a6,B.T)},
biG(d){var x=A.q(d),w=this.e
w===$&&A.l()
return new A.fb(w,new C.crJ(this,x.ax),null,null,y.bd)},
aod(d,e){var x,w,v=null,u=this.c
u.toString
x=A.q(u).ax
u=A.c(e,v,v,v,v,A.aD(B.bP),v,v,v)
w=x.rx
return A.A(A.a([u,A.c(d,v,v,v,v,A.O(v,v,w==null?x.k3:w,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],y.p),B.m,B.i,B.j,0,B.l)},
YF(d){switch(B.b.j(d)){case"5":return"Line 8521 (Advertising)"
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
WP(c2){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$WP=A.j(function(c3,c4){if(c3===1)return A.e(c4,w)
for(;;)switch(x){case 0:c0=A.ac(c2,!1,y.w)
c1=A.ac(c2,!1,y.J)
if(c0==null)t=null
else t=c0.hb(c1==null?null:c1.gd6())
s=t!==!0
t=y.q
r=c2.F(t).f
q=""+u.fr
r.O(A.aK(null,null,null,null,null,B.k,null,A.c(s?"Building 5-File CRA Form T776 Audit Defense .ZIP Package for Tax Year "+q+"...":"Building 5-File CPA Audit Defense .ZIP Package for Tax Year "+q+"...",null,null,null,null,null,null,null,null),null,B.hT,null,null,null,null,null,null,null,null,null,null))
r=u.fr
x=3
return A.b(A.awe("US",!0,u.w,null,null,r),$async$WP)
case 3:p=c4
r=p==null
q=r?null:p.x
o=q==null?u.fy:q
if(o==null)o=new A.Fi(null,0,0,0,0,0,B.a8x,"","")
q=r?null:p.z
n=q==null?u.go:q
if(n==null)n=A.eI9(null,B.a8y,0,!0,B.qA,0,!0,!1,!1,0,100,0,B.a8z,!1,750,750,u.fr,0,0,0)
q=y.N
m=new A.N_(A.a([],y.bc),A.J(q,y.s))
l=new C.ctA(m)
if(s){k=y.T
j=A.a(["CRA T776 Line,Category Description,Transactions,AmountCAD"],k)
for(i=o.Q,h=i.length,g=0;g<i.length;i.length===h||(0,A.a1)(i),++g){f=i[g]
e=u.YF(f.b)
j.push('"'+e+'","'+A.bK(f.c,'"','""')+'",'+f.e+","+B.e.p(f.d,2))}d=B.c.Z(j,"\n")
a0=n.ay*1.60934
j=""+u.fr
i=r?null:p.c
if(i==null)i="CRA-T776-"+j
h=B.e.p(o.e,2)
e=B.e.p(o.f,2)
a1=B.e.p(u.ch.d,2)
a2=B.e.p(o.w,2)
a3=n.f
a4=B.e.p(a3,1)
a5=B.e.p(a0,1)
a6=u.fr
a7=r?null:p.c
if(a7==null)a7="CRA-T776-"+a6
a8=A.a0e(A.aw(["jurisdiction","CA-CRA","form","T776","taxYear",a6,"certificateId",a7,"activeRentalOperationsHours",a3,"estimatedTravelHours",n.r,"totalLoggedHours",n.e,"totalMotorVehicleKilometres",A.ez(B.e.p(a0,1)),"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=A.a(["ID,Date,Property,Kilometres,AllowanceCAD,Purpose,RouteSummary"],k)
r=!r
if(r)for(a3=p.at,a6=a3.length,g=0;g<a3.length;a3.length===a6||(0,A.a1)(a3),++g){a9=a3[g]
a7=A.bI("yyyy-MM-dd",null).R(a9.b)
b0=A.bK(a9.d,'"','""')
b1=B.e.p(a9.e*1.60934,1)
b2=B.e.p(a9.f,2)
b3=A.bK(a9.r,'"','""')
q.push(""+a9.a+","+a7+',"'+b0+'",'+b1+","+b2+',"'+b3+'","'+A.bK(a9.w,'"','""')+'"')}k=A.a(["ExpenseID,Date,Property,Category,CRAT776Line,AmountCAD,HasReceiptPhoto,ReceiptUrl,Description"],k)
if(r)for(r=p.as,a3=r.length,g=0;g<r.length;r.length===a3||(0,A.a1)(r),++g){b4=r[g]
a6=A.bI("yyyy-MM-dd",null).R(b4.b)
a7=A.bK(b4.d,'"','""')
b0=B.e.p(b4.x,2)
b1=b4.z
if(b1==null)b1=""
k.push(""+b4.a+","+a6+',"'+a7+'","'+b4.e+'","'+b4.f+'",'+b0+","+b4.y+',"'+b1+'","'+A.bK(b4.w,'"','""')+'"')}l.$2("01_CRA_Form_T776_Summary_"+u.fr+".csv",d)
l.$2("02_CRA_T776_Audit_Defense_Binder_"+u.fr+".html",'<html><body style="font-family:sans-serif;padding:24px;"><h1>CRA Form T776 \u2014 Statement of Real Estate Rentals Audit Defense Binder ('+j+")</h1><p><strong>Certificate ID:</strong> "+i+"</p><p><strong>Gross Rental Income (Line 8299):</strong> $"+h+" CAD</p><p><strong>Total T776 Operating Expenses:</strong> $"+e+" CAD</p><p><strong>CCA Claim (Area A / Line 9936):</strong> $"+a1+" CAD</p><p><strong>Net Rental Income (Line 9946):</strong> $"+a2+" CAD</p><p><strong>Active Rental Management Hours:</strong> "+a4+" hrs \u2022 Motor Vehicle Log: "+a5+" km</p></body></html>")
l.$2("03_CRA_Active_Management_Hours_"+u.fr+".json",a8)
l.$2("04_CRA_Line_9281_Motor_Vehicle_Log_"+u.fr+".csv",B.c.Z(q,"\n"))
l.$2("05_CRA_T776_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(k,"\n"))}else{b5=o.as
if(!(b5.length!==0)){k=A.a(["IRS Line,Description,CRA T776 Line,Transactions,Amount"],y.T)
for(j=o.Q,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){f=j[g]
h=f.b
k.push('"Line '+h+'","'+f.c+'","'+u.YF(h)+'",'+f.e+","+B.e.p(f.d,2))}b5=B.c.Z(k,"\n")}k=!r
b6=k&&p.ax.length!==0?p.ax:"<html><body><h1>IRS Schedule E &amp; REPS Audit Defense Binder ("+u.fr+")</h1><p>Total Rents (Line 3): $"+B.e.p(o.e,2)+"</p><p>Total Deductible Expenses (Line 20): $"+B.e.p(o.f,2)+"</p><p>REPS 750-Hour Total: "+B.e.p(n.e,1)+" hrs</p></body></html>"
j=u.fr
r=r?null:p.c
if(r==null)r="CPA-"+j+"-AUDIT"
b7=A.a0e(A.aw(["taxYear",j,"certificateId",r,"qualifiesAsRealEstateProfessional",n.at,"totalRealPropertyTradeHours",n.e,"totalRentalOperationsHours",n.f,"estimatedTravelHours",n.r,"totalGpsMiles",n.ay,"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=y.T
r=A.a(["ID,Date,Property,Miles,DeductionUSD,Purpose,RouteSummary"],q)
if(k)for(j=p.at,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){a9=j[g]
h=A.bI("yyyy-MM-dd",null).R(a9.b)
e=A.bK(a9.d,'"','""')
a1=B.e.p(a9.e,1)
a2=B.e.p(a9.f,2)
a3=A.bK(a9.r,'"','""')
r.push(""+a9.a+","+h+',"'+e+'",'+a1+","+a2+',"'+a3+'","'+A.bK(a9.w,'"','""')+'"')}q=A.a(["ExpenseID,Date,Property,Category,ScheduleELine,Amount,HasReceiptPhoto,ReceiptUrl,Description"],q)
if(k)for(k=p.as,j=k.length,g=0;g<k.length;k.length===j||(0,A.a1)(k),++g){b4=k[g]
i=A.bI("yyyy-MM-dd",null).R(b4.b)
h=A.bK(b4.d,'"','""')
e=B.e.p(b4.x,2)
a1=b4.z
if(a1==null)a1=""
q.push(""+b4.a+","+i+',"'+h+'","'+b4.e+'","'+b4.f+'",'+e+","+b4.y+',"'+a1+'","'+A.bK(b4.w,'"','""')+'"')}l.$2("01_IRS_Schedule_E_Summary_"+u.fr+".csv",b5)
l.$2("02_IRS_Audit_Defense_Binder_"+u.fr+".html",b6)
l.$2("03_REPS_750Hr_Participation_"+u.fr+".json",b7)
l.$2("04_GPS_Mileage_Audit_Log_"+u.fr+".csv",B.c.Z(r,"\n"))
l.$2("05_Expense_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(q,"\n"))}b8=A.eKD().mN(m)
if(b8==null){x=1
break}r=""+u.fr
b9=s?"CRA_T776_Audit_Defense_Package_"+r+".zip":"CPA_Audit_Defense_Package_"+r+".zip"
r=new Uint8Array(A.kq(b8))
q=""+u.fr
x=4
return A.b(A.H3(r,b9,"application/zip",s?"CRA Form T776 Audit Defense Package ("+q+")":"IRS Schedule E & CPA Audit Defense Package ("+q+")",null),$async$WP)
case 4:if(c2.e==null){x=1
break}t=c2.F(t).f
r=B.bk.h(0,y.e.i("aG.T").a(700))
r.toString
t.O(A.aK(null,null,null,r,null,B.k,null,A.c("Exported "+b9+" (5 audit files, "+B.e.p(b8.length/1024,1)+" KB)!",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$WP,w)},
acp(d){return this.bHK(d)},
bHK(d){var x=0,w=A.i(y.H),v=this,u
var $async$acp=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:u={}
u.a=u.b=!0
u.c=!1
u.d=null
x=2
return A.b(A.aO(null,null,!0,null,new C.ctT(u,v,d),d,null,!0,!0,y.H),$async$acp)
case 2:return A.f(null,w)}})
return A.h($async$acp,w)},
MR(d,e,f){var x,w=null,v=this.c
v.toString
x=A.q(v).ax
v=x.rx
return new A.aZ(D.atC,A.ax(new A.M(B.a8,A.A(A.a([A.c(d,w,w,w,w,A.O(w,w,v==null?x.k3:v,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ab,A.c(e,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.x,B.i,B.j,0,B.l),w),w,w,w,w,w),w)}}
C.WD.prototype={
a0(){return new C.afC(new C.bdu(new A.aq()),D.ag2)},
gah(){return null}}
C.afC.prototype={
a6(){this.aa()
this.G3()},
G3(){var x=0,w=A.i(y.H),v,u=this,t
var $async$G3=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u.l(new C.dbZ(u))
u.a.toString
x=3
return A.b(u.d.Eg(null),$async$G3)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dc_(u,t))
case 1:return A.f(v,w)}})
return A.h($async$G3,w)},
Zz(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o
var $async$Zz=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u.l(new C.dcd(u))
u.a.toString
x=3
return A.b(u.d.a4t(null),$async$Zz)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dce(u))
x=t!=null?4:5
break
case 4:s=J.ad(t)
r=s.h(t,"postedExpensesCount")
q=r==null?s.h(t,"PostedExpensesCount"):r
if(q==null)q=0
r=s.h(t,"totalPostedLine8710Cad")
if(r==null)r=s.h(t,"TotalPostedLine8710Cad")
p=A.aj(r==null?0:r)
r=s.h(t,"skippedAlreadyPostedCount")
o=r==null?s.h(t,"SkippedAlreadyPostedCount"):r
if(o==null)o=0
s=u.c.F(y.q).f
r=B.bk.h(0,y.e.i("aG.T").a(800))
r.toString
s.O(A.aK(null,null,null,r,null,B.k,null,A.c("CRA Form T776 Line 8710: Posted "+A.k(q)+" deductible interest entry(ies) ($"+B.e.p(p,2)+" CAD; "+A.k(o)+" already posted this month).",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
x=6
return A.b(u.G3(),$async$Zz)
case 6:case 5:case 1:return A.f(v,w)}})
return A.h($async$Zz,w)},
Gl(d){return this.bI_(d)},
bHZ(){return this.Gl(null)},
bI_(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Gl=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:h={}
x=3
return A.b(new A.hD(new A.aq()).jn(0),$async$Gl)
case 3:g=f
if(u.c==null){x=1
break}t=d==null
s=t?null:d.c
if(s==null){u.a.toString
r=null}else r=s
if(r==null){s=J.ad(g)
r=s.gb2(g)?s.gS(g).a:null}h.a=r
if(r==null||r<=0){u.c.F(y.q).f.O(D.d_D)
x=1
break}s=t?null:d.e
if(s==null)s=""
q=$.ar()
p=!t
o=p?B.e.p(d.x,2):""
n=p?B.e.p(d.y,2):""
m=p?""+d.Q:""
l=p?B.e.p(d.ay,0):""
k=p?B.e.p(d.ch,0):""
p=p?B.e.p(d.CW,0):""
j=t?null:d.r
h.b=j==null?"FixedMortgage":j
if((t?null:d.ax)!=null){t=d.ax
t.toString
t=A.bV(t)
i=t==null?new A.W(Date.now(),0,!1).aN(31536e9):t}else i=new A.W(Date.now(),0,!1).aN(31536e9)
h.c=i
t=u.c
t.toString
x=6
return A.b(A.aO(null,null,!0,null,new C.dcc(h,u,d,g,new A.E(new A.am(s,B.Q,B.P),q),new A.E(new A.am(o,B.Q,B.P),q),new A.E(new A.am(n,B.Q,B.P),q),new A.E(new A.am(m,B.Q,B.P),q),new A.E(new A.am(l,B.Q,B.P),q),new A.E(new A.am(k,B.Q,B.P),q),new A.E(new A.am(p,B.Q,B.P),q)),t,null,!0,!0,y.y),$async$Gl)
case 6:x=f===!0?4:5
break
case 4:x=7
return A.b(u.G3(),$async$Gl)
case 7:case 5:case 1:return A.f(v,w)}})
return A.h($async$Gl,w)},
LX(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$LX=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=4
return A.b(A.aO(null,null,!0,null,new C.dbY(d,e),u,null,!0,!0,y.y),$async$LX)
case 4:x=g===!0&&v.c!=null?2:3
break
case 2:x=5
return A.b(v.d.a26(d.a),$async$LX)
case 5:x=6
return A.b(v.G3(),$async$LX)
case 6:case 3:return A.f(null,w)}})
return A.h($async$LX,w)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.ml(2,j,"$"),h=B.cR.h(0,y.e.i("aG.T").a(700))
h.toString
x=y.p
h=A.H(A.a([A.a0(B.pO,h,j,j),B.M,D.dsl],x),B.m,B.i,B.L,0,j)
w=A.a([],x)
if(k.e.x.length!==0){v=k.r
u=v?j:k.gbJV()
w.push(A.bj(B.a_8,A.c(v?"Posting...":"Post Month Line 8710 Interest",j,j,j,j,j,j,j,j),u,j))}w.push(A.aX(B.dg,j,D.dGC,new C.dcf(k),j))
h=A.a([A.a7(B.aq,A.a([h,A.a7(B.O,w,B.V,8,8)],x),B.Y,8,12),B.R],x)
if(k.f)h.push(D.cLO)
else{w=k.e
if(w.x.length===0){x=A.q(d).ax
w=x.rx
h.push(A.c("No persisted mortgages or HELOCs yet. Add your property loans to split monthly P&I into non-deductible equity paydown vs. CRA Form T776 Line 8710 deductible interest and track renewal cliffs.",j,j,j,j,A.O(j,j,w==null?x.k3:w,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j))}else{w=A.be(j,j,A.c("Total Debt: "+i.R(w.b)+" @ "+B.e.p(k.e.r,2)+"%",j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)
v=A.be(j,j,A.c("Monthly P&I: "+i.R(k.e.c),j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)
u=A.q(d).ax
t=u.cy
if(t==null){t=u.CW
u=t==null?u.y:t}else u=t
t=i.R(k.e.f)
s=A.q(d).ax
r=s.db
if(r==null){r=s.cx
s=r==null?s.z:r}else s=r
s=A.a([A.a7(B.O,A.a([w,v,A.be(j,u,A.c("CRA Line 8710 Deductible/mo: "+t,j,j,j,j,A.aD(A.O(j,j,s,j,j,j,j,j,j,j,j,j,j,j,B.a4,j,j,!0,j,j,j,j,j,j,j,j)),j,j,j),j,j,j,j,j,j,j),A.be(j,j,A.c("Equity Paydown/mo: "+i.R(k.e.e),j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)],x),B.V,8,16),B.R],x)
for(w=k.e.x,v=w.length,q=0;q<w.length;w.length===v||(0,A.a1)(w),++q){p=w[q]
u=p.id==="Urgent"
t=u?B.bM:B.Ws
t=A.a0(t,u?A.q(d).ax.fy:A.q(d).ax.b,j,j)
u=p.d
u=u.length!==0?u+" \u2022 ":""
r=i.R(p.x)
o=B.e.p(p.y,2)
u=A.c(u+p.e+" ("+p.r+") \u2014 "+r+" @ "+o+"%",j,j,j,j,B.aD.fC(B.cY),j,j,j)
r=i.R(p.db)
o=i.R(p.fx)
n=B.e.p(p.fr,0)
m=i.R(p.dy)
l=p.go
l=l!=null?" \u2022 Renews in "+A.k(l)+"d":""
s.push(new A.c6(t,u,A.c("P&I: "+r+"/mo \u2022 Line 8710 Interest: "+o+" ("+n+"% traced) \u2022 Principal: "+m+l,j,j,j,j,B.et.fC(B.cY),j,j,j),A.H(A.a([A.au(j,j,j,B.eK,j,j,new C.dcg(k,p),j,j,j,"Edit Loan",j),A.au(j,j,j,B.eb,j,j,new C.dch(k,p,i),j,j,j,"Delete Loan",j)],x),B.m,B.i,B.L,0,j),j,!0,j,j,j,j,B.Z,!0,j,j,j,!1,j,j,j,!1,j,j,j,j,j,j,j,j,!0,j,j))}B.c.q(h,s)}}return A.ax(new A.M(B.a8,A.A(h,B.x,B.i,B.j,0,B.l),j),j,j,j,G.TJ,j)}}
var z=a.updateTypes(["a8(a8,jG)","x(jG)","b1<~>()","m(jG)","u(jG,jG)","u(vk,vk)","x(kI)","c6(kI)","dP(jG)","u?(jG)","u(u,jG)","a8(jG)","x(vk)","c6(vk)","P<m,ay>(jG)","c6(jG)","Ev(P<m,@>)","x(hd)"])
C.bhy.prototype={
$1(d){return y.G.a(d).Q},
$S:13}
C.bhz.prototype={
$1(d){return this.b2J(y.G.a(d))},
b2J(d){var x=0,w=A.i(y.W),v,u=2,t=[],s=this,r,q,p
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.f5(d.a),$async$$1)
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
$S:349}
C.bhA.prototype={
$2(d,e){var x,w=y.S
w.a(d)
w.a(e)
x=B.b.aA(d.c,e.c)
return x!==0?x:B.b.aA(d.d,e.d)},
$S:z+4}
C.bhx.prototype={
$1(d){return A.bn(d)*12+A.cc(d)},
$S:2252}
C.bhu.prototype={
$0(){return A.J(y.s,y.i)},
$S:2253}
C.bhv.prototype={
$2(d,e){var x,w,v,u,t,s,r=this
A.a9(d)
y.A.a(e)
x=r.a
w=J.ad(e)
v=w.h(e,x)
if(v==null)return
w=w.gdE(e)
u=w.cp(w,new C.bhr(x)).br(0,new C.bhs(),y.i).dH(0)
t=u.length===0?0:B.c.ep(u,new C.bht())/u.length
s=r.b.h(0,d)
x=s.a
w=r.d.h(0,x)
if(w==null)w="Property "+x
B.c.n(r.c,new C.vk(x,w,s.b,v,t))},
$S:2254}
C.bhr.prototype={
$1(d){var x=y.n.a(d).a,w=this.a
return x<w&&x>=w-3},
$S:2255}
C.bhs.prototype={
$1(d){return y.n.a(d).b},
$S:2256}
C.bht.prototype={
$2(d,e){return A.ak(d)+A.ak(e)},
$S:79}
C.bhw.prototype={
$2(d,e){var x=y.t
x.a(d)
return B.e.aA(x.a(e).gTm(),d.gTm())},
$S:z+5}
C.eDE.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bT(new C.eDD(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:7}
C.eDD.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="\u2022"
y.r.a(d)
y.D.a(e)
x=A.q(d).ax
w=A.q(d).ax.a===B.bi
v=j.b
u=y.p
t=A.H(A.a([D.b_B,B.M,A.a2(A.c("Qu\xe9bec Relev\xe9 31 (RL-31) & TAL Rent-Fixing Worksheet ("+v+")",i,i,i,i,i,i,i,i),1)],u),B.m,B.i,B.j,0,i)
s=A.bt(d,B.ba,y.bN).w
r=x.d
if(r==null)r=x.b
r=A.a([A.ab(i,D.dVO,B.E,i,i,new A.ai(r.E(w?0.25:0.45),i,i,A.a5(10),i,i,B.I),i,i,i,i,B.ao,i,i,i),B.R],u)
q=j.c
p=J.ad(q)
if(p.gai(q)){q=x.rx
r.push(new A.M(B.f9,A.c("No occupied Qu\xe9bec (CA-QC) dwellings found for Dec 31, or connect CoreApi to export XML/PDF RL-31 slips.",i,i,i,i,A.O(i,i,q==null?x.k3:q,i,i,i,i,i,i,i,i,12.5,i,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),i))}else for(q=p.gaq(q);q.A();){p=q.gG(q)
o=A.c(p.b+" \u2014 Dwelling #"+p.c,i,i,i,i,B.ax,i,i,i)
n=A.c("Dec 31 Tenants: "+p.d+" \u2022 "+p.e,i,i,i,i,i,i,i,i)
r.push(new A.c6(B.uB,o,n,A.be(i,i,A.c(p.f?"RL-31 Issued":"Ready",i,i,i,i,i,i,i,i),i,i,i,i,i,i,B.a0),i,!0,i,i,i,i,B.Z,!0,i,i,i,!1,i,i,i,!1,i,i,i,i,i,i,i,i,!0,i,i))}r.push(B.bu)
r.push(D.dx6)
r.push(B.R)
q=j.d
p=j.e
o=j.f
r.push(new A.b6(A.a([A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),q,i,i,i,i,i,2,D.bh5,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),p,i,i,i,i,i,2,D.biF,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.aK,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),o,i,i,i,i,i,2,D.bm1,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.W)
n=j.r
m=j.w
l=j.x
r.push(new A.b6(A.a([A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),n,i,i,i,i,i,2,D.blN,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),m,i,i,i,i,i,2,D.br3,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.w,!1,i,!0,B.k,i,A.Z(),l,i,i,i,i,i,2,D.bhO,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.z,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.W)
k=j.a
r.push(new A.dz(B.d5,i,i,A.bj(D.bbH,D.dL5,new C.eDA(k,q,d,j.y,o,n,m,l,p,e),i),i))
if(k.a!=null){q=B.ak.E(w?0.2:0.1)
p=A.a5(10)
o=A.b3(B.ak,1)
n=j.z
n=A.c("TAL Recommended Rent: "+n.R(k.a.c)+"/mo (+"+n.R(k.a.b)+"/mo \u2022 +"+B.e.p(k.a.d,2)+"%)",i,i,i,i,A.aD(B.cp),i,i,i)
m=k.a
B.c.q(r,A.a([B.H,A.ab(i,A.A(A.a([n,B.as,A.c(m.e+" Tenant response window: "+m.f+" days.",i,i,i,i,B.b3,i,i,i)],u),B.x,B.i,B.j,0,B.l),B.E,i,i,new A.ai(q,i,o,p,i,i,B.I),i,i,i,i,B.bf,i,i,i)],u))}r=A.bb(A.A(r,B.ae,B.i,B.L,0,B.l),i,B.o,i,i,i,B.T)
u=A.a([],u)
if(k.a!=null)u.push(A.aJ(B.i_,i,D.dxU,new C.eDB(k,v,j.z,d),i))
u.push(A.bO(B.bS,new C.eDC(d),i))
return A.aR(u,new A.aZ(new A.b9(0,720,0,s.a.b*0.82),r,i),i,i,t,i)},
$S:10}
C.eDA.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:n=A.bi(u.b.a.a)
if(n==null)n=0
if(n<=0){u.c.F(y.q).f.O(D.d_r)
x=1
break}t=A.bi(u.e.a.a)
if(t==null)t=0
s=A.bi(u.f.a.a)
if(s==null)s=0
r=A.bi(u.r.a.a)
if(r==null)r=0
q=A.bi(u.w.a.a)
if(q==null)q=0
p=A.aH(B.b.j(u.x.a.a),null)
if(p==null)p=1
x=3
return A.b(u.d.a2J(n,r,q,t,s,p),$async$$0)
case 3:o=e
if(u.c.e!=null)u.y.$1(new C.eDz(u.a,o))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.eDz.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eDB.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=""+v.b
t=v.c
s=v.a
r="AVIS DE MODIFICATION DU BAIL (Art. 1942 C.c.Q.)\nTax Year: "+u+"\nCurrent Rent: "+t.R(s.a.a)+"\nProposed New Monthly Rent: "+t.R(s.a.c)+" (+"+B.e.p(s.a.d,2)+"%)\n"+s.a.e
x=2
return A.b(A.d2(new A.d_(r)),$async$$0)
case 2:x=3
return A.b(A.h2(r,"Quebec_TAL_Art1942_Notice_"+u+".txt","text/plain;charset=utf-8","Qu\xe9bec TAL Art. 1942 C.c.Q. Lease Modification Notice ("+u+")",null),$async$$0)
case 3:u=v.d
if(u.e!=null)u.F(y.q).f.O(D.cZ_)
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.eDC.prototype={
$0(){A.X(this.a,!1).K(null,y.X)
return null},
$S:0}
C.ctF.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
C.ctG.prototype={
$0(){var x=this.a,w=this.b,v=J.ad(w)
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
C.ctH.prototype={
$0(){var x=this.a
x.dy="Could not load rent roll: "+A.k(this.b)
x.dx=!1},
$S:0}
C.ctX.prototype={
$0(){var x,w,v=null,u=this.a,t=A.ac(u,!0,y.w),s=A.ac(u,!0,y.J)
u=t==null
if(u)x=v
else x=t.hb(s==null?v:s.gd6())
if(x!==!0)return"CRA Form T776 Tax Bundler (#7)"
if(u)w=v
else{u=t.JA(s==null?v:s.gd6())
w=u}return(w==null?"CA":w)==="US"?"IRS Schedule E Tax Bundler (#7)":"CRA T776 & Schedule E Tax Bundler (#7)"},
$S:49}
C.ctY.prototype={
$0(){return A.an(this.a).U(0,"/payments/new",null)},
$S:0}
C.csg.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).f},
$S:z+0}
C.csh.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).r},
$S:z+0}
C.csi.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gajV()},
$S:z+0}
C.csm.prototype={
$2(d,e){var x
A.ak(d)
x=y.S.a(e).w
return d+(x>0?x:0)},
$S:z+0}
C.csn.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.am1(v.a,u.y,u.Q,null,u.at,u.f,u.w,u.b,u.c,u.r,u.a,u.d),$async$$0)
case 2:return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.cso.prototype={
$1(d){var x=this.a
return x.l(new C.csf(x))},
$S:3}
C.csf.prototype={
$0(){return this.a.db="All"},
$S:0}
C.csp.prototype={
$1(d){var x,w,v=null
y.U.a(d)
x=d.a
w=this.a
return A.cF(v,v,A.c(x+": $"+B.e.p(d.b,0),v,v,v,v,A.aD(v),v,v,v),v,new C.cse(w,d),w.db===x,v,v)},
$S:588}
C.cse.prototype={
$1(d){var x=this.a
return x.l(new C.csb(x,this.b))},
$S:3}
C.csb.prototype={
$0(){return this.a.db=this.b.a},
$S:0}
C.csq.prototype={
$1(d){return y.E.a(d).ax===this.a.db},
$S:z+6}
C.csr.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
y.E.a(d)
x=d.y
w=x>0
v=w?B.bM:B.d9
if(w){u=y.e.i("aG.T")
if(q.b){u=B.aG.h(0,u.a(300))
u.toString}else{u=B.aG.h(0,u.a(700))
u.toString}}else if(q.b){u=B.h3.h(0,y.f.i("aG.T").a(200))
u.toString}else{u=B.aw.h(0,y.e.i("aG.T").a(700))
u.toString}u=A.a0(v,u,p,p)
v=A.c(d.c+" \u2022 "+d.d+" \u2014 "+d.e,p,p,p,p,B.aD,p,p,p)
x=B.e.p(x,2)
t=d.ay
s=t.length===0
r=s?"None":t
r=A.c("Balance: $"+x+" \u2022 "+d.at+"d past due \u2022 Recommended: "+r,p,p,p,p,A.aD(p),p,p,p)
if(w)x=A.bj(B.lb,A.c(!s?t:"Serve Statutory Notice",p,p,p,p,p,p,p,p),new C.csd(q.a,q.c,d),p)
else x=p
return A.bx(!1,B.Z,!0,p,!0,p,p,p,!0,p,p,u,p,p,p,p,p,p,!1,p,p,p,p,p,r,p,v,p,p,x,p)},
$S:z+7}
C.csd.prototype={
$0(){return this.a.Z9(this.b,this.c)},
$S:0}
C.css.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
y.S.a(d)
x=d.w
w=x>0
v=(w?x:0)>0
if(v){u=h.b
t=u.id
u=t==null?u.fy:t
u=new A.cV(u.E(h.c?0.22:0.28),y.x)}else u=g
t=A.cj(A.c(d.c+" \u2022 "+d.d,g,g,g,g,B.ax,g,g,g),g)
s=A.cj(A.c(d.e,g,g,g,g,g,g,g,g),g)
r=A.cj(A.c("$"+B.e.p(d.f,0),g,g,g,g,A.aD(g),g,g,g),g)
q=A.cj(A.c("$"+B.e.p(d.r,0),g,g,g,g,A.aD(g),g,g,g),g)
p=B.e.p(d.gb_M(),0)
o=h.c
n=y.e
m=n.i("aG.T")
if(o){m=B.bF.h(0,m.a(300))
m.toString}else{m=B.bF.h(0,m.a(800))
m.toString}m=A.cj(A.c("-$"+p,g,g,g,g,A.aD(A.O(g,g,m,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.gajV(),0)
if(o){l=B.h3.h(0,y.f.i("aG.T").a(200))
l.toString}else{l=B.aw.h(0,n.i("aG.T").a(800))
l.toString}l=A.cj(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,l,g,g,g,g,g,g,g,g,g,g,g,B.a4,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.gqc(),0)
if(d.gqc()>0){k=n.i("aG.T")
if(o){k=B.bF.h(0,k.a(300))
k.toString}else{k=B.bF.h(0,k.a(900))
k.toString}}else{k=h.b
j=k.rx
k=j==null?k.k3:j}p=A.cj(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,k,g,g,g,g,g,g,g,g,g,g,g,d.gqc()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
k=B.e.p(d.gqd(),0)
if(d.gqd()>0){j=n.i("aG.T")
if(o){j=B.aG.h(0,j.a(300))
j.toString}else{j=B.aG.h(0,j.a(700))
j.toString}}else{j=h.b
i=j.rx
j=i==null?j.k3:i}k=A.cj(A.c("$"+k,g,g,g,g,A.aD(A.O(g,g,j,g,g,g,g,g,g,g,g,g,g,g,d.gqd()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
j=w?x:0
j=B.e.p(j-d.gqc()-d.gqd(),0)
i=w?x:0
if(i-d.gqc()-d.gqd()>0){n=n.i("aG.T")
if(o){o=B.aG.h(0,n.a(200))
o.toString}else{o=B.aG.h(0,n.a(900))
o.toString}}else{o=h.b
n=o.rx
o=n==null?o.k3:n}x=w?x:0
w=A.cj(A.c("$"+j,g,g,g,g,A.aD(A.O(g,g,o,g,g,g,g,g,g,g,g,g,g,g,x-d.gqc()-d.gqd()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
return A.mc(A.a([t,s,r,q,m,l,p,k,w,A.cj(v?A.bj(B.lb,D.dFW,new C.csc(h.a,h.d,d),g):D.ayB,g)],y.F),u,g,!1)},
$S:z+8}
C.csc.prototype={
$0(){return this.a.abd(this.b,this.c)},
$S:0}
C.cst.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gb_M()},
$S:z+0}
C.csj.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gqc()},
$S:z+0}
C.csk.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gqd()},
$S:z+0}
C.csl.prototype={
$2(d,e){var x
A.ak(d)
y.S.a(e)
x=e.w
x=x>0?x:0
return d+(x-e.gqc()-e.gqd())},
$S:z+0}
C.crT.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.crU.prototype={
$1(d){return y.S.a(d).c===this.a.f},
$S:z+1}
C.crV.prototype={
$1(d){return y.S.a(d).b},
$S:z+9}
C.csa.prototype={
$1(d){var x=this.a
return d.gaR()===x.y&&d.gb0()===x.z},
$S:2258}
C.cs2.prototype={
$2(d,e){A.ak(d)
y.S.a(e)
return d+(this.a?e.gajV():e.r)},
$S:z+0}
C.cs3.prototype={
$1(d){var x
y.o.a(d)
if(this.b.$1(d.x))x=this.a.f==null||J.cD(this.c,new C.crS(d))
else x=!1
return x},
$S:18}
C.crS.prototype={
$1(d){return y.S.a(d).c===this.a.r},
$S:z+1}
C.cs4.prototype={
$2(d,e){A.ak(d)
y.o.a(e)
return d+B.t.ao(e.y.bk(e.x).a,6e7)/60},
$S:90}
C.cs5.prototype={
$1(d){var x
y._.a(d)
if(this.b.$1(d.x))x=this.a.f==null||this.c.m(0,d.b)
else x=!1
return x},
$S:47}
C.cs6.prototype={
$2(d,e){return A.ak(d)+y._.a(e).r},
$S:134}
C.cs7.prototype={
$0(){var x=this
return x.a.btj(x.b,x.e,x.d,x.f,x.c,x.r,x.w)},
$S:0}
C.cs8.prototype={
$1(d){var x
A.aa(d)
if(d!=null){x=this.a
x.l(new C.crR(x,d))}},
$S:4}
C.crR.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cs9.prototype={
$1(d){var x
A.aa(d)
if(d!=null){x=this.a
x.l(new C.crQ(x,d))}},
$S:4}
C.crQ.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.crW.prototype={
$0(){var x=this.b,w=this.a
w.l(new C.crP(w,A.aV(A.bn(x),A.cc(x)-1,1,0,0,0,0)))},
$S:0}
C.crP.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bn(w)
x.z=A.cc(w)},
$S:0}
C.crX.prototype={
$0(){var x=this.a
x.l(new C.crO(x,this.b))},
$S:0}
C.crO.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bn(w)
x.z=A.cc(w)},
$S:0}
C.crY.prototype={
$1(d){var x=null
A.a9(d)
return A.bd(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.crZ.prototype={
$1(d){var x=this.a
x.l(new C.crN(x,A.K(d)))},
$S:8}
C.crN.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cs_.prototype={
$1(d){var x=this.a
return x.l(new C.crM(x,A.ak(d)))},
$S:66}
C.crM.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cs0.prototype={
$1(d){var x=this.a
return x.l(new C.crL(x,A.ak(d)))},
$S:66}
C.crL.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cs1.prototype={
$1(d){var x=this.a
return x.l(new C.crK(x,A.ak(d)))},
$S:66}
C.crK.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ctE.prototype={
$1(d){var x,w,v=null
y.r.a(d)
x=this.b
w=A.h8(x,M.OQ)
return A.aR(A.a([A.aI(!1,B.bS,v,v,!0,v,v,new C.ctB(d),v,v),A.aJ(B.jd,v,D.dVf,new C.ctC(this.c,x),v),A.aX(B.nU,v,D.dTN,new C.ctD(this.a,x,d),v)],y.p),new A.aZ(B.n2,w,v),v,v,D.dOq,v)},
$S:11}
C.ctB.prototype={
$0(){A.X(this.a,!1).K(null,y.X)
return null},
$S:0}
C.ctC.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.h2(v.b,"Owner_Distribution_Statement_"+A.bI("yyyy_MM",null).R(u)+".txt","text/plain;charset=utf-8","Owner Distribution Statement ("+A.bI("MMMM yyyy",null).R(u)+")",null),$async$$0)
case 2:return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.ctD.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.d2(new A.d_(u.b)),$async$$0)
case 3:t=u.c
if(t.e==null||u.a.c==null){x=1
break}A.X(t,!1).K(null,y.X)
u.a.c.F(y.q).f.O(D.d_X)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ct4.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Total Capitalized Cost Basis: $",a0="CRA Form T776 (Statement of Real Estate Rentals) Line-by-Line Tax Matrix ("
y.v.a(a2)
x=a2.b
w=f.b
v=e
if(w){if(!(x==null)){v=x.ax
v=v.gdE(v)
v=v.dH(v)}u=v}else{if(!(x==null)){v=x.at
v=v.gdE(v)
v=v.dH(v)}u=v}if(u==null)u=A.a([],y.cW)
B.c.b9(u,new C.csL())
t=B.c.b1(u,0,new C.csM(),y.i)
if(w)v="CRA Form T776 Tax Bundler"
else v=f.c&&!f.d?"IRS Schedule E Tax Bundler":"CRA Form T776 & Schedule E Tax Bundler"
s=A.q(a1).ok.r
v=A.c(v,e,e,e,e,s==null?e:s.aZ(B.K),e,e,e)
s=f.a
r=s.fr
q=A.a([],y.u)
for(p=A.bn(new A.W(Date.now(),0,!1)),o=y.c;p>=A.bn(new A.W(Date.now(),0,!1))-5;--p)q.push(new A.Q(p,A.c("Tax year "+p,e,e,e,e,B.et.fC(B.cY),e,e,e),B.S,e,o))
o=f.c
r=A.hj(e,e,e,e,!1,!1,q,new C.csN(s,o),e,e,r,y.s)
q=A.aJ(B.Yk,e,D.dI2,new C.csX(a1),e)
n=u.length===0&&s.fy==null?e:new C.csY(s,o,u,a1)
m=!o
l=y.p
n=A.a([v,r,q,A.aX(B.J4,e,A.c(m?"Export T776 CSV":"Export CPA CSV",e,e,e,e,e,e,e,e),n,e)],l)
if(s.fy!=null||u.length!==0)n.push(A.aJ(D.b46,e,A.c(m?"Export T776 JSON":"Export CPA JSON",e,e,e,e,e,e,e,e),new C.csZ(s,o,x,t,u,a1),e))
n.push(A.aX(D.bbB,e,D.dFT,new C.ct_(s,a1),e))
n.push(A.bj(B.a_Z,A.c(w?"CRA Audit Defense Dossier":"IRS Audit Defense Dossier",e,e,e,e,e,e,e,e),new C.ct0(s,w,a1),e))
n.push(A.bj(B.ud,D.dz9,new C.ct1(s,a1),e))
n.push(A.bj(D.b8I,A.c(w?"CapEx & CRA CCA Wizard":"CapEx & Depreciation Wizard ($2,500 Safe Harbor)",e,e,e,e,e,e,e,e),new C.ct2(s,a1),e))
v=s.k3
r=v?e:s.gbVG()
q=v?B.cE:B.uo
n.push(A.bj(q,A.c(v?"Uploading Receipt...":"Attach Receipt Photo ("+J.al(s.k2)+")",e,e,e,e,e,e,e,e),r,e))
v=f.d
if(v)B.c.q(n,A.a([A.aJ(D.b78,e,D.dnv,new C.ct3(a1),e),A.aJ(D.aZL,e,D.drp,new C.csO(a1),e),A.aJ(D.b0Z,e,A.c("Tax-Year Lock ("+s.fr+")",e,e,e,e,e,e,e,e),new C.csP(s,a1),e),A.aJ(B.qb,e,D.dp9,new C.csQ(s,a1),e)],l))
r=A.a7(B.O,n,B.Y,12,12)
q=f.e
n=q.d
if(n==null)n=q.b
k=f.f
n=n.E(k?0.25:0.45)
j=A.a0(B.y4,q.b,e,28)
i=s.ch
h=i.a
h=A.c(w?"CRA Capital Cost Allowance (CCA) Asset Schedule ("+h+")":"MACRS / CRA CCA Asset Depreciation Schedule ("+h+")",e,e,e,e,B.cp,e,e,e)
i=i.c
i=w?d+B.e.p(i,2)+" \u2022 Current Year CCA Deduction (T776 Line 9936): $"+B.e.p(s.ch.d,2)+" ("+s.ch.f.length+" assets)":d+B.e.p(i,2)+" \u2022 Current Year Deduction (Line 18 / 9936): $"+B.e.p(s.ch.d,2)+" \u2022 IRS Sec. 1.263(a)-1(f) De Minimis Safe Harbor (<= $2,500): $"+B.e.p(s.ch.e,2)+" ("+s.ch.f.length+" assets)"
n=A.a([r,B.U,A.ax(A.bx(!1,e,e,e,!0,e,e,e,!0,e,e,j,e,e,e,e,e,e,!1,e,e,e,e,e,A.c(i,e,e,e,e,A.aD(B.b3),e,e,e),e,h,e,e,A.aJ(B.YA,e,D.dtL,new C.csR(s,a1),e),e),e,n,e,e,e),B.U],l)
r=s.fy
if(r!=null&&r.Q.length!==0){if(w)j=a0+s.fr+")"
else{j=o&&!v
i=""+s.fr
j=j?"IRS Form 1040 Schedule E Line-by-Line Tax Matrix ("+i+")":"IRS Form 1040 Schedule E & CRA Form T776 Line-by-Line Tax Matrix ("+i+")"}j=A.c(j,e,e,e,e,B.bZ,e,e,e)
i=w?"Gross Rents":"Line 3 Rents"
r=A.be(e,e,A.c(i+": $"+B.e.p(r.e,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
i=w?"Total T776 Expenses":"Line 20 Expenses"
i=A.be(e,e,A.c(i+": $"+B.e.p(s.fy.f,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
if(s.fy.w>=0)h=B.ak.E(k?0.25:0.14)
else h=B.bV.E(k?0.25:0.14)
g=w?"Net Rental Income (Line 9946)":"Net Schedule E"
g=A.a7(B.aq,A.a([j,A.a7(B.O,A.a([r,i,A.be(e,h,A.c(g+": $"+B.e.p(s.fy.w,2),e,e,e,e,A.aD(B.r7),e,e,e),e,e,e,e,e,e,e)],l),B.V,6,8)],l),B.Y,8,12)
h=A.a([],y.C)
if(o)h.push(D.aEQ)
h.push(A.ePN(A.c(w?"Expense Category Description":"Schedule E Category Description",e,e,e,e,e,e,e,e),!1))
if(v)h.push(D.SL)
h.push(D.aFm)
h.push(D.aET)
r=s.fy.Q
j=A.D(r)
i=j.i("y<1,dP>")
r=A.t(new A.y(r,j.i("dP(1)").a(new C.csS(s,o,v,w)),i),i.i("T.E"))
B.c.q(n,A.a([A.ax(new A.M(B.a8,A.A(A.a([g,B.W,A.bb(A.o1(e,h,42,36,e,38,r,!0),e,B.o,e,e,e,B.ar)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}else if(w&&x!=null&&u.length!==0){r=A.c(a0+s.fr+")",e,e,e,e,B.bZ,e,e,e)
j=x.e
i=A.be(e,e,A.c("Gross Rents (Line 8299): $"+B.e.p(j,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
h=A.be(e,e,A.c("Total T776 Expenses: $"+B.e.p(t,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
j-=t
if(j>=0)g=B.ak.E(k?0.25:0.14)
else g=B.bV.E(k?0.25:0.14)
j=A.a7(B.aq,A.a([r,A.a7(B.O,A.a([i,h,A.be(e,g,A.c("Net Rental Income (Line 9946): $"+B.e.p(j,2),e,e,e,e,A.aD(B.r7),e,e,e),e,e,e,e,e,e,e)],l),B.V,6,8)],l),B.Y,8,12)
g=A.D(u)
h=g.i("y<1,dP>")
r=A.t(new A.y(u,g.i("dP(1)").a(new C.csT()),h),h.i("T.E"))
B.c.q(n,A.a([A.ax(new A.M(B.a8,A.A(A.a([j,B.W,A.bb(A.o1(e,D.chY,42,36,e,38,r,!0),e,B.o,e,e,e,B.ar)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}if(m)B.c.q(n,A.a([new A.et(new C.csU(s,q),e),B.U],l))
if(o&&s.go!=null){r=s.go
m=A.c("IRS 750-Hour Real Estate Professional (REP) & Material Participation Tracker ("+r.a+")",e,e,e,e,B.bZ,e,e,e)
if(r.at)r=B.ak.E(k?0.25:0.14)
else r=B.bB.E(k?0.25:0.18)
j=s.go
j=j.at?"750-Hr REP Qualified":B.e.p(j.e,1)+" / 750.0 hrs ("+B.e.p(s.go.y,1)+"%)"
j=A.a7(B.aq,A.a([m,A.be(e,r,A.c(j,e,e,e,e,A.aD(B.du),e,e,e),e,e,e,e,e,e,e)],l),B.V,8,12)
r=B.e.al(s.go.e/750,0,1)
B.c.q(n,A.a([A.ax(new A.M(B.a8,A.A(A.a([j,B.R,A.oe(e,A.a5(4),e,8,r),B.R,A.c("Rental Operations: "+B.e.p(s.go.f,1)+"h \u2022 Travel ("+B.e.p(s.go.ay,0)+" mi): "+B.e.p(s.go.r,1)+"h \u2022 50%+ Personal Services Test: "+B.e.p(s.go.x,1)+"% \u2022 Linked Work Orders: "+s.go.ch,e,e,e,e,A.aD(B.b3),e,e,e)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}if(v)r=x!=null||s.fy!=null
else r=!1
if(r){r=s.fr
m=s.fy
j=m==null
i=j?e:m.e
if(i==null)i=x==null?e:x.e
if(i==null)i=0
m=j?e:m.f
if(m==null){m=x==null
j=m?e:x.f
if(j==null)j=0
m=m?e:x.z
m=j+(m==null?0:m)}j=x==null?e:x.r
if(j==null)j=0
B.c.q(n,A.a([A.ax(new A.M(B.a8,A.ePy(j,i,m,s.ch.d,r),e),e,e,e,e,e),B.U],l))}r=f.r
r=r==null?e:r.b.fr
if(r!==!0)v=v&&o
else v=!0
if(v)v=x!=null||s.fy!=null
else v=!1
if(v){v=s.fr
r=s.fy
o=r==null
m=o?e:r.e
if(m==null)m=x==null?e:x.e
if(m==null)m=0
j=o?e:r.f
if(j==null){j=x==null
i=j?e:x.f
if(i==null)i=0
j=j?e:x.z
j=i+(j==null?0:j)}r=o?e:r.w
if(r==null){r=x==null
o=r?e:x.e
if(o==null)o=0
i=r?e:x.f
if(i==null)i=0
r=r?e:x.z
r=o-(i+(r==null?0:r))}o=x==null?e:x.ax
B.c.q(n,A.a([new A.a4c(v,m,j,r,o==null?B.qA:o,e),B.U],l))}if(a2.a!==B.xn)n.push(B.bN)
else if(x==null)n.push(D.axr)
else if(u.length===0)n.push(A.ax(A.bx(!1,e,e,e,!0,e,e,e,!0,e,e,K.zm,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,A.c("No deductible expenses, supplies or mileage recorded for "+s.fr+".",e,e,e,e,e,e,e,e),e,e,e,e),e,e,e,e,e))
else{v=A.D(u)
v=A.t(new A.y(u,v.i("w(1)").a(new C.csV()),v.i("y<1,w>")),y.l)
v.push(B.aR)
r=x.y
r=A.c(w?"Total CRA Form T776 Deductible ("+B.e.p(r*1.60934,1)+" km Line 9281 included)":"Total deductible ("+B.e.p(r,1)+" mi @ $"+B.e.p(x.d,2)+"/mi included)",e,e,e,e,B.ax,e,e,e)
o=B.e.p(t,2)
if(k){w=B.h3.h(0,y.f.i("aG.T").a(200))
w.toString}else{w=B.aw.h(0,y.e.i("aG.T").a(800))
w.toString}v.push(A.bx(!1,e,e,e,!0,e,e,e,!0,e,e,e,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,r,e,e,A.c("$"+o,e,e,e,e,A.aD(A.O(e,e,w,e,e,e,e,e,e,e,e,18,e,e,B.K,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e))
n.push(A.ax(new A.M(B.a8,A.A(v,B.m,B.i,B.j,0,B.l),e),e,e,e,e,e))}if(J.bW(s.k2)){w=A.c("Synced Expense Receipt Vault ("+J.al(s.k2)+" in CoreApi /api/Media)",e,e,e,e,B.bZ,e,e,e)
v=J.kv(s.k2,8)
r=v.$ti
o=r.i("y<T.E,dl>")
v=A.t(new A.y(v,r.i("dl(T.E)").a(new C.csW(s,a1,q)),o),o.i("T.E"))
B.c.q(n,A.a([B.U,A.ax(new A.M(B.a8,A.A(A.a([w,B.H,A.a7(B.O,v,B.V,12,12)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e)],l))}return A.bb(new A.cl(A.A(n,B.x,B.i,B.j,0,B.l),1480,e,e),e,B.o,B.aH,e,e,B.T)},
$S:2259}
C.csL.prototype={
$2(d,e){var x=y.U
return B.b.aA(x.a(d).a,x.a(e).a)},
$S:288}
C.csM.prototype={
$2(d,e){return A.ak(d)+y.U.a(e).b},
$S:388}
C.csN.prototype={
$1(d){var x,w,v,u
A.aa(d)
if(d==null)return
x=this.a
w=this.b
x.l(new C.csI(x,d,w))
v=y.as
x.d.aB7(d).c7(new C.csJ(x),v)
if(w){u=$.dT().a
A.a9p(u,d).c7(new C.csK(x),v)
A.XW(u,!0,d).c7(new C.csC(x),v)}},
$S:4}
C.csI.prototype={
$0(){var x=this.a,w=this.b
x.fr=w
x.fx=A.a9o(45,null,w)
if(!this.c)x.go=x.fy=null},
$S:0}
C.csJ.prototype={
$1(d){var x
y.a.a(d)
x=this.a
if(x.c!=null)x.l(new C.csy(x,d))},
$S:2260}
C.csy.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.csK.prototype={
$1(d){var x
y.M.a(d)
x=this.a
if(x.c!=null)x.l(new C.csx(x,d))},
$S:2261}
C.csx.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.csC.prototype={
$1(d){var x
y.Q.a(d)
x=this.a
if(x.c!=null)x.l(new C.csw(x,d))},
$S:2262}
C.csw.prototype={
$0(){return this.a.go=this.b},
$S:0}
C.csX.prototype={
$0(){return A.an(this.a).U(0,"/property-profitability",null)},
$S:0}
C.csY.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:j=!u.b
if(j){t=u.a
s=t.fy
r="CRA T776 Line,Category Description,Transactions,AmountCAD\n"
if(s!=null&&s.Q.length!==0){for(s=s.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.a1)(s),++p){o=s[p]
n=t.YF(o.b)
r+='"'+n+'","'+A.bK(o.c,'"','""')+'",'+o.e+","+B.e.p(o.d,2)+"\n"}t=r}else{for(t=u.c,s=t.length,p=0;p<t.length;t.length===s||(0,A.a1)(t),++p){m=t[p]
r+='"'+A.bK(m.a,'"','""')+'","CRA Form T776",1,'+B.e.p(m.b,2)+"\n"}t=r}l=t.charCodeAt(0)==0?t:t}else{t=u.a.fy
l=t!=null&&t.as.length!==0?t.as:new C.csH(u.c).$0()}x=3
return A.b(A.d2(new A.d_(l)),$async$$0)
case 3:t=u.a.fr
k=j?"01_CRA_Form_T776_Summary_"+t+".csv":"01_IRS_Schedule_E_Summary_"+t+".csv"
t=""+t
x=4
return A.b(A.h2(l,k,"text/csv;charset=utf-8",j?"CRA Form T776 Summary ("+t+")":"Schedule E CPA CSV ("+t+")",null),$async$$0)
case 4:t=u.d
if(t.e==null){x=1
break}t=t.F(y.q).f
t.O(A.aK(null,null,null,null,null,B.k,null,A.c(j?"CRA Form T776 CPA CSV exported & copied to clipboard":"Schedule E CPA CSV package exported & copied to clipboard",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.csH.prototype={
$0(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0,u="TaxLine,Amount\n";v<x.length;x.length===w||(0,A.a1)(x),++v){t=x[v]
u+='"'+t.a+'",'+B.e.p(t.b,2)+"\n"}return u.charCodeAt(0)==0?u:u},
$S:49}
C.csZ.prototype={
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
s.push(A.aw(["craT776Line",e.YF(j.b),"description",j.c,"transactions",j.e,"amountCad",j.d],m,l))}else for(o=u.e,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.a1)(o),++k){i=o[k]
s.push(A.aw(["craT776Line",i.a,"amountCad",i.b],m,l))}h=A.a0e(A.aw(["jurisdiction","CA-CRA","form","CRA Form T776 \u2014 Statement of Real Estate Rentals","currency","CAD","taxYear",t,"grossRentalIncome",r,"totalT776Expenses",q,"ccaClaimLine9936",p.d,"netRentalIncomeLine9946",d,"t776Lines",s],y.N,y.K),null,"  ")}else{h=d==null?null:d.at
if(h==null)h="{}"}x=3
return A.b(A.d2(new A.d_(h)),$async$$0)
case 3:e=e.fr
g=f?"CRA_Form_T776_Bundle_"+e+".json":"IRS_Schedule_E_Bundle_"+e+".json"
e=""+e
x=4
return A.b(A.h2(h,g,"application/json;charset=utf-8",f?"CRA Form T776 JSON Bundle ("+e+")":"Schedule E CPA JSON Bundle ("+e+")",null),$async$$0)
case 4:e=u.f
if(e.e==null){x=1
break}e=e.F(y.q).f
e.O(A.aK(null,null,null,null,null,B.k,null,A.c(f?"CRA Form T776 CPA JSON bundle downloaded & copied to clipboard":"Schedule E CPA JSON bundle downloaded & copied to clipboard",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ct_.prototype={
$0(){return this.a.WP(this.b)},
$S:0}
C.ct0.prototype={
$0(){var x,w=this.b?"CA":"US",v=this.c,u=A.an(v),t=this.a
if(u!=null)u.cm("/audit-defense-dossier?year="+t.fr+"&country="+w,y.X)
else{x=y.H
A.X(v,!1).cm(A.eR(new C.csG(t,w),null,x),x)}},
$S:0}
C.csG.prototype={
$1(d){y.r.a(d)
return A.and(this.b,this.a.fr)},
$S:448}
C.ct1.prototype={
$0(){return this.a.acp(this.b)},
$S:0}
C.ct2.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=v.b
x=2
return A.b(A.aO(null,null,!0,null,new C.csF(),t,null,!0,!0,y.P),$async$$0)
case 2:s=e
if(s!=null&&t.e!=null){t=t.F(y.q).f
u=J.n(s,"assetName")
t.O(A.aK(null,null,null,null,null,B.k,null,A.c('Promoted CapEx Asset "'+A.k(u==null?"":u)+'" & updated Depreciation Schedule!',null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
v.a.FN()}return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.csF.prototype={
$1(d){y.r.a(d)
return B.F2},
$S:449}
C.ct3.prototype={
$0(){return A.alZ(this.a,null)},
$S:0}
C.csO.prototype={
$0(){return A.a2p(this.a,null)},
$S:0}
C.csP.prototype={
$0(){return A.am_(this.b,null,this.a.fr)},
$S:0}
C.csQ.prototype={
$0(){return C.aQJ(this.b,this.a.fr)},
$S:0}
C.csR.prototype={
$0(){var x=0,w=A.i(y.H),v=this
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aO(null,null,!0,null,new C.csE(),v.b,null,!0,!0,y.P),$async$$0)
case 2:if(e!=null)v.a.FN()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.csE.prototype={
$1(d){y.r.a(d)
return B.F2},
$S:449}
C.csS.prototype={
$1(d){var x,w,v=this,u=null
y.bZ.a(d)
x=A.a([],y.F)
if(v.b)x.push(A.cj(A.c("Line "+d.b,u,u,u,u,B.ax,u,u,u),u))
x.push(A.cj(A.c(d.c,u,u,u,u,u,u,u,u),u))
if(v.c){w=v.a.YF(d.b)
x.push(A.cj(A.c(w,u,u,u,u,A.O(u,u,u,u,u,u,u,u,u,u,u,u,u,u,v.d?B.K:B.b7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))}x.push(A.cj(A.c(""+d.e,u,u,u,u,A.aD(u),u,u,u),u))
x.push(A.cj(A.c("$"+B.e.p(d.d,2),u,u,u,u,A.aD(B.aD),u,u,u),u))
return A.mc(x,u,u,!1)},
$S:2263}
C.csT.prototype={
$1(d){var x=null
y.U.a(d)
return A.mc(A.a([A.cj(A.c(d.a,x,x,x,x,B.ax,x,x,x),x),A.cj(A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.aD),x,x,x),x)],y.F),x,x,!1)},
$S:2264}
C.csU.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.r.a(d)
x=null
try{x=A.ac(d,!0,y.bF)}catch(w){}v=x
v=v==null?r:v.e
if(v==null)v=B.jg
u=this.a
v=J.ao(v,new C.csB(u))
t=A.t(v,v.$ti.i("r.E"))
s=B.c.b1(t,0,new C.csD(),y.i)
v=A.a0(B.fc,this.b.b,r,28)
u=A.c("CRA Active Management Hours & Rental Operations Log ("+u.fr+")",r,r,r,r,B.OL,r,r,r)
return A.ax(A.bx(!1,r,r,r,!0,r,r,r,!0,r,r,v,r,r,r,r,r,r,!1,r,r,r,r,r,A.c("Logged Self-Performed Operations & Management Time: "+B.e.p(s,1)+" hrs across "+t.length+" session(s) \u2022 Supports CRA Form T776 rental operations vs. business income documentation.",r,r,r,r,A.aD(B.b3),r,r,r),r,u,r,r,r,r),r,r,r,r,r)},
$S:314}
C.csB.prototype={
$1(d){y.o.a(d)
return!d.e&&d.x.gaR()===this.a.fr},
$S:18}
C.csD.prototype={
$2(d,e){var x
A.ak(d)
y.o.a(e)
x=B.t.ao(e.y.bk(e.x).a,1e6)
return d+(x>0?x/3600:0)},
$S:90}
C.csV.prototype={
$1(d){var x=null
y.U.a(d)
return A.bx(!1,x,!0,x,!0,x,x,x,!0,x,x,B.JD,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.aD,x,x,x),x,x,A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.bZ),x,x,x),x)},
$S:2265}
C.csW.prototype={
$1(d){var x,w,v,u=null
y.k.a(d)
x=d.a
w=A.rf(x,u)
x=A.c4(!1,u,!0,A.aU(A.zX(new C.csz(this.c),B.dX,u,x,w,u),95,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.csA(this.a,this.b,w,d),u,u,u,u,u,u,u)
v=d.x
return A.aU(A.ax(A.A(A.a([x,new A.M(B.l3,A.c(v.length!==0?v:d.f,1,B.a2,u,u,B.aN,u,u,u),u)],y.p),B.ae,B.i,B.j,0,B.l),B.bR,u,u,u,u),u,150)},
$S:2266}
C.csA.prototype={
$0(){var x=this,w=x.d,v=w.x
v=v.length!==0?v:w.f
A.lj(x.b,x.c,null,!1,0,w.a,null,new C.csv(x.a),"Expense Receipt",v)},
$S:0}
C.csv.prototype={
$2(d,e){var x=0,w=A.i(y.H),v=this,u
var $async$$2=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u=v.a
if(u.c!=null)u.l(new C.csu())
return A.f(null,w)}})
return A.h($async$$2,w)},
$S:112}
C.csu.prototype={
$0(){},
$S:0}
C.csz.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=this.a
w=x.RG
if(w==null)w=x.k2
v=x.rx
return A.ab(u,A.a0(B.eo,v==null?x.k3:v,u,u),B.E,w,u,u,u,u,u,u,u,u,u,u)},
$S:161}
C.ctU.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.ctV.prototype={
$0(){var x,w,v=this.a
v.k3=!1
w=this.b
if(w.length!==0){w=A.t(w,y.k)
x=w
J.fj(x,v.k2)
v.k2=x}},
$S:0}
C.ctW.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.ctd.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cte.prototype={
$1(d){return y.S.a(d).c===this.a},
$S:z+1}
C.ctf.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).x},
$S:z+0}
C.ctq.prototype={
$2(d,e){return A.at(d)+y.S.a(e).y},
$S:z+10}
C.ctz.prototype={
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
C.cts.prototype={
$1(d){return y.S.a(d).a>0},
$S:z+1}
C.ctt.prototype={
$1(d){return y.t.a(d).gaj_()},
$S:z+12}
C.ctu.prototype={
$1(d){y.S.a(d)
return d.y===0||B.b.m(d.e.toLowerCase(),"vacant")},
$S:z+1}
C.ctv.prototype={
$1(d){y.S.a(d)
return d.c+" "+d.d},
$S:z+3}
C.ctw.prototype={
$0(){return A.an(this.a).U(0,"/inspections",null)},
$S:0}
C.ctx.prototype={
$1(d){var x,w,v,u,t,s=null
y.c9.a(d)
x=this.a
w=x.id
if(w==null)w=x.fy
w=w.E(this.b?0.3:0.45)
v=A.a0(B.bM,x.fy,s,32)
u=B.e.p(d.x,1)
t=x.k1
x=A.c("CoreApi Leak Sentinel ("+d.y+"): "+d.c+" \u2014 "+d.e+" (+"+u+"%)",s,s,s,s,A.O(s,s,t==null?x.go:t,s,s,s,s,s,s,s,s,s,s,s,B.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
return A.ax(A.bx(!1,s,s,s,!0,s,s,s,!0,s,s,v,s,s,s,s,s,s,!1,s,s,s,s,s,A.c("Current Bill: $"+B.e.p(d.r,2)+" vs. Trailing Avg: $"+B.e.p(d.w,2)+" \u2022 "+d.Q,s,s,s,s,A.aD(s),s,s,s),s,x,s,s,A.bj(D.ZH,D.dGE,new C.ctc(d,this.c),s),s),s,w,s,B.bT,s)},
$S:2267}
C.ctc.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.b
r=r>0?r:null
x=3
return A.b(new A.lZ(new A.aq()).CG(new A.lY(0,r,s.d,null,null,null,null,1,s.y+" (+"+B.e.p(s.x,1)+"%, Bill $"+B.e.p(s.r,2)+" vs Avg $"+B.e.p(s.w,2)+"). "+s.Q,null,null,null,null,"EMERGENCY Utility Spike / Leak Investigation: "+s.e)),$async$$0)
case 3:t=e
r=u.b
if(r.e==null){x=1
break}r=r.F(y.q).f
s=s.c
r.O(A.aK(null,null,null,null,null,B.k,null,A.c(t!=null?"Dispatched Emergency Leak Inspection Work Order #"+t.a+" for "+s+"!":"Queued Emergency Leak Inspection Work Order for "+s+".",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.cty.prototype={
$0(){return A.an(this.a).U(0,"/work-orders/new",null)},
$S:0}
C.ctg.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null
y.t.a(d)
x=d.gaj_()?B.IH:B.d9
if(d.gaj_()){w=this.a
v=y.e.i("aG.T")
if(w){v=B.aG.h(0,v.a(300))
v.toString}else{v=B.aG.h(0,v.a(700))
v.toString}u=v
v=w
w=u}else{w=this.a
if(w){v=B.h3.h(0,y.f.i("aG.T").a(200))
v.toString}else{v=B.aw.h(0,y.e.i("aG.T").a(700))
v.toString}u=v
v=w
w=u}w=A.a0(x,w,o,o)
x=A.c(d.b+"  -  "+d.c,o,o,o,o,o,o,o,o)
t=d.e
s=t>0
t=s?"Recent avg: $"+B.e.p(t,2):"No prior months to compare"
t=A.c(t,o,o,o,o,A.aD(o),o,o,o)
r=A.a([A.c("$"+B.e.p(d.d,2),o,o,o,o,A.aD(B.ax),o,o,o)],y.p)
if(s){s=d.gTm()>=0?"+":""
q=B.e.p(d.gTm(),1)
if(d.gaj_()){p=y.e.i("aG.T")
if(v){v=B.aG.h(0,p.a(300))
v.toString}else{v=B.aG.h(0,p.a(700))
v.toString}}else if(v){v=B.h3.h(0,y.f.i("aG.T").a(200))
v.toString}else{v=B.aw.h(0,y.e.i("aG.T").a(700))
v.toString}r.push(A.c(s+q+"%",o,o,o,o,A.aD(A.O(o,o,v,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o))}return A.bx(!1,o,o,o,!0,o,o,o,!0,o,o,w,o,o,o,o,o,o,!1,o,o,o,o,o,t,o,x,o,o,A.A(r,B.d8,B.c6,B.j,0,B.l),o)},
$S:z+13}
C.cth.prototype={
$1(d){var x=null
A.a9(d)
return A.bd(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cti.prototype={
$1(d){var x=this.a
return x.l(new C.ctb(x,A.K(d)))},
$S:8}
C.ctb.prototype={
$0(){var x=this.a
x.k4=this.b
x.ax=null},
$S:0}
C.ctj.prototype={
$1(d){var x
A.K(d)
if(d!=null){x=this.a
x.l(new C.cta(x,d))}},
$S:8}
C.cta.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.ctk.prototype={
$1(d){return this.a.l(new C.ct9())},
$S:2}
C.ct9.prototype={
$0(){},
$S:0}
C.ctl.prototype={
$1(d){var x
A.K(d)
if(d!=null){x=this.a
x.l(new C.ct8(x,d))}},
$S:8}
C.ct8.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.ctm.prototype={
$1(d){var x
A.dM(d)
if(d!=null){x=this.a
x.l(new C.ct7(x,d))}},
$S:400}
C.ct7.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.ctn.prototype={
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
o=A.D(p)
n=o.i("y<1,P<m,ay>>")
p=A.t(new A.y(p,o.i("P<m,ay>(1)").a(new C.ct5(u.e,u.f,u.r,u.w)),n),n.i("T.E"))
x=3
return A.b(t.d.bXR(r,q,!0,l,u.c,p,s),$async$$0)
case 3:m=e
s=u.x
if(s.e==null){x=1
break}t.l(new C.ct6(t,m))
s=s.F(y.q).f
s.O(A.aK(null,null,null,null,null,B.k,null,A.c(m!=null?"Committed "+t.as+" RUBS Split to SQL Property #"+A.k(l)+": Allocable $"+B.e.p(m.as,2)+" (Owner Common: $"+B.e.p(m.Q,2)+") across "+m.CW.length+" units!":"Saved RUBS Split calculation locally.",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ct5.prototype={
$1(d){var x,w,v,u=this
y.S.a(d)
x=u.a.$1(d)
w=u.b>0?d.y:1
v=u.c>0?d.x:1
return A.aw(["unitId",d.a,"unitNumber",d.d,"tenantName",d.e,"occupantCount",w,"squareFootage",v,"sharePct",A.ez(B.e.p(x*100,2)),"allocatedAmount",A.ez(B.e.p(u.d*x,2))],y.N,y.K)},
$S:z+14}
C.ct6.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cto.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=u.b,s=t.length,r=u.c,q=u.d,p=u.a,o=u.e,n=0,m=0
case 3:if(!(m<t.length)){x=5
break}l=t[m]
k=l.a
if(k<=0){x=4
break}j=r.$1(l)
i=$.e0()
h=p.as
g=l.d
x=6
return A.b(i.b7F("Your monthly "+h+" RUBS utility share for "+l.c+" ("+g+") is $"+B.e.p(q*j,2)+" ("+B.e.p(j*100,1)+"% of $"+B.e.p(q,2)+" allocable; Master Bill: $"+B.e.p(o,2)+", Owner Common Area Deduction: "+B.e.p(p.at,0)+"%, Mode: "+p.Q+").",l.e,!1,"Monthly "+h+" RUBS Statement ("+g+")",k),$async$$0)
case 6:++n
case 4:t.length===s||(0,A.a1)(t),++m
x=3
break
case 5:t=u.f
if(t.e==null){x=1
break}t.F(y.q).f.O(A.aK(null,null,null,null,null,B.k,null,A.c("Dispatched "+p.as+" RUBS Statements to "+n+" resident portal(s)!",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ctp.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.j(function(d,a0){if(d===1)return A.e(a0,w)
for(;;)switch(x){case 0:for(t=u.c,s=t.length,r=u.b,q=u.f,p=u.e,o=u.a,n=u.d,m=0,l="Property,PropertyID,UnitID,Unit,Tenant,UtilityType,SqFt,Occupants,SplitMode,MasterBillCAD,OwnerCommonPct,AllocableCAD,SharePct,AllocatedShareCAD\n";m<t.length;t.length===s||(0,A.a1)(t),++m){k=t[m]
j=n.$1(k)
i=A.bK(k.c,'"','""')
h=o.a
h=A.k(h==null?"":h)
g=k.a
g=A.k(g>0?g:"")
f=A.bK(k.d,'"','""')
l+='"'+i+'",'+h+","+g+',"'+f+'","'+A.bK(k.e,'"','""')+'","'+r.as+'",'+B.e.p(k.x,0)+","+k.y+',"'+r.Q+'",'+B.e.p(q,2)+","+B.e.p(r.at,1)+"%,"+B.e.p(p,2)+","+B.e.p(j*100,1)+"%,"+B.e.p(p*j,2)+"\n"}e=l.charCodeAt(0)==0?l:l
x=3
return A.b(A.d2(new A.d_(e)),$async$$0)
case 3:t=r.as
s=A.bc("[^A-Za-z0-9]+",!0,!1)
x=4
return A.b(A.h2(e,"RUBS_"+A.bK(t,s,"_")+"_Schedule.csv","text/csv;charset=utf-8","RUBS "+r.as+" Allocation Schedule",null),$async$$0)
case 4:t=u.r
if(t.e==null){x=1
break}t.F(y.q).f.O(D.cYX)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ctr.prototype={
$1(d){var x,w,v,u,t=null
y.S.a(d)
x=this.a.$1(d)
w=A.c(d.d+" ("+d.e+")",t,t,t,t,B.aD,t,t,t)
v=d.x
v=v>0?B.e.p(v,0)+" sq ft":"sq ft n/a"
v=A.c(v+" | "+d.y+" occupant(s) | "+B.e.p(x*100,1)+"% of allocable",t,t,t,t,A.aD(t),t,t,t)
u=this.c>0?"$"+B.e.p(this.b*x,2):" - "
return A.bx(!1,t,!0,t,!0,t,t,t,!0,t,t,t,t,t,t,t,t,t,!1,t,t,t,t,t,v,t,w,t,t,A.c(u,t,t,t,t,A.aD(B.bZ),t,t,t),t)},
$S:z+15}
C.crJ.prototype={
$2(d,e){var x,w,v=this,u=null
y.g.a(e)
if(e.a===B.fr)return B.bN
x=e.c
if(x!=null)return new A.fp("Unable to load accounts",u,x,new C.crG(v.a),"Retry",u)
w=e.b
if(w==null)w=A.a([],y.ay)
x=J.ad(w)
if(x.gai(w))return new A.dp(B.hH,"No Accounts Found","No portfolio financial accounts were returned.","Refresh",new C.crH(v.a),u)
return new A.cl(A.ye(u,B.o,D.cXy,new C.crI(v.a,w,v.b),x.gH(w),B.a8,u,!1),1480,u,u)},
$S:2268}
C.crG.prototype={
$0(){var x=this.a
return x.l(new C.crF(x))},
$S:0}
C.crF.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tP())},
$S:0}
C.crH.prototype={
$0(){var x=this.a
return x.l(new C.crE(x))},
$S:0}
C.crE.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tP())},
$S:0}
C.crI.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
y.r.a(d)
x=J.n(this.b,A.at(e))
w=this.c
v=A.a0(B.Hj,w.b,q,q)
u=x.b
if(u==null)u="Unknown Account"
t=y.p
u=A.H(A.a([v,B.M,A.a2(A.c(u,1,B.a2,q,q,A.q(d).ok.w,q,q,q),1)],t),B.m,B.i,B.j,0,q)
v=x.c
if(v==null)v="No description"
s=w.rx
r=this.a
return A.ax(new A.M(B.a8,A.A(A.a([u,B.R,A.c(v,q,q,q,q,A.O(q,q,s==null?w.k3:s,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.dM,B.aR,A.H(A.a([r.aod("Properties",B.t.t(x.r)),r.aod("Users",B.t.t(x.e)),r.aod("Contacts",B.t.t(x.f))],t),B.m,B.aU,B.j,0,q)],t),B.x,B.i,B.j,0,B.l),q),q,q,q,q,q)},
$S:43}
C.ctA.prototype={
$2(d,e){var x=B.dY.bs(e)
this.a.Co(0,A.TO(d,x.length,x,0))},
$S:124}
C.ctT.prototype={
$1(d){return new A.bT(new C.ctS(this.a,this.b,A.q(y.r.a(d)).ax,this.c),null)},
$S:7}
C.ctS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
y.r.a(d)
y.D.a(e)
x=n.b
w=y.p
v=A.H(A.a([D.b2_,B.M,new A.cN(1,B.aQ,A.c("QuickBooks General Journal Hub ("+x.fr+")",m,m,m,m,m,m,m,m),m)],w),B.m,B.i,B.j,0,m)
u=n.a
t=A.cZ(B.Z,m,!0,m,m,m,new C.ctM(u,e),m,m,D.dC6,u.b,m)
s=A.cZ(B.Z,m,!0,m,m,m,new C.ctN(u,e),m,m,D.dP0,u.a,m)
r=u.c
q=r?m:new C.ctO(u,x,e)
t=A.a([D.dsL,B.H,t,s,B.R,A.dh(A.aX(D.b4C,m,A.c(r?"Building QuickBooks General Journal...":"Generate QuickBooks .IIF & .CSV Journal",m,m,m,m,m,m,m,m),q,m),m,m)],w)
s=u.d
if(s!=null){s=A.k(J.n(s,"fileName"))
r=u.d
r.toString
r=A.k(J.n(r,"entryCount"))
q=u.d
q.toString
q=A.c("File: "+s+" \u2022 "+r+" entries \u2022 Total: $"+A.k(J.n(q,"totalAmount")),m,m,m,m,A.aD(B.ax),m,m,m)
r=n.c
s=r.RG
if(s==null)s=r.k2
p=A.a5(8)
o=r.to
if(o==null){o=r.I
r=o==null?r.k3:o}else r=o
r=A.b3(r,1)
o=u.d
o.toString
o=J.n(o,"iifContent")
B.c.q(t,A.a([B.bu,q,B.R,A.ab(m,A.bb(A.h8(J.p(o==null?"":o),B.wb),m,B.o,m,m,m,B.T),B.E,m,m,new A.ai(s,m,r,p,m,m,B.I),m,220,m,m,B.b0,m,m,1/0)],w))}t=A.bb(A.A(t,B.x,B.i,B.L,0,B.l),m,B.o,m,m,m,B.T)
s=A.a([A.aI(!1,B.bS,m,m,!0,m,m,new C.ctP(d),m,m)],w)
if(u.d!=null){r=n.d
B.c.q(s,A.a([A.aJ(B.i_,m,N.ao2,new C.ctQ(u,x,d,r),m),A.aX(E.Yg,m,D.dhZ,new C.ctR(u,x,d,r),m)],w))}return A.aR(s,new A.aZ(B.lS,t,m),m,m,v,m)},
$S:10}
C.ctM.prototype={
$1(d){return this.b.$1(new C.ctL(this.a,d))},
$S:12}
C.ctL.prototype={
$0(){return this.a.b=this.b!==!1},
$S:0}
C.ctN.prototype={
$1(d){return this.b.$1(new C.ctK(this.a,d))},
$S:12}
C.ctK.prototype={
$0(){return this.a.a=this.b!==!1},
$S:0}
C.ctO.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=v.c
s=v.a
t.$1(new C.ctI(s))
u=v.b.fr
r=t
q=C
p=s
x=2
return A.b(C.bmV(s.b,s.a,u),$async$$0)
case 2:r.$1(new q.ctJ(p,e))
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.ctI.prototype={
$0(){return this.a.c=!0},
$S:0}
C.ctJ.prototype={
$0(){var x=this.a
x.c=!1
x.d=this.b},
$S:0}
C.ctP.prototype={
$0(){A.X(this.a,!1).K(null,y.X)
return null},
$S:0}
C.ctQ.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.d
r.toString
r=J.n(r,"csvContent")
t=J.p(r==null?"":r)
x=3
return A.b(A.d2(new A.d_(t)),$async$$0)
case 3:s=s.d
s.toString
s=J.n(s,"fileName")
s=J.p(s==null?"QuickBooks_Journal_"+u.b.fr:s)
r=A.bc("\\.(iif|csv)$",!1,!1)
x=4
return A.b(A.h2(t,A.bK(s,r,"")+".csv","text/csv;charset=utf-8","QuickBooks General Journal ("+u.b.fr+")",null),$async$$0)
case 4:if(u.c.e==null||u.d.e==null){x=1
break}u.d.F(y.q).f.O(D.d0q)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.ctR.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.a
p=q.d
p.toString
p=J.n(p,"iifContent")
t=J.p(p==null?"":p)
x=3
return A.b(A.d2(new A.d_(t)),$async$$0)
case 3:q=q.d
q.toString
q=J.n(q,"fileName")
s=J.p(q==null?"QuickBooks_Journal_"+u.b.fr+".iif":q)
r=B.b.cP(s.toLowerCase(),".iif")?s:s+".iif"
x=4
return A.b(A.h2(t,r,"text/plain;charset=utf-8","QuickBooks Desktop .IIF Journal ("+u.b.fr+")",null),$async$$0)
case 4:q=u.c
if(q.e==null){x=1
break}A.X(q,!1).K(null,y.X)
q=u.d
if(q.e==null){x=1
break}q.F(y.q).f.O(D.cZ4)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.dbZ.prototype={
$0(){return this.a.f=!0},
$S:0}
C.dc_.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.dcd.prototype={
$0(){return this.a.r=!0},
$S:0}
C.dce.prototype={
$0(){return this.a.r=!1},
$S:0}
C.dcc.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bT(new C.dcb(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:7}
C.dcb.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
y.r.a(d)
y.D.a(e)
x=k.c
w=A.c(x==null?"Add Canadian Mortgage / HELOC Loan":"Edit Loan \u2014 "+x.e,j,j,j,j,j,j,j,j)
v=y.p
u=A.a([],v)
t=k.d
s=J.ad(t)
if(s.gb2(t)){r=k.a
q=s.aE(t,new C.dc4(r))?r.a:s.gS(t).a
s=s.br(t,new C.dc5(),y.c)
s=A.t(s,s.$ti.i("T.E"))
u.push(A.aQ(B.uD,q,!0,!0,s,j,new C.dc6(r,e),j,y.s))}u.push(B.W)
s=k.e
r=k.a
u.push(new A.b6(A.a([A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),s,j,j,j,j,j,2,D.bhX,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.aQ(D.bjH,r.b,!0,!0,D.cl2,j,new C.dc7(r,e),j,y.N)],v),480,12,12,j,j))
u.push(B.W)
q=k.f
p=k.r
o=k.w
u.push(new A.b6(A.a([A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),q,j,j,j,j,j,2,D.bhK,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),p,j,j,j,j,j,2,D.bfs,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),o,j,j,j,j,j,2,D.biW,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.aK,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j)],v),500,12,12,j,j))
u.push(B.W)
n=k.x
m=k.y
u.push(new A.b6(A.a([A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),n,j,j,j,j,j,2,D.bmw,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),m,j,j,j,j,j,2,D.bm7,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j)],v),480,12,12,j,j))
u.push(B.W)
l=k.z
u.push(new A.b6(A.a([A.Y(j,B.w,!1,j,!0,B.k,j,A.Z(),l,j,j,j,j,j,2,D.bpC,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.z,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.aJ(D.aZx,j,A.c("Renewal: "+A.bI("yyyy-MM-dd",j).R(r.c),j,j,j,j,A.aD(j),j,j,j),new C.dc8(r,d,e),j)],v),480,12,12,j,j))
u=A.aU(A.bb(A.A(u,B.m,B.i,B.L,0,B.l),j,B.o,j,j,j,B.T),j,17976931348623157e292)
return A.aR(A.a([A.aI(!1,B.a7,j,j,!0,j,j,new C.dc9(d),j,j),A.bO(D.dJw,new C.dca(r,k.b,s,q,p,t,x,o,n,m,l,d),j)],v),new A.aZ(B.kN,u,j),j,j,w,j)},
$S:10}
C.dc4.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:38}
C.dc5.prototype={
$1(d){var x,w,v=null
y.L.a(d)
x=d.a
w=d.x
return A.bd(A.c(w==null?"Property #"+x:w,v,B.a2,v,v,v,v,v,v),x,y.s)},
$S:2269}
C.dc6.prototype={
$1(d){A.aa(d)
if(d!=null)this.b.$1(new C.dc3(this.a,d))},
$S:4}
C.dc3.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dc7.prototype={
$1(d){A.K(d)
if(d!=null)this.b.$1(new C.dc2(this.a,d))},
$S:8}
C.dc2.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dc8.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c
x=2
return A.b(A.dI(v.b,A.aV(2024,1,1,0,0,0,0),null,t,A.aV(2040,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null)v.c.$1(new C.dc1(u,s))
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
C.dc1.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dc9.prototype={
$0(){A.X(this.a,!1).K(!1,y.y)
return null},
$S:0}
C.dca.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:h=B.b.j(u.c.a.a)
g=A.bi(u.d.a.a)
if(g==null)g=0
t=A.bi(u.e.a.a)
s=u.a
r=s.a
if(r==null||r<=0||h.length===0||g<=0||t==null){u.b.c.F(y.q).f.O(D.d0U)
x=1
break}q=A.aF(J.ao(u.f,new C.dc0(r)),y.L)
p=u.r
o=p==null
n=o?null:p.a
if(n==null)n=0
p=o?null:p.b
if(p==null)p=""
o=q==null?null:q.x
if(o==null)o=""
m=s.b
l=A.aH(B.b.j(u.w.a.a),null)
if(l==null)l=300
s=s.c.ad().a7()
k=A.bi(u.x.a.a)
if(k==null)k=0
j=A.bi(u.y.a.a)
if(j==null)j=0
i=A.bi(u.z.a.a)
x=3
return A.b(u.b.d.a5L(C.eSG("","SemiAnnualCanadian",g,null,i==null?0:i,n,t,h,null,m,s,0,0,0,0,0,0,100,1,"Monthly",r,o,k,j,l,p,"Healthy",!0)),$async$$0)
case 3:s=u.Q
if(s.e!=null)A.X(s,!1).K(!0,y.y)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
C.dc0.prototype={
$1(d){return y.L.a(d).a===this.a},
$S:38}
C.dbY.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.H(A.a([A.a0(B.bM,A.q(d).ax.fy,u,u),B.M,D.aPE],x),B.m,B.i,B.j,0,u)
v=this.a
v=A.c('Remove "'+v.e+'" ('+this.b.R(v.x)+") from the Canadian Mortgage & HELOC Ledger?",u,u,u,u,u,u,u,u)
return A.aR(A.a([A.aI(!1,B.a7,u,u,!0,u,u,new C.dbW(d),u,u),A.aX(B.eb,u,D.dvy,new C.dbX(d),A.cR(A.q(d).ax.fy,A.q(d).ax.go,u,u,u,u))],x),new A.aZ(B.eR,v,u),u,u,w,u)},
$S:11}
C.dbW.prototype={
$0(){A.X(this.a,!1).K(!1,y.y)
return null},
$S:0}
C.dbX.prototype={
$0(){A.X(this.a,!1).K(!0,y.y)
return null},
$S:0}
C.dcf.prototype={
$0(){return this.a.bHZ()},
$S:0}
C.dcg.prototype={
$0(){return this.a.Gl(this.b)},
$S:0}
C.dch.prototype={
$0(){return this.a.LX(this.b,this.c)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"fqW","fbB",16)
x(C,"frt","fd3",17)
var v
w(v=C.ae5.prototype,"gabu","FN",2)
w(v,"gbVG","PA",2)
w(C.afC.prototype,"gbJV","Zz",2)})();(function inheritance(){var x=a.inheritMany
x(A.ay,[C.Ev,C.a71,C.bdu,C.jG,C.vk])
x(A.iv,[C.bhy,C.bhz,C.bhx,C.bhr,C.bhs,C.eDE,C.cso,C.csp,C.cse,C.csq,C.csr,C.css,C.crT,C.crU,C.crV,C.csa,C.cs3,C.crS,C.cs5,C.cs8,C.cs9,C.crY,C.crZ,C.cs_,C.cs0,C.cs1,C.ctE,C.csN,C.csJ,C.csK,C.csC,C.csG,C.csF,C.csE,C.csS,C.csT,C.csU,C.csB,C.csV,C.csW,C.csz,C.ctd,C.cte,C.ctz,C.cts,C.ctt,C.ctu,C.ctv,C.ctx,C.ctg,C.cth,C.cti,C.ctj,C.ctk,C.ctl,C.ctm,C.ct5,C.ctr,C.ctT,C.ctM,C.ctN,C.dcc,C.dc4,C.dc5,C.dc6,C.dc7,C.dc0,C.dbY])
x(A.qW,[C.bhA,C.bhv,C.bht,C.bhw,C.eDD,C.csg,C.csh,C.csi,C.csm,C.cst,C.csj,C.csk,C.csl,C.cs2,C.cs4,C.cs6,C.ct4,C.csL,C.csM,C.csD,C.csv,C.ctf,C.ctq,C.crJ,C.crI,C.ctA,C.ctS,C.dcb])
x(A.ma,[C.bhu,C.eDA,C.eDz,C.eDB,C.eDC,C.ctF,C.ctG,C.ctH,C.ctX,C.ctY,C.csn,C.csf,C.csb,C.csd,C.csc,C.cs7,C.crR,C.crQ,C.crW,C.crP,C.crX,C.crO,C.crN,C.crM,C.crL,C.crK,C.ctB,C.ctC,C.ctD,C.csI,C.csy,C.csx,C.csw,C.csX,C.csY,C.csH,C.csZ,C.ct_,C.ct0,C.ct1,C.ct2,C.ct3,C.csO,C.csP,C.csQ,C.csR,C.csA,C.csu,C.ctU,C.ctV,C.ctW,C.ctw,C.ctc,C.cty,C.ctb,C.cta,C.ct9,C.ct8,C.ct7,C.ctn,C.ct6,C.cto,C.ctp,C.crG,C.crF,C.crH,C.crE,C.ctL,C.ctK,C.ctO,C.ctI,C.ctJ,C.ctP,C.ctQ,C.ctR,C.dbZ,C.dc_,C.dcd,C.dce,C.dc3,C.dc2,C.dc8,C.dc1,C.dc9,C.dca,C.dbW,C.dbX,C.dcf,C.dcg,C.dch])
x(A.aB,[C.DM,C.WD])
x(A.a_,[C.ae5,C.afC])})()
A.pC(b.typeUniverse,JSON.parse('{"DM":{"aB":[],"w":[],"G":[]},"ae5":{"a_":["DM"],"a_.T":"DM"},"WD":{"aB":[],"w":[],"G":[]},"afC":{"a_":["WD"],"a_.T":"WD"}}'))
var y=(function rtii(){var x=A.b2
return{a:x("Hs"),g:x("dn<V<kT>>"),v:x("dn<KP?>"),B:x("D5"),r:x("a4"),aE:x("dP"),O:x("Q<m>"),h:x("Q<a8>"),c:x("Q<u>"),k:x("kX"),_:x("hd"),d:x("DG"),bd:x("fb<V<kT>>"),a4:x("fb<KP?>"),b:x("b1<V<kT>>"),ay:x("a3<kT>"),bc:x("a3<vS>"),F:x("a3<Ae>"),C:x("a3<cX>"),I:x("a3<Q<m>>"),u:x("a3<Q<u>>"),Y:x("a3<kX>"),b_:x("a3<b1<ay?>>"),cW:x("a3<aW<m,a8>>"),cR:x("a3<P<m,ay>>"),Z:x("a3<jG>"),T:x("a3<m>"),ah:x("a3<vk>"),p:x("a3<w>"),b6:x("V<kX>"),R:x("V<jG>"),j:x("V<@>"),U:x("aW<m,a8>"),cn:x("aW<u,m>"),n:x("aW<u,a8>"),P:x("P<m,@>"),bC:x("P<@,@>"),A:x("P<u,a8>"),f:x("wy"),e:x("jo"),bN:x("nw"),m:x("Ev"),ab:x("a71"),as:x("da"),K:x("ay"),L:x("fL"),ck:x("lP"),S:x("jG"),bZ:x("Qy"),E:x("kI"),N:x("m"),o:x("f4"),aK:x("lV"),G:x("dm"),t:x("vk"),c9:x("RM"),aN:x("ZZ"),aa:x("eL<u>"),l:x("w"),x:x("cV<az?>"),q:x("nf"),y:x("x"),i:x("a8"),z:x("@"),s:x("u"),bf:x("a4v?"),Q:x("OO?"),V:x("P<m,@>?"),bL:x("Ev?"),X:x("ay?"),J:x("lP?"),M:x("Fi?"),w:x("BT?"),d4:x("YO?"),bF:x("lV?"),W:x("le?"),a3:x("u?"),H:x("~"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.atx=new A.b9(0,240,0,1/0)
D.atC=new A.b9(190,260,0,1/0)
D.b0L=new A.z(B.yb,null,null,null,null)
D.dyL=new A.d("Could not load the tax report from the server.",null,null,null,null,null,null,null,null,null,null)
D.bw4=new A.c6(D.b0L,D.dyL,null,null,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.axr=new A.df(null,null,null,null,null,D.bw4,null)
D.dH0=new A.d("Paid in Full",null,null,null,null,null,null,null,null,null,null)
D.ayB=new A.eM(null,D.dH0,null,null,null,null,null,B.a0,null,null,null)
D.dP5=new A.d("CRA T776 Line",null,null,null,null,null,null,null,null,null,null)
D.SL=new A.cX(D.dP5,!1)
D.dqk=new A.d("IRS Line",null,null,null,null,null,null,null,null,null,null)
D.aEQ=new A.cX(D.dqk,!1)
D.dFX=new A.d("Deductible $",null,null,null,null,null,null,null,null,null,null)
D.aET=new A.cX(D.dFX,!0)
D.dzr=new A.d("Tx Count",null,null,null,null,null,null,null,null,null,null)
D.aFm=new A.cX(D.dzr,!0)
D.aFW=new A.kW(28,1.5,null,null,null,null,null)
D.dPU=new A.d("All properties",null,null,null,null,null,null,null,null,null,null)
D.aKM=new A.Q(null,D.dPU,B.S,null,y.O)
D.dRN=new A.d("Delete Mortgage / HELOC?",null,null,null,null,null,null,null,null,null,null)
D.aPE=new A.bF(1,B.an,D.dRN,null)
D.aY5=new A.U(983717,"MaterialIcons",null,!1)
D.aXa=new A.U(63526,"MaterialIcons",null,!1)
D.aYW=new A.z(D.aXa,null,null,null,null)
D.aZx=new A.z(B.IN,16,null,null,null)
D.aZL=new A.z(B.nQ,18,null,null,null)
D.b_B=new A.z(B.k6,null,B.aB,null,null)
D.b0Z=new A.z(B.pI,18,null,null,null)
D.b2_=new A.z(B.y4,null,B.ak,null,null)
D.b46=new A.z(B.Xq,null,null,null,null)
D.b4C=new A.z(B.VI,18,null,null,null)
D.b5K=new A.z(B.nO,20,null,null,null)
D.ZH=new A.z(B.Xb,18,null,null,null)
D.b6d=new A.z(B.tR,18,null,null,null)
D.b78=new A.z(B.HZ,18,null,null,null)
D.b8I=new A.z(B.HH,null,null,null,null)
D.bbB=new A.z(B.Xs,null,null,null,null)
D.bbH=new A.z(B.nB,16,null,null,null)
D.bfs=new A.B(null,null,null,"Interest Rate (%) *",null,null,null,null,null,null,"e.g. 4.49",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bh5=new A.B(null,null,null,"Current Monthly Rent ($)",null,null,null,null,null,null,"1450.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhK=new A.B(null,null,null,"Current Balance ($ CAD) *",null,null,null,null,null,null,"e.g. 420,000",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhO=new A.B(null,null,null,"Major CapEx Repairs ($)",null,null,null,null,null,null,"3500.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhX=new A.B(null,null,null,"Lender *",null,null,null,null,null,null,"e.g. RBC Royal Bank, TD, First National",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.biF=new A.B(null,null,null,"Units in Building",null,null,null,null,null,null,"4",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.biW=new A.B(null,null,null,"Amort. Months",null,null,null,null,null,null,"e.g. 264",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.biZ=new A.B(null,null,null,"Master bill",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bjH=new A.B(null,null,null,"Facility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.blN=new A.B(null,null,null,"School Tax \u0394 ($)",null,null,null,null,null,null,"65.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bm1=new A.B(null,null,null,"Municipal Tax \u0394 ($)",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bm7=new A.B(null,null,null,"Rental-Traced Use ($)",null,null,null,"Portion deductible on Line 8710",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmw=new A.B(null,null,null,"Cash-Out Refi Slice ($)",null,null,null,"CRA Folio S3-F6-C1 tracing",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpC=new A.B(null,null,null,"Financing Fees ($)",null,null,null,"ITA s.20(1)(e) 20%/yr over 5 yrs",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.br3=new A.B(null,null,null,"Insurance Premium \u0394 ($)",null,null,null,null,null,null,"180.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bsF=new A.B(null,null,null,"Utility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.btJ=new A.B(null,null,null,"Property Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dxF=new A.d("Water/Sewer",null,null,null,null,null,null,null,null,null,null)
D.aJ0=new A.Q("Water/Sewer",D.dxF,B.S,null,y.O)
D.aJS=new A.Q("Natural Gas",B.ao9,B.S,null,y.O)
D.cgZ=x([D.aJ0,D.aJS,I.FY,E.Tm],y.I)
D.dvm=new A.d("Deductible CAD",null,null,null,null,null,null,null,null,null,null)
D.aE7=new A.cX(D.dvm,!0)
D.chY=x([D.SL,D.aE7],y.C)
D.dvc=new A.d("Property / Unit",null,null,null,null,null,null,null,null,null,null)
D.aFp=new A.cX(D.dvc,!1)
D.dB3=new A.d("Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aEi=new A.cX(D.dB3,!0)
D.dpL=new A.d("Lease Rent",null,null,null,null,null,null,null,null,null,null)
D.aFv=new A.cX(D.dpL,!0)
D.dCa=new A.d("Loss-to-Lease",null,null,null,null,null,null,null,null,null,null)
D.aEp=new A.cX(D.dCa,!0)
D.djG=new A.d("Paid (est.)",null,null,null,null,null,null,null,null,null,null)
D.aF1=new A.cX(D.djG,!0)
D.dWv=new A.d("0\u201330d Late",null,null,null,null,null,null,null,null,null,null)
D.aFk=new A.cX(D.dWv,!0)
D.dqM=new A.d("31\u201360d Late",null,null,null,null,null,null,null,null,null,null)
D.aEq=new A.cX(D.dqM,!0)
D.dJ1=new A.d("60+d Late",null,null,null,null,null,null,null,null,null,null)
D.aEK=new A.cX(D.dJ1,!0)
D.cie=x([D.aFp,B.SV,D.aEi,D.aFv,D.aEp,D.aF1,D.aFk,D.aEq,D.aEK,B.lY],y.C)
D.dpt=new A.d("By Occupant Headcount",null,null,null,null,null,null,null,null,null,null)
D.aKe=new A.Q("By Occupant Headcount",D.dpt,B.S,null,y.O)
D.dU_=new A.d("By Square Footage",null,null,null,null,null,null,null,null,null,null)
D.aH3=new A.Q("By Square Footage",D.dU_,B.S,null,y.O)
D.aKA=new A.Q("Equal Split (Per Unit)",H.aoQ,B.S,null,y.O)
D.dk7=new A.d("50/50 Hybrid",null,null,null,null,null,null,null,null,null,null)
D.aGR=new A.Q("50/50 Hybrid (SqFt + Occupants)",D.dk7,B.S,null,y.O)
D.cki=x([D.aKe,D.aH3,D.aKA,D.aGR],y.I)
D.dfT=new A.d("0% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aHJ=new A.Q(0,D.dfT,B.S,null,y.h)
D.dbn=new A.d("5% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKo=new A.Q(5,D.dbn,B.S,null,y.h)
D.dOl=new A.d("10% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKv=new A.Q(10,D.dOl,B.S,null,y.h)
D.dUW=new A.d("15% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aIS=new A.Q(15,D.dUW,B.S,null,y.h)
D.ckC=x([D.aHJ,D.aKo,D.aKv,D.aIS],A.b2("a3<Q<a8>>"))
D.di7=new A.d("Fixed (Semi-Annual s.6)",null,null,null,null,null,null,null,null,null,null)
D.aHe=new A.Q("FixedMortgage",D.di7,B.S,null,y.O)
D.dM4=new A.d("Variable Mortgage",null,null,null,null,null,null,null,null,null,null)
D.aGf=new A.Q("VariableMortgage",D.dM4,B.S,null,y.O)
D.dWt=new A.d("HELOC (Interest-Only)",null,null,null,null,null,null,null,null,null,null)
D.aKS=new A.Q("HELOC",D.dWt,B.S,null,y.O)
D.cl2=x([D.aHe,D.aGf,D.aKS],y.I)
D.a7U=x([],A.b2("a3<Ev>"))
D.cly=x([],y.Z)
D.cJQ=new C.WD(null)
D.ag2=new C.a71(0,0,0,0,0,D.a7U)
D.cLO=new A.M(B.c4,B.i4,null)
D.dCt=new A.d("No utility expenses recorded this month.",null,null,null,null,null,null,null,null,null,null)
D.cMf=new A.M(B.c4,D.dCt,null)
D.cN6=new A.EI(!0,null)
D.cPI=new L.BA(!0,null,null)
D.cXy=new A.v9(400,16,16,1,180)
D.dlT=new A.d("RUBS Utility Allocation Schedule CSV downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cYX=new A.bm(D.dlT,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dBP=new A.d("Downloaded & copied Art. 1942 C.c.Q. TAL Notice!",null,null,null,null,null,null,null,null,null,null)
D.cZ_=new A.bm(D.dBP,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dUp=new A.d("QuickBooks .IIF Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cZ4=new A.bm(D.dUp,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dU6=new A.d("Enter Current Monthly Rent (> $0) to compute the TAL rent adjustment.",null,null,null,null,null,null,null,null,null,null)
D.d_r=new A.bm(D.dU6,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dqj=new A.d("Please create or select a property before adding a mortgage or HELOC loan.",null,null,null,null,null,null,null,null,null,null)
D.d_D=new A.bm(D.dqj,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dqh=new A.d("Owner Distribution Packet copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.d_X=new A.bm(D.dqh,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dCN=new A.d("QuickBooks .CSV Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d0q=new A.bm(D.dCN,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dn8=new A.d("Please select a property and enter a lender name, positive balance, and interest rate.",null,null,null,null,null,null,null,null,null,null)
D.d0U=new A.bm(D.dn8,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.baM=new A.z(B.I6,null,null,null,null)
D.d30=new A.eZ("Owner Packet Generator (#6)",D.baM,null)
D.d31=new A.eZ("Accounts",B.zs,null)
D.b43=new A.z(B.yS,null,null,null,null)
D.d38=new A.eZ("QuickBooks Hub",D.b43,null)
D.d3l=new A.eZ("Utility Anomaly & RUBS (#8)",O.a_Q,null)
D.b0D=new A.z(B.yQ,null,null,null,null)
D.d3r=new A.eZ("Rent Roll & Aging (#5)",D.b0D,null)
D.d3v=new A.eZ("Payments Ledger",B.K5,null)
D.dbS=new A.d("Export Branded Owner Packet",null,null,null,null,null,null,null,null,null,null)
D.dcc=new A.d("Previous Month",null,null,null,null,null,null,null,null,null,null)
D.deK=new A.d("Financials, Rent Roll, Owner Packets & Tax Center",null,null,null,null,null,null,null,null,null,null)
D.dfk=new A.d("Apply Fee & Serve Pay/Quit",null,null,null,null,null,null,null,null,null,null)
D.dfX=new A.d("Export RUBS CSV",null,null,null,null,null,null,null,null,null,null)
D.dhE=new A.d("Notify Residents",null,null,null,null,null,null,null,null,null,null)
D.dhZ=new A.d("Download .IIF Journal",null,null,null,null,null,null,null,null,null,null)
D.dj9=new A.d("Utility Anomaly Monitor",null,B.bP,null,null,null,null,null,null,null,null)
D.dkL=new A.d("Commit RUBS Split to SQL",null,null,null,null,null,null,null,null,null,null)
D.dl9=new A.d("Current Month",null,null,null,null,null,null,null,null,null,null)
D.dnv=new A.d("GST/HST ITC Guardrail",null,null,null,null,null,null,null,null,null,null)
D.doD=new A.d("Arrears Aging Buckets & Legal Notice Triage",null,B.bZ,null,null,null,null,null,null,null,null)
D.dp9=new A.d("Qu\xe9bec RL-31 & TAL Grid",null,null,null,null,null,null,null,null,null,null)
D.drp=new A.d("ITA s. 45(2)/45(3) Elections",null,null,null,null,null,null,null,null,null,null)
D.drK=new A.d("All Buckets",null,null,null,null,null,null,null,null,null,null)
D.dsl=new A.d("Canadian Mortgage & HELOC Ledger (CRA Form T776 Line 8710)",null,B.bZ,null,null,null,null,null,null,null,null)
D.dsL=new A.d("Generate QuickBooks Desktop (.IIF) and (.CSV) General Journal entries from cloud operating expenses and tenant rent deposits.",null,B.bJ,null,null,null,null,null,null,null,null)
D.dtL=new A.d("Promote Asset",null,null,null,null,null,null,null,null,null,null)
D.dtQ=new A.d("Automated Late Fee Assessment & 1-Click Pay-or-Quit Notice Queue",null,B.bZ,null,null,null,null,null,null,null,null)
D.dvy=new A.d("Delete Loan",null,null,null,null,null,null,null,null,null,null)
D.dx6=new A.d("2. Tribunal administratif du logement (TAL) Rent-Fixing Grid & Art. 1942 C.c.Q. Notice",null,B.cp,null,null,null,null,null,null,null,null)
D.dxU=new A.d("Download Art. 1942 Notice",null,null,null,null,null,null,null,null,null,null)
D.dxZ=new A.d("Interactive Rent Roll & Delinquency Aging Matrix (0\u201330 / 31\u201360 / 60+ Days)",null,B.bP,null,null,null,null,null,null,null,null)
D.dz9=new A.d("QuickBooks .IIF / .CSV Journal Hub",null,null,null,null,null,null,null,null,null,null)
D.dC6=new A.d("Include Operating & CapEx Expenses (with HST/GST & 50% Meals Rules)",null,null,null,null,null,null,null,null,null,null)
D.dFO=new A.d("No occupied units for this property.",null,null,null,null,null,null,null,null,null,null)
D.dFT=new A.d("1-Click CPA Audit Defense .ZIP",null,null,null,null,null,null,null,null,null,null)
D.dFW=new A.d("Late Fee + Pay/Quit Notice",null,null,null,null,null,null,null,null,null,null)
D.dGC=new A.d("Add Mortgage / HELOC",null,null,null,null,null,null,null,null,null,null)
D.dGE=new A.d("1-Click Leak Work Order",null,null,null,null,null,null,null,null,null,null)
D.dI2=new A.d("Full ROI & tax analytics",null,null,null,null,null,null,null,null,null,null)
D.dJw=new A.d("Save Loan",null,null,null,null,null,null,null,null,null,null)
D.dL5=new A.d("Compute TAL Grid Adjustment",null,null,null,null,null,null,null,null,null,null)
D.dM1=new A.d("Dispatch inspection",null,null,null,null,null,null,null,null,null,null)
D.dME=new A.d("Automatically calculate Gross Collected Rent \u2212 Management Fee % \u2212 Field Tech Labor \u2212 Expenses = Net Owner Payout.",null,null,null,null,null,null,null,null,null,null)
D.dOq=new A.d("Owner Distribution Statement Ready",null,null,null,null,null,null,null,null,null,null)
D.dP0=new A.d("Include Tenant Rent Deposits (Debit Property Bank / Credit Rental Income)",null,null,null,null,null,null,null,null,null,null)
D.dPf=new A.d("Owner Fee & Holdback Controls",null,B.bP,null,null,null,null,null,null,null,null)
D.dQh=new A.d("RUBS Utility Splitter",null,B.bP,null,null,null,null,null,null,null,null)
D.dTN=new A.d("Copy Statement",null,null,null,null,null,null,null,null,null,null)
D.dV9=new A.d("Statement Period:",null,B.ax,null,null,null,null,null,null,null,null)
D.dVf=new A.d("Download .TXT",null,null,null,null,null,null,null,null,null,null)
D.dVB=new A.d("Verify Shutoffs",null,null,null,null,null,null,null,null,null,null)
D.dVO=new A.d("1. Revenu Qu\xe9bec Relev\xe9 31 (RL-31) \u2014 Solidarity Tax Credit Dwelling Slips\nMust be filed with Revenu Qu\xe9bec and delivered to every tenant on the lease as of December 31 by the last day of February.",null,B.b3,null,null,null,null,null,null,null,null)})()};
(a=>{a["utVbwm+82FzsvFjB3Uw9M2Mtids="]=a.current})($__dart_deferred_initializers__);