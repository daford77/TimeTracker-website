((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,C={
fre(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){return new C.Gx(i,a4,x,a0,k,d,m,t,f,j,e,a3,w,v,n,a1,a2,h,l,a6,r,s,u,o,g,a5)},
pW(d,e){var x
if(typeof d=="number")x=d
else{x=A.c4(A.k(d==null?"":d))
if(x==null)x=e}return x},
fMH(d){return C.frf(y.P.a(d))},
frf(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=J.ac(a8),a7=a6.h(a8,"id")
if(a7==null)a7=a6.h(a8,"Id")
a7=B.d.A(A.ag(a7==null?0:a7))
x=a6.h(a8,"remoteKey")
if(x==null)x=a6.h(a8,"RemoteKey")
x=J.o(x==null?"":x)
w=a6.h(a8,"propertyId")
if(w==null)w=a6.h(a8,"PropertyId")
w=B.d.A(A.ag(w==null?0:w))
v=a6.h(a8,"propertyName")
if(v==null)v=a6.h(a8,"PropertyName")
v=J.o(v==null?"":v)
u=a6.h(a8,"lenderName")
if(u==null)u=a6.h(a8,"LenderName")
u=J.o(u==null?"":u)
t=a6.h(a8,"accountLast4")
if(t==null)t=a6.h(a8,"AccountLast4")
t=J.o(t==null?"":t)
s=a6.h(a8,"loanType")
if(s==null)s=a6.h(a8,"LoanType")
s=J.o(s==null?"FixedMortgage":s)
r=a6.h(a8,"originalPrincipalCad")
r=C.pW(r==null?a6.h(a8,"OriginalPrincipalCad"):r,0)
q=a6.h(a8,"currentBalanceCad")
q=C.pW(q==null?a6.h(a8,"CurrentBalanceCad"):q,0)
p=a6.h(a8,"interestRatePercent")
p=C.pW(p==null?a6.h(a8,"InterestRatePercent"):p,4.49)
o=a6.h(a8,"compoundingMode")
if(o==null)o=a6.h(a8,"CompoundingMode")
o=J.o(o==null?"SemiAnnualCanadian":o)
n=a6.h(a8,"remainingAmortizationMonths")
if(n==null)n=a6.h(a8,"RemainingAmortizationMonths")
n=B.d.A(A.ag(n==null?264:n))
m=a6.h(a8,"paymentFrequency")
if(m==null)m=a6.h(a8,"PaymentFrequency")
m=J.o(m==null?"Monthly":m)
l=a6.h(a8,"paymentDayOfMonth")
if(l==null)l=a6.h(a8,"PaymentDayOfMonth")
l=B.d.A(A.ag(l==null?1:l))
k=a6.h(a8,"maturityOrRenewalDateUtc")
if(k==null)k=a6.h(a8,"MaturityOrRenewalDateUtc")
k=k==null?null:J.o(k)
j=a6.h(a8,"refinanceCashOutCad")
j=C.pW(j==null?a6.h(a8,"RefinanceCashOutCad"):j,0)
i=a6.h(a8,"refinanceIncomeProducingTracedCad")
i=C.pW(i==null?a6.h(a8,"RefinanceIncomeProducingTracedCad"):i,0)
h=a6.h(a8,"financingFeesPaidCad")
h=C.pW(h==null?a6.h(a8,"FinancingFeesPaidCad"):h,0)
g=a6.h(a8,"linkedBankAccountId")
if(g==null)g=A.ad(a6.h(a8,"LinkedBankAccountId"))
g=g==null?null:J.fu(g)
f=a6.h(a8,"syncToCashFlowGuardian")
f=J.D(f==null?a6.h(a8,"SyncToCashFlowGuardian"):f,!1)
e=a6.h(a8,"monthlyPaymentCad")
e=C.pW(e==null?a6.h(a8,"MonthlyPaymentCad"):e,0)
d=a6.h(a8,"monthlyInterestPortionCad")
d=C.pW(d==null?a6.h(a8,"MonthlyInterestPortionCad"):d,0)
a0=a6.h(a8,"monthlyPrincipalPortionCad")
a0=C.pW(a0==null?a6.h(a8,"MonthlyPrincipalPortionCad"):a0,0)
a1=a6.h(a8,"overallLine8710DeductiblePercent")
a1=C.pW(a1==null?a6.h(a8,"OverallLine8710DeductiblePercent"):a1,100)
a2=a6.h(a8,"monthlyDeductibleInterestLine8710Cad")
a2=C.pW(a2==null?a6.h(a8,"MonthlyDeductibleInterestLine8710Cad"):a2,0)
a3=a6.h(a8,"monthlyIta201eFinancingFeeSliceCad")
a3=C.pW(a3==null?a6.h(a8,"MonthlyIta201eFinancingFeeSliceCad"):a3,0)
a4=a6.h(a8,"daysUntilRenewal")
if(a4==null)a4=A.ad(a6.h(a8,"DaysUntilRenewal"))
a4=a4==null?null:J.fu(a4)
a5=a6.h(a8,"renewalAlertSeverity")
a6=a5==null?a6.h(a8,"RenewalAlertSeverity"):a5
return C.fre(t,o,q,a4,h,a7,p,u,g,s,k,a2,d,a3,e,a0,r,a1,l,m,w,v,j,i,n,x,J.o(a6==null?"Healthy":a6),!f)},
frg(d){var x,w,v,u,t,s,r=J.ac(d),q=r.h(d,"loans")
if(q==null)q=r.h(d,"Loans")
x=r.h(d,"totalActiveLoans")
if(x==null)x=r.h(d,"TotalActiveLoans")
B.d.A(A.ag(x==null?0:x))
x=r.h(d,"totalMortgageBalanceCad")
x=C.pW(x==null?r.h(d,"TotalMortgageBalanceCad"):x,0)
w=r.h(d,"totalMonthlyDebtServiceCad")
w=C.pW(w==null?r.h(d,"TotalMonthlyDebtServiceCad"):w,0)
v=r.h(d,"totalMonthlyInterestCad")
C.pW(v==null?r.h(d,"TotalMonthlyInterestCad"):v,0)
v=r.h(d,"totalMonthlyPrincipalPaydownCad")
v=C.pW(v==null?r.h(d,"TotalMonthlyPrincipalPaydownCad"):v,0)
u=r.h(d,"totalMonthlyDeductibleLine8710Cad")
u=C.pW(u==null?r.h(d,"TotalMonthlyDeductibleLine8710Cad"):u,0)
t=r.h(d,"weightedAverageRatePercent")
t=C.pW(t==null?r.h(d,"WeightedAverageRatePercent"):t,0)
s=r.h(d,"upcomingRenewalsCount")
r=s==null?r.h(d,"UpcomingRenewalsCount"):s
B.d.A(A.ag(r==null?0:r))
if(y.j.b(q)){r=J.b4(q,y.P)
s=r.$ti
s=A.b_(r,s.i("Gx(q.E)").a(C.h2S()),s.i("q.E"),y.cP)
r=A.t(s,A.F(s).i("q.E"))}else r=D.ab1
return new C.ab_(x,w,v,u,t,r)},
Gx:function Gx(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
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
ab_:function ab_(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.x=i},
bm4:function bm4(d){this.a=d},
aAe(a1){var x=0,w=A.j(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$aAe=A.e(function(a2,a3){if(a2===1)return A.f(a3,w)
for(;;)switch(x){case 0:e=new A.ft(new A.aq())
a0=J
x=3
return A.b(e.aJJ(a1>0?a1:null),$async$aAe)
case 3:d=a0.ap(a3,new C.bqT())
d=A.tz(d,80,d.$ti.i("q.E"))
u=A.t(d,A.F(d).i("q.E"))
d=A.B(u)
x=4
return A.b(A.d4(new A.y(u,d.i("aZ<lY?>(1)").a(new C.bqU(e)),d.i("y<1,aZ<lY?>>")),y.W),$async$aAe)
case 4:t=a3
s=A.a([],y.Z)
for(d=J.ac(t),r=0;r<u.length;++r){q=u[r]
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
i=i?null:p.az
if((i==null?0:i)>0){i=p.az
i.toString}else i=1
B.c.n(s,new C.jL(o,m,l,k,j,h,n,g,f,i))}B.c.b7(s,new C.bqV())
v=s
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$aAe,w)},
fOg(d){var x,w=d.at
if(w==null)w=""
x=(d.y+" "+w+" "+d.z).toLowerCase()
if(B.b.m(x,"water")||B.b.m(x,"sewer"))return"Water & Sewer"
if(B.b.m(x,"gas"))return"Natural Gas"
if(B.b.m(x,"hydro")||B.b.m(x,"electric"))return"Electricity"
if(B.b.m(x,"trash")||B.b.m(x,"waste"))return"Waste"
return"Other Utilities"},
fOf(d){var x,w
y._.a(d)
x=d.at
if(x==null)x=""
w=(d.y+" "+x).toLowerCase()
return B.b.m(w,"util")||B.b.m(w,"water")||B.b.m(w,"hydro")||B.b.m(w,"electric")},
fOh(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=Date.now(),k=new C.bqS(),j=k.$1(new A.Z(l,0,!1))
l=y.N
x=A.C(l,y.A)
w=y.cn
v=A.C(l,w)
for(l=J.ap(d,C.h3q()),u=J.an(l.a),l=new A.ef(u,l.b,l.$ti.i("ef<1>"));l.u();){t=u.gF(u)
s=C.fOg(t)
r=t.b
q=""+r+"|"+s
v.k(0,q,new A.aX(r,s,w))
p=x.bv(0,q,new C.bqP())
r=t.x
o=k.$1(r)
n=J.ac(p)
r=n.h(p,k.$1(r))
if(r==null)r=0
n.k(p,o,r+t.r)}m=A.a([],y.ah)
x.bq(0,new C.bqQ(j,v,m,e))
B.c.b7(m,new C.bqR())
return m},
jL:function jL(d,e,f,g,h,i,j,k,l,m){var _=this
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
wv:function wv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bqT:function bqT(){},
bqU:function bqU(d){this.a=d},
bqV:function bqV(){},
bqS:function bqS(){},
bqP:function bqP(){},
bqQ:function bqQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bqM:function bqM(d){this.a=d},
bqN:function bqN(){},
bqO:function bqO(){},
bqR:function bqR(){},
aWw(d,e){return C.h48(d,e)},
h48(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q
var $async$aWw=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u={}
t=new A.BY(new A.aq())
s=A.na(2,null,"$")
x=3
return A.b(t.Yp(null,e),$async$aWw)
case 3:r=g
q=$.ar()
u.a=null
if(d.e==null){x=1
break}x=4
return A.b(A.aN(null,null,!0,null,new C.fb3(u,e,r,new A.H(B.M,q),new A.H(B.M,q),new A.H(B.M,q),new A.H(B.M,q),new A.H(B.M,q),new A.H(B.M,q),t,s),d,null,!0,!0,y.H),$async$aWw)
case 4:case 1:return A.h(v,w)}})
return A.i($async$aWw,w)},
fb3:function fb3(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
fb2:function fb2(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
fb_:function fb_(d,e,f,g,h,i,j,k,l,m){var _=this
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
faZ:function faZ(d,e){this.a=d
this.b=e},
fb0:function fb0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
fb1:function fb1(d){this.a=d},
fK1(){return new C.FM(null)},
FM:function FM(d){this.a=d},
aim:function aim(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cLr:function cLr(d){this.a=d},
cLs:function cLs(d,e){this.a=d
this.b=e},
cLt:function cLt(d,e){this.a=d
this.b=e},
cLJ:function cLJ(d){this.a=d},
cK_:function cK_(){},
cK0:function cK0(){},
cK1:function cK1(){},
cK6:function cK6(){},
cK7:function cK7(d,e){this.a=d
this.b=e},
cK8:function cK8(d){this.a=d},
cJZ:function cJZ(d){this.a=d},
cK9:function cK9(d){this.a=d},
cJY:function cJY(d,e){this.a=d
this.b=e},
cJU:function cJU(d,e){this.a=d
this.b=e},
cKa:function cKa(d){this.a=d},
cKb:function cKb(d,e,f){this.a=d
this.b=e
this.c=f},
cJX:function cJX(d,e,f){this.a=d
this.b=e
this.c=f},
cKc:function cKc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJW:function cJW(d,e,f){this.a=d
this.b=e
this.c=f},
cKd:function cKd(){},
cK2:function cK2(){},
cK3:function cK3(){},
cK4:function cK4(){},
cK5:function cK5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJV:function cJV(d,e,f){this.a=d
this.b=e
this.c=f},
cJB:function cJB(){},
cJC:function cJC(d){this.a=d},
cJD:function cJD(){},
cJT:function cJT(d){this.a=d},
cJL:function cJL(d){this.a=d},
cJM:function cJM(d,e,f){this.a=d
this.b=e
this.c=f},
cJA:function cJA(d){this.a=d},
cJN:function cJN(){},
cJO:function cJO(d,e,f){this.a=d
this.b=e
this.c=f},
cJP:function cJP(){},
cJQ:function cJQ(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cJR:function cJR(d){this.a=d},
cJz:function cJz(d,e){this.a=d
this.b=e},
cJS:function cJS(d){this.a=d},
cJy:function cJy(d,e){this.a=d
this.b=e},
cJE:function cJE(d,e){this.a=d
this.b=e},
cJx:function cJx(d,e){this.a=d
this.b=e},
cJF:function cJF(d,e){this.a=d
this.b=e},
cJw:function cJw(d,e){this.a=d
this.b=e},
cJG:function cJG(){},
cJH:function cJH(d){this.a=d},
cJv:function cJv(d,e){this.a=d
this.b=e},
cJI:function cJI(d){this.a=d},
cJu:function cJu(d,e){this.a=d
this.b=e},
cJJ:function cJJ(d){this.a=d},
cJt:function cJt(d,e){this.a=d
this.b=e},
cJK:function cJK(d){this.a=d},
cJs:function cJs(d,e){this.a=d
this.b=e},
cLq:function cLq(d,e,f){this.a=d
this.b=e
this.c=f},
cLn:function cLn(d){this.a=d},
cLo:function cLo(d,e){this.a=d
this.b=e},
cLp:function cLp(d,e,f){this.a=d
this.b=e
this.c=f},
cKR:function cKR(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cKv:function cKv(){},
cKw:function cKw(){},
cKx:function cKx(d,e){this.a=d
this.b=e},
cKs:function cKs(d,e,f){this.a=d
this.b=e
this.c=f},
cKt:function cKt(d){this.a=d},
cKi:function cKi(d,e){this.a=d
this.b=e},
cKu:function cKu(d){this.a=d},
cKh:function cKh(d,e){this.a=d
this.b=e},
cKm:function cKm(d){this.a=d},
cKg:function cKg(d,e){this.a=d
this.b=e},
cKI:function cKI(d){this.a=d},
cKK:function cKK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKr:function cKr(d){this.a=d},
cKL:function cKL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cKM:function cKM(d,e){this.a=d
this.b=e},
cKN:function cKN(d,e,f){this.a=d
this.b=e
this.c=f},
cKq:function cKq(d,e){this.a=d
this.b=e},
cKO:function cKO(d,e){this.a=d
this.b=e},
cKP:function cKP(d,e){this.a=d
this.b=e},
cKp:function cKp(){},
cKQ:function cKQ(d){this.a=d},
cKy:function cKy(d){this.a=d},
cKz:function cKz(d,e){this.a=d
this.b=e},
cKA:function cKA(d,e){this.a=d
this.b=e},
cKB:function cKB(d,e){this.a=d
this.b=e},
cKo:function cKo(){},
cKC:function cKC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKD:function cKD(d,e,f){this.a=d
this.b=e
this.c=f},
cKE:function cKE(){},
cKF:function cKF(){},
cKG:function cKG(d,e){this.a=d
this.b=e},
cKl:function cKl(d){this.a=d},
cKn:function cKn(){},
cKH:function cKH(){},
cKJ:function cKJ(d,e,f){this.a=d
this.b=e
this.c=f},
cKk:function cKk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKf:function cKf(d){this.a=d},
cKe:function cKe(){},
cKj:function cKj(d){this.a=d},
cLG:function cLG(d){this.a=d},
cLH:function cLH(d,e){this.a=d
this.b=e},
cLI:function cLI(d){this.a=d},
cL_:function cL_(){},
cL0:function cL0(d){this.a=d},
cL1:function cL1(){},
cLc:function cLc(){},
cLl:function cLl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLe:function cLe(){},
cLf:function cLf(){},
cLg:function cLg(){},
cLh:function cLh(){},
cLi:function cLi(d){this.a=d},
cLj:function cLj(d,e,f){this.a=d
this.b=e
this.c=f},
cKZ:function cKZ(d,e){this.a=d
this.b=e},
cLk:function cLk(d){this.a=d},
cL2:function cL2(d){this.a=d},
cL3:function cL3(){},
cL4:function cL4(d){this.a=d},
cKY:function cKY(d,e){this.a=d
this.b=e},
cL5:function cL5(d){this.a=d},
cKX:function cKX(d,e){this.a=d
this.b=e},
cL6:function cL6(d){this.a=d},
cKW:function cKW(){},
cL7:function cL7(d){this.a=d},
cKV:function cKV(d,e){this.a=d
this.b=e},
cL8:function cL8(d){this.a=d},
cKU:function cKU(d,e){this.a=d
this.b=e},
cL9:function cL9(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cKS:function cKS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKT:function cKT(d,e){this.a=d
this.b=e},
cLa:function cLa(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cLb:function cLb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cLd:function cLd(d,e,f){this.a=d
this.b=e
this.c=f},
cJr:function cJr(d,e){this.a=d
this.b=e},
cJo:function cJo(d){this.a=d},
cJn:function cJn(d){this.a=d},
cJp:function cJp(d){this.a=d},
cJm:function cJm(d){this.a=d},
cJq:function cJq(d,e,f){this.a=d
this.b=e
this.c=f},
cLm:function cLm(d){this.a=d},
cLF:function cLF(d,e,f){this.a=d
this.b=e
this.c=f},
cLE:function cLE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLy:function cLy(d,e){this.a=d
this.b=e},
cLx:function cLx(d,e){this.a=d
this.b=e},
cLz:function cLz(d,e){this.a=d
this.b=e},
cLw:function cLw(d,e){this.a=d
this.b=e},
cLA:function cLA(d,e,f){this.a=d
this.b=e
this.c=f},
cLu:function cLu(d){this.a=d},
cLv:function cLv(d,e){this.a=d
this.b=e},
cLB:function cLB(d){this.a=d},
cLC:function cLC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLD:function cLD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
a_7:function a_7(d){this.a=d},
ajY:function ajY(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
dyd:function dyd(d){this.a=d},
dye:function dye(d,e){this.a=d
this.b=e},
dys:function dys(d){this.a=d},
dyt:function dyt(d){this.a=d},
dyr:function dyr(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dyq:function dyq(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dyj:function dyj(d){this.a=d},
dyk:function dyk(){},
dyl:function dyl(d,e){this.a=d
this.b=e},
dyi:function dyi(d,e){this.a=d
this.b=e},
dym:function dym(d,e){this.a=d
this.b=e},
dyh:function dyh(d,e){this.a=d
this.b=e},
dyn:function dyn(d,e,f){this.a=d
this.b=e
this.c=f},
dyg:function dyg(d,e){this.a=d
this.b=e},
dyo:function dyo(d){this.a=d},
dyp:function dyp(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dyf:function dyf(d){this.a=d},
dyc:function dyc(d,e){this.a=d
this.b=e},
dya:function dya(d){this.a=d},
dyb:function dyb(d){this.a=d},
dyu:function dyu(d){this.a=d},
dyv:function dyv(d,e){this.a=d
this.b=e},
dyw:function dyw(d,e,f){this.a=d
this.b=e
this.c=f},
bwt(d,e,f){var x=0,w=A.j(y.V),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bwt=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=$.lw()
l=$.rQ
k=l==null?$.lc().a:l
l=y.N
p=y.z
o=A.C(l,p)
o.k(0,"taxYear",f)
if(k!=null&&k>0)o.k(0,"portfolioId",k)
o.k(0,"includeExpenses",d)
o.k(0,"includeRentPayments",e)
s=o
u=4
x=7
return A.b(m.a4("/api/v1/quickbooks/export-iif",s),$async$bwt)
case 7:r=h
if(r.b===200){m=r
m=A.M(A.L(m.e)).v(0,m.w).length!==0}else m=!1
if(m){m=r
q=B.A.J(0,A.M(A.L(m.e)).v(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.bC.b(q)){m=A.aY(q,l,p)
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
return A.i($async$bwt,w)}},D,F,E,K,L,M,N
J=c[1]
A=c[0]
B=c[2]
G=c[43]
H=c[42]
I=c[27]
C=a.updateHolder(c[11],C)
D=c[37]
F=c[23]
E=c[38]
K=c[22]
L=c[40]
M=c[41]
N=c[39]
C.Gx.prototype={
ad(){var x,w=this,v=A.C(y.N,y.z)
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
gbm(d){return this.a},
gai(){return this.c},
gbw(d){return this.d},
gTP(){return this.f}}
C.ab_.prototype={}
C.bm4.prototype={
IO(){var x=0,w=A.j(y.B),v,u,t,s
var $async$IO=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=A
s=J
x=3
return A.b(A.aK(),$async$IO)
case 3:u=t.af(s.l(e.a,"user_id"))
v=u!=null&&u>0?u:null
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$IO,w)},
GK(d){return this.beF(d)},
beF(d){var x=0,w=A.j(y.ab),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$GK=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.aK(),$async$GK)
case 3:l=f
x=4
return A.b(s.IO(),$async$GK)
case 4:k=f
x=k!=null?5:6
break
case 5:n=A.a(["userId="+A.k(k)],y.T)
r=B.c.Y(n,"&")
u=8
x=11
return A.b(s.a.a7(0,"/api/v1/mortgages?"+A.k(r)),$async$GK)
case 11:q=f
if(q.b===200){n=q
n=B.b.j(A.M(A.L(n.e)).v(0,n.w)).length!==0}else n=!1
x=n?12:13
break
case 12:n=q
x=14
return A.b(l.aC("String","offline_mortgage_summary_v1_0",A.M(A.L(n.e)).v(0,n.w)),$async$GK)
case 14:n=q
n=C.frg(y.P.a(B.A.J(0,A.M(A.L(n.e)).v(0,n.w),null)))
v=n
x=1
break
case 13:u=2
x=10
break
case 8:u=7
j=t.pop()
p=A.aa(j)
A.ay().$1("MortgageService.getMortgages offline fallback: "+A.k(p))
x=10
break
case 7:x=2
break
case 10:case 6:o=A.N(J.l(l.a,"offline_mortgage_summary_v1_0"))
if(o!=null&&o.length!==0)try{n=C.frg(y.P.a(B.A.J(0,o,null)))
v=n
x=1
break}catch(i){}v=D.ajh
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$GK,w)},
ab7(d){return this.cB2(d)},
cB2(d){var x=0,w=A.j(y.bL),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$ab7=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.IO(),$async$ab7)
case 7:r=f
if(r==null){v=null
x=1
break}x=8
return A.b(s.a.a4("/api/v1/mortgages?userId="+A.k(r),d.ad()),$async$ab7)
case 8:q=f
if(q.b===200||q.b===201){o=q
o=B.b.j(A.M(A.L(o.e)).v(0,o.w)).length!==0}else o=!1
if(o){o=q
o=C.frf(y.P.a(B.A.J(0,A.M(A.L(o.e)).v(0,o.w),null)))
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.aa(m)
A.ay().$1("Error saving mortgage loan: "+A.k(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ab7,w)},
a76(d){return this.cm1(d)},
cm1(d){var x=0,w=A.j(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a76=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.IO(),$async$a76)
case 7:r=f
if(r==null){v=!1
x=1
break}x=8
return A.b(s.a.cI(0,"/api/v1/mortgages/"+d+"?userId="+A.k(r)),$async$a76)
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
p=A.aa(m)
A.ay().$1("Error deleting mortgage "+d+": "+A.k(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a76,w)},
a9E(d){var x=null
return this.cw0(d)},
cw0(d){var x=0,w=A.j(y.V),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a9E=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=null
u=4
x=7
return A.b(s.IO(),$async$a9E)
case 7:r=f
if(r==null){v=null
x=1
break}q=A.a(["userId="+A.k(r)],y.T)
if(l!=null&&B.b.gaL(l))J.aw(q,"billingMonth="+A.bQ(2,l,B.ac,!1))
p=J.fb(q,"&")
x=8
return A.b(s.a.a4("/api/v1/mortgages/post-all-monthly-interest?"+A.k(p),A.C(y.N,y.z)),$async$a9E)
case 8:o=f
if(o.b===200){q=o
q=B.b.j(A.M(A.L(q.e)).v(0,q.w)).length!==0}else q=!1
if(q){q=o
q=y.P.a(B.A.J(0,A.M(A.L(q.e)).v(0,q.w),null))
v=q
x=1
break}u=2
x=6
break
case 4:u=3
k=t.pop()
n=A.aa(k)
A.ay().$1("Error posting monthly Line 8710 interest: "+A.k(n))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a9E,w)}}
C.jL.prototype={
ga9r(){var x,w=this.r,v=this.w
v=v>0?v:0
x=w>0?w:0
return B.d.am(w-v,0,x)},
goJ(){var x,w,v=this.r
if(v>0){x=this.w
w=x>0
if((w?x:0)<v)v=w?x:0}else{v=this.w
v=v>0?v:0}return v},
goK(){var x,w,v,u=this,t=u.r
if(t>0){x=u.w
w=x>0
v=w?x:0
if(v-u.goJ()<t){t=w?x:0
t-=u.goJ()}}else t=0
return t},
gb8P(){return B.d.am(this.f-this.r,0,1e9)},
gaS(){return this.a},
gai(){return this.b},
gbw(d){return this.c},
gbF(){return this.d}}
C.wv.prototype={
gXx(){var x=this.e
return x>0?(this.d-x)/x*100:0},
gaq0(){return this.e>0&&this.gXx()>=25},
gai(){return this.a},
gbw(d){return this.b}}
C.FM.prototype={
a0(){var x=Date.now(),w=Date.now(),v=Date.now()
return new C.aim(new A.kz(new A.aq()),A.bt(new A.Z(x,0,!1)),A.cm(new A.Z(w,0,!1)),B.auf,B.GR,D.csh,A.bt(new A.Z(v,0,!1)),new A.lK(new A.aq()),new A.mz(),B.rB,new A.H(B.M,$.ar()))}}
C.aim.prototype={
a9(){var x=this
x.ac()
x.e=y.b.a(x.d.vO())
x.fx=A.adl(45,null,x.fr)
$.dS().ao(0,x.gahJ())
x.Ir()},
B(){$.dS().a6(0,this.gahJ())
var x=this.ok
x.K$=$.ar()
x.I$=0
this.af()},
Ir(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Ir=A.e(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new C.cLr(s))
u=4
r=$.dS().a
l=s.c
l.toString
q=A.ah(l,!1,y.w)
l=s.c
l.toString
p=A.ah(l,!1,y.J)
l=q
if(l==null)l=null
else{k=p
l=l.hH(k==null?null:k.gdm())}o=l===!0
l=C.aAe(r)
k=F.aBz(r,null)
j=s.id.beA("Expense")
i=s.d
h=i.abN(r)
g=o?A.adm(r,s.fr):A.he(null,y.M)
f=o?A.a0w(r,!0,s.fr):A.he(null,y.Q)
x=7
return A.b(A.d4(A.a([l,k,j,h,g,f,i.aJc(s.fr),i.acN()],y.b_),y.X),$async$Ir)
case 7:n=a1
if(s.c==null){x=1
break}s.l(new C.cLs(s,n))
u=2
x=6
break
case 4:u=3
d=t.pop()
m=A.aa(d)
if(s.c==null){x=1
break}s.l(new C.cLt(s,m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$Ir,w)},
P(d){var x,w,v,u,t,s=this,r=null,q=A.ah(d,!0,y.w),p=A.ah(d,!0,y.J),o=q==null
if(o)x=r
else x=q.hH(p==null?r:p.gdm())
if(o)w=r
else{o=q.MR(p==null?r:p.gdm())
w=o}if(w==null)w="CA"
if(x!==!0)v="CRA Form T776 Tax Bundler"
else v=w==="US"?"IRS Schedule E Tax Bundler":"CRA T776 & Schedule E Bundler"
s.a.toString
o=B.r.am(0,0,6)
x=y.p
u=A.a([A.bh(B.dc,r,E.ati,new C.cLJ(d),r)],x)
t=A.a([D.dff,D.dfe,new A.rj("CRA Tax & QuickBooks",B.lN,A.a([new A.dw(3,v,B.lN),D.d2q],y.c)),D.dfg],y.bW)
return A.C3(A.cL(u,r,A.nh(A.a([s.bwu(d),D.cW2,s.bvR(d),s.bxr(d),s.by2(d),s.bt9(d),D.cYG],x),r),new A.a9Q(t,r,r),r,r,B.Km,!1,B.ax,r,r,"Financials, Rent Roll, Owner Packets & CRA Tax Center"),o,7)},
bwu(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=A.r(a3).ax.a===B.bk,a2=A.r(a3).ax
if(d.dx)return B.EC
if(d.dy!=null&&J.bD(d.CW))return new A.eC("Unable to load rent roll",a0,d.dy,d.gahJ(),"Retry",a0)
if(J.bD(d.CW))return A.ei("Refresh",B.vc,"No occupied units were found for the active portfolio.",d.gahJ(),a0,a0,"No Occupied Units Found")
x=y.i
w=J.oN(d.CW,0,new C.cK_(),x)
v=J.oN(d.CW,0,new C.cK0(),x)
u=J.oN(d.CW,0,new C.cK1(),x)
t=J.oN(d.CW,0,new C.cK6(),x)
s=B.d.p(v,2)
r=y.e
q=r.i("aM.T")
if(a1){q=B.aj4.h(0,q.a(300))
q.toString}else{q=B.es.h(0,q.a(700))
q.toString}q=d.Qt("Scheduled Lease Rent","$"+s,q)
s=B.d.p(w,2)
p=r.i("aM.T")
if(a1){p=B.df.h(0,p.a(200))
p.toString}else{p=B.df.h(0,p.a(700))
p.toString}p=d.Qt("Gross Market Potential","$"+s,p)
s=B.d.p(u,2)
if(a1){o=B.hq.h(0,y.f.i("aM.T").a(200))
o.toString}else{o=B.aA.h(0,r.i("aM.T").a(700))
o.toString}o=d.Qt("Collected This Month","$"+s,o)
s=B.d.p(t,2)
n=r.i("aM.T")
if(a1){n=B.aX.h(0,n.a(300))
n.toString}else{n=B.aX.h(0,n.a(700))
n.toString}m=y.p
n=A.a([q,p,o,d.Qt("Total Delinquent Arrears","$"+s,n)],m)
s=d.cx
if(s!=null){s=B.d.p(s.w,2)
if(a1){q=B.m4.h(0,y.f.i("aM.T").a(200))
q.toString}else{q=B.by.h(0,r.i("aM.T").a(700))
q.toString}n.push(d.Qt("Collected YTD (SQL)","$"+s,q))}s=d.cy
if(s!=null){s=B.d.p(s.f,2)
q=r.i("aM.T")
if(a1){q=B.bR.h(0,q.a(300))
q.toString}else{q=B.ei.h(0,q.a(700))
q.toString}n.push(d.Qt("Calculated Late Fees","$"+s,q))}s=A.a([A.a6(B.N,n,B.W,16,16),D.cSw],m)
q=d.cy
if(q!=null&&q.w.length!==0){q=A.a([A.a6(B.am,A.a([D.dHP,A.c("Grace Period: "+q.a+"d \u2022 Total w/ Late Fees: $"+B.d.p(q.r,2),a0,a0,a0,a0,A.aB(A.K(a0,a0,a2.fy,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,B.a4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.W,6,12),B.Q],m)
for(p=d.cy.w,p=A.dy(p,0,A.e6(6,"count",y.s),A.B(p).c),o=p.$ti,p=new A.cu(p,p.gH(0),o.i("cu<Y.E>")),n=r.i("aM.T"),o=o.i("Y.E");p.u();){l=p.d
if(l==null)l=o.a(l)
if(a1){k=B.aX.h(0,n.a(300))
k.toString}else{k=B.aX.h(0,n.a(700))
k.toString}k=A.R(B.dJ,k,a0,a0)
j=A.c(l.c+" \u2022 "+l.d+" \u2014 "+l.r,a0,a0,a0,a0,B.av,a0,a0,a0)
i=B.d.p(l.y,2)
h=B.d.p(l.at,2)
g=l.ax
f=B.d.p(l.ay,2)
e=l.Q
q.push(new A.c2(k,j,A.c("Rent Arrears: $"+i+" + Late Fee: $"+h+" ("+g+") = $"+f+" ("+e+"d past due)",a0,a0,a0,a0,B.ez.fu(B.cK),a0,a0,a0),A.bh(B.l_,a0,D.ds6,new C.cK7(a3,l),a0),a0,!0,a0,a0,a0,a0,B.X,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}B.c.q(s,A.a([B.Z,A.av(new A.P(B.a7,A.z(q,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)],m))}q=d.cx
if(q!=null){q=q.y
q=q.gaL(q)}else q=!1
if(q){q=d.cx
p=q.e
q=q.d
o=a2.rx
q=A.a6(B.am,A.a([D.dC8,A.c(""+p+" Delinquent / "+q+" Occupied Units",a0,a0,a0,a0,A.aB(A.K(a0,a0,o==null?a2.k3:o,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.W,6,12)
p=A.a([A.cJ(a0,a0,D.dFy,a0,new C.cK8(d),d.db==="All",a0,a0,a0)],m)
o=d.cx.y
o=o.gd4(o)
B.c.q(p,o.bY(o,new C.cK9(d),y.l))
p=A.a([q,B.H,A.a6(B.N,p,B.W,8,8)],m)
if(d.db!=="All"){q=A.a([B.cI],m)
o=d.cx.z
n=A.B(o)
B.c.q(q,new A.bA(new A.G(o,n.i("w(1)").a(new C.cKa(d)),n.i("G<1>")),n.i("x(1)").a(new C.cKb(d,a1,a3)),n.i("bA<1,x>")))
B.c.q(p,q)}B.c.q(s,A.a([B.Z,A.av(new A.P(B.a7,A.z(p,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)],m))}s.push(B.cO)
q=a2.rx
q=A.c("Live from SQL units. Aging is estimated from the unit running balance: first month owed is 0-30d, second is 31-60d, remainder is 60+d.",a0,a0,a0,a0,A.K(a0,a0,q==null?a2.k3:q,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
p=y.aE
p=A.t(J.bb(d.CW,new C.cKc(d,a2,a1,a3),p),p)
o=a2.RG
o=(o==null?a2.k2:o).E(0.72)
n=A.bL(A.c("Totals ("+J.ai(d.CW)+" units)",a0,a0,a0,a0,B.mf,a0,a0,a0),a0)
l=A.bL(A.c("$"+B.d.p(w,0),a0,a0,a0,a0,A.aB(B.mf),a0,a0,a0),a0)
k=A.bL(A.c("$"+B.d.p(v,0),a0,a0,a0,a0,A.aB(B.mf),a0,a0,a0),a0)
j=J.kt(J.oN(d.CW,0,new C.cKd(),x),0)
i=r.i("aM.T")
if(a1){i=B.bR.h(0,i.a(300))
i.toString}else{i=B.bR.h(0,i.a(800))
i.toString}i=A.bL(A.c("-$"+j,a0,a0,a0,a0,A.aB(A.K(a0,a0,i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=B.d.p(u,0)
if(a1){h=B.hq.h(0,y.f.i("aM.T").a(200))
h.toString}else{h=B.aA.h(0,r.i("aM.T").a(800))
h.toString}h=A.bL(A.c("$"+j,a0,a0,a0,a0,A.aB(A.K(a0,a0,h,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kt(J.oN(d.CW,0,new C.cK2(),x),0)
g=r.i("aM.T")
if(a1){g=B.bR.h(0,g.a(300))
g.toString}else{g=B.bR.h(0,g.a(900))
g.toString}g=A.bL(A.c("$"+j,a0,a0,a0,a0,A.aB(A.K(a0,a0,g,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kt(J.oN(d.CW,0,new C.cK3(),x),0)
f=r.i("aM.T")
if(a1){f=B.aX.h(0,f.a(300))
f.toString}else{f=B.aX.h(0,f.a(700))
f.toString}f=A.bL(A.c("$"+j,a0,a0,a0,a0,A.aB(A.K(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=J.kt(J.oN(d.CW,0,new C.cK4(),x),0)
j=r.i("aM.T")
if(a1){j=B.aX.h(0,j.a(200))
j.toString}else{j=B.aX.h(0,j.a(900))
j.toString}j=A.bL(A.c("$"+x,a0,a0,a0,a0,A.aB(A.K(a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=B.d.p(t,0)
if(t>0){r=r.i("aM.T")
if(a1){r=B.aX.h(0,r.a(300))
r.toString}else{r=B.aX.h(0,r.a(800))
r.toString}}else if(a1){r=B.hq.h(0,y.f.i("aM.T").a(200))
r.toString}else{r=B.aA.h(0,r.i("aM.T").a(800))
r.toString}p.push(A.jU(A.a([n,E.HN,l,k,i,h,g,f,j,A.bL(A.c("Arrears: $"+x,a0,a0,a0,a0,A.aB(A.K(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)],y.F),new A.d1(o,y.x),a0,!1))
p=A.kx(a0,D.czc,a0,a0,a0,a0,p,!0,!0,a0)
o=J.bb(d.CW,new C.cK5(d,a2,a1,a3),y.dd)
x=A.t(o,o.$ti.i("Y.E"))
s.push(A.av(new A.P(B.a7,A.z(A.a([D.dMb,B.ar,q,B.bo,A.l3(new A.ll(p,!1,a0,a0),A.z(x,B.m,B.h,B.j,0,B.l))],m),B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0))
return A.b9(new A.c9(A.z(s,B.u,B.h,B.j,0,B.l),1480,a0,a0),a0,B.n,B.aJ,a0,a0,a0,B.U)},
a1t(d,e){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p
var $async$a1t=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:p=e.b
if(p==null)p=0
u=e.w
t=u>0
s=t?u:0
r=e.ga9r()
q=t?u:0
if(q-e.goJ()-e.goK()>0)q=65
else q=e.goK()>0?35:15
u=t?u:0
if(u-e.goJ()-e.goK()>0)u="60+ Days"
else u=e.goK()>0?"31-60 Days":"1-30 Days"
x=2
return A.b(v.a2A(d,F.ftL(u,s,e.r,q,!0,null,null,null,e.f,null,r,0,p,e.c,"Form N4 / 10-Day Statutory Notice",e.e,e.a,e.d)),$async$a1t)
case 2:return A.h(null,w)}})
return A.i($async$a1t,w)},
a2A(d,e){var x=0,w=A.j(y.H),v,u
var $async$a2A=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=e.b
u=u>0?u:null
v=e.a
v=v>0?v:null
x=2
return A.b(A.a6q(d,e.y,e.at,null,null,null,e.w,u,e.c,e.e,v,e.d),$async$a2A)
case 2:return A.h(null,w)}})
return A.i($async$a2A,w)},
bvR(b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=A.ah(b3,!0,y.d),a9=A.ah(b3,!0,y.aK),b0=y.N,b1=J.bb(a6.CW,new C.cJB(),b0).e_(0),b2=A.t(b1,A.F(b1).c)
B.c.fm(b2)
b1=a6.f
x=a6.CW
if(!(b1==null)){b1=J.ap(x,new C.cJC(a6))
x=A.t(b1,b1.$ti.i("q.E"))}b1=J.bX(x)
w=y.aa
v=A.dz(new A.f1(b1.bY(x,new C.cJD(),y.B),w),w.i("q.E"))
u=A.b3(a6.y,a6.z,1,0,0,0,0)
t=new A.Z(Date.now(),0,!1)
s=new C.cJT(a6)
r=a6.y===A.bt(t)&&a6.z===A.cm(t)
w=y.i
q=b1.b3(x,0,new C.cJL(r),w)
p=q*(a6.r/100)
o=J.ap(a9.e,new C.cJM(a6,s,x)).b3(0,0,new C.cJN(),w)
n=o*a6.w
m=J.ap(a8.b,new C.cJO(a6,s,v)).b3(0,0,new C.cJP(),w)
l=q-p-n-m-a6.x
k=A.r(b3).ax.a===B.bk
j=A.r(b3).ax
w=A.r(b3).ok.r
b1=y.p
w=A.a6(B.am,A.a([A.z(A.a([A.c("Monthly Owner Packet & Distribution Statement Generator",a7,a7,a7,a7,w==null?a7:w.aP(B.K),a7,a7,a7),D.e0r],b1),B.u,B.h,B.j,0,B.l),A.aV(D.b3d,a7,D.don,new C.cJQ(a6,q,p,o,n,m,l,u),a7)],b1),B.Y,12,12)
i=a6.z
h=y.v
g=A.a([],h)
for(f=y.u,e=1;e<=12;++e)g.push(new A.V(e,A.c(A.bN("MMMM",a7).R(A.b3(2026,e,1,0,0,0,0)),a7,a7,a7,a7,a7,a7,a7,a7),B.S,a7,f))
d=y.s
g=A.aU(A.aT(B.MK,i,!0,!1,g,a7,new C.cJR(a6),a7,d),a7,150)
i=a6.y
h=A.a([],h)
for(a0=A.bt(t);a0>=A.bt(t)-5;--a0)h.push(new A.V(a0,A.c(""+a0,a7,a7,a7,a7,B.ez.fu(B.cK),a7,a7,a7),B.S,a7,f))
i=A.a([D.bbf,D.e9u,g,A.aU(A.aT(B.BM,i,!0,!1,h,a7,new C.cJS(a6),a7,d),a7,115),A.aG(D.bbL,a7,D.doK,new C.cJE(a6,t),a7)],b1)
if(!r)i.push(A.aI(!1,D.dys,a7,a7,!0,a7,a7,new C.cJF(a6,t),a7,a7))
i=A.av(new A.P(B.he,A.a6(B.N,i,B.Y,10,12),a7),a7,a7,a7,a7,a7,a7)
h=B.c.m(b2,a6.f)?a6.f:a7
g=A.a([D.aPx],y.I)
f=A.B(b2)
B.c.q(g,new A.y(b2,f.i("V<m>(1)").a(new C.cJG()),f.i("y<1,V<m>>")))
b0=A.av(new A.P(B.a7,A.z(A.a([D.e3n,B.bo,A.aT(D.byR,h,!0,!1,g,a7,new C.cJH(a6),a7,b0),B.Z,A.c("Property Management Fee: "+B.d.p(a6.r,1)+"%",a7,a7,a7,a7,A.aB(a7),a7,a7,a7),A.v_(22,a7,15,4,a7,new C.cJI(a6),a6.r),A.c("In-House Maintenance Billable Rate: $"+B.d.p(a6.w,0)+"/hr",a7,a7,a7,a7,A.aB(a7),a7,a7,a7),A.v_(19,a7,120,25,a7,new C.cJJ(a6),a6.w),A.c("Monthly CapEx Reserve Holdback: $"+B.d.p(a6.x,0),a7,a7,a7,a7,A.aB(a7),a7,a7,a7),A.v_(20,a7,1000,0,a7,new C.cJK(a6),a6.x)],b1),B.u,B.h,B.j,0,B.l),a7),a7,a7,a7,a7,a7,a7)
g=a6.f
h=A.c("OWNER DISTRIBUTION STATEMENT \u2014 "+(g==null?"All properties":g),a7,a7,a7,a7,B.bT,a7,a7,a7)
g=A.bN("MMMM yyyy",a7).R(u)
f=r?"rent = est. collected this cycle":"rent = scheduled lease rent"
d=j.rx
g=A.c("Statement Period: "+g+" ("+f+")",a7,a7,a7,a7,A.K(a7,a7,d==null?j.k3:d,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
if(k){f=B.hq.h(0,y.f.i("aM.T").a(200))
f.toString}else{f=B.aA.h(0,y.e.i("aM.T").a(800))
f.toString}f=a6.a2C("1. Gross Rent & Parking Collected",q,f)
d=B.d.p(a6.r,1)
a1=y.e
a2=a1.i("aM.T")
if(k){a2=B.aX.h(0,a2.a(300))
a2.toString}else{a2=B.aX.h(0,a2.a(700))
a2.toString}a2=a6.a2C("2. Less: Management Fee ("+d+"%)",-p,a2)
d=B.d.p(o,1)
a3=B.d.p(a6.w,0)
a4=a1.i("aM.T")
if(k){a4=B.aX.h(0,a4.a(300))
a4.toString}else{a4=B.aX.h(0,a4.a(700))
a4.toString}a4=a6.a2C("3. Less: Maintenance Tech Time ("+d+" hrs @ $"+a3+"/hr)",-n,a4)
d=a1.i("aM.T")
if(k){d=B.aX.h(0,d.a(300))
d.toString}else{d=B.aX.h(0,d.a(700))
d.toString}d=a6.a2C("4. Less: Materials, Invoices & Vendor Expenses",-m,d)
a3=a6.x
a5=a1.i("aM.T")
if(k){a5=B.bR.h(0,a5.a(300))
a5.toString}else{a5=B.bR.h(0,a5.a(800))
a5.toString}a5=a6.a2C("5. Less: Monthly CapEx Reserve Holdback",-a3,a5)
a1=a1.i("aM.T")
if(k){a1=B.df.h(0,a1.a(200))
a1.toString}else{a1=B.df.h(0,a1.a(900))
a1.toString}a1=A.a([b0,A.av(new A.P(B.x,A.z(A.a([h,g,B.hA,f,a2,a4,d,a5,D.aKr,a6.aWs("NET OWNER DISTRIBUTION PAYOUT (EFT / Interac e-Transfer)",l,a1,!0)],b1),B.u,B.h,B.j,0,B.l),a7),a7,a7,a7,a7,a7,a7)],b1)
b0=v.a!==0?v.gS(0):a7
h=a6.f
return A.b9(new A.c9(A.z(A.a([w,B.Z,i,B.Z,new A.ba(a1,860,16,12,B.Ni,a7),B.cO,A.fg_(a7,a7,a6.r,a7,b0,h,a7,a7,a7)],b1),B.u,B.h,B.j,0,B.l),1480,a7,a7),a7,B.n,B.aJ,a7,a7,a7,B.U)},
aWs(d,e,f,g){var x,w=null,v=e<0?"-$":"$",u=g?B.K:B.bP
u=A.a1(A.c(d,w,w,w,w,A.K(w,w,w,w,w,w,w,w,w,w,w,g?16:14,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
x=B.d.p(Math.abs(e),2)
return new A.P(B.f0,A.E(A.a([u,B.aZ,A.c(v+x,w,w,w,w,A.aB(A.K(w,w,f,w,w,w,w,w,w,w,w,g?18:14,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.m,B.aS,B.j,0,w),w)},
a2C(d,e,f){return this.aWs(d,e,f,!1)},
bEc(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f
if(l==null)l="All properties"
x=A.bN("MMMM yyyy",m).R(j)
w=B.d.p(d,2)
v=B.d.p(n.r,1)
u=B.d.p(h,2)
t=B.d.p(f,1)
s=B.d.p(e,2)
r=B.d.p(g,2)
q=B.d.p(n.x,2)
p=B.d.p(i,2)
o=n.c
o.toString
A.aN(m,m,!0,m,new C.cLq(n,"================================================================\nMONTHLY OWNER DISTRIBUTION PACKET\nProperty: "+l+"\nPeriod:   "+x+"\n================================================================\nGross Rent Collected:                      $"+w+"\nLess Property Management Fee ("+v+"%):     -$"+u+"\nLess Field Maintenance Labor ("+t+"h):      -$"+s+"\nLess Vendor & Material Receipts:          -$"+r+"\nLess CapEx Reserve Contribution:          -$"+q+"\n----------------------------------------------------------------\nNET OWNER PAYOUT (EFT / Interac e-Transfer): $"+p+"\n================================================================\n",j),o,m,!0,!0,y.z)},
bxr(d){var x,w,v,u,t=null,s=A.ah(d,!0,y.w),r=A.ah(d,!0,y.J),q=s==null
if(q)x=t
else{w=s.MR(r==null?t:r.gdm())
x=w}if(x==null)x="CA"
if(q)q=t
else q=s.hH(r==null?t:r.gdm())
v=q===!0
u=!v||x==="CA"||x==="BOTH"
q=A.r(d)
w=A.r(d)
return new A.fr(this.fx,new C.cKR(this,!v,v,u,w.ax,q.ax.a===B.bk,s),t,t,y.a4)},
TC(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$TC=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.k1.vs(82,1400),$async$TC)
case 7:r=e
if(J.bD(r)){x=1
break}s.l(new C.cLG(s))
q=A.a([],y.Y)
l=J.an(r),k=y.cM.i("eB.S"),j=s.id
case 8:if(!l.u()){x=9
break}p=l.gF(l)
x=10
return A.b(p.iK(),$async$TC)
case 10:o=e
i=k.a(o)
n="data:image/jpeg;base64,"+B.co.ge3().bk(i)
i=p.b.length!==0?p.b:"receipt.jpg"
x=11
return A.b(j.cAS(n,"Tax Year "+s.fr+" Receipt ("+p.b+")","receipt",0,"Expense",i),$async$TC)
case 11:m=e
if(m!=null)J.aw(q,m)
x=8
break
case 9:if(s.c!=null)s.l(new C.cLH(s,q))
u=2
x=6
break
case 4:u=3
g=t.pop()
if(s.c!=null)s.l(new C.cLI(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$TC,w)},
by2(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=A.r(b5).ax.a===B.bk,a9=A.r(b5).ax,b0=A.ah(b5,!0,y.d),b1=A.ah(b5,!0,y.ck),b2=y.s,b3=y.N,b4=A.C(b2,b3)
for(x=J.an(b1.gaV());x.u();){w=x.gF(x)
v=w.a
if(v!=null)b4.k(0,v,w.Q)}u=C.fOh(b0.b,b4)
b4=J.bb(a5.CW,new C.cL_(),b3).e_(0)
t=A.t(b4,A.F(b4).c)
B.c.fm(t)
if(B.c.m(t,a5.k4))s=a5.k4
else s=t.length===0?a6:B.c.gS(t)
b4=J.ap(a5.CW,new C.cL0(s))
r=A.t(b4,b4.$ti.i("q.E"))
a7.a=null
for(b4=r.length,q=0;q<b4;++q){x=r[q].b
if((x==null?0:x)>0){a7.a=x
break}}if(a7.a==null&&s!=null)for(b4=J.an(b1.gaV());b4.u();){x=b4.gF(b4)
if(x.Q===s){w=x.a
w=(w==null?0:w)>0}else w=!1
if(w){a7.a=x.a
break}}b4=y.i
p=B.c.b3(r,0,new C.cL1(),b4)
o=B.c.b3(r,0,new C.cLc(),b2)
x=a5.ok
n=A.bq(x.a.a)
if(n==null)n=0
m=n*(a5.at/100)
l=B.d.am(n-m,0,1/0)
w=new C.cLl(a5,r,p,o)
v=A.B(r)
k=v.i("G<1>")
j=A.t(new A.G(r,v.i("w(1)").a(new C.cLe()),k),k.i("q.E"))
i=!1
if(j.length!==0)if(n>0){k=a7.a
k=k!=null&&k>0
i=k}k=A.B(u)
h=k.i("G<1>")
g=A.t(new A.G(u,k.i("w(1)").a(new C.cLf()),h),h.i("q.E"))
h=J.ap(a5.CW,new C.cLg())
f=A.t(h,h.$ti.i("q.E"))
h=y.p
e=A.a([],h)
if(f.length!==0){d=B.bS.E(a8?0.16:0.12)
a0=y.e
a1=a0.i("aM.T")
if(a8){a1=B.bl.h(0,a1.a(300))
a1.toString}else{a1=B.bR.h(0,a1.a(900))
a1.toString}a1=A.R(D.b2o,a1,a6,30)
a2=f.length
a0=a0.i("aM.T")
if(a8){a0=B.bl.h(0,a0.a(200))
a0.toString}else{a0=B.bR.h(0,a0.a(900))
a0.toString}a0=A.c("Vacant Unit Utility Guard: "+a2+" Vacant Unit(s) Monitored for Silent Leaks / HVAC Waste",a6,a6,a6,a6,A.K(a6,a6,a0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
a2=A.B(f)
a3=a2.i("y<1,m>")
e.push(A.av(A.bu(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,a1,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("Vacant units ("+A.dy(new A.y(f,a2.i("m(1)").a(new C.cLh()),a3),0,A.e6(3,"count",b2),a3.i("Y.E")).Y(0,", ")+") are excluded from occupant headcount RUBS splits and flagged if daily water/electric draw exceeds vacant baseline ($1.50/day).",a6,a6,a6,a6,a6,a6,a6,a6),a6,a0,a6,a6,A.aG(B.r4,a6,D.ea2,new C.cLi(b5),a6),a6),a6,d,a6,a6,B.bM,a6))}b2=a5.ay.c
if(b2.length!==0){d=A.B(b2)
B.c.q(e,new A.y(b2,d.i("x(1)").a(new C.cLj(a9,a8,b5)),d.i("y<1,x>")))}if(g.length!==0){b2=a9.id
if(b2==null)b2=a9.fy
b2=b2.E(a8?0.3:0.45)
d=A.R(B.bB,a9.fy,a6,32)
a0=B.c.gS(g)
a1=B.c.gS(g)
a2=B.d.p(B.c.gS(g).gXx(),1)
a3=a9.k1
a0=A.c("Utility spike: "+a0.b+" "+a1.c+" is +"+a2+"% vs. recent average",a6,a6,a6,a6,A.K(a6,a6,a3==null?a9.go:a3,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
e.push(A.av(A.bu(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("$"+B.d.p(B.c.gS(g).d,2)+" this month vs. $"+B.d.p(B.c.gS(g).e,2)+" average. Possible leak or equipment fault.",a6,a6,a6,a6,A.aB(a6),a6,a6,a6),a6,a0,a6,a6,A.bh(D.a1u,a6,D.e_J,new C.cLk(b5),a6),a6),a6,b2,a6,a6,B.cY,a6))}b2=a9.rx
b2=A.a([D.dwf,A.c("Based on expenses categorised as utilities (current month vs. previous 3 months).",a6,a6,a6,a6,A.K(a6,a6,b2==null?a9.k3:b2,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.bo],h)
if(u.length===0)b2.push(D.cVc)
B.c.q(b2,new A.y(u,k.i("x(1)").a(new C.cL2(a8)),k.i("y<1,x>")))
b2=A.av(new A.P(B.a7,A.z(b2,B.u,B.h,B.j,0,B.l),a6),a6,a6,a6,a6,a6,a6)
k=A.B(t)
d=k.i("y<1,V<m>>")
k=A.t(new A.y(t,k.i("V<m>(1)").a(new C.cL3()),d),d.i("Y.E"))
k=A.aT(B.oZ,s,!0,!1,k,a6,new C.cL4(a5),a6,b3)
d=A.aT(B.a48,a5.as,!0,!1,D.cmN,a6,new C.cL5(a5),a6,b3)
x=A.a2(a6,B.v,!1,a6,!0,B.k,a6,A.a3(),x,a6,a6,a6,a6,a6,2,D.boc,B.n,!0,a6,!0,a6,!1,a6,B.D,a6,a6,a6,a6,B.ah,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new C.cL6(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,B.x,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,A.aB(a6),!0,B.p,a6,B.E,a6,a6,a6,a6)
b3=A.hR(a6,a6,a6,a6,!1,!1,D.cqx,new C.cL7(a5),a6,a6,a5.Q,b3)
b4=A.hR(a6,a6,a6,a6,!1,!1,D.cr6,new C.cL8(a5),a6,a6,a5.at,b4)
a0=A.bh(B.a2s,a6,D.dy0,!i?a6:new C.cL9(a7,a5,n,j,w,o,p,l,b5),a6)
a1=A.aG(B.BD,a6,D.dux,j.length===0||n<=0?a6:new C.cLa(a5,j,w,l,n,b5),a6)
b3=A.a([D.e4o,B.H,A.a6(B.N,A.a([new A.aQ(B.GZ,k,a6),new A.aQ(B.H_,d,a6),new A.aQ(B.Tw,x,a6),b3,b4,a0,a1,A.aG(B.fa,a6,D.dsO,r.length===0?a6:new C.cLb(a7,a5,r,w,l,n,b5),a6)],h),B.Y,12,12)],h)
if(r.length!==0){b4=a7.a
b4=b4==null||b4<=0}else b4=!1
if(b4)B.c.q(b3,A.a([B.Q,A.c("Select a SQL-synced property with valid PropertyID and UnitIDs to commit RUBS splits to SQL Server.",a6,a6,a6,a6,A.K(a6,a6,a9.fy,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],h))
b3.push(B.bo)
if(n>0)b3.push(new A.P(B.bA,A.c(a5.as+": Master $"+B.d.p(n,2)+" \u2212 Owner Common ("+B.d.p(a5.at,0)+"%): $"+B.d.p(m,2)+" = Tenant Allocable: $"+B.d.p(l,2),a6,a6,a6,a6,A.aB(A.K(a6,a6,a9.b,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),a6))
if(a5.ax!=null){b4=B.au.E(a8?0.2:0.1)
x=A.a_(8)
k=A.aW(B.au.E(a8?0.5:0.35),1)
d=a5.ax
a0=d.r
a1=d.y
d=B.d.p(d.z,2)
a2=B.d.p(a5.ax.Q,2)
a3=B.d.p(a5.ax.as,2)
if(a8){a4=B.m4.h(0,y.f.i("aM.T").a(100))
a4.toString}else{a4=B.by.h(0,y.e.i("aM.T").a(900))
a4.toString}B.c.q(b3,A.a([A.a7(a6,A.c("SQL Persisted RUBS Split ("+a0+" \u2022 "+a1+"): Master $"+d+" - Owner Common Area $"+a2+" = Allocable $"+a3,a6,a6,a6,a6,A.aB(A.K(a6,a6,a4,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),B.C,a6,a6,new A.ab(b4,a6,k,x,a6,a6,B.F),a6,a6,a6,B.bM,B.b0,a6,a6,1/0)],h))}if(r.length===0)b3.push(D.dU5)
else B.c.q(b3,new A.y(r,v.i("x(1)").a(new C.cLd(w,l,n)),v.i("y<1,x>")))
e.push(new A.ba(A.a([b2,A.av(new A.P(B.a7,A.z(b3,B.u,B.h,B.j,0,B.l),a6),a6,a6,a6,a6,a6,a6)],h),960,16,12,B.c7k,a6))
return A.b9(new A.c9(A.z(e,B.u,B.h,B.j,0,B.l),1480,a6,a6),a6,B.n,B.aJ,a6,a6,a6,B.U)},
bt9(d){var x=A.r(d),w=this.e
w===$&&A.n()
return new A.fr(w,new C.cJr(this,x.ax),null,null,y.bd)},
avz(d,e){var x,w,v=null,u=this.c
u.toString
x=A.r(u).ax
u=A.c(e,v,v,v,v,A.aB(B.bT),v,v,v)
w=x.rx
return A.z(A.a([u,A.c(d,v,v,v,v,A.K(v,v,w==null?x.k3:w,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],y.p),B.m,B.h,B.j,0,B.l)},
QV(d){switch(B.b.j(d)){case"5":return"Line 8521 (Advertising)"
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
a_Z(c2){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$a_Z=A.e(function(c3,c4){if(c3===1)return A.f(c4,w)
for(;;)switch(x){case 0:c0=A.ah(c2,!1,y.w)
c1=A.ah(c2,!1,y.J)
if(c0==null)t=null
else t=c0.hH(c1==null?null:c1.gdm())
s=t!==!0
t=y.q
r=c2.G(t).f
q=""+u.fr
r.N(A.aL(null,null,null,null,null,B.k,null,A.c(s?"Building 5-File CRA Form T776 Audit Defense .ZIP Package for Tax Year "+q+"...":"Building 5-File CPA Audit Defense .ZIP Package for Tax Year "+q+"...",null,null,null,null,null,null,null,null),null,B.im,null,null,null,null,null,null,null,null,null,null))
r=u.fr
x=3
return A.b(A.aBx("US",!0,u.w,null,null,r),$async$a_Z)
case 3:p=c4
r=p==null
q=r?null:p.x
o=q==null?u.fy:q
if(o==null)o=new A.Ho(null,0,0,0,0,0,B.aaK,"","")
q=r?null:p.z
n=q==null?u.go:q
if(n==null)n=A.ffC(null,B.aaL,0,!0,B.rN,0,!0,!1,!1,0,100,0,B.aaM,!1,750,750,u.fr,0,0,0)
q=y.N
m=new A.PR(A.a([],y.bc),A.C(q,y.s))
l=new C.cLm(m)
if(s){k=y.T
j=A.a(["CRA T776 Line,Category Description,Transactions,AmountCAD"],k)
for(i=o.Q,h=i.length,g=0;g<i.length;i.length===h||(0,A.X)(i),++g){f=i[g]
e=u.QV(f.b)
j.push('"'+e+'","'+A.bC(f.c,'"','""')+'",'+f.e+","+B.d.p(f.d,2))}d=B.c.Y(j,"\n")
a0=n.ay*1.60934
j=""+u.fr
i=r?null:p.c
if(i==null)i="CRA-T776-"+j
h=B.d.p(o.e,2)
e=B.d.p(o.f,2)
a1=B.d.p(u.ch.d,2)
a2=B.d.p(o.w,2)
a3=n.f
a4=B.d.p(a3,1)
a5=B.d.p(a0,1)
a6=u.fr
a7=r?null:p.c
if(a7==null)a7="CRA-T776-"+a6
a8=A.IN(A.at(["jurisdiction","CA-CRA","form","T776","taxYear",a6,"certificateId",a7,"activeRentalOperationsHours",a3,"estimatedTravelHours",n.r,"totalLoggedHours",n.e,"totalMotorVehicleKilometres",A.eF(B.d.p(a0,1)),"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=A.a(["ID,Date,Property,Kilometres,AllowanceCAD,Purpose,RouteSummary"],k)
r=!r
if(r)for(a3=p.at,a6=a3.length,g=0;g<a3.length;a3.length===a6||(0,A.X)(a3),++g){a9=a3[g]
a7=A.bN("yyyy-MM-dd",null).R(a9.b)
b0=A.bC(a9.d,'"','""')
b1=B.d.p(a9.e*1.60934,1)
b2=B.d.p(a9.f,2)
b3=A.bC(a9.r,'"','""')
q.push(""+a9.a+","+a7+',"'+b0+'",'+b1+","+b2+',"'+b3+'","'+A.bC(a9.w,'"','""')+'"')}k=A.a(["ExpenseID,Date,Property,Category,CRAT776Line,AmountCAD,HasReceiptPhoto,ReceiptUrl,Description"],k)
if(r)for(r=p.as,a3=r.length,g=0;g<r.length;r.length===a3||(0,A.X)(r),++g){b4=r[g]
a6=A.bN("yyyy-MM-dd",null).R(b4.b)
a7=A.bC(b4.d,'"','""')
b0=B.d.p(b4.x,2)
b1=b4.z
if(b1==null)b1=""
k.push(""+b4.a+","+a6+',"'+a7+'","'+b4.e+'","'+b4.f+'",'+b0+","+b4.y+',"'+b1+'","'+A.bC(b4.w,'"','""')+'"')}l.$2("01_CRA_Form_T776_Summary_"+u.fr+".csv",d)
l.$2("02_CRA_T776_Audit_Defense_Binder_"+u.fr+".html",'<html><body style="font-family:sans-serif;padding:24px;"><h1>CRA Form T776 \u2014 Statement of Real Estate Rentals Audit Defense Binder ('+j+")</h1><p><strong>Certificate ID:</strong> "+i+"</p><p><strong>Gross Rental Income (Line 8299):</strong> $"+h+" CAD</p><p><strong>Total T776 Operating Expenses:</strong> $"+e+" CAD</p><p><strong>CCA Claim (Area A / Line 9936):</strong> $"+a1+" CAD</p><p><strong>Net Rental Income (Line 9946):</strong> $"+a2+" CAD</p><p><strong>Active Rental Management Hours:</strong> "+a4+" hrs \u2022 Motor Vehicle Log: "+a5+" km</p></body></html>")
l.$2("03_CRA_Active_Management_Hours_"+u.fr+".json",a8)
l.$2("04_CRA_Line_9281_Motor_Vehicle_Log_"+u.fr+".csv",B.c.Y(q,"\n"))
l.$2("05_CRA_T776_Receipt_Vault_Index_"+u.fr+".csv",B.c.Y(k,"\n"))}else{b5=o.as
if(!(b5.length!==0)){k=A.a(["IRS Line,Description,CRA T776 Line,Transactions,Amount"],y.T)
for(j=o.Q,i=j.length,g=0;g<j.length;j.length===i||(0,A.X)(j),++g){f=j[g]
h=f.b
k.push('"Line '+h+'","'+f.c+'","'+u.QV(h)+'",'+f.e+","+B.d.p(f.d,2))}b5=B.c.Y(k,"\n")}k=!r
b6=k&&p.ax.length!==0?p.ax:"<html><body><h1>IRS Schedule E &amp; REPS Audit Defense Binder ("+u.fr+")</h1><p>Total Rents (Line 3): $"+B.d.p(o.e,2)+"</p><p>Total Deductible Expenses (Line 20): $"+B.d.p(o.f,2)+"</p><p>REPS 750-Hour Total: "+B.d.p(n.e,1)+" hrs</p></body></html>"
j=u.fr
r=r?null:p.c
if(r==null)r="CPA-"+j+"-AUDIT"
b7=A.IN(A.at(["taxYear",j,"certificateId",r,"qualifiesAsRealEstateProfessional",n.at,"totalRealPropertyTradeHours",n.e,"totalRentalOperationsHours",n.f,"estimatedTravelHours",n.r,"totalGpsMiles",n.ay,"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=y.T
r=A.a(["ID,Date,Property,Miles,DeductionUSD,Purpose,RouteSummary"],q)
if(k)for(j=p.at,i=j.length,g=0;g<j.length;j.length===i||(0,A.X)(j),++g){a9=j[g]
h=A.bN("yyyy-MM-dd",null).R(a9.b)
e=A.bC(a9.d,'"','""')
a1=B.d.p(a9.e,1)
a2=B.d.p(a9.f,2)
a3=A.bC(a9.r,'"','""')
r.push(""+a9.a+","+h+',"'+e+'",'+a1+","+a2+',"'+a3+'","'+A.bC(a9.w,'"','""')+'"')}q=A.a(["ExpenseID,Date,Property,Category,ScheduleELine,Amount,HasReceiptPhoto,ReceiptUrl,Description"],q)
if(k)for(k=p.as,j=k.length,g=0;g<k.length;k.length===j||(0,A.X)(k),++g){b4=k[g]
i=A.bN("yyyy-MM-dd",null).R(b4.b)
h=A.bC(b4.d,'"','""')
e=B.d.p(b4.x,2)
a1=b4.z
if(a1==null)a1=""
q.push(""+b4.a+","+i+',"'+h+'","'+b4.e+'","'+b4.f+'",'+e+","+b4.y+',"'+a1+'","'+A.bC(b4.w,'"','""')+'"')}l.$2("01_IRS_Schedule_E_Summary_"+u.fr+".csv",b5)
l.$2("02_IRS_Audit_Defense_Binder_"+u.fr+".html",b6)
l.$2("03_REPS_750Hr_Participation_"+u.fr+".json",b7)
l.$2("04_GPS_Mileage_Audit_Log_"+u.fr+".csv",B.c.Y(r,"\n"))
l.$2("05_Expense_Receipt_Vault_Index_"+u.fr+".csv",B.c.Y(q,"\n"))}b8=A.fio().mY(m)
if(b8==null){x=1
break}r=""+u.fr
b9=s?"CRA_T776_Audit_Defense_Package_"+r+".zip":"CPA_Audit_Defense_Package_"+r+".zip"
r=new Uint8Array(A.lb(b8))
q=""+u.fr
x=4
return A.b(A.Bs(r,b9,"application/zip",s?"CRA Form T776 Audit Defense Package ("+q+")":"IRS Schedule E & CPA Audit Defense Package ("+q+")",null),$async$a_Z)
case 4:if(c2.e==null){x=1
break}t=c2.G(t).f
r=B.by.h(0,y.e.i("aM.T").a(700))
r.toString
t.N(A.aL(null,null,null,r,null,B.k,null,A.c("Exported "+b9+" (5 audit files, "+B.d.p(b8.length/1024,1)+" KB)!",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a_Z,w)},
aiQ(d){return this.bTI(d)},
bTI(d){var x=0,w=A.j(y.H),v=this,u
var $async$aiQ=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u={}
u.a=u.b=!0
u.c=!1
u.d=null
x=2
return A.b(A.aN(null,null,!0,null,new C.cLF(u,v,d),d,null,!0,!0,y.H),$async$aiQ)
case 2:return A.h(null,w)}})
return A.i($async$aiQ,w)},
Qt(d,e,f){var x,w=null,v=this.c
v.toString
x=A.r(v).ax
v=x.rx
return new A.aQ(D.axr,A.av(new A.P(B.a7,A.z(A.a([A.c(d,w,w,w,w,A.K(w,w,v==null?x.k3:v,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.aa,A.c(e,w,w,w,w,A.aB(A.K(w,w,f,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.u,B.h,B.j,0,B.l),w),w,w,w,w,w,w),w)}}
C.a_7.prototype={
a0(){return new C.ajY(new C.bm4(new A.aq()),D.ajh)},
gai(){return null}}
C.ajY.prototype={
a9(){this.ac()
this.IN()},
IN(){var x=0,w=A.j(y.H),v,u=this,t
var $async$IN=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dyd(u))
u.a.toString
x=3
return A.b(u.d.GK(null),$async$IN)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dye(u,t))
case 1:return A.h(v,w)}})
return A.i($async$IN,w)},
a31(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$a31=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dys(u))
u.a.toString
x=3
return A.b(u.d.a9E(null),$async$a31)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.dyt(u))
x=t!=null?4:5
break
case 4:s=J.ac(t)
r=s.h(t,"postedExpensesCount")
q=r==null?s.h(t,"PostedExpensesCount"):r
if(q==null)q=0
r=s.h(t,"totalPostedLine8710Cad")
if(r==null)r=s.h(t,"TotalPostedLine8710Cad")
p=A.ag(r==null?0:r)
r=s.h(t,"skippedAlreadyPostedCount")
o=r==null?s.h(t,"SkippedAlreadyPostedCount"):r
if(o==null)o=0
s=u.c.G(y.q).f
r=B.by.h(0,y.e.i("aM.T").a(800))
r.toString
s.N(A.aL(null,null,null,r,null,B.k,null,A.c("CRA Form T776 Line 8710: Posted "+A.k(q)+" deductible interest entry(ies) ($"+B.d.p(p,2)+" CAD; "+A.k(o)+" already posted this month).",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
x=6
return A.b(u.IN(),$async$a31)
case 6:case 5:case 1:return A.h(v,w)}})
return A.i($async$a31,w)},
J2(d){return this.bTY(d)},
bTX(){return this.J2(null)},
bTY(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$J2=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:h={}
x=3
return A.b(new A.i3(new A.aq()).k8(0),$async$J2)
case 3:g=f
if(u.c==null){x=1
break}t=d==null
s=t?null:d.c
if(s==null){u.a.toString
r=null}else r=s
if(r==null){s=J.ac(g)
r=s.gaL(g)?s.gS(g).a:null}h.a=r
if(r==null||r<=0){u.c.G(y.q).f.N(D.dbF)
x=1
break}s=t?null:d.e
if(s==null)s=""
q=$.ar()
p=!t
o=p?B.d.p(d.x,2):""
n=p?B.d.p(d.y,2):""
m=p?""+d.Q:""
l=p?B.d.p(d.ay,0):""
k=p?B.d.p(d.ch,0):""
p=p?B.d.p(d.CW,0):""
j=t?null:d.r
h.b=j==null?"FixedMortgage":j
if((t?null:d.ax)!=null){t=d.ax
t.toString
t=A.bY(t)
i=t==null?new A.Z(Date.now(),0,!1).aM(31536e9):t}else i=new A.Z(Date.now(),0,!1).aM(31536e9)
h.c=i
t=u.c
t.toString
x=6
return A.b(A.aN(null,null,!0,null,new C.dyr(h,u,d,g,new A.H(new A.as(s,B.R,B.P),q),new A.H(new A.as(o,B.R,B.P),q),new A.H(new A.as(n,B.R,B.P),q),new A.H(new A.as(m,B.R,B.P),q),new A.H(new A.as(l,B.R,B.P),q),new A.H(new A.as(k,B.R,B.P),q),new A.H(new A.as(p,B.R,B.P),q)),t,null,!0,!0,y.y),$async$J2)
case 6:x=f===!0?4:5
break
case 4:x=7
return A.b(u.IN(),$async$J2)
case 7:case 5:case 1:return A.h(v,w)}})
return A.i($async$J2,w)},
Pu(d,e){var x=0,w=A.j(y.H),v=this,u
var $async$Pu=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=4
return A.b(A.aN(null,null,!0,null,new C.dyc(d,e),u,null,!0,!0,y.y),$async$Pu)
case 4:x=g===!0&&v.c!=null?2:3
break
case 2:x=5
return A.b(v.d.a76(d.a),$async$Pu)
case 5:x=6
return A.b(v.IN(),$async$Pu)
case 6:case 3:return A.h(null,w)}})
return A.i($async$Pu,w)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.na(2,j,"$"),h=B.df.h(0,y.e.i("aM.T").a(700))
h.toString
x=y.p
h=A.E(A.a([A.R(B.qR,h,j,j),B.O,D.dGa],x),B.m,B.h,B.J,0,j)
w=A.a([],x)
if(k.e.x.length!==0){v=k.r
u=v?j:k.gbW1()
w.push(A.bh(B.a1Y,j,A.c(v?"Posting...":"Post Month Line 8710 Interest",j,j,j,j,j,j,j,j),u,j))}w.push(A.aV(B.dm,j,D.dUV,new C.dyu(k),j))
h=A.a([A.a6(B.am,A.a([h,A.a6(B.N,w,B.W,8,8)],x),B.Y,8,12),B.Q],x)
if(k.f)h.push(B.ajJ)
else{w=k.e
if(w.x.length===0){x=A.r(d).ax
w=x.rx
h.push(A.c("No persisted mortgages or HELOCs yet. Add your property loans to split monthly P&I into non-deductible equity paydown vs. CRA Form T776 Line 8710 deductible interest and track renewal cliffs.",j,j,j,j,A.K(j,j,w==null?x.k3:w,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j))}else{w=A.bi(j,j,A.c("Total Debt: "+i.R(w.b)+" @ "+B.d.p(k.e.r,2)+"%",j,j,j,j,A.aB(j),j,j,j),j,j,j,j,j,j,j)
v=A.bi(j,j,A.c("Monthly P&I: "+i.R(k.e.c),j,j,j,j,A.aB(j),j,j,j),j,j,j,j,j,j,j)
u=A.r(d).ax
t=u.cy
if(t==null){t=u.CW
u=t==null?u.y:t}else u=t
t=i.R(k.e.f)
s=A.r(d).ax
r=s.db
if(r==null){r=s.cx
s=r==null?s.z:r}else s=r
s=A.a([A.a6(B.N,A.a([w,v,A.bi(j,u,A.c("CRA Line 8710 Deductible/mo: "+t,j,j,j,j,A.aB(A.K(j,j,s,j,j,j,j,j,j,j,j,j,j,j,B.a4,j,j,!0,j,j,j,j,j,j,j,j)),j,j,j),j,j,j,j,j,j,j),A.bi(j,j,A.c("Equity Paydown/mo: "+i.R(k.e.e),j,j,j,j,A.aB(j),j,j,j),j,j,j,j,j,j,j)],x),B.W,8,16),B.Q],x)
for(w=k.e.x,v=w.length,q=0;q<w.length;w.length===v||(0,A.X)(w),++q){p=w[q]
u=p.id==="Urgent"
t=u?B.bB:B.Kb
t=A.R(t,u?A.r(d).ax.fy:A.r(d).ax.b,j,j)
u=p.d
u=u.length!==0?u+" \u2022 ":""
r=i.R(p.x)
o=B.d.p(p.y,2)
u=A.c(u+p.e+" ("+p.r+") \u2014 "+r+" @ "+o+"%",j,j,j,j,B.az.fu(B.cK),j,j,j)
r=i.R(p.db)
o=i.R(p.fx)
n=B.d.p(p.fr,0)
m=i.R(p.dy)
l=p.go
l=l!=null?" \u2022 Renews in "+A.k(l)+"d":""
s.push(new A.c2(t,u,A.c("P&I: "+r+"/mo \u2022 Line 8710 Interest: "+o+" ("+n+"% traced) \u2022 Principal: "+m+l,j,j,j,j,B.ez.fu(B.cK),j,j,j),A.E(A.a([A.au(j,j,j,B.dl,j,j,new C.dyv(k,p),j,j,j,"Edit Loan",j),A.au(j,j,j,B.eh,j,j,new C.dyw(k,p,i),j,j,j,"Delete Loan",j)],x),B.m,B.h,B.J,0,j),j,!0,j,j,j,j,B.X,!0,j,j,j,!1,j,j,j,!1,j,j,j,j,j,j,j,j,!0,j,j))}B.c.q(h,s)}}return A.av(new A.P(B.a7,A.z(h,B.u,B.h,B.j,0,B.l),j),j,j,j,j,N.Wm,j)}}
var z=a.updateTypes(["ae(ae,jL)","w(jL)","aZ<~>()","m(jL)","v(jL,jL)","v(wv,wv)","w(kJ)","c2(kJ)","d6(jL)","cv(jL)","v?(jL)","v(v,jL)","ae(jL)","w(wv)","c2(wv)","Q<m,aC>(jL)","c2(jL)","Gx(Q<m,@>)","w(hd)"])
C.bqT.prototype={
$1(d){return y.G.a(d).Q},
$S:13}
C.bqU.prototype={
$1(d){return this.bc1(y.G.a(d))},
bc1(d){var x=0,w=A.j(y.W),v,u=2,t=[],s=this,r,q,p
var $async$$1=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.f2(d.a),$async$$1)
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
$S:449}
C.bqV.prototype={
$2(d,e){var x,w=y.S
w.a(d)
w.a(e)
x=B.b.aB(d.c,e.c)
return x!==0?x:B.b.aB(d.d,e.d)},
$S:z+4}
C.bqS.prototype={
$1(d){return A.bt(d)*12+A.cm(d)},
$S:2429}
C.bqP.prototype={
$0(){return A.C(y.s,y.i)},
$S:2430}
C.bqQ.prototype={
$2(d,e){var x,w,v,u,t,s,r=this
A.a9(d)
y.A.a(e)
x=r.a
w=J.ac(e)
v=w.h(e,x)
if(v==null)return
w=w.gd4(e)
u=w.bW(w,new C.bqM(x)).bY(0,new C.bqN(),y.i).dk(0)
t=u.length===0?0:B.c.i8(u,new C.bqO())/u.length
s=r.b.h(0,d)
x=s.a
w=r.d.h(0,x)
if(w==null)w="Property "+x
B.c.n(r.c,new C.wv(x,w,s.b,v,t))},
$S:2431}
C.bqM.prototype={
$1(d){var x=y.n.a(d).a,w=this.a
return x<w&&x>=w-3},
$S:2432}
C.bqN.prototype={
$1(d){return y.n.a(d).b},
$S:2433}
C.bqO.prototype={
$2(d,e){return A.ao(d)+A.ao(e)},
$S:85}
C.bqR.prototype={
$2(d,e){var x=y.t
x.a(d)
return B.d.aB(x.a(e).gXx(),d.gXx())},
$S:z+5}
C.fb3.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new C.fb2(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:6}
C.fb2.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="\u2022"
y.r.a(d)
y.D.a(e)
x=A.r(d).ax
w=A.r(d).ax.a===B.bk
v=j.b
u=y.p
t=A.E(A.a([D.b4P,B.O,A.a1(A.c("Qu\xe9bec Relev\xe9 31 (RL-31) & TAL Rent-Fixing Worksheet ("+v+")",i,i,i,i,i,i,i,i),1)],u),B.m,B.h,B.j,0,i)
s=A.bs(d,B.aP,y.bN).w
r=x.d
if(r==null)r=x.b
r=A.a([A.a7(i,D.eah,B.C,i,i,new A.ab(r.E(w?0.25:0.45),i,i,A.a_(10),i,i,B.F),i,i,i,i,B.ao,i,i,i),B.Q],u)
q=j.c
p=J.ac(q)
if(p.gaq(q)){q=x.rx
r.push(new A.P(B.f0,A.c("No occupied Qu\xe9bec (CA-QC) dwellings found for Dec 31, or connect CoreApi to export XML/PDF RL-31 slips.",i,i,i,i,A.K(i,i,q==null?x.k3:q,i,i,i,i,i,i,i,i,12.5,i,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),i))}else for(q=p.gag(q);q.u();){p=q.gF(q)
o=A.c(p.b+" \u2014 Dwelling #"+p.c,i,i,i,i,B.av,i,i,i)
n=A.c("Dec 31 Tenants: "+p.d+" \u2022 "+p.e,i,i,i,i,i,i,i,i)
r.push(new A.c2(B.w9,o,n,A.bi(i,i,A.c(p.f?"RL-31 Issued":"Ready",i,i,i,i,i,i,i,i),i,i,i,i,i,i,B.T),i,!0,i,i,i,i,B.X,!0,i,i,i,!1,i,i,i,!1,i,i,i,i,i,i,i,i,!0,i,i))}r.push(B.bo)
r.push(D.dLh)
r.push(B.Q)
q=j.d
p=j.e
o=j.f
r.push(new A.ba(A.a([A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),q,i,i,i,i,i,2,D.bmk,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i),A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),p,i,i,i,i,i,2,D.bnR,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.aN,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i),A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),o,i,i,i,i,i,2,D.brj,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i)],u),640,12,12,i,i))
r.push(B.V)
n=j.r
m=j.w
l=j.x
r.push(new A.ba(A.a([A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),n,i,i,i,i,i,2,D.br4,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i),A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),m,i,i,i,i,i,2,D.bw7,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i),A.a2(i,B.v,!1,i,!0,B.k,i,A.a3(),l,i,i,i,i,i,2,D.bmX,B.n,!0,i,!0,i,!1,i,B.D,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.x,i,i,i,i,i,i,i,i,i,i,i,A.aB(i),!0,B.p,i,B.E,i,i,i,i)],u),640,12,12,i,i))
r.push(B.V)
k=j.a
r.push(new A.dx(B.cF,i,i,A.bh(D.bh5,i,D.dZE,new C.fb_(k,q,d,j.y,o,n,m,l,p,e),i),i))
if(k.a!=null){q=B.au.E(w?0.2:0.1)
p=A.a_(10)
o=A.aW(B.au,1)
n=j.z
n=A.c("TAL Recommended Rent: "+n.R(k.a.c)+"/mo (+"+n.R(k.a.b)+"/mo \u2022 +"+B.d.p(k.a.d,2)+"%)",i,i,i,i,A.aB(B.cn),i,i,i)
m=k.a
B.c.q(r,A.a([B.H,A.a7(i,A.z(A.a([n,B.ar,A.c(m.e+" Tenant response window: "+m.f+" days.",i,i,i,i,B.b5,i,i,i)],u),B.u,B.h,B.j,0,B.l),B.C,i,i,new A.ab(q,i,o,p,i,i,B.F),i,i,i,i,B.ba,i,i,i)],u))}r=A.b9(A.z(r,B.a8,B.h,B.J,0,B.l),i,B.n,i,i,i,i,B.U)
u=A.a([],u)
if(k.a!=null)u.push(A.aG(B.fa,i,D.dM6,new C.fb0(k,v,j.z,d),i))
u.push(A.bP(B.bw,new C.fb1(d),i))
return A.aS(u,i,new A.aQ(new A.b6(0,720,0,s.a.b*0.82),r,i),i,i,i,!1,i,t,i)},
$S:8}
C.fb_.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:n=A.bq(u.b.a.a)
if(n==null)n=0
if(n<=0){u.c.G(y.q).f.N(D.dbt)
x=1
break}t=A.bq(u.e.a.a)
if(t==null)t=0
s=A.bq(u.f.a.a)
if(s==null)s=0
r=A.bq(u.r.a.a)
if(r==null)r=0
q=A.bq(u.w.a.a)
if(q==null)q=0
p=A.aF(B.b.j(u.x.a.a),null)
if(p==null)p=1
x=3
return A.b(u.d.a7M(n,r,q,t,s,p),$async$$0)
case 3:o=e
if(u.c.e!=null)u.y.$1(new C.faZ(u.a,o))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.faZ.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.fb0.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=""+v.b
t=v.c
s=v.a
r="AVIS DE MODIFICATION DU BAIL (Art. 1942 C.c.Q.)\nTax Year: "+u+"\nCurrent Rent: "+t.R(s.a.a)+"\nProposed New Monthly Rent: "+t.R(s.a.c)+" (+"+B.d.p(s.a.d,2)+"%)\n"+s.a.e
x=2
return A.b(A.cQ(new A.cO(r)),$async$$0)
case 2:x=3
return A.b(A.fM(r,"Quebec_TAL_Art1942_Notice_"+u+".txt","text/plain;charset=utf-8","Qu\xe9bec TAL Art. 1942 C.c.Q. Lease Modification Notice ("+u+")",null),$async$$0)
case 3:u=v.d
if(u.e!=null)u.G(y.q).f.N(D.d9U)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.fb1.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cLr.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
C.cLs.prototype={
$0(){var x=this.a,w=this.b,v=J.ac(w)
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
C.cLt.prototype={
$0(){var x=this.a
x.dy=J.o(this.b)
x.dx=!1},
$S:0}
C.cLJ.prototype={
$0(){return A.al(this.a).U(0,"/payments/new",null)},
$S:0}
C.cK_.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).f},
$S:z+0}
C.cK0.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).r},
$S:z+0}
C.cK1.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).ga9r()},
$S:z+0}
C.cK6.prototype={
$2(d,e){var x
A.ao(d)
x=y.S.a(e).w
return d+(x>0?x:0)},
$S:z+0}
C.cK7.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.a6q(v.a,u.y,u.Q,null,u.at,u.f,u.w,u.b,u.c,u.r,u.a,u.d),$async$$0)
case 2:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cK8.prototype={
$1(d){var x=this.a
return x.l(new C.cJZ(x))},
$S:3}
C.cJZ.prototype={
$0(){return this.a.db="All"},
$S:0}
C.cK9.prototype={
$1(d){var x,w,v=null
y.U.a(d)
x=d.a
w=this.a
return A.cJ(v,v,A.c(x+": $"+B.d.p(d.b,0),v,v,v,v,A.aB(v),v,v,v),v,new C.cJY(w,d),w.db===x,v,v,v)},
$S:889}
C.cJY.prototype={
$1(d){var x=this.a
return x.l(new C.cJU(x,this.b))},
$S:3}
C.cJU.prototype={
$0(){return this.a.db=this.b.a},
$S:0}
C.cKa.prototype={
$1(d){return y.E.a(d).ax===this.a.db},
$S:z+6}
C.cKb.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
y.E.a(d)
x=d.y
w=x>0
v=w?B.bB:B.db
if(w){u=y.e.i("aM.T")
if(q.b){u=B.aX.h(0,u.a(300))
u.toString}else{u=B.aX.h(0,u.a(700))
u.toString}}else if(q.b){u=B.hq.h(0,y.f.i("aM.T").a(200))
u.toString}else{u=B.aA.h(0,y.e.i("aM.T").a(700))
u.toString}u=A.R(v,u,p,p)
v=A.c(d.c+" \u2022 "+d.d+" \u2014 "+d.e,p,p,p,p,B.az,p,p,p)
x=B.d.p(x,2)
t=d.ay
s=t.length===0
r=s?"None":t
r=A.c("Balance: $"+x+" \u2022 "+d.at+"d past due \u2022 Recommended: "+r,p,p,p,p,A.aB(p),p,p,p)
if(w)x=A.bh(B.jJ,p,A.c(!s?t:"Serve Statutory Notice",p,p,p,p,p,p,p,p),new C.cJX(q.a,q.c,d),p)
else x=p
return A.bu(!1,B.X,!0,p,!0,p,p,p,!0,p,p,u,p,p,p,p,p,p,!1,p,p,p,p,p,r,p,v,p,p,x,p)},
$S:z+7}
C.cJX.prototype={
$0(){return this.a.a2A(this.b,this.c)},
$S:0}
C.cKc.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
y.S.a(d)
x=d.w
w=x>0
v=(w?x:0)>0
if(v){u=h.b
t=u.id
u=t==null?u.fy:t
u=new A.d1(u.E(h.c?0.22:0.28),y.x)}else u=g
t=A.bL(A.c(d.c+" \u2022 "+d.d,g,g,g,g,B.av,g,g,g),g)
s=A.bL(A.c(d.e,g,g,g,g,g,g,g,g),g)
r=A.bL(A.c("$"+B.d.p(d.f,0),g,g,g,g,A.aB(g),g,g,g),g)
q=A.bL(A.c("$"+B.d.p(d.r,0),g,g,g,g,A.aB(g),g,g,g),g)
p=B.d.p(d.gb8P(),0)
o=h.c
n=y.e
m=n.i("aM.T")
if(o){m=B.bR.h(0,m.a(300))
m.toString}else{m=B.bR.h(0,m.a(800))
m.toString}m=A.bL(A.c("-$"+p,g,g,g,g,A.aB(A.K(g,g,m,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.d.p(d.ga9r(),0)
if(o){l=B.hq.h(0,y.f.i("aM.T").a(200))
l.toString}else{l=B.aA.h(0,n.i("aM.T").a(800))
l.toString}l=A.bL(A.c("$"+p,g,g,g,g,A.aB(A.K(g,g,l,g,g,g,g,g,g,g,g,g,g,g,B.a4,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.d.p(d.goJ(),0)
if(d.goJ()>0){k=n.i("aM.T")
if(o){k=B.bR.h(0,k.a(300))
k.toString}else{k=B.bR.h(0,k.a(900))
k.toString}}else{k=h.b
j=k.rx
k=j==null?k.k3:j}p=A.bL(A.c("$"+p,g,g,g,g,A.aB(A.K(g,g,k,g,g,g,g,g,g,g,g,g,g,g,d.goJ()>0?B.K:B.bc,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
k=B.d.p(d.goK(),0)
if(d.goK()>0){j=n.i("aM.T")
if(o){j=B.aX.h(0,j.a(300))
j.toString}else{j=B.aX.h(0,j.a(700))
j.toString}}else{j=h.b
i=j.rx
j=i==null?j.k3:i}k=A.bL(A.c("$"+k,g,g,g,g,A.aB(A.K(g,g,j,g,g,g,g,g,g,g,g,g,g,g,d.goK()>0?B.K:B.bc,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
j=w?x:0
j=B.d.p(j-d.goJ()-d.goK(),0)
i=w?x:0
if(i-d.goJ()-d.goK()>0){n=n.i("aM.T")
if(o){o=B.aX.h(0,n.a(200))
o.toString}else{o=B.aX.h(0,n.a(900))
o.toString}}else{o=h.b
n=o.rx
o=n==null?o.k3:n}x=w?x:0
w=A.bL(A.c("$"+j,g,g,g,g,A.aB(A.K(g,g,o,g,g,g,g,g,g,g,g,g,g,g,x-d.goJ()-d.goK()>0?B.K:B.bc,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
return A.jU(A.a([t,s,r,q,m,l,p,k,w,A.bL(v?A.bh(B.jJ,g,D.asq,new C.cJW(h.a,h.d,d),g):D.aCN,g)],y.F),u,g,!1)},
$S:z+8}
C.cJW.prototype={
$0(){return this.a.a1t(this.b,this.c)},
$S:0}
C.cKd.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).gb8P()},
$S:z+0}
C.cK2.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).goJ()},
$S:z+0}
C.cK3.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).goK()},
$S:z+0}
C.cK4.prototype={
$2(d,e){var x
A.ao(d)
y.S.a(e)
x=e.w
x=x>0?x:0
return d+(x-e.goJ()-e.goK())},
$S:z+0}
C.cK5.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=this,o=null
y.S.a(d)
x=d.w
w=x>0
v=(w?x:0)>0
if(v){u=p.b
t=u.id
u=t==null?u.fy:t
u=u.E(p.c?0.22:0.28)}else u=o
t=y.p
s=A.a([A.E(A.a([A.a1(A.c(d.c+" \u2022 "+d.d,o,o,o,o,B.av,o,o,o),1),A.c("$"+B.d.p(d.r,0)+" / mo",o,o,o,o,A.aB(B.av),o,o,o)],t),B.m,B.aS,B.j,0,o),B.ar,A.c("Tenant: "+d.e+" \u2022 Paid: $"+B.d.p(d.ga9r(),0),o,o,o,o,A.aB(B.b5),o,o,o)],t)
if(v){r=B.d.p(d.goJ(),0)
q=B.d.p(d.goK(),0)
x=w?x:0
B.c.q(s,A.a([B.aa,A.c("Arrears: 0\u201330d $"+r+" \u2022 31\u201360d $"+q+" \u2022 60+d $"+B.d.p(x-d.goJ()-d.goK(),0),o,o,o,o,A.aB(A.K(o,o,p.b.fy,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o),B.Q,A.bh(B.jJ,o,D.asq,new C.cJV(p.a,p.d,d),o)],t))}return A.av(new A.P(B.ao,A.z(s,B.u,B.h,B.j,0,B.l),o),o,u,o,o,B.c0,o)},
$S:z+9}
C.cJV.prototype={
$0(){return this.a.a1t(this.b,this.c)},
$S:0}
C.cJB.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cJC.prototype={
$1(d){return y.S.a(d).c===this.a.f},
$S:z+1}
C.cJD.prototype={
$1(d){return y.S.a(d).b},
$S:z+10}
C.cJT.prototype={
$1(d){var x=this.a
return d.gaU()===x.y&&d.gb2()===x.z},
$S:2435}
C.cJL.prototype={
$2(d,e){A.ao(d)
y.S.a(e)
return d+(this.a?e.ga9r():e.r)},
$S:z+0}
C.cJM.prototype={
$1(d){var x
y.o.a(d)
if(this.b.$1(d.x))x=this.a.f==null||J.cB(this.c,new C.cJA(d))
else x=!1
return x},
$S:17}
C.cJA.prototype={
$1(d){return y.S.a(d).c===this.a.r},
$S:z+1}
C.cJN.prototype={
$2(d,e){A.ao(d)
y.o.a(e)
return d+B.r.ap(e.y.bt(e.x).a,6e7)/60},
$S:98}
C.cJO.prototype={
$1(d){var x
y._.a(d)
if(this.b.$1(d.x))x=this.a.f==null||this.c.m(0,d.b)
else x=!1
return x},
$S:43}
C.cJP.prototype={
$2(d,e){return A.ao(d)+y._.a(e).r},
$S:164}
C.cJQ.prototype={
$0(){var x=this
return x.a.bEc(x.b,x.e,x.d,x.f,x.c,x.r,x.w)},
$S:0}
C.cJR.prototype={
$1(d){var x
A.af(d)
if(d!=null){x=this.a
x.l(new C.cJz(x,d))}},
$S:4}
C.cJz.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cJS.prototype={
$1(d){var x
A.af(d)
if(d!=null){x=this.a
x.l(new C.cJy(x,d))}},
$S:4}
C.cJy.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cJE.prototype={
$0(){var x=this.b,w=this.a
w.l(new C.cJx(w,A.b3(A.bt(x),A.cm(x)-1,1,0,0,0,0)))},
$S:0}
C.cJx.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bt(w)
x.z=A.cm(w)},
$S:0}
C.cJF.prototype={
$0(){var x=this.a
x.l(new C.cJw(x,this.b))},
$S:0}
C.cJw.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bt(w)
x.z=A.cm(w)},
$S:0}
C.cJG.prototype={
$1(d){var x=null
A.a9(d)
return A.bj(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cJH.prototype={
$1(d){var x=this.a
x.l(new C.cJv(x,A.N(d)))},
$S:9}
C.cJv.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cJI.prototype={
$1(d){var x=this.a
return x.l(new C.cJu(x,A.ao(d)))},
$S:71}
C.cJu.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cJJ.prototype={
$1(d){var x=this.a
return x.l(new C.cJt(x,A.ao(d)))},
$S:71}
C.cJt.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cJK.prototype={
$1(d){var x=this.a
return x.l(new C.cJs(x,A.ao(d)))},
$S:71}
C.cJs.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cLq.prototype={
$1(d){var x,w,v=null
y.r.a(d)
x=this.b
w=A.hh(x,v,L.Rj)
return A.aS(A.a([A.aI(!1,B.bw,v,v,!0,v,v,new C.cLn(d),v,v),A.aG(B.jK,v,D.e9C,new C.cLo(this.c,x),v),A.aV(B.rh,v,D.e82,new C.cLp(this.a,x,d),v)],y.p),v,new A.aQ(B.nZ,w,v),v,v,v,!1,v,D.e2s,v)},
$S:12}
C.cLn.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cLo.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.fM(v.b,"Owner_Distribution_Statement_"+A.bN("yyyy_MM",null).R(u)+".txt","text/plain;charset=utf-8","Owner Distribution Statement ("+A.bN("MMMM yyyy",null).R(u)+")",null),$async$$0)
case 2:return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLp.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cQ(new A.cO(u.b)),$async$$0)
case 3:t=u.c
if(t.e==null||u.a.c==null){x=1
break}A.T(t,!1).M(null,y.X)
u.a.c.G(y.q).f.N(D.dc1)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKR.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Total Capitalized Cost Basis: $",a0="CRA Form T776 (Statement of Real Estate Rentals) Line-by-Line Tax Matrix ("
y.cj.a(a2)
x=a2.b
w=f.b
v=e
if(w){if(!(x==null)){v=x.ax
v=v.gd4(v)
v=v.dk(v)}u=v}else{if(!(x==null)){v=x.at
v=v.gd4(v)
v=v.dk(v)}u=v}if(u==null)u=A.a([],y.cW)
B.c.b7(u,new C.cKv())
t=B.c.b3(u,0,new C.cKw(),y.i)
if(w)v="CRA Form T776 Tax Bundler"
else v=f.c&&!f.d?"IRS Schedule E Tax Bundler":"CRA Form T776 & Schedule E Tax Bundler"
s=A.r(a1).ok.r
v=A.c(v,e,e,e,e,s==null?e:s.aP(B.K),e,e,e)
s=f.a
r=s.fr
q=A.a([],y.v)
for(p=A.bt(new A.Z(Date.now(),0,!1)),o=y.u;p>=A.bt(new A.Z(Date.now(),0,!1))-5;--p)q.push(new A.V(p,A.c("Tax year "+p,e,e,e,e,B.ez.fu(B.cK),e,e,e),B.S,e,o))
o=f.c
r=A.hR(e,e,e,e,!1,!1,q,new C.cKx(s,o),e,e,r,y.s)
q=A.aG(D.b6s,e,D.dWo,new C.cKI(a1),e)
n=u.length===0&&s.fy==null?e:new C.cKK(s,o,u,a1)
m=!o
l=y.p
n=A.a([v,r,q,A.aV(B.Ld,e,A.c(m?"Export T776 CSV":"Export CPA CSV",e,e,e,e,e,e,e,e),n,e)],l)
if(s.fy!=null||u.length!==0)n.push(A.aG(D.b9s,e,A.c(m?"Export T776 JSON":"Export CPA JSON",e,e,e,e,e,e,e,e),new C.cKL(s,o,x,t,u,a1),e))
n.push(A.aV(D.bgZ,e,D.dUb,new C.cKM(s,a1),e))
n.push(A.bh(B.Bz,e,A.c(w?"CRA Audit Defense Dossier":"IRS Audit Defense Dossier",e,e,e,e,e,e,e,e),new C.cKN(s,w,a1),e))
n.push(A.bh(B.vO,e,D.dNl,new C.cKO(s,a1),e))
n.push(A.bh(D.bed,e,A.c(w?"CapEx & CRA CCA Wizard":"CapEx & Depreciation Wizard ($2,500 Safe Harbor)",e,e,e,e,e,e,e,e),new C.cKP(s,a1),e))
v=s.k3
r=v?e:s.gc7Z()
q=v?B.cq:B.vZ
n.push(A.bh(q,e,A.c(v?"Uploading Receipt...":"Attach Receipt Photo ("+J.ai(s.k2)+")",e,e,e,e,e,e,e,e),r,e))
v=f.d
if(v)B.c.q(n,A.a([A.aG(D.bcz,e,D.dB_,new C.cKQ(a1),e),A.aG(D.b42,e,D.dFb,new C.cKy(a1),e),A.aG(D.b6e,e,A.c("Tax-Year Lock ("+s.fr+")",e,e,e,e,e,e,e,e),new C.cKz(s,a1),e),A.aG(B.oX,e,D.dCE,new C.cKA(s,a1),e)],l))
r=A.a6(B.N,n,B.Y,12,12)
q=f.e
n=q.d
if(n==null)n=q.b
k=f.f
n=n.E(k?0.25:0.45)
j=A.R(B.zP,q.b,e,28)
i=s.ch
h=i.a
h=A.c(w?"CRA Capital Cost Allowance (CCA) Asset Schedule ("+h+")":"MACRS / CRA CCA Asset Depreciation Schedule ("+h+")",e,e,e,e,B.cn,e,e,e)
i=i.c
i=w?d+B.d.p(i,2)+" \u2022 Current Year CCA Deduction (T776 Line 9936): $"+B.d.p(s.ch.d,2)+" ("+s.ch.f.length+" assets)":d+B.d.p(i,2)+" \u2022 Current Year Deduction (Line 18 / 9936): $"+B.d.p(s.ch.d,2)+" \u2022 IRS Sec. 1.263(a)-1(f) De Minimis Safe Harbor (<= $2,500): $"+B.d.p(s.ch.e,2)+" ("+s.ch.f.length+" assets)"
n=A.a([r,B.Z,A.av(A.bu(!1,e,e,e,!0,e,e,e,!0,e,e,j,e,e,e,e,e,e,!1,e,e,e,e,e,A.c(i,e,e,e,e,A.aB(B.b5),e,e,e),e,h,e,e,A.aG(B.a0k,e,D.dHK,new C.cKB(s,a1),e),e),e,n,e,e,e,e),B.Z],l)
r=s.fy
if(r!=null&&r.Q.length!==0){if(w)j=a0+s.fr+")"
else{j=o&&!v
i=""+s.fr
j=j?"IRS Form 1040 Schedule E Line-by-Line Tax Matrix ("+i+")":"IRS Form 1040 Schedule E & CRA Form T776 Line-by-Line Tax Matrix ("+i+")"}j=A.c(j,e,e,e,e,B.bV,e,e,e)
i=w?"Gross Rents":"Line 3 Rents"
r=A.bi(e,e,A.c(i+": $"+B.d.p(r.e,2),e,e,e,e,A.aB(B.bb),e,e,e),e,e,e,e,e,e,e)
i=w?"Total T776 Expenses":"Line 20 Expenses"
i=A.bi(e,e,A.c(i+": $"+B.d.p(s.fy.f,2),e,e,e,e,A.aB(B.bb),e,e,e),e,e,e,e,e,e,e)
if(s.fy.w>=0)h=B.au.E(k?0.25:0.14)
else h=B.c6.E(k?0.25:0.14)
g=w?"Net Rental Income (Line 9946)":"Net Schedule E"
g=A.a6(B.am,A.a([j,A.a6(B.N,A.a([r,i,A.bi(e,h,A.c(g+": $"+B.d.p(s.fy.w,2),e,e,e,e,A.aB(B.k2),e,e,e),e,e,e,e,e,e,e)],l),B.W,6,8)],l),B.Y,8,12)
h=A.a([],y.C)
if(o)h.push(D.aJS)
h.push(A.fY(A.c(w?"Expense Category Description":"Schedule E Category Description",e,e,e,e,e,e,e,e),!1,e))
if(v)h.push(D.Vu)
h.push(D.aJk)
h.push(D.aJh)
r=s.fy.Q
j=A.B(r)
i=j.i("y<1,d6>")
r=A.t(new A.y(r,j.i("d6(1)").a(new C.cKC(s,o,v,w)),i),i.i("Y.E"))
r=A.kx(e,h,42,36,e,38,r,!0,!0,e)
j=s.fy.Q
i=A.B(j)
h=i.i("y<1,c2>")
j=A.t(new A.y(j,i.i("c2(1)").a(new C.cKD(s,v,o)),h),h.i("Y.E"))
B.c.q(n,A.a([A.av(new A.P(B.a7,A.z(A.a([g,B.V,A.l3(new A.ll(r,!1,e,e),A.z(j,B.m,B.h,B.j,0,B.l))],l),B.u,B.h,B.j,0,B.l),e),e,e,e,e,e,e),B.Z],l))}else if(w&&x!=null&&u.length!==0){r=A.c(a0+s.fr+")",e,e,e,e,B.bV,e,e,e)
j=x.e
i=A.bi(e,e,A.c("Gross Rents (Line 8299): $"+B.d.p(j,2),e,e,e,e,A.aB(B.bb),e,e,e),e,e,e,e,e,e,e)
h=A.bi(e,e,A.c("Total T776 Expenses: $"+B.d.p(t,2),e,e,e,e,A.aB(B.bb),e,e,e),e,e,e,e,e,e,e)
j-=t
if(j>=0)g=B.au.E(k?0.25:0.14)
else g=B.c6.E(k?0.25:0.14)
j=A.a6(B.am,A.a([r,A.a6(B.N,A.a([i,h,A.bi(e,g,A.c("Net Rental Income (Line 9946): $"+B.d.p(j,2),e,e,e,e,A.aB(B.k2),e,e,e),e,e,e,e,e,e,e)],l),B.W,6,8)],l),B.Y,8,12)
g=A.B(u)
h=g.i("y<1,d6>")
r=A.t(new A.y(u,g.i("d6(1)").a(new C.cKE()),h),h.i("Y.E"))
r=A.kx(e,D.coc,42,36,e,38,r,!0,!0,e)
i=g.i("y<1,c2>")
i=A.t(new A.y(u,g.i("c2(1)").a(new C.cKF()),i),i.i("Y.E"))
B.c.q(n,A.a([A.av(new A.P(B.a7,A.z(A.a([j,B.V,A.l3(new A.ll(r,!1,e,e),A.z(i,B.m,B.h,B.j,0,B.l))],l),B.u,B.h,B.j,0,B.l),e),e,e,e,e,e,e),B.Z],l))}if(m)B.c.q(n,A.a([new A.dT(new C.cKG(s,q),e),B.Z],l))
if(o&&s.go!=null){r=s.go
m=A.c("IRS 750-Hour Real Estate Professional (REP) & Material Participation Tracker ("+r.a+")",e,e,e,e,B.bV,e,e,e)
if(r.at)r=B.au.E(k?0.25:0.14)
else r=B.bS.E(k?0.25:0.18)
j=s.go
j=j.at?"750-Hr REP Qualified":B.d.p(j.e,1)+" / 750.0 hrs ("+B.d.p(s.go.y,1)+"%)"
j=A.a6(B.am,A.a([m,A.bi(e,r,A.c(j,e,e,e,e,A.aB(B.dr),e,e,e),e,e,e,e,e,e,e)],l),B.W,8,12)
r=B.d.am(s.go.e/750,0,1)
B.c.q(n,A.a([A.av(new A.P(B.a7,A.z(A.a([j,B.Q,A.lJ(e,A.a_(4),e,8,r),B.Q,A.c("Rental Operations: "+B.d.p(s.go.f,1)+"h \u2022 Travel ("+B.d.p(s.go.ay,0)+" mi): "+B.d.p(s.go.r,1)+"h \u2022 50%+ Personal Services Test: "+B.d.p(s.go.x,1)+"% \u2022 Linked Work Orders: "+s.go.ch,e,e,e,e,A.aB(B.b5),e,e,e)],l),B.u,B.h,B.j,0,B.l),e),e,e,e,e,e,e),B.Z],l))}if(v)r=x!=null||s.fy!=null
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
B.c.q(n,A.a([A.av(new A.P(B.a7,A.fnZ(j,i,m,s.ch.d,r),e),e,e,e,e,e,e),B.Z],l))}r=f.r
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
B.c.q(n,A.a([new A.a8b(v,m,j,r,o==null?B.rN:o,e),B.Z],l))}if(a2.a!==B.z_)n.push(B.cj)
else if(x==null)n.push(D.aBD)
else if(u.length===0)n.push(A.av(A.bu(!1,e,e,e,!0,e,e,e,!0,e,e,I.B5,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,A.c("No deductible expenses, supplies or mileage recorded for "+s.fr+".",e,e,e,e,e,e,e,e),e,e,e,e),e,e,e,e,e,e))
else{v=A.B(u)
v=A.t(new A.y(u,v.i("x(1)").a(new C.cKH()),v.i("y<1,x>")),y.l)
v.push(B.aY)
r=x.y
r=A.c(w?"Total CRA Form T776 Deductible ("+B.d.p(r*1.60934,1)+" km Line 9281 included)":"Total deductible ("+B.d.p(r,1)+" mi @ $"+B.d.p(x.d,2)+"/mi included)",e,e,e,e,B.av,e,e,e)
o=B.d.p(t,2)
if(k){w=B.hq.h(0,y.f.i("aM.T").a(200))
w.toString}else{w=B.aA.h(0,y.e.i("aM.T").a(800))
w.toString}v.push(A.bu(!1,e,e,e,!0,e,e,e,!0,e,e,e,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,r,e,e,A.c("$"+o,e,e,e,e,A.aB(A.K(e,e,w,e,e,e,e,e,e,e,e,18,e,e,B.K,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e))
n.push(A.av(new A.P(B.a7,A.z(v,B.m,B.h,B.j,0,B.l),e),e,e,e,e,e,e))}if(J.bK(s.k2)){w=A.c("Synced Expense Receipt Vault ("+J.ai(s.k2)+" in CoreApi /api/Media)",e,e,e,e,B.bV,e,e,e)
v=J.ks(s.k2,8)
r=v.$ti
o=r.i("y<Y.E,dq>")
v=A.t(new A.y(v,r.i("dq(Y.E)").a(new C.cKJ(s,a1,q)),o),o.i("Y.E"))
B.c.q(n,A.a([B.Z,A.av(new A.P(B.a7,A.z(A.a([w,B.H,A.a6(B.N,v,B.W,12,12)],l),B.u,B.h,B.j,0,B.l),e),e,e,e,e,e,e)],l))}return A.b9(new A.c9(A.z(n,B.u,B.h,B.j,0,B.l),1480,e,e),e,B.n,B.aJ,e,e,e,B.U)},
$S:2436}
C.cKv.prototype={
$2(d,e){var x=y.U
return B.b.aB(x.a(d).a,x.a(e).a)},
$S:294}
C.cKw.prototype={
$2(d,e){return A.ao(d)+y.U.a(e).b},
$S:395}
C.cKx.prototype={
$1(d){var x,w,v,u
A.af(d)
if(d==null)return
x=this.a
w=this.b
x.l(new C.cKs(x,d,w))
v=y.as
x.d.aJc(d).c6(new C.cKt(x),v)
if(w){u=$.dS().a
A.adm(u,d).c6(new C.cKu(x),v)
A.a0w(u,!0,d).c6(new C.cKm(x),v)}},
$S:4}
C.cKs.prototype={
$0(){var x=this.a,w=this.b
x.fr=w
x.fx=A.adl(45,null,w)
if(!this.c)x.go=x.fy=null},
$S:0}
C.cKt.prototype={
$1(d){var x
y.a.a(d)
x=this.a
if(x.c!=null)x.l(new C.cKi(x,d))},
$S:2437}
C.cKi.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.cKu.prototype={
$1(d){var x
y.M.a(d)
x=this.a
if(x.c!=null)x.l(new C.cKh(x,d))},
$S:2438}
C.cKh.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.cKm.prototype={
$1(d){var x
y.Q.a(d)
x=this.a
if(x.c!=null)x.l(new C.cKg(x,d))},
$S:2439}
C.cKg.prototype={
$0(){return this.a.go=this.b},
$S:0}
C.cKI.prototype={
$0(){return A.al(this.a).U(0,"/property-profitability",null)},
$S:0}
C.cKK.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:j=!u.b
if(j){t=u.a
s=t.fy
r="CRA T776 Line,Category Description,Transactions,AmountCAD\n"
if(s!=null&&s.Q.length!==0){for(s=s.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.X)(s),++p){o=s[p]
n=t.QV(o.b)
r+='"'+n+'","'+A.bC(o.c,'"','""')+'",'+o.e+","+B.d.p(o.d,2)+"\n"}t=r}else{for(t=u.c,s=t.length,p=0;p<t.length;t.length===s||(0,A.X)(t),++p){m=t[p]
r+='"'+A.bC(m.a,'"','""')+'","CRA Form T776",1,'+B.d.p(m.b,2)+"\n"}t=r}l=t.charCodeAt(0)==0?t:t}else{t=u.a.fy
l=t!=null&&t.as.length!==0?t.as:new C.cKr(u.c).$0()}x=3
return A.b(A.cQ(new A.cO(l)),$async$$0)
case 3:t=u.a.fr
k=j?"01_CRA_Form_T776_Summary_"+t+".csv":"01_IRS_Schedule_E_Summary_"+t+".csv"
t=""+t
x=4
return A.b(A.fM(l,k,"text/csv;charset=utf-8",j?"CRA Form T776 Summary ("+t+")":"Schedule E CPA CSV ("+t+")",null),$async$$0)
case 4:t=u.d
if(t.e==null){x=1
break}t=t.G(y.q).f
t.N(A.aL(null,null,null,null,null,B.k,null,A.c(j?"CRA Form T776 CPA CSV exported & copied to clipboard":"Schedule E CPA CSV package exported & copied to clipboard",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKr.prototype={
$0(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0,u="TaxLine,Amount\n";v<x.length;x.length===w||(0,A.X)(x),++v){t=x[v]
u+='"'+t.a+'",'+B.d.p(t.b,2)+"\n"}return u.charCodeAt(0)==0?u:u},
$S:54}
C.cKL.prototype={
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
if(o!=null&&o.Q.length!==0)for(o=o.Q,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.X)(o),++k){j=o[k]
s.push(A.at(["craT776Line",e.QV(j.b),"description",j.c,"transactions",j.e,"amountCad",j.d],m,l))}else for(o=u.e,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.X)(o),++k){i=o[k]
s.push(A.at(["craT776Line",i.a,"amountCad",i.b],m,l))}h=A.IN(A.at(["jurisdiction","CA-CRA","form","CRA Form T776 \u2014 Statement of Real Estate Rentals","currency","CAD","taxYear",t,"grossRentalIncome",r,"totalT776Expenses",q,"ccaClaimLine9936",p.d,"netRentalIncomeLine9946",d,"t776Lines",s],y.N,y.K),null,"  ")}else{h=d==null?null:d.at
if(h==null)h="{}"}x=3
return A.b(A.cQ(new A.cO(h)),$async$$0)
case 3:e=e.fr
g=f?"CRA_Form_T776_Bundle_"+e+".json":"IRS_Schedule_E_Bundle_"+e+".json"
e=""+e
x=4
return A.b(A.fM(h,g,"application/json;charset=utf-8",f?"CRA Form T776 JSON Bundle ("+e+")":"Schedule E CPA JSON Bundle ("+e+")",null),$async$$0)
case 4:e=u.f
if(e.e==null){x=1
break}e=e.G(y.q).f
e.N(A.aL(null,null,null,null,null,B.k,null,A.c(f?"CRA Form T776 CPA JSON bundle downloaded & copied to clipboard":"Schedule E CPA JSON bundle downloaded & copied to clipboard",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKM.prototype={
$0(){return this.a.a_Z(this.b)},
$S:0}
C.cKN.prototype={
$0(){var x,w=this.b?"CA":"US",v=this.c,u=A.al(v),t=this.a
if(u!=null)u.cC("/audit-defense-dossier?year="+t.fr+"&country="+w,y.X)
else{x=y.H
A.T(v,!1).cC(A.h_(new C.cKq(t,w),null,x),x)}},
$S:0}
C.cKq.prototype={
$1(d){y.r.a(d)
return A.arY(this.b,this.a.fr)},
$S:466}
C.cKO.prototype={
$0(){return this.a.aiQ(this.b)},
$S:0}
C.cKP.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.b
x=2
return A.b(A.aN(null,null,!0,null,new C.cKp(),t,null,!0,!0,y.P),$async$$0)
case 2:s=e
if(s!=null&&t.e!=null){t=t.G(y.q).f
u=J.l(s,"assetName")
t.N(A.aL(null,null,null,null,null,B.k,null,A.c('Promoted CapEx Asset "'+A.k(u==null?"":u)+'" & updated Depreciation Schedule!',null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
v.a.Ir()}return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKp.prototype={
$1(d){y.r.a(d)
return B.He},
$S:467}
C.cKQ.prototype={
$0(){return A.aqD(this.a,null)},
$S:0}
C.cKy.prototype={
$0(){return A.a6m(this.a,null)},
$S:0}
C.cKz.prototype={
$0(){return A.aqE(this.b,null,this.a.fr)},
$S:0}
C.cKA.prototype={
$0(){return C.aWw(this.b,this.a.fr)},
$S:0}
C.cKB.prototype={
$0(){var x=0,w=A.j(y.H),v=this
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aN(null,null,!0,null,new C.cKo(),v.b,null,!0,!0,y.P),$async$$0)
case 2:if(e!=null)v.a.Ir()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKo.prototype={
$1(d){y.r.a(d)
return B.He},
$S:467}
C.cKC.prototype={
$1(d){var x,w,v=this,u=null
y.m.a(d)
x=A.a([],y.F)
if(v.b)x.push(A.bL(A.c("Line "+d.b,u,u,u,u,B.av,u,u,u),u))
x.push(A.bL(A.c(d.c,u,u,u,u,u,u,u,u),u))
if(v.c){w=v.a.QV(d.b)
x.push(A.bL(A.c(w,u,u,u,u,A.K(u,u,u,u,u,u,u,u,u,u,u,u,u,u,v.d?B.K:B.bc,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))}x.push(A.bL(A.c(""+d.e,u,u,u,u,A.aB(u),u,u,u),u))
x.push(A.bL(A.c("$"+B.d.p(d.d,2),u,u,u,u,A.aB(B.az),u,u,u),u))
return A.jU(x,u,u,!1)},
$S:2440}
C.cKD.prototype={
$1(d){var x,w,v=null
y.m.a(d)
x=A.c(d.c,v,v,v,v,B.az,v,v,v)
w=A.a([],y.T)
if(this.b)w.push("CRA T776 "+this.a.QV(d.b))
if(this.c)w.push("Line "+d.b)
w.push(""+d.e+" tx")
return A.bu(!1,B.X,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,A.c(B.c.Y(w," \u2022 "),v,v,v,v,A.aB(B.ab),v,v,v),v,x,v,v,A.c("$"+B.d.p(d.d,2),v,v,v,v,A.aB(B.av),v,v,v),v)},
$S:2441}
C.cKE.prototype={
$1(d){var x=null
y.U.a(d)
return A.jU(A.a([A.bL(A.c(d.a,x,x,x,x,B.av,x,x,x),x),A.bL(A.c("$"+B.d.p(d.b,2),x,x,x,x,A.aB(B.az),x,x,x),x)],y.F),x,x,!1)},
$S:2442}
C.cKF.prototype={
$1(d){var x=null
y.U.a(d)
return A.bu(!1,B.X,!0,x,!0,x,x,x,!0,x,x,x,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.av,x,x,x),x,x,A.c("$"+B.d.p(d.b,2)+" CAD",x,x,x,x,A.aB(B.az),x,x,x),x)},
$S:890}
C.cKG.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.r.a(d)
x=null
try{x=A.ah(d,!0,y.bF)}catch(w){}v=x
v=v==null?r:v.e
if(v==null)v=B.m0
u=this.a
v=J.ap(v,new C.cKl(u))
t=A.t(v,v.$ti.i("q.E"))
s=B.c.b3(t,0,new C.cKn(),y.i)
v=A.R(B.dX,this.b.b,r,28)
u=A.c("CRA Active Management Hours & Rental Operations Log ("+u.fr+")",r,r,r,r,B.FE,r,r,r)
return A.av(A.bu(!1,r,r,r,!0,r,r,r,!0,r,r,v,r,r,r,r,r,r,!1,r,r,r,r,r,A.c("Logged Self-Performed Operations & Management Time: "+B.d.p(s,1)+" hrs across "+t.length+" session(s) \u2022 Supports CRA Form T776 rental operations vs. business income documentation.",r,r,r,r,A.aB(B.b5),r,r,r),r,u,r,r,r,r),r,r,r,r,r,r)},
$S:314}
C.cKl.prototype={
$1(d){y.o.a(d)
return!d.e&&d.x.gaU()===this.a.fr},
$S:17}
C.cKn.prototype={
$2(d,e){var x
A.ao(d)
y.o.a(e)
x=B.r.ap(e.y.bt(e.x).a,1e6)
return d+(x>0?x/3600:0)},
$S:98}
C.cKH.prototype={
$1(d){var x=null
y.U.a(d)
return A.bu(!1,x,!0,x,!0,x,x,x,!0,x,x,B.LQ,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.az,x,x,x),x,x,A.c("$"+B.d.p(d.b,2),x,x,x,x,A.aB(B.bV),x,x,x),x)},
$S:890}
C.cKJ.prototype={
$1(d){var x,w,v,u=null
y.k.a(d)
x=d.a
w=A.tg(x,u)
x=A.c3(!1,u,!0,A.aU(A.BI(new C.cKj(this.c),B.ea,u,x,w,u),95,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cKk(this.a,this.b,w,d),u,u,u,u,u,u,u)
v=d.x
return A.aU(A.av(A.z(A.a([x,new A.P(B.kB,A.c(v.length!==0?v:d.f,1,B.a1,u,u,B.aR,u,u,u),u)],y.p),B.a8,B.h,B.j,0,B.l),B.bQ,u,u,u,u,u),u,150)},
$S:2444}
C.cKk.prototype={
$0(){var x=this,w=x.d,v=w.x
v=v.length!==0?v:w.f
A.m4(x.b,x.c,null,!1,0,w.a,null,new C.cKf(x.a),"Expense Receipt",v)},
$S:0}
C.cKf.prototype={
$2(d,e){var x=0,w=A.j(y.H),v=this,u
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u=v.a
if(u.c!=null)u.l(new C.cKe())
return A.h(null,w)}})
return A.i($async$$2,w)},
$S:123}
C.cKe.prototype={
$0(){},
$S:0}
C.cKj.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=this.a
w=x.RG
if(w==null)w=x.k2
v=x.rx
return A.a7(u,A.R(B.dR,v==null?x.k3:v,u,u),B.C,w,u,u,u,u,u,u,u,u,u,u)},
$S:145}
C.cLG.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.cLH.prototype={
$0(){var x,w,v=this.a
v.k3=!1
w=this.b
if(w.length!==0){w=A.t(w,y.k)
x=w
J.eU(x,v.k2)
v.k2=x}},
$S:0}
C.cLI.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.cL_.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cL0.prototype={
$1(d){return y.S.a(d).c===this.a},
$S:z+1}
C.cL1.prototype={
$2(d,e){return A.ao(d)+y.S.a(e).x},
$S:z+0}
C.cLc.prototype={
$2(d,e){return A.az(d)+y.S.a(e).y},
$S:z+11}
C.cLl.prototype={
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
$S:z+12}
C.cLe.prototype={
$1(d){return y.S.a(d).a>0},
$S:z+1}
C.cLf.prototype={
$1(d){return y.t.a(d).gaq0()},
$S:z+13}
C.cLg.prototype={
$1(d){y.S.a(d)
return d.y===0||B.b.m(d.e.toLowerCase(),"vacant")},
$S:z+1}
C.cLh.prototype={
$1(d){y.S.a(d)
return d.c+" "+d.d},
$S:z+3}
C.cLi.prototype={
$0(){return A.al(this.a).U(0,"/inspections",null)},
$S:0}
C.cLj.prototype={
$1(d){var x,w,v,u,t,s=null
y.c9.a(d)
x=this.a
w=x.id
if(w==null)w=x.fy
w=w.E(this.b?0.3:0.45)
v=A.R(B.bB,x.fy,s,32)
u=B.d.p(d.x,1)
t=x.k1
x=A.c("CoreApi Leak Sentinel ("+d.y+"): "+d.c+" \u2014 "+d.e+" (+"+u+"%)",s,s,s,s,A.K(s,s,t==null?x.go:t,s,s,s,s,s,s,s,s,s,s,s,B.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
return A.av(A.bu(!1,s,s,s,!0,s,s,s,!0,s,s,v,s,s,s,s,s,s,!1,s,s,s,s,s,A.c("Current Bill: $"+B.d.p(d.r,2)+" vs. Trailing Avg: $"+B.d.p(d.w,2)+" \u2022 "+d.Q,s,s,s,s,A.aB(s),s,s,s),s,x,s,s,A.bh(D.a1u,s,D.dUX,new C.cKZ(d,this.c),s),s),s,w,s,s,B.bM,s)},
$S:2445}
C.cKZ.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.b
r=r>0?r:null
x=3
return A.b(new A.m_(new A.aq()).F5(A.UV(s.y+" (+"+B.d.p(s.x,1)+"%, Bill $"+B.d.p(s.r,2)+" vs Avg $"+B.d.p(s.w,2)+"). "+s.Q,null,null,null,null,null,r,null,null,s.d,null,null,0,"EMERGENCY Utility Spike / Leak Investigation: "+s.e,null,1,null,null)),$async$$0)
case 3:t=e
r=u.b
if(r.e==null){x=1
break}r=r.G(y.q).f
s=s.c
r.N(A.aL(null,null,null,null,null,B.k,null,A.c(t!=null?"Dispatched Emergency Leak Inspection Work Order #"+t.a+" for "+s+"!":"Queued Emergency Leak Inspection Work Order for "+s+".",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLk.prototype={
$0(){return A.al(this.a).U(0,"/work-orders/new",null)},
$S:0}
C.cL2.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null
y.t.a(d)
x=d.gaq0()?B.vy:B.db
if(d.gaq0()){w=this.a
v=y.e.i("aM.T")
if(w){v=B.aX.h(0,v.a(300))
v.toString}else{v=B.aX.h(0,v.a(700))
v.toString}u=v
v=w
w=u}else{w=this.a
if(w){v=B.hq.h(0,y.f.i("aM.T").a(200))
v.toString}else{v=B.aA.h(0,y.e.i("aM.T").a(700))
v.toString}u=v
v=w
w=u}w=A.R(x,w,o,o)
x=A.c(d.b+"  -  "+d.c,o,o,o,o,o,o,o,o)
t=d.e
s=t>0
t=s?"Recent avg: $"+B.d.p(t,2):"No prior months to compare"
t=A.c(t,o,o,o,o,A.aB(o),o,o,o)
r=A.a([A.c("$"+B.d.p(d.d,2),o,o,o,o,A.aB(B.av),o,o,o)],y.p)
if(s){s=d.gXx()>=0?"+":""
q=B.d.p(d.gXx(),1)
if(d.gaq0()){p=y.e.i("aM.T")
if(v){v=B.aX.h(0,p.a(300))
v.toString}else{v=B.aX.h(0,p.a(700))
v.toString}}else if(v){v=B.hq.h(0,y.f.i("aM.T").a(200))
v.toString}else{v=B.aA.h(0,y.e.i("aM.T").a(700))
v.toString}r.push(A.c(s+q+"%",o,o,o,o,A.aB(A.K(o,o,v,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o))}return A.bu(!1,o,o,o,!0,o,o,o,!0,o,o,w,o,o,o,o,o,o,!1,o,o,o,o,o,t,o,x,o,o,A.z(r,B.dj,B.c3,B.j,0,B.l),o)},
$S:z+14}
C.cL3.prototype={
$1(d){var x=null
A.a9(d)
return A.bj(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cL4.prototype={
$1(d){var x=this.a
return x.l(new C.cKY(x,A.N(d)))},
$S:9}
C.cKY.prototype={
$0(){var x=this.a
x.k4=this.b
x.ax=null},
$S:0}
C.cL5.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new C.cKX(x,d))}},
$S:9}
C.cKX.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cL6.prototype={
$1(d){return this.a.l(new C.cKW())},
$S:2}
C.cKW.prototype={
$0(){},
$S:0}
C.cL7.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new C.cKV(x,d))}},
$S:9}
C.cKV.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.cL8.prototype={
$1(d){var x
A.e1(d)
if(d!=null){x=this.a
x.l(new C.cKU(x,d))}},
$S:415}
C.cKU.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cL9.prototype={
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
o=A.B(p)
n=o.i("y<1,Q<m,aC>>")
p=A.t(new A.y(p,o.i("Q<m,aC>(1)").a(new C.cKS(u.e,u.f,u.r,u.w)),n),n.i("Y.E"))
x=3
return A.b(t.d.caw(r,q,!0,l,u.c,p,s),$async$$0)
case 3:m=e
s=u.x
if(s.e==null){x=1
break}t.l(new C.cKT(t,m))
s=s.G(y.q).f
s.N(A.aL(null,null,null,null,null,B.k,null,A.c(m!=null?"Committed "+t.as+" RUBS Split to SQL Property #"+A.k(l)+": Allocable $"+B.d.p(m.as,2)+" (Owner Common: $"+B.d.p(m.Q,2)+") across "+m.CW.length+" units!":"Saved RUBS Split calculation locally.",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cKS.prototype={
$1(d){var x,w,v,u=this
y.S.a(d)
x=u.a.$1(d)
w=u.b>0?d.y:1
v=u.c>0?d.x:1
return A.at(["unitId",d.a,"unitNumber",d.d,"tenantName",d.e,"occupantCount",w,"squareFootage",v,"sharePct",A.eF(B.d.p(x*100,2)),"allocatedAmount",A.eF(B.d.p(u.d*x,2))],y.N,y.K)},
$S:z+15}
C.cKT.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cLa.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.b,s=t.length,r=u.c,q=u.d,p=u.a,o=u.e,n=0,m=0
case 3:if(!(m<t.length)){x=5
break}l=t[m]
k=l.a
if(k<=0){x=4
break}j=r.$1(l)
i=$.eg()
h=p.as
g=l.d
x=6
return A.b(i.bhG("Your monthly "+h+" RUBS utility share for "+l.c+" ("+g+") is $"+B.d.p(q*j,2)+" ("+B.d.p(j*100,1)+"% of $"+B.d.p(q,2)+" allocable; Master Bill: $"+B.d.p(o,2)+", Owner Common Area Deduction: "+B.d.p(p.at,0)+"%, Mode: "+p.Q+").",l.e,!1,"Monthly "+h+" RUBS Statement ("+g+")",k),$async$$0)
case 6:++n
case 4:t.length===s||(0,A.X)(t),++m
x=3
break
case 5:t=u.f
if(t.e==null){x=1
break}t.G(y.q).f.N(A.aL(null,null,null,null,null,B.k,null,A.c("Dispatched "+p.as+" RUBS Statements to "+n+" resident portal(s)!",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLb.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.e(function(d,a0){if(d===1)return A.f(a0,w)
for(;;)switch(x){case 0:for(t=u.c,s=t.length,r=u.b,q=u.f,p=u.e,o=u.a,n=u.d,m=0,l="Property,PropertyID,UnitID,Unit,Tenant,UtilityType,SqFt,Occupants,SplitMode,MasterBillCAD,OwnerCommonPct,AllocableCAD,SharePct,AllocatedShareCAD\n";m<t.length;t.length===s||(0,A.X)(t),++m){k=t[m]
j=n.$1(k)
i=A.bC(k.c,'"','""')
h=o.a
h=A.k(h==null?"":h)
g=k.a
g=A.k(g>0?g:"")
f=A.bC(k.d,'"','""')
l+='"'+i+'",'+h+","+g+',"'+f+'","'+A.bC(k.e,'"','""')+'","'+r.as+'",'+B.d.p(k.x,0)+","+k.y+',"'+r.Q+'",'+B.d.p(q,2)+","+B.d.p(r.at,1)+"%,"+B.d.p(p,2)+","+B.d.p(j*100,1)+"%,"+B.d.p(p*j,2)+"\n"}e=l.charCodeAt(0)==0?l:l
x=3
return A.b(A.cQ(new A.cO(e)),$async$$0)
case 3:t=r.as
s=A.be("[^A-Za-z0-9]+",!0,!1)
x=4
return A.b(A.fM(e,"RUBS_"+A.bC(t,s,"_")+"_Schedule.csv","text/csv;charset=utf-8","RUBS "+r.as+" Allocation Schedule",null),$async$$0)
case 4:t=u.r
if(t.e==null){x=1
break}t.G(y.q).f.N(D.d9Q)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLd.prototype={
$1(d){var x,w,v,u,t=null
y.S.a(d)
x=this.a.$1(d)
w=A.c(d.d+" ("+d.e+")",t,t,t,t,B.az,t,t,t)
v=d.x
v=v>0?B.d.p(v,0)+" sq ft":"sq ft n/a"
v=A.c(v+" | "+d.y+" occupant(s) | "+B.d.p(x*100,1)+"% of allocable",t,t,t,t,A.aB(t),t,t,t)
u=this.c>0?"$"+B.d.p(this.b*x,2):" - "
return A.bu(!1,t,!0,t,!0,t,t,t,!0,t,t,t,t,t,t,t,t,t,!1,t,t,t,t,t,v,t,w,t,t,A.c(u,t,t,t,t,A.aB(B.bV),t,t,t),t)},
$S:z+16}
C.cJr.prototype={
$2(d,e){var x,w,v=this,u=null
y.g.a(e)
if(e.a===B.fP)return B.cj
x=e.c
if(x!=null)return new A.eC("Unable to load accounts",u,x,new C.cJo(v.a),"Retry",u)
w=e.b
if(w==null)w=A.a([],y.ay)
x=J.ac(w)
if(x.gaq(w))return A.ei("Refresh",B.fU,"No portfolio financial accounts were returned.",new C.cJp(v.a),u,u,"No Accounts Found")
return new A.c9(A.zD(u,B.n,D.d8o,new C.cJq(v.a,w,v.b),x.gH(w),B.a7,u,!1),1480,u,u)},
$S:2446}
C.cJo.prototype={
$0(){var x=this.a
return x.l(new C.cJn(x))},
$S:0}
C.cJn.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.vO())},
$S:0}
C.cJp.prototype={
$0(){var x=this.a
return x.l(new C.cJm(x))},
$S:0}
C.cJm.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.vO())},
$S:0}
C.cJq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
y.r.a(d)
x=J.l(this.b,A.az(e))
w=this.c
v=A.R(B.Ju,w.b,q,q)
u=x.b
if(u==null)u="Unknown Account"
t=y.p
u=A.E(A.a([v,B.O,A.a1(A.c(u,1,B.a1,q,q,A.r(d).ok.w,q,q,q),1)],t),B.m,B.h,B.j,0,q)
v=x.c
if(v==null)v="No description"
s=w.rx
r=this.a
return A.av(new A.P(B.a7,A.z(A.a([u,B.Q,A.c(v,q,q,q,q,A.K(q,q,s==null?w.k3:s,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.e2,B.aY,A.E(A.a([r.avz("Properties",B.r.t(x.r)),r.avz("Users",B.r.t(x.e)),r.avz("Contacts",B.r.t(x.f))],t),B.m,B.aS,B.j,0,q)],t),B.u,B.h,B.j,0,B.l),q),q,q,q,q,q,q)},
$S:44}
C.cLm.prototype={
$2(d,e){var x=B.da.bk(e)
this.a.EN(0,A.X9(d,x.length,x,0))},
$S:130}
C.cLF.prototype={
$1(d){return new A.bR(new C.cLE(this.a,this.b,A.r(y.r.a(d)).ax,this.c),null)},
$S:6}
C.cLE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
y.r.a(d)
y.D.a(e)
x=n.b
w=y.p
v=A.E(A.a([D.b7m,B.O,new A.cw(1,B.aK,A.c("QuickBooks General Journal Hub ("+x.fr+")",m,m,m,m,m,m,m,m),m)],w),B.m,B.h,B.j,0,m)
u=n.a
t=A.d3(B.X,m,!0,m,m,m,new C.cLy(u,e),m,m,D.dQl,u.b,m)
s=A.d3(B.X,m,!0,m,m,m,new C.cLz(u,e),m,m,D.e37,u.a,m)
r=u.c
q=r?m:new C.cLA(u,x,e)
t=A.a([D.dGC,B.H,t,s,B.Q,A.du(A.aV(D.ba0,m,A.c(r?"Building QuickBooks General Journal...":"Generate QuickBooks .IIF & .CSV Journal",m,m,m,m,m,m,m,m),q,m),m,m)],w)
s=u.d
if(s!=null){s=A.k(J.l(s,"fileName"))
r=u.d
r.toString
r=A.k(J.l(r,"entryCount"))
q=u.d
q.toString
q=A.c("File: "+s+" \u2022 "+r+" entries \u2022 Total: $"+A.k(J.l(q,"totalAmount")),m,m,m,m,A.aB(B.av),m,m,m)
r=n.c
s=r.RG
if(s==null)s=r.k2
p=A.a_(8)
o=r.to
if(o==null){o=r.L
r=o==null?r.k3:o}else r=o
r=A.aW(r,1)
o=u.d
o.toString
o=J.l(o,"iifContent")
B.c.q(t,A.a([B.bo,q,B.Q,A.a7(m,A.b9(A.hh(J.o(o==null?"":o),m,B.xP),m,B.n,m,m,m,m,B.U),B.C,m,m,new A.ab(s,m,r,p,m,m,B.F),m,220,m,m,B.b0,m,m,1/0)],w))}t=A.b9(A.z(t,B.u,B.h,B.J,0,B.l),m,B.n,m,m,m,m,B.U)
s=A.a([A.aI(!1,B.bw,m,m,!0,m,m,new C.cLB(d),m,m)],w)
if(u.d!=null){r=n.d
B.c.q(s,A.a([A.aG(B.fa,m,M.arp,new C.cLC(u,x,d,r),m),A.aV(B.Ln,m,D.duV,new C.cLD(u,x,d,r),m)],w))}return A.aS(s,m,new A.aQ(B.kf,t,m),m,m,m,!1,m,v,m)},
$S:8}
C.cLy.prototype={
$1(d){return this.b.$1(new C.cLx(this.a,d))},
$S:10}
C.cLx.prototype={
$0(){return this.a.b=this.b!==!1},
$S:0}
C.cLz.prototype={
$1(d){return this.b.$1(new C.cLw(this.a,d))},
$S:10}
C.cLw.prototype={
$0(){return this.a.a=this.b!==!1},
$S:0}
C.cLA.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.c
s=v.a
t.$1(new C.cLu(s))
u=v.b.fr
r=t
q=C
p=s
x=2
return A.b(C.bwt(s.b,s.a,u),$async$$0)
case 2:r.$1(new q.cLv(p,e))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLu.prototype={
$0(){return this.a.c=!0},
$S:0}
C.cLv.prototype={
$0(){var x=this.a
x.c=!1
x.d=this.b},
$S:0}
C.cLB.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cLC.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.d
r.toString
r=J.l(r,"csvContent")
t=J.o(r==null?"":r)
x=3
return A.b(A.cQ(new A.cO(t)),$async$$0)
case 3:s=s.d
s.toString
s=J.l(s,"fileName")
s=J.o(s==null?"QuickBooks_Journal_"+u.b.fr:s)
r=A.be("\\.(iif|csv)$",!1,!1)
x=4
return A.b(A.fM(t,A.bC(s,r,"")+".csv","text/csv;charset=utf-8","QuickBooks General Journal ("+u.b.fr+")",null),$async$$0)
case 4:if(u.c.e==null||u.d.e==null){x=1
break}u.d.G(y.q).f.N(D.dcx)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.cLD.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.a
p=q.d
p.toString
p=J.l(p,"iifContent")
t=J.o(p==null?"":p)
x=3
return A.b(A.cQ(new A.cO(t)),$async$$0)
case 3:q=q.d
q.toString
q=J.l(q,"fileName")
s=J.o(q==null?"QuickBooks_Journal_"+u.b.fr+".iif":q)
r=B.b.cJ(s.toLowerCase(),".iif")?s:s+".iif"
x=4
return A.b(A.fM(t,r,"text/plain;charset=utf-8","QuickBooks Desktop .IIF Journal ("+u.b.fr+")",null),$async$$0)
case 4:q=u.c
if(q.e==null){x=1
break}A.T(q,!1).M(null,y.X)
q=u.d
if(q.e==null){x=1
break}q.G(y.q).f.N(D.da_)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.dyd.prototype={
$0(){return this.a.f=!0},
$S:0}
C.dye.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.dys.prototype={
$0(){return this.a.r=!0},
$S:0}
C.dyt.prototype={
$0(){return this.a.r=!1},
$S:0}
C.dyr.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new C.dyq(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:6}
C.dyq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
y.r.a(d)
y.D.a(e)
x=k.c
w=A.c(x==null?"Add Canadian Mortgage / HELOC Loan":"Edit Loan \u2014 "+x.e,j,j,j,j,j,j,j,j)
v=y.p
u=A.a([],v)
t=k.d
s=J.ac(t)
if(s.gaL(t)){r=k.a
q=s.aw(t,new C.dyj(r))?r.a:s.gS(t).a
s=s.bY(t,new C.dyk(),y.u)
s=A.t(s,s.$ti.i("Y.E"))
u.push(A.aT(B.we,q,!0,!0,s,j,new C.dyl(r,e),j,y.s))}u.push(B.V)
s=k.e
r=k.a
u.push(new A.ba(A.a([A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),s,j,j,j,j,j,2,D.bn4,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.E,j,j,j,j),A.aT(D.boV,r.b,!0,!0,D.crF,j,new C.dym(r,e),j,y.N)],v),480,12,12,j,j))
u.push(B.V)
q=k.f
p=k.r
o=k.w
u.push(new A.ba(A.a([A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),q,j,j,j,j,j,2,D.bmU,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j),A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),p,j,j,j,j,j,2,D.bkJ,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j),A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),o,j,j,j,j,j,2,D.bo8,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.aN,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j)],v),500,12,12,j,j))
u.push(B.V)
n=k.x
m=k.y
u.push(new A.ba(A.a([A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),n,j,j,j,j,j,2,D.brP,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j),A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),m,j,j,j,j,j,2,D.brp,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j)],v),480,12,12,j,j))
u.push(B.V)
l=k.z
u.push(new A.ba(A.a([A.a2(j,B.v,!1,j,!0,B.k,j,A.a3(),l,j,j,j,j,j,2,D.buK,B.n,!0,j,!0,j,!1,j,B.D,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.x,j,j,j,j,j,j,j,j,j,j,j,A.aB(j),!0,B.p,j,B.E,j,j,j,j),A.aG(D.b3R,j,A.c("Renewal: "+A.bN("yyyy-MM-dd",j).R(r.c),j,j,j,j,A.aB(j),j,j,j),new C.dyn(r,d,e),j)],v),480,12,12,j,j))
u=A.aU(A.b9(A.z(u,B.m,B.h,B.J,0,B.l),j,B.n,j,j,j,j,B.U),j,17976931348623157e292)
return A.aS(A.a([A.aI(!1,B.a6,j,j,!0,j,j,new C.dyo(d),j,j),A.bP(D.dXS,new C.dyp(r,k.b,s,q,p,t,x,o,n,m,l,d),j)],v),j,new A.aQ(B.kh,u,j),j,j,j,!1,j,w,j)},
$S:8}
C.dyj.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:41}
C.dyk.prototype={
$1(d){var x,w,v=null
y.L.a(d)
x=d.a
w=d.x
return A.bj(A.c(w==null?"Property #"+x:w,v,B.a1,v,v,v,v,v,v),x,y.s)},
$S:2447}
C.dyl.prototype={
$1(d){A.af(d)
if(d!=null)this.b.$1(new C.dyi(this.a,d))},
$S:4}
C.dyi.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.dym.prototype={
$1(d){A.N(d)
if(d!=null)this.b.$1(new C.dyh(this.a,d))},
$S:9}
C.dyh.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.dyn.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c
x=2
return A.b(A.dR(v.b,A.b3(2024,1,1,0,0,0,0),null,t,A.b3(2040,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null)v.c.$1(new C.dyg(u,s))
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
C.dyg.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.dyo.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dyp.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:h=B.b.j(u.c.a.a)
g=A.bq(u.d.a.a)
if(g==null)g=0
t=A.bq(u.e.a.a)
s=u.a
r=s.a
if(r==null||r<=0||h.length===0||g<=0||t==null){u.b.c.G(y.q).f.N(D.dd2)
x=1
break}q=A.aE(J.ap(u.f,new C.dyf(r)),y.L)
p=u.r
o=p==null
n=o?null:p.a
if(n==null)n=0
p=o?null:p.b
if(p==null)p=""
o=q==null?null:q.x
if(o==null)o=""
m=s.b
l=A.aF(B.b.j(u.w.a.a),null)
if(l==null)l=300
s=s.c.aa().a3()
k=A.bq(u.x.a.a)
if(k==null)k=0
j=A.bq(u.y.a.a)
if(j==null)j=0
i=A.bq(u.z.a.a)
x=3
return A.b(u.b.d.ab7(C.fre("","SemiAnnualCanadian",g,null,i==null?0:i,n,t,h,null,m,s,0,0,0,0,0,0,100,1,"Monthly",r,o,k,j,l,p,"Healthy",!0)),$async$$0)
case 3:s=u.Q
if(s.e!=null)A.T(s,!1).M(!0,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.dyf.prototype={
$1(d){return y.L.a(d).a===this.a},
$S:41}
C.dyc.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.E(A.a([A.R(B.bB,A.r(d).ax.fy,u,u),B.O,D.aUJ],x),B.m,B.h,B.j,0,u)
v=this.a
v=A.c('Remove "'+v.e+'" ('+this.b.R(v.x)+") from the Canadian Mortgage & HELOC Ledger?",u,u,u,u,u,u,u,u)
return A.aS(A.a([A.aI(!1,B.a6,u,u,!0,u,u,new C.dya(d),u,u),A.aV(B.eh,u,D.dJE,new C.dyb(d),A.cD(A.r(d).ax.fy,A.r(d).ax.go,u,u,u,u,u))],x),u,new A.aQ(B.eX,v,u),u,u,u,!1,u,w,u)},
$S:12}
C.dya.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dyb.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dyu.prototype={
$0(){return this.a.bTX()},
$S:0}
C.dyv.prototype={
$0(){return this.a.J2(this.b)},
$S:0}
C.dyw.prototype={
$0(){return this.a.Pu(this.b,this.c)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"h2S","fMH",17)
x(C,"h3q","fOf",18)
var v
w(v=C.aim.prototype,"gahJ","Ir",2)
w(v,"gc7Z","TC",2)
w(C.ajY.prototype,"gbW1","a31",2)})();(function inheritance(){var x=a.inheritMany
x(A.aC,[C.Gx,C.ab_,C.bm4,C.jL,C.wv])
x(A.iQ,[C.bqT,C.bqU,C.bqS,C.bqM,C.bqN,C.fb3,C.cK8,C.cK9,C.cJY,C.cKa,C.cKb,C.cKc,C.cK5,C.cJB,C.cJC,C.cJD,C.cJT,C.cJM,C.cJA,C.cJO,C.cJR,C.cJS,C.cJG,C.cJH,C.cJI,C.cJJ,C.cJK,C.cLq,C.cKx,C.cKt,C.cKu,C.cKm,C.cKq,C.cKp,C.cKo,C.cKC,C.cKD,C.cKE,C.cKF,C.cKG,C.cKl,C.cKH,C.cKJ,C.cKj,C.cL_,C.cL0,C.cLl,C.cLe,C.cLf,C.cLg,C.cLh,C.cLj,C.cL2,C.cL3,C.cL4,C.cL5,C.cL6,C.cL7,C.cL8,C.cKS,C.cLd,C.cLF,C.cLy,C.cLz,C.dyr,C.dyj,C.dyk,C.dyl,C.dym,C.dyf,C.dyc])
x(A.qE,[C.bqV,C.bqQ,C.bqO,C.bqR,C.fb2,C.cK_,C.cK0,C.cK1,C.cK6,C.cKd,C.cK2,C.cK3,C.cK4,C.cJL,C.cJN,C.cJP,C.cKR,C.cKv,C.cKw,C.cKn,C.cKf,C.cL1,C.cLc,C.cJr,C.cJq,C.cLm,C.cLE,C.dyq])
x(A.lC,[C.bqP,C.fb_,C.faZ,C.fb0,C.fb1,C.cLr,C.cLs,C.cLt,C.cLJ,C.cK7,C.cJZ,C.cJU,C.cJX,C.cJW,C.cJV,C.cJQ,C.cJz,C.cJy,C.cJE,C.cJx,C.cJF,C.cJw,C.cJv,C.cJu,C.cJt,C.cJs,C.cLn,C.cLo,C.cLp,C.cKs,C.cKi,C.cKh,C.cKg,C.cKI,C.cKK,C.cKr,C.cKL,C.cKM,C.cKN,C.cKO,C.cKP,C.cKQ,C.cKy,C.cKz,C.cKA,C.cKB,C.cKk,C.cKe,C.cLG,C.cLH,C.cLI,C.cLi,C.cKZ,C.cLk,C.cKY,C.cKX,C.cKW,C.cKV,C.cKU,C.cL9,C.cKT,C.cLa,C.cLb,C.cJo,C.cJn,C.cJp,C.cJm,C.cLx,C.cLw,C.cLA,C.cLu,C.cLv,C.cLB,C.cLC,C.cLD,C.dyd,C.dye,C.dys,C.dyt,C.dyi,C.dyh,C.dyn,C.dyg,C.dyo,C.dyp,C.dya,C.dyb,C.dyu,C.dyv,C.dyw])
x(A.aA,[C.FM,C.a_7])
x(A.a0,[C.aim,C.ajY])})()
A.o0(b.typeUniverse,JSON.parse('{"FM":{"aA":[],"x":[],"I":[]},"aim":{"a0":["FM"],"a0.T":"FM"},"a_7":{"aA":[],"x":[],"I":[]},"ajY":{"a0":["a_7"],"a0.T":"a_7"}}'))
var y=(function rtii(){var x=A.b2
return{a:x("JH"),g:x("dF<U<lz>>"),cj:x("dF<Ni?>"),cM:x("F8"),r:x("a4"),dd:x("cv"),aE:x("d6"),O:x("V<m>"),h:x("V<ae>"),u:x("V<v>"),k:x("lF"),_:x("hd"),d:x("FE"),bd:x("fr<U<lz>>"),a4:x("fr<Ni?>"),b:x("aZ<U<lz>>"),ay:x("a5<lz>"),bc:x("a5<x_>"),F:x("a5<ud>"),C:x("a5<cM>"),I:x("a5<V<m>>"),v:x("a5<V<v>>"),Y:x("a5<lF>"),b_:x("a5<aZ<aC?>>"),cW:x("a5<aX<m,ae>>"),cR:x("a5<Q<m,aC>>"),c:x("a5<+(v,m,W?)>"),Z:x("a5<jL>"),T:x("a5<m>"),bW:x("a5<rj>"),ah:x("a5<wv>"),p:x("a5<x>"),b6:x("U<lF>"),R:x("U<jL>"),j:x("U<@>"),U:x("aX<m,ae>"),cn:x("aX<v,m>"),n:x("aX<v,ae>"),P:x("Q<m,@>"),bC:x("Q<@,@>"),A:x("Q<v,ae>"),f:x("zU"),e:x("kf"),bN:x("nK"),cP:x("Gx"),ab:x("ab_"),as:x("dh"),K:x("aC"),L:x("fz"),ck:x("mF"),S:x("jL"),m:x("Hn"),E:x("kJ"),N:x("m"),o:x("eT"),aK:x("mL"),G:x("dp"),t:x("wv"),c9:x("UK"),aN:x("a2G"),aa:x("f1<v>"),l:x("x"),x:x("d1<aD?>"),q:x("np"),y:x("w"),i:x("ae"),z:x("@"),s:x("v"),bf:x("a8u?"),Q:x("RE?"),V:x("Q<m,@>?"),bL:x("Gx?"),X:x("aC?"),J:x("mF?"),M:x("Ho?"),w:x("DP?"),d4:x("a1p?"),bF:x("mL?"),W:x("lY?"),B:x("v?"),H:x("~"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.axr=new A.b6(190,260,0,1/0)
D.b5Z=new A.A(B.zW,null,null,null,null)
D.dMW=new A.d("Could not load the tax report from the server.",null,null,null,null,null,null,null,null,null,null)
D.bBd=new A.c2(D.b5Z,D.dMW,null,null,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.aBD=new A.cv(null,null,null,null,null,D.bBd,null)
D.dVi=new A.d("Paid in Full",null,null,null,null,null,null,null,null,null,null)
D.aCN=new A.eV(null,D.dVi,null,null,null,null,null,B.T,null,null,null)
D.e3c=new A.d("CRA T776 Line",null,null,null,null,null,null,null,null,null,null)
D.Vu=new A.cM(D.e3c,!1,null)
D.dUe=new A.d("Deductible $",null,null,null,null,null,null,null,null,null,null)
D.aJh=new A.cM(D.dUe,!0,null)
D.dNC=new A.d("Tx Count",null,null,null,null,null,null,null,null,null,null)
D.aJk=new A.cM(D.dNC,!0,null)
D.dDX=new A.d("IRS Line",null,null,null,null,null,null,null,null,null,null)
D.aJS=new A.cM(D.dDX,!1,null)
D.aKr=new A.lE(28,1.5,null,null,null,null,null)
D.e41=new A.d("All properties",null,null,null,null,null,null,null,null,null,null)
D.aPx=new A.V(null,D.e41,B.S,null,y.O)
D.e5S=new A.d("Delete Mortgage / HELOC?",null,null,null,null,null,null,null,null,null,null)
D.aUJ=new A.by(1,B.ai,D.e5S,null)
D.b2o=new A.W(983717,"MaterialIcons",null,!1)
D.b1q=new A.W(63526,"MaterialIcons",null,!1)
D.b3d=new A.A(D.b1q,null,null,null,null)
D.b3R=new A.A(B.KY,16,null,null,null)
D.b42=new A.A(B.oO,18,null,null,null)
D.b4P=new A.A(B.iw,null,B.aG,null,null)
D.b6e=new A.A(B.qN,18,null,null,null)
D.b6s=new A.A(B.K0,null,null,null,null)
D.b7m=new A.A(B.zP,null,B.au,null,null)
D.b9s=new A.A(B.a_6,null,null,null,null)
D.ba0=new A.A(B.Yt,18,null,null,null)
D.bbf=new A.A(B.n3,20,null,null,null)
D.a1u=new A.A(B.ZT,18,null,null,null)
D.bbL=new A.A(B.ve,18,null,null,null)
D.bcz=new A.A(B.K7,18,null,null,null)
D.bed=new A.A(B.A6,null,null,null,null)
D.bgZ=new A.A(B.a_9,null,null,null,null)
D.bh5=new A.A(B.mR,16,null,null,null)
D.bkJ=new A.J(null,null,null,"Interest Rate (%) *",null,null,null,null,null,null,"e.g. 4.49",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmk=new A.J(null,null,null,"Current Monthly Rent ($)",null,null,null,null,null,null,"1450.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmU=new A.J(null,null,null,"Current Balance ($ CAD) *",null,null,null,null,null,null,"e.g. 420,000",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bmX=new A.J(null,null,null,"Major CapEx Repairs ($)",null,null,null,null,null,null,"3500.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bn4=new A.J(null,null,null,"Lender *",null,null,null,null,null,null,"e.g. RBC Royal Bank, TD, First National",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bnR=new A.J(null,null,null,"Units in Building",null,null,null,null,null,null,"4",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bo8=new A.J(null,null,null,"Amort. Months",null,null,null,null,null,null,"e.g. 264",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.boc=new A.J(null,null,null,"Master bill",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.boV=new A.J(null,null,null,"Facility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.br4=new A.J(null,null,null,"School Tax \u0394 ($)",null,null,null,null,null,null,"65.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.brj=new A.J(null,null,null,"Municipal Tax \u0394 ($)",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.brp=new A.J(null,null,null,"Rental-Traced Use ($)",null,null,null,"Portion deductible on Line 8710",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.brP=new A.J(null,null,null,"Cash-Out Refi Slice ($)",null,null,null,"CRA Folio S3-F6-C1 tracing",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.buK=new A.J(null,null,null,"Financing Fees ($)",null,null,null,"ITA s.20(1)(e) 20%/yr over 5 yrs",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bw7=new A.J(null,null,null,"Insurance Premium \u0394 ($)",null,null,null,null,null,null,"180.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.byR=new A.J(null,null,null,"Property Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dLR=new A.d("Water/Sewer",null,null,null,null,null,null,null,null,null,null)
D.aNE=new A.V("Water/Sewer",D.dLR,B.S,null,y.O)
D.aOy=new A.V("Natural Gas",B.arw,B.S,null,y.O)
D.cmN=x([D.aNE,D.aOy,H.Ia,E.VZ],y.I)
D.dJr=new A.d("Deductible CAD",null,null,null,null,null,null,null,null,null,null)
D.aIV=new A.cM(D.dJr,!0,null)
D.coc=x([D.Vu,D.aIV],y.C)
D.dCZ=new A.d("By Occupant Headcount",null,null,null,null,null,null,null,null,null,null)
D.aOV=new A.V("By Occupant Headcount",D.dCZ,B.S,null,y.O)
D.e8g=new A.d("By Square Footage",null,null,null,null,null,null,null,null,null,null)
D.aLB=new A.V("By Square Footage",D.e8g,B.S,null,y.O)
D.aPi=new A.V("Equal Split (Per Unit)",G.asf,B.S,null,y.O)
D.dxk=new A.d("50/50 Hybrid",null,null,null,null,null,null,null,null,null,null)
D.aLo=new A.V("50/50 Hybrid (SqFt + Occupants)",D.dxk,B.S,null,y.O)
D.cqx=x([D.aOV,D.aLB,D.aPi,D.aLo],y.I)
D.dsK=new A.d("0% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aMh=new A.V(0,D.dsK,B.S,null,y.h)
D.dnS=new A.d("5% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aP5=new A.V(5,D.dnS,B.S,null,y.h)
D.e2n=new A.d("10% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aPc=new A.V(10,D.e2n,B.S,null,y.h)
D.e9f=new A.d("15% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aNu=new A.V(15,D.e9f,B.S,null,y.h)
D.cr6=x([D.aMh,D.aP5,D.aPc,D.aNu],A.b2("a5<V<ae>>"))
D.dv2=new A.d("Fixed (Semi-Annual s.6)",null,null,null,null,null,null,null,null,null,null)
D.aLN=new A.V("FixedMortgage",D.dv2,B.S,null,y.O)
D.e_M=new A.d("Variable Mortgage",null,null,null,null,null,null,null,null,null,null)
D.aKL=new A.V("VariableMortgage",D.e_M,B.S,null,y.O)
D.eaZ=new A.d("HELOC (Interest-Only)",null,null,null,null,null,null,null,null,null,null)
D.aPD=new A.V("HELOC",D.eaZ,B.S,null,y.O)
D.crF=x([D.aLN,D.aKL,D.aPD],y.I)
D.ab1=x([],A.b2("a5<Gx>"))
D.csh=x([],y.Z)
D.aJZ=new A.cM(B.arP,!1,null)
D.dPn=new A.d("Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aJ1=new A.cM(D.dPn,!0,null)
D.dDg=new A.d("Lease Rent",null,null,null,null,null,null,null,null,null,null)
D.aJG=new A.cM(D.dDg,!0,null)
D.dQq=new A.d("Loss-to-Lease",null,null,null,null,null,null,null,null,null,null)
D.aIG=new A.cM(D.dQq,!0,null)
D.dwP=new A.d("Paid (est.)",null,null,null,null,null,null,null,null,null,null)
D.aK2=new A.cM(D.dwP,!0,null)
D.eb0=new A.d("0\u201330d Late",null,null,null,null,null,null,null,null,null,null)
D.aJF=new A.cM(D.eb0,!0,null)
D.dEt=new A.d("31\u201360d Late",null,null,null,null,null,null,null,null,null,null)
D.aJ0=new A.cM(D.dEt,!0,null)
D.dXo=new A.d("60+d Late",null,null,null,null,null,null,null,null,null,null)
D.aJt=new A.cM(D.dXo,!0,null)
D.czc=x([D.aJZ,B.Vq,D.aJ1,D.aJG,D.aIG,D.aK2,D.aJF,D.aJ0,D.aJt,B.hz],y.C)
D.cSw=new C.a_7(null)
D.ajh=new C.ab_(0,0,0,0,0,D.ab1)
D.dQN=new A.d("No utility expenses recorded this month.",null,null,null,null,null,null,null,null,null,null)
D.cVc=new A.P(B.bY,D.dQN,null)
D.cW2=new A.GL(!0,null)
D.cYG=new K.Du(!0,null,null)
D.d2q=new A.dw(6,"QuickBooks Hub",B.vl)
D.d8o=new A.wk(400,16,16,1,180)
D.dzh=new A.d("RUBS Utility Allocation Schedule CSV downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d9Q=new A.bo(D.dzh,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dQ3=new A.d("Downloaded & copied Art. 1942 C.c.Q. TAL Notice!",null,null,null,null,null,null,null,null,null,null)
D.d9U=new A.bo(D.dQ3,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.e8L=new A.d("QuickBooks .IIF Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.da_=new A.bo(D.e8L,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.e8p=new A.d("Enter Current Monthly Rent (> $0) to compute the TAL rent adjustment.",null,null,null,null,null,null,null,null,null,null)
D.dbt=new A.bo(D.e8p,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dDW=new A.d("Please create or select a property before adding a mortgage or HELOC loan.",null,null,null,null,null,null,null,null,null,null)
D.dbF=new A.bo(D.dDW,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dDT=new A.d("Owner Distribution Packet copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.dc1=new A.bo(D.dDT,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dR8=new A.d("QuickBooks .CSV Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.dcx=new A.bo(D.dR8,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dAC=new A.d("Please select a property and enter a lender name, positive balance, and interest rate.",null,null,null,null,null,null,null,null,null,null)
D.dd2=new A.bo(D.dAC,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.d2f=new A.dw(2,"Owner Packet Generator",B.At)
D.d2e=new A.dw(5,"Accounts",B.fU)
D.cvM=x([D.d2f,D.d2e],y.c)
D.dfe=new A.rj("Owner & Accounts",B.At,D.cvM)
D.d1s=new A.dw(0,"Rent Roll & Aging",B.vc)
D.d2j=new A.dw(1,"Payments Ledger",B.eg)
D.cvC=x([D.d1s,D.d2j],y.c)
D.dff=new A.rj("Rent & Payments",B.eg,D.cvC)
D.d2w=new A.dw(4,"Utility Anomaly & RUBS",B.r3)
D.cyy=x([D.d2w],y.c)
D.dfg=new A.rj("Utilities & RUBS",B.r3,D.cyy)
D.don=new A.d("Export Branded Owner Packet",null,null,null,null,null,null,null,null,null,null)
D.doK=new A.d("Previous Month",null,null,null,null,null,null,null,null,null,null)
D.ds6=new A.d("Apply Fee & Serve Pay/Quit",null,null,null,null,null,null,null,null,null,null)
D.dsO=new A.d("Export RUBS CSV",null,null,null,null,null,null,null,null,null,null)
D.dux=new A.d("Notify Residents",null,null,null,null,null,null,null,null,null,null)
D.duV=new A.d("Download .IIF Journal",null,null,null,null,null,null,null,null,null,null)
D.dwf=new A.d("Utility Anomaly Monitor",null,B.bT,null,null,null,null,null,null,null,null)
D.dy0=new A.d("Commit RUBS Split to SQL",null,null,null,null,null,null,null,null,null,null)
D.dys=new A.d("Current Month",null,null,null,null,null,null,null,null,null,null)
D.dB_=new A.d("GST/HST ITC Guardrail",null,null,null,null,null,null,null,null,null,null)
D.dC8=new A.d("Arrears Aging Buckets & Legal Notice Triage",null,B.bV,null,null,null,null,null,null,null,null)
D.dCE=new A.d("Qu\xe9bec RL-31 & TAL Grid",null,null,null,null,null,null,null,null,null,null)
D.dFb=new A.d("ITA s. 45(2)/45(3) Elections",null,null,null,null,null,null,null,null,null,null)
D.dFy=new A.d("All Buckets",null,null,null,null,null,null,null,null,null,null)
D.dGa=new A.d("Canadian Mortgage & HELOC Ledger (CRA Form T776 Line 8710)",null,B.bV,null,null,null,null,null,null,null,null)
D.dGC=new A.d("Generate QuickBooks Desktop (.IIF) and (.CSV) General Journal entries from cloud operating expenses and tenant rent deposits.",null,B.bG,null,null,null,null,null,null,null,null)
D.dHK=new A.d("Promote Asset",null,null,null,null,null,null,null,null,null,null)
D.dHP=new A.d("Automated Late Fee Assessment & 1-Click Pay-or-Quit Notice Queue",null,B.bV,null,null,null,null,null,null,null,null)
D.dJE=new A.d("Delete Loan",null,null,null,null,null,null,null,null,null,null)
D.dLh=new A.d("2. Tribunal administratif du logement (TAL) Rent-Fixing Grid & Art. 1942 C.c.Q. Notice",null,B.cn,null,null,null,null,null,null,null,null)
D.dM6=new A.d("Download Art. 1942 Notice",null,null,null,null,null,null,null,null,null,null)
D.dMb=new A.d("Interactive Rent Roll & Delinquency Aging Matrix (0\u201330 / 31\u201360 / 60+ Days)",null,B.bT,null,null,null,null,null,null,null,null)
D.dNl=new A.d("QuickBooks .IIF / .CSV Journal Hub",null,null,null,null,null,null,null,null,null,null)
D.dQl=new A.d("Include Operating & CapEx Expenses (with HST/GST & 50% Meals Rules)",null,null,null,null,null,null,null,null,null,null)
D.dU5=new A.d("No occupied units for this property.",null,null,null,null,null,null,null,null,null,null)
D.dUb=new A.d("1-Click CPA Audit Defense .ZIP",null,null,null,null,null,null,null,null,null,null)
D.asq=new A.d("Late Fee + Pay/Quit Notice",null,null,null,null,null,null,null,null,null,null)
D.dUV=new A.d("Add Mortgage / HELOC",null,null,null,null,null,null,null,null,null,null)
D.dUX=new A.d("1-Click Leak Work Order",null,null,null,null,null,null,null,null,null,null)
D.dWo=new A.d("Full ROI & tax analytics",null,null,null,null,null,null,null,null,null,null)
D.dXS=new A.d("Save Loan",null,null,null,null,null,null,null,null,null,null)
D.dZE=new A.d("Compute TAL Grid Adjustment",null,null,null,null,null,null,null,null,null,null)
D.e_J=new A.d("Dispatch inspection",null,null,null,null,null,null,null,null,null,null)
D.e0r=new A.d("Automatically calculate Gross Collected Rent \u2212 Management Fee % \u2212 Field Tech Labor \u2212 Expenses = Net Owner Payout.",null,null,null,null,null,null,null,null,null,null)
D.e2s=new A.d("Owner Distribution Statement Ready",null,null,null,null,null,null,null,null,null,null)
D.e37=new A.d("Include Tenant Rent Deposits (Debit Property Bank / Credit Rental Income)",null,null,null,null,null,null,null,null,null,null)
D.e3n=new A.d("Owner Fee & Holdback Controls",null,B.bT,null,null,null,null,null,null,null,null)
D.e4o=new A.d("RUBS Utility Splitter",null,B.bT,null,null,null,null,null,null,null,null)
D.e82=new A.d("Copy Statement",null,null,null,null,null,null,null,null,null,null)
D.e9u=new A.d("Statement Period:",null,B.av,null,null,null,null,null,null,null,null)
D.e9C=new A.d("Download .TXT",null,null,null,null,null,null,null,null,null,null)
D.ea2=new A.d("Verify Shutoffs",null,null,null,null,null,null,null,null,null,null)
D.eah=new A.d("1. Revenu Qu\xe9bec Relev\xe9 31 (RL-31) \u2014 Solidarity Tax Credit Dwelling Slips\nMust be filed with Revenu Qu\xe9bec and delivered to every tenant on the lease as of December 31 by the last day of February.",null,B.b5,null,null,null,null,null,null,null,null)})()};
(a=>{a["zlFFCsr5hFtHRFLvVDZvazE9xI4="]=a.current})($__dart_deferred_initializers__);