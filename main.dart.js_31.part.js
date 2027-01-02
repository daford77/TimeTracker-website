((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,C={
feD(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6){return new C.FJ(i,a4,x,a0,k,d,m,t,f,j,e,a3,w,v,n,a1,a2,h,l,a6,r,s,u,o,g,a5)},
pC(d,e){var x
if(typeof d=="number")x=d
else{x=A.cb(A.e(d==null?"":d))
if(x==null)x=e}return x},
fzk(d){return C.feE(y.P.a(d))},
feE(a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=J.ac(a8),a7=a6.h(a8,"id")
if(a7==null)a7=a6.h(a8,"Id")
a7=B.e.C(A.ag(a7==null?0:a7))
x=a6.h(a8,"remoteKey")
if(x==null)x=a6.h(a8,"RemoteKey")
x=J.o(x==null?"":x)
w=a6.h(a8,"propertyId")
if(w==null)w=a6.h(a8,"PropertyId")
w=B.e.C(A.ag(w==null?0:w))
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
r=C.pC(r==null?a6.h(a8,"OriginalPrincipalCad"):r,0)
q=a6.h(a8,"currentBalanceCad")
q=C.pC(q==null?a6.h(a8,"CurrentBalanceCad"):q,0)
p=a6.h(a8,"interestRatePercent")
p=C.pC(p==null?a6.h(a8,"InterestRatePercent"):p,4.49)
o=a6.h(a8,"compoundingMode")
if(o==null)o=a6.h(a8,"CompoundingMode")
o=J.o(o==null?"SemiAnnualCanadian":o)
n=a6.h(a8,"remainingAmortizationMonths")
if(n==null)n=a6.h(a8,"RemainingAmortizationMonths")
n=B.e.C(A.ag(n==null?264:n))
m=a6.h(a8,"paymentFrequency")
if(m==null)m=a6.h(a8,"PaymentFrequency")
m=J.o(m==null?"Monthly":m)
l=a6.h(a8,"paymentDayOfMonth")
if(l==null)l=a6.h(a8,"PaymentDayOfMonth")
l=B.e.C(A.ag(l==null?1:l))
k=a6.h(a8,"maturityOrRenewalDateUtc")
if(k==null)k=a6.h(a8,"MaturityOrRenewalDateUtc")
k=k==null?null:J.o(k)
j=a6.h(a8,"refinanceCashOutCad")
j=C.pC(j==null?a6.h(a8,"RefinanceCashOutCad"):j,0)
i=a6.h(a8,"refinanceIncomeProducingTracedCad")
i=C.pC(i==null?a6.h(a8,"RefinanceIncomeProducingTracedCad"):i,0)
h=a6.h(a8,"financingFeesPaidCad")
h=C.pC(h==null?a6.h(a8,"FinancingFeesPaidCad"):h,0)
g=a6.h(a8,"linkedBankAccountId")
if(g==null)g=A.ah(a6.h(a8,"LinkedBankAccountId"))
g=g==null?null:J.fs(g)
f=a6.h(a8,"syncToCashFlowGuardian")
f=J.D(f==null?a6.h(a8,"SyncToCashFlowGuardian"):f,!1)
e=a6.h(a8,"monthlyPaymentCad")
e=C.pC(e==null?a6.h(a8,"MonthlyPaymentCad"):e,0)
d=a6.h(a8,"monthlyInterestPortionCad")
d=C.pC(d==null?a6.h(a8,"MonthlyInterestPortionCad"):d,0)
a0=a6.h(a8,"monthlyPrincipalPortionCad")
a0=C.pC(a0==null?a6.h(a8,"MonthlyPrincipalPortionCad"):a0,0)
a1=a6.h(a8,"overallLine8710DeductiblePercent")
a1=C.pC(a1==null?a6.h(a8,"OverallLine8710DeductiblePercent"):a1,100)
a2=a6.h(a8,"monthlyDeductibleInterestLine8710Cad")
a2=C.pC(a2==null?a6.h(a8,"MonthlyDeductibleInterestLine8710Cad"):a2,0)
a3=a6.h(a8,"monthlyIta201eFinancingFeeSliceCad")
a3=C.pC(a3==null?a6.h(a8,"MonthlyIta201eFinancingFeeSliceCad"):a3,0)
a4=a6.h(a8,"daysUntilRenewal")
if(a4==null)a4=A.ah(a6.h(a8,"DaysUntilRenewal"))
a4=a4==null?null:J.fs(a4)
a5=a6.h(a8,"renewalAlertSeverity")
a6=a5==null?a6.h(a8,"RenewalAlertSeverity"):a5
return C.feD(t,o,q,a4,h,a7,p,u,g,s,k,a2,d,a3,e,a0,r,a1,l,m,w,v,j,i,n,x,J.o(a6==null?"Healthy":a6),!f)},
feF(d){var x,w,v,u,t,s,r=J.ac(d),q=r.h(d,"loans")
if(q==null)q=r.h(d,"Loans")
x=r.h(d,"totalActiveLoans")
if(x==null)x=r.h(d,"TotalActiveLoans")
B.e.C(A.ag(x==null?0:x))
x=r.h(d,"totalMortgageBalanceCad")
x=C.pC(x==null?r.h(d,"TotalMortgageBalanceCad"):x,0)
w=r.h(d,"totalMonthlyDebtServiceCad")
w=C.pC(w==null?r.h(d,"TotalMonthlyDebtServiceCad"):w,0)
v=r.h(d,"totalMonthlyInterestCad")
C.pC(v==null?r.h(d,"TotalMonthlyInterestCad"):v,0)
v=r.h(d,"totalMonthlyPrincipalPaydownCad")
v=C.pC(v==null?r.h(d,"TotalMonthlyPrincipalPaydownCad"):v,0)
u=r.h(d,"totalMonthlyDeductibleLine8710Cad")
u=C.pC(u==null?r.h(d,"TotalMonthlyDeductibleLine8710Cad"):u,0)
t=r.h(d,"weightedAverageRatePercent")
t=C.pC(t==null?r.h(d,"WeightedAverageRatePercent"):t,0)
s=r.h(d,"upcomingRenewalsCount")
r=s==null?r.h(d,"UpcomingRenewalsCount"):s
B.e.C(A.ag(r==null?0:r))
if(y.j.b(q)){r=J.b3(q,y.P)
s=r.$ti
s=A.b1(r,s.i("FJ(q.E)").a(C.fPu()),s.i("q.E"),y.cP)
r=A.t(s,A.E(s).i("q.E"))}else r=D.a9E
return new C.a9s(x,w,v,u,t,r)},
FJ:function FJ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4){var _=this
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
a9s:function a9s(d,e,f,g,h,i){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.x=i},
bi5:function bi5(d){this.a=d},
ayp(a1){var x=0,w=A.k(y.R),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ayp=A.f(function(a2,a3){if(a2===1)return A.h(a3,w)
for(;;)switch(x){case 0:e=new A.fr(new A.aq())
a0=J
x=3
return A.b(e.aHa(a1>0?a1:null),$async$ayp)
case 3:d=a0.ap(a3,new C.bmM())
d=A.uF(d,80,d.$ti.i("q.E"))
u=A.t(d,A.E(d).i("q.E"))
d=A.B(u)
x=4
return A.b(A.d1(new A.w(u,d.i("b_<lI?>(1)").a(new C.bmN(e)),d.i("w<1,b_<lI?>>")),y.W),$async$ayp)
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
i=i?null:p.aw
if((i==null?0:i)>0){i=p.aw
i.toString}else i=1
B.c.n(s,new C.jB(o,m,l,k,j,h,n,g,f,i))}B.c.b9(s,new C.bmO())
v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$ayp,w)},
fAS(d){var x,w=d.at
if(w==null)w=""
x=(d.y+" "+w+" "+d.z).toLowerCase()
if(B.b.m(x,"water")||B.b.m(x,"sewer"))return"Water & Sewer"
if(B.b.m(x,"gas"))return"Natural Gas"
if(B.b.m(x,"hydro")||B.b.m(x,"electric"))return"Electricity"
if(B.b.m(x,"trash")||B.b.m(x,"waste"))return"Waste"
return"Other Utilities"},
fAR(d){var x,w
y._.a(d)
x=d.at
if(x==null)x=""
w=(d.y+" "+x).toLowerCase()
return B.b.m(w,"util")||B.b.m(w,"water")||B.b.m(w,"hydro")||B.b.m(w,"electric")},
fAT(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=Date.now(),k=new C.bmL(),j=k.$1(new A.Y(l,0,!1))
l=y.N
x=A.C(l,y.A)
w=y.cn
v=A.C(l,w)
for(l=J.ap(d,C.fQ1()),u=J.ao(l.a),l=new A.e9(u,l.b,l.$ti.i("e9<1>"));l.u();){t=u.gF(u)
s=C.fAS(t)
r=t.b
q=""+r+"|"+s
v.k(0,q,new A.aU(r,s,w))
p=x.by(0,q,new C.bmI())
r=t.x
o=k.$1(r)
n=J.ac(p)
r=n.h(p,k.$1(r))
if(r==null)r=0
n.k(p,o,r+t.r)}m=A.a([],y.ah)
x.bl(0,new C.bmJ(j,v,m,e))
B.c.b9(m,new C.bmK())
return m},
jB:function jB(d,e,f,g,h,i,j,k,l,m){var _=this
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
w6:function w6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bmM:function bmM(){},
bmN:function bmN(d){this.a=d},
bmO:function bmO(){},
bmL:function bmL(){},
bmI:function bmI(){},
bmJ:function bmJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmF:function bmF(d){this.a=d},
bmG:function bmG(){},
bmH:function bmH(){},
bmK:function bmK(){},
aUv(d,e){return C.fQI(d,e)},
fQI(d,e){var x=0,w=A.k(y.H),v,u,t,s,r,q
var $async$aUv=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:u={}
t=new A.Be(new A.aq())
s=A.mT(2,null,"$")
x=3
return A.b(t.WX(null,e),$async$aUv)
case 3:r=g
q=$.as()
u.a=null
if(d.e==null){x=1
break}x=4
return A.b(A.aN(null,null,!0,null,new C.f_c(u,e,r,new A.G(B.M,q),new A.G(B.M,q),new A.G(B.M,q),new A.G(B.M,q),new A.G(B.M,q),new A.G(B.M,q),t,s),d,null,!0,!0,y.H),$async$aUv)
case 4:case 1:return A.i(v,w)}})
return A.j($async$aUv,w)},
f_c:function f_c(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
f_b:function f_b(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
f_8:function f_8(d,e,f,g,h,i,j,k,l,m){var _=this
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
f_7:function f_7(d,e){this.a=d
this.b=e},
f_9:function f_9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
f_a:function f_a(d){this.a=d},
fwO(){return new C.F0(null)},
F0:function F0(d){this.a=d},
agL:function agL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cG8:function cG8(d){this.a=d},
cG9:function cG9(d,e){this.a=d
this.b=e},
cGa:function cGa(d,e){this.a=d
this.b=e},
cGq:function cGq(d){this.a=d},
cEH:function cEH(){},
cEI:function cEI(){},
cEJ:function cEJ(){},
cEO:function cEO(){},
cEP:function cEP(d,e){this.a=d
this.b=e},
cEQ:function cEQ(d){this.a=d},
cEG:function cEG(d){this.a=d},
cER:function cER(d){this.a=d},
cEF:function cEF(d,e){this.a=d
this.b=e},
cEB:function cEB(d,e){this.a=d
this.b=e},
cES:function cES(d){this.a=d},
cET:function cET(d,e,f){this.a=d
this.b=e
this.c=f},
cEE:function cEE(d,e,f){this.a=d
this.b=e
this.c=f},
cEU:function cEU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cED:function cED(d,e,f){this.a=d
this.b=e
this.c=f},
cEV:function cEV(){},
cEK:function cEK(){},
cEL:function cEL(){},
cEM:function cEM(){},
cEN:function cEN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEC:function cEC(d,e,f){this.a=d
this.b=e
this.c=f},
cEi:function cEi(){},
cEj:function cEj(d){this.a=d},
cEk:function cEk(){},
cEA:function cEA(d){this.a=d},
cEs:function cEs(d){this.a=d},
cEt:function cEt(d,e,f){this.a=d
this.b=e
this.c=f},
cEh:function cEh(d){this.a=d},
cEu:function cEu(){},
cEv:function cEv(d,e,f){this.a=d
this.b=e
this.c=f},
cEw:function cEw(){},
cEx:function cEx(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
cEy:function cEy(d){this.a=d},
cEg:function cEg(d,e){this.a=d
this.b=e},
cEz:function cEz(d){this.a=d},
cEf:function cEf(d,e){this.a=d
this.b=e},
cEl:function cEl(d,e){this.a=d
this.b=e},
cEe:function cEe(d,e){this.a=d
this.b=e},
cEm:function cEm(d,e){this.a=d
this.b=e},
cEd:function cEd(d,e){this.a=d
this.b=e},
cEn:function cEn(){},
cEo:function cEo(d){this.a=d},
cEc:function cEc(d,e){this.a=d
this.b=e},
cEp:function cEp(d){this.a=d},
cEb:function cEb(d,e){this.a=d
this.b=e},
cEq:function cEq(d){this.a=d},
cEa:function cEa(d,e){this.a=d
this.b=e},
cEr:function cEr(d){this.a=d},
cE9:function cE9(d,e){this.a=d
this.b=e},
cG7:function cG7(d,e,f){this.a=d
this.b=e
this.c=f},
cG4:function cG4(d){this.a=d},
cG5:function cG5(d,e){this.a=d
this.b=e},
cG6:function cG6(d,e,f){this.a=d
this.b=e
this.c=f},
cFy:function cFy(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cFc:function cFc(){},
cFd:function cFd(){},
cFe:function cFe(d,e){this.a=d
this.b=e},
cF9:function cF9(d,e,f){this.a=d
this.b=e
this.c=f},
cFa:function cFa(d){this.a=d},
cF_:function cF_(d,e){this.a=d
this.b=e},
cFb:function cFb(d){this.a=d},
cEZ:function cEZ(d,e){this.a=d
this.b=e},
cF3:function cF3(d){this.a=d},
cEY:function cEY(d,e){this.a=d
this.b=e},
cFp:function cFp(d){this.a=d},
cFr:function cFr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cF8:function cF8(d){this.a=d},
cFs:function cFs(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cFt:function cFt(d,e){this.a=d
this.b=e},
cFu:function cFu(d,e,f){this.a=d
this.b=e
this.c=f},
cF7:function cF7(d,e){this.a=d
this.b=e},
cFv:function cFv(d,e){this.a=d
this.b=e},
cFw:function cFw(d,e){this.a=d
this.b=e},
cF6:function cF6(){},
cFx:function cFx(d){this.a=d},
cFf:function cFf(d){this.a=d},
cFg:function cFg(d,e){this.a=d
this.b=e},
cFh:function cFh(d,e){this.a=d
this.b=e},
cFi:function cFi(d,e){this.a=d
this.b=e},
cF5:function cF5(){},
cFj:function cFj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFk:function cFk(d,e,f){this.a=d
this.b=e
this.c=f},
cFl:function cFl(){},
cFm:function cFm(){},
cFn:function cFn(d,e){this.a=d
this.b=e},
cF2:function cF2(d){this.a=d},
cF4:function cF4(){},
cFo:function cFo(){},
cFq:function cFq(d,e,f){this.a=d
this.b=e
this.c=f},
cF1:function cF1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEX:function cEX(d){this.a=d},
cEW:function cEW(){},
cF0:function cF0(d){this.a=d},
cGn:function cGn(d){this.a=d},
cGo:function cGo(d,e){this.a=d
this.b=e},
cGp:function cGp(d){this.a=d},
cFH:function cFH(){},
cFI:function cFI(d){this.a=d},
cFJ:function cFJ(){},
cFU:function cFU(){},
cG2:function cG2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFW:function cFW(){},
cFX:function cFX(){},
cFY:function cFY(){},
cFZ:function cFZ(){},
cG_:function cG_(d){this.a=d},
cG0:function cG0(d,e,f){this.a=d
this.b=e
this.c=f},
cFG:function cFG(d,e){this.a=d
this.b=e},
cG1:function cG1(d){this.a=d},
cFK:function cFK(d){this.a=d},
cFL:function cFL(){},
cFM:function cFM(d){this.a=d},
cFF:function cFF(d,e){this.a=d
this.b=e},
cFN:function cFN(d){this.a=d},
cFE:function cFE(d,e){this.a=d
this.b=e},
cFO:function cFO(d){this.a=d},
cFD:function cFD(){},
cFP:function cFP(d){this.a=d},
cFC:function cFC(d,e){this.a=d
this.b=e},
cFQ:function cFQ(d){this.a=d},
cFB:function cFB(d,e){this.a=d
this.b=e},
cFR:function cFR(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
cFz:function cFz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFA:function cFA(d,e){this.a=d
this.b=e},
cFS:function cFS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cFT:function cFT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cFV:function cFV(d,e,f){this.a=d
this.b=e
this.c=f},
cE8:function cE8(d,e){this.a=d
this.b=e},
cE5:function cE5(d){this.a=d},
cE4:function cE4(d){this.a=d},
cE6:function cE6(d){this.a=d},
cE3:function cE3(d){this.a=d},
cE7:function cE7(d,e,f){this.a=d
this.b=e
this.c=f},
cG3:function cG3(d){this.a=d},
cGm:function cGm(d,e,f){this.a=d
this.b=e
this.c=f},
cGl:function cGl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGf:function cGf(d,e){this.a=d
this.b=e},
cGe:function cGe(d,e){this.a=d
this.b=e},
cGg:function cGg(d,e){this.a=d
this.b=e},
cGd:function cGd(d,e){this.a=d
this.b=e},
cGh:function cGh(d,e,f){this.a=d
this.b=e
this.c=f},
cGb:function cGb(d){this.a=d},
cGc:function cGc(d,e){this.a=d
this.b=e},
cGi:function cGi(d){this.a=d},
cGj:function cGj(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGk:function cGk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
YA:function YA(d){this.a=d},
ail:function ail(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
drq:function drq(d){this.a=d},
drr:function drr(d,e){this.a=d
this.b=e},
drF:function drF(d){this.a=d},
drG:function drG(d){this.a=d},
drE:function drE(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
drD:function drD(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
drw:function drw(d){this.a=d},
drx:function drx(){},
dry:function dry(d,e){this.a=d
this.b=e},
drv:function drv(d,e){this.a=d
this.b=e},
drz:function drz(d,e){this.a=d
this.b=e},
dru:function dru(d,e){this.a=d
this.b=e},
drA:function drA(d,e,f){this.a=d
this.b=e
this.c=f},
drt:function drt(d,e){this.a=d
this.b=e},
drB:function drB(d){this.a=d},
drC:function drC(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
drs:function drs(d){this.a=d},
drp:function drp(d,e){this.a=d
this.b=e},
drn:function drn(d){this.a=d},
dro:function dro(d){this.a=d},
drH:function drH(d){this.a=d},
drI:function drI(d,e){this.a=d
this.b=e},
drJ:function drJ(d,e,f){this.a=d
this.b=e
this.c=f},
bsl(d,e,f){var x=0,w=A.k(y.V),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$bsl=A.f(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:m=$.lh()
l=$.ru
k=l==null?$.kZ().a:l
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
return A.b(m.a5("/api/v1/quickbooks/export-iif",s),$async$bsl)
case 7:r=h
if(r.b===200){m=r
m=A.L(A.K(m.e)).A(0,m.w).length!==0}else m=!1
if(m){m=r
q=B.w.J(0,A.L(A.K(m.e)).A(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.bC.b(q)){m=A.b8(q,l,p)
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
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$bsl,w)}},D,F,E,K,L,M,N
J=c[1]
A=c[0]
B=c[2]
G=c[39]
H=c[38]
I=c[24]
C=a.updateHolder(c[11],C)
D=c[33]
F=c[21]
E=c[34]
K=c[20]
L=c[36]
M=c[37]
N=c[35]
C.FJ.prototype={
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
gbj(d){return this.a},
gah(){return this.c},
gbr(d){return this.d},
gSs(){return this.f}}
C.a9s.prototype={}
C.bi5.prototype={
HV(){var x=0,w=A.k(y.B),v,u,t,s
var $async$HV=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:t=A
s=J
x=3
return A.b(A.aM(),$async$HV)
case 3:u=t.ad(s.l(e.a,"user_id"))
v=u!=null&&u>0?u:null
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$HV,w)},
G_(d){return this.bbB(d)},
bbB(d){var x=0,w=A.k(y.ab),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$G_=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(A.aM(),$async$G_)
case 3:l=f
x=4
return A.b(s.HV(),$async$G_)
case 4:k=f
x=k!=null?5:6
break
case 5:n=A.a(["userId="+A.e(k)],y.T)
r=B.c.Y(n,"&")
u=8
x=11
return A.b(s.a.a9(0,"/api/v1/mortgages?"+A.e(r)),$async$G_)
case 11:q=f
if(q.b===200){n=q
n=B.b.j(A.L(A.K(n.e)).A(0,n.w)).length!==0}else n=!1
x=n?12:13
break
case 12:n=q
x=14
return A.b(l.aE("String","offline_mortgage_summary_v1_0",A.L(A.K(n.e)).A(0,n.w)),$async$G_)
case 14:n=q
n=C.feF(y.P.a(B.w.J(0,A.L(A.K(n.e)).A(0,n.w),null)))
v=n
x=1
break
case 13:u=2
x=10
break
case 8:u=7
j=t.pop()
p=A.a9(j)
A.az().$1("MortgageService.getMortgages offline fallback: "+A.e(p))
x=10
break
case 7:x=2
break
case 10:case 6:o=A.N(J.l(l.a,"offline_mortgage_summary_v1_0"))
if(o!=null&&o.length!==0)try{n=C.feF(y.P.a(B.w.J(0,o,null)))
v=n
x=1
break}catch(i){}v=D.ahR
x=1
break
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$G_,w)},
a9h(d){return this.cw1(d)},
cw1(d){var x=0,w=A.k(y.bL),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a9h=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.HV(),$async$a9h)
case 7:r=f
if(r==null){v=null
x=1
break}x=8
return A.b(s.a.a5("/api/v1/mortgages?userId="+A.e(r),d.ad()),$async$a9h)
case 8:q=f
if(q.b===200||q.b===201){o=q
o=B.b.j(A.L(A.K(o.e)).A(0,o.w)).length!==0}else o=!1
if(o){o=q
o=C.feE(y.P.a(B.w.J(0,A.L(A.K(o.e)).A(0,o.w),null)))
v=o
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
p=A.a9(m)
A.az().$1("Error saving mortgage loan: "+A.e(p))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$a9h,w)},
a5o(d){return this.chB(d)},
chB(d){var x=0,w=A.k(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$a5o=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.HV(),$async$a5o)
case 7:r=f
if(r==null){v=!1
x=1
break}x=8
return A.b(s.a.c9(0,"/api/v1/mortgages/"+d+"?userId="+A.e(r)),$async$a5o)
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
p=A.a9(m)
A.az().$1("Error deleting mortgage "+d+": "+A.e(p))
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$a5o,w)},
a7V(d){var x=null
return this.cre(d)},
cre(d){var x=0,w=A.k(y.V),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$a7V=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=null
u=4
x=7
return A.b(s.HV(),$async$a7V)
case 7:r=f
if(r==null){v=null
x=1
break}q=A.a(["userId="+A.e(r)],y.T)
if(l!=null&&B.b.gaS(l))J.aw(q,"billingMonth="+A.bT(2,l,B.ae,!1))
p=J.f8(q,"&")
x=8
return A.b(s.a.a5("/api/v1/mortgages/post-all-monthly-interest?"+A.e(p),A.C(y.N,y.z)),$async$a7V)
case 8:o=f
if(o.b===200){q=o
q=B.b.j(A.L(A.K(q.e)).A(0,q.w)).length!==0}else q=!1
if(q){q=o
q=y.P.a(B.w.J(0,A.L(A.K(q.e)).A(0,q.w),null))
v=q
x=1
break}u=2
x=6
break
case 4:u=3
k=t.pop()
n=A.a9(k)
A.az().$1("Error posting monthly Line 8710 interest: "+A.e(n))
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$a7V,w)}}
C.jB.prototype={
ga7H(){var x,w=this.r,v=this.w
v=v>0?v:0
x=w>0?w:0
return B.e.am(w-v,0,x)},
gov(){var x,w,v=this.r
if(v>0){x=this.w
w=x>0
if((w?x:0)<v)v=w?x:0}else{v=this.w
v=v>0?v:0}return v},
gow(){var x,w,v,u=this,t=u.r
if(t>0){x=u.w
w=x>0
v=w?x:0
if(v-u.gov()<t){t=w?x:0
t-=u.gov()}}else t=0
return t},
gb5T(){return B.e.am(this.f-this.r,0,1e9)},
gaT(){return this.a},
gah(){return this.b},
gbr(d){return this.c},
gbF(){return this.d}}
C.w6.prototype={
gW2(){var x=this.e
return x>0?(this.d-x)/x*100:0},
ganS(){return this.e>0&&this.gW2()>=25},
gah(){return this.a},
gbr(d){return this.b}}
C.F0.prototype={
a0(){var x=Date.now(),w=Date.now(),v=Date.now()
return new C.agL(new A.ki(new A.aq()),A.bp(new A.Y(x,0,!1)),A.ci(new A.Y(w,0,!1)),B.asB,B.FR,D.cpA,A.bp(new A.Y(v,0,!1)),new A.m0(new A.aq()),new A.lY(),B.re,new A.G(B.M,$.as()))}}
C.agL.prototype={
a8(){var x=this
x.ab()
x.e=y.b.a(x.d.vd())
x.fx=A.abR(45,null,x.fr)
$.dR().ao(0,x.gafP())
x.HA()},
v(){$.dR().a6(0,this.gafP())
var x=this.ok
x.K$=$.as()
x.I$=0
this.ag()},
HA(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$HA=A.f(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new C.cG8(s))
u=4
r=$.dR().a
l=s.c
l.toString
q=A.af(l,!1,y.w)
l=s.c
l.toString
p=A.af(l,!1,y.J)
l=q
if(l==null)l=null
else{k=p
l=l.hw(k==null?null:k.gdj())}o=l===!0
l=C.ayp(r)
k=F.azL(r,null)
j=s.id.bbw("Expense")
i=s.d
h=i.a9X(r)
g=o?A.abS(r,s.fr):A.h7(null,y.M)
f=o?A.ZZ(r,!0,s.fr):A.h7(null,y.Q)
x=7
return A.b(A.d1(A.a([l,k,j,h,g,f,i.aGF(s.fr),i.aaW()],y.b_),y.X),$async$HA)
case 7:n=a1
if(s.c==null){x=1
break}s.l(new C.cG9(s,n))
u=2
x=6
break
case 4:u=3
d=t.pop()
m=A.a9(d)
if(s.c==null){x=1
break}s.l(new C.cGa(s,m))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$HA,w)},
P(d){var x,w,v,u,t,s=this,r=null,q=A.af(d,!0,y.w),p=A.af(d,!0,y.J),o=q==null
if(o)x=r
else x=q.hw(p==null?r:p.gdj())
if(o)w=r
else{o=q.LL(p==null?r:p.gdj())
w=o}if(w==null)w="CA"
if(x!==!0)v="CRA Form T776 Tax Bundler"
else v=w==="US"?"IRS Schedule E Tax Bundler":"CRA T776 & Schedule E Bundler"
s.a.toString
o=B.t.am(0,0,6)
x=y.p
u=A.a([A.bf(B.de,r,E.arF,new C.cGq(d),r)],x)
t=A.a([D.dad,D.dac,new A.qY("CRA Tax & QuickBooks",B.mC,A.a([new A.e4(3,v,B.mC),D.cYE],y.c)),D.dae],y.bW)
return A.Bk(A.d2(u,r,A.nD(A.a([s.btf(d),D.cSi,s.bsC(d),s.bu8(d),s.buJ(d),s.bpV(d),D.cUU],x),r),new A.a8g(t,r),r,r,B.Jf,!1,B.aB,r,r,"Financials, Rent Roll, Owner Packets & CRA Tax Center"),o,7)},
btf(a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=A.r(a3).ax.a===B.bk,a2=A.r(a3).ax
if(d.dx)return B.OE
if(d.dy!=null&&J.bE(d.CW))return new A.fh("Unable to load rent roll",a0,d.dy,d.gafP(),"Retry",a0)
if(J.bE(d.CW))return A.ei("Refresh",B.uw,"No occupied units were found for the active portfolio.",d.gafP(),a0,a0,"No Occupied Units Found")
x=y.i
w=J.or(d.CW,0,new C.cEH(),x)
v=J.or(d.CW,0,new C.cEI(),x)
u=J.or(d.CW,0,new C.cEJ(),x)
t=J.or(d.CW,0,new C.cEO(),x)
s=B.e.p(v,2)
r=y.e
q=r.i("aI.T")
if(a1){q=B.ahE.h(0,q.a(300))
q.toString}else{q=B.eq.h(0,q.a(700))
q.toString}q=d.Pf("Scheduled Lease Rent","$"+s,q)
s=B.e.p(w,2)
p=r.i("aI.T")
if(a1){p=B.cZ.h(0,p.a(200))
p.toString}else{p=B.cZ.h(0,p.a(700))
p.toString}p=d.Pf("Gross Market Potential","$"+s,p)
s=B.e.p(u,2)
if(a1){o=B.hf.h(0,y.f.i("aI.T").a(200))
o.toString}else{o=B.aw.h(0,r.i("aI.T").a(700))
o.toString}o=d.Pf("Collected This Month","$"+s,o)
s=B.e.p(t,2)
n=r.i("aI.T")
if(a1){n=B.aJ.h(0,n.a(300))
n.toString}else{n=B.aJ.h(0,n.a(700))
n.toString}m=y.p
n=A.a([q,p,o,d.Pf("Total Delinquent Arrears","$"+s,n)],m)
s=d.cx
if(s!=null){s=B.e.p(s.w,2)
if(a1){q=B.lL.h(0,y.f.i("aI.T").a(200))
q.toString}else{q=B.bm.h(0,r.i("aI.T").a(700))
q.toString}n.push(d.Pf("Collected YTD (SQL)","$"+s,q))}s=d.cy
if(s!=null){s=B.e.p(s.f,2)
q=r.i("aI.T")
if(a1){q=B.bM.h(0,q.a(300))
q.toString}else{q=B.e6.h(0,q.a(700))
q.toString}n.push(d.Pf("Calculated Late Fees","$"+s,q))}s=A.a([A.a6(B.N,n,B.U,16,16),D.cOQ],m)
q=d.cy
if(q!=null&&q.w.length!==0){q=A.a([A.a6(B.ao,A.a([D.dC9,A.c("Grace Period: "+q.a+"d \u2022 Total w/ Late Fees: $"+B.e.p(q.r,2),a0,a0,a0,a0,A.aD(A.O(a0,a0,a2.fy,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,B.a4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.U,6,12),B.Q],m)
for(p=d.cy.w,p=A.dG(p,0,A.ev(6,"count",y.s),A.B(p).c),o=p.$ti,p=new A.cr(p,p.gH(0),o.i("cr<S.E>")),n=r.i("aI.T"),o=o.i("S.E");p.u();){l=p.d
if(l==null)l=o.a(l)
if(a1){k=B.aJ.h(0,n.a(300))
k.toString}else{k=B.aJ.h(0,n.a(700))
k.toString}k=A.X(B.dI,k,a0,a0)
j=A.c(l.c+" \u2022 "+l.d+" \u2014 "+l.r,a0,a0,a0,a0,B.av,a0,a0,a0)
i=B.e.p(l.y,2)
h=B.e.p(l.at,2)
g=l.ax
f=B.e.p(l.ay,2)
e=l.Q
q.push(new A.c1(k,j,A.c("Rent Arrears: $"+i+" + Late Fee: $"+h+" ("+g+") = $"+f+" ("+e+"d past due)",a0,a0,a0,a0,B.eD.fE(B.cT),a0,a0,a0),A.bf(B.kG,a0,D.dmO,new C.cEP(a3,l),a0),a0,!0,a0,a0,a0,a0,B.W,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}B.c.q(s,A.a([B.X,A.av(new A.Q(B.a8,A.z(q,B.u,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}q=d.cx
if(q!=null){q=q.y
q=q.gaS(q)}else q=!1
if(q){q=d.cx
p=q.e
q=q.d
o=a2.rx
q=A.a6(B.ao,A.a([D.dwG,A.c(""+p+" Delinquent / "+q+" Occupied Units",a0,a0,a0,a0,A.aD(A.O(a0,a0,o==null?a2.k3:o,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0)],m),B.U,6,12)
p=A.a([A.cH(a0,a0,D.dzZ,a0,new C.cEQ(d),d.db==="All",a0,a0,a0)],m)
o=d.cx.y
o=o.gdf(o)
B.c.q(p,o.bu(o,new C.cER(d),y.l))
p=A.a([q,B.H,A.a6(B.N,p,B.U,8,8)],m)
if(d.db!=="All"){q=A.a([B.cD],m)
o=d.cx.z
n=A.B(o)
B.c.q(q,new A.by(new A.J(o,n.i("y(1)").a(new C.cES(d)),n.i("J<1>")),n.i("x(1)").a(new C.cET(d,a1,a3)),n.i("by<1,x>")))
B.c.q(p,q)}B.c.q(s,A.a([B.X,A.av(new A.Q(B.a8,A.z(p,B.u,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0)],m))}s.push(B.cM)
q=a2.rx
q=A.c("Live from SQL units. Aging is estimated from the unit running balance: first month owed is 0-30d, second is 31-60d, remainder is 60+d.",a0,a0,a0,a0,A.O(a0,a0,q==null?a2.k3:q,a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0)
p=y.aE
p=A.t(J.b6(d.CW,new C.cEU(d,a2,a1,a3),p),p)
o=a2.RG
o=(o==null?a2.k2:o).E(0.72)
n=A.cn(A.c("Totals ("+J.aj(d.CW)+" units)",a0,a0,a0,a0,B.lW,a0,a0,a0),a0)
l=A.cn(A.c("$"+B.e.p(w,0),a0,a0,a0,a0,A.aD(B.lW),a0,a0,a0),a0)
k=A.cn(A.c("$"+B.e.p(v,0),a0,a0,a0,a0,A.aD(B.lW),a0,a0,a0),a0)
j=J.kC(J.or(d.CW,0,new C.cEV(),x),0)
i=r.i("aI.T")
if(a1){i=B.bM.h(0,i.a(300))
i.toString}else{i=B.bM.h(0,i.a(800))
i.toString}i=A.cn(A.c("-$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=B.e.p(u,0)
if(a1){h=B.hf.h(0,y.f.i("aI.T").a(200))
h.toString}else{h=B.aw.h(0,r.i("aI.T").a(800))
h.toString}h=A.cn(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,h,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kC(J.or(d.CW,0,new C.cEK(),x),0)
g=r.i("aI.T")
if(a1){g=B.bM.h(0,g.a(300))
g.toString}else{g=B.bM.h(0,g.a(900))
g.toString}g=A.cn(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,g,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
j=J.kC(J.or(d.CW,0,new C.cEL(),x),0)
f=r.i("aI.T")
if(a1){f=B.aJ.h(0,f.a(300))
f.toString}else{f=B.aJ.h(0,f.a(700))
f.toString}f=A.cn(A.c("$"+j,a0,a0,a0,a0,A.aD(A.O(a0,a0,f,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=J.kC(J.or(d.CW,0,new C.cEM(),x),0)
j=r.i("aI.T")
if(a1){j=B.aJ.h(0,j.a(200))
j.toString}else{j=B.aJ.h(0,j.a(900))
j.toString}j=A.cn(A.c("$"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,j,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)
x=B.e.p(t,0)
if(t>0){r=r.i("aI.T")
if(a1){r=B.aJ.h(0,r.a(300))
r.toString}else{r=B.aJ.h(0,r.a(800))
r.toString}}else if(a1){r=B.hf.h(0,y.f.i("aI.T").a(200))
r.toString}else{r=B.aw.h(0,r.i("aI.T").a(800))
r.toString}p.push(A.mJ(A.a([n,E.GM,l,k,i,h,g,f,j,A.cn(A.c("Arrears: $"+x,a0,a0,a0,a0,A.aD(A.O(a0,a0,r,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.b4,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0)),a0,a0,a0),a0)],y.F),new A.cY(o,y.x),a0,!1))
p=A.nX(a0,D.clM,a0,a0,a0,a0,p,!0)
o=J.b6(d.CW,new C.cEN(d,a2,a1,a3),y.dd)
x=A.t(o,o.$ti.i("S.E"))
s.push(A.av(new A.Q(B.a8,A.z(A.a([D.dGv,B.as,q,B.bx,A.pN(new A.qN(p,!1,a0,a0),A.z(x,B.m,B.i,B.j,0,B.l))],m),B.u,B.i,B.j,0,B.l),a0),a0,a0,a0,a0,a0))
return A.be(new A.co(A.z(s,B.u,B.i,B.j,0,B.l),1480,a0,a0),a0,B.n,B.aH,a0,a0,B.T)},
a00(d,e){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p
var $async$a00=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:p=e.b
if(p==null)p=0
u=e.w
t=u>0
s=t?u:0
r=e.ga7H()
q=t?u:0
if(q-e.gov()-e.gow()>0)q=65
else q=e.gow()>0?35:15
u=t?u:0
if(u-e.gov()-e.gow()>0)u="60+ Days"
else u=e.gow()>0?"31-60 Days":"1-30 Days"
x=2
return A.b(v.a14(d,F.fha(u,s,e.r,q,!0,null,null,null,e.f,null,r,0,p,e.c,"Form N4 / 10-Day Statutory Notice",e.e,e.a,e.d)),$async$a00)
case 2:return A.i(null,w)}})
return A.j($async$a00,w)},
a14(d,e){var x=0,w=A.k(y.H),v,u
var $async$a14=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:u=e.b
u=u>0?u:null
v=e.a
v=v>0?v:null
x=2
return A.b(A.a4N(d,e.y,e.at,null,null,null,e.w,u,e.c,e.e,v,e.d),$async$a14)
case 2:return A.i(null,w)}})
return A.j($async$a14,w)},
bsC(b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=A.af(b3,!0,y.d),a9=A.af(b3,!0,y.aK),b0=y.N,b1=J.b6(a6.CW,new C.cEi(),b0).dY(0),b2=A.t(b1,A.E(b1).c)
B.c.fN(b2)
b1=a6.f
x=a6.CW
if(!(b1==null)){b1=J.ap(x,new C.cEj(a6))
x=A.t(b1,b1.$ti.i("q.E"))}b1=J.bZ(x)
w=y.aa
v=A.dB(new A.eX(b1.bu(x,new C.cEk(),y.B),w),w.i("q.E"))
u=A.b0(a6.y,a6.z,1,0,0,0,0)
t=new A.Y(Date.now(),0,!1)
s=new C.cEA(a6)
r=a6.y===A.bp(t)&&a6.z===A.ci(t)
w=y.i
q=b1.b2(x,0,new C.cEs(r),w)
p=q*(a6.r/100)
o=J.ap(a9.e,new C.cEt(a6,s,x)).b2(0,0,new C.cEu(),w)
n=o*a6.w
m=J.ap(a8.b,new C.cEv(a6,s,v)).b2(0,0,new C.cEw(),w)
l=q-p-n-m-a6.x
k=A.r(b3).ax.a===B.bk
j=A.r(b3).ax
w=A.r(b3).ok.r
b1=y.p
w=A.a6(B.ao,A.a([A.z(A.a([A.c("Monthly Owner Packet & Distribution Statement Generator",a7,a7,a7,a7,w==null?a7:w.aR(B.K),a7,a7,a7),D.dVt],b1),B.u,B.i,B.j,0,B.l),A.aV(D.b0z,a7,D.djb,new C.cEx(a6,q,p,o,n,m,l,u),a7)],b1),B.a_,12,12)
i=a6.z
h=y.v
g=A.a([],h)
for(f=y.u,e=1;e<=12;++e)g.push(new A.U(e,A.c(A.bL("MMMM",a7).R(A.b0(2026,e,1,0,0,0,0)),a7,a7,a7,a7,a7,a7,a7,a7),B.S,a7,f))
d=y.s
g=A.aT(A.aS(B.LB,i,!0,!1,g,a7,new C.cEy(a6),a7,d),a7,150)
i=a6.y
h=A.a([],h)
for(a0=A.bp(t);a0>=A.bp(t)-5;--a0)h.push(new A.U(a0,A.c(""+a0,a7,a7,a7,a7,B.eD.fE(B.cT),a7,a7,a7),B.S,a7,f))
i=A.a([D.b8I,D.e3l,g,A.aT(A.aS(B.B0,i,!0,!1,h,a7,new C.cEz(a6),a7,d),a7,115),A.aK(D.b9b,a7,D.djv,new C.cEl(a6,t),a7)],b1)
if(!r)i.push(A.aJ(!1,D.dt3,a7,a7,!0,a7,a7,new C.cEm(a6,t),a7,a7))
i=A.av(new A.Q(B.h2,A.a6(B.N,i,B.a_,10,12),a7),a7,a7,a7,a7,a7)
h=B.c.m(b2,a6.f)?a6.f:a7
g=A.a([D.aNd],y.I)
f=A.B(b2)
B.c.q(g,new A.w(b2,f.i("U<m>(1)").a(new C.cEn()),f.i("w<1,U<m>>")))
b0=A.av(new A.Q(B.a8,A.z(A.a([D.dYj,B.bx,A.aS(D.bwG,h,!0,!1,g,a7,new C.cEo(a6),a7,b0),B.X,A.c("Property Management Fee: "+B.e.p(a6.r,1)+"%",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.ta(22,a7,15,4,a7,new C.cEp(a6),a6.r),A.c("In-House Maintenance Billable Rate: $"+B.e.p(a6.w,0)+"/hr",a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.ta(19,a7,120,25,a7,new C.cEq(a6),a6.w),A.c("Monthly CapEx Reserve Holdback: $"+B.e.p(a6.x,0),a7,a7,a7,a7,A.aD(a7),a7,a7,a7),A.ta(20,a7,1000,0,a7,new C.cEr(a6),a6.x)],b1),B.u,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)
g=a6.f
h=A.c("OWNER DISTRIBUTION STATEMENT \u2014 "+(g==null?"All properties":g),a7,a7,a7,a7,B.bR,a7,a7,a7)
g=A.bL("MMMM yyyy",a7).R(u)
f=r?"rent = est. collected this cycle":"rent = scheduled lease rent"
d=j.rx
g=A.c("Statement Period: "+g+" ("+f+")",a7,a7,a7,a7,A.O(a7,a7,d==null?j.k3:d,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,a7,!0,a7,a7,a7,a7,a7,a7,a7,a7),a7,a7,a7)
if(k){f=B.hf.h(0,y.f.i("aI.T").a(200))
f.toString}else{f=B.aw.h(0,y.e.i("aI.T").a(800))
f.toString}f=a6.a16("1. Gross Rent & Parking Collected",q,f)
d=B.e.p(a6.r,1)
a1=y.e
a2=a1.i("aI.T")
if(k){a2=B.aJ.h(0,a2.a(300))
a2.toString}else{a2=B.aJ.h(0,a2.a(700))
a2.toString}a2=a6.a16("2. Less: Management Fee ("+d+"%)",-p,a2)
d=B.e.p(o,1)
a3=B.e.p(a6.w,0)
a4=a1.i("aI.T")
if(k){a4=B.aJ.h(0,a4.a(300))
a4.toString}else{a4=B.aJ.h(0,a4.a(700))
a4.toString}a4=a6.a16("3. Less: Maintenance Tech Time ("+d+" hrs @ $"+a3+"/hr)",-n,a4)
d=a1.i("aI.T")
if(k){d=B.aJ.h(0,d.a(300))
d.toString}else{d=B.aJ.h(0,d.a(700))
d.toString}d=a6.a16("4. Less: Materials, Invoices & Vendor Expenses",-m,d)
a3=a6.x
a5=a1.i("aI.T")
if(k){a5=B.bM.h(0,a5.a(300))
a5.toString}else{a5=B.bM.h(0,a5.a(800))
a5.toString}a5=a6.a16("5. Less: Monthly CapEx Reserve Holdback",-a3,a5)
a1=a1.i("aI.T")
if(k){a1=B.cZ.h(0,a1.a(200))
a1.toString}else{a1=B.cZ.h(0,a1.a(900))
a1.toString}a1=A.a([b0,A.av(new A.Q(B.y,A.z(A.a([h,g,B.hr,f,a2,a4,d,a5,D.aIg,a6.aTH("NET OWNER DISTRIBUTION PAYOUT (EFT / Interac e-Transfer)",l,a1,!0)],b1),B.u,B.i,B.j,0,B.l),a7),a7,a7,a7,a7,a7)],b1)
b0=v.a!==0?v.gS(0):a7
h=a6.f
return A.be(new A.co(A.z(A.a([w,B.X,i,B.X,new A.b7(a1,860,16,12,B.M9,a7),B.cM,A.f49(a7,a7,a6.r,a7,b0,h,a7,a7,a7)],b1),B.u,B.i,B.j,0,B.l),1480,a7,a7),a7,B.n,B.aH,a7,a7,B.T)},
aTH(d,e,f,g){var x,w=null,v=e<0?"-$":"$",u=g?B.K:B.bT
u=A.a3(A.c(d,w,w,w,w,A.O(w,w,w,w,w,w,w,w,w,w,w,g?16:14,w,w,u,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),1)
x=B.e.p(Math.abs(e),2)
return new A.Q(B.f0,A.I(A.a([u,B.aZ,A.c(v+x,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,g?18:14,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.m,B.aR,B.j,0,w),w)},
a16(d,e,f){return this.aTH(d,e,f,!1)},
bAS(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.f
if(l==null)l="All properties"
x=A.bL("MMMM yyyy",m).R(j)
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
A.aN(m,m,!0,m,new C.cG7(n,"================================================================\nMONTHLY OWNER DISTRIBUTION PACKET\nProperty: "+l+"\nPeriod:   "+x+"\n================================================================\nGross Rent Collected:                      $"+w+"\nLess Property Management Fee ("+v+"%):     -$"+u+"\nLess Field Maintenance Labor ("+t+"h):      -$"+s+"\nLess Vendor & Material Receipts:          -$"+r+"\nLess CapEx Reserve Contribution:          -$"+q+"\n----------------------------------------------------------------\nNET OWNER PAYOUT (EFT / Interac e-Transfer): $"+p+"\n================================================================\n",j),o,m,!0,!0,y.z)},
bu8(d){var x,w,v,u,t=null,s=A.af(d,!0,y.w),r=A.af(d,!0,y.J),q=s==null
if(q)x=t
else{w=s.LL(r==null?t:r.gdj())
x=w}if(x==null)x="CA"
if(q)q=t
else q=s.hw(r==null?t:r.gdj())
v=q===!0
u=!v||x==="CA"||x==="BOTH"
q=A.r(d)
w=A.r(d)
return new A.fo(this.fx,new C.cFy(this,!v,v,u,w.ax,q.ax.a===B.bk,s),t,t,y.a4)},
Si(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Si=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.k1.AU(82,1400),$async$Si)
case 7:r=e
if(J.bE(r)){x=1
break}s.l(new C.cGn(s))
q=A.a([],y.Y)
l=J.ao(r),k=y.cM.i("eC.S"),j=s.id
case 8:if(!l.u()){x=9
break}p=l.gF(l)
x=10
return A.b(p.ih(),$async$Si)
case 10:o=e
i=k.a(o)
n="data:image/jpeg;base64,"+B.cs.ge9().bo(i)
i=p.b.length!==0?p.b:"receipt.jpg"
x=11
return A.b(j.cvT(n,"Tax Year "+s.fr+" Receipt ("+p.b+")","receipt",0,"Expense",i),$async$Si)
case 11:m=e
if(m!=null)J.aw(q,m)
x=8
break
case 9:if(s.c!=null)s.l(new C.cGo(s,q))
u=2
x=6
break
case 4:u=3
g=t.pop()
if(s.c!=null)s.l(new C.cGp(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$Si,w)},
buJ(b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=null,a7={},a8=A.r(b5).ax.a===B.bk,a9=A.r(b5).ax,b0=A.af(b5,!0,y.d),b1=A.af(b5,!0,y.ck),b2=y.s,b3=y.N,b4=A.C(b2,b3)
for(x=J.ao(b1.gaW());x.u();){w=x.gF(x)
v=w.a
if(v!=null)b4.k(0,v,w.Q)}u=C.fAT(b0.b,b4)
b4=J.b6(a5.CW,new C.cFH(),b3).dY(0)
t=A.t(b4,A.E(b4).c)
B.c.fN(t)
if(B.c.m(t,a5.k4))s=a5.k4
else s=t.length===0?a6:B.c.gS(t)
b4=J.ap(a5.CW,new C.cFI(s))
r=A.t(b4,b4.$ti.i("q.E"))
a7.a=null
for(b4=r.length,q=0;q<b4;++q){x=r[q].b
if((x==null?0:x)>0){a7.a=x
break}}if(a7.a==null&&s!=null)for(b4=J.ao(b1.gaW());b4.u();){x=b4.gF(b4)
if(x.Q===s){w=x.a
w=(w==null?0:w)>0}else w=!1
if(w){a7.a=x.a
break}}b4=y.i
p=B.c.b2(r,0,new C.cFJ(),b4)
o=B.c.b2(r,0,new C.cFU(),b2)
x=a5.ok
n=A.bo(x.a.a)
if(n==null)n=0
m=n*(a5.at/100)
l=B.e.am(n-m,0,1/0)
w=new C.cG2(a5,r,p,o)
v=A.B(r)
k=v.i("J<1>")
j=A.t(new A.J(r,v.i("y(1)").a(new C.cFW()),k),k.i("q.E"))
i=!1
if(j.length!==0)if(n>0){k=a7.a
k=k!=null&&k>0
i=k}k=A.B(u)
h=k.i("J<1>")
g=A.t(new A.J(u,k.i("y(1)").a(new C.cFX()),h),h.i("q.E"))
h=J.ap(a5.CW,new C.cFY())
f=A.t(h,h.$ti.i("q.E"))
h=y.p
e=A.a([],h)
if(f.length!==0){d=B.by.E(a8?0.16:0.12)
a0=y.e
a1=a0.i("aI.T")
if(a8){a1=B.bc.h(0,a1.a(300))
a1.toString}else{a1=B.bM.h(0,a1.a(900))
a1.toString}a1=A.X(D.b_K,a1,a6,30)
a2=f.length
a0=a0.i("aI.T")
if(a8){a0=B.bc.h(0,a0.a(200))
a0.toString}else{a0=B.bM.h(0,a0.a(900))
a0.toString}a0=A.c("Vacant Unit Utility Guard: "+a2+" Vacant Unit(s) Monitored for Silent Leaks / HVAC Waste",a6,a6,a6,a6,A.O(a6,a6,a0,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
a2=A.B(f)
a3=a2.i("w<1,m>")
e.push(A.av(A.br(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,a1,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("Vacant units ("+A.dG(new A.w(f,a2.i("m(1)").a(new C.cFZ()),a3),0,A.ev(3,"count",b2),a3.i("S.E")).Y(0,", ")+") are excluded from occupant headcount RUBS splits and flagged if daily water/electric draw exceeds vacant baseline ($1.50/day).",a6,a6,a6,a6,a6,a6,a6,a6),a6,a0,a6,a6,A.aK(B.qI,a6,D.e3S,new C.cG_(b5),a6),a6),a6,d,a6,B.bQ,a6))}b2=a5.ay.c
if(b2.length!==0){d=A.B(b2)
B.c.q(e,new A.w(b2,d.i("x(1)").a(new C.cG0(a9,a8,b5)),d.i("w<1,x>")))}if(g.length!==0){b2=a9.id
if(b2==null)b2=a9.fy
b2=b2.E(a8?0.3:0.45)
d=A.X(B.bI,a9.fy,a6,32)
a0=B.c.gS(g)
a1=B.c.gS(g)
a2=B.e.p(B.c.gS(g).gW2(),1)
a3=a9.k1
a0=A.c("Utility spike: "+a0.b+" "+a1.c+" is +"+a2+"% vs. recent average",a6,a6,a6,a6,A.O(a6,a6,a3==null?a9.go:a3,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,B.K,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)
e.push(A.av(A.br(!1,a6,a6,a6,!0,a6,a6,a6,!0,a6,a6,d,a6,a6,a6,a6,a6,a6,!1,a6,a6,a6,a6,a6,A.c("$"+B.e.p(B.c.gS(g).d,2)+" this month vs. $"+B.e.p(B.c.gS(g).e,2)+" average. Possible leak or equipment fault.",a6,a6,a6,a6,A.aD(a6),a6,a6,a6),a6,a0,a6,a6,A.bf(D.a0d,a6,D.dUQ,new C.cG1(b5),a6),a6),a6,b2,a6,B.dj,a6))}b2=a9.rx
b2=A.a([D.dqQ,A.c("Based on expenses categorised as utilities (current month vs. previous 3 months).",a6,a6,a6,a6,A.O(a6,a6,b2==null?a9.k3:b2,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6),B.bx],h)
if(u.length===0)b2.push(D.cRs)
B.c.q(b2,new A.w(u,k.i("x(1)").a(new C.cFK(a8)),k.i("w<1,x>")))
b2=A.av(new A.Q(B.a8,A.z(b2,B.u,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)
k=A.B(t)
d=k.i("w<1,U<m>>")
k=A.t(new A.w(t,k.i("U<m>(1)").a(new C.cFL()),d),d.i("S.E"))
k=A.aS(B.oC,s,!0,!1,k,a6,new C.cFM(a5),a6,b3)
d=A.aS(B.a2S,a5.as,!0,!1,D.ckl,a6,new C.cFN(a5),a6,b3)
x=A.a_(a6,B.v,!1,a6,!0,B.k,a6,A.a0(),x,a6,a6,a6,a6,a6,2,D.blM,B.n,!0,a6,!0,a6,!1,a6,B.C,a6,a6,a6,a6,B.ah,a6,a6,a6,1,a6,a6,!1,"\u2022",a6,new C.cFO(a5),a6,a6,a6,!1,a6,a6,!1,a6,!0,a6,B.y,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,a6,A.aD(a6),!0,B.p,a6,B.D,a6,a6,a6,a6)
b3=A.hs(a6,a6,a6,a6,!1,!1,D.cnY,new C.cFP(a5),a6,a6,a5.Q,b3)
b4=A.hs(a6,a6,a6,a6,!1,!1,D.coo,new C.cFQ(a5),a6,a6,a5.at,b4)
a0=A.bf(B.a1a,a6,D.dsB,!i?a6:new C.cFR(a7,a5,n,j,w,o,p,l,b5),a6)
a1=A.aK(B.AR,a6,D.dpb,j.length===0||n<=0?a6:new C.cFS(a5,j,w,l,n,b5),a6)
b3=A.a([D.dZj,B.H,A.a6(B.N,A.a([new A.aW(D.avp,k,a6),new A.aW(B.G_,d,a6),new A.aW(B.Sh,x,a6),b3,b4,a0,a1,A.aK(B.f3,a6,D.dnu,r.length===0?a6:new C.cFT(a7,a5,r,w,l,n,b5),a6)],h),B.a_,12,12)],h)
if(r.length!==0){b4=a7.a
b4=b4==null||b4<=0}else b4=!1
if(b4)B.c.q(b3,A.a([B.Q,A.c("Select a SQL-synced property with valid PropertyID and UnitIDs to commit RUBS splits to SQL Server.",a6,a6,a6,a6,A.O(a6,a6,a9.fy,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,a6,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6),a6,a6,a6)],h))
b3.push(B.bx)
if(n>0)b3.push(new A.Q(B.bD,A.c(a5.as+": Master $"+B.e.p(n,2)+" \u2212 Owner Common ("+B.e.p(a5.at,0)+"%): $"+B.e.p(m,2)+" = Tenant Allocable: $"+B.e.p(l,2),a6,a6,a6,a6,A.aD(A.O(a6,a6,a9.b,a6,a6,a6,a6,a6,a6,a6,a6,12.5,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),a6))
if(a5.ax!=null){b4=B.an.E(a8?0.2:0.1)
x=A.a2(8)
k=A.aZ(B.an.E(a8?0.5:0.35),1)
d=a5.ax
a0=d.r
a1=d.y
d=B.e.p(d.z,2)
a2=B.e.p(a5.ax.Q,2)
a3=B.e.p(a5.ax.as,2)
if(a8){a4=B.lL.h(0,y.f.i("aI.T").a(100))
a4.toString}else{a4=B.bm.h(0,y.e.i("aI.T").a(900))
a4.toString}B.c.q(b3,A.a([A.aa(a6,A.c("SQL Persisted RUBS Split ("+a0+" \u2022 "+a1+"): Master $"+d+" - Owner Common Area $"+a2+" = Allocable $"+a3,a6,a6,a6,a6,A.aD(A.O(a6,a6,a4,a6,a6,a6,a6,a6,a6,a6,a6,12,a6,a6,B.a4,a6,a6,!0,a6,a6,a6,a6,a6,a6,a6,a6)),a6,a6,a6),B.E,a6,a6,new A.ae(b4,a6,k,x,a6,a6,B.G),a6,a6,a6,B.bQ,B.b0,a6,a6,1/0)],h))}if(r.length===0)b3.push(D.dOk)
else B.c.q(b3,new A.w(r,v.i("x(1)").a(new C.cFV(w,l,n)),v.i("w<1,x>")))
e.push(new A.b7(A.a([b2,A.av(new A.Q(B.a8,A.z(b3,B.u,B.i,B.j,0,B.l),a6),a6,a6,a6,a6,a6)],h),960,16,12,B.c4Z,a6))
return A.be(new A.co(A.z(e,B.u,B.i,B.j,0,B.l),1480,a6,a6),a6,B.n,B.aH,a6,a6,B.T)},
bpV(d){var x=A.r(d),w=this.e
w===$&&A.n()
return new A.fo(w,new C.cE8(this,x.ax),null,null,y.bd)},
ati(d,e){var x,w,v=null,u=this.c
u.toString
x=A.r(u).ax
u=A.c(e,v,v,v,v,A.aD(B.bR),v,v,v)
w=x.rx
return A.z(A.a([u,A.c(d,v,v,v,v,A.O(v,v,w==null?x.k3:w,v,v,v,v,v,v,v,v,12,v,v,v,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],y.p),B.m,B.i,B.j,0,B.l)},
PI(d){switch(B.b.j(d)){case"5":return"Line 8521 (Advertising)"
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
ZA(c2){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1
var $async$ZA=A.f(function(c3,c4){if(c3===1)return A.h(c4,w)
for(;;)switch(x){case 0:c0=A.af(c2,!1,y.w)
c1=A.af(c2,!1,y.J)
if(c0==null)t=null
else t=c0.hw(c1==null?null:c1.gdj())
s=t!==!0
t=y.q
r=c2.G(t).f
q=""+u.fr
r.N(A.aL(null,null,null,null,null,B.k,null,A.c(s?"Building 5-File CRA Form T776 Audit Defense .ZIP Package for Tax Year "+q+"...":"Building 5-File CPA Audit Defense .ZIP Package for Tax Year "+q+"...",null,null,null,null,null,null,null,null),null,B.i9,null,null,null,null,null,null,null,null,null,null))
r=u.fr
x=3
return A.b(A.azJ("US",!0,u.w,null,null,r),$async$ZA)
case 3:p=c4
r=p==null
q=r?null:p.x
o=q==null?u.fy:q
if(o==null)o=new A.Gz(null,0,0,0,0,0,B.a9r,"","")
q=r?null:p.z
n=q==null?u.go:q
if(n==null)n=A.f3P(null,B.a9s,0,!0,B.rp,0,!0,!1,!1,0,100,0,B.a9t,!1,750,750,u.fr,0,0,0)
q=y.N
m=new A.OC(A.a([],y.bc),A.C(q,y.s))
l=new C.cG3(m)
if(s){k=y.T
j=A.a(["CRA T776 Line,Category Description,Transactions,AmountCAD"],k)
for(i=o.Q,h=i.length,g=0;g<i.length;i.length===h||(0,A.Z)(i),++g){f=i[g]
e=u.PI(f.b)
j.push('"'+e+'","'+A.bD(f.c,'"','""')+'",'+f.e+","+B.e.p(f.d,2))}d=B.c.Y(j,"\n")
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
a8=A.a2u(A.at(["jurisdiction","CA-CRA","form","T776","taxYear",a6,"certificateId",a7,"activeRentalOperationsHours",a3,"estimatedTravelHours",n.r,"totalLoggedHours",n.e,"totalMotorVehicleKilometres",A.eA(B.e.p(a0,1)),"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=A.a(["ID,Date,Property,Kilometres,AllowanceCAD,Purpose,RouteSummary"],k)
r=!r
if(r)for(a3=p.at,a6=a3.length,g=0;g<a3.length;a3.length===a6||(0,A.Z)(a3),++g){a9=a3[g]
a7=A.bL("yyyy-MM-dd",null).R(a9.b)
b0=A.bD(a9.d,'"','""')
b1=B.e.p(a9.e*1.60934,1)
b2=B.e.p(a9.f,2)
b3=A.bD(a9.r,'"','""')
q.push(""+a9.a+","+a7+',"'+b0+'",'+b1+","+b2+',"'+b3+'","'+A.bD(a9.w,'"','""')+'"')}k=A.a(["ExpenseID,Date,Property,Category,CRAT776Line,AmountCAD,HasReceiptPhoto,ReceiptUrl,Description"],k)
if(r)for(r=p.as,a3=r.length,g=0;g<r.length;r.length===a3||(0,A.Z)(r),++g){b4=r[g]
a6=A.bL("yyyy-MM-dd",null).R(b4.b)
a7=A.bD(b4.d,'"','""')
b0=B.e.p(b4.x,2)
b1=b4.z
if(b1==null)b1=""
k.push(""+b4.a+","+a6+',"'+a7+'","'+b4.e+'","'+b4.f+'",'+b0+","+b4.y+',"'+b1+'","'+A.bD(b4.w,'"','""')+'"')}l.$2("01_CRA_Form_T776_Summary_"+u.fr+".csv",d)
l.$2("02_CRA_T776_Audit_Defense_Binder_"+u.fr+".html",'<html><body style="font-family:sans-serif;padding:24px;"><h1>CRA Form T776 \u2014 Statement of Real Estate Rentals Audit Defense Binder ('+j+")</h1><p><strong>Certificate ID:</strong> "+i+"</p><p><strong>Gross Rental Income (Line 8299):</strong> $"+h+" CAD</p><p><strong>Total T776 Operating Expenses:</strong> $"+e+" CAD</p><p><strong>CCA Claim (Area A / Line 9936):</strong> $"+a1+" CAD</p><p><strong>Net Rental Income (Line 9946):</strong> $"+a2+" CAD</p><p><strong>Active Rental Management Hours:</strong> "+a4+" hrs \u2022 Motor Vehicle Log: "+a5+" km</p></body></html>")
l.$2("03_CRA_Active_Management_Hours_"+u.fr+".json",a8)
l.$2("04_CRA_Line_9281_Motor_Vehicle_Log_"+u.fr+".csv",B.c.Y(q,"\n"))
l.$2("05_CRA_T776_Receipt_Vault_Index_"+u.fr+".csv",B.c.Y(k,"\n"))}else{b5=o.as
if(!(b5.length!==0)){k=A.a(["IRS Line,Description,CRA T776 Line,Transactions,Amount"],y.T)
for(j=o.Q,i=j.length,g=0;g<j.length;j.length===i||(0,A.Z)(j),++g){f=j[g]
h=f.b
k.push('"Line '+h+'","'+f.c+'","'+u.PI(h)+'",'+f.e+","+B.e.p(f.d,2))}b5=B.c.Y(k,"\n")}k=!r
b6=k&&p.ax.length!==0?p.ax:"<html><body><h1>IRS Schedule E &amp; REPS Audit Defense Binder ("+u.fr+")</h1><p>Total Rents (Line 3): $"+B.e.p(o.e,2)+"</p><p>Total Deductible Expenses (Line 20): $"+B.e.p(o.f,2)+"</p><p>REPS 750-Hour Total: "+B.e.p(n.e,1)+" hrs</p></body></html>"
j=u.fr
r=r?null:p.c
if(r==null)r="CPA-"+j+"-AUDIT"
b7=A.a2u(A.at(["taxYear",j,"certificateId",r,"qualifiesAsRealEstateProfessional",n.at,"totalRealPropertyTradeHours",n.e,"totalRentalOperationsHours",n.f,"estimatedTravelHours",n.r,"totalGpsMiles",n.ay,"hoursByCategory",n.CW,"auditLogCount",n.cy.length],q,y.K),null,"  ")
q=y.T
r=A.a(["ID,Date,Property,Miles,DeductionUSD,Purpose,RouteSummary"],q)
if(k)for(j=p.at,i=j.length,g=0;g<j.length;j.length===i||(0,A.Z)(j),++g){a9=j[g]
h=A.bL("yyyy-MM-dd",null).R(a9.b)
e=A.bD(a9.d,'"','""')
a1=B.e.p(a9.e,1)
a2=B.e.p(a9.f,2)
a3=A.bD(a9.r,'"','""')
r.push(""+a9.a+","+h+',"'+e+'",'+a1+","+a2+',"'+a3+'","'+A.bD(a9.w,'"','""')+'"')}q=A.a(["ExpenseID,Date,Property,Category,ScheduleELine,Amount,HasReceiptPhoto,ReceiptUrl,Description"],q)
if(k)for(k=p.as,j=k.length,g=0;g<k.length;k.length===j||(0,A.Z)(k),++g){b4=k[g]
i=A.bL("yyyy-MM-dd",null).R(b4.b)
h=A.bD(b4.d,'"','""')
e=B.e.p(b4.x,2)
a1=b4.z
if(a1==null)a1=""
q.push(""+b4.a+","+i+',"'+h+'","'+b4.e+'","'+b4.f+'",'+e+","+b4.y+',"'+a1+'","'+A.bD(b4.w,'"','""')+'"')}l.$2("01_IRS_Schedule_E_Summary_"+u.fr+".csv",b5)
l.$2("02_IRS_Audit_Defense_Binder_"+u.fr+".html",b6)
l.$2("03_REPS_750Hr_Participation_"+u.fr+".json",b7)
l.$2("04_GPS_Mileage_Audit_Log_"+u.fr+".csv",B.c.Y(r,"\n"))
l.$2("05_Expense_Receipt_Vault_Index_"+u.fr+".csv",B.c.Y(q,"\n"))}b8=A.f6t().nt(m)
if(b8==null){x=1
break}r=""+u.fr
b9=s?"CRA_T776_Audit_Defense_Package_"+r+".zip":"CPA_Audit_Defense_Package_"+r+".zip"
r=new Uint8Array(A.kX(b8))
q=""+u.fr
x=4
return A.b(A.AP(r,b9,"application/zip",s?"CRA Form T776 Audit Defense Package ("+q+")":"IRS Schedule E & CPA Audit Defense Package ("+q+")",null),$async$ZA)
case 4:if(c2.e==null){x=1
break}t=c2.G(t).f
r=B.bm.h(0,y.e.i("aI.T").a(700))
r.toString
t.N(A.aL(null,null,null,r,null,B.k,null,A.c("Exported "+b9+" (5 audit files, "+B.e.p(b8.length/1024,1)+" KB)!",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$ZA,w)},
agS(d){return this.bPZ(d)},
bPZ(d){var x=0,w=A.k(y.H),v=this,u
var $async$agS=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u={}
u.a=u.b=!0
u.c=!1
u.d=null
x=2
return A.b(A.aN(null,null,!0,null,new C.cGm(u,v,d),d,null,!0,!0,y.H),$async$agS)
case 2:return A.i(null,w)}})
return A.j($async$agS,w)},
Pf(d,e,f){var x,w=null,v=this.c
v.toString
x=A.r(v).ax
v=x.rx
return new A.aW(D.avu,A.av(new A.Q(B.a8,A.z(A.a([A.c(d,w,w,w,w,A.O(w,w,v==null?x.k3:v,w,w,w,w,w,w,w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),B.aa,A.c(e,w,w,w,w,A.aD(A.O(w,w,f,w,w,w,w,w,w,w,w,20,w,w,B.K,w,w,!0,w,w,w,w,w,w,w,w)),w,w,w)],y.p),B.u,B.i,B.j,0,B.l),w),w,w,w,w,w),w)}}
C.YA.prototype={
a0(){return new C.ail(new C.bi5(new A.aq()),D.ahR)},
gah(){return null}}
C.ail.prototype={
a8(){this.ab()
this.HU()},
HU(){var x=0,w=A.k(y.H),v,u=this,t
var $async$HU=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u.l(new C.drq(u))
u.a.toString
x=3
return A.b(u.d.G_(null),$async$HU)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.drr(u,t))
case 1:return A.i(v,w)}})
return A.j($async$HU,w)},
a1x(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o
var $async$a1x=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u.l(new C.drF(u))
u.a.toString
x=3
return A.b(u.d.a7V(null),$async$a1x)
case 3:t=e
if(u.c==null){x=1
break}u.l(new C.drG(u))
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
r=B.bm.h(0,y.e.i("aI.T").a(800))
r.toString
s.N(A.aL(null,null,null,r,null,B.k,null,A.c("CRA Form T776 Line 8710: Posted "+A.e(q)+" deductible interest entry(ies) ($"+B.e.p(p,2)+" CAD; "+A.e(o)+" already posted this month).",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
x=6
return A.b(u.HU(),$async$a1x)
case 6:case 5:case 1:return A.i(v,w)}})
return A.j($async$a1x,w)},
I9(d){return this.bQe(d)},
bQd(){return this.I9(null)},
bQe(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$I9=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:h={}
x=3
return A.b(new A.hT(new A.aq()).jT(0),$async$I9)
case 3:g=f
if(u.c==null){x=1
break}t=d==null
s=t?null:d.c
if(s==null){u.a.toString
r=null}else r=s
if(r==null){s=J.ac(g)
r=s.gaS(g)?s.gS(g).a:null}h.a=r
if(r==null||r<=0){u.c.G(y.q).f.N(D.d6C)
x=1
break}s=t?null:d.e
if(s==null)s=""
q=$.as()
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
t=A.bY(t)
i=t==null?new A.Y(Date.now(),0,!1).aM(31536e9):t}else i=new A.Y(Date.now(),0,!1).aM(31536e9)
h.c=i
t=u.c
t.toString
x=6
return A.b(A.aN(null,null,!0,null,new C.drE(h,u,d,g,new A.G(new A.ar(s,B.R,B.O),q),new A.G(new A.ar(o,B.R,B.O),q),new A.G(new A.ar(n,B.R,B.O),q),new A.G(new A.ar(m,B.R,B.O),q),new A.G(new A.ar(l,B.R,B.O),q),new A.G(new A.ar(k,B.R,B.O),q),new A.G(new A.ar(p,B.R,B.O),q)),t,null,!0,!0,y.y),$async$I9)
case 6:x=f===!0?4:5
break
case 4:x=7
return A.b(u.HU(),$async$I9)
case 7:case 5:case 1:return A.i(v,w)}})
return A.j($async$I9,w)},
Ok(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$Ok=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=4
return A.b(A.aN(null,null,!0,null,new C.drp(d,e),u,null,!0,!0,y.y),$async$Ok)
case 4:x=g===!0&&v.c!=null?2:3
break
case 2:x=5
return A.b(v.d.a5o(d.a),$async$Ok)
case 5:x=6
return A.b(v.HU(),$async$Ok)
case 6:case 3:return A.i(null,w)}})
return A.j($async$Ok,w)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=A.mT(2,j,"$"),h=B.cZ.h(0,y.e.i("aI.T").a(700))
h.toString
x=y.p
h=A.I(A.a([A.X(B.qs,h,j,j),B.P,D.dAA],x),B.m,B.i,B.L,0,j)
w=A.a([],x)
if(k.e.x.length!==0){v=k.r
u=v?j:k.gbSg()
w.push(A.bf(B.a0F,j,A.c(v?"Posting...":"Post Month Line 8710 Interest",j,j,j,j,j,j,j,j),u,j))}w.push(A.aV(B.dm,j,D.dP7,new C.drH(k),j))
h=A.a([A.a6(B.ao,A.a([h,A.a6(B.N,w,B.U,8,8)],x),B.a_,8,12),B.Q],x)
if(k.f)h.push(D.cQZ)
else{w=k.e
if(w.x.length===0){x=A.r(d).ax
w=x.rx
h.push(A.c("No persisted mortgages or HELOCs yet. Add your property loans to split monthly P&I into non-deductible equity paydown vs. CRA Form T776 Line 8710 deductible interest and track renewal cliffs.",j,j,j,j,A.O(j,j,w==null?x.k3:w,j,j,j,j,j,j,j,j,13,j,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j))}else{w=A.bi(j,j,A.c("Total Debt: "+i.R(w.b)+" @ "+B.e.p(k.e.r,2)+"%",j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)
v=A.bi(j,j,A.c("Monthly P&I: "+i.R(k.e.c),j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)
u=A.r(d).ax
t=u.cy
if(t==null){t=u.CW
u=t==null?u.y:t}else u=t
t=i.R(k.e.f)
s=A.r(d).ax
r=s.db
if(r==null){r=s.cx
s=r==null?s.z:r}else s=r
s=A.a([A.a6(B.N,A.a([w,v,A.bi(j,u,A.c("CRA Line 8710 Deductible/mo: "+t,j,j,j,j,A.aD(A.O(j,j,s,j,j,j,j,j,j,j,j,j,j,j,B.a4,j,j,!0,j,j,j,j,j,j,j,j)),j,j,j),j,j,j,j,j,j,j),A.bi(j,j,A.c("Equity Paydown/mo: "+i.R(k.e.e),j,j,j,j,A.aD(j),j,j,j),j,j,j,j,j,j,j)],x),B.U,8,16),B.Q],x)
for(w=k.e.x,v=w.length,q=0;q<w.length;w.length===v||(0,A.Z)(w),++q){p=w[q]
u=p.id==="Urgent"
t=u?B.bI:B.XN
t=A.X(t,u?A.r(d).ax.fy:A.r(d).ax.b,j,j)
u=p.d
u=u.length!==0?u+" \u2022 ":""
r=i.R(p.x)
o=B.e.p(p.y,2)
u=A.c(u+p.e+" ("+p.r+") \u2014 "+r+" @ "+o+"%",j,j,j,j,B.aA.fE(B.cT),j,j,j)
r=i.R(p.db)
o=i.R(p.fx)
n=B.e.p(p.fr,0)
m=i.R(p.dy)
l=p.go
l=l!=null?" \u2022 Renews in "+A.e(l)+"d":""
s.push(new A.c1(t,u,A.c("P&I: "+r+"/mo \u2022 Line 8710 Interest: "+o+" ("+n+"% traced) \u2022 Principal: "+m+l,j,j,j,j,B.eD.fE(B.cT),j,j,j),A.I(A.a([A.ay(j,j,j,B.ep,j,j,new C.drI(k,p),j,j,j,"Edit Loan",j),A.ay(j,j,j,B.ed,j,j,new C.drJ(k,p,i),j,j,j,"Delete Loan",j)],x),B.m,B.i,B.L,0,j),j,!0,j,j,j,j,B.W,!0,j,j,j,!1,j,j,j,!1,j,j,j,j,j,j,j,j,!0,j,j))}B.c.q(h,s)}}return A.av(new A.Q(B.a8,A.z(h,B.u,B.i,B.j,0,B.l),j),j,j,j,N.V4,j)}}
var z=a.updateTypes(["ab(ab,jB)","y(jB)","b_<~>()","m(jB)","v(jB,jB)","v(w6,w6)","y(kt)","c1(kt)","dU(jB)","cu(jB)","v?(jB)","v(v,jB)","ab(jB)","y(w6)","c1(w6)","P<m,au>(jB)","c1(jB)","FJ(P<m,@>)","y(hu)"])
C.bmM.prototype={
$1(d){return y.G.a(d).Q},
$S:13}
C.bmN.prototype={
$1(d){return this.b90(y.G.a(d))},
b90(d){var x=0,w=A.k(y.W),v,u=2,t=[],s=this,r,q,p
var $async$$1=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.a.fd(d.a),$async$$1)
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
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$$1,w)},
$S:502}
C.bmO.prototype={
$2(d,e){var x,w=y.S
w.a(d)
w.a(e)
x=B.b.az(d.c,e.c)
return x!==0?x:B.b.az(d.d,e.d)},
$S:z+4}
C.bmL.prototype={
$1(d){return A.bp(d)*12+A.ci(d)},
$S:2350}
C.bmI.prototype={
$0(){return A.C(y.s,y.i)},
$S:2351}
C.bmJ.prototype={
$2(d,e){var x,w,v,u,t,s,r=this
A.a8(d)
y.A.a(e)
x=r.a
w=J.ac(e)
v=w.h(e,x)
if(v==null)return
w=w.gdf(e)
u=w.bW(w,new C.bmF(x)).bu(0,new C.bmG(),y.i).dG(0)
t=u.length===0?0:B.c.ix(u,new C.bmH())/u.length
s=r.b.h(0,d)
x=s.a
w=r.d.h(0,x)
if(w==null)w="Property "+x
B.c.n(r.c,new C.w6(x,w,s.b,v,t))},
$S:2352}
C.bmF.prototype={
$1(d){var x=y.n.a(d).a,w=this.a
return x<w&&x>=w-3},
$S:2353}
C.bmG.prototype={
$1(d){return y.n.a(d).b},
$S:2354}
C.bmH.prototype={
$2(d,e){return A.am(d)+A.am(e)},
$S:87}
C.bmK.prototype={
$2(d,e){var x=y.t
x.a(d)
return B.e.az(x.a(e).gW2(),d.gW2())},
$S:z+5}
C.f_c.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bO(new C.f_b(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:6}
C.f_b.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="\u2022"
y.r.a(d)
y.D.a(e)
x=A.r(d).ax
w=A.r(d).ax.a===B.bk
v=j.b
u=y.p
t=A.I(A.a([D.b2d,B.P,A.a3(A.c("Qu\xe9bec Relev\xe9 31 (RL-31) & TAL Rent-Fixing Worksheet ("+v+")",i,i,i,i,i,i,i,i),1)],u),B.m,B.i,B.j,0,i)
s=A.bw(d,B.b9,y.bN).w
r=x.d
if(r==null)r=x.b
r=A.a([A.aa(i,D.e47,B.E,i,i,new A.ae(r.E(w?0.25:0.45),i,i,A.a2(10),i,i,B.G),i,i,i,i,B.am,i,i,i),B.Q],u)
q=j.c
p=J.ac(q)
if(p.gap(q)){q=x.rx
r.push(new A.Q(B.f0,A.c("No occupied Qu\xe9bec (CA-QC) dwellings found for Dec 31, or connect CoreApi to export XML/PDF RL-31 slips.",i,i,i,i,A.O(i,i,q==null?x.k3:q,i,i,i,i,i,i,i,i,12.5,i,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i),i))}else for(q=p.gaj(q);q.u();){p=q.gF(q)
o=A.c(p.b+" \u2014 Dwelling #"+p.c,i,i,i,i,B.av,i,i,i)
n=A.c("Dec 31 Tenants: "+p.d+" \u2022 "+p.e,i,i,i,i,i,i,i,i)
r.push(new A.c1(B.vw,o,n,A.bi(i,i,A.c(p.f?"RL-31 Issued":"Ready",i,i,i,i,i,i,i,i),i,i,i,i,i,i,B.Z),i,!0,i,i,i,i,B.W,!0,i,i,i,!1,i,i,i,!1,i,i,i,i,i,i,i,i,!0,i,i))}r.push(B.bx)
r.push(D.dFC)
r.push(B.Q)
q=j.d
p=j.e
o=j.f
r.push(new A.b7(A.a([A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),q,i,i,i,i,i,2,D.bjU,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i),A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),p,i,i,i,i,i,2,D.blr,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.aO,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i),A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),o,i,i,i,i,i,2,D.boR,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i)],u),640,12,12,i,i))
r.push(B.V)
n=j.r
m=j.w
l=j.x
r.push(new A.b7(A.a([A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),n,i,i,i,i,i,2,D.boD,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i),A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),m,i,i,i,i,i,2,D.btU,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i),A.a_(i,B.v,!1,i,!0,B.k,i,A.a0(),l,i,i,i,i,i,2,D.bky,B.n,!0,i,!0,i,!1,i,B.C,i,i,i,i,B.ah,i,i,i,1,i,i,!1,h,i,i,i,i,i,!1,i,i,!1,i,!0,i,B.y,i,i,i,i,i,i,i,i,i,i,i,A.aD(i),!0,B.p,i,B.D,i,i,i,i)],u),640,12,12,i,i))
r.push(B.V)
k=j.a
r.push(new A.dz(B.cB,i,i,A.bf(D.beF,i,D.dTO,new C.f_8(k,q,d,j.y,o,n,m,l,p,e),i),i))
if(k.a!=null){q=B.an.E(w?0.2:0.1)
p=A.a2(10)
o=A.aZ(B.an,1)
n=j.z
n=A.c("TAL Recommended Rent: "+n.R(k.a.c)+"/mo (+"+n.R(k.a.b)+"/mo \u2022 +"+B.e.p(k.a.d,2)+"%)",i,i,i,i,A.aD(B.cr),i,i,i)
m=k.a
B.c.q(r,A.a([B.H,A.aa(i,A.z(A.a([n,B.as,A.c(m.e+" Tenant response window: "+m.f+" days.",i,i,i,i,B.b2,i,i,i)],u),B.u,B.i,B.j,0,B.l),B.E,i,i,new A.ae(q,i,o,p,i,i,B.G),i,i,i,i,B.be,i,i,i)],u))}r=A.be(A.z(r,B.a9,B.i,B.L,0,B.l),i,B.n,i,i,i,B.T)
u=A.a([],u)
if(k.a!=null)u.push(A.aK(B.f3,i,D.dGq,new C.f_9(k,v,j.z,d),i))
u.push(A.bM(B.bA,new C.f_a(d),i))
return A.aR(u,i,new A.aW(new A.b9(0,720,0,s.a.b*0.82),r,i),i,i,i,i,t,i)},
$S:7}
C.f_8.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:n=A.bo(u.b.a.a)
if(n==null)n=0
if(n<=0){u.c.G(y.q).f.N(D.d6q)
x=1
break}t=A.bo(u.e.a.a)
if(t==null)t=0
s=A.bo(u.f.a.a)
if(s==null)s=0
r=A.bo(u.r.a.a)
if(r==null)r=0
q=A.bo(u.w.a.a)
if(q==null)q=0
p=A.aG(B.b.j(u.x.a.a),null)
if(p==null)p=1
x=3
return A.b(u.d.a62(n,r,q,t,s,p),$async$$0)
case 3:o=e
if(u.c.e!=null)u.y.$1(new C.f_7(u.a,o))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.f_7.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.f_9.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u,t,s,r
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=""+v.b
t=v.c
s=v.a
r="AVIS DE MODIFICATION DU BAIL (Art. 1942 C.c.Q.)\nTax Year: "+u+"\nCurrent Rent: "+t.R(s.a.a)+"\nProposed New Monthly Rent: "+t.R(s.a.c)+" (+"+B.e.p(s.a.d,2)+"%)\n"+s.a.e
x=2
return A.b(A.cP(new A.cM(r)),$async$$0)
case 2:x=3
return A.b(A.fK(r,"Quebec_TAL_Art1942_Notice_"+u+".txt","text/plain;charset=utf-8","Qu\xe9bec TAL Art. 1942 C.c.Q. Lease Modification Notice ("+u+")",null),$async$$0)
case 3:u=v.d
if(u.e!=null)u.G(y.q).f.N(D.d4T)
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.f_a.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cG8.prototype={
$0(){var x=this.a
x.dx=!0
x.dy=null},
$S:0}
C.cG9.prototype={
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
C.cGa.prototype={
$0(){var x=this.a
x.dy=J.o(this.b)
x.dx=!1},
$S:0}
C.cGq.prototype={
$0(){return A.an(this.a).U(0,"/payments/new",null)},
$S:0}
C.cEH.prototype={
$2(d,e){return A.am(d)+y.S.a(e).f},
$S:z+0}
C.cEI.prototype={
$2(d,e){return A.am(d)+y.S.a(e).r},
$S:z+0}
C.cEJ.prototype={
$2(d,e){return A.am(d)+y.S.a(e).ga7H()},
$S:z+0}
C.cEO.prototype={
$2(d,e){var x
A.am(d)
x=y.S.a(e).w
return d+(x>0?x:0)},
$S:z+0}
C.cEP.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.a4N(v.a,u.y,u.Q,null,u.at,u.f,u.w,u.b,u.c,u.r,u.a,u.d),$async$$0)
case 2:return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cEQ.prototype={
$1(d){var x=this.a
return x.l(new C.cEG(x))},
$S:3}
C.cEG.prototype={
$0(){return this.a.db="All"},
$S:0}
C.cER.prototype={
$1(d){var x,w,v=null
y.U.a(d)
x=d.a
w=this.a
return A.cH(v,v,A.c(x+": $"+B.e.p(d.b,0),v,v,v,v,A.aD(v),v,v,v),v,new C.cEF(w,d),w.db===x,v,v,v)},
$S:884}
C.cEF.prototype={
$1(d){var x=this.a
return x.l(new C.cEB(x,this.b))},
$S:3}
C.cEB.prototype={
$0(){return this.a.db=this.b.a},
$S:0}
C.cES.prototype={
$1(d){return y.E.a(d).ax===this.a.db},
$S:z+6}
C.cET.prototype={
$1(d){var x,w,v,u,t,s,r,q=this,p=null
y.E.a(d)
x=d.y
w=x>0
v=w?B.bI:B.d9
if(w){u=y.e.i("aI.T")
if(q.b){u=B.aJ.h(0,u.a(300))
u.toString}else{u=B.aJ.h(0,u.a(700))
u.toString}}else if(q.b){u=B.hf.h(0,y.f.i("aI.T").a(200))
u.toString}else{u=B.aw.h(0,y.e.i("aI.T").a(700))
u.toString}u=A.X(v,u,p,p)
v=A.c(d.c+" \u2022 "+d.d+" \u2014 "+d.e,p,p,p,p,B.aA,p,p,p)
x=B.e.p(x,2)
t=d.ay
s=t.length===0
r=s?"None":t
r=A.c("Balance: $"+x+" \u2022 "+d.at+"d past due \u2022 Recommended: "+r,p,p,p,p,A.aD(p),p,p,p)
if(w)x=A.bf(B.jB,p,A.c(!s?t:"Serve Statutory Notice",p,p,p,p,p,p,p,p),new C.cEE(q.a,q.c,d),p)
else x=p
return A.br(!1,B.W,!0,p,!0,p,p,p,!0,p,p,u,p,p,p,p,p,p,!1,p,p,p,p,p,r,p,v,p,p,x,p)},
$S:z+7}
C.cEE.prototype={
$0(){return this.a.a14(this.b,this.c)},
$S:0}
C.cEU.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null
y.S.a(d)
x=d.w
w=x>0
v=(w?x:0)>0
if(v){u=h.b
t=u.id
u=t==null?u.fy:t
u=new A.cY(u.E(h.c?0.22:0.28),y.x)}else u=g
t=A.cn(A.c(d.c+" \u2022 "+d.d,g,g,g,g,B.av,g,g,g),g)
s=A.cn(A.c(d.e,g,g,g,g,g,g,g,g),g)
r=A.cn(A.c("$"+B.e.p(d.f,0),g,g,g,g,A.aD(g),g,g,g),g)
q=A.cn(A.c("$"+B.e.p(d.r,0),g,g,g,g,A.aD(g),g,g,g),g)
p=B.e.p(d.gb5T(),0)
o=h.c
n=y.e
m=n.i("aI.T")
if(o){m=B.bM.h(0,m.a(300))
m.toString}else{m=B.bM.h(0,m.a(800))
m.toString}m=A.cn(A.c("-$"+p,g,g,g,g,A.aD(A.O(g,g,m,g,g,g,g,g,g,g,g,g,g,g,g,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.ga7H(),0)
if(o){l=B.hf.h(0,y.f.i("aI.T").a(200))
l.toString}else{l=B.aw.h(0,n.i("aI.T").a(800))
l.toString}l=A.cn(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,l,g,g,g,g,g,g,g,g,g,g,g,B.a4,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
p=B.e.p(d.gov(),0)
if(d.gov()>0){k=n.i("aI.T")
if(o){k=B.bM.h(0,k.a(300))
k.toString}else{k=B.bM.h(0,k.a(900))
k.toString}}else{k=h.b
j=k.rx
k=j==null?k.k3:j}p=A.cn(A.c("$"+p,g,g,g,g,A.aD(A.O(g,g,k,g,g,g,g,g,g,g,g,g,g,g,d.gov()>0?B.K:B.bb,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
k=B.e.p(d.gow(),0)
if(d.gow()>0){j=n.i("aI.T")
if(o){j=B.aJ.h(0,j.a(300))
j.toString}else{j=B.aJ.h(0,j.a(700))
j.toString}}else{j=h.b
i=j.rx
j=i==null?j.k3:i}k=A.cn(A.c("$"+k,g,g,g,g,A.aD(A.O(g,g,j,g,g,g,g,g,g,g,g,g,g,g,d.gow()>0?B.K:B.bb,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
j=w?x:0
j=B.e.p(j-d.gov()-d.gow(),0)
i=w?x:0
if(i-d.gov()-d.gow()>0){n=n.i("aI.T")
if(o){o=B.aJ.h(0,n.a(200))
o.toString}else{o=B.aJ.h(0,n.a(900))
o.toString}}else{o=h.b
n=o.rx
o=n==null?o.k3:n}x=w?x:0
w=A.cn(A.c("$"+j,g,g,g,g,A.aD(A.O(g,g,o,g,g,g,g,g,g,g,g,g,g,g,x-d.gov()-d.gow()>0?B.K:B.bb,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
return A.mJ(A.a([t,s,r,q,m,l,p,k,w,A.cn(v?A.bf(B.jB,g,D.aqQ,new C.cED(h.a,h.d,d),g):D.aAJ,g)],y.F),u,g,!1)},
$S:z+8}
C.cED.prototype={
$0(){return this.a.a00(this.b,this.c)},
$S:0}
C.cEV.prototype={
$2(d,e){return A.am(d)+y.S.a(e).gb5T()},
$S:z+0}
C.cEK.prototype={
$2(d,e){return A.am(d)+y.S.a(e).gov()},
$S:z+0}
C.cEL.prototype={
$2(d,e){return A.am(d)+y.S.a(e).gow()},
$S:z+0}
C.cEM.prototype={
$2(d,e){var x
A.am(d)
y.S.a(e)
x=e.w
x=x>0?x:0
return d+(x-e.gov()-e.gow())},
$S:z+0}
C.cEN.prototype={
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
s=A.a([A.I(A.a([A.a3(A.c(d.c+" \u2022 "+d.d,o,o,o,o,B.av,o,o,o),1),A.c("$"+B.e.p(d.r,0)+" / mo",o,o,o,o,A.aD(B.av),o,o,o)],t),B.m,B.aR,B.j,0,o),B.as,A.c("Tenant: "+d.e+" \u2022 Paid: $"+B.e.p(d.ga7H(),0),o,o,o,o,A.aD(B.b2),o,o,o)],t)
if(v){r=B.e.p(d.gov(),0)
q=B.e.p(d.gow(),0)
x=w?x:0
B.c.q(s,A.a([B.aa,A.c("Arrears: 0\u201330d $"+r+" \u2022 31\u201360d $"+q+" \u2022 60+d $"+B.e.p(x-d.gov()-d.gow(),0),o,o,o,o,A.aD(A.O(o,o,p.b.fy,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o),B.Q,A.bf(B.jB,o,D.aqQ,new C.cEC(p.a,p.d,d),o)],t))}return A.av(new A.Q(B.am,A.z(s,B.u,B.i,B.j,0,B.l),o),o,u,o,B.ca,o)},
$S:z+9}
C.cEC.prototype={
$0(){return this.a.a00(this.b,this.c)},
$S:0}
C.cEi.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cEj.prototype={
$1(d){return y.S.a(d).c===this.a.f},
$S:z+1}
C.cEk.prototype={
$1(d){return y.S.a(d).b},
$S:z+10}
C.cEA.prototype={
$1(d){var x=this.a
return d.gaU()===x.y&&d.gb3()===x.z},
$S:2356}
C.cEs.prototype={
$2(d,e){A.am(d)
y.S.a(e)
return d+(this.a?e.ga7H():e.r)},
$S:z+0}
C.cEt.prototype={
$1(d){var x
y.o.a(d)
if(this.b.$1(d.x))x=this.a.f==null||J.cB(this.c,new C.cEh(d))
else x=!1
return x},
$S:17}
C.cEh.prototype={
$1(d){return y.S.a(d).c===this.a.r},
$S:z+1}
C.cEu.prototype={
$2(d,e){A.am(d)
y.o.a(e)
return d+B.t.ar(e.y.bn(e.x).a,6e7)/60},
$S:85}
C.cEv.prototype={
$1(d){var x
y._.a(d)
if(this.b.$1(d.x))x=this.a.f==null||this.c.m(0,d.b)
else x=!1
return x},
$S:41}
C.cEw.prototype={
$2(d,e){return A.am(d)+y._.a(e).r},
$S:147}
C.cEx.prototype={
$0(){var x=this
return x.a.bAS(x.b,x.e,x.d,x.f,x.c,x.r,x.w)},
$S:0}
C.cEy.prototype={
$1(d){var x
A.ad(d)
if(d!=null){x=this.a
x.l(new C.cEg(x,d))}},
$S:4}
C.cEg.prototype={
$0(){return this.a.z=this.b},
$S:0}
C.cEz.prototype={
$1(d){var x
A.ad(d)
if(d!=null){x=this.a
x.l(new C.cEf(x,d))}},
$S:4}
C.cEf.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cEl.prototype={
$0(){var x=this.b,w=this.a
w.l(new C.cEe(w,A.b0(A.bp(x),A.ci(x)-1,1,0,0,0,0)))},
$S:0}
C.cEe.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bp(w)
x.z=A.ci(w)},
$S:0}
C.cEm.prototype={
$0(){var x=this.a
x.l(new C.cEd(x,this.b))},
$S:0}
C.cEd.prototype={
$0(){var x=this.a,w=this.b
x.y=A.bp(w)
x.z=A.ci(w)},
$S:0}
C.cEn.prototype={
$1(d){var x=null
A.a8(d)
return A.bh(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cEo.prototype={
$1(d){var x=this.a
x.l(new C.cEc(x,A.N(d)))},
$S:9}
C.cEc.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cEp.prototype={
$1(d){var x=this.a
return x.l(new C.cEb(x,A.am(d)))},
$S:64}
C.cEb.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cEq.prototype={
$1(d){var x=this.a
return x.l(new C.cEa(x,A.am(d)))},
$S:64}
C.cEa.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cEr.prototype={
$1(d){var x=this.a
return x.l(new C.cE9(x,A.am(d)))},
$S:64}
C.cE9.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cG7.prototype={
$1(d){var x,w,v=null
y.r.a(d)
x=this.b
w=A.hc(x,v,L.Qg)
return A.aR(A.a([A.aJ(!1,B.bA,v,v,!0,v,v,new C.cG4(d),v,v),A.aK(B.jC,v,D.e3t,new C.cG5(this.c,x),v),A.aV(B.qU,v,D.e1Y,new C.cG6(this.a,x,d),v)],y.p),v,new A.aW(B.nB,w,v),v,v,v,v,D.dXq,v)},
$S:11}
C.cG4.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cG5.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.fK(v.b,"Owner_Distribution_Statement_"+A.bL("yyyy_MM",null).R(u)+".txt","text/plain;charset=utf-8","Owner Distribution Statement ("+A.bL("MMMM yyyy",null).R(u)+")",null),$async$$0)
case 2:return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cG6.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:x=3
return A.b(A.cP(new A.cM(u.b)),$async$$0)
case 3:t=u.c
if(t.e==null||u.a.c==null){x=1
break}A.T(t,!1).M(null,y.X)
u.a.c.G(y.q).f.N(D.d6Y)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFy.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="Total Capitalized Cost Basis: $",a0="CRA Form T776 (Statement of Real Estate Rentals) Line-by-Line Tax Matrix ("
y.cj.a(a2)
x=a2.b
w=f.b
v=e
if(w){if(!(x==null)){v=x.ax
v=v.gdf(v)
v=v.dG(v)}u=v}else{if(!(x==null)){v=x.at
v=v.gdf(v)
v=v.dG(v)}u=v}if(u==null)u=A.a([],y.cW)
B.c.b9(u,new C.cFc())
t=B.c.b2(u,0,new C.cFd(),y.i)
if(w)v="CRA Form T776 Tax Bundler"
else v=f.c&&!f.d?"IRS Schedule E Tax Bundler":"CRA Form T776 & Schedule E Tax Bundler"
s=A.r(a1).ok.r
v=A.c(v,e,e,e,e,s==null?e:s.aR(B.K),e,e,e)
s=f.a
r=s.fr
q=A.a([],y.v)
for(p=A.bp(new A.Y(Date.now(),0,!1)),o=y.u;p>=A.bp(new A.Y(Date.now(),0,!1))-5;--p)q.push(new A.U(p,A.c("Tax year "+p,e,e,e,e,B.eD.fE(B.cT),e,e,e),B.S,e,o))
o=f.c
r=A.hs(e,e,e,e,!1,!1,q,new C.cFe(s,o),e,e,r,y.s)
q=A.aK(D.b3W,e,D.dQz,new C.cFp(a1),e)
n=u.length===0&&s.fy==null?e:new C.cFr(s,o,u,a1)
m=!o
l=y.p
n=A.a([v,r,q,A.aV(B.K4,e,A.c(m?"Export T776 CSV":"Export CPA CSV",e,e,e,e,e,e,e,e),n,e)],l)
if(s.fy!=null||u.length!==0)n.push(A.aK(D.b7_,e,A.c(m?"Export T776 JSON":"Export CPA JSON",e,e,e,e,e,e,e,e),new C.cFs(s,o,x,t,u,a1),e))
n.push(A.aV(D.bey,e,D.dOq,new C.cFt(s,a1),e))
n.push(A.bf(B.AM,e,A.c(w?"CRA Audit Defense Dossier":"IRS Audit Defense Dossier",e,e,e,e,e,e,e,e),new C.cFu(s,w,a1),e))
n.push(A.bf(B.v5,e,D.dHF,new C.cFv(s,a1),e))
n.push(A.bf(D.bbG,e,A.c(w?"CapEx & CRA CCA Wizard":"CapEx & Depreciation Wizard ($2,500 Safe Harbor)",e,e,e,e,e,e,e,e),new C.cFw(s,a1),e))
v=s.k3
r=v?e:s.gc3Q()
q=v?B.cq:B.vi
n.push(A.bf(q,e,A.c(v?"Uploading Receipt...":"Attach Receipt Photo ("+J.aj(s.k2)+")",e,e,e,e,e,e,e,e),r,e))
v=f.d
if(v)B.c.q(n,A.a([A.aK(D.ba3,e,D.dvx,new C.cFx(a1),e),A.aK(D.b1p,e,D.dzC,new C.cFf(a1),e),A.aK(D.b3I,e,A.c("Tax-Year Lock ("+s.fr+")",e,e,e,e,e,e,e,e),new C.cFg(s,a1),e),A.aK(B.qZ,e,D.dxa,new C.cFh(s,a1),e)],l))
r=A.a6(B.N,n,B.a_,12,12)
q=f.e
n=q.d
if(n==null)n=q.b
k=f.f
n=n.E(k?0.25:0.45)
j=A.X(B.z7,q.b,e,28)
i=s.ch
h=i.a
h=A.c(w?"CRA Capital Cost Allowance (CCA) Asset Schedule ("+h+")":"MACRS / CRA CCA Asset Depreciation Schedule ("+h+")",e,e,e,e,B.cr,e,e,e)
i=i.c
i=w?d+B.e.p(i,2)+" \u2022 Current Year CCA Deduction (T776 Line 9936): $"+B.e.p(s.ch.d,2)+" ("+s.ch.f.length+" assets)":d+B.e.p(i,2)+" \u2022 Current Year Deduction (Line 18 / 9936): $"+B.e.p(s.ch.d,2)+" \u2022 IRS Sec. 1.263(a)-1(f) De Minimis Safe Harbor (<= $2,500): $"+B.e.p(s.ch.e,2)+" ("+s.ch.f.length+" assets)"
n=A.a([r,B.X,A.av(A.br(!1,e,e,e,!0,e,e,e,!0,e,e,j,e,e,e,e,e,e,!1,e,e,e,e,e,A.c(i,e,e,e,e,A.aD(B.b2),e,e,e),e,h,e,e,A.aK(B.a_5,e,D.dC4,new C.cFi(s,a1),e),e),e,n,e,e,e),B.X],l)
r=s.fy
if(r!=null&&r.Q.length!==0){if(w)j=a0+s.fr+")"
else{j=o&&!v
i=""+s.fr
j=j?"IRS Form 1040 Schedule E Line-by-Line Tax Matrix ("+i+")":"IRS Form 1040 Schedule E & CRA Form T776 Line-by-Line Tax Matrix ("+i+")"}j=A.c(j,e,e,e,e,B.bW,e,e,e)
i=w?"Gross Rents":"Line 3 Rents"
r=A.bi(e,e,A.c(i+": $"+B.e.p(r.e,2),e,e,e,e,A.aD(B.ba),e,e,e),e,e,e,e,e,e,e)
i=w?"Total T776 Expenses":"Line 20 Expenses"
i=A.bi(e,e,A.c(i+": $"+B.e.p(s.fy.f,2),e,e,e,e,A.aD(B.ba),e,e,e),e,e,e,e,e,e,e)
if(s.fy.w>=0)h=B.an.E(k?0.25:0.14)
else h=B.bV.E(k?0.25:0.14)
g=w?"Net Rental Income (Line 9946)":"Net Schedule E"
g=A.a6(B.ao,A.a([j,A.a6(B.N,A.a([r,i,A.bi(e,h,A.c(g+": $"+B.e.p(s.fy.w,2),e,e,e,e,A.aD(B.lV),e,e,e),e,e,e,e,e,e,e)],l),B.U,6,8)],l),B.a_,8,12)
h=A.a([],y.C)
if(o)h.push(D.aH9)
h.push(A.f2M(A.c(w?"Expense Category Description":"Schedule E Category Description",e,e,e,e,e,e,e,e),!1))
if(v)h.push(D.U7)
h.push(D.aHG)
h.push(D.aHc)
r=s.fy.Q
j=A.B(r)
i=j.i("w<1,dU>")
r=A.t(new A.w(r,j.i("dU(1)").a(new C.cFj(s,o,v,w)),i),i.i("S.E"))
r=A.nX(e,h,42,36,e,38,r,!0)
j=s.fy.Q
i=A.B(j)
h=i.i("w<1,c1>")
j=A.t(new A.w(j,i.i("c1(1)").a(new C.cFk(s,v,o)),h),h.i("S.E"))
B.c.q(n,A.a([A.av(new A.Q(B.a8,A.z(A.a([g,B.V,A.pN(new A.qN(r,!1,e,e),A.z(j,B.m,B.i,B.j,0,B.l))],l),B.u,B.i,B.j,0,B.l),e),e,e,e,e,e),B.X],l))}else if(w&&x!=null&&u.length!==0){r=A.c(a0+s.fr+")",e,e,e,e,B.bW,e,e,e)
j=x.e
i=A.bi(e,e,A.c("Gross Rents (Line 8299): $"+B.e.p(j,2),e,e,e,e,A.aD(B.ba),e,e,e),e,e,e,e,e,e,e)
h=A.bi(e,e,A.c("Total T776 Expenses: $"+B.e.p(t,2),e,e,e,e,A.aD(B.ba),e,e,e),e,e,e,e,e,e,e)
j-=t
if(j>=0)g=B.an.E(k?0.25:0.14)
else g=B.bV.E(k?0.25:0.14)
j=A.a6(B.ao,A.a([r,A.a6(B.N,A.a([i,h,A.bi(e,g,A.c("Net Rental Income (Line 9946): $"+B.e.p(j,2),e,e,e,e,A.aD(B.lV),e,e,e),e,e,e,e,e,e,e)],l),B.U,6,8)],l),B.a_,8,12)
g=A.B(u)
h=g.i("w<1,dU>")
r=A.t(new A.w(u,g.i("dU(1)").a(new C.cFl()),h),h.i("S.E"))
r=A.nX(e,D.clr,42,36,e,38,r,!0)
i=g.i("w<1,c1>")
i=A.t(new A.w(u,g.i("c1(1)").a(new C.cFm()),i),i.i("S.E"))
B.c.q(n,A.a([A.av(new A.Q(B.a8,A.z(A.a([j,B.V,A.pN(new A.qN(r,!1,e,e),A.z(i,B.m,B.i,B.j,0,B.l))],l),B.u,B.i,B.j,0,B.l),e),e,e,e,e,e),B.X],l))}if(m)B.c.q(n,A.a([new A.el(new C.cFn(s,q),e),B.X],l))
if(o&&s.go!=null){r=s.go
m=A.c("IRS 750-Hour Real Estate Professional (REP) & Material Participation Tracker ("+r.a+")",e,e,e,e,B.bW,e,e,e)
if(r.at)r=B.an.E(k?0.25:0.14)
else r=B.by.E(k?0.25:0.18)
j=s.go
j=j.at?"750-Hr REP Qualified":B.e.p(j.e,1)+" / 750.0 hrs ("+B.e.p(s.go.y,1)+"%)"
j=A.a6(B.ao,A.a([m,A.bi(e,r,A.c(j,e,e,e,e,A.aD(B.dp),e,e,e),e,e,e,e,e,e,e)],l),B.U,8,12)
r=B.e.am(s.go.e/750,0,1)
B.c.q(n,A.a([A.av(new A.Q(B.a8,A.z(A.a([j,B.Q,A.mm(e,A.a2(4),e,8,r),B.Q,A.c("Rental Operations: "+B.e.p(s.go.f,1)+"h \u2022 Travel ("+B.e.p(s.go.ay,0)+" mi): "+B.e.p(s.go.r,1)+"h \u2022 50%+ Personal Services Test: "+B.e.p(s.go.x,1)+"% \u2022 Linked Work Orders: "+s.go.ch,e,e,e,e,A.aD(B.b2),e,e,e)],l),B.u,B.i,B.j,0,B.l),e),e,e,e,e,e),B.X],l))}if(v)r=x!=null||s.fy!=null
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
B.c.q(n,A.a([A.av(new A.Q(B.a8,A.fbz(j,i,m,s.ch.d,r),e),e,e,e,e,e),B.X],l))}r=f.r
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
B.c.q(n,A.a([new A.a6z(v,m,j,r,o==null?B.rp:o,e),B.X],l))}if(a2.a!==B.yk)n.push(B.bY)
else if(x==null)n.push(D.azw)
else if(u.length===0)n.push(A.av(A.br(!1,e,e,e,!0,e,e,e,!0,e,e,I.Am,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,A.c("No deductible expenses, supplies or mileage recorded for "+s.fr+".",e,e,e,e,e,e,e,e),e,e,e,e),e,e,e,e,e))
else{v=A.B(u)
v=A.t(new A.w(u,v.i("x(1)").a(new C.cFo()),v.i("w<1,x>")),y.l)
v.push(B.aY)
r=x.y
r=A.c(w?"Total CRA Form T776 Deductible ("+B.e.p(r*1.60934,1)+" km Line 9281 included)":"Total deductible ("+B.e.p(r,1)+" mi @ $"+B.e.p(x.d,2)+"/mi included)",e,e,e,e,B.av,e,e,e)
o=B.e.p(t,2)
if(k){w=B.hf.h(0,y.f.i("aI.T").a(200))
w.toString}else{w=B.aw.h(0,y.e.i("aI.T").a(800))
w.toString}v.push(A.br(!1,e,e,e,!0,e,e,e,!0,e,e,e,e,e,e,e,e,e,!1,e,e,e,e,e,e,e,r,e,e,A.c("$"+o,e,e,e,e,A.aD(A.O(e,e,w,e,e,e,e,e,e,e,e,18,e,e,B.K,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e))
n.push(A.av(new A.Q(B.a8,A.z(v,B.m,B.i,B.j,0,B.l),e),e,e,e,e,e))}if(J.bP(s.k2)){w=A.c("Synced Expense Receipt Vault ("+J.aj(s.k2)+" in CoreApi /api/Media)",e,e,e,e,B.bW,e,e,e)
v=J.jT(s.k2,8)
r=v.$ti
o=r.i("w<S.E,dk>")
v=A.t(new A.w(v,r.i("dk(S.E)").a(new C.cFq(s,a1,q)),o),o.i("S.E"))
B.c.q(n,A.a([B.X,A.av(new A.Q(B.a8,A.z(A.a([w,B.H,A.a6(B.N,v,B.U,12,12)],l),B.u,B.i,B.j,0,B.l),e),e,e,e,e,e)],l))}return A.be(new A.co(A.z(n,B.u,B.i,B.j,0,B.l),1480,e,e),e,B.n,B.aH,e,e,B.T)},
$S:2357}
C.cFc.prototype={
$2(d,e){var x=y.U
return B.b.az(x.a(d).a,x.a(e).a)},
$S:319}
C.cFd.prototype={
$2(d,e){return A.am(d)+y.U.a(e).b},
$S:398}
C.cFe.prototype={
$1(d){var x,w,v,u
A.ad(d)
if(d==null)return
x=this.a
w=this.b
x.l(new C.cF9(x,d,w))
v=y.as
x.d.aGF(d).c0(new C.cFa(x),v)
if(w){u=$.dR().a
A.abS(u,d).c0(new C.cFb(x),v)
A.ZZ(u,!0,d).c0(new C.cF3(x),v)}},
$S:4}
C.cF9.prototype={
$0(){var x=this.a,w=this.b
x.fr=w
x.fx=A.abR(45,null,w)
if(!this.c)x.go=x.fy=null},
$S:0}
C.cFa.prototype={
$1(d){var x
y.a.a(d)
x=this.a
if(x.c!=null)x.l(new C.cF_(x,d))},
$S:2358}
C.cF_.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.cFb.prototype={
$1(d){var x
y.M.a(d)
x=this.a
if(x.c!=null)x.l(new C.cEZ(x,d))},
$S:2359}
C.cEZ.prototype={
$0(){return this.a.fy=this.b},
$S:0}
C.cF3.prototype={
$1(d){var x
y.Q.a(d)
x=this.a
if(x.c!=null)x.l(new C.cEY(x,d))},
$S:2360}
C.cEY.prototype={
$0(){return this.a.go=this.b},
$S:0}
C.cFp.prototype={
$0(){return A.an(this.a).U(0,"/property-profitability",null)},
$S:0}
C.cFr.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:j=!u.b
if(j){t=u.a
s=t.fy
r="CRA T776 Line,Category Description,Transactions,AmountCAD\n"
if(s!=null&&s.Q.length!==0){for(s=s.Q,q=s.length,p=0;p<s.length;s.length===q||(0,A.Z)(s),++p){o=s[p]
n=t.PI(o.b)
r+='"'+n+'","'+A.bD(o.c,'"','""')+'",'+o.e+","+B.e.p(o.d,2)+"\n"}t=r}else{for(t=u.c,s=t.length,p=0;p<t.length;t.length===s||(0,A.Z)(t),++p){m=t[p]
r+='"'+A.bD(m.a,'"','""')+'","CRA Form T776",1,'+B.e.p(m.b,2)+"\n"}t=r}l=t.charCodeAt(0)==0?t:t}else{t=u.a.fy
l=t!=null&&t.as.length!==0?t.as:new C.cF8(u.c).$0()}x=3
return A.b(A.cP(new A.cM(l)),$async$$0)
case 3:t=u.a.fr
k=j?"01_CRA_Form_T776_Summary_"+t+".csv":"01_IRS_Schedule_E_Summary_"+t+".csv"
t=""+t
x=4
return A.b(A.fK(l,k,"text/csv;charset=utf-8",j?"CRA Form T776 Summary ("+t+")":"Schedule E CPA CSV ("+t+")",null),$async$$0)
case 4:t=u.d
if(t.e==null){x=1
break}t=t.G(y.q).f
t.N(A.aL(null,null,null,null,null,B.k,null,A.c(j?"CRA Form T776 CPA CSV exported & copied to clipboard":"Schedule E CPA CSV package exported & copied to clipboard",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cF8.prototype={
$0(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0,u="TaxLine,Amount\n";v<x.length;x.length===w||(0,A.Z)(x),++v){t=x[v]
u+='"'+t.a+'",'+B.e.p(t.b,2)+"\n"}return u.charCodeAt(0)==0?u:u},
$S:54}
C.cFs.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$$0=A.f(function(a0,a1){if(a0===1)return A.h(a1,w)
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
if(o!=null&&o.Q.length!==0)for(o=o.Q,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.Z)(o),++k){j=o[k]
s.push(A.at(["craT776Line",e.PI(j.b),"description",j.c,"transactions",j.e,"amountCad",j.d],m,l))}else for(o=u.e,n=o.length,m=y.N,l=y.K,k=0;k<o.length;o.length===n||(0,A.Z)(o),++k){i=o[k]
s.push(A.at(["craT776Line",i.a,"amountCad",i.b],m,l))}h=A.a2u(A.at(["jurisdiction","CA-CRA","form","CRA Form T776 \u2014 Statement of Real Estate Rentals","currency","CAD","taxYear",t,"grossRentalIncome",r,"totalT776Expenses",q,"ccaClaimLine9936",p.d,"netRentalIncomeLine9946",d,"t776Lines",s],y.N,y.K),null,"  ")}else{h=d==null?null:d.at
if(h==null)h="{}"}x=3
return A.b(A.cP(new A.cM(h)),$async$$0)
case 3:e=e.fr
g=f?"CRA_Form_T776_Bundle_"+e+".json":"IRS_Schedule_E_Bundle_"+e+".json"
e=""+e
x=4
return A.b(A.fK(h,g,"application/json;charset=utf-8",f?"CRA Form T776 JSON Bundle ("+e+")":"Schedule E CPA JSON Bundle ("+e+")",null),$async$$0)
case 4:e=u.f
if(e.e==null){x=1
break}e=e.G(y.q).f
e.N(A.aL(null,null,null,null,null,B.k,null,A.c(f?"CRA Form T776 CPA JSON bundle downloaded & copied to clipboard":"Schedule E CPA JSON bundle downloaded & copied to clipboard",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFt.prototype={
$0(){return this.a.ZA(this.b)},
$S:0}
C.cFu.prototype={
$0(){var x,w=this.b?"CA":"US",v=this.c,u=A.an(v),t=this.a
if(u!=null)u.cN("/audit-defense-dossier?year="+t.fr+"&country="+w,y.X)
else{x=y.H
A.T(v,!1).cN(A.fG(new C.cF7(t,w),null,x),x)}},
$S:0}
C.cF7.prototype={
$1(d){y.r.a(d)
return A.aqi(this.b,this.a.fr)},
$S:467}
C.cFv.prototype={
$0(){return this.a.agS(this.b)},
$S:0}
C.cFw.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:t=v.b
x=2
return A.b(A.aN(null,null,!0,null,new C.cF6(),t,null,!0,!0,y.P),$async$$0)
case 2:s=e
if(s!=null&&t.e!=null){t=t.G(y.q).f
u=J.l(s,"assetName")
t.N(A.aL(null,null,null,null,null,B.k,null,A.c('Promoted CapEx Asset "'+A.e(u==null?"":u)+'" & updated Depreciation Schedule!',null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
v.a.HA()}return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cF6.prototype={
$1(d){y.r.a(d)
return B.Gd},
$S:468}
C.cFx.prototype={
$0(){return A.aoW(this.a,null)},
$S:0}
C.cFf.prototype={
$0(){return A.a4J(this.a,null)},
$S:0}
C.cFg.prototype={
$0(){return A.aoX(this.b,null,this.a.fr)},
$S:0}
C.cFh.prototype={
$0(){return C.aUv(this.b,this.a.fr)},
$S:0}
C.cFi.prototype={
$0(){var x=0,w=A.k(y.H),v=this
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aN(null,null,!0,null,new C.cF5(),v.b,null,!0,!0,y.P),$async$$0)
case 2:if(e!=null)v.a.HA()
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cF5.prototype={
$1(d){y.r.a(d)
return B.Gd},
$S:468}
C.cFj.prototype={
$1(d){var x,w,v=this,u=null
y.m.a(d)
x=A.a([],y.F)
if(v.b)x.push(A.cn(A.c("Line "+d.b,u,u,u,u,B.av,u,u,u),u))
x.push(A.cn(A.c(d.c,u,u,u,u,u,u,u,u),u))
if(v.c){w=v.a.PI(d.b)
x.push(A.cn(A.c(w,u,u,u,u,A.O(u,u,u,u,u,u,u,u,u,u,u,u,u,u,v.d?B.K:B.bb,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),u))}x.push(A.cn(A.c(""+d.e,u,u,u,u,A.aD(u),u,u,u),u))
x.push(A.cn(A.c("$"+B.e.p(d.d,2),u,u,u,u,A.aD(B.aA),u,u,u),u))
return A.mJ(x,u,u,!1)},
$S:2361}
C.cFk.prototype={
$1(d){var x,w,v=null
y.m.a(d)
x=A.c(d.c,v,v,v,v,B.aA,v,v,v)
w=A.a([],y.T)
if(this.b)w.push("CRA T776 "+this.a.PI(d.b))
if(this.c)w.push("Line "+d.b)
w.push(""+d.e+" tx")
return A.br(!1,B.W,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,A.c(B.c.Y(w," \u2022 "),v,v,v,v,A.aD(B.ab),v,v,v),v,x,v,v,A.c("$"+B.e.p(d.d,2),v,v,v,v,A.aD(B.av),v,v,v),v)},
$S:2362}
C.cFl.prototype={
$1(d){var x=null
y.U.a(d)
return A.mJ(A.a([A.cn(A.c(d.a,x,x,x,x,B.av,x,x,x),x),A.cn(A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.aA),x,x,x),x)],y.F),x,x,!1)},
$S:2363}
C.cFm.prototype={
$1(d){var x=null
y.U.a(d)
return A.br(!1,B.W,!0,x,!0,x,x,x,!0,x,x,x,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.av,x,x,x),x,x,A.c("$"+B.e.p(d.b,2)+" CAD",x,x,x,x,A.aD(B.aA),x,x,x),x)},
$S:885}
C.cFn.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.r.a(d)
x=null
try{x=A.af(d,!0,y.bF)}catch(w){}v=x
v=v==null?r:v.e
if(v==null)v=B.lH
u=this.a
v=J.ap(v,new C.cF2(u))
t=A.t(v,v.$ti.i("q.E"))
s=B.c.b2(t,0,new C.cF4(),y.i)
v=A.X(B.e5,this.b.b,r,28)
u=A.c("CRA Active Management Hours & Rental Operations Log ("+u.fr+")",r,r,r,r,B.Qa,r,r,r)
return A.av(A.br(!1,r,r,r,!0,r,r,r,!0,r,r,v,r,r,r,r,r,r,!1,r,r,r,r,r,A.c("Logged Self-Performed Operations & Management Time: "+B.e.p(s,1)+" hrs across "+t.length+" session(s) \u2022 Supports CRA Form T776 rental operations vs. business income documentation.",r,r,r,r,A.aD(B.b2),r,r,r),r,u,r,r,r,r),r,r,r,r,r)},
$S:292}
C.cF2.prototype={
$1(d){y.o.a(d)
return!d.e&&d.x.gaU()===this.a.fr},
$S:17}
C.cF4.prototype={
$2(d,e){var x
A.am(d)
y.o.a(e)
x=B.t.ar(e.y.bn(e.x).a,1e6)
return d+(x>0?x/3600:0)},
$S:85}
C.cFo.prototype={
$1(d){var x=null
y.U.a(d)
return A.br(!1,x,!0,x,!0,x,x,x,!0,x,x,B.KG,x,x,x,x,x,x,!1,x,x,x,x,x,x,x,A.c(d.a,x,x,x,x,B.aA,x,x,x),x,x,A.c("$"+B.e.p(d.b,2),x,x,x,x,A.aD(B.bW),x,x,x),x)},
$S:885}
C.cFq.prototype={
$1(d){var x,w,v,u=null
y.k.a(d)
x=d.a
w=A.rU(x,u)
x=A.c5(!1,u,!0,A.aT(A.B1(new C.cF0(this.c),B.e9,u,x,w,u),95,u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cF1(this.a,this.b,w,d),u,u,u,u,u,u,u)
v=d.x
return A.aT(A.av(A.z(A.a([x,new A.Q(B.lp,A.c(v.length!==0?v:d.f,1,B.a3,u,u,B.aQ,u,u,u),u)],y.p),B.a9,B.i,B.j,0,B.l),B.bS,u,u,u,u),u,150)},
$S:2365}
C.cF1.prototype={
$0(){var x=this,w=x.d,v=w.x
v=v.length!==0?v:w.f
A.lQ(x.b,x.c,null,!1,0,w.a,null,new C.cEX(x.a),"Expense Receipt",v)},
$S:0}
C.cEX.prototype={
$2(d,e){var x=0,w=A.k(y.H),v=this,u
var $async$$2=A.f(function(f,g){if(f===1)return A.h(g,w)
for(;;)switch(x){case 0:u=v.a
if(u.c!=null)u.l(new C.cEW())
return A.i(null,w)}})
return A.j($async$$2,w)},
$S:120}
C.cEW.prototype={
$0(){},
$S:0}
C.cF0.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=this.a
w=x.RG
if(w==null)w=x.k2
v=x.rx
return A.aa(u,A.X(B.e4,v==null?x.k3:v,u,u),B.E,w,u,u,u,u,u,u,u,u,u,u)},
$S:144}
C.cGn.prototype={
$0(){return this.a.k3=!0},
$S:0}
C.cGo.prototype={
$0(){var x,w,v=this.a
v.k3=!1
w=this.b
if(w.length!==0){w=A.t(w,y.k)
x=w
J.ff(x,v.k2)
v.k2=x}},
$S:0}
C.cGp.prototype={
$0(){return this.a.k3=!1},
$S:0}
C.cFH.prototype={
$1(d){return y.S.a(d).c},
$S:z+3}
C.cFI.prototype={
$1(d){return y.S.a(d).c===this.a},
$S:z+1}
C.cFJ.prototype={
$2(d,e){return A.am(d)+y.S.a(e).x},
$S:z+0}
C.cFU.prototype={
$2(d,e){return A.aA(d)+y.S.a(e).y},
$S:z+11}
C.cG2.prototype={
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
C.cFW.prototype={
$1(d){return y.S.a(d).a>0},
$S:z+1}
C.cFX.prototype={
$1(d){return y.t.a(d).ganS()},
$S:z+13}
C.cFY.prototype={
$1(d){y.S.a(d)
return d.y===0||B.b.m(d.e.toLowerCase(),"vacant")},
$S:z+1}
C.cFZ.prototype={
$1(d){y.S.a(d)
return d.c+" "+d.d},
$S:z+3}
C.cG_.prototype={
$0(){return A.an(this.a).U(0,"/inspections",null)},
$S:0}
C.cG0.prototype={
$1(d){var x,w,v,u,t,s=null
y.c9.a(d)
x=this.a
w=x.id
if(w==null)w=x.fy
w=w.E(this.b?0.3:0.45)
v=A.X(B.bI,x.fy,s,32)
u=B.e.p(d.x,1)
t=x.k1
x=A.c("CoreApi Leak Sentinel ("+d.y+"): "+d.c+" \u2014 "+d.e+" (+"+u+"%)",s,s,s,s,A.O(s,s,t==null?x.go:t,s,s,s,s,s,s,s,s,s,s,s,B.K,s,s,!0,s,s,s,s,s,s,s,s),s,s,s)
return A.av(A.br(!1,s,s,s,!0,s,s,s,!0,s,s,v,s,s,s,s,s,s,!1,s,s,s,s,s,A.c("Current Bill: $"+B.e.p(d.r,2)+" vs. Trailing Avg: $"+B.e.p(d.w,2)+" \u2022 "+d.Q,s,s,s,s,A.aD(s),s,s,s),s,x,s,s,A.bf(D.a0d,s,D.dP9,new C.cFG(d,this.c),s),s),s,w,s,B.bQ,s)},
$S:2366}
C.cFG.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.b
r=r>0?r:null
x=3
return A.b(new A.lK(new A.aq()).Er(A.TD(s.y+" (+"+B.e.p(s.x,1)+"%, Bill $"+B.e.p(s.r,2)+" vs Avg $"+B.e.p(s.w,2)+"). "+s.Q,null,null,null,null,null,r,null,null,s.d,null,null,0,"EMERGENCY Utility Spike / Leak Investigation: "+s.e,null,1,null,null)),$async$$0)
case 3:t=e
r=u.b
if(r.e==null){x=1
break}r=r.G(y.q).f
s=s.c
r.N(A.aL(null,null,null,null,null,B.k,null,A.c(t!=null?"Dispatched Emergency Leak Inspection Work Order #"+t.a+" for "+s+"!":"Queued Emergency Leak Inspection Work Order for "+s+".",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cG1.prototype={
$0(){return A.an(this.a).U(0,"/work-orders/new",null)},
$S:0}
C.cFK.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o=null
y.t.a(d)
x=d.ganS()?B.uR:B.d9
if(d.ganS()){w=this.a
v=y.e.i("aI.T")
if(w){v=B.aJ.h(0,v.a(300))
v.toString}else{v=B.aJ.h(0,v.a(700))
v.toString}u=v
v=w
w=u}else{w=this.a
if(w){v=B.hf.h(0,y.f.i("aI.T").a(200))
v.toString}else{v=B.aw.h(0,y.e.i("aI.T").a(700))
v.toString}u=v
v=w
w=u}w=A.X(x,w,o,o)
x=A.c(d.b+"  -  "+d.c,o,o,o,o,o,o,o,o)
t=d.e
s=t>0
t=s?"Recent avg: $"+B.e.p(t,2):"No prior months to compare"
t=A.c(t,o,o,o,o,A.aD(o),o,o,o)
r=A.a([A.c("$"+B.e.p(d.d,2),o,o,o,o,A.aD(B.av),o,o,o)],y.p)
if(s){s=d.gW2()>=0?"+":""
q=B.e.p(d.gW2(),1)
if(d.ganS()){p=y.e.i("aI.T")
if(v){v=B.aJ.h(0,p.a(300))
v.toString}else{v=B.aJ.h(0,p.a(700))
v.toString}}else if(v){v=B.hf.h(0,y.f.i("aI.T").a(200))
v.toString}else{v=B.aw.h(0,y.e.i("aI.T").a(700))
v.toString}r.push(A.c(s+q+"%",o,o,o,o,A.aD(A.O(o,o,v,o,o,o,o,o,o,o,o,12,o,o,B.K,o,o,!0,o,o,o,o,o,o,o,o)),o,o,o))}return A.br(!1,o,o,o,!0,o,o,o,!0,o,o,w,o,o,o,o,o,o,!1,o,o,o,o,o,t,o,x,o,o,A.z(r,B.dd,B.c6,B.j,0,B.l),o)},
$S:z+14}
C.cFL.prototype={
$1(d){var x=null
A.a8(d)
return A.bh(A.c(d,x,x,x,x,x,x,x,x),d,y.N)},
$S:27}
C.cFM.prototype={
$1(d){var x=this.a
return x.l(new C.cFF(x,A.N(d)))},
$S:9}
C.cFF.prototype={
$0(){var x=this.a
x.k4=this.b
x.ax=null},
$S:0}
C.cFN.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new C.cFE(x,d))}},
$S:9}
C.cFE.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cFO.prototype={
$1(d){return this.a.l(new C.cFD())},
$S:2}
C.cFD.prototype={
$0(){},
$S:0}
C.cFP.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new C.cFC(x,d))}},
$S:9}
C.cFC.prototype={
$0(){return this.a.Q=this.b},
$S:0}
C.cFQ.prototype={
$1(d){var x
A.dX(d)
if(d!=null){x=this.a
x.l(new C.cFB(x,d))}},
$S:417}
C.cFB.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cFR.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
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
n=o.i("w<1,P<m,au>>")
p=A.t(new A.w(p,o.i("P<m,au>(1)").a(new C.cFz(u.e,u.f,u.r,u.w)),n),n.i("S.E"))
x=3
return A.b(t.d.c68(r,q,!0,l,u.c,p,s),$async$$0)
case 3:m=e
s=u.x
if(s.e==null){x=1
break}t.l(new C.cFA(t,m))
s=s.G(y.q).f
s.N(A.aL(null,null,null,null,null,B.k,null,A.c(m!=null?"Committed "+t.as+" RUBS Split to SQL Property #"+A.e(l)+": Allocable $"+B.e.p(m.as,2)+" (Owner Common: $"+B.e.p(m.Q,2)+") across "+m.CW.length+" units!":"Saved RUBS Split calculation locally.",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFz.prototype={
$1(d){var x,w,v,u=this
y.S.a(d)
x=u.a.$1(d)
w=u.b>0?d.y:1
v=u.c>0?d.x:1
return A.at(["unitId",d.a,"unitNumber",d.d,"tenantName",d.e,"occupantCount",w,"squareFootage",v,"sharePct",A.eA(B.e.p(x*100,2)),"allocatedAmount",A.eA(B.e.p(u.d*x,2))],y.N,y.K)},
$S:z+15}
C.cFA.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cFS.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:t=u.b,s=t.length,r=u.c,q=u.d,p=u.a,o=u.e,n=0,m=0
case 3:if(!(m<t.length)){x=5
break}l=t[m]
k=l.a
if(k<=0){x=4
break}j=r.$1(l)
i=$.eb()
h=p.as
g=l.d
x=6
return A.b(i.beB("Your monthly "+h+" RUBS utility share for "+l.c+" ("+g+") is $"+B.e.p(q*j,2)+" ("+B.e.p(j*100,1)+"% of $"+B.e.p(q,2)+" allocable; Master Bill: $"+B.e.p(o,2)+", Owner Common Area Deduction: "+B.e.p(p.at,0)+"%, Mode: "+p.Q+").",l.e,!1,"Monthly "+h+" RUBS Statement ("+g+")",k),$async$$0)
case 6:++n
case 4:t.length===s||(0,A.Z)(t),++m
x=3
break
case 5:t=u.f
if(t.e==null){x=1
break}t.G(y.q).f.N(A.aL(null,null,null,null,null,B.k,null,A.c("Dispatched "+p.as+" RUBS Statements to "+n+" resident portal(s)!",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFT.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$0=A.f(function(d,a0){if(d===1)return A.h(a0,w)
for(;;)switch(x){case 0:for(t=u.c,s=t.length,r=u.b,q=u.f,p=u.e,o=u.a,n=u.d,m=0,l="Property,PropertyID,UnitID,Unit,Tenant,UtilityType,SqFt,Occupants,SplitMode,MasterBillCAD,OwnerCommonPct,AllocableCAD,SharePct,AllocatedShareCAD\n";m<t.length;t.length===s||(0,A.Z)(t),++m){k=t[m]
j=n.$1(k)
i=A.bD(k.c,'"','""')
h=o.a
h=A.e(h==null?"":h)
g=k.a
g=A.e(g>0?g:"")
f=A.bD(k.d,'"','""')
l+='"'+i+'",'+h+","+g+',"'+f+'","'+A.bD(k.e,'"','""')+'","'+r.as+'",'+B.e.p(k.x,0)+","+k.y+',"'+r.Q+'",'+B.e.p(q,2)+","+B.e.p(r.at,1)+"%,"+B.e.p(p,2)+","+B.e.p(j*100,1)+"%,"+B.e.p(p*j,2)+"\n"}e=l.charCodeAt(0)==0?l:l
x=3
return A.b(A.cP(new A.cM(e)),$async$$0)
case 3:t=r.as
s=A.bc("[^A-Za-z0-9]+",!0,!1)
x=4
return A.b(A.fK(e,"RUBS_"+A.bD(t,s,"_")+"_Schedule.csv","text/csv;charset=utf-8","RUBS "+r.as+" Allocation Schedule",null),$async$$0)
case 4:t=u.r
if(t.e==null){x=1
break}t.G(y.q).f.N(D.d4P)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cFV.prototype={
$1(d){var x,w,v,u,t=null
y.S.a(d)
x=this.a.$1(d)
w=A.c(d.d+" ("+d.e+")",t,t,t,t,B.aA,t,t,t)
v=d.x
v=v>0?B.e.p(v,0)+" sq ft":"sq ft n/a"
v=A.c(v+" | "+d.y+" occupant(s) | "+B.e.p(x*100,1)+"% of allocable",t,t,t,t,A.aD(t),t,t,t)
u=this.c>0?"$"+B.e.p(this.b*x,2):" - "
return A.br(!1,t,!0,t,!0,t,t,t,!0,t,t,t,t,t,t,t,t,t,!1,t,t,t,t,t,v,t,w,t,t,A.c(u,t,t,t,t,A.aD(B.bW),t,t,t),t)},
$S:z+16}
C.cE8.prototype={
$2(d,e){var x,w,v=this,u=null
y.g.a(e)
if(e.a===B.fC)return B.bY
x=e.c
if(x!=null)return new A.fh("Unable to load accounts",u,x,new C.cE5(v.a),"Retry",u)
w=e.b
if(w==null)w=A.a([],y.ay)
x=J.ac(w)
if(x.gap(w))return A.ei("Refresh",B.fH,"No portfolio financial accounts were returned.",new C.cE6(v.a),u,u,"No Accounts Found")
return new A.co(A.zb(u,B.n,D.d3l,new C.cE7(v.a,w,v.b),x.gH(w),B.a8,u,!1),1480,u,u)},
$S:2367}
C.cE5.prototype={
$0(){var x=this.a
return x.l(new C.cE4(x))},
$S:0}
C.cE4.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.vd())},
$S:0}
C.cE6.prototype={
$0(){var x=this.a
return x.l(new C.cE3(x))},
$S:0}
C.cE3.prototype={
$0(){var x=this.a
x.e=y.b.a(x.d.vd())},
$S:0}
C.cE7.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null
y.r.a(d)
x=J.l(this.b,A.aA(e))
w=this.c
v=A.X(B.Ir,w.b,q,q)
u=x.b
if(u==null)u="Unknown Account"
t=y.p
u=A.I(A.a([v,B.P,A.a3(A.c(u,1,B.a3,q,q,A.r(d).ok.w,q,q,q),1)],t),B.m,B.i,B.j,0,q)
v=x.c
if(v==null)v="No description"
s=w.rx
r=this.a
return A.av(new A.Q(B.a8,A.z(A.a([u,B.Q,A.c(v,q,q,q,q,A.O(q,q,s==null?w.k3:s,q,q,q,q,q,q,q,q,q,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),B.dV,B.aY,A.I(A.a([r.ati("Properties",B.t.t(x.r)),r.ati("Users",B.t.t(x.e)),r.ati("Contacts",B.t.t(x.f))],t),B.m,B.aR,B.j,0,q)],t),B.u,B.i,B.j,0,B.l),q),q,q,q,q,q)},
$S:38}
C.cG3.prototype={
$2(d,e){var x=B.d8.bo(e)
this.a.E5(0,A.VJ(d,x.length,x,0))},
$S:124}
C.cGm.prototype={
$1(d){return new A.bO(new C.cGl(this.a,this.b,A.r(y.r.a(d)).ax,this.c),null)},
$S:6}
C.cGl.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
y.r.a(d)
y.D.a(e)
x=n.b
w=y.p
v=A.I(A.a([D.b4Q,B.P,new A.cQ(1,B.aU,A.c("QuickBooks General Journal Hub ("+x.fr+")",m,m,m,m,m,m,m,m),m)],w),B.m,B.i,B.j,0,m)
u=n.a
t=A.d0(B.W,m,!0,m,m,m,new C.cGf(u,e),m,m,D.dKE,u.b,m)
s=A.d0(B.W,m,!0,m,m,m,new C.cGg(u,e),m,m,D.dY4,u.a,m)
r=u.c
q=r?m:new C.cGh(u,x,e)
t=A.a([D.dB1,B.H,t,s,B.Q,A.dl(A.aV(D.b7A,m,A.c(r?"Building QuickBooks General Journal...":"Generate QuickBooks .IIF & .CSV Journal",m,m,m,m,m,m,m,m),q,m),m,m)],w)
s=u.d
if(s!=null){s=A.e(J.l(s,"fileName"))
r=u.d
r.toString
r=A.e(J.l(r,"entryCount"))
q=u.d
q.toString
q=A.c("File: "+s+" \u2022 "+r+" entries \u2022 Total: $"+A.e(J.l(q,"totalAmount")),m,m,m,m,A.aD(B.av),m,m,m)
r=n.c
s=r.RG
if(s==null)s=r.k2
p=A.a2(8)
o=r.to
if(o==null){o=r.L
r=o==null?r.k3:o}else r=o
r=A.aZ(r,1)
o=u.d
o.toString
o=J.l(o,"iifContent")
B.c.q(t,A.a([B.bx,q,B.Q,A.aa(m,A.be(A.hc(J.o(o==null?"":o),m,B.x7),m,B.n,m,m,m,B.T),B.E,m,m,new A.ae(s,m,r,p,m,m,B.G),m,220,m,m,B.b0,m,m,1/0)],w))}t=A.be(A.z(t,B.u,B.i,B.L,0,B.l),m,B.n,m,m,m,B.T)
s=A.a([A.aJ(!1,B.bA,m,m,!0,m,m,new C.cGi(d),m,m)],w)
if(u.d!=null){r=n.d
B.c.q(s,A.a([A.aK(B.f3,m,M.apW,new C.cGj(u,x,d,r),m),A.aV(E.ZO,m,D.dpy,new C.cGk(u,x,d,r),m)],w))}return A.aR(s,m,new A.aW(B.ka,t,m),m,m,m,m,v,m)},
$S:7}
C.cGf.prototype={
$1(d){return this.b.$1(new C.cGe(this.a,d))},
$S:12}
C.cGe.prototype={
$0(){return this.a.b=this.b!==!1},
$S:0}
C.cGg.prototype={
$1(d){return this.b.$1(new C.cGd(this.a,d))},
$S:12}
C.cGd.prototype={
$0(){return this.a.a=this.b!==!1},
$S:0}
C.cGh.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u,t,s,r,q,p
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:t=v.c
s=v.a
t.$1(new C.cGb(s))
u=v.b.fr
r=t
q=C
p=s
x=2
return A.b(C.bsl(s.b,s.a,u),$async$$0)
case 2:r.$1(new q.cGc(p,e))
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.cGb.prototype={
$0(){return this.a.c=!0},
$S:0}
C.cGc.prototype={
$0(){var x=this.a
x.c=!1
x.d=this.b},
$S:0}
C.cGi.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
C.cGj.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:s=u.a
r=s.d
r.toString
r=J.l(r,"csvContent")
t=J.o(r==null?"":r)
x=3
return A.b(A.cP(new A.cM(t)),$async$$0)
case 3:s=s.d
s.toString
s=J.l(s,"fileName")
s=J.o(s==null?"QuickBooks_Journal_"+u.b.fr:s)
r=A.bc("\\.(iif|csv)$",!1,!1)
x=4
return A.b(A.fK(t,A.bD(s,r,"")+".csv","text/csv;charset=utf-8","QuickBooks General Journal ("+u.b.fr+")",null),$async$$0)
case 4:if(u.c.e==null||u.d.e==null){x=1
break}u.d.G(y.q).f.N(D.d7v)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.cGk.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:q=u.a
p=q.d
p.toString
p=J.l(p,"iifContent")
t=J.o(p==null?"":p)
x=3
return A.b(A.cP(new A.cM(t)),$async$$0)
case 3:q=q.d
q.toString
q=J.l(q,"fileName")
s=J.o(q==null?"QuickBooks_Journal_"+u.b.fr+".iif":q)
r=B.b.cP(s.toLowerCase(),".iif")?s:s+".iif"
x=4
return A.b(A.fK(t,r,"text/plain;charset=utf-8","QuickBooks Desktop .IIF Journal ("+u.b.fr+")",null),$async$$0)
case 4:q=u.c
if(q.e==null){x=1
break}A.T(q,!1).M(null,y.X)
q=u.d
if(q.e==null){x=1
break}q.G(y.q).f.N(D.d4Z)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.drq.prototype={
$0(){return this.a.f=!0},
$S:0}
C.drr.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.drF.prototype={
$0(){return this.a.r=!0},
$S:0}
C.drG.prototype={
$0(){return this.a.r=!1},
$S:0}
C.drE.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bO(new C.drD(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z),null)},
$S:6}
C.drD.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="\u2022"
y.r.a(d)
y.D.a(e)
x=k.c
w=A.c(x==null?"Add Canadian Mortgage / HELOC Loan":"Edit Loan \u2014 "+x.e,j,j,j,j,j,j,j,j)
v=y.p
u=A.a([],v)
t=k.d
s=J.ac(t)
if(s.gaS(t)){r=k.a
q=s.aB(t,new C.drw(r))?r.a:s.gS(t).a
s=s.bu(t,new C.drx(),y.u)
s=A.t(s,s.$ti.i("S.E"))
u.push(A.aS(B.vz,q,!0,!0,s,j,new C.dry(r,e),j,y.s))}u.push(B.V)
s=k.e
r=k.a
u.push(new A.b7(A.a([A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),s,j,j,j,j,j,2,D.bkH,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,j,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,j,!0,B.p,j,B.D,j,j,j,j),A.aS(D.bms,r.b,!0,!0,D.coZ,j,new C.drz(r,e),j,y.N)],v),480,12,12,j,j))
u.push(B.V)
q=k.f
p=k.r
o=k.w
u.push(new A.b7(A.a([A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),q,j,j,j,j,j,2,D.bkv,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j),A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),p,j,j,j,j,j,2,D.bih,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j),A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),o,j,j,j,j,j,2,D.blI,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.aO,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j)],v),500,12,12,j,j))
u.push(B.V)
n=k.x
m=k.y
u.push(new A.b7(A.a([A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),n,j,j,j,j,j,2,D.bpm,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j),A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),m,j,j,j,j,j,2,D.boX,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j)],v),480,12,12,j,j))
u.push(B.V)
l=k.z
u.push(new A.b7(A.a([A.a_(j,B.v,!1,j,!0,B.k,j,A.a0(),l,j,j,j,j,j,2,D.bsv,B.n,!0,j,!0,j,!1,j,B.C,j,j,j,j,B.ah,j,j,j,1,j,j,!1,i,j,j,j,j,j,!1,j,j,!1,j,!0,j,B.y,j,j,j,j,j,j,j,j,j,j,j,A.aD(j),!0,B.p,j,B.D,j,j,j,j),A.aK(D.b1c,j,A.c("Renewal: "+A.bL("yyyy-MM-dd",j).R(r.c),j,j,j,j,A.aD(j),j,j,j),new C.drA(r,d,e),j)],v),480,12,12,j,j))
u=A.aT(A.be(A.z(u,B.m,B.i,B.L,0,B.l),j,B.n,j,j,j,B.T),j,17976931348623157e292)
return A.aR(A.a([A.aJ(!1,B.a6,j,j,!0,j,j,new C.drB(d),j,j),A.bM(D.dS6,new C.drC(r,k.b,s,q,p,t,x,o,n,m,l,d),j)],v),j,new A.aW(B.l9,u,j),j,j,j,j,w,j)},
$S:7}
C.drw.prototype={
$1(d){return y.L.a(d).a===this.a.a},
$S:40}
C.drx.prototype={
$1(d){var x,w,v=null
y.L.a(d)
x=d.a
w=d.x
return A.bh(A.c(w==null?"Property #"+x:w,v,B.a3,v,v,v,v,v,v),x,y.s)},
$S:2368}
C.dry.prototype={
$1(d){A.ad(d)
if(d!=null)this.b.$1(new C.drv(this.a,d))},
$S:4}
C.drv.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.drz.prototype={
$1(d){A.N(d)
if(d!=null)this.b.$1(new C.dru(this.a,d))},
$S:9}
C.dru.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.drA.prototype={
$0(){var x=0,w=A.k(y.H),v=this,u,t,s
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c
x=2
return A.b(A.dJ(v.b,A.b0(2024,1,1,0,0,0,0),null,t,A.b0(2040,1,1,0,0,0,0)),$async$$0)
case 2:s=e
if(s!=null)v.c.$1(new C.drt(u,s))
return A.i(null,w)}})
return A.j($async$$0,w)},
$S:1}
C.drt.prototype={
$0(){return this.a.c=this.b},
$S:0}
C.drB.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.drC.prototype={
$0(){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:h=B.b.j(u.c.a.a)
g=A.bo(u.d.a.a)
if(g==null)g=0
t=A.bo(u.e.a.a)
s=u.a
r=s.a
if(r==null||r<=0||h.length===0||g<=0||t==null){u.b.c.G(y.q).f.N(D.d80)
x=1
break}q=A.aE(J.ap(u.f,new C.drs(r)),y.L)
p=u.r
o=p==null
n=o?null:p.a
if(n==null)n=0
p=o?null:p.b
if(p==null)p=""
o=q==null?null:q.x
if(o==null)o=""
m=s.b
l=A.aG(B.b.j(u.w.a.a),null)
if(l==null)l=300
s=s.c.aa().a3()
k=A.bo(u.x.a.a)
if(k==null)k=0
j=A.bo(u.y.a.a)
if(j==null)j=0
i=A.bo(u.z.a.a)
x=3
return A.b(u.b.d.a9h(C.feD("","SemiAnnualCanadian",g,null,i==null?0:i,n,t,h,null,m,s,0,0,0,0,0,0,100,1,"Monthly",r,o,k,j,l,p,"Healthy",!0)),$async$$0)
case 3:s=u.Q
if(s.e!=null)A.T(s,!1).M(!0,y.y)
case 1:return A.i(v,w)}})
return A.j($async$$0,w)},
$S:1}
C.drs.prototype={
$1(d){return y.L.a(d).a===this.a},
$S:40}
C.drp.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.I(A.a([A.X(B.bI,A.r(d).ax.fy,u,u),B.P,D.aSe],x),B.m,B.i,B.j,0,u)
v=this.a
v=A.c('Remove "'+v.e+'" ('+this.b.R(v.x)+") from the Canadian Mortgage & HELOC Ledger?",u,u,u,u,u,u,u,u)
return A.aR(A.a([A.aJ(!1,B.a6,u,u,!0,u,u,new C.drn(d),u,u),A.aV(B.ed,u,D.dDZ,new C.dro(d),A.cI(A.r(d).ax.fy,A.r(d).ax.go,u,u,u,u,u))],x),u,new A.aW(B.eR,v,u),u,u,u,u,w,u)},
$S:11}
C.drn.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dro.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.drH.prototype={
$0(){return this.a.bQd()},
$S:0}
C.drI.prototype={
$0(){return this.a.I9(this.b)},
$S:0}
C.drJ.prototype={
$0(){return this.a.Ok(this.b,this.c)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"fPu","fzk",17)
x(C,"fQ1","fAR",18)
var v
w(v=C.agL.prototype,"gafP","HA",2)
w(v,"gc3Q","Si",2)
w(C.ail.prototype,"gbSg","a1x",2)})();(function inheritance(){var x=a.inheritMany
x(A.au,[C.FJ,C.a9s,C.bi5,C.jB,C.w6])
x(A.iR,[C.bmM,C.bmN,C.bmL,C.bmF,C.bmG,C.f_c,C.cEQ,C.cER,C.cEF,C.cES,C.cET,C.cEU,C.cEN,C.cEi,C.cEj,C.cEk,C.cEA,C.cEt,C.cEh,C.cEv,C.cEy,C.cEz,C.cEn,C.cEo,C.cEp,C.cEq,C.cEr,C.cG7,C.cFe,C.cFa,C.cFb,C.cF3,C.cF7,C.cF6,C.cF5,C.cFj,C.cFk,C.cFl,C.cFm,C.cFn,C.cF2,C.cFo,C.cFq,C.cF0,C.cFH,C.cFI,C.cG2,C.cFW,C.cFX,C.cFY,C.cFZ,C.cG0,C.cFK,C.cFL,C.cFM,C.cFN,C.cFO,C.cFP,C.cFQ,C.cFz,C.cFV,C.cGm,C.cGf,C.cGg,C.drE,C.drw,C.drx,C.dry,C.drz,C.drs,C.drp])
x(A.qj,[C.bmO,C.bmJ,C.bmH,C.bmK,C.f_b,C.cEH,C.cEI,C.cEJ,C.cEO,C.cEV,C.cEK,C.cEL,C.cEM,C.cEs,C.cEu,C.cEw,C.cFy,C.cFc,C.cFd,C.cF4,C.cEX,C.cFJ,C.cFU,C.cE8,C.cE7,C.cG3,C.cGl,C.drD])
x(A.mh,[C.bmI,C.f_8,C.f_7,C.f_9,C.f_a,C.cG8,C.cG9,C.cGa,C.cGq,C.cEP,C.cEG,C.cEB,C.cEE,C.cED,C.cEC,C.cEx,C.cEg,C.cEf,C.cEl,C.cEe,C.cEm,C.cEd,C.cEc,C.cEb,C.cEa,C.cE9,C.cG4,C.cG5,C.cG6,C.cF9,C.cF_,C.cEZ,C.cEY,C.cFp,C.cFr,C.cF8,C.cFs,C.cFt,C.cFu,C.cFv,C.cFw,C.cFx,C.cFf,C.cFg,C.cFh,C.cFi,C.cF1,C.cEW,C.cGn,C.cGo,C.cGp,C.cG_,C.cFG,C.cG1,C.cFF,C.cFE,C.cFD,C.cFC,C.cFB,C.cFR,C.cFA,C.cFS,C.cFT,C.cE5,C.cE4,C.cE6,C.cE3,C.cGe,C.cGd,C.cGh,C.cGb,C.cGc,C.cGi,C.cGj,C.cGk,C.drq,C.drr,C.drF,C.drG,C.drv,C.dru,C.drA,C.drt,C.drB,C.drC,C.drn,C.dro,C.drH,C.drI,C.drJ])
x(A.aB,[C.F0,C.YA])
x(A.a1,[C.agL,C.ail])})()
A.pe(b.typeUniverse,JSON.parse('{"F0":{"aB":[],"x":[],"H":[]},"agL":{"a1":["F0"],"a1.T":"F0"},"YA":{"aB":[],"x":[],"H":[]},"ail":{"a1":["YA"],"a1.T":"YA"}}'))
var y=(function rtii(){var x=A.b4
return{a:x("IP"),g:x("dv<W<lk>>"),cj:x("dv<Mi?>"),cM:x("Ek"),r:x("a4"),dd:x("cu"),aE:x("dU"),O:x("U<m>"),h:x("U<ab>"),u:x("U<v>"),k:x("lp"),_:x("hu"),d:x("EU"),bd:x("fo<W<lk>>"),a4:x("fo<Mi?>"),b:x("b_<W<lk>>"),ay:x("a5<lk>"),bc:x("a5<wD>"),F:x("a5<tR>"),C:x("a5<cU>"),I:x("a5<U<m>>"),v:x("a5<U<v>>"),Y:x("a5<lp>"),b_:x("a5<b_<au?>>"),cW:x("a5<aU<m,ab>>"),cR:x("a5<P<m,au>>"),c:x("a5<+(v,m,V?)>"),Z:x("a5<jB>"),T:x("a5<m>"),bW:x("a5<qY>"),ah:x("a5<w6>"),p:x("a5<x>"),b6:x("W<lp>"),R:x("W<jB>"),j:x("W<@>"),U:x("aU<m,ab>"),cn:x("aU<v,m>"),n:x("aU<v,ab>"),P:x("P<m,@>"),bC:x("P<@,@>"),A:x("P<v,ab>"),f:x("xm"),e:x("jK"),bN:x("nr"),cP:x("FJ"),ab:x("a9s"),as:x("de"),K:x("au"),L:x("fu"),ck:x("mq"),S:x("jB"),m:x("Gy"),E:x("kt"),N:x("m"),o:x("f4"),aK:x("nF"),G:x("ds"),t:x("w6"),c9:x("Ts"),aN:x("a17"),aa:x("eX<v>"),l:x("x"),x:x("cY<aC?>"),q:x("nL"),y:x("y"),i:x("ab"),z:x("@"),s:x("v"),bf:x("a6R?"),Q:x("Qq?"),V:x("P<m,@>?"),bL:x("FJ?"),X:x("au?"),J:x("mq?"),M:x("Gz?"),w:x("D3?"),d4:x("a_R?"),bF:x("nF?"),W:x("lI?"),B:x("v?"),H:x("~"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.avp=new A.b9(0,240,0,1/0)
D.avu=new A.b9(190,260,0,1/0)
D.b3r=new A.A(B.zd,null,null,null,null)
D.dHg=new A.d("Could not load the tax report from the server.",null,null,null,null,null,null,null,null,null,null)
D.bz0=new A.c1(D.b3r,D.dHg,null,null,null,null,null,null,null,null,null,!0,null,null,null,!1,null,null,null,!1,null,null,null,null,null,null,null,null,!0,null,null)
D.azw=new A.cu(null,null,null,null,null,D.bz0,null)
D.dPv=new A.d("Paid in Full",null,null,null,null,null,null,null,null,null,null)
D.aAJ=new A.eU(null,D.dPv,null,null,null,null,null,B.Z,null,null,null)
D.dY8=new A.d("CRA T776 Line",null,null,null,null,null,null,null,null,null,null)
D.U7=new A.cU(D.dY8,!1)
D.dyp=new A.d("IRS Line",null,null,null,null,null,null,null,null,null,null)
D.aH9=new A.cU(D.dyp,!1)
D.dOt=new A.d("Deductible $",null,null,null,null,null,null,null,null,null,null)
D.aHc=new A.cU(D.dOt,!0)
D.dHX=new A.d("Tx Count",null,null,null,null,null,null,null,null,null,null)
D.aHG=new A.cU(D.dHX,!0)
D.aIg=new A.lo(28,1.5,null,null,null,null,null)
D.dYZ=new A.d("All properties",null,null,null,null,null,null,null,null,null,null)
D.aNd=new A.U(null,D.dYZ,B.S,null,y.O)
D.e_Q=new A.d("Delete Mortgage / HELOC?",null,null,null,null,null,null,null,null,null,null)
D.aSe=new A.bB(1,B.al,D.e_Q,null)
D.b_K=new A.V(983717,"MaterialIcons",null,!1)
D.aZN=new A.V(63526,"MaterialIcons",null,!1)
D.b0z=new A.A(D.aZN,null,null,null,null)
D.b1c=new A.A(B.JP,16,null,null,null)
D.b1p=new A.A(B.ot,18,null,null,null)
D.b2d=new A.A(B.j2,null,B.aE,null,null)
D.b3I=new A.A(B.qn,18,null,null,null)
D.b3W=new A.A(B.IV,null,null,null,null)
D.b4Q=new A.A(B.z7,null,B.an,null,null)
D.b7_=new A.A(B.YQ,null,null,null,null)
D.b7A=new A.A(B.X4,18,null,null,null)
D.b8I=new A.A(B.mI,20,null,null,null)
D.a0d=new A.A(B.YB,18,null,null,null)
D.b9b=new A.A(B.ux,18,null,null,null)
D.ba3=new A.A(B.J2,18,null,null,null)
D.bbG=new A.A(B.zo,null,null,null,null)
D.bey=new A.A(B.YT,null,null,null,null)
D.beF=new A.A(B.mw,16,null,null,null)
D.bih=new A.F(null,null,null,"Interest Rate (%) *",null,null,null,null,null,null,"e.g. 4.49",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bjU=new A.F(null,null,null,"Current Monthly Rent ($)",null,null,null,null,null,null,"1450.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bkv=new A.F(null,null,null,"Current Balance ($ CAD) *",null,null,null,null,null,null,"e.g. 420,000",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bky=new A.F(null,null,null,"Major CapEx Repairs ($)",null,null,null,null,null,null,"3500.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bkH=new A.F(null,null,null,"Lender *",null,null,null,null,null,null,"e.g. RBC Royal Bank, TD, First National",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.blr=new A.F(null,null,null,"Units in Building",null,null,null,null,null,null,"4",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.blI=new A.F(null,null,null,"Amort. Months",null,null,null,null,null,null,"e.g. 264",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.blM=new A.F(null,null,null,"Master bill",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bms=new A.F(null,null,null,"Facility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.boD=new A.F(null,null,null,"School Tax \u0394 ($)",null,null,null,null,null,null,"65.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.boR=new A.F(null,null,null,"Municipal Tax \u0394 ($)",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.boX=new A.F(null,null,null,"Rental-Traced Use ($)",null,null,null,"Portion deductible on Line 8710",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpm=new A.F(null,null,null,"Cash-Out Refi Slice ($)",null,null,null,"CRA Folio S3-F6-C1 tracing",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bsv=new A.F(null,null,null,"Financing Fees ($)",null,null,null,"ITA s.20(1)(e) 20%/yr over 5 yrs",null,null,"0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.btU=new A.F(null,null,null,"Insurance Premium \u0394 ($)",null,null,null,null,null,null,"180.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bwG=new A.F(null,null,null,"Property Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.dGb=new A.d("Water/Sewer",null,null,null,null,null,null,null,null,null,null)
D.aLo=new A.U("Water/Sewer",D.dGb,B.S,null,y.O)
D.aMg=new A.U("Natural Gas",B.aq1,B.S,null,y.O)
D.ckl=x([D.aLo,D.aMg,H.H8,E.UJ],y.I)
D.dDM=new A.d("Deductible CAD",null,null,null,null,null,null,null,null,null,null)
D.aGo=new A.cU(D.dDM,!0)
D.clr=x([D.U7,D.aGo],y.C)
D.dDB=new A.d("Property / Unit",null,null,null,null,null,null,null,null,null,null)
D.aHJ=new A.cU(D.dDB,!1)
D.dJE=new A.d("Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aGA=new A.cU(D.dJE,!0)
D.dxM=new A.d("Lease Rent",null,null,null,null,null,null,null,null,null,null)
D.aHQ=new A.cU(D.dxM,!0)
D.dKI=new A.d("Loss-to-Lease",null,null,null,null,null,null,null,null,null,null)
D.aGI=new A.cU(D.dKI,!0)
D.drp=new A.d("Paid (est.)",null,null,null,null,null,null,null,null,null,null)
D.aHl=new A.cU(D.drp,!0)
D.e4R=new A.d("0\u201330d Late",null,null,null,null,null,null,null,null,null,null)
D.aHE=new A.cU(D.e4R,!0)
D.dyW=new A.d("31\u201360d Late",null,null,null,null,null,null,null,null,null,null)
D.aGJ=new A.cU(D.dyW,!0)
D.dRA=new A.d("60+d Late",null,null,null,null,null,null,null,null,null,null)
D.aH3=new A.cU(D.dRA,!0)
D.clM=x([D.aHJ,B.Uh,D.aGA,D.aHQ,D.aGI,D.aHl,D.aHE,D.aGJ,D.aH3,B.mk],y.C)
D.dxu=new A.d("By Occupant Headcount",null,null,null,null,null,null,null,null,null,null)
D.aMD=new A.U("By Occupant Headcount",D.dxu,B.S,null,y.O)
D.e2b=new A.d("By Square Footage",null,null,null,null,null,null,null,null,null,null)
D.aJp=new A.U("By Square Footage",D.e2b,B.S,null,y.O)
D.aN_=new A.U("Equal Split (Per Unit)",G.aqG,B.S,null,y.O)
D.drU=new A.d("50/50 Hybrid",null,null,null,null,null,null,null,null,null,null)
D.aJc=new A.U("50/50 Hybrid (SqFt + Occupants)",D.drU,B.S,null,y.O)
D.cnY=x([D.aMD,D.aJp,D.aN_,D.aJc],y.I)
D.dnq=new A.d("0% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aK3=new A.U(0,D.dnq,B.S,null,y.h)
D.diG=new A.d("5% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aMO=new A.U(5,D.diG,B.S,null,y.h)
D.dXl=new A.d("10% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aMV=new A.U(10,D.dXl,B.S,null,y.h)
D.e36=new A.d("15% Common Area",null,null,null,null,null,null,null,null,null,null)
D.aLe=new A.U(15,D.e36,B.S,null,y.h)
D.coo=x([D.aK3,D.aMO,D.aMV,D.aLe],A.b4("a5<U<ab>>"))
D.dpG=new A.d("Fixed (Semi-Annual s.6)",null,null,null,null,null,null,null,null,null,null)
D.aJA=new A.U("FixedMortgage",D.dpG,B.S,null,y.O)
D.dUT=new A.d("Variable Mortgage",null,null,null,null,null,null,null,null,null,null)
D.aIz=new A.U("VariableMortgage",D.dUT,B.S,null,y.O)
D.e4P=new A.d("HELOC (Interest-Only)",null,null,null,null,null,null,null,null,null,null)
D.aNj=new A.U("HELOC",D.e4P,B.S,null,y.O)
D.coZ=x([D.aJA,D.aIz,D.aNj],y.I)
D.a9E=x([],A.b4("a5<FJ>"))
D.cpA=x([],y.Z)
D.cOQ=new C.YA(null)
D.ahR=new C.a9s(0,0,0,0,0,D.a9E)
D.cQZ=new A.Q(B.c_,B.eW,null)
D.dL4=new A.d("No utility expenses recorded this month.",null,null,null,null,null,null,null,null,null,null)
D.cRs=new A.Q(B.c_,D.dL4,null)
D.cSi=new A.FY(!0,null)
D.cUU=new K.CJ(!0,null,null)
D.cYE=new A.e4(6,"QuickBooks Hub",B.uE)
D.d3l=new A.vW(400,16,16,1,180)
D.dtQ=new A.d("RUBS Utility Allocation Schedule CSV downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d4P=new A.bk(D.dtQ,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dKm=new A.d("Downloaded & copied Art. 1942 C.c.Q. TAL Notice!",null,null,null,null,null,null,null,null,null,null)
D.d4T=new A.bk(D.dKm,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.e2D=new A.d("QuickBooks .IIF Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d4Z=new A.bk(D.e2D,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.e2k=new A.d("Enter Current Monthly Rent (> $0) to compute the TAL rent adjustment.",null,null,null,null,null,null,null,null,null,null)
D.d6q=new A.bk(D.e2k,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dyo=new A.d("Please create or select a property before adding a mortgage or HELOC loan.",null,null,null,null,null,null,null,null,null,null)
D.d6C=new A.bk(D.dyo,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dym=new A.d("Owner Distribution Packet copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.d6Y=new A.bk(D.dym,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dLp=new A.d("QuickBooks .CSV Journal downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d7v=new A.bk(D.dLp,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dv9=new A.d("Please select a property and enter a lender name, positive balance, and interest rate.",null,null,null,null,null,null,null,null,null,null)
D.d80=new A.bk(D.dv9,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.cYu=new A.e4(2,"Owner Packet Generator",B.zM)
D.cYt=new A.e4(5,"Accounts",B.fH)
D.csH=x([D.cYu,D.cYt],y.c)
D.dac=new A.qY("Owner & Accounts",B.zM,D.csH)
D.cXR=new A.e4(0,"Rent Roll & Aging",B.uw)
D.cYy=new A.e4(1,"Payments Ledger",B.en)
D.csy=x([D.cXR,D.cYy],y.c)
D.dad=new A.qY("Rent & Payments",B.en,D.csy)
D.cYJ=new A.e4(4,"Utility Anomaly & RUBS",B.qH)
D.cuU=x([D.cYJ],y.c)
D.dae=new A.qY("Utilities & RUBS",B.qH,D.cuU)
D.djb=new A.d("Export Branded Owner Packet",null,null,null,null,null,null,null,null,null,null)
D.djv=new A.d("Previous Month",null,null,null,null,null,null,null,null,null,null)
D.dmO=new A.d("Apply Fee & Serve Pay/Quit",null,null,null,null,null,null,null,null,null,null)
D.dnu=new A.d("Export RUBS CSV",null,null,null,null,null,null,null,null,null,null)
D.dpb=new A.d("Notify Residents",null,null,null,null,null,null,null,null,null,null)
D.dpy=new A.d("Download .IIF Journal",null,null,null,null,null,null,null,null,null,null)
D.dqQ=new A.d("Utility Anomaly Monitor",null,B.bR,null,null,null,null,null,null,null,null)
D.dsB=new A.d("Commit RUBS Split to SQL",null,null,null,null,null,null,null,null,null,null)
D.dt3=new A.d("Current Month",null,null,null,null,null,null,null,null,null,null)
D.dvx=new A.d("GST/HST ITC Guardrail",null,null,null,null,null,null,null,null,null,null)
D.dwG=new A.d("Arrears Aging Buckets & Legal Notice Triage",null,B.bW,null,null,null,null,null,null,null,null)
D.dxa=new A.d("Qu\xe9bec RL-31 & TAL Grid",null,null,null,null,null,null,null,null,null,null)
D.dzC=new A.d("ITA s. 45(2)/45(3) Elections",null,null,null,null,null,null,null,null,null,null)
D.dzZ=new A.d("All Buckets",null,null,null,null,null,null,null,null,null,null)
D.dAA=new A.d("Canadian Mortgage & HELOC Ledger (CRA Form T776 Line 8710)",null,B.bW,null,null,null,null,null,null,null,null)
D.dB1=new A.d("Generate QuickBooks Desktop (.IIF) and (.CSV) General Journal entries from cloud operating expenses and tenant rent deposits.",null,B.bN,null,null,null,null,null,null,null,null)
D.dC4=new A.d("Promote Asset",null,null,null,null,null,null,null,null,null,null)
D.dC9=new A.d("Automated Late Fee Assessment & 1-Click Pay-or-Quit Notice Queue",null,B.bW,null,null,null,null,null,null,null,null)
D.dDZ=new A.d("Delete Loan",null,null,null,null,null,null,null,null,null,null)
D.dFC=new A.d("2. Tribunal administratif du logement (TAL) Rent-Fixing Grid & Art. 1942 C.c.Q. Notice",null,B.cr,null,null,null,null,null,null,null,null)
D.dGq=new A.d("Download Art. 1942 Notice",null,null,null,null,null,null,null,null,null,null)
D.dGv=new A.d("Interactive Rent Roll & Delinquency Aging Matrix (0\u201330 / 31\u201360 / 60+ Days)",null,B.bR,null,null,null,null,null,null,null,null)
D.dHF=new A.d("QuickBooks .IIF / .CSV Journal Hub",null,null,null,null,null,null,null,null,null,null)
D.dKE=new A.d("Include Operating & CapEx Expenses (with HST/GST & 50% Meals Rules)",null,null,null,null,null,null,null,null,null,null)
D.dOk=new A.d("No occupied units for this property.",null,null,null,null,null,null,null,null,null,null)
D.dOq=new A.d("1-Click CPA Audit Defense .ZIP",null,null,null,null,null,null,null,null,null,null)
D.aqQ=new A.d("Late Fee + Pay/Quit Notice",null,null,null,null,null,null,null,null,null,null)
D.dP7=new A.d("Add Mortgage / HELOC",null,null,null,null,null,null,null,null,null,null)
D.dP9=new A.d("1-Click Leak Work Order",null,null,null,null,null,null,null,null,null,null)
D.dQz=new A.d("Full ROI & tax analytics",null,null,null,null,null,null,null,null,null,null)
D.dS6=new A.d("Save Loan",null,null,null,null,null,null,null,null,null,null)
D.dTO=new A.d("Compute TAL Grid Adjustment",null,null,null,null,null,null,null,null,null,null)
D.dUQ=new A.d("Dispatch inspection",null,null,null,null,null,null,null,null,null,null)
D.dVt=new A.d("Automatically calculate Gross Collected Rent \u2212 Management Fee % \u2212 Field Tech Labor \u2212 Expenses = Net Owner Payout.",null,null,null,null,null,null,null,null,null,null)
D.dXq=new A.d("Owner Distribution Statement Ready",null,null,null,null,null,null,null,null,null,null)
D.dY4=new A.d("Include Tenant Rent Deposits (Debit Property Bank / Credit Rental Income)",null,null,null,null,null,null,null,null,null,null)
D.dYj=new A.d("Owner Fee & Holdback Controls",null,B.bR,null,null,null,null,null,null,null,null)
D.dZj=new A.d("RUBS Utility Splitter",null,B.bR,null,null,null,null,null,null,null,null)
D.e1Y=new A.d("Copy Statement",null,null,null,null,null,null,null,null,null,null)
D.e3l=new A.d("Statement Period:",null,B.av,null,null,null,null,null,null,null,null)
D.e3t=new A.d("Download .TXT",null,null,null,null,null,null,null,null,null,null)
D.e3S=new A.d("Verify Shutoffs",null,null,null,null,null,null,null,null,null,null)
D.e47=new A.d("1. Revenu Qu\xe9bec Relev\xe9 31 (RL-31) \u2014 Solidarity Tax Credit Dwelling Slips\nMust be filed with Revenu Qu\xe9bec and delivered to every tenant on the lease as of December 31 by the last day of February.",null,B.b2,null,null,null,null,null,null,null,null)})()};
(a=>{a["r+gINBeuFiqD32vlOHd9LE/rl+0="]=a.current})($__dart_deferred_initializers__);