((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,C={
eV1(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){return new C.EE(i,a4,x,a0,k,d,m,t,f,j,e,a3,w,v,n,a1,a2,h,l,a6,r,s,u,o,g,a5)},
pa(d,e){var x
if(typeof d=="number")x=d
else{x=A.cl(A.k(d==null?"":d))
if(x==null)x=e}return x},
fe6(d){return C.eV2(y.P.a(d))},
eV2(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=J.ad(a8),a7=a6.h(a8,"id")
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
r=C.pa(r==null?a6.h(a8,"OriginalPrincipalCad"):r,0)
q=a6.h(a8,"currentBalanceCad")
q=C.pa(q==null?a6.h(a8,"CurrentBalanceCad"):q,0)
p=a6.h(a8,"interestRatePercent")
p=C.pa(p==null?a6.h(a8,"InterestRatePercent"):p,4.49)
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
j=C.pa(j==null?a6.h(a8,"RefinanceCashOutCad"):j,0)
i=a6.h(a8,"refinanceIncomeProducingTracedCad")
i=C.pa(i==null?a6.h(a8,"RefinanceIncomeProducingTracedCad"):i,0)
h=a6.h(a8,"financingFeesPaidCad")
h=C.pa(h==null?a6.h(a8,"FinancingFeesPaidCad"):h,0)
g=a6.h(a8,"linkedBankAccountId")
if(g==null)g=A.ap(a6.h(a8,"LinkedBankAccountId"))
g=g==null?null:J.fg(g)
f=a6.h(a8,"syncToCashFlowGuardian")
f=J.D(f==null?a6.h(a8,"SyncToCashFlowGuardian"):f,!1)
e=a6.h(a8,"monthlyPaymentCad")
e=C.pa(e==null?a6.h(a8,"MonthlyPaymentCad"):e,0)
d=a6.h(a8,"monthlyInterestPortionCad")
d=C.pa(d==null?a6.h(a8,"MonthlyInterestPortionCad"):d,0)
a0=a6.h(a8,"monthlyPrincipalPortionCad")
a0=C.pa(a0==null?a6.h(a8,"MonthlyPrincipalPortionCad"):a0,0)
a1=a6.h(a8,"overallLine8710DeductiblePercent")
a1=C.pa(a1==null?a6.h(a8,"OverallLine8710DeductiblePercent"):a1,100)
a2=a6.h(a8,"monthlyDeductibleInterestLine8710Cad")
a2=C.pa(a2==null?a6.h(a8,"MonthlyDeductibleInterestLine8710Cad"):a2,0)
a3=a6.h(a8,"monthlyIta201eFinancingFeeSliceCad")
a3=C.pa(a3==null?a6.h(a8,"MonthlyIta201eFinancingFeeSliceCad"):a3,0)
a4=a6.h(a8,"daysUntilRenewal")
if(a4==null)a4=A.ap(a6.h(a8,"DaysUntilRenewal"))
a4=a4==null?null:J.fg(a4)
a5=a6.h(a8,"renewalAlertSeverity")
a6=a5==null?a6.h(a8,"RenewalAlertSeverity"):a5
return C.eV1(t,o,q,a4,h,a7,p,u,g,s,k,a2,d,a3,e,a0,r,a1,l,m,w,v,j,i,n,x,J.p(a6==null?"Healthy":a6),!f)},
eV3(d){var x,w,v,u,t,s,r=J.ad(d),q=r.h(d,"loans")
if(q==null)q=r.h(d,"Loans")
x=r.h(d,"totalActiveLoans")
if(x==null)x=r.h(d,"TotalActiveLoans")
B.e.D(A.aj(x==null?0:x))
x=r.h(d,"totalMortgageBalanceCad")
x=C.pa(x==null?r.h(d,"TotalMortgageBalanceCad"):x,0)
w=r.h(d,"totalMonthlyDebtServiceCad")
w=C.pa(w==null?r.h(d,"TotalMonthlyDebtServiceCad"):w,0)
v=r.h(d,"totalMonthlyInterestCad")
C.pa(v==null?r.h(d,"TotalMonthlyInterestCad"):v,0)
v=r.h(d,"totalMonthlyPrincipalPaydownCad")
v=C.pa(v==null?r.h(d,"TotalMonthlyPrincipalPaydownCad"):v,0)
u=r.h(d,"totalMonthlyDeductibleLine8710Cad")
u=C.pa(u==null?r.h(d,"TotalMonthlyDeductibleLine8710Cad"):u,0)
t=r.h(d,"weightedAverageRatePercent")
t=C.pa(t==null?r.h(d,"WeightedAverageRatePercent"):t,0)
s=r.h(d,"upcomingRenewalsCount")
r=s==null?r.h(d,"UpcomingRenewalsCount"):s
B.e.D(A.aj(r==null?0:r))
if(y.j.b(q)){r=J.ba(q,y.P)
s=r.$ti
s=A.b4(r,s.i("EE(r.E)").a(C.ftG()),s.i("r.E"),y.m)
r=A.t(s,A.F(s).i("r.E"))}else r=D.a80
return new C.a7o(x,w,v,u,t,r)},
EE:function EE(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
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
a7o:function a7o(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.x=i},
be0:function be0(d){this.a=d},
avx(a1){var x=0,w=A.j(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$avx=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:e=new A.fe(new A.ar())
a0=J
x=3
return A.b(e.aC7(a1>0?a1:null),$async$avx)
case 3:d=a0.ao(a3,new C.bi5())
d=A.u_(d,80,d.$ti.i("r.E"))
u=A.t(d,A.F(d).i("r.E"))
d=A.C(u)
x=4
return A.b(A.d6(new A.y(u,d.i("b0<lh?>(1)").a(new C.bi6(e)),d.i("y<1,b0<lh?>>")),y.W),$async$avx)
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
B.c.n(s,new C.jJ(o,m,l,k,j,h,n,g,f,i))}B.c.b7(s,new C.bi7())
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$avx,w)},
ffB(d){var x,w=d.at
if(w==null)w=""
x=(d.y+" "+w+" "+d.z).toLowerCase()
if(B.b.m(x,"water")||B.b.m(x,"sewer"))return"Water & Sewer"
if(B.b.m(x,"gas"))return"Natural Gas"
if(B.b.m(x,"hydro")||B.b.m(x,"electric"))return"Electricity"
if(B.b.m(x,"trash")||B.b.m(x,"waste"))return"Waste"
return"Other Utilities"},
ffA(d){var x,w
y._.a(d)
x=d.at
if(x==null)x=""
w=(d.y+" "+x).toLowerCase()
return B.b.m(w,"util")||B.b.m(w,"water")||B.b.m(w,"hydro")||B.b.m(w,"electric")},
ffC(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=Date.now(),k=new C.bi4(),j=k.$1(new A.W(l,0,!1))
l=y.N
x=A.J(l,y.A)
w=y.cn
v=A.J(l,w)
for(l=J.ao(d,C.fue()),u=J.as(l.a),l=new A.fY(u,l.b,l.$ti.i("fY<1>"));l.A();){t=u.gG(u)
s=C.ffB(t)
r=t.b
q=""+r+"|"+s
v.k(0,q,new A.aW(r,s,w))
p=x.bu(0,q,new C.bi1())
r=t.x
o=k.$1(r)
n=J.ad(p)
r=n.h(p,k.$1(r))
if(r==null)r=0
n.k(p,o,r+t.r)}m=A.a([],y.ah)
x.bg(0,new C.bi2(j,v,m,e))
B.c.b7(m,new C.bi3())
return m},
jJ:function jJ(d,e,f,g,h,i,j,k,l,m){var _=this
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
vr:function vr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bi5:function bi5(){},
bi6:function bi6(d){this.a=d},
bi7:function bi7(){},
bi4:function bi4(){},
bi1:function bi1(){},
bi2:function bi2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhZ:function bhZ(d){this.a=d},
bi_:function bi_(){},
bi0:function bi0(){},
bi3:function bi3(){},
aRi(d,e){return C.fuX(d,e)},
fuX(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$aRi=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u={}
t=new A.Ak(new A.ar())
s=A.mr(2,null,"$")
x=3
return A.b(t.Up(null,e),$async$aRi)
case 3:r=g
q=$.aq()
u.a=null
if(d.e==null){x=1
break}x=4
return A.b(A.aN(null,null,!0,null,new C.eFV(u,e,r,new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),new A.E(B.N,q),t,s),d,null,!0,!0,y.H),$async$aRi)
case 4:case 1:return A.h(v,w)}})
return A.i($async$aRi,w)},
eFV:function eFV(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eFU:function eFU(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
eFR:function eFR(d,e,f,g,h,i,j,k,l,m){var _=this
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
eFQ:function eFQ(d,e){this.a=d
this.b=e},
eFS:function eFS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
eFT:function eFT(d){this.a=d},
fbH(){return new C.DV(null)},
DV:function DV(d){this.a=d},
aeu:function aeu(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cuw:function cuw(d){this.a=d},
cux:function cux(d,e){this.a=d
this.b=e},
cuy:function cuy(d,e){this.a=d
this.b=e},
cuO:function cuO(d){this.a=d},
cuP:function cuP(d){this.a=d},
ct7:function ct7(){},
ct8:function ct8(){},
ct9:function ct9(){},
ctd:function ctd(){},
cte:function cte(d,e){this.a=d
this.b=e},
ctf:function ctf(d){this.a=d},
ct6:function ct6(d){this.a=d},
ctg:function ctg(d){this.a=d},
ct5:function ct5(d,e){this.a=d
this.b=e},
ct2:function ct2(d,e){this.a=d
this.b=e},
cth:function cth(d){this.a=d},
cti:function cti(d,e,f){this.a=d
this.b=e
this.c=f},
ct4:function ct4(d,e,f){this.a=d
this.b=e
this.c=f},
ctj:function ctj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ct3:function ct3(d,e,f){this.a=d
this.b=e
this.c=f},
ctk:function ctk(){},
cta:function cta(){},
ctb:function ctb(){},
ctc:function ctc(){},
csK:function csK(){},
csL:function csL(d){this.a=d},
csM:function csM(){},
ct1:function ct1(d){this.a=d},
csU:function csU(d){this.a=d},
csV:function csV(d,e,f){this.a=d
this.b=e
this.c=f},
csJ:function csJ(d){this.a=d},
csW:function csW(){},
csX:function csX(d,e,f){this.a=d
this.b=e
this.c=f},
csY:function csY(){},
csZ:function csZ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ct_:function ct_(d){this.a=d},
csI:function csI(d,e){this.a=d
this.b=e},
ct0:function ct0(d){this.a=d},
csH:function csH(d,e){this.a=d
this.b=e},
csN:function csN(d,e){this.a=d
this.b=e},
csG:function csG(d,e){this.a=d
this.b=e},
csO:function csO(d,e){this.a=d
this.b=e},
csF:function csF(d,e){this.a=d
this.b=e},
csP:function csP(){},
csQ:function csQ(d){this.a=d},
csE:function csE(d,e){this.a=d
this.b=e},
csR:function csR(d){this.a=d},
csD:function csD(d,e){this.a=d
this.b=e},
csS:function csS(d){this.a=d},
csC:function csC(d,e){this.a=d
this.b=e},
csT:function csT(d){this.a=d},
csB:function csB(d,e){this.a=d
this.b=e},
cuv:function cuv(d,e,f){this.a=d
this.b=e
this.c=f},
cus:function cus(d){this.a=d},
cut:function cut(d,e){this.a=d
this.b=e},
cuu:function cuu(d,e,f){this.a=d
this.b=e
this.c=f},
ctW:function ctW(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
ctC:function ctC(){},
ctD:function ctD(){},
ctE:function ctE(d,e){this.a=d
this.b=e},
ctz:function ctz(d,e,f){this.a=d
this.b=e
this.c=f},
ctA:function ctA(d){this.a=d},
ctp:function ctp(d,e){this.a=d
this.b=e},
ctB:function ctB(d){this.a=d},
cto:function cto(d,e){this.a=d
this.b=e},
ctt:function ctt(d){this.a=d},
ctn:function ctn(d,e){this.a=d
this.b=e},
ctO:function ctO(d){this.a=d},
ctP:function ctP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cty:function cty(d){this.a=d},
ctQ:function ctQ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ctR:function ctR(d,e){this.a=d
this.b=e},
ctS:function ctS(d,e,f){this.a=d
this.b=e
this.c=f},
ctx:function ctx(d,e){this.a=d
this.b=e},
ctT:function ctT(d,e){this.a=d
this.b=e},
ctU:function ctU(d,e){this.a=d
this.b=e},
ctw:function ctw(){},
ctV:function ctV(d){this.a=d},
ctF:function ctF(d){this.a=d},
ctG:function ctG(d,e){this.a=d
this.b=e},
ctH:function ctH(d,e){this.a=d
this.b=e},
ctI:function ctI(d,e){this.a=d
this.b=e},
ctv:function ctv(){},
ctJ:function ctJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctK:function ctK(){},
ctL:function ctL(d,e){this.a=d
this.b=e},
cts:function cts(d){this.a=d},
ctu:function ctu(){},
ctM:function ctM(){},
ctN:function ctN(d,e,f){this.a=d
this.b=e
this.c=f},
ctr:function ctr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctm:function ctm(d){this.a=d},
ctl:function ctl(){},
ctq:function ctq(d){this.a=d},
cuL:function cuL(d){this.a=d},
cuM:function cuM(d,e){this.a=d
this.b=e},
cuN:function cuN(d){this.a=d},
cu4:function cu4(){},
cu5:function cu5(d){this.a=d},
cu6:function cu6(){},
cuh:function cuh(){},
cuq:function cuq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cuj:function cuj(){},
cuk:function cuk(){},
cul:function cul(){},
cum:function cum(){},
cun:function cun(d){this.a=d},
cuo:function cuo(d,e,f){this.a=d
this.b=e
this.c=f},
cu3:function cu3(d,e){this.a=d
this.b=e},
cup:function cup(d){this.a=d},
cu7:function cu7(d){this.a=d},
cu8:function cu8(){},
cu9:function cu9(d){this.a=d},
cu2:function cu2(d,e){this.a=d
this.b=e},
cua:function cua(d){this.a=d},
cu1:function cu1(d,e){this.a=d
this.b=e},
cub:function cub(d){this.a=d},
cu0:function cu0(){},
cuc:function cuc(d){this.a=d},
cu_:function cu_(d,e){this.a=d
this.b=e},
cud:function cud(d){this.a=d},
ctZ:function ctZ(d,e){this.a=d
this.b=e},
cue:function cue(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
ctX:function ctX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ctY:function ctY(d,e){this.a=d
this.b=e},
cuf:function cuf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cug:function cug(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cui:function cui(d,e,f){this.a=d
this.b=e
this.c=f},
csA:function csA(d,e){this.a=d
this.b=e},
csx:function csx(d){this.a=d},
csw:function csw(d){this.a=d},
csy:function csy(d){this.a=d},
csv:function csv(d){this.a=d},
csz:function csz(d,e,f){this.a=d
this.b=e
this.c=f},
cur:function cur(d){this.a=d},
cuK:function cuK(d,e,f){this.a=d
this.b=e
this.c=f},
cuJ:function cuJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cuD:function cuD(d,e){this.a=d
this.b=e},
cuC:function cuC(d,e){this.a=d
this.b=e},
cuE:function cuE(d,e){this.a=d
this.b=e},
cuB:function cuB(d,e){this.a=d
this.b=e},
cuF:function cuF(d,e,f){this.a=d
this.b=e
this.c=f},
cuz:function cuz(d){this.a=d},
cuA:function cuA(d,e){this.a=d
this.b=e},
cuG:function cuG(d){this.a=d},
cuH:function cuH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cuI:function cuI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
WX:function WX(d){this.a=d},
ag2:function ag2(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
ddz:function ddz(d){this.a=d},
ddA:function ddA(d,e){this.a=d
this.b=e},
ddO:function ddO(d){this.a=d},
ddP:function ddP(d){this.a=d},
ddN:function ddN(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ddM:function ddM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
ddF:function ddF(d){this.a=d},
ddG:function ddG(){},
ddH:function ddH(d,e){this.a=d
this.b=e},
ddE:function ddE(d,e){this.a=d
this.b=e},
ddI:function ddI(d,e){this.a=d
this.b=e},
ddD:function ddD(d,e){this.a=d
this.b=e},
ddJ:function ddJ(d,e,f){this.a=d
this.b=e
this.c=f},
ddC:function ddC(d,e){this.a=d
this.b=e},
ddK:function ddK(d){this.a=d},
ddL:function ddL(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ddB:function ddB(d){this.a=d},
ddy:function ddy(d,e){this.a=d
this.b=e},
ddw:function ddw(d){this.a=d},
ddx:function ddx(d){this.a=d},
ddQ:function ddQ(d){this.a=d},
ddR:function ddR(d,e){this.a=d
this.b=e},
ddS:function ddS(d,e,f){this.a=d
this.b=e
this.c=f},
bns(d,e,f){var x=0,w=A.j(y.V),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bns=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=$.kV()
l=$.qV
k=l==null?$.kt().a:l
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
return A.b(m.a8("/api/v1/quickbooks/export-iif",s),$async$bns)
case 7:r=h
if(r.b===200){m=r
m=A.R(A.Q(m.e)).C(0,m.w).length!==0}else m=!1
if(m){m=r
q=B.D.M(0,A.R(A.Q(m.e)).C(0,m.w),null)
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
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$bns,w)}},D,F,E,L,M,N,O
J=c[1]
A=c[0]
B=c[2]
G=c[35]
H=c[39]
I=c[38]
K=c[24]
C=a.updateHolder(c[11],C)
D=c[33]
F=c[21]
E=c[34]
L=c[20]
M=c[36]
N=c[37]
O=c[40]
C.EE.prototype={
ad(){var x,w=this,v=A.J(y.N,y.z)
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
gbh(d){return this.a},
gah(){return this.c},
gbo(d){return this.d},
gPW(){return this.f}}
C.a7o.prototype={}
C.be0.prototype={
Gf(){var x=0,w=A.j(y.s),v,u,t,s
var $async$Gf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=A
s=J
x=3
return A.b(A.aP(),$async$Gf)
case 3:u=t.aa(s.n(e.a,"user_id"))
if(u==null)u=1
v=u>0?u:1
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$Gf,w)},
Er(d){return this.b5v(d)},
b5v(d){var x=0,w=A.j(y.ab),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Er=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.aP(),$async$Er)
case 3:n=f
j=A
i=A
x=4
return A.b(s.Gf(),$async$Er)
case 4:m=j.a(["userId="+i.k(f)],y.T)
l=B.c.Z(m,"&")
u=6
x=9
return A.b(s.a.a9(0,"/api/v1/mortgages?"+A.k(l)),$async$Er)
case 9:r=f
if(r.b===200){m=r
m=B.b.j(A.R(A.Q(m.e)).C(0,m.w)).length!==0}else m=!1
x=m?10:11
break
case 10:m=r
x=12
return A.b(n.aK("String","offline_mortgage_summary_v1_0",A.R(A.Q(m.e)).C(0,m.w)),$async$Er)
case 12:m=r
m=C.eV3(y.P.a(B.D.M(0,A.R(A.Q(m.e)).C(0,m.w),null)))
v=m
x=1
break
case 11:u=2
x=8
break
case 6:u=5
k=t.pop()
q=A.ae(k)
A.az().$1("MortgageService.getMortgages offline fallback: "+A.k(q))
x=8
break
case 5:x=2
break
case 8:p=A.K(J.n(n.a,"offline_mortgage_summary_v1_0"))
if(p!=null&&p.length!==0)try{m=C.eV3(y.P.a(B.D.M(0,p,null)))
v=m
x=1
break}catch(h){}v=D.aga
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Er,w)},
a60(d){return this.cmE(d)},
cmE(d){var x=0,w=A.j(y.bL),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a60=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.Gf(),$async$a60)
case 7:r=f
x=8
return A.b(s.a.a8("/api/v1/mortgages?userId="+A.k(r),d.ad()),$async$a60)
case 8:q=f
if(q.b===200||q.b===201){o=q
o=B.b.j(A.R(A.Q(o.e)).C(0,o.w)).length!==0}else o=!1
if(o){o=q
o=C.eV2(y.P.a(B.D.M(0,A.R(A.Q(o.e)).C(0,o.w),null)))
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.ae(m)
A.az().$1("Error saving mortgage loan: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a60,w)},
a2j(d){return this.c8W(d)},
c8W(d){var x=0,w=A.j(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a2j=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.Gf(),$async$a2j)
case 7:r=f
x=8
return A.b(s.a.c0(0,"/api/v1/mortgages/"+d+"?userId="+A.k(r)),$async$a2j)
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
p=A.ae(m)
A.az().$1("Error deleting mortgage "+d+": "+A.k(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a2j,w)},
a4I(d){var x=null
return this.ciq(d)},
ciq(d){var x=0,w=A.j(y.V),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a4I=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=null
u=4
x=7
return A.b(s.Gf(),$async$a4I)
case 7:r=f
q=A.a(["userId="+A.k(r)],y.T)
if(l!=null&&B.b.gb2(l))J.b_(q,"billingMonth="+A.bZ(2,l,B.aj,!1))
p=J.fh(q,"&")
x=8
return A.b(s.a.a8("/api/v1/mortgages/post-all-monthly-interest?"+A.k(p),A.J(y.N,y.z)),$async$a4I)
case 8:o=f
if(o.b===200){q=o
q=B.b.j(A.R(A.Q(q.e)).C(0,q.w)).length!==0}else q=!1
if(q){q=o
q=y.P.a(B.D.M(0,A.R(A.Q(q.e)).C(0,q.w),null))
v=q
x=1
break}u=2
x=6
break
case 4:u=3
k=t.pop()
n=A.ae(k)
A.az().$1("Error posting monthly Line 8710 interest: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a4I,w)}}
C.jJ.prototype={
gakn(){var x,w=this.r,v=this.w
v=v>0?v:0
x=w>0?w:0
return B.e.al(w-v,0,x)},
gqh(){var x,w,v=this.r
if(v>0){x=this.w
w=x>0
if((w?x:0)<v)v=w?x:0}else{v=this.w
v=v>0?v:0}return v},
gqi(){var x,w,v,u=this,t=u.r
if(t>0){x=u.w
w=x>0
v=w?x:0
if(v-u.gqh()<t){t=w?x:0
t-=u.gqh()}}else t=0
return t},
gb0f(){return B.e.al(this.f-this.r,0,1e9)},
gaU(){return this.a},
gah(){return this.b},
gbo(d){return this.c},
gbB(){return this.d}}
C.vr.prototype={
gTA(){var x=this.e
return x>0?(this.d-x)/x*100:0},
gajr(){return this.e>0&&this.gTA()>=25},
gah(){return this.a},
gbo(d){return this.b}}
C.DV.prototype={
a_(){var x=Date.now(),w=Date.now(),v=Date.now()
return new C.aeu(new A.kB(new A.ar()),A.bo(new A.W(x,0,!1)),A.cf(new A.W(w,0,!1)),B.aqV,B.EK,D.clU,A.bo(new A.W(v,0,!1)),new A.lw(new A.ar()),new A.lu(),B.v9,new A.E(B.N,$.aq()))}}
C.aeu.prototype={
a6(){var x=this
x.aa()
x.e=y.b.a(x.d.tW())
x.fx=A.a9L(45,null,x.fr)
$.dU().ao(0,x.gabP())
x.FY()},
u(){$.dU().a5(0,this.gabP())
var x=this.ok
x.K$=$.aq()
x.J$=0
this.af()},
FY(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$FY=A.e(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new C.cuw(s))
u=4
r=$.dU().a
l=s.c
l.toString
q=A.ac(l,!1,y.w)
l=s.c
l.toString
p=A.ac(l,!1,y.J)
l=q
if(l==null)l=null
else{k=p
l=l.ha(k==null?null:k.gd6())}o=l===!0
l=C.avx(r)
k=F.awQ(r,null)
j=s.id.b5q("Expense")
i=s.d
h=i.a6y(r)
g=o?A.a9M(r,s.fr):A.hh(null,y.M)
f=o?A.Yf(r,!0,s.fr):A.hh(null,y.Q)
x=7
return A.b(A.d6(A.a([l,k,j,h,g,f,i.aBB(s.fr),i.a7d()],y.b_),y.X),$async$FY)
case 7:n=a1
if(s.c==null){x=1
break}s.l(new C.cux(s,n))
u=2
x=6
break
case 4:u=3
d=t.pop()
m=A.ae(d)
if(s.c==null){x=1
break}s.l(new C.cuy(s,m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$FY,w)},
P(d){var x,w,v,u=this,t=null
u.a.toString
x=B.t.al(0,0,6)
w=y.p
v=A.rD(t,!0,A.a([D.d3M,D.d3Q,D.d3l,A.iH(B.Zc,new C.cuO(d).$0()),D.d3G,D.d3m,D.d3t],w))
return A.As(A.cd(A.cA(A.a([A.bi(B.dp,E.aq_,new C.cuP(d),t),B.aW],w),t,!0,t,v,t,t,t,t,t,D.df4,t),t,A.ne(A.a([u.bmq(d),D.cNr,u.blP(d),u.bnf(d),u.bnP(d),u.bjf(d),D.cQ2],w),t),t,t,t,t),x,7)},
bmq(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=A.q(a3).ax.a===B.bi,a2=A.q(a3).ax
if(d.dx)return B.bL
if(d.dy!=null&&J.bI(d.CW))return new A.fr("Unable to load rent roll",a0,d.dy,d.gabP(),"Retry",a0)
if(J.bI(d.CW))return new A.dq(B.yR,"No Occupied Units Found","No occupied units were found for the active portfolio.","Refresh",d.gabP(),a0)
x=y.i
w=J.o1(d.CW,0,new C.ct7(),x)
v=J.o1(d.CW,0,new C.ct8(),x)
u=J.o1(d.CW,0,new C.ct9(),x)
t=J.o1(d.CW,0,new C.ctd(),x)
s=B.e.p(v,2)
r=y.e
q=r.i("aG.T")
if(a1){q=B.afW.h(0,q.a(300))
q.toString}else{q=B.er.h(0,q.a(700))
q.toString}q=d.N3("Scheduled Lease Rent","$"+s,q)
s=B.e.p(w,2)
p=r.i("aG.T")
if(a1){p=B.cQ.h(0,p.a(200))
p.toString}else{p=B.cQ.h(0,p.a(700))
p.toString}p=d.N3("Gross Market Potential","$"+s,p)
s=B.e.p(u,2)
if(a1){o=B.h4.h(0,y.f.i("aG.T").a(200))
o.toString}else{o=B.aw.h(0,r.i("aG.T").a(700))
o.toString}o=d.N3("Collected This Month","$"+s,o)
s=B.e.p(t,2)
n=r.i("aG.T")
if(a1){n=B.aG.h(0,n.a(300))
n.toString}else{n=B.aG.h(0,n.a(700))
n.toString}m=y.p
n=A.a([q,p,o,d.N3("Total Delinquent Arrears","$"+s,n)],m)
s=d.cx
if(s!=null){s=B.e.p(s.w,2)
if(a1){q=B.ls.h(0,y.f.i("aG.T").a(200))
q.toString}else{q=B.bj.h(0,r.i("aG.T").a(700))
q.toString}n.push(d.N3("Collected YTD (SQL)","$"+s,q))}s=d.cy
if(s!=null){s=B.e.p(s.f,2)
q=r.i("aG.T")
if(a1){q=B.bE.h(0,q.a(300))
q.toString}else{q=B.dU.h(0,q.a(700))
q.toString}n.push(d.N3("Calculated Late Fees","$"+s,q))}s=A.a([A.a7(B.O,n,B.V,16,16),D.cKb],m)
q=d.cy
if(q!=null&&q.w.length!==0){q=A.a([A.a7(B.aq,A.a([D.duc,A.c("Grace Period: "+q.a+"d \u2022 Total w/ Late Fees: $"+B.e.p(q.r,2),a0,a0,a0,a0,A.aD(A.O(a0,a0,a2.fy,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,B.a4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.V,6,12),B.R],m)
for(p=d.cy.w,p=A.dF(p,0,A.ex(6,"count",y.s),A.C(p).c),o=p.$ti,p=new A.cp(p,p.gH(0),o.i("cp<T.E>")),n=r.i("aG.T"),o=o.i("T.E");p.A();){l=p.d
if(l==null)l=o.a(l)
if(a1){k=B.aG.h(0,n.a(300))
k.toString}else{k=B.aG.h(0,n.a(700))
k.toString}k=A.a0(B.dT,k,a0,a0)
j=A.c(l.c+" \u2022 "+l.d+" \u2014 "+l.r,a0,a0,a0,a0,B.ax,a0,a0,a0)
i=B.e.p(l.y,2)
h=B.e.p(l.at,2)
g=l.ax
f=B.e.p(l.ay,2)
e=l.Q
q.push(new A.c6(k,j,A.c("Rent Arrears: $"+i+" + Late Fee: $"+h+" ("+g+") = $"+f+" ("+e+"d past due)",a0,a0,a0,a0,B.et.fD(B.cX),a0,a0,a0),A.bi(B.kh,D.dfF,new C.cte(a3,l),a0),a0,!0,a0,a0,a0,a0,B.Y,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}B.c.q(s,A.a([B.U,A.ay(new A.M(B.a8,A.A(q,B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}q=d.cx
if(q!=null){q=q.y
q=q.gb2(q)}else q=!1
if(q){q=d.cx
p=q.e
q=q.d
o=a2.rx
q=A.a7(B.aq,A.a([D.doY,A.c(""+p+" Delinquent / "+q+" Occupied Units",a0,a0,a0,a0,A.aD(A.O(a0,a0,o==null?a2.k3:o,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.V,6,12)
p=A.a([A.cF(a0,a0,D.ds6,a0,new C.ctf(d),d.db==="All",a0,a0)],m)
o=d.cx.y
o=o.gdD(o)
B.c.q(p,o.bs(o,new C.ctg(d),y.l))
p=A.a([q,B.G,A.a7(B.O,p,B.V,8,8)],m)
if(d.db!=="All"){q=A.a([B.cF],m)
o=d.cx.z
n=A.C(o)
B.c.q(q,new A.bt(new A.I(o,n.i("x(1)").a(new C.cth(d)),n.i("I<1>")),n.i("w(1)").a(new C.cti(d,a1,a3)),n.i("bt<1,w>")))
B.c.q(p,q)}B.c.q(s,A.a([B.U,A.ay(new A.M(B.a8,A.A(p,B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}s.push(B.d0)
q=a2.rx
q=A.c("Live from SQL units. Aging is estimated from the unit running balance: first month owed is 0-30d, second is 31-60d, remainder is 60+d.",a0,a0,a0,a0,A.O(a0,a0,q==null?a2.k3:q,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
p=y.aE
p=A.t(J.b8(d.CW,new C.ctj(d,a2,a1,a3),p),p)
o=a2.RG
o=(o==null?a2.k2:o).E(0.72)
n=A.cj(A.c("Totals ("+J.al(d.CW)+" units)",a0,a0,a0,a0,B.oM,a0,a0,a0),a0)
l=A.cj(A.c("$"+B.e.p(w,0),a0,a0,a0,a0,A.aD(B.oM),a0,a0,a0),a0)
k=A.cj(A.c("$"+B.e.p(v,0),a0,a0,a0,a0,A.aD(B.oM),a0,a0,a0),a0)
j=J.ky(J.o1(d.CW,0,new C.ctk(),x),0)
i=r.i("aG.T")
if(a1){i=B.bE.h(0,i.a(300))
i.toString}else{i=B.bE.h(0,i.a(800))
i.toString}i=A.cj(A.c("-$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=B.e.p(u,0)
if(a1){h=B.h4.h(0,y.f.i("aG.T").a(200))
h.toString}else{h=B.aw.h(0,r.i("aG.T").a(800))
h.toString}h=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,h,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.ky(J.o1(d.CW,0,new C.cta(),x),0)
g=r.i("aG.T")
if(a1){g=B.bE.h(0,g.a(300))
g.toString}else{g=B.bE.h(0,g.a(900))
g.toString}g=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,g,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.ky(J.o1(d.CW,0,new C.ctb(),x),0)
f=r.i("aG.T")
if(a1){f=B.aG.h(0,f.a(300))
f.toString}else{f=B.aG.h(0,f.a(700))
f.toString}f=A.cj(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=J.ky(J.o1(d.CW,0,new C.ctc(),x),0)
j=r.i("aG.T")
if(a1){j=B.aG.h(0,j.a(200))
j.toString}else{j=B.aG.h(0,j.a(900))
j.toString}j=A.cj(A.c("$"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=B.e.p(t,0)
if(t>0){r=r.i("aG.T")
if(a1){r=B.aG.h(0,r.a(300))
r.toString}else{r=B.aG.h(0,r.a(800))
r.toString}}else if(a1){r=B.h4.h(0,y.f.i("aG.T").a(200))
r.toString}else{r=B.aw.h(0,r.i("aG.T").a(800))
r.toString}p.push(A.mi(A.a([n,E.FF,l,k,i,h,g,f,j,A.cj(A.c("Arrears: $"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.bz,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)],y.F),new A.cV(o,y.x),a0,!1))
s.push(A.ay(new A.M(B.a8,A.A(A.a([D.dyl,B.as,q,B.bt,A.bb(A.o7(a0,D.ciC,a0,a0,a0,a0,p,!0),a0,B.o,a0,a0,a0,B.ar)],m),B.x,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0))
return A.bb(new A.cm(A.A(s,B.x,B.i,B.j,0,B.l),1480,a0,a0),a0,B.o,B.aH,a0,a0,B.T)},
abw(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p
var $async$abw=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=e.b
if(p==null)p=0
u=e.w
t=u>0
s=t?u:0
r=e.gakn()
q=t?u:0
if(q-e.gqh()-e.gqi()>0)q=65
else q=e.gqi()>0?35:15
u=t?u:0
if(u-e.gqh()-e.gqi()>0)u="60+ Days"
else u=e.gqi()>0?"31-60 Days":"1-30 Days"
x=2
return A.b(v.Zk(d,F.eXw(u,s,e.r,q,!0,null,null,null,e.f,null,r,0,p,e.c,"Form N4 / 10-Day Statutory Notice",e.e,e.a,e.d)),$async$abw)
case 2:return A.h(null,w)}})
return A.i($async$abw,w)},
Zk(d,e){var x=0,w=A.j(y.H),v,u
var $async$Zk=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.b
u=u>0?u:null
v=e.a
v=v>0?v:null
x=2
return A.b(A.amt(d,e.y,e.at,null,null,null,e.w,u,e.c,e.e,v,e.d),$async$Zk)
case 2:return A.h(null,w)}})
return A.i($async$Zk,w)},
blP(b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=A.ac(b3,!0,y.d),a9=A.ac(b3,!0,y.aK),b0=y.N,b1=J.b8(a6.CW,new C.csK(),b0).e3(0),b2=A.t(b1,A.F(b1).c)
B.c.hk(b2)
b1=a6.f
x=a6.CW
if(!(b1==null)){b1=J.ao(x,new C.csL(a6))
x=A.t(b1,b1.$ti.i("r.E"))}b1=J.c2(x)
w=y.aa
v=A.dD(new A.eM(b1.bs(x,new C.csM(),y.a3),w),w.i("r.E"))
u=A.aV(a6.y,a6.z,1,0,0,0,0)
t=new A.W(Date.now(),0,!1)
s=new C.ct1(a6)
r=a6.y===A.bo(t)&&a6.z===A.cf(t)
w=y.i
q=b1.b_(x,0,new C.csU(r),w)
p=q*(a6.r/100)
o=J.ao(a9.e,new C.csV(a6,s,x)).b_(0,0,new C.csW(),w)
n=o*a6.w
m=J.ao(a8.b,new C.csX(a6,s,v)).b_(0,0,new C.csY(),w)
l=q-p-n-m-a6.x
k=A.q(b3).ax.a===B.bi
j=A.q(b3).ax
w=A.q(b3).ok.r
b1=y.p
w=A.a7(B.aq,A.a([A.A(A.a([A.c("Monthly Owner Packet & Distribution Statement Generator",a7,a7,a7,a7,w==null?a7:w.aZ(B.K),a7,a7,a7),D.dN2],b1),B.x,B.i,B.j,0,B.l),A.aX(D.aZ5,a7,D.dcc,new C.csZ(a6,q,p,o,n,m,l,u),a7)],b1),B.Z,12,12)
i=a6.z
h=y.u
g=A.a([],h)
for(f=y.c,e=1;e<=12;++e)g.push(new A.S(e,A.c(A.bJ("MMMM",a7).R(A.aV(2026,e,1,0,0,0,0)),a7,a7,a7,a7,a7,a7,a7,a7),B.S,a7,f))
d=y.s
g=A.aU(A.aQ(B.Kz,i,!0,!1,g,a7,new C.ct_(a6),a7,d),a7,150)
i=a6.y
h=A.a([],h)
for(a0=A.bo(t);a0>=A.bo(t)-5;--a0)h.push(new A.S(a0,A.c(""+a0,a7,a7,a7,a7,B.et.fD(B.cX),a7,a7,a7),B.S,a7,f))
i=A.a([D.b5S,D.dVz,g,A.aU(A.aQ(B.A0,i,!0,!1,h,a7,new C.ct0(a6),a7,d),a7,115),A.aI(D.b6l,a7,D.dcx,new C.csN(a6,t),a7)],b1)
if(!r)i.push(A.aJ(!1,D.dlu,a7,a7,!0,a7,a7,new C.csO(a6,t),a7,a7))
i=A.ay(new A.M(B.eV,A.a7(B.O,i,B.Z,10,12),a7),a7,a7,a7,a7,a7)
h=B.c.m(b2,a6.f)?a6.f:a7
g=A.a([D.aKV],y.I)
f=A.C(b2)
B.c.q(g,new A.y(b2,f.i("S<m>(1)").a(new C.csP()),f.i("y<1,S<m>>")))
b0=A.ay(new A.M(B.a8,A.A(A.a([D.dPF,B.bt,A.aQ(D.bu4,h,!0,!1,g,a7,new C.csQ(a6),a7,b0),B.U,A.c("Property Management Fee: "+B.e.p(a6.r,1)+"%",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.vf(22,a7,15,4,a7,new C.csR(a6),a6.r),A.c("In-House Maintenance Billable Rate: $"+B.e.p(a6.w,0)+"/hr",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.vf(19,a7,120,25,a7,new C.csS(a6),a6.w),A.c("Monthly CapEx Reserve Holdback: $"+B.e.p(a6.x,0),a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.vf(20,a7,1000,0,a7,new C.csT(a6),a6.x)],b1),B.x,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)
g=a6.f
h=A.c("OWNER DISTRIBUTION STATEMENT \u2014 "+(g==null?"All properties":g),a7,a7,a7,a7,B.bO,a7,a7,a7)
g=A.bJ("MMMM yyyy",a7).R(u)
f=r?"rent = est. collected this cycle":"rent = scheduled lease rent"
d=j.rx
g=A.c("Statement Period: "+g+" ("+f+")",a7,a7,a7,a7,A.O(a7,a7,d==null?j.k3:d,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
if(k){f=B.h4.h(0,y.f.i("aG.T").a(200))
f.toString}else{f=B.aw.h(0,y.e.i("aG.T").a(800))
f.toString}f=a6.Zn("1. Gross Rent & Parking Collected",q,f)
d=B.e.p(a6.r,1)
a1=y.e
a2=a1.i("aG.T")
if(k){a2=B.aG.h(0,a2.a(300))
a2.toString}else{a2=B.aG.h(0,a2.a(700))
a2.toString}a2=a6.Zn("2. Less: Management Fee ("+d+"%)",-p,a2)
d=B.e.p(o,1)
a3=B.e.p(a6.w,0)
a4=a1.i("aG.T")
if(k){a4=B.aG.h(0,a4.a(300))
a4.toString}else{a4=B.aG.h(0,a4.a(700))
a4.toString}a4=a6.Zn("3. Less: Maintenance Tech Time ("+d+" hrs @ $"+a3+"/hr)",-n,a4)
d=a1.i("aG.T")
if(k){d=B.aG.h(0,d.a(300))
d.toString}else{d=B.aG.h(0,d.a(700))
d.toString}d=a6.Zn("4. Less: Materials, Invoices & Vendor Expenses",-m,d)
a3=a6.x
a5=a1.i("aG.T")
if(k){a5=B.bE.h(0,a5.a(300))
a5.toString}else{a5=B.bE.h(0,a5.a(800))
a5.toString}a5=a6.Zn("5. Less: Monthly CapEx Reserve Holdback",-a3,a5)
a1=a1.i("aG.T")
if(k){a1=B.cQ.h(0,a1.a(200))
a1.toString}else{a1=B.cQ.h(0,a1.a(900))
a1.toString}a1=A.a([b0,A.ay(new A.M(B.y,A.A(A.a([h,g,B.fM,f,a2,a4,d,a5,D.aG4,a6.aOp("NET OWNER DISTRIBUTION PAYOUT (EFT / Interac e-Transfer)",l,a1,!0)],b1),B.x,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)],b1)
b0=v.a!==0?v.gS(0):a7
h=a6.f
return A.bb(new A.cm(A.A(A.a([w,B.U,i,B.U,new A.b6(a1,860,16,12,B.L7,a7),B.d0,A.eKL(a7,a7,a6.r,a7,b0,h,a7,a7,a7)],b1),B.x,B.i,B.j,0,B.l),1480,a7,a7),a7,B.o,B.aH,a7,a7,B.T)},
aOp(d,e,f,g){var x,w=null,v=e<0?"-$":"$",u=g?B.K:B.bW
u=A.a2(A.c(d,w,w,w,w,A.O(w,w,w,w,w,w,w,w,w,w,w,g?16:14,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
x=B.e.p(Math.abs(e),2)
return new A.M(B.eU,A.H(A.a([u,B.aW,A.c(v+x,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,g?18:14,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.m,B.aV,B.j,0,w),w)},
Zn(d,e,f){return this.aOp(d,e,f,!1)},
btU(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f
if(l==null)l="All properties"
x=A.bJ("MMMM yyyy",m).R(j)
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
A.aN(m,m,!0,m,new C.cuv(n,"================================================================\nMONTHLY OWNER DISTRIBUTION PACKET\nProperty: "+l+"\nPeriod:   "+x+"\n================================================================\nGross Rent Collected:                      $"+w+"\nLess Property Management Fee ("+v+"%):     -$"+u+"\nLess Field Maintenance Labor ("+t+"h):      -$"+s+"\nLess Vendor & Material Receipts:          -$"+r+"\nLess CapEx Reserve Contribution:          -$"+q+"\n----------------------------------------------------------------\nNET OWNER PAYOUT (EFT / Interac e-Transfer): $"+p+"\n================================================================\n",j),o,m,!0,!0,y.z)},
bnf(d){var x,w,v,u,t=null,s=A.ac(d,!0,y.w),r=A.ac(d,!0,y.J),q=s==null
if(q)x=t
else{w=s.JM(r==null?t:r.gd6())
x=w}if(x==null)x="CA"
if(q)q=t
else q=s.ha(r==null?t:r.gd6())
v=q===!0
u=!v||x==="CA"||x==="BOTH"
q=A.q(d)
w=A.q(d)
return new A.fc(this.fx,new C.ctW(this,!v,v,u,w.ax,q.ax.a===B.bi,s),t,t,y.a4)},
PM(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$PM=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.k1.zq(82,1400),$async$PM)
case 7:r=e
if(J.bI(r)){x=1
break}s.l(new C.cuL(s))
q=A.a([],y.Y)
l=J.as(r),k=y.B.i("ev.S"),j=s.id
case 8:if(!l.A()){x=9
break}p=l.gG(l)
x=10
return A.b(p.i4(),$async$PM)
case 10:o=e
i=k.a(o)
n="data:image/jpeg;base64,"+B.cp.ge0().bl(i)
i=p.b.length!==0?p.b:"receipt.jpg"
x=11
return A.b(j.cmw(n,"Tax Year "+s.fr+" Receipt ("+p.b+")","receipt",0,"Expense",i),$async$PM)
case 11:m=e
if(m!=null)J.b_(q,m)
x=8
break
case 9:if(s.c!=null)s.l(new C.cuM(s,q))
u=2
x=6
break
case 4:u=3
g=t.pop()
if(s.c!=null)s.l(new C.cuN(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$PM,w)},
bnP(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=A.q(b5).ax.a===B.bi,a9=A.q(b5).ax,b0=A.ac(b5,!0,y.d),b1=A.ac(b5,!0,y.ck),b2=y.s,b3=y.N,b4=A.J(b2,b3)
for(x=J.as(b1.gaO());x.A();){w=x.gG(x)
v=w.a
if(v!=null)b4.k(0,v,w.Q)}u=C.ffC(b0.b,b4)
b4=J.b8(a5.CW,new C.cu4(),b3).e3(0)
t=A.t(b4,A.F(b4).c)
B.c.hk(t)
if(B.c.m(t,a5.k4))s=a5.k4
else s=t.length===0?a6:B.c.gS(t)
b4=J.ao(a5.CW,new C.cu5(s))
r=A.t(b4,b4.$ti.i("r.E"))
a7.a=null
for(b4=r.length,q=0;q<b4;++q){x=r[q].b
if((x==null?0:x)>0){a7.a=x
break}}if(a7.a==null&&s!=null)for(b4=J.as(b1.gaO());b4.A();){x=b4.gG(b4)
if(x.Q===s){w=x.a
w=(w==null?0:w)>0}else w=!1
if(w){a7.a=x.a
break}}b4=y.i
p=B.c.b_(r,0,new C.cu6(),b4)
o=B.c.b_(r,0,new C.cuh(),b2)
x=a5.ok
n=A.bk(x.a.a)
if(n==null)n=0
m=n*(a5.at/100)
l=B.e.al(n-m,0,1/0)
w=new C.cuq(a5,r,p,o)
v=A.C(r)
k=v.i("I<1>")
j=A.t(new A.I(r,v.i("x(1)").a(new C.cuj()),k),k.i("r.E"))
i=!1
if(j.length!==0)if(n>0){k=a7.a
k=k!=null&&k>0
i=k}k=A.C(u)
h=k.i("I<1>")
g=A.t(new A.I(u,k.i("x(1)").a(new C.cuk()),h),h.i("r.E"))
h=J.ao(a5.CW,new C.cul())
f=A.t(h,h.$ti.i("r.E"))
h=y.p
e=A.a([],h)
if(f.length!==0){d=B.bA.E(a8?0.16:0.12)
a0=y.e
a1=a0.i("aG.T")
if(a8){a1=B.b9.h(0,a1.a(300))
a1.toString}else{a1=B.bE.h(0,a1.a(900))
a1.toString}a1=A.a0(D.aYf,a1,a6,30)
a2=f.length
a0=a0.i("aG.T")
if(a8){a0=B.b9.h(0,a0.a(200))
a0.toString}else{a0=B.bE.h(0,a0.a(900))
a0.toString}a0=A.c("Vacant Unit Utility Guard: "+a2+" Vacant Unit(s) Monitored for Silent Leaks / HVAC Waste",a6,a6,a6,a6,A.O(a6,a6,a0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
a2=A.C(f)
a3=a2.i("y<1,m>")
e.push(A.ay(A.bw(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,a1,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("Vacant units ("+A.dF(new A.y(f,a2.i("m(1)").a(new C.cum()),a3),0,A.ex(3,"count",b2),a3.i("T.E")).Z(0,", ")+") are excluded from occupant headcount RUBS splits and flagged if daily water/electric draw exceeds vacant baseline ($1.50/day).",a6,a6,a6,a6,a6,a6,a6,a6),a6,a0,a6,a6,A.aI(B.q0,a6,D.dW0,new C.cun(b5),a6),a6),a6,d,a6,B.bS,a6))}b2=a5.ay.c
if(b2.length!==0){d=A.C(b2)
B.c.q(e,new A.y(b2,d.i("w(1)").a(new C.cuo(a9,a8,b5)),d.i("y<1,w>")))}if(g.length!==0){b2=a9.id
if(b2==null)b2=a9.fy
b2=b2.E(a8?0.3:0.45)
d=A.a0(B.bM,a9.fy,a6,32)
a0=B.c.gS(g)
a1=B.c.gS(g)
a2=B.e.p(B.c.gS(g).gTA(),1)
a3=a9.k1
a0=A.c("Utility spike: "+a0.b+" "+a1.c+" is +"+a2+"% vs. recent average",a6,a6,a6,a6,A.O(a6,a6,a3==null?a9.go:a3,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
e.push(A.ay(A.bw(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("$"+B.e.p(B.c.gS(g).d,2)+" this month vs. $"+B.e.p(B.c.gS(g).e,2)+" average. Possible leak or equipment fault.",a6,a6,a6,a6,A.aD(a6),a6,a6,a6),a6,a0,a6,a6,A.bi(D.ZM,D.dMq,new C.cup(b5),a6),a6),a6,b2,a6,B.dA,a6))}b2=a9.rx
b2=A.a([D.dju,A.c("Based on expenses categorised as utilities (current month vs. previous 3 months).",a6,a6,a6,a6,A.O(a6,a6,b2==null?a9.k3:b2,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.bt],h)
if(u.length===0)b2.push(D.cMB)
B.c.q(b2,new A.y(u,k.i("w(1)").a(new C.cu7(a8)),k.i("y<1,w>")))
b2=A.ay(new A.M(B.a8,A.A(b2,B.x,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)
k=A.C(t)
d=k.i("y<1,S<m>>")
k=A.t(new A.y(t,k.i("S<m>(1)").a(new C.cu8()),d),d.i("T.E"))
k=A.aQ(B.uI,s,!0,!1,k,a6,new C.cu9(a5),a6,b3)
d=A.aQ(D.bt_,a5.as,!0,!1,D.chj,a6,new C.cua(a5),a6,b3)
x=A.Y(a6,B.v,!1,a6,!0,B.k,a6,A.Z(),x,a6,a6,a6,a6,a6,2,D.bja,B.o,!0,a6,!0,a6,!1,a6,B.B,a6,a6,a6,a6,B.ai,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new C.cub(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,B.y,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,A.aD(a6),!0,B.p,a6,B.C,a6,a6,a6,a6)
b3=A.hn(a6,a6,a6,a6,!1,!1,D.ckE,new C.cuc(a5),a6,a6,a5.Q,b3)
b4=A.hn(a6,a6,a6,a6,!1,!1,D.ckY,new C.cud(a5),a6,a6,a5.at,b4)
a0=A.bi(B.a_K,D.dl5,!i?a6:new C.cue(a7,a5,n,j,w,o,p,l,b5),a6)
a1=A.aI(B.zT,a6,D.dhZ,j.length===0||n<=0?a6:new C.cuf(a5,j,w,l,n,b5),a6)
b3=A.a([D.dQH,B.G,A.a7(B.O,A.a([new A.aZ(D.atG,k,a6),new A.aZ(B.ET,d,a6),new A.aZ(B.R3,x,a6),b3,b4,a0,a1,A.aI(B.i1,a6,D.dgh,r.length===0?a6:new C.cug(a7,a5,r,w,l,n,b5),a6)],h),B.Z,12,12)],h)
if(r.length!==0){b4=a7.a
b4=b4==null||b4<=0}else b4=!1
if(b4)B.c.q(b3,A.a([B.R,A.c("Select a SQL-synced property with valid PropertyID and UnitIDs to commit RUBS splits to SQL Server.",a6,a6,a6,a6,A.O(a6,a6,a9.fy,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],h))
b3.push(B.bt)
if(n>0)b3.push(new A.M(B.bQ,A.c(a5.as+": Master $"+B.e.p(n,2)+" \u2212 Owner Common ("+B.e.p(a5.at,0)+"%): $"+B.e.p(m,2)+" = Tenant Allocable: $"+B.e.p(l,2),a6,a6,a6,a6,A.aD(A.O(a6,a6,a9.b,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),a6))
if(a5.ax!=null){b4=B.ak.E(a8?0.2:0.1)
x=A.a6(8)
k=A.b3(B.ak.E(a8?0.5:0.35),1)
d=a5.ax
a0=d.r
a1=d.y
d=B.e.p(d.z,2)
a2=B.e.p(a5.ax.Q,2)
a3=B.e.p(a5.ax.as,2)
if(a8){a4=B.ls.h(0,y.f.i("aG.T").a(100))
a4.toString}else{a4=B.bj.h(0,y.e.i("aG.T").a(900))
a4.toString}B.c.q(b3,A.a([A.ab(a6,A.c("SQL Persisted RUBS Split ("+a0+" \u2022 "+a1+"): Master $"+d+" - Owner Common Area $"+a2+" = Allocable $"+a3,a6,a6,a6,a6,A.aD(A.O(a6,a6,a4,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),B.E,a6,a6,new A.ai(b4,a6,k,x,a6,a6,B.I),a6,a6,a6,B.bS,B.b_,a6,a6,1/0)],h))}if(r.length===0)b3.push(D.dGa)
else B.c.q(b3,new A.y(r,v.i("w(1)").a(new C.cui(w,l,n)),v.i("y<1,w>")))
e.push(new A.b6(A.a([b2,A.ay(new A.M(B.a8,A.A(b3,B.x,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)],h),960,16,12,B.c2m,a6))
return A.bb(new A.cm(A.A(e,B.x,B.i,B.j,0,B.l),1480,a6,a6),a6,B.o,B.aH,a6,a6,B.T)},
bjf(d){var x=A.q(d),w=this.e
w===$&&A.l()
return new A.fc(w,new C.csA(this,x.ax),null,null,y.bd)},
aoF(d,e){var x,w,v=null,u=this.c
u.toString
x=A.q(u).ax
u=A.c(e,v,v,v,v,A.aD(B.bO),v,v,v)
w=x.rx
return A.A(A.a([u,A.c(d,v,v,v,v,A.O(v,v,w==null?x.k3:w,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],y.p),B.m,B.i,B.j,0,B.l)},
YR(d){switch(B.b.j(d)){case"5":return"Line 8521 (Advertising)"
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
X0(c2){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$X0=A.e(function(c3,c4){if(c3===1)return A.f(c4,w)
for(;;)switch(x){case 0:c0=A.ac(c2,!1,y.w)
c1=A.ac(c2,!1,y.J)
if(c0==null)t=null
else t=c0.ha(c1==null?null:c1.gd6())
s=t!==!0
t=y.q
r=c2.F(t).f
q=""+u.fr
r.O(A.aK(null,null,null,null,null,B.k,null,A.c(s?"Building 5-File CRA Form T776 Audit Defense .ZIP Package for Tax Year "+q+"...":"Building 5-File CPA Audit Defense .ZIP Package for Tax Year "+q+"...",null,null,null,null,null,null,null,null),null,B.hV,null,null,null,null,null,null,null,null,null,null))
r=u.fr
x=3
return A.b(A.awO("US",!0,u.w,null,null,r),$async$X0)
case 3:p=c4
r=p==null
q=r?null:p.x
o=q==null?u.fy:q
if(o==null)o=new A.Fr(null,0,0,0,0,0,B.a8E,"","")
q=r?null:p.z
n=q==null?u.go:q
if(n==null)n=A.eKs(null,B.a8F,0,!0,B.qC,0,!0,!1,!1,0,100,0,B.a8G,!1,750,750,u.fr,0,0,0)
q=y.N
m=new A.Nc(A.a([],y.bc),A.J(q,y.s))
l=new C.cur(m)
if(s){k=y.T
j=A.a(["CRA T776 Line,Category Description,Transactions,AmountCAD"],k)
for(i=o.Q,h=i.length,g=0;g<i.length;i.length===h||(0,A.a1)(i),++g){f=i[g]
e=u.YR(f.b)
j.push('"'+e+'","'+A.bH(f.c,'"','""')+'",'+f.e+","+B.e.p(f.d,2))}d=B.c.Z(j,"\n")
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
a8=A.a0B(A.ax(["jurisdiction","CA-CRA","form","T776","taxYear",a6,"certificateId",a7,"activeRentalOperationsHours",a3,"estimatedTravelHours",n.r,"totalLoggedHours",n.e,"totalMotorVehicleKilometres",A.eA(B.e.p(a0,1)),"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=A.a(["ID,Date,Property,Kilometres,AllowanceCAD,Purpose,RouteSummary"],k)
r=!r
if(r)for(a3=p.at,a6=a3.length,g=0;g<a3.length;a3.length===a6||(0,A.a1)(a3),++g){a9=a3[g]
a7=A.bJ("yyyy-MM-dd",null).R(a9.b)
b0=A.bH(a9.d,'"','""')
b1=B.e.p(a9.e*1.60934,1)
b2=B.e.p(a9.f,2)
b3=A.bH(a9.r,'"','""')
q.push(""+a9.a+","+a7+',"'+b0+'",'+b1+","+b2+',"'+b3+'","'+A.bH(a9.w,'"','""')+'"')}k=A.a(["ExpenseID,Date,Property,Category,CRAT776Line,AmountCAD,HasReceiptPhoto,ReceiptUrl,Description"],k)
if(r)for(r=p.as,a3=r.length,g=0;g<r.length;r.length===a3||(0,A.a1)(r),++g){b4=r[g]
a6=A.bJ("yyyy-MM-dd",null).R(b4.b)
a7=A.bH(b4.d,'"','""')
b0=B.e.p(b4.x,2)
b1=b4.z
if(b1==null)b1=""
k.push(""+b4.a+","+a6+',"'+a7+'","'+b4.e+'","'+b4.f+'",'+b0+","+b4.y+',"'+b1+'","'+A.bH(b4.w,'"','""')+'"')}l.$2("01_CRA_Form_T776_Summary_"+u.fr+".csv",d)
l.$2("02_CRA_T776_Audit_Defense_Binder_"+u.fr+".html",'<html><body style="font-family:sans-serif;padding:24px;"><h1>CRA Form T776 \u2014 Statement of Real Estate Rentals Audit Defense Binder ('+j+")</h1><p><strong>Certificate ID:</strong> "+i+"</p><p><strong>Gross Rental Income (Line 8299):</strong> $"+h+" CAD</p><p><strong>Total T776 Operating Expenses:</strong> $"+e+" CAD</p><p><strong>CCA Claim (Area A / Line 9936):</strong> $"+a1+" CAD</p><p><strong>Net Rental Income (Line 9946):</strong> $"+a2+" CAD</p><p><strong>Active Rental Management Hours:</strong> "+a4+" hrs \u2022 Motor Vehicle Log: "+a5+" km</p></body></html>")
l.$2("03_CRA_Active_Management_Hours_"+u.fr+".json",a8)
l.$2("04_CRA_Line_9281_Motor_Vehicle_Log_"+u.fr+".csv",B.c.Z(q,"\n"))
l.$2("05_CRA_T776_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(k,"\n"))}else{b5=o.as
if(!(b5.length!==0)){k=A.a(["IRS Line,Description,CRA T776 Line,Transactions,Amount"],y.T)
for(j=o.Q,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){f=j[g]
h=f.b
k.push('"Line '+h+'","'+f.c+'","'+u.YR(h)+'",'+f.e+","+B.e.p(f.d,2))}b5=B.c.Z(k,"\n")}k=!r
b6=k&&p.ax.length!==0?p.ax:"<html><body><h1>IRS Schedule E &amp; REPS Audit Defense Binder ("+u.fr+")</h1><p>Total Rents (Line 3): $"+B.e.p(o.e,2)+"</p><p>Total Deductible Expenses (Line 20): $"+B.e.p(o.f,2)+"</p><p>REPS 750-Hour Total: "+B.e.p(n.e,1)+" hrs</p></body></html>"
j=u.fr
r=r?null:p.c
if(r==null)r="CPA-"+j+"-AUDIT"
b7=A.a0B(A.ax(["taxYear",j,"certificateId",r,"qualifiesAsRealEstateProfessional",n.at,"totalRealPropertyTradeHours",n.e,"totalRentalOperationsHours",n.f,"estimatedTravelHours",n.r,"totalGpsMiles",n.ay,"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=y.T
r=A.a(["ID,Date,Property,Miles,DeductionUSD,Purpose,RouteSummary"],q)
if(k)for(j=p.at,i=j.length,g=0;g<j.length;j.length===i||(0,A.a1)(j),++g){a9=j[g]
h=A.bJ("yyyy-MM-dd",null).R(a9.b)
e=A.bH(a9.d,'"','""')
a1=B.e.p(a9.e,1)
a2=B.e.p(a9.f,2)
a3=A.bH(a9.r,'"','""')
r.push(""+a9.a+","+h+',"'+e+'",'+a1+","+a2+',"'+a3+'","'+A.bH(a9.w,'"','""')+'"')}q=A.a(["ExpenseID,Date,Property,Category,ScheduleELine,Amount,HasReceiptPhoto,ReceiptUrl,Description"],q)
if(k)for(k=p.as,j=k.length,g=0;g<k.length;k.length===j||(0,A.a1)(k),++g){b4=k[g]
i=A.bJ("yyyy-MM-dd",null).R(b4.b)
h=A.bH(b4.d,'"','""')
e=B.e.p(b4.x,2)
a1=b4.z
if(a1==null)a1=""
q.push(""+b4.a+","+i+',"'+h+'","'+b4.e+'","'+b4.f+'",'+e+","+b4.y+',"'+a1+'","'+A.bH(b4.w,'"','""')+'"')}l.$2("01_IRS_Schedule_E_Summary_"+u.fr+".csv",b5)
l.$2("02_IRS_Audit_Defense_Binder_"+u.fr+".html",b6)
l.$2("03_REPS_750Hr_Participation_"+u.fr+".json",b7)
l.$2("04_GPS_Mileage_Audit_Log_"+u.fr+".csv",B.c.Z(r,"\n"))
l.$2("05_Expense_Receipt_Vault_Index_"+u.fr+".csv",B.c.Z(q,"\n"))}b8=A.eMW().mQ(m)
if(b8==null){x=1
break}r=""+u.fr
b9=s?"CRA_T776_Audit_Defense_Package_"+r+".zip":"CPA_Audit_Defense_Package_"+r+".zip"
r=new Uint8Array(A.ks(b8))
q=""+u.fr
x=4
return A.b(A.Hf(r,b9,"application/zip",s?"CRA Form T776 Audit Defense Package ("+q+")":"IRS Schedule E & CPA Audit Defense Package ("+q+")",null),$async$X0)
case 4:if(c2.e==null){x=1
break}t=c2.F(t).f
r=B.bj.h(0,y.e.i("aG.T").a(700))
r.toString
t.O(A.aK(null,null,null,r,null,B.k,null,A.c("Exported "+b9+" (5 audit files, "+B.e.p(b8.length/1024,1)+" KB)!",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$X0,w)},
acM(d){return this.bIu(d)},
bIu(d){var x=0,w=A.j(y.H),v=this,u
var $async$acM=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u={}
u.a=u.b=!0
u.c=!1
u.d=null
x=2
return A.b(A.aN(null,null,!0,null,new C.cuK(u,v,d),d,null,!0,!0,y.H),$async$acM)
case 2:return A.h(null,w)}})
return A.i($async$acM,w)},
N3(d,e,f){var x,w=null,v=this.c
v.toString
x=A.q(v).ax
v=x.rx
return new A.aZ(D.atL,A.ay(new A.M(B.a8,A.A(A.a([A.c(d,w,w,w,w,A.O(w,w,v==null?x.k3:v,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.ab,A.c(e,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.x,B.i,B.j,0,B.l),w),w,w,w,w,w),w)}}
C.WX.prototype={
a_(){return new C.ag2(new C.be0(new A.ar()),D.aga)},
gah(){return null}}
C.ag2.prototype={
a6(){this.aa()
this.Ge()},
Ge(){var x=0,w=A.j(y.H),v,u=this,t
var $async$Ge=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.ddz(u))
u.a.toString
x=3
return A.b(u.d.Er(null),$async$Ge)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.ddA(u,t))
case 1:return A.h(v,w)}})
return A.i($async$Ge,w)},
ZK(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$ZK=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.ddO(u))
u.a.toString
x=3
return A.b(u.d.a4I(null),$async$ZK)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.ddP(u))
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
r=B.bj.h(0,y.e.i("aG.T").a(800))
r.toString
s.O(A.aK(null,null,null,r,null,B.k,null,A.c("CRA Form T776 Line 8710: Posted "+A.k(q)+" deductible interest entry(ies) ($"+B.e.p(p,2)+" CAD; "+A.k(o)+" already posted this month).",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
x=6
return A.b(u.Ge(),$async$ZK)
case 6:case 5:case 1:return A.h(v,w)}})
return A.i($async$ZK,w)},
Gw(d){return this.bIK(d)},
bIJ(){return this.Gw(null)},
bIK(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Gw=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:h={}
x=3
return A.b(new A.hF(new A.ar()).jp(0),$async$Gw)
case 3:g=f
if(u.c==null){x=1
break}t=d==null
s=t?null:d.c
if(s==null){u.a.toString
r=null}else r=s
if(r==null){s=J.ad(g)
r=s.gb2(g)?s.gS(g).a:null}h.a=r
if(r==null||r<=0){u.c.F(y.q).f.O(D.d_Y)
x=1
break}s=t?null:d.e
if(s==null)s=""
q=$.aq()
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
i=t==null?new A.W(Date.now(),0,!1).aM(31536e9):t}else i=new A.W(Date.now(),0,!1).aM(31536e9)
h.c=i
t=u.c
t.toString
x=6
return A.b(A.aN(null,null,!0,null,new C.ddN(h,u,d,g,new A.E(new A.am(s,B.Q,B.P),q),new A.E(new A.am(o,B.Q,B.P),q),new A.E(new A.am(n,B.Q,B.P),q),new A.E(new A.am(m,B.Q,B.P),q),new A.E(new A.am(l,B.Q,B.P),q),new A.E(new A.am(k,B.Q,B.P),q),new A.E(new A.am(p,B.Q,B.P),q)),t,null,!0,!0,y.y),$async$Gw)
case 6:x=f===!0?4:5
break
case 4:x=7
return A.b(u.Ge(),$async$Gw)
case 7:case 5:case 1:return A.h(v,w)}})
return A.i($async$Gw,w)},
M9(d,e){var x=0,w=A.j(y.H),v=this,u
var $async$M9=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=4
return A.b(A.aN(null,null,!0,null,new C.ddy(d,e),u,null,!0,!0,y.y),$async$M9)
case 4:x=g===!0&&v.c!=null?2:3
break
case 2:x=5
return A.b(v.d.a2j(d.a),$async$M9)
case 5:x=6
return A.b(v.Ge(),$async$M9)
case 6:case 3:return A.h(null,w)}})
return A.i($async$M9,w)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.mr(2,j,"$"),h=B.cQ.h(0,y.e.i("aG.T").a(700))
h.toString
x=y.p
h=A.H(A.a([A.a0(B.pQ,h,j,j),B.M,D.dsI],x),B.m,B.i,B.L,0,j)
w=A.a([],x)
if(k.e.x.length!==0){v=k.r
u=v?j:k.gbKH()
w.push(A.bi(B.a_d,A.c(v?"Posting...":"Post Month Line 8710 Interest",j,j,j,j,j,j,j,j),u,j))}w.push(A.aX(B.dg,j,D.dGZ,new C.ddQ(k),j))
h=A.a([A.a7(B.aq,A.a([h,A.a7(B.O,w,B.V,8,8)],x),B.Z,8,12),B.R],x)
if(k.f)h.push(D.cM9)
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
t=u?B.bM:B.Wx
t=A.a0(t,u?A.q(d).ax.fy:A.q(d).ax.b,j,j)
u=p.d
u=u.length!==0?u+" \u2022 ":""
r=i.R(p.x)
o=B.e.p(p.y,2)
u=A.c(u+p.e+" ("+p.r+") \u2014 "+r+" @ "+o+"%",j,j,j,j,B.aD.fD(B.cX),j,j,j)
r=i.R(p.db)
o=i.R(p.fx)
n=B.e.p(p.fr,0)
m=i.R(p.dy)
l=p.go
l=l!=null?" \u2022 Renews in "+A.k(l)+"d":""
s.push(new A.c6(t,u,A.c("P&I: "+r+"/mo \u2022 Line 8710 Interest: "+o+" ("+n+"% traced) \u2022 Principal: "+m+l,j,j,j,j,B.et.fD(B.cX),j,j,j),A.H(A.a([A.au(j,j,j,B.eK,j,j,new C.ddR(k,p),j,j,j,"Edit Loan",j),A.au(j,j,j,B.ec,j,j,new C.ddS(k,p,i),j,j,j,"Delete Loan",j)],x),B.m,B.i,B.L,0,j),j,!0,j,j,j,j,B.Y,!0,j,j,j,!1,j,j,j,!1,j,j,j,j,j,j,j,j,!0,j,j))}B.c.q(h,s)}}return A.ay(new A.M(B.a8,A.A(h,B.x,B.i,B.j,0,B.l),j),j,j,j,G.TO,j)}}
var z=a.updateTypes(["a9(a9,jJ)","x(jJ)","b0<~>()","m(jJ)","u(jJ,jJ)","u(vr,vr)","x(kL)","c6(kL)","dR(jJ)","u?(jJ)","u(u,jJ)","a9(jJ)","x(vr)","c6(vr)","P<m,aw>(jJ)","c6(jJ)","EE(P<m,@>)","x(hg)"])
C.bi5.prototype={
$1(d){return y.G.a(d).Q},
$S:13}
C.bi6.prototype={
$1(d){return this.b3c(y.G.a(d))},
b3c(d){var x=0,w=A.j(y.W),v,u=2,t=[],s=this,r,q,p
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.f4(d.a),$async$$1)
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
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$$1,w)},
$S:406}
C.bi7.prototype={
$2(d,e){var x,w=y.S
w.a(d)
w.a(e)
x=B.b.aA(d.c,e.c)
return x!==0?x:B.b.aA(d.d,e.d)},
$S:z+4}
C.bi4.prototype={
$1(d){return A.bo(d)*12+A.cf(d)},
$S:2262}
C.bi1.prototype={
$0(){return A.J(y.s,y.i)},
$S:2263}
C.bi2.prototype={
$2(d,e){var x,w,v,u,t,s,r=this
A.a8(d)
y.A.a(e)
x=r.a
w=J.ad(e)
v=w.h(e,x)
if(v==null)return
w=w.gdD(e)
u=w.cp(w,new C.bhZ(x)).bs(0,new C.bi_(),y.i).dG(0)
t=u.length===0?0:B.c.eg(u,new C.bi0())/u.length
s=r.b.h(0,d)
x=s.a
w=r.d.h(0,x)
if(w==null)w="Property "+x
B.c.n(r.c,new C.vr(x,w,s.b,v,t))},
$S:2264}
C.bhZ.prototype={
$1(d){var x=y.n.a(d).a,w=this.a
return x<w&&x>=w-3},
$S:2265}
C.bi_.prototype={
$1(d){return y.n.a(d).b},
$S:2266}
C.bi0.prototype={
$2(d,e){return A.ak(d)+A.ak(e)},
$S:80}
C.bi3.prototype={
$2(d,e){var x=y.t
x.a(d)
return B.e.aA(x.a(e).gTA(),d.gTA())},
$S:z+5}
C.eFV.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bU(new C.eFU(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:7}
C.eFU.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="\u2022"
y.r.a(d)
y.D.a(e)
x=A.q(d).ax
w=A.q(d).ax.a===B.bi
v=j.b
u=y.p
t=A.H(A.a([D.b_L,B.M,A.a2(A.c("Qu\xe9bec Relev\xe9 31 (RL-31) & TAL Rent-Fixing Worksheet ("+v+")",i,i,i,i,i,i,i,i),1)],u),B.m,B.i,B.j,0,i)
s=A.bu(d,B.ba,y.bN).w
r=x.d
if(r==null)r=x.b
r=A.a([A.ab(i,D.dWd,B.E,i,i,new A.ai(r.E(w?0.25:0.45),i,i,A.a6(10),i,i,B.I),i,i,i,i,B.an,i,i,i),B.R],u)
q=j.c
p=J.ad(q)
if(p.gaj(q)){q=x.rx
r.push(new A.M(B.eU,A.c("No occupied Qu\xe9bec (CA-QC) dwellings found for Dec 31, or connect CoreApi to export XML/PDF RL-31 slips.",i,i,i,i,A.O(i,i,q==null?x.k3:q,i,i,i,i,i,i,i,i,12.5,i,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),i))}else for(q=p.gap(q);q.A();){p=q.gG(q)
o=A.c(p.b+" \u2014 Dwelling #"+p.c,i,i,i,i,B.ax,i,i,i)
n=A.c("Dec 31 Tenants: "+p.d+" \u2022 "+p.e,i,i,i,i,i,i,i,i)
r.push(new A.c6(B.uC,o,n,A.be(i,i,A.c(p.f?"RL-31 Issued":"Ready",i,i,i,i,i,i,i,i),i,i,i,i,i,i,B.a0),i,!0,i,i,i,i,B.Y,!0,i,i,i,!1,i,i,i,!1,i,i,i,i,i,i,i,i,!0,i,i))}r.push(B.bt)
r.push(D.dxt)
r.push(B.R)
q=j.d
p=j.e
o=j.f
r.push(new A.b6(A.a([A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),q,i,i,i,i,i,2,D.bhg,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),p,i,i,i,i,i,2,D.biQ,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.aI,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),o,i,i,i,i,i,2,D.bmg,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.W)
n=j.r
m=j.w
l=j.x
r.push(new A.b6(A.a([A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),n,i,i,i,i,i,2,D.bm1,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),m,i,i,i,i,i,2,D.brk,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i),A.Y(i,B.v,!1,i,!0,B.k,i,A.Z(),l,i,i,i,i,i,2,D.bhZ,B.o,!0,i,!0,i,!1,i,B.B,i,i,i,i,B.ai,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.C,i,i,i,i)],u),640,12,12,i,i))
r.push(B.W)
k=j.a
r.push(new A.dA(B.d4,i,i,A.bi(D.bbQ,D.dLu,new C.eFR(k,q,d,j.y,o,n,m,l,p,e),i),i))
if(k.a!=null){q=B.ak.E(w?0.2:0.1)
p=A.a6(10)
o=A.b3(B.ak,1)
n=j.z
n=A.c("TAL Recommended Rent: "+n.R(k.a.c)+"/mo (+"+n.R(k.a.b)+"/mo \u2022 +"+B.e.p(k.a.d,2)+"%)",i,i,i,i,A.aD(B.co),i,i,i)
m=k.a
B.c.q(r,A.a([B.G,A.ab(i,A.A(A.a([n,B.as,A.c(m.e+" Tenant response window: "+m.f+" days.",i,i,i,i,B.b3,i,i,i)],u),B.x,B.i,B.j,0,B.l),B.E,i,i,new A.ai(q,i,o,p,i,i,B.I),i,i,i,i,B.bf,i,i,i)],u))}r=A.bb(A.A(r,B.ad,B.i,B.L,0,B.l),i,B.o,i,i,i,B.T)
u=A.a([],u)
if(k.a!=null)u.push(A.aI(B.i1,i,D.dyg,new C.eFS(k,v,j.z,d),i))
u.push(A.bO(B.bP,new C.eFT(d),i))
return A.aR(u,new A.aZ(new A.b9(0,720,0,s.a.b*0.82),r,i),i,i,t,i)},
$S:8}
C.eFR.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:n=A.bk(u.b.a.a)
if(n==null)n=0
if(n<=0){u.c.F(y.q).f.O(D.d_M)
x=1
break}t=A.bk(u.e.a.a)
if(t==null)t=0
s=A.bk(u.f.a.a)
if(s==null)s=0
r=A.bk(u.r.a.a)
if(r==null)r=0
q=A.bk(u.w.a.a)
if(q==null)q=0
p=A.aH(B.b.j(u.x.a.a),null)
if(p==null)p=1
x=3
return A.b(u.d.a2W(n,r,q,t,s,p),$async$$0)
case 3:o=e
if(u.c.e!=null)u.y.$1(new C.eFQ(u.a,o))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.eFQ.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.eFS.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=""+v.b
t=v.c
s=v.a
r="AVIS DE MODIFICATION DU BAIL (Art. 1942 C.c.Q.)\nTax Year: "+u+"\nCurrent Rent: "+t.R(s.a.a)+"\nProposed New Monthly Rent: "+t.R(s.a.c)+" (+"+B.e.p(s.a.d,2)+"%)\n"+s.a.e
x=2
return A.b(A.d2(new A.d_(r)),$async$$0)
case 2:x=3
return A.b(A.h4(r,"Quebec_TAL_Art1942_Notice_"+u+".txt","text/plain;charset=utf-8","Qu\xe9bec TAL Art. 1942 C.c.Q. Lease Modification Notice ("+u+")",null),$async$$0)
case 3:u=v.d
if(u.e!=null)u.F(y.q).f.O(D.cZk)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.eFT.prototype={
$0(){A.X(this.a,!1).L(null,y.X)
return null},
$S:0}
C.cuw.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
C.cux.prototype={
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
C.cuy.prototype={
$0(){var x=this.a
x.dy="Could not load rent roll: "+A.k(this.b)
x.dx=!1},
$S:0}
C.cuO.prototype={
$0(){var x,w,v=null,u=this.a,t=A.ac(u,!0,y.w),s=A.ac(u,!0,y.J)
u=t==null
if(u)x=v
else x=t.ha(s==null?v:s.gd6())
if(x!==!0)return"CRA Form T776 Tax Bundler (#7)"
if(u)w=v
else{u=t.JM(s==null?v:s.gd6())
w=u}return(w==null?"CA":w)==="US"?"IRS Schedule E Tax Bundler (#7)":"CRA T776 & Schedule E Tax Bundler (#7)"},
$S:51}
C.cuP.prototype={
$0(){return A.an(this.a).U(0,"/payments/new",null)},
$S:0}
C.ct7.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).f},
$S:z+0}
C.ct8.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).r},
$S:z+0}
C.ct9.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gakn()},
$S:z+0}
C.ctd.prototype={
$2(d,e){var x
A.ak(d)
x=y.S.a(e).w
return d+(x>0?x:0)},
$S:z+0}
C.cte.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.amt(v.a,u.y,u.Q,null,u.at,u.f,u.w,u.b,u.c,u.r,u.a,u.d),$async$$0)
case 2:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctf.prototype={
$1(d){var x=this.a
return x.l(new C.ct6(x))},
$S:3}
C.ct6.prototype={
$0(){return this.a.db="All"},
$S:0}
C.ctg.prototype={
$1(d){var x,w,v=null
y.U.a(d)
x=d.a
w=this.a
return A.cF(v,v,A.c(x+": $"+B.e.p(d.b,0),v,v,v,v,A.aD(v),v,v,v),v,new C.ct5(w,d),w.db===x,v,v)},
$S:850}
C.ct5.prototype={
$1(d){var x=this.a
return x.l(new C.ct2(x,this.b))},
$S:3}
C.ct2.prototype={
$0(){return this.a.db=this.b.a},
$S:0}
C.cth.prototype={
$1(d){return y.E.a(d).ax===this.a.db},
$S:z+6}
C.cti.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
y.E.a(d)
x=d.y
w=x>0
v=w?B.bM:B.da
if(w){u=y.e.i("aG.T")
if(q.b){u=B.aG.h(0,u.a(300))
u.toString}else{u=B.aG.h(0,u.a(700))
u.toString}}else if(q.b){u=B.h4.h(0,y.f.i("aG.T").a(200))
u.toString}else{u=B.aw.h(0,y.e.i("aG.T").a(700))
u.toString}u=A.a0(v,u,p,p)
v=A.c(d.c+" \u2022 "+d.d+" \u2014 "+d.e,p,p,p,p,B.aD,p,p,p)
x=B.e.p(x,2)
t=d.ay
s=t.length===0
r=s?"None":t
r=A.c("Balance: $"+x+" \u2022 "+d.at+"d past due \u2022 Recommended: "+r,p,p,p,p,A.aD(p),p,p,p)
if(w)x=A.bi(B.lc,A.c(!s?t:"Serve Statutory Notice",p,p,p,p,p,p,p,p),new C.ct4(q.a,q.c,d),p)
else x=p
return A.bw(!1,B.Y,!0,p,!0,p,p,p,!0,p,p,u,p,p,p,p,p,p,!1,p,p,p,p,p,r,p,v,p,p,x,p)},
$S:z+7}
C.ct4.prototype={
$0(){return this.a.Zk(this.b,this.c)},
$S:0}
C.ctj.prototype={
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
p=B.e.p(d.gb0f(),0)
o=h.c
n=y.e
m=n.i("aG.T")
if(o){m=B.bE.h(0,m.a(300))
m.toString}else{m=B.bE.h(0,m.a(800))
m.toString}m=A.cj(A.c("-$"+p,g,g,g,g,A.aD(A.O(g,g,m,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.gakn(),0)
if(o){l=B.h4.h(0,y.f.i("aG.T").a(200))
l.toString}else{l=B.aw.h(0,n.i("aG.T").a(800))
l.toString}l=A.cj(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,l,g,g,g,g,g,g,g,g,g,g,g,B.a4,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.gqh(),0)
if(d.gqh()>0){k=n.i("aG.T")
if(o){k=B.bE.h(0,k.a(300))
k.toString}else{k=B.bE.h(0,k.a(900))
k.toString}}else{k=h.b
j=k.rx
k=j==null?k.k3:j}p=A.cj(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,k,g,g,g,g,g,g,g,g,g,g,g,d.gqh()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
k=B.e.p(d.gqi(),0)
if(d.gqi()>0){j=n.i("aG.T")
if(o){j=B.aG.h(0,j.a(300))
j.toString}else{j=B.aG.h(0,j.a(700))
j.toString}}else{j=h.b
i=j.rx
j=i==null?j.k3:i}k=A.cj(A.c("$"+k,g,g,g,g,A.aD(A.O(g,g,j,g,g,g,g,g,g,g,g,g,g,g,d.gqi()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
j=w?x:0
j=B.e.p(j-d.gqh()-d.gqi(),0)
i=w?x:0
if(i-d.gqh()-d.gqi()>0){n=n.i("aG.T")
if(o){o=B.aG.h(0,n.a(200))
o.toString}else{o=B.aG.h(0,n.a(900))
o.toString}}else{o=h.b
n=o.rx
o=n==null?o.k3:n}x=w?x:0
w=A.cj(A.c("$"+j,g,g,g,g,A.aD(A.O(g,g,o,g,g,g,g,g,g,g,g,g,g,g,x-d.gqh()-d.gqi()>0?B.K:B.b7,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
return A.mi(A.a([t,s,r,q,m,l,p,k,w,A.cj(v?A.bi(B.lc,D.dGi,new C.ct3(h.a,h.d,d),g):D.ayK,g)],y.F),u,g,!1)},
$S:z+8}
C.ct3.prototype={
$0(){return this.a.abw(this.b,this.c)},
$S:0}
C.ctk.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gb0f()},
$S:z+0}
C.cta.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gqh()},
$S:z+0}
C.ctb.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).gqi()},
$S:z+0}
C.ctc.prototype={
$2(d,e){var x
A.ak(d)
y.S.a(e)
x=e.w
x=x>0?x:0
return d+(x-e.gqh()-e.gqi())},
$S:z+0}
C.csK.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.csL.prototype={
$1(d){return y.S.a(d).c===this.a.f},
$S:z+1}
C.csM.prototype={
$1(d){return y.S.a(d).b},
$S:z+9}
C.ct1.prototype={
$1(d){var x=this.a
return d.gaR()===x.y&&d.gb1()===x.z},
$S:2268}
C.csU.prototype={
$2(d,e){A.ak(d)
y.S.a(e)
return d+(this.a?e.gakn():e.r)},
$S:z+0}
C.csV.prototype={
$1(d){var x
y.o.a(d)
if(this.b.$1(d.x))x=this.a.f==null||J.cD(this.c,new C.csJ(d))
else x=!1
return x},
$S:17}
C.csJ.prototype={
$1(d){return y.S.a(d).c===this.a.r},
$S:z+1}
C.csW.prototype={
$2(d,e){A.ak(d)
y.o.a(e)
return d+B.t.an(e.y.bj(e.x).a,6e7)/60},
$S:82}
C.csX.prototype={
$1(d){var x
y._.a(d)
if(this.b.$1(d.x))x=this.a.f==null||this.c.m(0,d.b)
else x=!1
return x},
$S:48}
C.csY.prototype={
$2(d,e){return A.ak(d)+y._.a(e).r},
$S:141}
C.csZ.prototype={
$0(){var x=this
return x.a.btU(x.b,x.e,x.d,x.f,x.c,x.r,x.w)},
$S:0}
C.ct_.prototype={
$1(d){var x
A.aa(d)
if(d!=null){x=this.a
x.l(new C.csI(x,d))}},
$S:4}
C.csI.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.ct0.prototype={
$1(d){var x
A.aa(d)
if(d!=null){x=this.a
x.l(new C.csH(x,d))}},
$S:4}
C.csH.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.csN.prototype={
$0(){var x=this.b,w=this.a
w.l(new C.csG(w,A.aV(A.bo(x),A.cf(x)-1,1,0,0,0,0)))},
$S:0}
C.csG.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bo(w)
x.z=A.cf(w)},
$S:0}
C.csO.prototype={
$0(){var x=this.a
x.l(new C.csF(x,this.b))},
$S:0}
C.csF.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bo(w)
x.z=A.cf(w)},
$S:0}
C.csP.prototype={
$1(d){var x=null
A.a8(d)
return A.bd(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.csQ.prototype={
$1(d){var x=this.a
x.l(new C.csE(x,A.K(d)))},
$S:9}
C.csE.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.csR.prototype={
$1(d){var x=this.a
return x.l(new C.csD(x,A.ak(d)))},
$S:67}
C.csD.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.csS.prototype={
$1(d){var x=this.a
return x.l(new C.csC(x,A.ak(d)))},
$S:67}
C.csC.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.csT.prototype={
$1(d){var x=this.a
return x.l(new C.csB(x,A.ak(d)))},
$S:67}
C.csB.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cuv.prototype={
$1(d){var x,w,v=null
y.r.a(d)
x=this.b
w=A.hb(x,M.OV)
return A.aR(A.a([A.aJ(!1,B.bP,v,v,!0,v,v,new C.cus(d),v,v),A.aI(B.jg,v,D.dVF,new C.cut(this.c,x),v),A.aX(B.nV,v,D.dUc,new C.cuu(this.a,x,d),v)],y.p),new A.aZ(B.n4,w,v),v,v,D.dOQ,v)},
$S:11}
C.cus.prototype={
$0(){A.X(this.a,!1).L(null,y.X)
return null},
$S:0}
C.cut.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.h4(v.b,"Owner_Distribution_Statement_"+A.bJ("yyyy_MM",null).R(u)+".txt","text/plain;charset=utf-8","Owner Distribution Statement ("+A.bJ("MMMM yyyy",null).R(u)+")",null),$async$$0)
case 2:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cuu.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.d2(new A.d_(u.b)),$async$$0)
case 3:t=u.c
if(t.e==null||u.a.c==null){x=1
break}A.X(t,!1).L(null,y.X)
u.a.c.F(y.q).f.O(D.d0h)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctW.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Total Capitalized Cost Basis: $",a0="CRA Form T776 (Statement of Real Estate Rentals) Line-by-Line Tax Matrix ("
y.v.a(a2)
x=a2.b
w=f.b
v=e
if(w){if(!(x==null)){v=x.ax
v=v.gdD(v)
v=v.dG(v)}u=v}else{if(!(x==null)){v=x.at
v=v.gdD(v)
v=v.dG(v)}u=v}if(u==null)u=A.a([],y.cW)
B.c.b7(u,new C.ctC())
t=B.c.b_(u,0,new C.ctD(),y.i)
if(w)v="CRA Form T776 Tax Bundler"
else v=f.c&&!f.d?"IRS Schedule E Tax Bundler":"CRA Form T776 & Schedule E Tax Bundler"
s=A.q(a1).ok.r
v=A.c(v,e,e,e,e,s==null?e:s.aZ(B.K),e,e,e)
s=f.a
r=s.fr
q=A.a([],y.u)
for(p=A.bo(new A.W(Date.now(),0,!1)),o=y.c;p>=A.bo(new A.W(Date.now(),0,!1))-5;--p)q.push(new A.S(p,A.c("Tax year "+p,e,e,e,e,B.et.fD(B.cX),e,e,e),B.S,e,o))
o=f.c
r=A.hn(e,e,e,e,!1,!1,q,new C.ctE(s,o),e,e,r,y.s)
q=A.aI(B.Yq,e,D.dIq,new C.ctO(a1),e)
n=u.length===0&&s.fy==null?e:new C.ctP(s,o,u,a1)
m=!o
l=y.p
n=A.a([v,r,q,A.aX(B.J7,e,A.c(m?"Export T776 CSV":"Export CPA CSV",e,e,e,e,e,e,e,e),n,e)],l)
if(s.fy!=null||u.length!==0)n.push(A.aI(D.b4e,e,A.c(m?"Export T776 JSON":"Export CPA JSON",e,e,e,e,e,e,e,e),new C.ctQ(s,o,x,t,u,a1),e))
n.push(A.aX(D.bbK,e,D.dGf,new C.ctR(s,a1),e))
n.push(A.bi(B.a03,A.c(w?"CRA Audit Defense Dossier":"IRS Audit Defense Dossier",e,e,e,e,e,e,e,e),new C.ctS(s,w,a1),e))
n.push(A.bi(B.ue,D.dzw,new C.ctT(s,a1),e))
n.push(A.bi(D.b8Q,A.c(w?"CapEx & CRA CCA Wizard":"CapEx & Depreciation Wizard ($2,500 Safe Harbor)",e,e,e,e,e,e,e,e),new C.ctU(s,a1),e))
v=s.k3
r=v?e:s.gbWv()
q=v?B.cs:B.up
n.push(A.bi(q,A.c(v?"Uploading Receipt...":"Attach Receipt Photo ("+J.al(s.k2)+")",e,e,e,e,e,e,e,e),r,e))
v=f.d
if(v)B.c.q(n,A.a([A.aI(D.b7g,e,D.dnQ,new C.ctV(a1),e),A.aI(D.aZV,e,D.drM,new C.ctF(a1),e),A.aI(D.b16,e,A.c("Tax-Year Lock ("+s.fr+")",e,e,e,e,e,e,e,e),new C.ctG(s,a1),e),A.aI(B.qd,e,D.dpu,new C.ctH(s,a1),e)],l))
r=A.a7(B.O,n,B.Z,12,12)
q=f.e
n=q.d
if(n==null)n=q.b
k=f.f
n=n.E(k?0.25:0.45)
j=A.a0(B.y5,q.b,e,28)
i=s.ch
h=i.a
h=A.c(w?"CRA Capital Cost Allowance (CCA) Asset Schedule ("+h+")":"MACRS / CRA CCA Asset Depreciation Schedule ("+h+")",e,e,e,e,B.co,e,e,e)
i=i.c
i=w?d+B.e.p(i,2)+" \u2022 Current Year CCA Deduction (T776 Line 9936): $"+B.e.p(s.ch.d,2)+" ("+s.ch.f.length+" assets)":d+B.e.p(i,2)+" \u2022 Current Year Deduction (Line 18 / 9936): $"+B.e.p(s.ch.d,2)+" \u2022 IRS Sec. 1.263(a)-1(f) De Minimis Safe Harbor (<= $2,500): $"+B.e.p(s.ch.e,2)+" ("+s.ch.f.length+" assets)"
n=A.a([r,B.U,A.ay(A.bw(!1,e,e,e,!0,e,e,e,!0,e,e,j,e,e,e,e,e,e,!1,e,e,e,e,e,A.c(i,e,e,e,e,A.aD(B.b3),e,e,e),e,h,e,e,A.aI(B.YG,e,D.du7,new C.ctI(s,a1),e),e),e,n,e,e,e),B.U],l)
r=s.fy
if(r!=null&&r.Q.length!==0){if(w)j=a0+s.fr+")"
else{j=o&&!v
i=""+s.fr
j=j?"IRS Form 1040 Schedule E Line-by-Line Tax Matrix ("+i+")":"IRS Form 1040 Schedule E & CRA Form T776 Line-by-Line Tax Matrix ("+i+")"}j=A.c(j,e,e,e,e,B.bY,e,e,e)
i=w?"Gross Rents":"Line 3 Rents"
r=A.be(e,e,A.c(i+": $"+B.e.p(r.e,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
i=w?"Total T776 Expenses":"Line 20 Expenses"
i=A.be(e,e,A.c(i+": $"+B.e.p(s.fy.f,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
if(s.fy.w>=0)h=B.ak.E(k?0.25:0.14)
else h=B.bU.E(k?0.25:0.14)
g=w?"Net Rental Income (Line 9946)":"Net Schedule E"
g=A.a7(B.aq,A.a([j,A.a7(B.O,A.a([r,i,A.be(e,h,A.c(g+": $"+B.e.p(s.fy.w,2),e,e,e,e,A.aD(B.r8),e,e,e),e,e,e,e,e,e,e)],l),B.V,6,8)],l),B.Z,8,12)
h=A.a([],y.C)
if(o)h.push(D.aEZ)
h.push(A.eS8(A.c(w?"Expense Category Description":"Schedule E Category Description",e,e,e,e,e,e,e,e),!1))
if(v)h.push(D.SP)
h.push(D.aFv)
h.push(D.aF1)
r=s.fy.Q
j=A.C(r)
i=j.i("y<1,dR>")
r=A.t(new A.y(r,j.i("dR(1)").a(new C.ctJ(s,o,v,w)),i),i.i("T.E"))
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([g,B.W,A.bb(A.o7(e,h,42,36,e,38,r,!0),e,B.o,e,e,e,B.ar)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}else if(w&&x!=null&&u.length!==0){r=A.c(a0+s.fr+")",e,e,e,e,B.bY,e,e,e)
j=x.e
i=A.be(e,e,A.c("Gross Rents (Line 8299): $"+B.e.p(j,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
h=A.be(e,e,A.c("Total T776 Expenses: $"+B.e.p(t,2),e,e,e,e,A.aD(B.be),e,e,e),e,e,e,e,e,e,e)
j-=t
if(j>=0)g=B.ak.E(k?0.25:0.14)
else g=B.bU.E(k?0.25:0.14)
j=A.a7(B.aq,A.a([r,A.a7(B.O,A.a([i,h,A.be(e,g,A.c("Net Rental Income (Line 9946): $"+B.e.p(j,2),e,e,e,e,A.aD(B.r8),e,e,e),e,e,e,e,e,e,e)],l),B.V,6,8)],l),B.Z,8,12)
g=A.C(u)
h=g.i("y<1,dR>")
r=A.t(new A.y(u,g.i("dR(1)").a(new C.ctK()),h),h.i("T.E"))
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([j,B.W,A.bb(A.o7(e,D.cil,42,36,e,38,r,!0),e,B.o,e,e,e,B.ar)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}if(m)B.c.q(n,A.a([new A.eu(new C.ctL(s,q),e),B.U],l))
if(o&&s.go!=null){r=s.go
m=A.c("IRS 750-Hour Real Estate Professional (REP) & Material Participation Tracker ("+r.a+")",e,e,e,e,B.bY,e,e,e)
if(r.at)r=B.ak.E(k?0.25:0.14)
else r=B.bA.E(k?0.25:0.18)
j=s.go
j=j.at?"750-Hr REP Qualified":B.e.p(j.e,1)+" / 750.0 hrs ("+B.e.p(s.go.y,1)+"%)"
j=A.a7(B.aq,A.a([m,A.be(e,r,A.c(j,e,e,e,e,A.aD(B.du),e,e,e),e,e,e,e,e,e,e)],l),B.V,8,12)
r=B.e.al(s.go.e/750,0,1)
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.A(A.a([j,B.R,A.ok(e,A.a6(4),e,8,r),B.R,A.c("Rental Operations: "+B.e.p(s.go.f,1)+"h \u2022 Travel ("+B.e.p(s.go.ay,0)+" mi): "+B.e.p(s.go.r,1)+"h \u2022 50%+ Personal Services Test: "+B.e.p(s.go.x,1)+"% \u2022 Linked Work Orders: "+s.go.ch,e,e,e,e,A.aD(B.b3),e,e,e)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e),B.U],l))}if(v)r=x!=null||s.fy!=null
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
B.c.q(n,A.a([A.ay(new A.M(B.a8,A.eRU(j,i,m,s.ch.d,r),e),e,e,e,e,e),B.U],l))}r=f.r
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
B.c.q(n,A.a([new A.a4z(v,m,j,r,o==null?B.qC:o,e),B.U],l))}if(a2.a!==B.xn)n.push(B.bL)
else if(x==null)n.push(D.axA)
else if(u.length===0)n.push(A.ay(A.bw(!1,e,e,e,!0,e,e,e,!0,e,e,K.zo,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,A.c("No deductible expenses, supplies or mileage recorded for "+s.fr+".",e,e,e,e,e,e,e,e),e,e,e,e),e,e,e,e,e))
else{v=A.C(u)
v=A.t(new A.y(u,v.i("w(1)").a(new C.ctM()),v.i("y<1,w>")),y.l)
v.push(B.aR)
r=x.y
r=A.c(w?"Total CRA Form T776 Deductible ("+B.e.p(r*1.60934,1)+" km Line 9281 included)":"Total deductible ("+B.e.p(r,1)+" mi @ $"+B.e.p(x.d,2)+"/mi included)",e,e,e,e,B.ax,e,e,e)
o=B.e.p(t,2)
if(k){w=B.h4.h(0,y.f.i("aG.T").a(200))
w.toString}else{w=B.aw.h(0,y.e.i("aG.T").a(800))
w.toString}v.push(A.bw(!1,e,e,e,!0,e,e,e,!0,e,e,e,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,r,e,e,A.c("$"+o,e,e,e,e,A.aD(A.O(e,e,w,e,e,e,e,e,e,e,e,18,e,e,B.K,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e))
n.push(A.ay(new A.M(B.a8,A.A(v,B.m,B.i,B.j,0,B.l),e),e,e,e,e,e))}if(J.bW(s.k2)){w=A.c("Synced Expense Receipt Vault ("+J.al(s.k2)+" in CoreApi /api/Media)",e,e,e,e,B.bY,e,e,e)
v=J.kx(s.k2,8)
r=v.$ti
o=r.i("y<T.E,dl>")
v=A.t(new A.y(v,r.i("dl(T.E)").a(new C.ctN(s,a1,q)),o),o.i("T.E"))
B.c.q(n,A.a([B.U,A.ay(new A.M(B.a8,A.A(A.a([w,B.G,A.a7(B.O,v,B.V,12,12)],l),B.x,B.i,B.j,0,B.l),e),e,e,e,e,e)],l))}return A.bb(new A.cm(A.A(n,B.x,B.i,B.j,0,B.l),1480,e,e),e,B.o,B.aH,e,e,B.T)},
$S:2269}
C.ctC.prototype={
$2(d,e){var x=y.U
return B.b.aA(x.a(d).a,x.a(e).a)},
$S:260}
C.ctD.prototype={
$2(d,e){return A.ak(d)+y.U.a(e).b},
$S:483}
C.ctE.prototype={
$1(d){var x,w,v,u
A.aa(d)
if(d==null)return
x=this.a
w=this.b
x.l(new C.ctz(x,d,w))
v=y.as
x.d.aBB(d).c7(new C.ctA(x),v)
if(w){u=$.dU().a
A.a9M(u,d).c7(new C.ctB(x),v)
A.Yf(u,!0,d).c7(new C.ctt(x),v)}},
$S:4}
C.ctz.prototype={
$0(){var x=this.a,w=this.b
x.fr=w
x.fx=A.a9L(45,null,w)
if(!this.c)x.go=x.fy=null},
$S:0}
C.ctA.prototype={
$1(d){var x
y.a.a(d)
x=this.a
if(x.c!=null)x.l(new C.ctp(x,d))},
$S:2270}
C.ctp.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.ctB.prototype={
$1(d){var x
y.M.a(d)
x=this.a
if(x.c!=null)x.l(new C.cto(x,d))},
$S:2271}
C.cto.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.ctt.prototype={
$1(d){var x
y.Q.a(d)
x=this.a
if(x.c!=null)x.l(new C.ctn(x,d))},
$S:2272}
C.ctn.prototype={
$0(){return this.a.go=this.b},
$S:0}
C.ctO.prototype={
$0(){return A.an(this.a).U(0,"/property-profitability",null)},
$S:0}
C.ctP.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:j=!u.b
if(j){t=u.a
s=t.fy
r="CRA T776 Line,Category Description,Transactions,AmountCAD\n"
if(s!=null&&s.Q.length!==0){for(s=s.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.a1)(s),++p){o=s[p]
n=t.YR(o.b)
r+='"'+n+'","'+A.bH(o.c,'"','""')+'",'+o.e+","+B.e.p(o.d,2)+"\n"}t=r}else{for(t=u.c,s=t.length,p=0;p<t.length;t.length===s||(0,A.a1)(t),++p){m=t[p]
r+='"'+A.bH(m.a,'"','""')+'","CRA Form T776",1,'+B.e.p(m.b,2)+"\n"}t=r}l=t.charCodeAt(0)==0?t:t}else{t=u.a.fy
l=t!=null&&t.as.length!==0?t.as:new C.cty(u.c).$0()}x=3
return A.b(A.d2(new A.d_(l)),$async$$0)
case 3:t=u.a.fr
k=j?"01_CRA_Form_T776_Summary_"+t+".csv":"01_IRS_Schedule_E_Summary_"+t+".csv"
t=""+t
x=4
return A.b(A.h4(l,k,"text/csv;charset=utf-8",j?"CRA Form T776 Summary ("+t+")":"Schedule E CPA CSV ("+t+")",null),$async$$0)
case 4:t=u.d
if(t.e==null){x=1
break}t=t.F(y.q).f
t.O(A.aK(null,null,null,null,null,B.k,null,A.c(j?"CRA Form T776 CPA CSV exported & copied to clipboard":"Schedule E CPA CSV package exported & copied to clipboard",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cty.prototype={
$0(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0,u="TaxLine,Amount\n";v<x.length;x.length===w||(0,A.a1)(x),++v){t=x[v]
u+='"'+t.a+'",'+B.e.p(t.b,2)+"\n"}return u.charCodeAt(0)==0?u:u},
$S:51}
C.ctQ.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.e(function(a0,a1){if(a0===1)return A.f(a1,w)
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
s.push(A.ax(["craT776Line",e.YR(j.b),"description",j.c,"transactions",j.e,"amountCad",j.d],m,l))}else for(o=u.e,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.a1)(o),++k){i=o[k]
s.push(A.ax(["craT776Line",i.a,"amountCad",i.b],m,l))}h=A.a0B(A.ax(["jurisdiction","CA-CRA","form","CRA Form T776 \u2014 Statement of Real Estate Rentals","currency","CAD","taxYear",t,"grossRentalIncome",r,"totalT776Expenses",q,"ccaClaimLine9936",p.d,"netRentalIncomeLine9946",d,"t776Lines",s],y.N,y.K),null,"  ")}else{h=d==null?null:d.at
if(h==null)h="{}"}x=3
return A.b(A.d2(new A.d_(h)),$async$$0)
case 3:e=e.fr
g=f?"CRA_Form_T776_Bundle_"+e+".json":"IRS_Schedule_E_Bundle_"+e+".json"
e=""+e
x=4
return A.b(A.h4(h,g,"application/json;charset=utf-8",f?"CRA Form T776 JSON Bundle ("+e+")":"Schedule E CPA JSON Bundle ("+e+")",null),$async$$0)
case 4:e=u.f
if(e.e==null){x=1
break}e=e.F(y.q).f
e.O(A.aK(null,null,null,null,null,B.k,null,A.c(f?"CRA Form T776 CPA JSON bundle downloaded & copied to clipboard":"Schedule E CPA JSON bundle downloaded & copied to clipboard",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctR.prototype={
$0(){return this.a.X0(this.b)},
$S:0}
C.ctS.prototype={
$0(){var x,w=this.b?"CA":"US",v=this.c,u=A.an(v),t=this.a
if(u!=null)u.cm("/audit-defense-dossier?year="+t.fr+"&country="+w,y.X)
else{x=y.H
A.X(v,!1).cm(A.eT(new C.ctx(t,w),null,x),x)}},
$S:0}
C.ctx.prototype={
$1(d){y.r.a(d)
return A.anF(this.b,this.a.fr)},
$S:474}
C.ctT.prototype={
$0(){return this.a.acM(this.b)},
$S:0}
C.ctU.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.b
x=2
return A.b(A.aN(null,null,!0,null,new C.ctw(),t,null,!0,!0,y.P),$async$$0)
case 2:s=e
if(s!=null&&t.e!=null){t=t.F(y.q).f
u=J.n(s,"assetName")
t.O(A.aK(null,null,null,null,null,B.k,null,A.c('Promoted CapEx Asset "'+A.k(u==null?"":u)+'" & updated Depreciation Schedule!',null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
v.a.FY()}return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctw.prototype={
$1(d){y.r.a(d)
return B.F7},
$S:464}
C.ctV.prototype={
$0(){return A.amq(this.a,null)},
$S:0}
C.ctF.prototype={
$0(){return A.a2Q(this.a,null)},
$S:0}
C.ctG.prototype={
$0(){return A.amr(this.b,null,this.a.fr)},
$S:0}
C.ctH.prototype={
$0(){return C.aRi(this.b,this.a.fr)},
$S:0}
C.ctI.prototype={
$0(){var x=0,w=A.j(y.H),v=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aN(null,null,!0,null,new C.ctv(),v.b,null,!0,!0,y.P),$async$$0)
case 2:if(e!=null)v.a.FY()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctv.prototype={
$1(d){y.r.a(d)
return B.F7},
$S:464}
C.ctJ.prototype={
$1(d){var x,w,v=this,u=null
y.bZ.a(d)
x=A.a([],y.F)
if(v.b)x.push(A.cj(A.c("Line "+d.b,u,u,u,u,B.ax,u,u,u),u))
x.push(A.cj(A.c(d.c,u,u,u,u,u,u,u,u),u))
if(v.c){w=v.a.YR(d.b)
x.push(A.cj(A.c(w,u,u,u,u,A.O(u,u,u,u,u,u,u,u,u,u,u,u,u,u,v.d?B.K:B.b7,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))}x.push(A.cj(A.c(""+d.e,u,u,u,u,A.aD(u),u,u,u),u))
x.push(A.cj(A.c("$"+B.e.p(d.d,2),u,u,u,u,A.aD(B.aD),u,u,u),u))
return A.mi(x,u,u,!1)},
$S:2273}
C.ctK.prototype={
$1(d){var x=null
y.U.a(d)
return A.mi(A.a([A.cj(A.c(d.a,x,x,x,x,B.ax,x,x,x),x),A.cj(A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.aD),x,x,x),x)],y.F),x,x,!1)},
$S:2274}
C.ctL.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.r.a(d)
x=null
try{x=A.ac(d,!0,y.bF)}catch(w){}v=x
v=v==null?r:v.e
if(v==null)v=B.ji
u=this.a
v=J.ao(v,new C.cts(u))
t=A.t(v,v.$ti.i("r.E"))
s=B.c.b_(t,0,new C.ctu(),y.i)
v=A.a0(B.fc,this.b.b,r,28)
u=A.c("CRA Active Management Hours & Rental Operations Log ("+u.fr+")",r,r,r,r,B.OQ,r,r,r)
return A.ay(A.bw(!1,r,r,r,!0,r,r,r,!0,r,r,v,r,r,r,r,r,r,!1,r,r,r,r,r,A.c("Logged Self-Performed Operations & Management Time: "+B.e.p(s,1)+" hrs across "+t.length+" session(s) \u2022 Supports CRA Form T776 rental operations vs. business income documentation.",r,r,r,r,A.aD(B.b3),r,r,r),r,u,r,r,r,r),r,r,r,r,r)},
$S:303}
C.cts.prototype={
$1(d){y.o.a(d)
return!d.e&&d.x.gaR()===this.a.fr},
$S:17}
C.ctu.prototype={
$2(d,e){var x
A.ak(d)
y.o.a(e)
x=B.t.an(e.y.bj(e.x).a,1e6)
return d+(x>0?x/3600:0)},
$S:82}
C.ctM.prototype={
$1(d){var x=null
y.U.a(d)
return A.bw(!1,x,!0,x,!0,x,x,x,!0,x,x,B.JI,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.aD,x,x,x),x,x,A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.bY),x,x,x),x)},
$S:2275}
C.ctN.prototype={
$1(d){var x,w,v,u=null
y.k.a(d)
x=d.a
w=A.rm(x,u)
x=A.c4(!1,u,!0,A.aU(A.A7(new C.ctq(this.c),B.dX,u,x,w,u),95,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.ctr(this.a,this.b,w,d),u,u,u,u,u,u,u)
v=d.x
return A.aU(A.ay(A.A(A.a([x,new A.M(B.l4,A.c(v.length!==0?v:d.f,1,B.a2,u,u,B.aN,u,u,u),u)],y.p),B.ad,B.i,B.j,0,B.l),B.bR,u,u,u,u),u,150)},
$S:2276}
C.ctr.prototype={
$0(){var x=this,w=x.d,v=w.x
v=v.length!==0?v:w.f
A.lm(x.b,x.c,null,!1,0,w.a,null,new C.ctm(x.a),"Expense Receipt",v)},
$S:0}
C.ctm.prototype={
$2(d,e){var x=0,w=A.j(y.H),v=this,u
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=v.a
if(u.c!=null)u.l(new C.ctl())
return A.h(null,w)}})
return A.i($async$$2,w)},
$S:114}
C.ctl.prototype={
$0(){},
$S:0}
C.ctq.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=this.a
w=x.RG
if(w==null)w=x.k2
v=x.rx
return A.ab(u,A.a0(B.eo,v==null?x.k3:v,u,u),B.E,w,u,u,u,u,u,u,u,u,u,u)},
$S:157}
C.cuL.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.cuM.prototype={
$0(){var x,w,v=this.a
v.k3=!1
w=this.b
if(w.length!==0){w=A.t(w,y.k)
x=w
J.fl(x,v.k2)
v.k2=x}},
$S:0}
C.cuN.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.cu4.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cu5.prototype={
$1(d){return y.S.a(d).c===this.a},
$S:z+1}
C.cu6.prototype={
$2(d,e){return A.ak(d)+y.S.a(e).x},
$S:z+0}
C.cuh.prototype={
$2(d,e){return A.at(d)+y.S.a(e).y},
$S:z+10}
C.cuq.prototype={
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
C.cuj.prototype={
$1(d){return y.S.a(d).a>0},
$S:z+1}
C.cuk.prototype={
$1(d){return y.t.a(d).gajr()},
$S:z+12}
C.cul.prototype={
$1(d){y.S.a(d)
return d.y===0||B.b.m(d.e.toLowerCase(),"vacant")},
$S:z+1}
C.cum.prototype={
$1(d){y.S.a(d)
return d.c+" "+d.d},
$S:z+3}
C.cun.prototype={
$0(){return A.an(this.a).U(0,"/inspections",null)},
$S:0}
C.cuo.prototype={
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
return A.ay(A.bw(!1,s,s,s,!0,s,s,s,!0,s,s,v,s,s,s,s,s,s,!1,s,s,s,s,s,A.c("Current Bill: $"+B.e.p(d.r,2)+" vs. Trailing Avg: $"+B.e.p(d.w,2)+" \u2022 "+d.Q,s,s,s,s,A.aD(s),s,s,s),s,x,s,s,A.bi(D.ZM,D.dH0,new C.cu3(d,this.c),s),s),s,w,s,B.bS,s)},
$S:2277}
C.cu3.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.b
r=r>0?r:null
x=3
return A.b(new A.m5(new A.ar()).CR(new A.m4(0,r,s.d,null,null,null,null,1,s.y+" (+"+B.e.p(s.x,1)+"%, Bill $"+B.e.p(s.r,2)+" vs Avg $"+B.e.p(s.w,2)+"). "+s.Q,null,null,null,null,"EMERGENCY Utility Spike / Leak Investigation: "+s.e)),$async$$0)
case 3:t=e
r=u.b
if(r.e==null){x=1
break}r=r.F(y.q).f
s=s.c
r.O(A.aK(null,null,null,null,null,B.k,null,A.c(t!=null?"Dispatched Emergency Leak Inspection Work Order #"+t.a+" for "+s+"!":"Queued Emergency Leak Inspection Work Order for "+s+".",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cup.prototype={
$0(){return A.an(this.a).U(0,"/work-orders/new",null)},
$S:0}
C.cu7.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null
y.t.a(d)
x=d.gajr()?B.IK:B.da
if(d.gajr()){w=this.a
v=y.e.i("aG.T")
if(w){v=B.aG.h(0,v.a(300))
v.toString}else{v=B.aG.h(0,v.a(700))
v.toString}u=v
v=w
w=u}else{w=this.a
if(w){v=B.h4.h(0,y.f.i("aG.T").a(200))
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
if(s){s=d.gTA()>=0?"+":""
q=B.e.p(d.gTA(),1)
if(d.gajr()){p=y.e.i("aG.T")
if(v){v=B.aG.h(0,p.a(300))
v.toString}else{v=B.aG.h(0,p.a(700))
v.toString}}else if(v){v=B.h4.h(0,y.f.i("aG.T").a(200))
v.toString}else{v=B.aw.h(0,y.e.i("aG.T").a(700))
v.toString}r.push(A.c(s+q+"%",o,o,o,o,A.aD(A.O(o,o,v,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o))}return A.bw(!1,o,o,o,!0,o,o,o,!0,o,o,w,o,o,o,o,o,o,!1,o,o,o,o,o,t,o,x,o,o,A.A(r,B.d9,B.c5,B.j,0,B.l),o)},
$S:z+13}
C.cu8.prototype={
$1(d){var x=null
A.a8(d)
return A.bd(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cu9.prototype={
$1(d){var x=this.a
return x.l(new C.cu2(x,A.K(d)))},
$S:9}
C.cu2.prototype={
$0(){var x=this.a
x.k4=this.b
x.ax=null},
$S:0}
C.cua.prototype={
$1(d){var x
A.K(d)
if(d!=null){x=this.a
x.l(new C.cu1(x,d))}},
$S:9}
C.cu1.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cub.prototype={
$1(d){return this.a.l(new C.cu0())},
$S:2}
C.cu0.prototype={
$0(){},
$S:0}
C.cuc.prototype={
$1(d){var x
A.K(d)
if(d!=null){x=this.a
x.l(new C.cu_(x,d))}},
$S:9}
C.cu_.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.cud.prototype={
$1(d){var x
A.dN(d)
if(d!=null){x=this.a
x.l(new C.ctZ(x,d))}},
$S:359}
C.ctZ.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cue.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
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
o=A.C(p)
n=o.i("y<1,P<m,aw>>")
p=A.t(new A.y(p,o.i("P<m,aw>(1)").a(new C.ctX(u.e,u.f,u.r,u.w)),n),n.i("T.E"))
x=3
return A.b(t.d.bYJ(r,q,!0,l,u.c,p,s),$async$$0)
case 3:m=e
s=u.x
if(s.e==null){x=1
break}t.l(new C.ctY(t,m))
s=s.F(y.q).f
s.O(A.aK(null,null,null,null,null,B.k,null,A.c(m!=null?"Committed "+t.as+" RUBS Split to SQL Property #"+A.k(l)+": Allocable $"+B.e.p(m.as,2)+" (Owner Common: $"+B.e.p(m.Q,2)+") across "+m.CW.length+" units!":"Saved RUBS Split calculation locally.",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.ctX.prototype={
$1(d){var x,w,v,u=this
y.S.a(d)
x=u.a.$1(d)
w=u.b>0?d.y:1
v=u.c>0?d.x:1
return A.ax(["unitId",d.a,"unitNumber",d.d,"tenantName",d.e,"occupantCount",w,"squareFootage",v,"sharePct",A.eA(B.e.p(x*100,2)),"allocatedAmount",A.eA(B.e.p(u.d*x,2))],y.N,y.K)},
$S:z+14}
C.ctY.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cuf.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.b,s=t.length,r=u.c,q=u.d,p=u.a,o=u.e,n=0,m=0
case 3:if(!(m<t.length)){x=5
break}l=t[m]
k=l.a
if(k<=0){x=4
break}j=r.$1(l)
i=$.e1()
h=p.as
g=l.d
x=6
return A.b(i.b89("Your monthly "+h+" RUBS utility share for "+l.c+" ("+g+") is $"+B.e.p(q*j,2)+" ("+B.e.p(j*100,1)+"% of $"+B.e.p(q,2)+" allocable; Master Bill: $"+B.e.p(o,2)+", Owner Common Area Deduction: "+B.e.p(p.at,0)+"%, Mode: "+p.Q+").",l.e,!1,"Monthly "+h+" RUBS Statement ("+g+")",k),$async$$0)
case 6:++n
case 4:t.length===s||(0,A.a1)(t),++m
x=3
break
case 5:t=u.f
if(t.e==null){x=1
break}t.F(y.q).f.O(A.aK(null,null,null,null,null,B.k,null,A.c("Dispatched "+p.as+" RUBS Statements to "+n+" resident portal(s)!",null,null,null,null,null,null,null,null),null,B.J,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cug.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.e(function(d,a0){if(d===1)return A.f(a0,w)
for(;;)switch(x){case 0:for(t=u.c,s=t.length,r=u.b,q=u.f,p=u.e,o=u.a,n=u.d,m=0,l="Property,PropertyID,UnitID,Unit,Tenant,UtilityType,SqFt,Occupants,SplitMode,MasterBillCAD,OwnerCommonPct,AllocableCAD,SharePct,AllocatedShareCAD\n";m<t.length;t.length===s||(0,A.a1)(t),++m){k=t[m]
j=n.$1(k)
i=A.bH(k.c,'"','""')
h=o.a
h=A.k(h==null?"":h)
g=k.a
g=A.k(g>0?g:"")
f=A.bH(k.d,'"','""')
l+='"'+i+'",'+h+","+g+',"'+f+'","'+A.bH(k.e,'"','""')+'","'+r.as+'",'+B.e.p(k.x,0)+","+k.y+',"'+r.Q+'",'+B.e.p(q,2)+","+B.e.p(r.at,1)+"%,"+B.e.p(p,2)+","+B.e.p(j*100,1)+"%,"+B.e.p(p*j,2)+"\n"}e=l.charCodeAt(0)==0?l:l
x=3
return A.b(A.d2(new A.d_(e)),$async$$0)
case 3:t=r.as
s=A.bc("[^A-Za-z0-9]+",!0,!1)
x=4
return A.b(A.h4(e,"RUBS_"+A.bH(t,s,"_")+"_Schedule.csv","text/csv;charset=utf-8","RUBS "+r.as+" Allocation Schedule",null),$async$$0)
case 4:t=u.r
if(t.e==null){x=1
break}t.F(y.q).f.O(D.cZh)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cui.prototype={
$1(d){var x,w,v,u,t=null
y.S.a(d)
x=this.a.$1(d)
w=A.c(d.d+" ("+d.e+")",t,t,t,t,B.aD,t,t,t)
v=d.x
v=v>0?B.e.p(v,0)+" sq ft":"sq ft n/a"
v=A.c(v+" | "+d.y+" occupant(s) | "+B.e.p(x*100,1)+"% of allocable",t,t,t,t,A.aD(t),t,t,t)
u=this.c>0?"$"+B.e.p(this.b*x,2):" - "
return A.bw(!1,t,!0,t,!0,t,t,t,!0,t,t,t,t,t,t,t,t,t,!1,t,t,t,t,t,v,t,w,t,t,A.c(u,t,t,t,t,A.aD(B.bY),t,t,t),t)},
$S:z+15}
C.csA.prototype={
$2(d,e){var x,w,v=this,u=null
y.g.a(e)
if(e.a===B.fs)return B.bL
x=e.c
if(x!=null)return new A.fr("Unable to load accounts",u,x,new C.csx(v.a),"Retry",u)
w=e.b
if(w==null)w=A.a([],y.ay)
x=J.ad(w)
if(x.gaj(w))return new A.dq(B.hI,"No Accounts Found","No portfolio financial accounts were returned.","Refresh",new C.csy(v.a),u)
return new A.cm(A.yp(u,B.o,D.cXT,new C.csz(v.a,w,v.b),x.gH(w),B.a8,u,!1),1480,u,u)},
$S:2278}
C.csx.prototype={
$0(){var x=this.a
return x.l(new C.csw(x))},
$S:0}
C.csw.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tW())},
$S:0}
C.csy.prototype={
$0(){var x=this.a
return x.l(new C.csv(x))},
$S:0}
C.csv.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.tW())},
$S:0}
C.csz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
y.r.a(d)
x=J.n(this.b,A.at(e))
w=this.c
v=A.a0(B.Hn,w.b,q,q)
u=x.b
if(u==null)u="Unknown Account"
t=y.p
u=A.H(A.a([v,B.M,A.a2(A.c(u,1,B.a2,q,q,A.q(d).ok.w,q,q,q),1)],t),B.m,B.i,B.j,0,q)
v=x.c
if(v==null)v="No description"
s=w.rx
r=this.a
return A.ay(new A.M(B.a8,A.A(A.a([u,B.R,A.c(v,q,q,q,q,A.O(q,q,s==null?w.k3:s,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.dN,B.aR,A.H(A.a([r.aoF("Properties",B.t.t(x.r)),r.aoF("Users",B.t.t(x.e)),r.aoF("Contacts",B.t.t(x.f))],t),B.m,B.aV,B.j,0,q)],t),B.x,B.i,B.j,0,B.l),q),q,q,q,q,q)},
$S:42}
C.cur.prototype={
$2(d,e){var x=B.d5.bl(e)
this.a.Cy(0,A.Ua(d,x.length,x,0))},
$S:121}
C.cuK.prototype={
$1(d){return new A.bU(new C.cuJ(this.a,this.b,A.q(y.r.a(d)).ax,this.c),null)},
$S:7}
C.cuJ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
y.r.a(d)
y.D.a(e)
x=n.b
w=y.p
v=A.H(A.a([D.b27,B.M,new A.cN(1,B.aQ,A.c("QuickBooks General Journal Hub ("+x.fr+")",m,m,m,m,m,m,m,m),m)],w),B.m,B.i,B.j,0,m)
u=n.a
t=A.cY(B.Y,m,!0,m,m,m,new C.cuD(u,e),m,m,D.dCt,u.b,m)
s=A.cY(B.Y,m,!0,m,m,m,new C.cuE(u,e),m,m,D.dPq,u.a,m)
r=u.c
q=r?m:new C.cuF(u,x,e)
t=A.a([D.dt7,B.G,t,s,B.R,A.dh(A.aX(D.b4L,m,A.c(r?"Building QuickBooks General Journal...":"Generate QuickBooks .IIF & .CSV Journal",m,m,m,m,m,m,m,m),q,m),m,m)],w)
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
p=A.a6(8)
o=r.to
if(o==null){o=r.I
r=o==null?r.k3:o}else r=o
r=A.b3(r,1)
o=u.d
o.toString
o=J.n(o,"iifContent")
B.c.q(t,A.a([B.bt,q,B.R,A.ab(m,A.bb(A.hb(J.p(o==null?"":o),B.wc),m,B.o,m,m,m,B.T),B.E,m,m,new A.ai(s,m,r,p,m,m,B.I),m,220,m,m,B.b_,m,m,1/0)],w))}t=A.bb(A.A(t,B.x,B.i,B.L,0,B.l),m,B.o,m,m,m,B.T)
s=A.a([A.aJ(!1,B.bP,m,m,!0,m,m,new C.cuG(d),m,m)],w)
if(u.d!=null){r=n.d
B.c.q(s,A.a([A.aI(B.i1,m,N.aob,new C.cuH(u,x,d,r),m),A.aX(E.Ym,m,D.dij,new C.cuI(u,x,d,r),m)],w))}return A.aR(s,new A.aZ(B.lS,t,m),m,m,v,m)},
$S:8}
C.cuD.prototype={
$1(d){return this.b.$1(new C.cuC(this.a,d))},
$S:12}
C.cuC.prototype={
$0(){return this.a.b=this.b!==!1},
$S:0}
C.cuE.prototype={
$1(d){return this.b.$1(new C.cuB(this.a,d))},
$S:12}
C.cuB.prototype={
$0(){return this.a.a=this.b!==!1},
$S:0}
C.cuF.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.c
s=v.a
t.$1(new C.cuz(s))
u=v.b.fr
r=t
q=C
p=s
x=2
return A.b(C.bns(s.b,s.a,u),$async$$0)
case 2:r.$1(new q.cuA(p,e))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cuz.prototype={
$0(){return this.a.c=!0},
$S:0}
C.cuA.prototype={
$0(){var x=this.a
x.c=!1
x.d=this.b},
$S:0}
C.cuG.prototype={
$0(){A.X(this.a,!1).L(null,y.X)
return null},
$S:0}
C.cuH.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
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
return A.b(A.h4(t,A.bH(s,r,"")+".csv","text/csv;charset=utf-8","QuickBooks General Journal ("+u.b.fr+")",null),$async$$0)
case 4:if(u.c.e==null||u.d.e==null){x=1
break}u.d.F(y.q).f.O(D.d0L)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cuI.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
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
r=B.b.cO(s.toLowerCase(),".iif")?s:s+".iif"
x=4
return A.b(A.h4(t,r,"text/plain;charset=utf-8","QuickBooks Desktop .IIF Journal ("+u.b.fr+")",null),$async$$0)
case 4:q=u.c
if(q.e==null){x=1
break}A.X(q,!1).L(null,y.X)
q=u.d
if(q.e==null){x=1
break}q.F(y.q).f.O(D.cZp)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.ddz.prototype={
$0(){return this.a.f=!0},
$S:0}
C.ddA.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.ddO.prototype={
$0(){return this.a.r=!0},
$S:0}
C.ddP.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ddN.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bU(new C.ddM(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:7}
C.ddM.prototype={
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
q=s.aE(t,new C.ddF(r))?r.a:s.gS(t).a
s=s.bs(t,new C.ddG(),y.c)
s=A.t(s,s.$ti.i("T.E"))
u.push(A.aQ(B.uE,q,!0,!0,s,j,new C.ddH(r,e),j,y.s))}u.push(B.W)
s=k.e
r=k.a
u.push(new A.b6(A.a([A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),s,j,j,j,j,j,2,D.bi7,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.C,j,j,j,j),A.aQ(D.bjT,r.b,!0,!0,D.clo,j,new C.ddI(r,e),j,y.N)],v),480,12,12,j,j))
u.push(B.W)
q=k.f
p=k.r
o=k.w
u.push(new A.b6(A.a([A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),q,j,j,j,j,j,2,D.bhV,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),p,j,j,j,j,j,2,D.bfD,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),o,j,j,j,j,j,2,D.bj6,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.aI,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j)],v),500,12,12,j,j))
u.push(B.W)
n=k.x
m=k.y
u.push(new A.b6(A.a([A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),n,j,j,j,j,j,2,D.bmL,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),m,j,j,j,j,j,2,D.bmm,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j)],v),480,12,12,j,j))
u.push(B.W)
l=k.z
u.push(new A.b6(A.a([A.Y(j,B.v,!1,j,!0,B.k,j,A.Z(),l,j,j,j,j,j,2,D.bpT,B.o,!0,j,!0,j,!1,j,B.B,j,j,j,j,B.ai,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.C,j,j,j,j),A.aI(D.aZH,j,A.c("Renewal: "+A.bJ("yyyy-MM-dd",j).R(r.c),j,j,j,j,A.aD(j),j,j,j),new C.ddJ(r,d,e),j)],v),480,12,12,j,j))
u=A.aU(A.bb(A.A(u,B.m,B.i,B.L,0,B.l),j,B.o,j,j,j,B.T),j,17976931348623157e292)
return A.aR(A.a([A.aJ(!1,B.a7,j,j,!0,j,j,new C.ddK(d),j,j),A.bO(D.dJV,new C.ddL(r,k.b,s,q,p,t,x,o,n,m,l,d),j)],v),new A.aZ(B.kO,u,j),j,j,w,j)},
$S:8}
C.ddF.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:38}
C.ddG.prototype={
$1(d){var x,w,v=null
y.L.a(d)
x=d.a
w=d.x
return A.bd(A.c(w==null?"Property #"+x:w,v,B.a2,v,v,v,v,v,v),x,y.s)},
$S:2279}
C.ddH.prototype={
$1(d){A.aa(d)
if(d!=null)this.b.$1(new C.ddE(this.a,d))},
$S:4}
C.ddE.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.ddI.prototype={
$1(d){A.K(d)
if(d!=null)this.b.$1(new C.ddD(this.a,d))},
$S:9}
C.ddD.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.ddJ.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c
x=2
return A.b(A.dy(v.b,A.aV(2024,1,1,0,0,0,0),null,t,A.aV(2040,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null)v.c.$1(new C.ddC(u,s))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.ddC.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.ddK.prototype={
$0(){A.X(this.a,!1).L(!1,y.y)
return null},
$S:0}
C.ddL.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:h=B.b.j(u.c.a.a)
g=A.bk(u.d.a.a)
if(g==null)g=0
t=A.bk(u.e.a.a)
s=u.a
r=s.a
if(r==null||r<=0||h.length===0||g<=0||t==null){u.b.c.F(y.q).f.O(D.d1e)
x=1
break}q=A.aF(J.ao(u.f,new C.ddB(r)),y.L)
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
s=s.c.ab().a7()
k=A.bk(u.x.a.a)
if(k==null)k=0
j=A.bk(u.y.a.a)
if(j==null)j=0
i=A.bk(u.z.a.a)
x=3
return A.b(u.b.d.a60(C.eV1("","SemiAnnualCanadian",g,null,i==null?0:i,n,t,h,null,m,s,0,0,0,0,0,0,100,1,"Monthly",r,o,k,j,l,p,"Healthy",!0)),$async$$0)
case 3:s=u.Q
if(s.e!=null)A.X(s,!1).L(!0,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.ddB.prototype={
$1(d){return y.L.a(d).a===this.a},
$S:38}
C.ddy.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.H(A.a([A.a0(B.bM,A.q(d).ax.fy,u,u),B.M,D.aPO],x),B.m,B.i,B.j,0,u)
v=this.a
v=A.c('Remove "'+v.e+'" ('+this.b.R(v.x)+") from the Canadian Mortgage & HELOC Ledger?",u,u,u,u,u,u,u,u)
return A.aR(A.a([A.aJ(!1,B.a7,u,u,!0,u,u,new C.ddw(d),u,u),A.aX(B.ec,u,D.dvV,new C.ddx(d),A.cR(A.q(d).ax.fy,A.q(d).ax.go,u,u,u,u))],x),new A.aZ(B.eR,v,u),u,u,w,u)},
$S:11}
C.ddw.prototype={
$0(){A.X(this.a,!1).L(!1,y.y)
return null},
$S:0}
C.ddx.prototype={
$0(){A.X(this.a,!1).L(!0,y.y)
return null},
$S:0}
C.ddQ.prototype={
$0(){return this.a.bIJ()},
$S:0}
C.ddR.prototype={
$0(){return this.a.Gw(this.b)},
$S:0}
C.ddS.prototype={
$0(){return this.a.M9(this.b,this.c)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ftG","fe6",16)
x(C,"fue","ffA",17)
var v
w(v=C.aeu.prototype,"gabP","FY",2)
w(v,"gbWv","PM",2)
w(C.ag2.prototype,"gbKH","ZK",2)})();(function inheritance(){var x=a.inheritMany
x(A.aw,[C.EE,C.a7o,C.be0,C.jJ,C.vr])
x(A.ix,[C.bi5,C.bi6,C.bi4,C.bhZ,C.bi_,C.eFV,C.ctf,C.ctg,C.ct5,C.cth,C.cti,C.ctj,C.csK,C.csL,C.csM,C.ct1,C.csV,C.csJ,C.csX,C.ct_,C.ct0,C.csP,C.csQ,C.csR,C.csS,C.csT,C.cuv,C.ctE,C.ctA,C.ctB,C.ctt,C.ctx,C.ctw,C.ctv,C.ctJ,C.ctK,C.ctL,C.cts,C.ctM,C.ctN,C.ctq,C.cu4,C.cu5,C.cuq,C.cuj,C.cuk,C.cul,C.cum,C.cuo,C.cu7,C.cu8,C.cu9,C.cua,C.cub,C.cuc,C.cud,C.ctX,C.cui,C.cuK,C.cuD,C.cuE,C.ddN,C.ddF,C.ddG,C.ddH,C.ddI,C.ddB,C.ddy])
x(A.pR,[C.bi7,C.bi2,C.bi0,C.bi3,C.eFU,C.ct7,C.ct8,C.ct9,C.ctd,C.ctk,C.cta,C.ctb,C.ctc,C.csU,C.csW,C.csY,C.ctW,C.ctC,C.ctD,C.ctu,C.ctm,C.cu6,C.cuh,C.csA,C.csz,C.cur,C.cuJ,C.ddM])
x(A.lN,[C.bi1,C.eFR,C.eFQ,C.eFS,C.eFT,C.cuw,C.cux,C.cuy,C.cuO,C.cuP,C.cte,C.ct6,C.ct2,C.ct4,C.ct3,C.csZ,C.csI,C.csH,C.csN,C.csG,C.csO,C.csF,C.csE,C.csD,C.csC,C.csB,C.cus,C.cut,C.cuu,C.ctz,C.ctp,C.cto,C.ctn,C.ctO,C.ctP,C.cty,C.ctQ,C.ctR,C.ctS,C.ctT,C.ctU,C.ctV,C.ctF,C.ctG,C.ctH,C.ctI,C.ctr,C.ctl,C.cuL,C.cuM,C.cuN,C.cun,C.cu3,C.cup,C.cu2,C.cu1,C.cu0,C.cu_,C.ctZ,C.cue,C.ctY,C.cuf,C.cug,C.csx,C.csw,C.csy,C.csv,C.cuC,C.cuB,C.cuF,C.cuz,C.cuA,C.cuG,C.cuH,C.cuI,C.ddz,C.ddA,C.ddO,C.ddP,C.ddE,C.ddD,C.ddJ,C.ddC,C.ddK,C.ddL,C.ddw,C.ddx,C.ddQ,C.ddR,C.ddS])
x(A.aB,[C.DV,C.WX])
x(A.a_,[C.aeu,C.ag2])})()
A.oO(b.typeUniverse,JSON.parse('{"DV":{"aB":[],"w":[],"G":[]},"aeu":{"a_":["DV"],"a_.T":"DV"},"WX":{"aB":[],"w":[],"G":[]},"ag2":{"a_":["WX"],"a_.T":"WX"}}'))
var y=(function rtii(){var x=A.b2
return{a:x("HE"),g:x("dp<V<kX>>"),v:x("dp<L0?>"),B:x("Df"),r:x("a4"),aE:x("dR"),O:x("S<m>"),h:x("S<a9>"),c:x("S<u>"),k:x("l0"),_:x("hg"),d:x("DP"),bd:x("fc<V<kX>>"),a4:x("fc<L0?>"),b:x("b0<V<kX>>"),ay:x("a3<kX>"),bc:x("a3<w_>"),F:x("a3<Ap>"),C:x("a3<cX>"),I:x("a3<S<m>>"),u:x("a3<S<u>>"),Y:x("a3<l0>"),b_:x("a3<b0<aw?>>"),cW:x("a3<aW<m,a9>>"),cR:x("a3<P<m,aw>>"),Z:x("a3<jJ>"),T:x("a3<m>"),ah:x("a3<vr>"),p:x("a3<w>"),b6:x("V<l0>"),R:x("V<jJ>"),j:x("V<@>"),U:x("aW<m,a9>"),cn:x("aW<u,m>"),n:x("aW<u,a9>"),P:x("P<m,@>"),bC:x("P<@,@>"),A:x("P<u,a9>"),f:x("wF"),e:x("jc"),bN:x("nD"),m:x("EE"),ab:x("a7o"),as:x("d9"),K:x("aw"),L:x("fO"),ck:x("lV"),S:x("jJ"),bZ:x("QP"),E:x("kL"),N:x("m"),o:x("eW"),aK:x("m0"),G:x("dm"),t:x("vr"),c9:x("S2"),aN:x("a_j"),aa:x("eM<u>"),l:x("w"),x:x("cV<aA?>"),q:x("nm"),y:x("x"),i:x("a9"),z:x("@"),s:x("u"),bf:x("a4S?"),Q:x("P2?"),V:x("P<m,@>?"),bL:x("EE?"),X:x("aw?"),J:x("lV?"),M:x("Fr?"),w:x("C3?"),d4:x("Z7?"),bF:x("m0?"),W:x("lh?"),a3:x("u?"),H:x("~"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.atG=new A.b9(0,240,0,1/0)
D.atL=new A.b9(190,260,0,1/0)
D.b0T=new A.z(B.yc,null,null,null,null)
D.dz7=new A.d("Could not load the tax report from the server.",null,null,null,null,null,null,null,null,null,null)
D.bwq=new A.c6(D.b0T,D.dz7,null,null,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.axA=new A.df(null,null,null,null,null,D.bwq,null)
D.dHo=new A.d("Paid in Full",null,null,null,null,null,null,null,null,null,null)
D.ayK=new A.eN(null,D.dHo,null,null,null,null,null,B.a0,null,null,null)
D.dPv=new A.d("CRA T776 Line",null,null,null,null,null,null,null,null,null,null)
D.SP=new A.cX(D.dPv,!1)
D.dqF=new A.d("IRS Line",null,null,null,null,null,null,null,null,null,null)
D.aEZ=new A.cX(D.dqF,!1)
D.dGj=new A.d("Deductible $",null,null,null,null,null,null,null,null,null,null)
D.aF1=new A.cX(D.dGj,!0)
D.dzO=new A.d("Tx Count",null,null,null,null,null,null,null,null,null,null)
D.aFv=new A.cX(D.dzO,!0)
D.aG4=new A.l_(28,1.5,null,null,null,null,null)
D.dQj=new A.d("All properties",null,null,null,null,null,null,null,null,null,null)
D.aKV=new A.S(null,D.dQj,B.S,null,y.O)
D.dSc=new A.d("Delete Mortgage / HELOC?",null,null,null,null,null,null,null,null,null,null)
D.aPO=new A.bF(1,B.ao,D.dSc,null)
D.aYf=new A.U(983717,"MaterialIcons",null,!1)
D.aXk=new A.U(63526,"MaterialIcons",null,!1)
D.aZ5=new A.z(D.aXk,null,null,null,null)
D.aZH=new A.z(B.IQ,16,null,null,null)
D.aZV=new A.z(B.nR,18,null,null,null)
D.b_L=new A.z(B.k7,null,B.aB,null,null)
D.b16=new A.z(B.pK,18,null,null,null)
D.b27=new A.z(B.y5,null,B.ak,null,null)
D.b4e=new A.z(B.Xv,null,null,null,null)
D.b4L=new A.z(B.VN,18,null,null,null)
D.b5S=new A.z(B.nP,20,null,null,null)
D.ZM=new A.z(B.Xg,18,null,null,null)
D.b6l=new A.z(B.tS,18,null,null,null)
D.b7g=new A.z(B.I2,18,null,null,null)
D.b8Q=new A.z(B.HL,null,null,null,null)
D.bbK=new A.z(B.Xx,null,null,null,null)
D.bbQ=new A.z(B.nC,16,null,null,null)
D.bfD=new A.B(null,null,null,"Interest Rate (%) *",null,null,null,null,null,null,"e.g. 4.49",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhg=new A.B(null,null,null,"Current Monthly Rent ($)",null,null,null,null,null,null,"1450.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhV=new A.B(null,null,null,"Current Balance ($ CAD) *",null,null,null,null,null,null,"e.g. 420,000",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bhZ=new A.B(null,null,null,"Major CapEx Repairs ($)",null,null,null,null,null,null,"3500.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bi7=new A.B(null,null,null,"Lender *",null,null,null,null,null,null,"e.g. RBC Royal Bank, TD, First National",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.biQ=new A.B(null,null,null,"Units in Building",null,null,null,null,null,null,"4",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bj6=new A.B(null,null,null,"Amort. Months",null,null,null,null,null,null,"e.g. 264",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bja=new A.B(null,null,null,"Master bill",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bjT=new A.B(null,null,null,"Facility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bm1=new A.B(null,null,null,"School Tax \u0394 ($)",null,null,null,null,null,null,"65.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmg=new A.B(null,null,null,"Municipal Tax \u0394 ($)",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmm=new A.B(null,null,null,"Rental-Traced Use ($)",null,null,null,"Portion deductible on Line 8710",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmL=new A.B(null,null,null,"Cash-Out Refi Slice ($)",null,null,null,"CRA Folio S3-F6-C1 tracing",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpT=new A.B(null,null,null,"Financing Fees ($)",null,null,null,"ITA s.20(1)(e) 20%/yr over 5 yrs",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.brk=new A.B(null,null,null,"Insurance Premium \u0394 ($)",null,null,null,null,null,null,"180.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bt_=new A.B(null,null,null,"Utility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bu4=new A.B(null,null,null,"Property Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dy1=new A.d("Water/Sewer",null,null,null,null,null,null,null,null,null,null)
D.aJ9=new A.S("Water/Sewer",D.dy1,B.S,null,y.O)
D.aK0=new A.S("Natural Gas",B.aoi,B.S,null,y.O)
D.chj=x([D.aJ9,D.aK0,I.G1,E.Tq],y.I)
D.dvJ=new A.d("Deductible CAD",null,null,null,null,null,null,null,null,null,null)
D.aEg=new A.cX(D.dvJ,!0)
D.cil=x([D.SP,D.aEg],y.C)
D.dvz=new A.d("Property / Unit",null,null,null,null,null,null,null,null,null,null)
D.aFy=new A.cX(D.dvz,!1)
D.dBq=new A.d("Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aEr=new A.cX(D.dBq,!0)
D.dq5=new A.d("Lease Rent",null,null,null,null,null,null,null,null,null,null)
D.aFE=new A.cX(D.dq5,!0)
D.dCx=new A.d("Loss-to-Lease",null,null,null,null,null,null,null,null,null,null)
D.aEy=new A.cX(D.dCx,!0)
D.dk0=new A.d("Paid (est.)",null,null,null,null,null,null,null,null,null,null)
D.aFa=new A.cX(D.dk0,!0)
D.dWV=new A.d("0\u201330d Late",null,null,null,null,null,null,null,null,null,null)
D.aFt=new A.cX(D.dWV,!0)
D.dr7=new A.d("31\u201360d Late",null,null,null,null,null,null,null,null,null,null)
D.aEz=new A.cX(D.dr7,!0)
D.dJp=new A.d("60+d Late",null,null,null,null,null,null,null,null,null,null)
D.aET=new A.cX(D.dJp,!0)
D.ciC=x([D.aFy,B.SZ,D.aEr,D.aFE,D.aEy,D.aFa,D.aFt,D.aEz,D.aET,B.lY],y.C)
D.dpO=new A.d("By Occupant Headcount",null,null,null,null,null,null,null,null,null,null)
D.aKn=new A.S("By Occupant Headcount",D.dpO,B.S,null,y.O)
D.dUp=new A.d("By Square Footage",null,null,null,null,null,null,null,null,null,null)
D.aHc=new A.S("By Square Footage",D.dUp,B.S,null,y.O)
D.aKJ=new A.S("Equal Split (Per Unit)",H.ap_,B.S,null,y.O)
D.dks=new A.d("50/50 Hybrid",null,null,null,null,null,null,null,null,null,null)
D.aH_=new A.S("50/50 Hybrid (SqFt + Occupants)",D.dks,B.S,null,y.O)
D.ckE=x([D.aKn,D.aHc,D.aKJ,D.aH_],y.I)
D.dgd=new A.d("0% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aHS=new A.S(0,D.dgd,B.S,null,y.h)
D.dbI=new A.d("5% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKx=new A.S(5,D.dbI,B.S,null,y.h)
D.dOL=new A.d("10% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aKE=new A.S(10,D.dOL,B.S,null,y.h)
D.dVl=new A.d("15% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aJ0=new A.S(15,D.dVl,B.S,null,y.h)
D.ckY=x([D.aHS,D.aKx,D.aKE,D.aJ0],A.b2("a3<S<a9>>"))
D.dis=new A.d("Fixed (Semi-Annual s.6)",null,null,null,null,null,null,null,null,null,null)
D.aHn=new A.S("FixedMortgage",D.dis,B.S,null,y.O)
D.dMt=new A.d("Variable Mortgage",null,null,null,null,null,null,null,null,null,null)
D.aGo=new A.S("VariableMortgage",D.dMt,B.S,null,y.O)
D.dWT=new A.d("HELOC (Interest-Only)",null,null,null,null,null,null,null,null,null,null)
D.aL0=new A.S("HELOC",D.dWT,B.S,null,y.O)
D.clo=x([D.aHn,D.aGo,D.aL0],y.I)
D.a80=x([],A.b2("a3<EE>"))
D.clU=x([],y.Z)
D.cKb=new C.WX(null)
D.aga=new C.a7o(0,0,0,0,0,D.a80)
D.cM9=new A.M(B.c3,B.i5,null)
D.dCQ=new A.d("No utility expenses recorded this month.",null,null,null,null,null,null,null,null,null,null)
D.cMB=new A.M(B.c3,D.dCQ,null)
D.cNr=new A.ER(!0,null)
D.cQ2=new L.BL(!0,null,null)
D.cXT=new A.vg(400,16,16,1,180)
D.dmd=new A.d("RUBS Utility Allocation Schedule CSV downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cZh=new A.bm(D.dmd,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dCa=new A.d("Downloaded & copied Art. 1942 C.c.Q. TAL Notice!",null,null,null,null,null,null,null,null,null,null)
D.cZk=new A.bm(D.dCa,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dUP=new A.d("QuickBooks .IIF Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cZp=new A.bm(D.dUP,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dUw=new A.d("Enter Current Monthly Rent (> $0) to compute the TAL rent adjustment.",null,null,null,null,null,null,null,null,null,null)
D.d_M=new A.bm(D.dUw,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dqE=new A.d("Please create or select a property before adding a mortgage or HELOC loan.",null,null,null,null,null,null,null,null,null,null)
D.d_Y=new A.bm(D.dqE,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dqC=new A.d("Owner Distribution Packet copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.d0h=new A.bm(D.dqC,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dD9=new A.d("QuickBooks .CSV Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d0L=new A.bm(D.dD9,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.dnt=new A.d("Please select a property and enter a lender name, positive balance, and interest rate.",null,null,null,null,null,null,null,null,null,null)
D.d1e=new A.bm(D.dnt,null,null,null,null,null,null,null,null,null,null,null,null,B.J,!1,null,null,null,B.k,null)
D.baV=new A.z(B.Ia,null,null,null,null)
D.d3l=new A.f_("Owner Packet Generator (#6)",D.baV,null)
D.d3m=new A.f_("Accounts",B.zu,null)
D.b4b=new A.z(B.yT,null,null,null,null)
D.d3t=new A.f_("QuickBooks Hub",D.b4b,null)
D.d3G=new A.f_("Utility Anomaly & RUBS (#8)",O.a_V,null)
D.b0M=new A.z(B.yR,null,null,null,null)
D.d3M=new A.f_("Rent Roll & Aging (#5)",D.b0M,null)
D.d3Q=new A.f_("Payments Ledger",B.Ka,null)
D.dcc=new A.d("Export Branded Owner Packet",null,null,null,null,null,null,null,null,null,null)
D.dcx=new A.d("Previous Month",null,null,null,null,null,null,null,null,null,null)
D.df4=new A.d("Financials, Rent Roll, Owner Packets & Tax Center",null,null,null,null,null,null,null,null,null,null)
D.dfF=new A.d("Apply Fee & Serve Pay/Quit",null,null,null,null,null,null,null,null,null,null)
D.dgh=new A.d("Export RUBS CSV",null,null,null,null,null,null,null,null,null,null)
D.dhZ=new A.d("Notify Residents",null,null,null,null,null,null,null,null,null,null)
D.dij=new A.d("Download .IIF Journal",null,null,null,null,null,null,null,null,null,null)
D.dju=new A.d("Utility Anomaly Monitor",null,B.bO,null,null,null,null,null,null,null,null)
D.dl5=new A.d("Commit RUBS Split to SQL",null,null,null,null,null,null,null,null,null,null)
D.dlu=new A.d("Current Month",null,null,null,null,null,null,null,null,null,null)
D.dnQ=new A.d("GST/HST ITC Guardrail",null,null,null,null,null,null,null,null,null,null)
D.doY=new A.d("Arrears Aging Buckets & Legal Notice Triage",null,B.bY,null,null,null,null,null,null,null,null)
D.dpu=new A.d("Qu\xe9bec RL-31 & TAL Grid",null,null,null,null,null,null,null,null,null,null)
D.drM=new A.d("ITA s. 45(2)/45(3) Elections",null,null,null,null,null,null,null,null,null,null)
D.ds6=new A.d("All Buckets",null,null,null,null,null,null,null,null,null,null)
D.dsI=new A.d("Canadian Mortgage & HELOC Ledger (CRA Form T776 Line 8710)",null,B.bY,null,null,null,null,null,null,null,null)
D.dt7=new A.d("Generate QuickBooks Desktop (.IIF) and (.CSV) General Journal entries from cloud operating expenses and tenant rent deposits.",null,B.bI,null,null,null,null,null,null,null,null)
D.du7=new A.d("Promote Asset",null,null,null,null,null,null,null,null,null,null)
D.duc=new A.d("Automated Late Fee Assessment & 1-Click Pay-or-Quit Notice Queue",null,B.bY,null,null,null,null,null,null,null,null)
D.dvV=new A.d("Delete Loan",null,null,null,null,null,null,null,null,null,null)
D.dxt=new A.d("2. Tribunal administratif du logement (TAL) Rent-Fixing Grid & Art. 1942 C.c.Q. Notice",null,B.co,null,null,null,null,null,null,null,null)
D.dyg=new A.d("Download Art. 1942 Notice",null,null,null,null,null,null,null,null,null,null)
D.dyl=new A.d("Interactive Rent Roll & Delinquency Aging Matrix (0\u201330 / 31\u201360 / 60+ Days)",null,B.bO,null,null,null,null,null,null,null,null)
D.dzw=new A.d("QuickBooks .IIF / .CSV Journal Hub",null,null,null,null,null,null,null,null,null,null)
D.dCt=new A.d("Include Operating & CapEx Expenses (with HST/GST & 50% Meals Rules)",null,null,null,null,null,null,null,null,null,null)
D.dGa=new A.d("No occupied units for this property.",null,null,null,null,null,null,null,null,null,null)
D.dGf=new A.d("1-Click CPA Audit Defense .ZIP",null,null,null,null,null,null,null,null,null,null)
D.dGi=new A.d("Late Fee + Pay/Quit Notice",null,null,null,null,null,null,null,null,null,null)
D.dGZ=new A.d("Add Mortgage / HELOC",null,null,null,null,null,null,null,null,null,null)
D.dH0=new A.d("1-Click Leak Work Order",null,null,null,null,null,null,null,null,null,null)
D.dIq=new A.d("Full ROI & tax analytics",null,null,null,null,null,null,null,null,null,null)
D.dJV=new A.d("Save Loan",null,null,null,null,null,null,null,null,null,null)
D.dLu=new A.d("Compute TAL Grid Adjustment",null,null,null,null,null,null,null,null,null,null)
D.dMq=new A.d("Dispatch inspection",null,null,null,null,null,null,null,null,null,null)
D.dN2=new A.d("Automatically calculate Gross Collected Rent \u2212 Management Fee % \u2212 Field Tech Labor \u2212 Expenses = Net Owner Payout.",null,null,null,null,null,null,null,null,null,null)
D.dOQ=new A.d("Owner Distribution Statement Ready",null,null,null,null,null,null,null,null,null,null)
D.dPq=new A.d("Include Tenant Rent Deposits (Debit Property Bank / Credit Rental Income)",null,null,null,null,null,null,null,null,null,null)
D.dPF=new A.d("Owner Fee & Holdback Controls",null,B.bO,null,null,null,null,null,null,null,null)
D.dQH=new A.d("RUBS Utility Splitter",null,B.bO,null,null,null,null,null,null,null,null)
D.dUc=new A.d("Copy Statement",null,null,null,null,null,null,null,null,null,null)
D.dVz=new A.d("Statement Period:",null,B.ax,null,null,null,null,null,null,null,null)
D.dVF=new A.d("Download .TXT",null,null,null,null,null,null,null,null,null,null)
D.dW0=new A.d("Verify Shutoffs",null,null,null,null,null,null,null,null,null,null)
D.dWd=new A.d("1. Revenu Qu\xe9bec Relev\xe9 31 (RL-31) \u2014 Solidarity Tax Credit Dwelling Slips\nMust be filed with Revenu Qu\xe9bec and delivered to every tenant on the lease as of December 31 by the last day of February.",null,B.b3,null,null,null,null,null,null,null,null)})()};
(a=>{a["b8y8dEDU+putTOyoyuBzsqTDQo0="]=a.current})($__dart_deferred_initializers__);