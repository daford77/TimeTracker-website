((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,H,I,K,E,F,B={
bwu(d,e){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$bwu=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=d.w
m=m>0?m:d.x
p=y.R
o=y.z
s=A.at(["propertyId",d.b,"unitId",d.a,"propertyName",d.c,"unitName",d.d,"tenantName",d.e,"jurisdictionCode",e,"monthlyRent",m,"arrearsBalance",d.y,"daysPastDue",d.at,"deliveryMethod","Hand Delivered to Tenant","servedBy","Landlord / Property Manager"],p,o)
u=4
x=7
return A.b($.lw().a4("/api/v1/notices/generate-from-arrears",s),$async$bwu)
case 7:r=g
if(r.b===200){m=r
m=A.M(A.L(m.e)).v(0,m.w).length!==0}else m=!1
if(m){m=r
q=C.A.J(0,A.M(A.L(m.e)).v(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.f.b(q)){m=A.aY(q,p,o)
v=m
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
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$bwu,w)},
a0v(d,e,f,g){var x=0,w=A.j(y.cq),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$a0v=A.e(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:k=$.lw()
j=$.rQ
i=j==null?$.lc().a:j
j=y.R
p=y.z
o=A.C(j,p)
if(i!=null&&i>0)o.k(0,"portfolioId",i)
if(f!=null&&f>0)o.k(0,"propertyId",f)
o.k(0,"dryRunPreviewOnly",d)
if(g!=null&&C.b.j(g).length!==0)o.k(0,"rawBankOrETransferCsv",C.b.j(g))
if(e!=null&&e.length!==0){n=A.B(e)
m=n.i("y<1,Q<m,@>>")
n=A.t(new A.y(e,n.i("Q<m,@>(1)").a(new B.bwr()),m),m.i("Y.E"))
o.k(0,"entries",n)}s=o
u=4
x=7
return A.b(k.a4("/api/v1/payments/batch-reconcile",s),$async$a0v)
case 7:r=a1
if(r.b===200){k=r
k=A.M(A.L(k.e)).v(0,k.w).length!==0}else k=!1
if(k){k=r
q=C.A.J(0,A.M(A.L(k.e)).v(0,k.w),null)
if(y.P.b(q)){k=B.fn4(q)
v=k
x=1
break}else if(y.f.b(q)){k=B.fn4(A.aY(q,j,p))
v=k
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
return A.i($async$a0v,w)},
fn4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=J.ac(d),h=i.h(d,"items")
if(h==null)h=i.h(d,"Items")
x=A.a([],y.U)
if(y.j.b(h))for(w=J.an(h),v=y.f,u=y.R,t=y.z;w.u();){s=w.gF(w)
if(v.b(s)){r=A.aY(s,u,t)
q=r.h(0,"paymentId")
q=A.ad(q==null?r.h(0,"PaymentId"):q)
if(q!=null)C.d.A(q)
q=r.h(0,"unitId")
q=A.hm(q==null?r.h(0,"UnitId"):q)
p=r.h(0,"propertyName")
if(p==null)p=r.h(0,"PropertyName")
p=J.o(p==null?"":p)
o=r.h(0,"unitName")
if(o==null)o=r.h(0,"UnitName")
o=J.o(o==null?"":o)
n=r.h(0,"tenantName")
if(n==null)n=r.h(0,"TenantName")
n=J.o(n==null?"":n)
m=r.h(0,"amount")
m=A.cR(m==null?r.h(0,"Amount"):m)
l=r.h(0,"receiptNumber")
if(l==null)l=r.h(0,"ReceiptNumber")
l=J.o(l==null?"":l)
k=r.h(0,"matchConfidence")
if(k==null)k=r.h(0,"MatchConfidence")
k=J.o(k==null?"":k)
j=r.h(0,"posted")
C.c.n(x,new B.asr(q,p,o,n,m,l,k,J.D(j==null?r.h(0,"Posted"):j,!0)))}}w=i.h(d,"dryRunPreviewOnly")
J.D(w==null?i.h(d,"DryRunPreviewOnly"):w,!0)
w=i.h(d,"matchedCount")
w=A.hm(w==null?i.h(d,"MatchedCount"):w)
v=i.h(d,"unmatchedCount")
v=A.hm(v==null?i.h(d,"UnmatchedCount"):v)
u=i.h(d,"postedCount")
u=A.hm(u==null?i.h(d,"PostedCount"):u)
t=i.h(d,"totalAmountPosted")
return new B.ass(w,v,u,A.cR(t==null?i.h(d,"TotalAmountPosted"):t),x)},
bwr:function bwr(){},
JT:function JT(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
asr:function asr(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
ass:function ass(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
fAo(d,e,f){var x=null
return A.aN(x,x,!0,x,new B.f7G(f,e),d,x,!0,!0,y.y)},
f7G:function f7G(d,e){this.a=d
this.b=e},
K5:function K5(d,e,f){this.c=d
this.d=e
this.a=f},
agH:function agH(d,e,f,g){var _=this
_.d=d
_.e=e
_.f="Auto"
_.w=_.r=!1
_.x=null
_.y=f
_.z=g
_.c=_.a=null},
ciG:function ciG(){},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciJ:function ciJ(d){this.a=d},
ciK:function ciK(d,e){this.a=d
this.b=e},
ciE:function ciE(d){this.a=d},
ciF:function ciF(d,e){this.a=d
this.b=e},
ciT:function ciT(){},
ciU:function ciU(d){this.a=d},
ciS:function ciS(d,e){this.a=d
this.b=e},
ciV:function ciV(d,e){this.a=d
this.b=e},
ciR:function ciR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ciN:function ciN(d,e){this.a=d
this.b=e},
ciM:function ciM(d,e,f){this.a=d
this.b=e
this.c=f},
ciO:function ciO(d){this.a=d},
ciP:function ciP(){},
ciQ:function ciQ(d,e){this.a=d
this.b=e},
ciL:function ciL(d,e,f){this.a=d
this.b=e
this.c=f},
ciW:function ciW(d,e){this.a=d
this.b=e},
ciX:function ciX(d){this.a=d},
fPx(d){return new B.Hg(d,null)},
fiS(d,e,f,g,h,i){var x,w,v=null,u=A.dG(e.E(0.14),A.R(f,e,v,v),v,22),t=y.e.i("aM.T"),s=C.cv.h(0,t.a(700))
s.toString
s=A.c(h,v,v,v,v,A.K(v,v,s,v,v,v,v,v,v,v,v,12,v,v,C.a4,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=A.c(i,v,v,v,v,A.aB(A.K(v,v,e,v,v,v,v,v,v,v,v,20,v,v,C.K,v,v,!0,v,v,v,v,v,v,v,v)),v,v,v)
t=C.cv.h(0,t.a(600))
t.toString
w=y.p
return A.aU(A.av(new A.P(C.a7,A.E(A.a([u,C.hN,A.a1(A.z(A.a([s,C.ar,x,C.bz,A.c(g,v,v,v,v,A.aB(A.K(v,v,t,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)),v,v,v)],w),C.u,C.h,C.j,0,C.l),1)],w),C.m,C.h,C.j,0,v),v),v,v,1,v,v,v),v,300)},
fVM(d,e){var x,w,v=null,u=A.a_(12),t=C.au.E(0.45),s=y.p
s=A.a([A.E(A.a([D.a3d,C.O,A.a1(A.c("Pending Tenant Portal Payment Submissions ("+d.x.length+") \u2014 1-Click Reconciliation",v,v,v,v,C.bV,v,v,v),1)],s),C.m,C.h,C.j,0,v),C.V],s)
x=d.x
w=A.B(x)
C.c.q(s,new A.y(x,w.i("x(1)").a(new B.ecN(d)),w.i("y<1,x>")))
return A.av(new A.P(C.a7,A.z(s,C.u,C.h,C.j,0,C.l),v),v,v,2,v,v,new A.cG(u,new A.bv(t,1.5,C.ag,-1)))},
a5f(d,e,f){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m,l
var $async$a5f=A.e(function(g,h){if(g===1)return A.f(h,w)
for(;;)switch(x){case 0:m=y.M
l=m.a(new B.edl(d,e))
if(d.c!=null)d.l(l)
l=$.eg()
u=e.a
t=e.r
x=3
return A.b(l.yg(f,t,u,f?"Reconciled from Interactive Rent Roll":"Declined from Interactive Rent Roll"),$async$a5f)
case 3:s=h
l=$.mr()
r=f?"TenantPaymentApproved":"TenantPaymentDeclined"
q=d.d
p=e.d
if(f){o=q.R(t)
n=s==null?null:s.at
if(n==null)n="Generated"
n="Approved "+o+" for "+p+" ("+e.f+") \u2022 Receipt "+n
o=n}else o="Declined "+q.R(t)+" submission for "+p
x=4
return A.b(l.oI(u,"TenantPaymentSubmission",r,e.c,o),$async$a5f)
case 4:if(d.c==null){x=1
break}d.l(m.a(new B.edm(d,e)))
x=5
return A.b(d.lU(),$async$a5f)
case 5:m=d.c
if(m==null){x=1
break}m=m.G(y.q).f
if(f){l=q.R(t)
u=s==null?null:s.at
if(u==null)u=""
u="\u2705 Approved "+l+" for "+p+" & posted Receipt "+u+"!"
l=u}else l="Declined payment submission for "+p+"."
l=A.c(l,null,null,null,null,null,null,null,null)
u=y.e.i("aM.T")
if(f){u=C.aA.h(0,u.a(700))
u.toString}else{u=C.aX.h(0,u.a(700))
u.toString}m.N(A.aL(null,null,null,u,null,C.k,null,l,null,C.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a5f,w)},
aQa(d,e){return B.fVN(d,e)},
fVN(d,e){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$aQa=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:v={}
u=A.B(e)
t=u.i("G<1>")
s=A.t(new A.G(e,u.i("w(1)").a(new B.ed3()),t),t.i("q.E"))
r=s.length!==0?s:e
v.a=null
u=$.ar()
v.b=!1
v.c=v.d=null
t=d.c
t.toString
x=2
return A.b(A.aN(null,null,!0,null,new B.ed4(v,r,new A.H(C.M,u),new A.H(C.M,u),new A.H(C.M,u),new A.H(C.M,u),new A.H(C.M,u),new A.H(C.M,u),d),t,null,!0,!0,y.H),$async$aQa)
case 2:return A.h(null,w)}})
return A.i($async$aQa,w)},
aQb(d,e){return B.fVO(d,e)},
fVO(d,e){var x=0,w=A.j(y.H),v,u,t,s,r
var $async$aQb=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:u={}
t=new A.Z(Date.now(),0,!1)
s=C.b.c_(C.r.t(A.cm(t)),2,"0")
r=$.ar()
u.a=e.length!==0?C.c.gS(e).a:null
u.b=!1
u.c=u.d=u.e=null
v=d.c
v.toString
x=2
return A.b(A.aN(null,null,!0,null,new B.edk(u,new A.H(new A.as(""+A.bt(t)+"-"+s,C.R,C.P),r),new A.H(new A.as("0.00",C.R,C.P),r),new A.H(C.M,r),d,e,t),v,null,!0,!0,y.H),$async$aQb)
case 2:return A.h(null,w)}})
return A.i($async$aQb,w)},
Hg:function Hg(d,e){this.c=d
this.a=e},
amd:function amd(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=null
_.x=f
_.y=g
_.z="All"
_.Q=null
_.as=!1
_.at="ON"
_.ax=h
_.ay=!1
_.c=_.a=null},
eaX:function eaX(d){this.a=d},
eaY:function eaY(d,e,f){this.a=d
this.b=e
this.c=f},
eaV:function eaV(){},
eaW:function eaW(d){this.a=d},
eaU:function eaU(d){this.a=d},
eaZ:function eaZ(d,e){this.a=d
this.b=e},
eaT:function eaT(d,e){this.a=d
this.b=e},
eaS:function eaS(){},
eaO:function eaO(d){this.a=d},
eaP:function eaP(d){this.a=d},
eaQ:function eaQ(d){this.a=d},
eaR:function eaR(d){this.a=d},
eaL:function eaL(){},
eaM:function eaM(d,e){this.a=d
this.b=e},
eaN:function eaN(d){this.a=d},
ec6:function ec6(){},
ec7:function ec7(){},
ec8:function ec8(){},
ecj:function ecj(){},
ecu:function ecu(){},
ecE:function ecE(){},
ecF:function ecF(d){this.a=d},
ebY:function ebY(d,e){this.a=d
this.b=e},
ecG:function ecG(d,e){this.a=d
this.b=e},
ecH:function ecH(d,e){this.a=d
this.b=e},
ecI:function ecI(d){this.a=d},
ecJ:function ecJ(d){this.a=d},
ecf:function ecf(d){this.a=d},
ecK:function ecK(d){this.a=d},
ec9:function ec9(d,e){this.a=d
this.b=e},
eca:function eca(d,e,f){this.a=d
this.b=e
this.c=f},
ecb:function ecb(d,e){this.a=d
this.b=e},
ecc:function ecc(d,e){this.a=d
this.b=e},
ecd:function ecd(d,e,f){this.a=d
this.b=e
this.c=f},
ece:function ece(d,e,f){this.a=d
this.b=e
this.c=f},
ecg:function ecg(d,e){this.a=d
this.b=e},
eci:function eci(d){this.a=d},
ebW:function ebW(){},
ech:function ech(d){this.a=d},
ebX:function ebX(){},
eck:function eck(){},
ecl:function ecl(d){this.a=d},
ebV:function ebV(d,e){this.a=d
this.b=e},
ecm:function ecm(d){this.a=d},
ebU:function ebU(d,e){this.a=d
this.b=e},
ecn:function ecn(d){this.a=d},
ebT:function ebT(d){this.a=d},
eco:function eco(d){this.a=d},
ec5:function ec5(d,e){this.a=d
this.b=e},
ebP:function ebP(d,e){this.a=d
this.b=e},
ecp:function ecp(d){this.a=d},
ec4:function ec4(d){this.a=d},
ecq:function ecq(d,e){this.a=d
this.b=e},
ecr:function ecr(d,e){this.a=d
this.b=e},
ecs:function ecs(d,e,f){this.a=d
this.b=e
this.c=f},
ect:function ect(d,e){this.a=d
this.b=e},
ecv:function ecv(d,e){this.a=d
this.b=e},
ecw:function ecw(d,e,f){this.a=d
this.b=e
this.c=f},
ecx:function ecx(d,e,f){this.a=d
this.b=e
this.c=f},
ecy:function ecy(d,e){this.a=d
this.b=e},
ecz:function ecz(d){this.a=d},
ecA:function ecA(d){this.a=d},
ecB:function ecB(d,e){this.a=d
this.b=e},
ec_:function ec_(d,e){this.a=d
this.b=e},
ebO:function ebO(d,e,f){this.a=d
this.b=e
this.c=f},
ec0:function ec0(d,e){this.a=d
this.b=e},
ec1:function ec1(d,e){this.a=d
this.b=e},
ec2:function ec2(d,e,f){this.a=d
this.b=e
this.c=f},
ec3:function ec3(d){this.a=d},
ecC:function ecC(){},
ecD:function ecD(d,e){this.a=d
this.b=e},
ebQ:function ebQ(d,e){this.a=d
this.b=e},
ebN:function ebN(d,e,f){this.a=d
this.b=e
this.c=f},
ebR:function ebR(d,e){this.a=d
this.b=e},
ebS:function ebS(d,e){this.a=d
this.b=e},
ebZ:function ebZ(d,e,f){this.a=d
this.b=e
this.c=f},
ebL:function ebL(d){this.a=d},
ebM:function ebM(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ebK:function ebK(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ebw:function ebw(){},
ebx:function ebx(d,e){this.a=d
this.b=e},
eby:function eby(d){this.a=d},
ebC:function ebC(){},
ebD:function ebD(d,e){this.a=d
this.b=e},
ebv:function ebv(d,e){this.a=d
this.b=e},
ebE:function ebE(d,e){this.a=d
this.b=e},
ebu:function ebu(d){this.a=d},
ebF:function ebF(d,e){this.a=d
this.b=e},
ebt:function ebt(d){this.a=d},
ebG:function ebG(d,e){this.a=d
this.b=e},
ebs:function ebs(d,e){this.a=d
this.b=e},
ebH:function ebH(d,e,f){this.a=d
this.b=e
this.c=f},
ebI:function ebI(d,e,f){this.a=d
this.b=e
this.c=f},
ebJ:function ebJ(d){this.a=d},
ebz:function ebz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ebA:function ebA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ebB:function ebB(d,e){this.a=d
this.b=e},
ebq:function ebq(){},
ebr:function ebr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ebp:function ebp(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ebc:function ebc(d){this.a=d},
ebd:function ebd(d){this.a=d},
ebe:function ebe(d,e){this.a=d
this.b=e},
ebb:function ebb(d,e){this.a=d
this.b=e},
ebh:function ebh(d,e,f){this.a=d
this.b=e
this.c=f},
eba:function eba(d,e){this.a=d
this.b=e},
eb1:function eb1(){},
ebi:function ebi(d,e){this.a=d
this.b=e},
eb9:function eb9(d){this.a=d},
ebk:function ebk(){},
ebj:function ebj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eb7:function eb7(d,e,f){this.a=d
this.b=e
this.c=f},
eb0:function eb0(d,e,f){this.a=d
this.b=e
this.c=f},
eb8:function eb8(d){this.a=d},
eb_:function eb_(){},
ebl:function ebl(d,e,f){this.a=d
this.b=e
this.c=f},
eb6:function eb6(d,e){this.a=d
this.b=e},
ebm:function ebm(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
eb4:function eb4(d){this.a=d},
eb5:function eb5(d,e){this.a=d
this.b=e},
ebo:function ebo(){},
ebn:function ebn(d,e){this.a=d
this.b=e},
ebf:function ebf(d){this.a=d},
ebg:function ebg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
eb2:function eb2(d){this.a=d},
eb3:function eb3(d){this.a=d},
ecN:function ecN(d){this.a=d},
ecL:function ecL(d,e){this.a=d
this.b=e},
ecM:function ecM(d,e){this.a=d
this.b=e},
edl:function edl(d,e){this.a=d
this.b=e},
edm:function edm(d,e){this.a=d
this.b=e},
ed3:function ed3(){},
ed4:function ed4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
ed2:function ed2(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
ecX:function ecX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ecU:function ecU(){},
ecV:function ecV(d){this.a=d},
ecW:function ecW(d,e,f,g,h,i,j,k,l,m){var _=this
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
ecY:function ecY(){},
ecZ:function ecZ(d,e){this.a=d
this.b=e},
ecT:function ecT(d,e){this.a=d
this.b=e},
ed_:function ed_(d){this.a=d},
ed0:function ed0(d,e,f,g,h,i,j,k,l,m){var _=this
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
ecR:function ecR(d){this.a=d},
ecS:function ecS(d,e){this.a=d
this.b=e},
ed1:function ed1(d,e,f,g,h,i,j,k,l,m){var _=this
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
ecO:function ecO(d){this.a=d},
ecP:function ecP(d){this.a=d},
ecQ:function ecQ(d,e){this.a=d
this.b=e},
edk:function edk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
edj:function edj(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
edc:function edc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
eda:function eda(d){this.a=d},
edb:function edb(d,e,f){this.a=d
this.b=e
this.c=f},
edd:function edd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ed8:function ed8(d){this.a=d},
ed9:function ed9(d,e,f){this.a=d
this.b=e
this.c=f},
ede:function ede(){},
edf:function edf(d,e){this.a=d
this.b=e},
ed7:function ed7(d,e){this.a=d
this.b=e},
edg:function edg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ed5:function ed5(d){this.a=d},
ed6:function ed6(d,e,f){this.a=d
this.b=e
this.c=f},
edh:function edh(d){this.a=d},
edi:function edi(d){this.a=d},
aWx(d,e,f,g){var x=0,w=A.j(y.H)
var $async$aWx=A.e(function(h,i){if(h===1)return A.f(i,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aN(null,null,!0,null,new B.fbb(f,g,e),d,null,!0,!0,y.H),$async$aWx)
case 2:return A.h(null,w)}})
return A.i($async$aWx,w)},
fbb:function fbb(d,e,f){this.a=d
this.b=e
this.c=f},
OW:function OW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amv:function amv(d,e,f,g,h){var _=this
_.d=d
_.e=$
_.r=_.f=null
_.w="Enbridge Natural Gas"
_.x="SquareFootage"
_.Q=_.y=!0
_.as=e
_.at=f
_.ax=g
_.CW=_.ch=_.ay=!1
_.cx=null
_.cy=h
_.c=_.a=null},
ejP:function ejP(d){this.a=d},
ejO:function ejO(d,e,f){this.a=d
this.b=e
this.c=f},
ejo:function ejo(d){this.a=d},
ejp:function ejp(d,e){this.a=d
this.b=e},
ejl:function ejl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ejq:function ejq(d){this.a=d},
ejr:function ejr(d,e){this.a=d
this.b=e},
ejs:function ejs(d){this.a=d},
ejm:function ejm(d){this.a=d},
ejn:function ejn(d){this.a=d},
ejB:function ejB(d){this.a=d},
ejC:function ejC(d,e){this.a=d
this.b=e},
ejA:function ejA(d){this.a=d},
ejz:function ejz(d,e,f){this.a=d
this.b=e
this.c=f},
ejD:function ejD(d,e){this.a=d
this.b=e},
ejy:function ejy(d,e){this.a=d
this.b=e},
ejG:function ejG(d){this.a=d},
ejx:function ejx(d,e){this.a=d
this.b=e},
ejH:function ejH(d){this.a=d},
ejw:function ejw(d,e){this.a=d
this.b=e},
ejI:function ejI(d){this.a=d},
ejJ:function ejJ(d){this.a=d},
ejK:function ejK(d){this.a=d},
ejL:function ejL(d){this.a=d},
ejv:function ejv(d,e){this.a=d
this.b=e},
ejM:function ejM(d){this.a=d},
eju:function eju(d,e){this.a=d
this.b=e},
ejN:function ejN(d,e){this.a=d
this.b=e},
ejt:function ejt(d,e){this.a=d
this.b=e},
ejE:function ejE(d,e){this.a=d
this.b=e},
ejF:function ejF(d){this.a=d}},D,L,M
J=c[1]
A=c[0]
C=c[2]
G=c[48]
H=c[42]
I=c[36]
K=c[23]
E=c[38]
F=c[46]
B=a.updateHolder(c[12],B)
D=c[45]
L=c[44]
M=c[47]
B.JT.prototype={
ad(){var x=this,w=A.C(y.R,y.z)
w.k(0,"unitId",x.a)
w.k(0,"senderOrTenantName",x.b)
w.k(0,"amount",x.c)
w.k(0,"paymentMethod",x.d)
w.k(0,"receiptOrReference",x.e)
return w},
gaS(){return this.a}}
B.asr.prototype={
gaS(){return this.b},
gbw(d){return this.c},
gbF(){return this.d}}
B.ass.prototype={}
B.K5.prototype={
a0(){var x=y.S
return new B.agH(new A.kz(new A.aq()),new A.H(C.M,$.ar()),A.C(x,x),A.b7(x))},
gai(){return this.d}}
B.agH.prototype={
B(){var x=this.e
x.K$=$.ar()
x.I$=0
this.af()},
bPr(){var x,w,v,u,t,s,r=this,q="Chequing,00192-4812091,",p=A.a(["Account Type,Account Number,Transaction Date,Cheque Number,Description 1,Description 2,CAD$,USD$"],y.s),o=C.c.gS(new A.Z(Date.now(),0,!1).a3().split("T")),n=r.a.c,m=A.B(n),l=m.i("G<1>")
l=A.tz(new A.G(n,m.i("w(1)").a(new B.ciG()),l),3,l.i("q.E"))
x=A.t(l,A.F(l).i("q.E"))
n=x.length
if(n!==0)for(m=q+o+',,"e-Transfer - Autodeposit","',w=101,v=0;v<x.length;x.length===n||(0,A.X)(x),++v,w=s){u=x[v]
t=u.e
t=C.b.j(t).length!==0&&t.toLowerCase()!=="vacant"?t:u.d
s=w+1
C.c.n(p,m+t+" CA9928"+w+'",'+C.d.p(u.w,2)+",")}else C.c.n(p,q+o+',,"e-Transfer - Autodeposit","ALEX TREMBLAY UNIT 2 CA9928101",1850.00,')
C.c.n(p,q+o+',,"Hydro One Bill Payment","OUTGOING DEBIT",-142.30,')
r.l(new B.ciH(r,p))
r.Pj()},
a2R(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$a2R=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.vc(L.NQ,null,C.fS),$async$a2R)
case 7:r=e
if(r==null){x=1
break}s.l(new B.ciI(s,r))
x=8
return A.b(s.Pj(),$async$a2R)
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.aa(n)
o=s.c
if(o==null){x=1
break}o.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c(A.xA("Could not read CSV file",q),null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a2R,w)},
Pj(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Pj=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.e
if(C.b.j(r.a.a).length===0){x=1
break}u.l(new B.ciJ(u))
t=u.a.d
x=3
return A.b(u.d.cbx(u.f,!0,t,r.a.a),$async$Pj)
case 3:s=e
if(u.c==null){x=1
break}u.l(new B.ciK(u,s))
case 1:return A.h(v,w)}})
return A.i($async$Pj,w)},
a_l(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a_l=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:h=u.x
if(h==null||h.y.length===0){x=1
break}t=A.a([],y.Z)
for(s=h.y,r=s.length,q=y.R,p=y.z,o=u.y,n=u.z,m=0;m<s.length;s.length===r||(0,A.X)(s),++m){l=s[m]
k=l.a
if(n.m(0,k)||l.ax)continue
j=o.h(0,k)
if(j==null)j=l.c
if(j<=0)continue
C.c.n(t,A.at(["unitId",j,"transactionDate",l.w,"senderOrTenantName",l.r,"rawMemo",l.x,"amount",l.y,"receiptOrReference",l.z],q,p))}if(t.length===0){u.c.G(y.q).f.N(D.dd7)
x=1
break}u.l(new B.ciE(u))
s=u.a.d
x=3
return A.b(u.d.cbw(h.b,!1,t,s),$async$a_l)
case 3:i=e
if(u.c==null){x=1
break}u.l(new B.ciF(u,i))
x=i!=null?4:5
break
case 4:s=i.x
x=s.length!==0?6:7
break
case 6:x=8
return A.b(A.cQ(new A.cO(s)),$async$a_l)
case 8:case 7:s=u.c
if(s==null){x=1
break}s.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c("Posted "+i.r+" rent payment(s) ($"+C.d.p(i.w,2)+" CAD) & copied Canadian Rent Receipts to clipboard!",null,null,null,null,null,null,null,null),null,C.kw,null,null,null,null,null,null,null,null,null,null))
s=u.c
s.toString
A.T(s,!1).M(!0,y.y)
case 5:case 1:return A.h(v,w)}})
return A.i($async$a_l,w)},
c65(d){var x=y.e.i("aM.T")
switch(d){case"Exact":x=C.aA.h(0,x.a(700))
x.toString
return x
case"Probable":x=C.bR.h(0,x.a(800))
x.toString
return x
default:x=C.aX.h(0,x.a(700))
x.toString
return x}},
P(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.x,m=A.bs(d,C.aP,y.w).w,l=p.f,k=y.aQ
k=A.t(new A.y(D.coU,y.a.a(new B.ciT()),k),k.i("Y.E"))
l=A.aU(A.aT(D.bus,l,!0,!1,k,o,new B.ciU(p),o,y.R),o,220)
k=A.aG(C.M5,o,D.dFB,p.gbVD(),o)
x=A.aG(C.r9,o,D.dxY,p.gbPq(),o)
w=p.r
v=w?o:p.gbyR()
u=y.p
v=A.a([A.a6(C.N,A.a([l,k,x,A.bh(D.bdS,o,A.c(w?"Matching...":"Parse & Match Rent Roll",o,o,o,o,o,o,o,o),v,o)],u),C.Y,8,8),C.V,A.a2(o,C.v,!1,o,!0,C.k,o,A.a3(),p.e,o,o,o,o,o,2,D.bqB,C.n,!0,o,!0,o,!1,o,C.D,o,o,o,o,o,o,o,o,4,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.x,o,o,o,o,o,o,o,o,o,o,o,C.hu,!0,C.p,o,C.E,o,o,o,o),C.V],u)
l=n!=null
if(l){k=C.aG.E(0.08)
x=A.a_(8)
w=A.c("Format: "+n.b,o,o,o,o,C.el,o,o,o)
t=n.d
s=y.e.i("aM.T")
s.a(800)
r=C.aA.h(0,800)
r.toString
r=A.c("Exact Matches: "+t,o,o,o,o,A.K(o,o,r,o,o,o,o,o,o,o,o,12.5,o,o,C.a4,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
t=n.e
s=C.bR.h(0,s.a(900))
s.toString
s=A.c("Probable: "+t,o,o,o,o,A.K(o,o,s,o,o,o,o,o,o,o,o,12.5,o,o,C.a4,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
t=n.f
q=C.aX.h(0,800)
q.toString
x=A.a7(o,A.a6(C.N,A.a([w,r,s,A.c("Unmatched: "+t,o,o,o,o,A.K(o,o,q,o,o,o,o,o,o,o,o,12.5,o,o,C.a4,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),C.W,6,16),C.C,o,o,new A.ab(k,o,o,x,o,o,C.F),o,o,o,o,C.cJ,o,o,o)
k=n.y.length
C.c.q(v,A.a([x,C.Q,A.a1(k===0?D.aBN:A.hw(o,new B.ciV(p,n),k,o,o,!1),1)],u))}else v.push(D.aW7)
k=A.aU(A.z(v,C.a8,C.h,C.j,0,C.l),o,17976931348623157e292)
u=A.a([],u)
if(l&&n.x.length!==0)u.push(A.bO(C.jK,D.dtU,new B.ciW(n,d),o))
u.push(A.aI(!1,C.a6,o,o,!0,o,o,new B.ciX(d),o,o))
x=p.w
l=x||!l||n.y.length===0?o:p.gbzM()
u.push(A.aV(D.be2,o,A.c(x?"Posting Rent Roll Batch...":"1-Click Approve & Post Matched Payments",o,o,o,o,o,o,o,o),l,o))
return A.aS(u,o,new A.aQ(new A.b6(0,920,0,m.a.b*0.84),k,o),o,o,o,!1,o,D.d4h,o)}}
B.Hg.prototype={
a0(){var x=A.na(null,null,"$"),w=y.S
return new B.amd(x,new A.H(C.M,$.ar()),C.wQ,A.b7(w),A.b7(w))}}
B.amd.prototype={
a9(){var x,w=this
w.ac()
x=w.a.c
if(x==null){x=$.dM().a
if(typeof x!=="number")return x.aj()
if(!(x>0))x=null}w.Q=x
$.dS().ao(0,w.gayA())
$.dM().ao(0,w.gaW2())
w.lU()},
bSw(){var x,w=this
if(w.c==null)return
x=$.dM().a
w.Q=x>0?x:w.a.c
w.lU()},
B(){var x,w=this
$.dS().a6(0,w.gayA())
$.dM().a6(0,w.gaW2())
x=w.e
x.K$=$.ar()
x.I$=0
w.af()},
lU(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lU=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new B.eaX(s))
u=4
r=$.dS().a
x=7
return A.b(A.d4(A.a([K.aBz(r,s.Q),$.eg().bf3(s.Q,"Pending")],y.T),y.z),$async$lU)
case 7:q=e
p=y.d4.a(J.l(q,0))
o=y.g.a(J.l(q,1))
if(s.c==null){x=1
break}s.l(new B.eaY(s,p,o))
u=2
x=6
break
case 4:u=3
l=t.pop()
n=A.aa(l)
if(s.c==null){x=1
break}s.l(new B.eaZ(s,n))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$lU,w)},
gbEL(){var x,w=this.w,v=w==null?null:w.z
if(v==null)v=E.csg
w=A.B(v)
x=w.i("G<1>")
w=A.t(new A.G(v,w.i("w(1)").a(new B.eaT(this,C.b.j(this.e.a.a).toLowerCase())),x),x.i("q.E"))
return w},
RV(d){return this.bE8(y.c.a(d))},
bE8(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$RV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:for(t=d.length,s=y.L,r=0,q="Property,Unit,Tenant,Occupied,BaseRent,MarketRent,CollectedThisMonth,CollectedYTD,ArrearsBalance,DaysPastDue,AgingBucket,RecommendedNotice\n";r<d.length;d.length===t||(0,A.X)(d),++r,q=o){p=d[r]
o=new B.eaS()
n=o.$1(p.c)
m=o.$1(p.d)
l=o.$1(p.e)
k=p.f?"Yes":"No"
o=q+(C.c.Y(A.a([n,m,l,k,C.d.p(p.w,2),C.d.p(p.x,2),C.d.p(p.z,2),C.d.p(p.Q,2),C.d.p(p.y,2),p.at,o.$1(p.ax),o.$1(p.ay)],s),",")+"\n")}j=q.charCodeAt(0)==0?q:q
x=3
return A.b(A.cQ(new A.cO(j)),$async$RV)
case 3:x=4
return A.b(A.fM(j,"Rent_Roll_Arrears_"+A.bN("yyyyMMdd",null).R(new A.Z(Date.now(),0,!1))+".csv","text/csv;charset=utf-8","Rent Roll & Delinquency Aging Export",null),$async$RV)
case 4:t=u.c
if(t==null){x=1
break}t.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c("Exported "+d.length+" Rent Roll & Arrears rows to CSV (and copied to clipboard)!",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$RV,w)},
ZW(d){return this.bsR(y.c.a(d))},
bsR(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$ZW=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:q=A.B(d)
p=q.i("G<1>")
o=A.t(new A.G(d,q.i("w(1)").a(new B.eaO(u)),p),p.i("q.E"))
if(o.length===0){x=1
break}u.l(new B.eaP(u))
t=A.a([],y.Z)
q=o.length,s=0
case 3:if(!(s<o.length)){x=5
break}x=6
return A.b(B.bwu(o[s],u.at),$async$ZW)
case 6:r=f
if(r!=null)C.c.n(t,r)
case 4:o.length===q||(0,A.X)(o),++s
x=3
break
case 5:if(u.c==null){x=1
break}u.l(new B.eaQ(u))
if(t.length===0){u.c.G(y.q).f.N(D.dbo)
x=1
break}q=u.c
q.toString
x=7
return A.b(A.aN(null,null,!0,null,new B.eaR(t),q,null,!0,!0,y.H),$async$ZW)
case 7:u.lU()
case 1:return A.h(v,w)}})
return A.i($async$ZW,w)},
P(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5=a3.w,a6=a3.gbEL(),a7=y.R,a8=A.C(y.S,a7),a9=a5==null,b0=!a9
if(b0)for(x=a5.z,w=x.length,v=0;v<x.length;x.length===w||(0,A.X)(x),++v){u=x[v]
t=u.b
if(t>0)a8.k(0,t,u.c)}s=b0&&a5.c>0?a5.d/a5.c*100:0
r=A.bs(b1,C.aP,y.w).w.a.a<960
b0=y.i
q=C.c.b3(a6,0,new B.ec6(),b0)
p=C.c.b3(a6,0,new B.ec7(),b0)
o=C.c.b3(a6,0,new B.ec8(),b0)
n=C.c.b3(a6,0,new B.ecj(),b0)
m=C.c.b3(a6,0,new B.ecu(),b0)
b0=A.B(a6)
x=b0.i("w(1)")
w=b0.i("G<1>")
l=new A.G(a6,x.a(new B.ecE()),w).gH(0)
t=y.p
a7=A.a([new A.kV(A.hR(a4,a4,a4,a4,!1,!1,D.c9H,new B.ecF(a3),a4,a4,a3.at,a7),a4)],t)
k=y.e
j=k.i("aM.T")
if(r){j=C.aA.h(0,j.a(700))
j.toString
a7.push(new A.xB(a4,a4,a4,a4,C.Bv,a4,new B.ecG(a3,b1),"Post Expected Rent",a4,a4,A.zF(a4,j,a4,a4,a4,a4,a4,C.ad,a4,a4,a4,a4,a4,a4,a4,a4,a4),C.efE,a4))}else{j=C.aA.h(0,j.a(700))
j.toString
a7.push(A.aV(C.Bv,a4,C.arL,new B.ecH(a3,b1),A.cD(j,C.ad,a4,a4,a4,a4,a4)))}if(r)a7.push(A.awA(D.a18,new B.ecI(b1),"Record Payment"))
else a7.push(A.bh(D.a18,a4,E.ati,new B.ecJ(b1),a4))
a7.push(C.O)
j=a6.length===0
i=A.dD(D.dAP,D.b59,j?a4:new B.ec9(a3,a6),a4)
h=A.dD(D.dO7,F.LR,j?a4:new B.eca(a3,b1,a6),a4)
g=A.dD(D.ar4,C.a0f,j?a4:new B.ecb(a3,a6),a4)
f=A.dD(D.dsC,C.vI,new B.ecc(a3,a6),a4)
e=A.dD(D.atq,C.oT,new B.ecd(a3,a6,b1),a4)
d=A.dD(D.doE,D.b5u,new B.ece(a3,b1,a6),a4)
a7.push(A.oj(new B.ecf(r),a4,A.a([D.cVK,i,h,g,C.zc,D.cUU,f,e,d,C.zc,D.cUQ,A.dD(D.dWe,C.n6,j?a4:new B.ecg(a3,a6),a4)],t),a4))
i=a3.gayA()
a7.push(A.au(a4,a4,a4,C.d_,a4,a4,i,a4,a4,a4,"Refresh Rent Roll from cloud",a4))
if(a3.f)a9=C.tg
else{j=a3.r
if(j!=null)a9=new A.eC("Could not load Rent Roll",a4,j,i,"Retry",a4)
else{j=a3.d
i=a9?a4:a5.f
i=j.R(i==null?0:i)
h=a9?a4:a5.d
if(h==null)h=0
g=a9?a4:a5.c
if(g==null)g=0
i=B.fiS(a3,C.aG,C.iw,""+h+" of "+g+" units occupied ("+C.d.p(s,0)+"%)","Scheduled Monthly Rent",i)
h=a9?a4:a5.r
h=j.R(h==null?0:h)
g=a9?a4:a5.w
g=j.R(g==null?0:g)
k=k.i("aM.T")
k.a(700)
f=C.aA.h(0,700)
f.toString
h=B.fiS(a3,f,C.AL,"YTD Collected: "+g,"Collected This Month",h)
g=a9?a4:a5.x
g=j.R(g==null?0:g)
f=a9?a4:a5.e
if(f==null)f=0
e=a9?a4:a5.x
if((e==null?0:e)>0){e=C.aX.h(0,700)
e.toString}else e=C.au
g=A.a([A.a6(C.N,A.a([i,h,B.fiS(a3,e,C.bB,""+f+" delinquent unit(s) requiring action","Total Arrears Balance",g)],t),C.W,14,14)],t)
if(a3.x.length!==0)C.c.q(g,A.a([C.Z,B.fVM(a3,b1)],t))
g.push(C.ht)
i=a3.e
i=A.a2(a4,C.v,!1,a4,!0,C.k,a4,A.a3(),i,a4,a4,a4,a4,a4,2,A.bk(a4,C.q,a4,a4,a4,a4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!0,a4,a4,"Search Property, Unit, Tenant, or Notice Type",!0,!0,!1,a4,C.jf,a4,a4,a4,a4,a4,a4,i.a.a.length!==0?A.au(a4,a4,a4,C.vV,a4,a4,new B.ech(a3),a4,a4,a4,"Clear rent roll search",a4):a4,a4,a4,a4,a4,a4),C.n,!0,a4,!0,a4,!1,a4,C.D,a4,a4,a4,a4,a4,a4,a4,a4,1,a4,a4,!1,"\u2022",a4,new B.eci(a3),a4,a4,a4,!1,a4,a4,!1,a4,!0,a4,C.x,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!0,C.p,a4,C.E,a4,a4,a4,a4)
h=a8.aD(0,a3.Q)?a3.Q:a4
f=A.a([C.ks],y.Y)
e=a8.$ti.i("bg<1,2>")
C.c.q(f,A.b_(new A.bg(a8,e),e.i("V<v?>(q.E)").a(new B.eck()),e.i("q.E"),y.n))
f=A.a([i,A.E(A.a([A.a1(A.aT(C.wg,h,!0,!1,f,a4,new B.ecl(a3),a4,y.I),1),C.ap,A.cT(C.jJ,a4,D.dtP,new B.ecm(a3),a3.as,a4,a4,a4)],t),C.m,C.h,C.j,0,a4)],t)
i=a9?a4:a5.z.length
i=A.a([D.eaE,A.cJ(a4,a4,A.c("All ("+(i==null?0:i)+")",a4,a4,a4,a4,a4,a4,a4,a4),a4,new B.ecn(a3),a3.z==="All",a4,a4,a4)],t)
if(a9)a9=a4
else{a9=a5.y
a9=a9.gd4(a9)}if(a9==null)a9=D.csf
C.c.q(i,J.bb(a9,new B.eco(a3),y.c7))
i.push(A.cJ(a4,a4,D.dyr,a4,new B.ecp(a3),a3.z==="Vacant",a4,a4,a4))
a9=a3.ax
if(a9.a!==0){h=C.aX.h(0,700)
h.toString
h=A.cD(h,a4,a4,a4,a4,a4,a4)
e=a3.ay
d=e?a4:new B.ecq(a3,a6)
e=e?C.xG:C.jJ
C.c.q(i,A.a([C.O,A.aV(e,a4,A.c("Batch Issue "+a9.a+" Statutory Notice(s) ("+a3.at+")",a4,a4,a4,a4,a4,a4,a4,a4),d,h)],t))}a9=A.a6(C.N,i,C.Y,8,8)
i=a6.length===0
h=A.ce(D.b8J,a4,C.aru,i?a4:new B.ecr(a3,a6),a4,a4,a4)
e=A.ce(D.bcd,a4,D.e95,i?a4:new B.ecs(a3,b1,a6),a4,a4,a4)
d=A.ce(D.bbB,a4,D.ar4,i?a4:new B.ect(a3,a6),a4,a4,a4)
a0=A.ce(D.bhe,a4,D.dHR,new B.ecv(a3,a6),a4,a4,a4)
a1=A.ce(C.i7,a4,D.atq,new B.ecw(a3,a6,b1),a4,a4,a4)
a2=A.ce(C.w3,a4,D.dVO,new B.ecx(a3,b1,a6),a4,a4,a4)
g.push(A.av(new A.P(C.a7,A.z(A.a([new A.ba(f,760,12,12,C.eH,a4),C.H,a9,C.o9,A.a6(C.N,A.a([D.dFM,h,e,d,a0,a1,a2,A.ce(C.Ln,a4,C.mg,i?a4:new B.ecy(a3,a6),a4,a4,a4)],t),C.Y,8,8)],t),C.u,C.h,C.j,0,C.l),a4),a4,a4,a4,a4,a4,a4))
g.push(C.Z)
if(a6.length===0)a9=A.ei("Add Property / Units",D.b1j,"Add your first rental property & tenant lease, or load the Sample Canadian Duplex ([DEMO]) to preview live Rent Roll & statutory escalation.",new B.ecz(b1),new B.ecA(b1),"Open Setup / Demo Wizard","No Matching Units or Leases Yet")
else{a9=A.t(new A.y(a6,b0.i("d6(1)").a(new B.ecB(a3,b1)),b0.i("y<1,d6>")),y.b)
t=A.r(b1).ax
i=t.RG
t=(i==null?t.k2:i).E(0.72)
i=A.bL(A.c("Totals ("+a6.length+" units)",a4,a4,a4,a4,C.mf,a4,a4,a4),a4)
w=A.bL(A.c(""+new A.G(a6,x.a(new B.ecC()),w).gH(0)+" occupied",a4,a4,a4,a4,A.aB(C.av),a4,a4,a4),a4)
x=A.bL(A.c(j.R(q)+" / "+j.R(p),a4,a4,a4,a4,A.aB(C.mf),a4,a4,a4),a4)
h=j.R(o)
f=j.R(n)
if(A.r(b1).ax.a===C.bk){e=C.aA.h(0,k.a(300))
e.toString}else{e=C.aA.h(0,k.a(800))
e.toString}e=A.bL(A.c(h+" / "+f,a4,a4,a4,a4,A.aB(A.K(a4,a4,e,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.b4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4)
j=j.R(m)
if(m>0)h=A.r(b1).ax.fy
else{h=A.r(b1).ax
f=h.rx
h=f==null?h.k3:f}h=A.bL(A.c(j,a4,a4,a4,a4,A.aB(A.K(a4,a4,h,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.b4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4)
if(l>0)k=A.r(b1).ax.fy
else if(A.r(b1).ax.a===C.bk){k=C.aA.h(0,k.a(300))
k.toString}else{k=C.aA.h(0,k.a(800))
k.toString}a9.push(A.jU(A.a([E.HN,i,w,x,e,h,A.bL(A.c(""+l+" past due",a4,a4,a4,a4,A.aB(A.K(a4,a4,k,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.b4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4),E.HN],y.F),new A.d1(t,y.C),a4,!1))
a9=A.kx(a4,D.ctl,1/0,52,a4,a4,a9,!0,!0,a4)
t=b0.i("y<1,cv>")
b0=A.t(new A.y(a6,b0.i("cv(1)").a(new B.ecD(a3,b1)),t),t.i("Y.E"))
a9=A.l3(new A.ll(a9,!1,a4,a4),A.z(b0,C.m,C.h,C.j,0,C.l))}g.push(A.av(new A.P(C.a7,a9,a4),a4,a4,a4,a4,a4,a4))
g=A.b9(new A.c9(A.z(g,C.u,C.h,C.j,0,C.l),1480,a4,a4),a4,C.n,C.x,a4,a4,a4,C.U)
a9=g}}return A.cL(a7,a4,a9,a4,a4,a4,C.vc,!1,C.ax,a4,a4,"Interactive Rent Roll, Arrears Aging & Statutory Notice Generator")},
bEs(d,e){var x,w,v,u,t=A.be("(20\\d{2})(\\d{2})(\\d{2})",!0,!1).cY(d.e)
if(t!=null){x=t.b
w=x.length
if(1>=w)return A.p(x,1)
v=x[1]
if(2>=w)return A.p(x,2)
u=x[2]
if(3>=w)return A.p(x,3)
return A.k(v)+"-"+A.k(u)+"-"+A.k(x[3])}return A.bN("yyyy-MM-dd",null).R(e)},
Rb(d){return this.bTW(d)},
bTW(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$Rb=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:j={}
x=3
return A.b(new A.kz(new A.aq()).aJy(d.a),$async$Rb)
case 3:i=f
if(u.c==null){x=1
break}t=J.ap(i,new B.ebL(d))
s=A.t(t,t.$ti.i("q.E"))
r=C.b.j(u.at).toUpperCase()
q=C.b.V(r,"ON")
p=C.b.V(r,"QC")
o=C.b.V(r,"BC")
j.a=5
n=o?25:50
j.b=!o
j.c=!1
m=d.w
m=m>0?m:d.x
t=Date.now()
l=A.bN("yyyy-MM-dd",null)
k=u.c
k.toString
x=4
return A.b(A.aN(null,null,!0,null,new B.ebM(j,u,d,m,5,n,q,p,o,s,l,new A.Z(t,0,!1)),k,null,!0,!0,y.H),$async$Rb)
case 4:case 1:return A.h(v,w)}})
return A.i($async$Rb,w)},
a2m(d){return this.bTd(y.c.a(d))},
bTd(d){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p,o,n,m
var $async$a2m=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:q={}
p=A.B(d)
o=p.i("G<1>")
n=A.t(new A.G(d,p.i("w(1)").a(new B.ebq()),o),o.i("q.E"))
m=n.length!==0?n:d
p=y.S
o=A.b7(p)
for(u=m.length,t=0;s=m.length,t<s;m.length===u||(0,A.X)(m),++t)o.n(0,m[t].a)
p=A.C(p,y.b1)
for(t=0;t<m.length;m.length===s||(0,A.X)(m),++t){r=m[t]
u=r.w
if(!(u>0)){u=r.x
u=u>0?u:1500}u=C.d.p(u,2)
p.k(0,r.a,new A.H(new A.as(u,C.R,C.P),$.ar()))}u=$.ar()
q.a=0
q.b=!1
q.c=null
s=v.c
s.toString
x=2
return A.b(A.aN(null,null,!0,null,new B.ebr(q,v,m,o,p,new A.H(C.M,u)),s,null,!0,!0,y.H),$async$a2m)
case 2:return A.h(null,w)}})
return A.i($async$a2m,w)}}
B.OW.prototype={
a0(){var x=$.ar()
return new B.amv(new A.kz(new A.aq()),new A.H(C.M,x),new A.H(C.M,x),new A.H(new A.as("10.0",C.R,C.P),x),C.ab_)},
gai(){return this.c},
gbw(d){return this.d}}
B.amv.prototype={
a9(){var x,w,v,u=this
u.ac()
x=u.a
w=x.c
u.f=w>0?w:null
u.r=x.d
v=C.b.j(x.e).toUpperCase()
if(C.b.V(v,"BC"))x="BC"
else x=C.b.V(v,"AB")?"AB":"ON"
u.e=x
x=$.bB
x.toString
C.c.n(x.aO$,y.bP.a(new B.ejP(u)))},
Iy(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$Iy=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.f
u.l(new B.ejo(u))
t=r!=null&&r>0?r:null
x=3
return A.b(u.d.acr(t),$async$Iy)
case 3:s=e
if(u.c==null){x=1
break}u.l(new B.ejp(u,s))
case 1:return A.h(v,w)}})
return A.i($async$Iy,w)},
B(){var x=this,w=x.as,v=w.K$=$.ar()
w.I$=0
w=x.at
w.K$=v
w.I$=0
w=x.ax
w.K$=v
w.I$=0
x.af()},
gawP(){var x=C.b.j(this.as.a.a)
return x.length!==0?x:"Enbridge Gas / Municipal Water"},
z7(){var x,w,v=this,u=A.bq(v.at.a.a)
if(u==null)u=0
x=A.bq(v.ax.a.a)
if(x==null)x=10
w=v.f
v.l(new B.ejl(v,u,w==null?0:w,x))},
a53(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$a53=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=r.f
j=A.bq(r.at.a.a)
i=j==null?0:j
if(k==null||k<=0){r.c.G(y.q).f.N(D.daj)
x=1
break}p=i
if(typeof p!=="number"){v=p.bf()
x=1
break}if(p<=0){r.c.G(y.q).f.N(D.dam)
x=1
break}r.l(new B.ejq(r))
u=3
p=r.r
o=r.e
o===$&&A.n()
n=r.w
m=r.gawP()
l=A.bq(r.ax.a.a)
if(l==null)l=10
x=6
return A.b(r.d.cav(r.x,o,!0,l,r.y,k,p,m,r.Q,i,n),$async$a53)
case 6:q=e
if(r.c==null||q==null){s=[1]
x=4
break}r.l(new B.ejr(r,q))
x=7
return A.b(r.Iy(),$async$a53)
case 7:r.c.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c("Apportioned $"+C.d.p(q.as,2)+" across "+q.CW.length+" suites ("+q.y+")!",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.ejs(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a53,w)},
a3V(){var x=0,w=A.j(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$a3V=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=r.f
k=A.bq(r.at.a.a)
j=k==null?0:k
i=!0
if(l!=null)if(!(l<=0)){i=j
if(typeof i!=="number"){v=i.bf()
x=1
break}i=i<=0}if(i){r.c.G(y.q).f.N(D.dcb)
x=1
break}r.l(new B.ejm(r))
u=3
i=r.r
p=r.e
p===$&&A.n()
o=r.w
n=r.gawP()
m=A.bq(r.ax.a.a)
if(m==null)m=10
x=6
return A.b(r.d.aom(r.x,p,m,l,i,n,j,o),$async$a3V)
case 6:q=e
if(r.c==null){s=[1]
x=4
break}x=q!=null&&!C.ay.gaq(q)?7:9
break
case 7:x=10
return A.b(A.Dm(q,"RUBS_Statement_"+r.e+"_Prop_"+A.k(l)+".pdf"),$async$a3V)
case 10:x=8
break
case 9:r.c.G(y.q).f.N(D.d9f)
case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.ejn(r))
x=s.pop()
break
case 5:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$a3V,w)},
P(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.r(a2),d=e.ax,a0=A.ah(a2,!0,y.J),a1=a0==null?f:a0.gdm()
if(a1==null)a1=C.cT
x=g.cx
a0=g.at
w=A.bq(a0.a.a)
if(w==null)w=0
v=g.f
u=(v==null?0:v)>0
v=y.p
t=A.E(A.a([A.R(C.ft,d.b,f,f),C.O,D.aVV],v),C.m,C.h,C.j,0,f)
s=A.a([],v)
if(g.a.c<=0&&a1.length!==0){r=C.c.aw(a1,new B.ejB(g))?g.f:f
q=A.a([],y.v)
for(p=a1.length,o=y.u,n=0;n<a1.length;a1.length===p||(0,A.X)(a1),++n){m=a1[n]
l=m.ah
k=l==null
j=k?m.a:l
if((j==null?0:j)>0){if(k)l=m.a
q.push(new A.V(l,A.c(m.Q,f,C.a1,f,f,f,f,f,f),C.S,f,o))}}C.c.q(s,A.a([A.aT(C.we,r,!0,!0,q,f,new B.ejC(g,a1),f,y.S),C.H],v))}r=A.a([],v)
for(n=0;n<3;++n){m=D.c6u[n]
q=A.c(m.b,f,f,f,f,f,f,f,f)
p=g.e
p===$&&A.n()
r.push(A.cJ(f,f,q,f,new B.ejD(g,m),p===m.a,f,f,f))}s.push(A.a6(C.N,r,C.W,6,8))
s.push(C.H)
r=y.R
s.push(new A.ba(A.a([A.aT(D.bn_,g.w,!0,!0,D.cuT,f,new B.ejG(g),f,r),A.aT(D.bjI,g.x,!0,!0,D.cpK,f,new B.ejH(g),f,r)],v),520,12,12,f,f))
s.push(C.V)
s.push(A.a2(f,C.v,!1,f,!0,C.k,f,A.a3(),g.as,f,f,f,f,f,2,D.bzi,C.n,!0,f,!0,f,!1,f,C.D,f,f,f,f,f,f,f,f,1,f,f,!1,"\u2022",f,new B.ejI(g),f,f,f,!1,f,f,!1,f,!0,f,C.x,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.E,f,f,f,f))
s.push(C.V)
s.push(new A.ba(A.a([A.a2(f,C.v,!1,f,!0,C.k,f,A.a3(),a0,f,f,f,f,f,2,D.bn8,C.n,!0,f,!0,f,!1,f,C.D,f,f,f,f,C.ah,f,f,f,1,f,f,!1,"\u2022",f,new B.ejJ(g),f,f,f,!1,f,f,!1,f,!0,f,C.x,f,f,f,f,f,f,f,f,f,f,f,A.aB(f),!0,C.p,f,C.E,f,f,f,f),A.a2(f,C.v,!1,f,!0,C.k,f,A.a3(),g.ax,f,f,f,f,f,2,D.bvv,C.n,!0,f,!0,f,!1,f,C.D,f,f,f,f,C.ah,f,f,f,1,f,f,!1,"\u2022",f,new B.ejK(g),f,f,f,!1,f,f,!1,f,!0,f,C.x,f,f,f,f,f,f,f,f,f,f,f,A.aB(f),!0,C.p,f,C.E,f,f,f,f)],v),520,12,12,f,f))
s.push(C.Q)
s.push(A.d3(C.X,f,!0,f,f,f,new B.ejL(g),f,f,D.e2S,g.y,f))
s.push(A.d3(C.X,f,!0,f,f,f,new B.ejM(g),f,f,D.dGt,g.Q,f))
if(x!=null){a0=A.a([],v)
r=x.f
if(r!=null&&r.length!==0){q=d.cy
if(q==null){q=d.CW
if(q==null)q=d.y}q=q.E(0.45)
p=A.a_(8)
o=d.CW
o=A.aW((o==null?d.y:o).E(0.45),1)
l=d.db
k=l==null
if(k){j=d.cx
if(j==null)j=d.z}else j=l
j=A.R(C.bB,j,f,f)
i=e.ok.Q
if(i==null)l=f
else{if(k){l=d.cx
if(l==null)l=d.z}l=i.bH(l)}a0.push(A.a7(f,A.E(A.a([j,C.O,A.a1(A.c(r,f,f,f,f,l,f,f,f),1)],v),C.m,C.h,C.j,0,f),C.C,f,f,new A.ab(q,f,o,p,f,f,C.F),f,f,f,C.bA,C.b0,f,f,f))}a0.push(C.aY)
a0.push(A.c("Owner Common Share: $"+C.d.p(x.Q,2)+" CAD  \u2022  Tenant Allocable Pool: $"+C.d.p(x.as,2)+" CAD ("+x.y+")",f,f,f,f,A.aB(C.av),f,f,f))
a0.push(C.aa)
for(r=x.CW,q=r.length,n=0;n<r.length;r.length===q||(0,A.X)(r),++n){h=r[n]
p=C.d.p(h.e,0)
p=A.c(h.b+" ("+p+" sq.ft.)",f,f,f,f,C.ez.fu(C.cK),f,f,f)
o=C.d.p(h.f,1)
l=C.d.p(h.r,2)
a0.push(new A.c2(f,p,f,A.c(o+"%  \u2192  $"+l+" CAD",f,f,f,f,C.av.fu(C.cK),f,f,f),f,!0,f,f,f,f,C.X,!0,f,f,f,!1,f,f,f,!1,f,f,f,f,f,f,f,f,!0,f,f))}C.c.q(s,a0)}else{a0=e.ok.Q
if(a0==null)a0=f
else{r=d.rx
a0=a0.bH(r==null?d.k3:r)}C.c.q(s,A.a([C.aY,A.c("Enter the Master Bill Total above to preview suite-by-suite RUBS apportionment.",f,f,f,f,a0,f,f,f)],v))}s.push(C.o9)
a0=A.c("Prior RUBS Billing Audit History ("+J.ai(g.cy)+")",f,f,f,f,C.cR,f,f,f)
s.push(A.E(A.a([a0,A.au(f,f,f,C.r8,f,f,g.CW?f:g.gbPp(),f,f,f,"Refresh RUBS History",C.T)],v),C.m,C.aS,C.j,0,f))
if(g.CW)s.push(C.f4)
else if(J.bD(g.cy)){a0=e.ok.Q
if(a0==null)a0=f
else{r=d.rx
a0=a0.bH(r==null?d.k3:r)}s.push(A.c("No prior RUBS utility allocations recorded for this property yet.",f,f,f,f,a0,f,f,f))}else for(a0=J.ks(g.cy,6),r=a0.$ti,a0=new A.cu(a0,a0.gH(0),r.i("cu<Y.E>")),r=r.i("Y.E");a0.u();){q=a0.d
if(q==null)q=r.a(q)
p=q.x
p=p.length!==0?p:"Period"
o=q.r
l=C.d.p(q.z,2)
s.push(new A.c2(C.vI,A.c(p+" \u2022 "+o+" ($"+l+")",f,f,f,f,C.em.fu(C.cK),f,f,f),A.c("Tenant Pool: $"+C.d.p(q.as,2)+" \u2022 Common: $"+C.d.p(q.Q,2)+" \u2022 "+q.y,f,f,f,f,C.bb,f,f,f),A.aI(!1,D.dy4,f,f,!0,f,f,new B.ejN(g,q),f,f),f,!0,f,f,f,f,C.X,!0,f,f,f,!1,f,f,f,!1,f,f,f,f,f,f,f,f,!0,f,f))}a0=A.aU(A.b9(A.z(s,C.u,C.h,C.j,0,C.l),f,C.n,f,f,f,f,C.U),f,17976931348623157e292)
v=A.a([],v)
s=g.f
if((s==null?g.a.c:s)>0)v.push(A.aG(D.bfJ,f,D.e_9,new B.ejE(g,a2),f))
v.push(A.aI(!1,C.bw,f,f,!0,f,f,new B.ejF(a2),f,f))
s=g.ch
r=s||!u||w<=0?f:g.gbZt()
v.push(A.aG(C.LT,f,A.c(s?"Exporting...":"O. Reg. 394/10 PDF",f,f,f,f,f,f,f,f),r,f))
s=g.ay
r=s||!u||w<=0?f:g.gc4I()
v.push(A.aV(C.vS,f,A.c(s?"Posting...":"Post to Tenant Ledgers",f,f,f,f,f,f,f,f),r,f))
return A.aS(v,f,new A.aQ(C.Ty,a0,f),f,f,f,!1,f,t,f)}}
var z=a.updateTypes(["w(kJ)","aZ<~>()","ae(ae,kJ)","~()","V<v>(kJ)","Q<m,@>(JT)","K5(a4)","d6(kJ)","cv(kJ)","v(kJ)","kJ()","V<v?>(kJ)","OW(a4)"])
B.bwr.prototype={
$1(d){return y.G.a(d).ad()},
$S:z+5}
B.f7G.prototype={
$1(d){y.N.a(d)
return new B.K5(this.a,this.b,null)},
$S:z+6}
B.ciG.prototype={
$1(d){return y.E.a(d).w>0},
$S:z+0}
B.ciH.prototype={
$0(){var x=this.a
x.f="Auto"
x.e.sT(0,C.c.Y(this.b,"\n"))},
$S:0}
B.ciI.prototype={
$0(){this.a.e.sT(0,C.ac.rP(0,this.b.b,!0))},
$S:0}
B.ciJ.prototype={
$0(){var x=this.a
x.r=!0
x.y.ab(0)
x.z.ab(0)},
$S:0}
B.ciK.prototype={
$0(){var x=this.a
x.r=!1
x.x=this.b},
$S:0}
B.ciE.prototype={
$0(){return this.a.w=!0},
$S:0}
B.ciF.prototype={
$0(){var x,w=this.a
w.w=!1
x=this.b
if(x!=null)w.x=x},
$S:0}
B.ciT.prototype={
$1(d){var x=null
A.a9(d)
return A.bj(A.c(d,x,x,x,x,x,x,x,x),d,y.R)},
$S:27}
B.ciU.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new B.ciS(x,d))}},
$S:9}
B.ciS.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.ciV.prototype={
$2(d,e){var x,w,v,u,t,s,r=null
y.N.a(d)
A.az(e)
x=this.b.y
if(!(e>=0&&e<x.length))return A.p(x,e)
w=x[e]
x=this.a
v=w.a
u=x.z.m(0,v)
t=x.y
s=t.h(0,v)
if(s==null)s=w.c
return A.av(new A.P(C.kz,A.fE(new B.ciR(x,u,s,w,x.c65(t.aD(0,v)?"Exact":w.as))),r),r,r,r,r,C.eq,r)},
$S:44}
B.ciR.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
y.k.a(e)
x=!m.b&&m.c>0
w=m.a
v=m.d
u=A.fO(l,!1,l,l,l,!1,l,l,new B.ciN(w,v),l,l,l,l,l,!1,x,l)
x=A.c("$"+C.d.p(v.y,2)+" CAD \u2022 "+v.w,l,l,l,l,A.aB(C.bm),l,l,l)
t=v.x
t=A.c(t.length!==0?t:v.r,1,C.a1,l,l,C.bb,l,l,l)
s=A.r(d).ax
r=s.rx
q=y.p
p=A.z(A.a([x,t,A.c("Ref: "+v.z,l,l,l,l,A.K(l,l,r==null?s.k3:r,l,l,l,l,l,l,l,l,11,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],q),C.u,C.h,C.j,0,C.l)
r=m.e
s=r.E(0.14)
t=A.a_(12)
if(w.y.aD(0,v.a))x="Manual Override (100%)"
else{x=v.at
x=x>0?""+x+"%":""
x=v.as+" "+x}o=A.a7(l,A.c(x,l,l,l,l,A.aB(A.K(l,l,r,l,l,l,l,l,l,l,l,11,l,l,C.K,l,l,!0,l,l,l,l,l,l,l,l)),l,l,l),C.C,l,l,new A.ab(s,l,l,t,l,l,C.F),l,l,l,l,C.ee,l,l,l)
x=m.c
x=C.c.aw(w.a.c,new B.ciO(x))?x:0
t=A.a([D.aME],y.v)
s=w.a.c
r=A.B(s)
C.c.q(t,new A.y(s,r.i("V<v>(1)").a(new B.ciP()),r.i("y<1,V<v>>")))
n=A.aT(D.buF,x,!0,!0,t,l,new B.ciQ(w,v),l,y.S)
if(e.b<680)return A.z(A.a([A.E(A.a([u,A.a1(p,1),C.O,o],q),C.m,C.h,C.j,0,l),C.Q,n],q),C.a8,C.h,C.j,0,C.l)
return A.E(A.a([u,A.a1(p,3),C.O,o,C.ap,A.a1(n,3)],q),C.m,C.h,C.j,0,l)},
$S:74}
B.ciN.prototype={
$1(d){var x=this.a
x.l(new B.ciM(x,d,this.b))},
$S:10}
B.ciM.prototype={
$0(){var x=this.a.z,w=this.c.a
if(this.b===!0)x.X(0,w)
else x.n(0,w)},
$S:0}
B.ciO.prototype={
$1(d){return y.E.a(d).a===this.a},
$S:z+0}
B.ciP.prototype={
$1(d){var x=null
y.E.a(d)
return A.bj(A.c(d.d+" \u2022 "+d.e+" ($"+C.d.p(d.w,0)+")",x,C.a1,x,x,A.aB(x),x,x,x),d.a,y.S)},
$S:z+4}
B.ciQ.prototype={
$1(d){var x
A.af(d)
if(d!=null){x=this.a
x.l(new B.ciL(x,this.b,d))}},
$S:4}
B.ciL.prototype={
$0(){var x=this.a,w=this.b.a,v=this.c
x.y.k(0,w,v)
if(v>0)x.z.X(0,w)},
$S:0}
B.ciW.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a.x
x=3
return A.b(A.cQ(new A.cO(t)),$async$$0)
case 3:x=4
return A.b(A.fM(t,"Canadian_Rent_Receipts_Batch.txt","text/plain;charset=utf-8","Official Canadian Rent Receipts Packet",null),$async$$0)
case 4:t=u.b
if(t.e==null){x=1
break}t.G(y.q).f.N(D.dcQ)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ciX.prototype={
$0(){return A.T(this.a,!1).M(!1,y.y)},
$S:0}
B.eaX.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.eaY.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=J.ap(this.c,new B.eaV())
x=A.t(x,x.$ti.i("q.E"))
w.x=x
w.f=!1
w=w.ax
w.I2(A.F(w).i("w(1)").a(new B.eaW(v)),!0)},
$S:0}
B.eaV.prototype={
$1(d){return y.l.a(d).Q.toLowerCase()==="pending"},
$S:163}
B.eaW.prototype={
$1(d){var x
A.az(d)
x=this.a
x=x==null?null:C.c.aw(x.z,new B.eaU(d))
return x!==!0},
$S:60}
B.eaU.prototype={
$1(d){return y.E.a(d).a===this.a},
$S:z+0}
B.eaZ.prototype={
$0(){var x=this.a
x.r="Failed to load rent roll from CoreApi: "+A.k(this.b)
x.f=!1},
$S:0}
B.eaT.prototype={
$1(d){var x,w
y.E.a(d)
x=this.a
w=x.Q
if(w!=null&&d.b!==w)return!1
if(x.as&&d.y<=0)return!1
x=x.z
if(x!=="All")if(x==="Vacant"){if(d.f)return!1}else if(d.ax!==x)return!1
x=this.b
if(x.length!==0)if(!C.b.m((d.c+" "+d.d+" "+d.e+" "+d.ay).toLowerCase(),x))return!1
return!0},
$S:z+0}
B.eaS.prototype={
$1(d){return'"'+A.bC(d,'"','""')+'"'},
$S:22}
B.eaO.prototype={
$1(d){y.E.a(d)
return this.a.ax.m(0,d.a)&&d.y>0},
$S:z+0}
B.eaP.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.eaQ.prototype={
$0(){var x=this.a
x.ay=!1
x.ax.ab(0)},
$S:0}
B.eaR.prototype={
$1(d){var x,w,v,u,t,s=null
y.N.a(d)
x=this.a
w=A.B(x)
v=new A.y(x,w.i("m(1)").a(new B.eaL()),w.i("y<1,m>")).Y(0,"\n\n----------------------------------------\n\n")
w=y.p
x=A.E(A.a([C.a_A,C.O,A.a1(A.c("Batch Generated "+x.length+" Statutory Notice Packet(s)",s,s,s,s,s,s,s,s),1)],w),C.m,C.h,C.j,0,s)
u=A.bs(d,C.aP,y.w).w
t=A.b9(A.hh(v,s,C.aqi),s,C.n,s,s,s,s,C.U)
return A.aS(A.a([A.bO(C.fa,D.dz3,new B.eaM(v,d),s),A.bP(C.k3,new B.eaN(d),s)],w),s,new A.aQ(new A.b6(0,760,0,u.a.b*0.8),t,s),s,s,s,!1,s,x,s)},
$S:12}
B.eaL.prototype={
$1(d){var x,w,v,u
y.P.a(d)
x=J.ac(d)
w=x.h(d,"formCode")
w=A.k(w==null?"Statutory Notice":w)
v=x.h(d,"propertyAndUnit")
v=A.k(v==null?"":v)
u=x.h(d,"statutoryNoticeDocument")
u=A.k(u==null?"":u)
x=x.h(d,"certificateOfServiceDocument")
return"=== "+w+" ("+v+") ===\n"+u+"\n\n"+A.k(x==null?"":x)},
$S:490}
B.eaM.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=u.a
x=3
return A.b(A.cQ(new A.cO(t)),$async$$0)
case 3:x=4
return A.b(A.fM(t,"Statutory_Notices_Batch_"+A.bN("yyyyMMdd",null).R(new A.Z(Date.now(),0,!1))+".txt","text/plain;charset=utf-8","Statutory Notice & Certificate of Service Packet",null),$async$$0)
case 4:t=u.b
if(t.e==null){x=1
break}t.G(y.q).f.N(D.daK)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.eaN.prototype={
$0(){return A.T(this.a,!1).bp(y.X)},
$S:0}
B.ec6.prototype={
$2(d,e){return A.ao(d)+y.E.a(e).w},
$S:z+2}
B.ec7.prototype={
$2(d,e){return A.ao(d)+y.E.a(e).x},
$S:z+2}
B.ec8.prototype={
$2(d,e){return A.ao(d)+y.E.a(e).z},
$S:z+2}
B.ecj.prototype={
$2(d,e){return A.ao(d)+y.E.a(e).Q},
$S:z+2}
B.ecu.prototype={
$2(d,e){return A.ao(d)+y.E.a(e).y},
$S:z+2}
B.ecE.prototype={
$1(d){return y.E.a(d).y>0},
$S:z+0}
B.ecF.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new B.ebY(x,d))}},
$S:9}
B.ebY.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.ecG.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.a94(v.b,u.Q),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ecH.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.a94(v.b,u.Q),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ecI.prototype={
$0(){return A.al(this.a).U(0,"/payments/new",null)},
$S:0}
B.ecJ.prototype={
$0(){return A.al(this.a).U(0,"/payments/new",null)},
$S:0}
B.ecf.prototype={
$3(d,e,f){var x=new B.ecK(e)
if(this.a)return A.a9V(C.nb,x,"Reconcile & Tools")
return A.aG(C.a34,null,D.dOq,x,null)},
$S:2460}
B.ecK.prototype={
$0(){var x=this.a
if(x.gjX())x.bB(0)
else x.a.kt(null)},
$S:0}
B.ec9.prototype={
$0(){return B.aQa(this.a,this.b)},
$S:0}
B.eca.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.fAo(v.b,u.Q,v.c),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ecb.prototype={
$0(){return this.a.a2m(this.b)},
$S:0}
B.ecc.prototype={
$0(){return B.aQb(this.a,this.b)},
$S:0}
B.ecd.prototype={
$0(){var x,w=this,v=w.a,u=v.Q
if(u==null){x=w.b
u=x.length!==0?C.c.gS(x).b:null}if(u==null||u<=0){w.c.G(y.q).f.N(D.apy)
return}x=w.b
x=x.length!==0?C.c.gS(x).c:null
B.aWx(w.c,v.at,u,x)},
$S:0}
B.ece.prototype={
$0(){var x=this.a.Q,w=this.c
w=w.length!==0?C.c.gS(w).a:null
return A.fks(this.b,x,w)},
$S:0}
B.ecg.prototype={
$0(){return this.a.RV(this.b)},
$S:0}
B.eci.prototype={
$1(d){return this.a.l(new B.ebW())},
$S:2}
B.ebW.prototype={
$0(){},
$S:0}
B.ech.prototype={
$0(){var x=this.a
x.e.bQ(0,C.bd)
x.l(new B.ebX())},
$S:0}
B.ebX.prototype={
$0(){},
$S:0}
B.eck.prototype={
$1(d){var x=null
y.o.a(d)
return A.bj(A.c(d.b,x,C.a1,x,x,x,x,x,x),d.a,y.I)},
$S:203}
B.ecl.prototype={
$1(d){var x=this.a
x.l(new B.ebV(x,A.af(d)))},
$S:4}
B.ebV.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.ecm.prototype={
$1(d){var x=this.a
return x.l(new B.ebU(x,d))},
$S:3}
B.ebU.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.ecn.prototype={
$1(d){var x=this.a
return x.l(new B.ebT(x))},
$S:3}
B.ebT.prototype={
$0(){return this.a.z="All"},
$S:0}
B.eco.prototype={
$1(d){var x,w,v=null
y.m.a(d)
x=d.a
w=this.a
return A.cJ(v,v,A.c(x+": "+w.d.R(d.b),v,v,v,v,A.aB(v),v,v,v),v,new B.ec5(w,d),w.z===x,v,v,v)},
$S:889}
B.ec5.prototype={
$1(d){var x=this.a
return x.l(new B.ebP(x,this.b))},
$S:3}
B.ebP.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.ecp.prototype={
$1(d){var x=this.a
return x.l(new B.ec4(x))},
$S:3}
B.ec4.prototype={
$0(){return this.a.z="Vacant"},
$S:0}
B.ecq.prototype={
$0(){return this.a.ZW(this.b)},
$S:0}
B.ecr.prototype={
$0(){return B.aQa(this.a,this.b)},
$S:0}
B.ecs.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.fAo(v.b,u.Q,v.c),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ect.prototype={
$0(){return this.a.a2m(this.b)},
$S:0}
B.ecv.prototype={
$0(){return B.aQb(this.a,this.b)},
$S:0}
B.ecw.prototype={
$0(){var x,w=this,v=w.a,u=v.Q
if(u==null){x=w.b
u=x.length!==0?C.c.gS(x).b:null}if(u==null||u<=0){w.c.G(y.q).f.N(D.apy)
return}x=w.b
x=x.length!==0?C.c.gS(x).c:null
B.aWx(w.c,v.at,u,x)},
$S:0}
B.ecx.prototype={
$0(){var x=this.a.Q,w=this.c
w=w.length!==0?C.c.gS(w).a:null
return A.fks(this.b,x,w)},
$S:0}
B.ecy.prototype={
$0(){return this.a.RV(this.b)},
$S:0}
B.ecz.prototype={
$0(){return A.al(this.a).U(0,"/properties",null)},
$S:0}
B.ecA.prototype={
$0(){return A.al(this.a).U(0,"/onboarding",null)},
$S:0}
B.ecB.prototype={
$1(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d="Escalate & Serve ",a0="Escalate & Serve Statutory Notice"
y.E.a(a1)
x=a1.y
w=x>0
v=this.a
u=a1.a
t=v.ax.m(0,u)
s=w?new A.d1(C.bD.E(0.05),y.C):e
r=A.bL(A.fO(e,!1,e,e,e,!1,e,e,w?new B.ec_(v,a1):e,e,e,e,e,e,!1,t,e),e)
u=u>0?new B.ec0(this.b,a1):e
q=this.b
p=y.p
u=A.bL(A.c3(!1,e,!0,A.z(A.a([A.c(a1.c,e,e,e,e,C.av,e,e,e),A.c(a1.d,e,e,e,e,A.K(e,e,A.r(q).ax.b,e,e,e,e,e,e,e,e,12,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e)],p),C.u,C.c3,C.j,0,C.l),e,!0,e,e,e,e,e,e,e,e,e,e,e,u,e,e,e,e,e,e,e),e)
o=a1.f
n=o?C.uN:C.cZ
n=A.bL(A.E(A.a([A.R(n,o?C.bI:C.c6,e,16),C.aI,A.c(a1.e,e,e,e,e,e,e,e,e)],p),C.m,C.h,C.J,0,e),e)
m=v.d
l=A.bL(A.c(m.R(a1.w)+" / "+m.R(a1.x),e,e,e,e,A.aB(e),e,e,e),e)
k=m.R(a1.z)
j=m.R(a1.Q)
o=y.e
i=o.i("aM.T")
if(A.r(q).ax.a===C.bk){i=C.aA.h(0,i.a(300))
i.toString}else{i=C.aA.h(0,i.a(800))
i.toString}i=A.bL(A.c(k+" / "+j,e,e,e,e,A.aB(A.K(e,e,i,e,e,e,e,e,e,e,e,e,e,e,C.a4,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e)
x=m.R(x)
if(w)m=A.r(q).ax.fy
else{m=A.r(q).ax
k=m.rx
m=k==null?m.k3:k}x=A.bL(A.c(x,e,e,e,e,A.aB(A.K(e,e,m,e,e,e,e,e,e,e,e,e,e,e,w?C.K:C.bc,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e)
if(w){m=A.r(q).ax
k=m.id
m=k==null?m.fy:k}else m=C.aB.E(0.16)
k=a1.ax
if(w)k=k+" ("+a1.at+"d)"
if(w){o=A.r(q).ax
j=o.k1
o=j==null?o.go:j}else{o=o.i("aM.T")
if(A.r(q).ax.a===C.bk){o=C.aA.h(0,o.a(200))
o.toString}else{o=C.aA.h(0,o.a(900))
o.toString}}o=A.bL(A.bi(e,m,A.c(k,e,e,e,e,A.aB(A.K(e,e,o,e,e,e,e,e,e,e,e,11,e,e,C.a4,e,e,!0,e,e,e,e,e,e,e,e)),e,e,e),e,e,e,e,e,e,C.T),e)
p=A.a([A.aG(D.a1i,e,D.dFd,new B.ec1(v,a1),e)],p)
if(w){m=a1.ay
k=m.length!==0
j=k?d+m:a0
h=A.r(q).ax
g=h.id
h=g==null?h.fy:g
g=A.r(q).ax
f=g.k1
h=A.cD(h,f==null?g.go:f,e,e,e,e,e)
p.push(A.hX(A.bh(C.jJ,e,new A.aQ(C.H_,A.c(k?d+m:a0,1,C.a1,e,e,C.ab,e,e,e),e),new B.ec2(v,q,a1),h),e,j,e,e))}else p.push(A.bO(C.dm,D.dLP,new B.ec3(q),e))
return A.jU(A.a([r,u,n,l,i,x,o,A.bL(new A.P(C.f0,A.a6(C.N,p,C.W,6,6),e),e)],y.F),s,e,t)},
$S:z+7}
B.ec_.prototype={
$1(d){var x=this.a
x.l(new B.ebO(x,d,this.b))},
$S:10}
B.ebO.prototype={
$0(){var x=this.a.ax,w=this.c.a
if(this.b===!0)x.n(0,w)
else x.X(0,w)},
$S:0}
B.ec0.prototype={
$0(){return A.al(this.a).U(0,"/units/"+this.b.a,null)},
$S:0}
B.ec1.prototype={
$0(){return this.a.Rb(this.b)},
$S:0}
B.ec2.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.c
s=t.w
s=s>0?s:t.x
u=v.a
x=2
return A.b(A.a6q(v.b,t.y,t.at,u.at,null,null,s,t.b,t.c,t.e,t.a,t.d),$async$$0)
case 2:u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ec3.prototype={
$0(){return A.al(this.a).U(0,"/payments/new",null)},
$S:0}
B.ecC.prototype={
$1(d){return y.E.a(d).f},
$S:z+0}
B.ecD.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null
y.E.a(d)
x=d.y
w=x>0
v=this.a
u=d.a
t=v.ax.m(0,u)
s=this.b
r=A.r(s).ax
q=w?C.bD.E(0.05):m
p=y.p
o=A.a([],p)
if(w)o.push(A.fO(m,!1,m,m,m,!1,m,m,new B.ebQ(v,d),m,m,m,m,m,!1,t,m))
u=u>0?new B.ebR(s,d):m
o.push(A.a1(A.c3(!1,m,!0,A.c(d.c+" \u2022 "+d.d,m,m,m,m,C.av,m,m,m),m,!0,m,m,m,m,m,m,m,m,m,m,m,u,m,m,m,m,m,m,m),1))
u=v.d
x=u.R(x)
if(w)n=r.fy
else{n=r.rx
if(n==null)n=r.k3}o.push(A.c(x,m,m,m,m,A.aB(A.K(m,m,n,m,m,m,m,m,m,m,m,m,m,m,C.K,m,m,!0,m,m,m,m,m,m,m,m)),m,m,m))
o=A.E(o,C.m,C.h,C.j,0,m)
u=A.c(d.e+" \u2022 Rent: "+u.R(d.w)+" \u2022 Paid: "+u.R(d.z),m,m,m,m,A.aB(C.b5),m,m,m)
n=A.a([A.aG(D.a1i,m,D.dZ8,new B.ebS(v,d),m)],p)
if(w)n.push(A.bh(C.jJ,m,D.dHA,new B.ebZ(v,s,d),m))
return A.av(new A.P(C.ao,A.z(A.a([o,C.ar,u,C.Q,A.a6(C.N,n,C.W,6,6)],p),C.u,C.h,C.j,0,C.l),m),m,q,m,m,C.c0,m)},
$S:z+8}
B.ebQ.prototype={
$1(d){var x=this.a
x.l(new B.ebN(x,d,this.b))},
$S:10}
B.ebN.prototype={
$0(){var x=this.a.ax,w=this.c.a
if(this.b===!0)x.n(0,w)
else x.X(0,w)},
$S:0}
B.ebR.prototype={
$0(){return A.al(this.a).U(0,"/units/"+this.b.a,null)},
$S:0}
B.ebS.prototype={
$0(){return this.a.Rb(this.b)},
$S:0}
B.ebZ.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:t=v.c
s=t.w
s=s>0?s:t.x
u=v.a
x=2
return A.b(A.a6q(v.b,t.y,t.at,u.at,null,null,s,t.b,t.c,t.e,t.a,t.d),$async$$0)
case 2:u.lU()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.ebL.prototype={
$1(d){var x
y.A.a(d)
x=d.b
if(x==null||x===this.a.a){x=d.d
x=(x==null?0:x)>0}else x=!1
return x},
$S:199}
B.ebM.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bR(new B.ebK(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,x.y,x.z,x.Q),null)},
$S:6}
B.ebK.prototype={
$2(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={}
y.N.a(a5)
y.D.a(a6)
x=A.r(a5).ax.a===C.bk
w=A.r(a5).ax
v=a2.c
u=v.y
if(!(u>0&&v.at>a2.a.a)||a2.a.c)t=0
else t=a2.a.b?a2.d*(a2.e/100):a2.f
s=a2.r
r=!s
if(!r||a2.w)q=0
else q=a2.x?C.d.am(t,0,25):t
p=a2.y
o=C.c.b3(p,0,new B.ebw(),y.i)
n=p.length!==0?o:v.z
m=a2.d
l=C.d.am(u+n-m,0,1/0)
u=A.a([],y.W)
if(l>0.009){k=a2.Q
u.push(new A.J3([l,a2.z.R(A.b3(A.bt(k),A.cm(k),1,0,0,0,0)),"Opening Carryover Balance / Utility Apportionment",0]))}if(m>0){k=a2.Q
u.push(new A.J3([m,a2.z.R(A.b3(A.bt(k),A.cm(k),1,0,0,0,0)),"Current Month Scheduled Rent ("+v.d+")",0]))}if(p.length!==0){k=A.B(p)
C.c.q(u,new A.y(p,k.i("+charge,date,description,payment(ae,m,m,ae)(1)").a(new B.ebx(a2.b,a2.Q)),k.i("y<1,+charge,date,description,payment(ae,m,m,ae)>")))}else{p=v.z
if(p>0)u.push(new A.J3([0,a2.z.R(a2.Q),"Recorded Current-Month Payment Total",p]))}p=q>0
if(p){k=a2.Q
j=a2.a
k=a2.z.R(A.b3(A.bt(k),A.cm(k),1+j.a,0,0,0,0))
i=""+v.at
u.push(new A.J3([q,k,a2.x?"BC RTR s.7(1)(d) Late Fee ("+i+"d past due, max $25.00)":"Grace-Period Late Fee ("+i+"d past due > "+j.a+"d grace)",0]))}a4.a=0
k=y.Q
h=A.t(new A.y(u,y.a3.a(new B.eby(a4)),k),k.i("Y.E"))
a4=y.p
u=A.E(A.a([D.b7u,C.O,A.a1(A.c("Running Tenant Ledger & Provincial Late-Fee Rules \u2014 "+v.d,a3,C.a1,a3,a3,a3,a3,a3,a3),1)],a4),C.m,C.h,C.j,0,a3)
k=A.bs(a5,C.aP,y.w).w
j=a2.b
i=j.at
g=w.rx
i=A.a([A.c(v.c+" \u2022 Tenant: "+v.e+" \u2022 Days Past Due: "+v.at+"d \u2022 Jurisdiction: "+i,a3,a3,a3,a3,A.K(a3,a3,g==null?w.k3:g,a3,a3,a3,a3,a3,a3,a3,a3,13,a3,a3,C.a4,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),C.V],a4)
if(!r||a2.w||a2.x){g=w.Q
g=(g==null?w.y:g).E(0.45)
f=A.a_(8)
e=A.R(C.dJ,w.b,a3,16)
if(s)s="Ontario RTA s.134(1): Administrative late-payment fees and rent-discount penalties exceeding 2% are prohibited ($0.00 enforced; only actual NSF bank charges \u2264 $20 permitted)."
else s=a2.w?"Quebec CCQ art. 1617 / TAL: Penalty clauses for late rent are unenforceable ($0.00 administrative late fee enforced).":"BC Residential Tenancy Regulation s.7(1)(d): Administrative late-payment fee is capped at $25.00 (when written in lease)."
i.push(A.a7(a3,A.E(A.a([e,C.O,A.a1(A.c(s,a3,a3,a3,a3,C.ab,a3,a3,a3),1)],a4),C.m,C.h,C.j,0,a3),C.C,a3,a3,new A.ab(g,a3,a3,f,a3,a3,C.F),a3,a3,a3,C.bA,C.b0,a3,a3,1/0))}s=C.aG.E(0.06)
g=A.a_(10)
f=A.aW(C.aG.E(0.25),1)
e=a2.a
d=e.a
a0=y.bs
a0=A.t(new A.y(D.ckX,y.V.a(new B.ebC()),a0),a0.i("Y.E"))
a1=!r||a2.w?a3:new B.ebD(e,a6)
a1=A.a([A.aU(A.aT(D.bvV,d,!0,!1,a0,a3,a1,a3,y.S),a3,150)],a4)
if(r&&!a2.w){d=a2.x
a0=a2.e
a0=A.cJ(a3,a3,A.c(d?C.r.p(a0,0)+"% (Cap $25)":C.r.p(a0,0)+"% of Rent",a3,a3,a3,a3,a3,a3,a3,a3),a3,new B.ebE(e,a6),e.b,a3,a3,a3)
C.c.q(a1,A.a([a0,A.cJ(a3,a3,A.c("$"+C.r.p(d?25:a2.f,0)+" Flat Fee",a3,a3,a3,a3,a3,a3,a3,a3),a3,new B.ebF(e,a6),!e.b,a3,a3,a3),A.cT(a3,a3,D.dP8,new B.ebG(e,a6),e.c,a3,a3,a3)],a4))}if(p){d=w.id
if(d==null)d=w.fy}else d=C.aB.E(0.16)
if(!r||a2.w)r="Statutory Rule: $0.00 Late Fee"
else r=p?"Late Fee Assessed: "+j.d.R(q):"Within Grace / No Late Fee"
if(p){p=w.k1
if(p==null)p=w.go}else{p=y.e.i("aM.T")
if(x){p=C.aA.h(0,p.a(200))
p.toString}else{p=C.aA.h(0,p.a(900))
p.toString}}a1.push(A.bi(a3,d,A.c(r,a3,a3,a3,a3,A.aB(A.K(a3,a3,p,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,C.K,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3)),a3,a3,a3),a3,a3,a3,a3,a3,a3,a3))
i.push(A.a7(a3,A.a6(C.N,a1,C.Y,10,12),C.C,a3,a3,new A.ab(s,a3,f,g,a3,a3,C.F),a3,a3,a3,a3,C.ao,a3,a3,a3))
i.push(C.Z)
g=A.B(h)
f=g.i("y<1,d6>")
s=A.t(new A.y(h,g.i("d6(1)").a(new B.ebH(j,w,x)),f),f.i("Y.E"))
s=A.kx(a3,D.ckV,a3,a3,a3,38,s,!0,!0,a3)
r=g.i("y<1,c2>")
r=A.t(new A.y(h,g.i("c2(1)").a(new B.ebI(j,w,x)),r),r.i("Y.E"))
i.push(A.l3(new A.ll(s,!1,a3,a3),A.z(r,C.m,C.h,C.j,0,C.l)))
s=A.b9(A.z(i,C.u,C.h,C.J,0,C.l),a3,C.n,a3,a3,a3,a3,C.U)
return A.aS(A.a([A.aI(!1,C.bw,a3,a3,!0,a3,a3,new B.ebJ(a5),a3,a3),A.aG(C.fa,a3,D.dyc,new B.ebz(e,j,v,q,h,a5),a3),A.bh(C.i7,a3,A.c("Quick Post "+j.d.R(m),a3,a3,a3,a3,a3,a3,a3,a3),new B.ebA(j,v,m,a5),a3),A.aV(D.beH,a3,D.dX3,new B.ebB(j,a5),a3)],a4),a3,new A.aQ(new A.b6(0,760,0,k.a.b*0.8),s,a3),a3,a3,a3,!1,a3,u,a3)},
$S:8}
B.ebw.prototype={
$2(d,e){var x
A.ao(d)
x=y.A.a(e).d
return d+(x==null?0:x)},
$S:273}
B.ebx.prototype={
$1(d){var x,w,v
y.A.a(d)
x=this.a.bEs(d,this.b)
w=C.b.j(d.e)
v=""+d.a
w=w.length!==0?"Payment #"+v+" ("+w+")":"Payment #"+v
v=d.d
return new A.J3([0,x,w,v==null?0:v])},
$S:2461}
B.eby.prototype={
$1(d){var x,w,v,u,t,s
y.aL.a(d)
x=this.a
w=x.a
v=d.a
u=v[0]
t=v[3]
s=w+(u-t)
x.a=s
return new A.alD([s,u,v[1],v[2],t])},
$S:2462}
B.ebC.prototype={
$1(d){var x=null
A.az(d)
return A.bj(A.c(""+d+" Days Grace",x,x,x,x,x,x,x,x),d,y.S)},
$S:99}
B.ebD.prototype={
$1(d){A.af(d)
if(d!=null)this.b.$1(new B.ebv(this.a,d))},
$S:4}
B.ebv.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.ebE.prototype={
$1(d){return this.b.$1(new B.ebu(this.a))},
$S:3}
B.ebu.prototype={
$0(){return this.a.b=!0},
$S:0}
B.ebF.prototype={
$1(d){return this.b.$1(new B.ebt(this.a))},
$S:3}
B.ebt.prototype={
$0(){return this.a.b=!1},
$S:0}
B.ebG.prototype={
$1(d){return this.b.$1(new B.ebs(this.a,d))},
$S:3}
B.ebs.prototype={
$0(){return this.a.c=this.b},
$S:0}
B.ebH.prototype={
$1(d){var x,w,v=this,u=null,t=y.B.a(d).a,s=A.bL(A.c(t[2],u,u,u,u,A.aB(u),u,u,u),u),r=A.bL(A.c(t[3],u,u,u,u,u,u,u,u),u),q=t[1]
q=q>0?v.a.d.R(q):"\u2014"
q=A.bL(A.c(q,u,u,u,u,A.aB(A.K(u,u,t[1]>0?v.b.fy:u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)
x=t[4]
x=x>0?v.a.d.R(x):"\u2014"
if(t[4]>0){w=y.e.i("aM.T")
if(v.c){w=C.aA.h(0,w.a(300))
w.toString}else{w=C.aA.h(0,w.a(800))
w.toString}}else w=u
x=A.bL(A.c(x,u,u,u,u,A.aB(A.K(u,u,w,u,u,u,u,u,u,u,u,u,u,u,t[4]>0?C.a4:u,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)
w=v.a.d.R(t[0])
if(t[0]>0)t=v.b.fy
else{t=y.e.i("aM.T")
if(v.c){t=C.aA.h(0,t.a(300))
t.toString}else{t=C.aA.h(0,t.a(800))
t.toString}}return A.jU(A.a([s,r,q,x,A.bL(A.c(w,u,u,u,u,A.aB(A.K(u,u,t,u,u,u,u,u,u,u,u,u,u,u,C.K,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)],y.F),u,u,!1)},
$S:2463}
B.ebI.prototype={
$1(d){var x,w=this,v=null,u=y.B.a(d).a,t=A.c(u[3],v,v,v,v,C.az,v,v,v),s=u[2],r=u[1]
r=r>0?" \u2022 +"+w.a.d.R(r):""
x=u[4]
x=x>0?" \u2022 -"+w.a.d.R(x):""
x=A.c(s+r+x,v,v,v,v,A.aB(C.ab),v,v,v)
r=w.a.d.R(u[0])
if(u[0]>0)u=w.b.fy
else{u=y.e.i("aM.T")
if(w.c){u=C.aA.h(0,u.a(300))
u.toString}else{u=C.aA.h(0,u.a(800))
u.toString}}return A.bu(!1,C.X,!0,v,!0,v,v,v,!0,v,v,v,v,v,v,v,v,v,!1,v,v,v,v,v,x,v,t,v,v,A.c(r,v,v,v,v,A.aB(A.K(v,v,u,v,v,v,v,v,v,v,v,v,v,v,C.K,v,v,!0,v,v,v,v,v,v,v,v)),v,v,v),v)},
$S:2464}
B.ebJ.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.ebz.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.c
n=o.d
m=u.b
l=m.d
m="TENANT RUNNING LEDGER STATEMENT \u2014 "+o.c+" ("+n+")\n"+("Tenant: "+o.e+"\n")+("Jurisdiction: "+m.at+" | Grace Period: "+u.a.a+" days | Late Fee Assessed: "+l.R(u.d)+"\n")+"------------------------------------------------------------\n"
for(t=u.e,s=t.length,r=0;r<t.length;t.length===s||(0,A.X)(t),++r,m=q){q=t[r].a
q=m+(q[2]+" | "+q[3]+" | Charge: "+l.R(q[1])+" | Paid: "+l.R(q[4])+" | Bal: "+l.R(q[0])+"\n")}p=m.charCodeAt(0)==0?m:m
x=3
return A.b(A.cQ(new A.cO(p)),$async$$0)
case 3:x=4
return A.b(A.fM(p,"Tenant_Ledger_Unit_"+o.a+".txt","text/plain;charset=utf-8","Tenant Running Ledger Statement \u2014 "+n,null),$async$$0)
case 4:o=u.f
if(o.e==null){x=1
break}o.G(y.q).f.N(D.db5)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ebA.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
p=q.a
o=q.e
n=u.c
x=3
return A.b(B.a0v(!1,A.a([new B.JT(p,o,n,"Ledger Quick Post","LEDGER-"+A.bN("yyyyMMdd",null).R(new A.Z(Date.now(),0,!1))+"-U"+p)],y.x),q.b,null),$async$$0)
case 3:m=e
p=u.d
if(p.e==null){x=1
break}A.T(p,!1).M(null,y.X)
p=u.a
t=p.c
if(t==null){x=1
break}t=t.G(y.q).f
s=C.by.h(0,y.e.i("aM.T").a(700))
s.toString
r=m!=null&&m.d>0
q=q.d
t.N(A.aL(null,null,null,s,null,C.k,null,A.c(r?"Posted "+p.d.R(n)+" payment for "+q+" ("+o+")!":"Payment recorded for "+q+".",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
p.lU()
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ebB.prototype={
$0(){A.T(this.b,!1).M(null,y.X)
var x=this.a.c
x.toString
A.al(x).U(0,"/payments/new",null)},
$S:0}
B.ebq.prototype={
$1(d){y.E.a(d)
return d.f||C.b.j(d.e).length!==0},
$S:z+0}
B.ebr.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bR(new B.ebp(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:6}
B.ebp.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
y.N.a(d)
y.D.a(e)
x=i.c
w=i.d
v=A.B(x)
u=i.e
t=new A.G(x,v.i("w(1)").a(new B.ebc(w)),v.i("G<1>")).b3(0,0,new B.ebd(u),y.i)
v=y.w
s=A.bs(d,C.aP,v).w
v=C.d.am(A.bs(d,C.aP,v).w.a.b*0.72,320,540)
r=i.a
q=y.S
p=y.p
q=A.a([A.fK(h,new B.ebe(r,e),D.cnt,A.cZ([r.a],q),!0,h,q),C.H],p)
if(r.a===0){o=i.b
C.c.q(q,A.a([A.E(A.a([A.c("Selected: "+w.a+" of "+x.length+" units \u2022 Batch Total: "+o.d.R(t),h,h,h,h,C.bN,h,h,h),A.E(A.a([A.aI(!1,D.dqu,h,h,!0,h,h,new B.ebh(e,w,x),h,h),A.aI(!1,C.xQ,h,h,!0,h,h,new B.ebi(e,w),h,h)],p),C.m,C.h,C.j,0,h)],p),C.m,C.aS,C.j,0,h),C.oa,A.a1(A.fd(h,new B.ebj(o,x,w,e,u),x.length,h,h,C.U,new B.ebk(),!1),1)],p))}else{o=i.f
n=A.E(A.a([D.aUf,A.bO(C.LS,D.dM0,new B.ebl(x,e,o),h)],p),C.m,C.aS,C.j,0,h)
m=A.a2(h,C.v,!1,h,!0,C.k,h,A.a3(),o,h,h,h,h,h,2,D.bm_,C.n,!0,h,!0,h,!1,h,C.D,h,h,h,h,h,h,h,h,6,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.x,h,h,h,h,h,h,h,h,h,h,h,C.hu,!0,C.p,h,C.E,h,h,h,h)
o=A.a([A.aG(D.a33,h,D.ea1,r.b?h:new B.ebm(r,i.b,o,e,d),h),C.aZ],p)
l=r.c
if(l!=null){k=l.b
l=l.c
j=y.e.i("aM.T")
if(l>0){j=C.bR.h(0,j.a(800))
j.toString}else{j=C.aA.h(0,j.a(700))
j.toString}o.push(A.c("Matched: "+k+" \u2022 Unmatched: "+l,h,h,h,h,A.K(h,h,j,h,h,h,h,h,h,h,h,h,h,h,C.K,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))}o=A.E(o,C.m,C.h,C.j,0,h)
l=r.c
C.c.q(q,A.a([n,C.aa,m,C.Q,o,C.Q,A.a1(l==null?D.aC4:A.fd(h,new B.ebn(r,i.b),l.f.length,h,h,C.U,new B.ebo(),!1),1)],p))}v=A.aU(A.z(q,C.u,C.h,C.j,0,C.l),v,760)
q=r.b
o=A.aI(!1,C.a6,h,h,!0,h,h,q?h:new B.ebf(d),h,h)
n=q?C.ex:D.b96
m=A.c(r.a===0?"Post "+w.a+" Selected Rent Payment(s)":"Post Matched CSV Payments to Ledger",h,h,h,h,h,h,h,h)
return A.aS(A.a([o,A.aV(n,h,m,q?h:new B.ebg(r,i.b,e,x,w,u,i.f,d),h)],p),h,new A.aQ(new A.b6(0,760,0,s.a.b*0.8),v,h),h,h,h,!1,h,D.d3D,h)},
$S:8}
B.ebc.prototype={
$1(d){return this.a.m(0,y.E.a(d).a)},
$S:z+0}
B.ebd.prototype={
$2(d,e){var x
A.ao(d)
x=this.a.h(0,y.E.a(e).a)
x=x==null?null:x.a.a
x=A.c4(x==null?"":x)
return d+(x==null?0:x)},
$S:z+2}
B.ebe.prototype={
$1(d){this.b.$1(new B.ebb(this.a,y.bz.a(d)))},
$S:149}
B.ebb.prototype={
$0(){var x=this.b,w=this.a
w.a=x.gS(x)
w.c=null},
$S:0}
B.ebh.prototype={
$0(){return this.a.$1(new B.eba(this.b,this.c))},
$S:0}
B.eba.prototype={
$0(){var x=this.b,w=A.B(x)
this.a.q(0,new A.y(x,w.i("v(1)").a(new B.eb1()),w.i("y<1,v>")))},
$S:0}
B.eb1.prototype={
$1(d){return y.E.a(d).a},
$S:z+9}
B.ebi.prototype={
$0(){return this.a.$1(new B.eb9(this.b))},
$S:0}
B.eb9.prototype={
$0(){return this.a.ab(0)},
$S:0}
B.ebk.prototype={
$2(d,e){return C.bp},
$S:31}
B.ebj.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=null,p=r.b
if(!(e>=0&&e<p.length))return A.p(p,e)
x=p[e]
p=r.c
w=x.a
v=p.m(0,w)
u=r.d
t=x.e
t=t.length!==0?t:"Occupied"
t=A.c(x.c+" \u2014 "+x.d+" ("+t+")",q,q,q,q,C.bN,q,q,q)
s=r.a.d
s=A.c("Base Rent: "+s.R(x.w)+" \u2022 Current Arrears: "+s.R(x.y),q,q,q,q,C.bb,q,q,q)
return A.d3(q,C.dU,!0,q,q,q,new B.eb7(u,p,x),A.aU(A.a2(q,C.v,!1,q,!0,C.k,q,A.a3(),r.e.h(0,w),q,q,q,q,q,2,D.blU,C.n,!0,q,!0,q,!1,q,C.D,q,q,q,q,C.ah,q,q,q,1,q,q,!1,"\u2022",q,new B.eb8(u),q,q,q,!1,q,q,!1,q,!0,q,C.x,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.p,q,C.E,q,q,q,q),q,125),s,t,v,q)},
$S:230}
B.eb7.prototype={
$1(d){return this.a.$1(new B.eb0(d,this.b,this.c))},
$S:10}
B.eb0.prototype={
$0(){var x=this.b,w=this.c.a
if(this.a===!0)x.n(0,w)
else x.X(0,w)},
$S:0}
B.eb8.prototype={
$1(d){return this.a.$1(new B.eb_())},
$S:2}
B.eb_.prototype={
$0(){},
$S:0}
B.ebl.prototype={
$0(){var x,w,v,u,t,s,r=A.bN("yyyy-MM-dd",null).R(new A.Z(Date.now(),0,!1)),q=A.a(["Date,Sender,Amount,Reference"],y.s)
for(x=this.a,x=A.dy(x,0,A.e6(4,"count",y.S),A.B(x).c),w=x.$ti,x=new A.cu(x,x.gH(0),w.i("cu<Y.E>")),v=r+",",w=w.i("Y.E");x.u();){u=x.d
if(u==null)u=w.a(u)
t=u.e
t=t.length!==0?t:u.d
s=u.w
q.push(v+t+","+C.d.p(s>0?s:1650,2)+",ET-"+C.b.bn(C.r.t(Date.now()),7)+"-U"+u.a)}this.b.$1(new B.eb6(this.c,q))},
$S:0}
B.eb6.prototype={
$0(){this.a.sT(0,C.c.Y(this.b,"\n"))},
$S:0}
B.ebm.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.c
if(C.b.j(q.a.a).length===0){x=1
break}t=u.d
s=u.a
t.$1(new B.eb4(s))
x=3
return A.b(B.a0v(!0,null,u.b.Q,q.a.a),$async$$0)
case 3:r=e
if(u.e.e==null){x=1
break}t.$1(new B.eb5(s,r))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.eb4.prototype={
$0(){return this.a.b=!0},
$S:0}
B.eb5.prototype={
$0(){var x=this.a
x.b=!1
x.c=this.b},
$S:0}
B.ebo.prototype={
$2(d,e){return C.bp},
$S:31}
B.ebn.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a.c.f
if(!(e>=0&&e<s.length))return A.p(s,e)
x=s[e]
s=x.b>0
w=s?C.fu:C.bB
w=A.R(w,s?C.aB:C.c6,t,t)
v=A.c(x.d+" \u2014 "+x.e+" ("+this.b.d.R(x.f)+")",t,t,t,t,C.em,t,t,t)
u=A.c(x.w+" \u2022 Ref: "+x.r,t,t,t,t,C.aR,t,t,t)
return A.bu(!1,t,!0,t,!0,t,t,t,!0,t,t,w,t,t,t,t,t,t,!1,t,t,t,t,t,u,t,v,t,t,A.bi(t,t,A.c(x.x?"POSTED":"PREVIEW",t,t,t,t,C.FF,t,t,t),t,t,t,t,t,t,t),t)},
$S:42}
B.ebf.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.ebg.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:i=u.c
h=u.a
i.$1(new B.eb2(h))
x=h.a===0?3:5
break
case 3:t=A.a([],y.x)
for(s=u.d,r=s.length,q=u.f,p=u.e,o=0;o<s.length;s.length===r||(0,A.X)(s),++o){n=s[o]
m=n.a
if(!p.m(0,m))continue
l=q.h(0,m)
l=l==null?null:C.b.j(l.a.a)
k=A.c4(l==null?"":l)
if(k==null)k=0
if(k<=0)continue
C.c.n(t,new B.JT(m,n.e,k,"Interac e-Transfer / EFT","BATCH-"+A.bN("yyyyMMdd",null).R(new A.Z(Date.now(),0,!1))+"-U"+m))}s=u.b
x=6
return A.b(B.a0v(!1,t,s.Q,null),$async$$0)
case 6:j=e
x=4
break
case 5:s=u.b
x=7
return A.b(B.a0v(!1,null,s.Q,u.r.a.a),$async$$0)
case 7:j=e
case 4:r=u.w
if(r.e==null){x=1
break}i.$1(new B.eb3(h))
A.T(r,!1).M(null,y.X)
i=s.c
if(i==null){x=1
break}i=i.G(y.q).f
h=C.by.h(0,y.e.i("aM.T").a(700))
h.toString
i.N(A.aL(null,null,null,h,null,C.k,null,A.c(j!=null?"Posted "+j.d+" rent payment(s) totaling "+s.d.R(j.e)+" to cloud!":"Batch rent reconciliation completed.",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
s.lU()
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.eb2.prototype={
$0(){return this.a.b=!0},
$S:0}
B.eb3.prototype={
$0(){return this.a.b=!1},
$S:0}
B.ecN.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.l.a(d)
x=this.a
w=x.y.m(0,d.a)
v=C.au.E(0.14)
u=C.by.h(0,y.e.i("aM.T").a(800))
u.toString
u=A.dG(v,C.Mp,u,r)
v=A.c(d.e+" \u2022 "+d.d+" \u2014 "+d.f+" ("+x.d.R(d.r)+")",r,r,r,r,C.av,r,r,r)
t=d.x
if(t.length===0)t="N/A"
t=A.c(d.w+" \u2022 Ref: "+t+" \u2022 Submitted "+C.c.gS(d.ax.split("T")),r,r,r,r,r,r,r,r)
s=A.aG(D.bdW,r,C.RE,w?r:new B.ecL(x,d),r)
x=w?r:new B.ecM(x,d)
return A.av(A.bu(!1,r,r,r,!0,r,r,r,!0,r,r,u,r,r,r,r,r,r,!1,r,r,r,r,r,t,r,v,r,r,A.a6(C.N,A.a([s,A.aV(w?C.xG:C.iB,r,C.arh,x,r)],y.p),C.W,0,8),r),r,r,r,r,C.c0,r)},
$S:846}
B.ecL.prototype={
$0(){return B.a5f(this.a,this.b,!1)},
$S:0}
B.ecM.prototype={
$0(){return B.a5f(this.a,this.b,!0)},
$S:0}
B.edl.prototype={
$0(){return this.a.y.n(0,this.b.a)},
$S:0}
B.edm.prototype={
$0(){return this.a.y.X(0,this.b.a)},
$S:0}
B.ed3.prototype={
$1(d){y.E.a(d)
return d.f||C.b.j(d.e).length!==0},
$S:z+0}
B.ed4.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bR(new B.ed2(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x),null)},
$S:6}
B.ed2.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="\u2022"
y.N.a(a0)
y.D.a(a1)
x=A.bs(a0,C.aP,y.w).w
w=f.a
v=f.b
u=f.c
t=f.d
s=f.e
r=f.f
q=f.r
p=y.p
o=A.E(A.a([D.aVA,A.bO(C.Bq,D.e8Z,new B.ecX(w,v,a1,u,t,s,r,q),e)],p),C.m,C.aS,C.j,0,e)
n=A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),u,e,e,e,e,e,2,D.bj4,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,e,e,e,e,4,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,C.hu,!0,C.p,e,C.E,e,e,e,e)
m=A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),t,e,e,e,e,e,2,D.bpW,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.E,e,e,e,e)
l=A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),r,e,e,e,e,e,2,D.by_,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,C.ah,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.E,e,e,e,e)
k=w.a
j=A.a([D.aMb],y.Y)
i=A.B(v)
C.c.q(j,new A.y(v,i.i("V<v?>(1)").a(new B.ecY()),i.i("y<1,V<v?>>")))
i=f.w
j=A.a([o,C.Q,n,C.H,new A.ba(A.a([m,l,A.aT(D.bx0,k,!0,!0,j,e,new B.ecZ(w,a1),e,y.I)],p),640,12,12,e,e),C.V,new A.ba(A.a([A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),s,e,e,e,e,e,2,D.bjY,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.E,e,e,e,e),A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),i,e,e,e,e,e,2,D.bjO,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.E,e,e,e,e),A.a2(e,C.v,!1,e,!0,C.k,e,A.a3(),q,e,e,e,e,e,2,D.byL,C.n,!0,e,!0,e,!1,e,C.D,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.x,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.E,e,e,e,e)],p),640,12,12,e,e)],p)
if(w.d!=null){v=y.e.i("aM.T")
o=C.aX.h(0,v.a(50))
o.toString
n=A.a_(8)
m=C.aX.h(0,v.a(200))
m.toString
m=A.aW(m,1)
l=w.d
l.toString
v=C.aX.h(0,v.a(900))
v.toString
C.c.q(j,A.a([C.H,A.a7(e,A.c(l,e,e,e,e,A.K(e,e,v,e,e,e,e,e,e,e,e,12.5,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.C,e,e,new A.ab(o,e,m,n,e,e,C.F),e,e,e,e,C.b0,e,e,e)],p))}v=w.c
if(v!=null){v=v.a?C.au.E(0.08):C.c6.E(0.1)
o=A.a_(10)
n=A.aW(w.c.a?C.au.E(0.35):C.c6.E(0.4),1)
m=w.c.a
l=m?C.d5:C.AG
k=y.e
h=k.i("aM.T")
if(m){m=C.by.h(0,h.a(700))
m.toString}else{m=C.bR.h(0,h.a(800))
m.toString}m=A.R(l,m,e,20)
l=w.c
m=A.E(A.a([m,C.O,A.a1(A.c(l.a?"Matched: "+l.w+" \u2022 "+l.x+" ("+l.y+")":"No High-Confidence Unit Match Found \u2014 Select Unit Override Above",e,e,e,e,C.cR,e,e,e),1),A.bi(e,e,A.c(f.x.d.R(l.as),e,e,e,e,C.dr,e,e,e),e,e,e,e,e,e,C.T)],p),C.m,C.h,C.j,0,e)
l=w.c
h=l.ay
if(h.length===0)h="Standard"
g=l.at
if(g.length===0)g="Auto"
l=l.ch
l=l!=null?" \u2022 Auto-Approves Portal Submission #"+A.k(l):""
l=A.a([m,C.aa,A.c("Confidence: "+h+" \u2022 Ref #: "+g+l,e,e,e,e,C.ab,e,e,e)],p)
m=w.c.cx
if(m.length!==0){k=C.cv.h(0,k.i("aM.T").a(800))
k.toString
C.c.q(l,A.a([C.ar,A.c(m,e,e,e,e,A.K(e,e,k,e,e,e,e,e,e,e,e,12,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e)],p))}C.c.q(j,A.a([C.H,A.a7(e,A.z(l,C.u,C.h,C.j,0,C.l),C.C,e,e,new A.ab(v,e,n,o,e,e,C.F),e,e,e,e,C.ao,e,e,e)],p))}v=A.b9(A.z(j,C.u,C.h,C.J,0,C.l),e,C.n,e,e,e,e,C.U)
o=w.b
n=A.aI(!1,C.a6,e,e,!0,e,e,o?e:new B.ed_(a0),e,e)
m=A.aG(D.a33,e,D.dul,o?e:new B.ed0(w,a1,f.x,u,t,s,i,q,r,a0),e)
l=o?C.ex:C.L8
return A.aS(A.a([n,m,A.aV(l,e,D.dNZ,o?e:new B.ed1(w,a1,f.x,u,t,s,i,q,r,a0),e)],p),e,new A.aQ(new A.b6(0,760,0,x.a.b*0.8),v,e),e,e,e,!1,e,D.d3C,e)},
$S:8}
B.ecX.prototype={
$0(){var x,w,v,u,t=this,s=t.b,r=s.length!==0?C.c.hQ(s,new B.ecU(),new B.ecV(s)):null
s=r==null
x=!s
w=x&&r.e.length!==0?r.e:"Alex Tremblay"
v=s?null:r.d
if(v==null)v="Unit 204"
u=x&&r.w>0?r.w:1850
t.c.$1(new B.ecW(t.a,t.d,w,u,"CA1A"+C.b.bn(C.r.t(Date.now()),6),v,t.e,t.f,t.r,t.w))},
$S:0}
B.ecU.prototype={
$1(d){return y.E.a(d).y>0},
$S:z+0}
B.ecV.prototype={
$0(){return C.c.gS(this.a)},
$S:z+10}
B.ecW.prototype={
$0(){var x=this,w=x.c,v=x.d,u=x.e,t=x.f
x.b.sT(0,"INTERAC e-Transfer: "+w+" has sent you $"+C.d.p(v,2)+" (CAD) and the funds have been automatically deposited into your account.\nReference Number: "+u+"\nMessage: Rent for "+t)
x.r.sT(0,u)
x.w.sT(0,w)
x.x.sT(0,C.d.p(v,2))
x.y.sT(0,"Rent for "+t)
x.a.d=null},
$S:0}
B.ecY.prototype={
$1(d){var x=null
y.E.a(d)
return A.bj(A.c(d.d+" ("+d.e+")",x,C.a1,x,x,x,x,x,x),d.a,y.I)},
$S:z+11}
B.ecZ.prototype={
$1(d){return this.b.$1(new B.ecT(this.a,A.af(d)))},
$S:4}
B.ecT.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.ed_.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.ed0.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:l=u.b
k=u.a
l.$1(new B.ecR(k))
t=u.c.Q
s=k.a
r=u.d.a.a
q=u.e.a.a
p=u.f.a.a
o=u.r.a.a
n=u.w.a.a
x=3
return A.b(new A.kz(new A.aq()).WC(A.c4(C.b.j(u.x.a.a)),!0,n,t,r,q,o,p,s),$async$$0)
case 3:m=e
if(u.y.e==null){x=1
break}l.$1(new B.ecS(k,m))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ecR.prototype={
$0(){var x=this.a
x.b=!0
x.d=null},
$S:0}
B.ecS.prototype={
$0(){var x,w=this.a
w.b=!1
x=this.b
if(x==null)w.d="Could not reach CoreApi /api/Payments/reconcile-etransfer. Verify text or amount and try again."
else w.c=x},
$S:0}
B.ed1.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:k=u.b
j=u.a
k.$1(new B.ecO(j))
t=u.c
s=t.Q
r=j.a
q=u.d.a.a
p=u.e.a.a
o=u.f.a.a
n=u.r.a.a
m=u.w.a.a
x=3
return A.b(new A.kz(new A.aq()).WC(A.c4(C.b.j(u.x.a.a)),!1,m,s,q,p,n,o,r),$async$$0)
case 3:l=e
s=u.y
if(s.e==null){x=1
break}k.$1(new B.ecP(j))
if(l==null||!l.a){k.$1(new B.ecQ(j,l))
x=1
break}A.T(s,!1).M(null,y.X)
k=t.c
if(k==null){x=1
break}k=k.G(y.q).f
j=C.by.h(0,y.e.i("aM.T").a(800))
j.toString
s=l.c
r=l.at
q=l.x
k.N(A.aL(null,null,null,j,null,C.k,null,A.c(s?"Interac Ref #"+r+" was already recorded for "+q+".":"\u2705 Reconciled "+t.d.R(l.as)+" Interac e-Transfer for "+q+" ("+l.y+") \u2022 Ref #"+r+"!",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
t.lU()
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ecO.prototype={
$0(){var x=this.a
x.b=!0
x.d=null},
$S:0}
B.ecP.prototype={
$0(){return this.a.b=!1},
$S:0}
B.ecQ.prototype={
$0(){var x=this.a,w=x.c=this.b
x.d=(w==null?null:w.cx.length!==0)===!0?w.cx:"Unable to auto-match Interac e-Transfer. Please choose a Unit Override above and retry."},
$S:0}
B.edk.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bR(new B.edj(x.a,x.b,x.c,x.d,x.e,x.f,x.r),null)},
$S:6}
B.edj.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null
y.N.a(d)
y.D.a(e)
x=A.bs(d,C.aP,y.w).w
w=p.b
v=p.c
u=p.d
t=y.p
s=A.a([A.a2(o,C.v,!1,o,!0,C.k,o,A.a3(),w,o,o,o,o,o,2,D.bzO,C.n,!0,o,!0,o,!1,o,C.D,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.x,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.E,o,o,o,o),A.a2(o,C.v,!1,o,!0,C.k,o,A.a3(),v,o,o,o,o,o,2,D.blz,C.n,!0,o,!0,o,!1,o,C.D,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.x,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.E,o,o,o,o),A.a2(o,C.v,!1,o,!0,C.k,o,A.a3(),u,o,o,o,o,o,2,D.bj_,C.n,!0,o,!0,o,!1,o,C.D,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.x,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.E,o,o,o,o)],t)
r=p.a
q=r.b
v=A.aV(D.bbX,o,D.dXV,q?o:new B.edc(r,e,p.e,w,v,u,d),o)
w=A.a([new A.ba(s,640,12,12,o,o),C.H,A.a6(C.N,A.a([v,A.bh(C.Lw,o,D.dVX,q?o:new B.edd(r,e,p.e,w,d),o)],t),C.W,8,8),C.bo,D.e5G,C.Q],t)
v=p.f
if(v.length!==0){u=r.a
s=A.B(v)
q=s.i("y<1,V<v>>")
v=A.t(new A.y(v,s.i("V<v>(1)").a(new B.ede()),q),q.i("Y.E"))
v=A.a1(A.aT(D.byM,u,!0,!1,v,o,new B.edf(r,e),o,y.S),1)
w.push(A.E(A.a([v,C.O,A.aG(C.a10,o,D.e1h,r.b||r.a==null?o:new B.edg(r,e,p.r,d,p.e),o)],t),C.m,C.h,C.j,0,o))}v=r.e
if(v!=null){u=C.by.h(0,y.e.i("aM.T").a(800))
u.toString
C.c.q(w,A.a([C.H,A.c(v,o,o,o,o,A.K(o,o,u,o,o,o,o,o,o,o,o,13,o,o,C.a4,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],t))}v=r.d
if(v!=null&&v.r.length!==0){v=A.a([C.H],t)
u=r.d.r
u=A.dy(u,0,A.e6(6,"count",y.S),A.B(u).c)
s=u.$ti
C.c.q(v,new A.y(u,s.i("x(Y.E)").a(new B.edh(p.e)),s.i("y<Y.E,x>")))
C.c.q(w,v)}if(r.c!=null){v=C.au.E(0.08)
u=A.a_(8)
s=r.c
C.c.q(w,A.a([C.H,A.a7(o,A.z(A.a([A.c(s.x+" \u2022 Tax Year "+s.c,o,o,o,o,C.dr,o,o,o),C.ar,A.c("Tenant: "+s.r+" \u2022 Premises: "+s.e+" ("+s.f+")",o,o,o,o,C.ab,o,o,o),A.c("Total Lawful Rent Received: "+p.e.d.R(s.y)+" CAD ("+r.c.z+" payments)",o,o,o,o,C.bN,o,o,o)],t),C.u,C.h,C.j,0,C.l),C.C,o,o,new A.ab(v,o,o,u,o,o,C.F),o,o,o,o,C.ao,o,o,o)],t))}w=A.b9(A.z(w,C.a8,C.h,C.J,0,C.l),o,C.n,o,o,o,o,C.U)
return A.aS(A.a([A.aI(!1,C.bw,o,o,!0,o,o,new B.edi(d),o,o)],t),o,new A.aQ(new A.b6(0,760,0,x.a.b*0.8),w,o),o,o,o,!1,o,D.d3d,o)},
$S:8}
B.edc.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:o=u.b
n=u.a
o.$1(new B.eda(n))
t=u.c
s=t.Q
r=C.b.j(u.d.a.a)
q=A.c4(C.b.j(u.e.a.a))
if(q==null)q=0
x=3
return A.b(new A.kz(new A.aq()).abq(r,!1,q,s,A.aF(C.b.j(u.f.a.a),null)),$async$$0)
case 3:p=e
if(u.r.e==null){x=1
break}o.$1(new B.edb(n,p,t))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.eda.prototype={
$0(){return this.a.b=!0},
$S:0}
B.edb.prototype={
$0(){var x,w=this.a
w.b=!1
x=w.d=this.b
w.e=x!=null?"Posted "+x.d+" new monthly rent charge(s) ("+x.e+" already posted) \u2022 Total "+this.c.d.R(x.f)+".":"Could not reach CoreApi /api/Payments/generate-monthly-charges."},
$S:0}
B.edd.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.b
p=u.a
q.$1(new B.ed8(p))
t=u.c
s=t.Q
x=3
return A.b(new A.kz(new A.aq()).arm(C.b.j(u.d.a.a),!1,s),$async$$0)
case 3:r=e
if(u.e.e==null){x=1
break}q.$1(new B.ed9(p,r,t))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ed8.prototype={
$0(){return this.a.b=!0},
$S:0}
B.ed9.prototype={
$0(){var x,w=this.a
w.b=!1
x=this.b
w.e=x!=null?"Auto-posted "+x.d+" recurring T776 fixed bill(s) ("+x.e+" already posted) \u2022 "+this.c.d.R(x.f)+".":"No active recurring expense templates found."},
$S:0}
B.ede.prototype={
$1(d){var x=null
y.E.a(d)
return A.bj(A.c(d.c+" \u2022 "+d.d+" ("+d.e+")",x,C.a1,x,x,x,x,x,x),d.a,y.S)},
$S:z+4}
B.edf.prototype={
$1(d){return this.b.$1(new B.ed7(this.a,A.af(d)))},
$S:4}
B.ed7.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.edg.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=u.b
q=u.a
r.$1(new B.ed5(q))
t=q.a
t.toString
x=3
return A.b(new A.kz(new A.aq()).abI(A.bt(u.c),t),$async$$0)
case 3:s=e
if(u.d.e==null){x=1
break}r.$1(new B.ed6(q,s,u.e))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.ed5.prototype={
$0(){return this.a.b=!0},
$S:0}
B.ed6.prototype={
$0(){var x,w=this.a
w.b=!1
x=w.c=this.b
w.e=x!=null?"Loaded "+x.z+" rent payment receipt(s) totaling "+this.c.d.R(x.y)+" CAD.":"Unable to load rent receipt package."},
$S:0}
B.edh.prototype={
$1(d){var x,w=null
y.aq.a(d)
x=A.c(d.c+" \u2022 "+d.e+" ("+d.f+")",w,w,w,w,w,w,w,w)
return A.bu(!1,w,!0,w,!0,w,w,w,!0,w,w,D.bgg,w,w,w,w,w,w,!1,w,w,w,w,w,A.c(d.cx,w,w,w,w,w,w,w,w),w,x,w,w,A.c(this.a.d.R(d.ay),w,w,w,w,C.av,w,w,w),w)},
$S:2465}
B.edi.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.fbb.prototype={
$1(d){y.N.a(d)
return new B.OW(this.a,this.b,this.c,null)},
$S:z+12}
B.ejP.prototype={
$1(d){var x,w,v,u,t
y.d.a(d)
x=this.a
w=x.c
if(w==null)return
if(x.f==null){w=A.ah(w,!1,y.J)
v=w==null?null:w.gdm()
if(v==null)v=C.cT
if(v.length!==0){u=C.c.gS(v)
t=u.ah
if(t==null)t=u.a
if(t!=null&&t>0)x.l(new B.ejO(x,t,u))}}x.z7()
x.Iy()},
$S:14}
B.ejO.prototype={
$0(){var x=this.a
x.f=this.b
x.r=this.c.Q},
$S:0}
B.ejo.prototype={
$0(){return this.a.CW=!0},
$S:0}
B.ejp.prototype={
$0(){var x=this.a
x.cy=this.b
x.CW=!1},
$S:0}
B.ejl.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=q.b
if(o>0&&q.c>0){x=q.c
w=p.r
if(w==null)w="Property #"+x
v=p.e
v===$&&A.n()
u=p.w
t=p.gawP()
s=Date.now()
r=C.b.c_(C.r.t(A.cm(new A.Z(Date.now(),0,!1))),2,"0")
u=A.ft6(p.x,!1,""+A.bt(new A.Z(s,0,!1))+"-"+r,v,q.d,p.y,x,w,t,o,null,u)
o=u}else o=null
p.cx=o},
$S:0}
B.ejq.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.ejr.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.ejs.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.ejm.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.ejn.prototype={
$0(){return this.a.ch=!1},
$S:0}
B.ejB.prototype={
$1(d){var x
y.O.a(d)
x=d.ah
if(x==null)x=d.a
return x==this.a.f},
$S:7}
B.ejC.prototype={
$1(d){var x,w,v
A.af(d)
if(d==null)return
x=this.b
w=A.B(x)
v=this.a
v.l(new B.ejz(v,d,A.aE(new A.G(x,w.i("w(1)").a(new B.ejA(d)),w.i("G<1>")),y.O)))
v.z7()
v.Iy()},
$S:4}
B.ejA.prototype={
$1(d){var x
y.O.a(d)
x=d.ah
if(x==null)x=d.a
return x===this.a},
$S:7}
B.ejz.prototype={
$0(){var x,w=this.a
w.f=this.b
x=this.c
w.r=x==null?null:x.Q},
$S:0}
B.ejD.prototype={
$1(d){var x=this.a
x.l(new B.ejy(x,this.b))
x.z7()},
$S:3}
B.ejy.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.ejG.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new B.ejx(x,d))
x.z7()}},
$S:9}
B.ejx.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.ejH.prototype={
$1(d){var x
A.N(d)
if(d!=null){x=this.a
x.l(new B.ejw(x,d))
x.z7()}},
$S:9}
B.ejw.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.ejI.prototype={
$1(d){return this.a.z7()},
$S:2}
B.ejJ.prototype={
$1(d){return this.a.z7()},
$S:2}
B.ejK.prototype={
$1(d){return this.a.z7()},
$S:2}
B.ejL.prototype={
$1(d){var x=this.a
x.l(new B.ejv(x,d))
x.z7()},
$S:10}
B.ejv.prototype={
$0(){return this.a.y=this.b!==!1},
$S:0}
B.ejM.prototype={
$1(d){var x=this.a
return x.l(new B.eju(x,d))},
$S:10}
B.eju.prototype={
$0(){return this.a.Q=this.b!==!1},
$S:0}
B.ejN.prototype={
$0(){var x=this.a
x.l(new B.ejt(x,this.b))},
$S:0}
B.ejt.prototype={
$0(){var x=this.a,w=this.b,v=w.r
x.w=v.length!==0?v:x.w
x.as.sT(0,w.w)
x.at.sT(0,C.d.p(w.z,2))
v=w.y
x.x=v.length!==0?v:x.x
x.cx=w},
$S:0}
B.ejE.prototype={
$0(){var x,w=this.a,v=w.f
if(v==null)v=w.a.c
x=w.r
w=x==null?w.a.d:x
return A.aWz(this.b,v,w,null)},
$S:0}
B.ejF.prototype={
$0(){return A.T(this.a,!1).bp(y.X)},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.agH.prototype,"gbPq","bPr",3)
x(w,"gbVD","a2R",1)
x(w,"gbyR","Pj",1)
x(w,"gbzM","a_l",1)
x(w=B.amd.prototype,"gaW2","bSw",3)
x(w,"gayA","lU",1)
x(w=B.amv.prototype,"gbPp","Iy",1)
x(w,"gc4I","a53",1)
x(w,"gbZt","a3V",1)})();(function inheritance(){var x=a.inheritMany
x(A.iQ,[B.bwr,B.f7G,B.ciG,B.ciT,B.ciU,B.ciN,B.ciO,B.ciP,B.ciQ,B.eaV,B.eaW,B.eaU,B.eaT,B.eaS,B.eaO,B.eaR,B.eaL,B.ecE,B.ecF,B.ecf,B.eci,B.eck,B.ecl,B.ecm,B.ecn,B.eco,B.ec5,B.ecp,B.ecB,B.ec_,B.ecC,B.ecD,B.ebQ,B.ebL,B.ebM,B.ebx,B.eby,B.ebC,B.ebD,B.ebE,B.ebF,B.ebG,B.ebH,B.ebI,B.ebq,B.ebr,B.ebc,B.ebe,B.eb1,B.eb7,B.eb8,B.ecN,B.ed3,B.ed4,B.ecU,B.ecY,B.ecZ,B.edk,B.ede,B.edf,B.edh,B.fbb,B.ejP,B.ejB,B.ejC,B.ejA,B.ejD,B.ejG,B.ejH,B.ejI,B.ejJ,B.ejK,B.ejL,B.ejM])
x(A.aC,[B.JT,B.asr,B.ass])
x(A.aA,[B.K5,B.Hg,B.OW])
x(A.a0,[B.agH,B.amd,B.amv])
x(A.lC,[B.ciH,B.ciI,B.ciJ,B.ciK,B.ciE,B.ciF,B.ciS,B.ciM,B.ciL,B.ciW,B.ciX,B.eaX,B.eaY,B.eaZ,B.eaP,B.eaQ,B.eaM,B.eaN,B.ebY,B.ecG,B.ecH,B.ecI,B.ecJ,B.ecK,B.ec9,B.eca,B.ecb,B.ecc,B.ecd,B.ece,B.ecg,B.ebW,B.ech,B.ebX,B.ebV,B.ebU,B.ebT,B.ebP,B.ec4,B.ecq,B.ecr,B.ecs,B.ect,B.ecv,B.ecw,B.ecx,B.ecy,B.ecz,B.ecA,B.ebO,B.ec0,B.ec1,B.ec2,B.ec3,B.ebN,B.ebR,B.ebS,B.ebZ,B.ebv,B.ebu,B.ebt,B.ebs,B.ebJ,B.ebz,B.ebA,B.ebB,B.ebb,B.ebh,B.eba,B.ebi,B.eb9,B.eb0,B.eb_,B.ebl,B.eb6,B.ebm,B.eb4,B.eb5,B.ebf,B.ebg,B.eb2,B.eb3,B.ecL,B.ecM,B.edl,B.edm,B.ecX,B.ecV,B.ecW,B.ecT,B.ed_,B.ed0,B.ecR,B.ecS,B.ed1,B.ecO,B.ecP,B.ecQ,B.edc,B.eda,B.edb,B.edd,B.ed8,B.ed9,B.ed7,B.edg,B.ed5,B.ed6,B.edi,B.ejO,B.ejo,B.ejp,B.ejl,B.ejq,B.ejr,B.ejs,B.ejm,B.ejn,B.ejz,B.ejy,B.ejx,B.ejw,B.ejv,B.eju,B.ejN,B.ejt,B.ejE,B.ejF])
x(A.qE,[B.ciV,B.ciR,B.ec6,B.ec7,B.ec8,B.ecj,B.ecu,B.ebK,B.ebw,B.ebp,B.ebd,B.ebk,B.ebj,B.ebo,B.ebn,B.ed2,B.edj])})()
A.o0(b.typeUniverse,JSON.parse('{"K5":{"aA":[],"x":[],"I":[]},"agH":{"a0":["K5"],"a0.T":"K5"},"Hg":{"aA":[],"x":[],"I":[]},"amd":{"a0":["Hg"],"a0.T":"Hg"},"OW":{"aA":[],"x":[],"I":[]},"amv":{"a0":["OW"],"a0.T":"OW"}}'))
var y=(function rtii(){var x=A.b2
return{G:x("JT"),k:x("b6"),N:x("a4"),_:x("cq<v>"),b:x("d6"),r:x("V<m>"),a:x("V<m>(m)"),u:x("V<v>"),V:x("V<v>(v)"),n:x("V<v?>"),d:x("ca"),x:x("a5<JT>"),U:x("a5<asr>"),F:x("a5<ud>"),K:x("a5<cM>"),t:x("a5<V<m>>"),v:x("a5<V<v>>"),Y:x("a5<V<v?>>"),T:x("a5<aZ<@>>"),Z:x("a5<Q<m,@>>"),L:x("a5<aC>"),W:x("a5<+charge,date,description,payment(ae,m,m,ae)>"),s:x("a5<m>"),p:x("a5<x>"),c:x("U<kJ>"),g:x("U<lo>"),j:x("U<@>"),m:x("aX<m,ae>"),o:x("aX<v,m>"),P:x("Q<m,@>"),f:x("Q<@,@>"),Q:x("y<+charge,date,description,payment(ae,m,m,ae),+balance,charge,date,description,payment(ae,ae,m,m,ae)>"),aQ:x("y<m,V<m>>"),bs:x("y<v,V<v>>"),e:x("kf"),w:x("nK"),A:x("ki"),O:x("dJ"),aL:x("+charge,date,description,payment(ae,m,m,ae)"),B:x("+balance,charge,date,description,payment(ae,ae,m,m,ae)"),a3:x("+balance,charge,date,description,payment(ae,ae,m,m,ae)(+charge,date,description,payment(ae,m,m,ae))"),bz:x("cx<v>"),E:x("kJ"),R:x("m"),aq:x("Ua"),l:x("lo"),b1:x("H"),c7:x("x"),C:x("d1<aD?>"),q:x("np"),y:x("w"),i:x("ae"),z:x("@"),S:x("v"),cq:x("ass?"),h:x("Q<m,@>?"),X:x("aC?"),J:x("mF?"),d4:x("a1p?"),I:x("v?"),H:x("~"),M:x("~()"),bP:x("~(ca)"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.dLK=new A.d("No positive deposit rows found in the provided CSV.",null,null,null,null,null,null,null,null,null,null)
D.aBN=new A.eA(C.b2,null,null,D.dLK,null)
D.dWU=new A.d('Paste CSV lines above and click "Preview Auto-Match" or "Post Matched Payments".',null,C.lo,null,null,null,null,null,null,null,null)
D.aC4=new A.eA(C.b2,null,null,D.dWU,null)
D.dUa=new A.d("Auto-Match Unit & Tenant",null,null,null,null,null,null,null,null,null,null)
D.aMb=new A.V(null,D.dUa,C.S,null,y.n)
D.dBO=new A.d("\u2014 Select Unit \u2014",null,null,null,null,null,null,null,null,null,null)
D.aME=new A.V(0,D.dBO,C.S,null,y.u)
D.dw0=new A.d("Paste Bank / Interac e-Transfer CSV rows (Date, Sender / Tenant Name, Amount, Reference). Auto-matches by Tenant Name, Unit #, or Rent Amount.",null,C.ab,null,null,null,null,null,null,null,null)
D.aUf=new A.by(1,C.ai,D.dw0,null)
D.e6P=new A.d("Paste an Interac e-Transfer Autodeposit confirmation email/SMS or enter details below. Auto-matches Reference #, Tenant Name/Email, Unit, and Pending Resident Portal submissions.",null,C.b5,null,null,null,null,null,null,null,null)
D.aVA=new A.by(1,C.ai,D.e6P,null)
D.dTR=new A.d("RUBS Utility Apportionment & Tenant Ledger Billing",null,C.e4,null,null,null,null,null,null,null,null)
D.aVV=new A.by(1,C.ai,D.dTR,null)
D.dJu=new A.d('Upload a Canadian bank CSV (RBC, TD, Scotiabank, BMO, CIBC, Tangerine) or click "Load RBC / Interac Sample" to preview side-by-side confidence matching.',null,null,C.bh,null,null,null,null,null,null,null)
D.aC1=new A.eA(C.b2,null,null,D.dJu,null)
D.aW7=new A.by(1,C.ai,D.aC1,null)
D.b1j=new A.W(63426,"MaterialIcons",null,!1)
D.KU=new A.W(983797,"MaterialIcons",null,!1)
D.b59=new A.A(D.KU,18,null,null,null)
D.b5u=new A.A(C.dS,18,null,null,null)
D.b7u=new A.A(C.kP,null,C.aG,null,null)
D.b8J=new A.A(D.KU,16,null,null,null)
D.b0U=new A.W(63057,"MaterialIcons",null,!1)
D.b96=new A.A(D.b0U,18,null,null,null)
D.a18=new A.A(I.a_5,18,null,null,null)
D.a1i=new A.A(C.kP,15,null,null,null)
D.bbB=new A.A(C.oG,16,null,null,null)
D.bbX=new A.A(C.ZU,18,null,null,null)
D.bcd=new A.A(C.qR,16,null,null,null)
D.b36=new A.W(985126,"MaterialIcons",null,!1)
D.bdS=new A.A(D.b36,18,null,null,null)
D.bdW=new A.A(C.hh,16,C.bD,null,null)
D.be2=new A.A(C.qX,18,null,null,null)
D.beH=new A.A(C.eg,16,null,null,null)
D.bfJ=new A.A(C.vv,18,null,null,null)
D.b0j=new A.W(62225,"MaterialIcons",null,!1)
D.bgg=new A.A(D.b0j,18,C.au,null,null)
D.a33=new A.A(C.KR,16,null,null,null)
D.bhe=new A.A(C.kP,16,null,null,null)
D.a3d=new A.A(C.oG,null,C.au,null,null)
D.bj_=new A.J(null,null,null,"Prorated Days (Optional)",null,null,null,null,null,null,"Full month",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bj4=new A.J(null,null,null,"Raw Interac e-Transfer Deposit Notification (Email / SMS)",null,null,null,null,null,null,"INTERAC e-Transfer: Jane Doe has sent you $1,850.00 (CAD)... Reference Number: CA1983921",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bjI=new A.J(null,null,null,"Apportionment Formula",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bjO=new A.J(null,null,null,"Sender Email (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bjY=new A.J(null,null,null,"Sender Name (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.blz=new A.J(null,null,null,"Parking / Locker Fee (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.blU=new A.J(null,null,null,"Amount",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bm_=new A.J(null,null,null,null,null,null,null,null,null,null,"2026-11-01, John Smith, 1850.00, ET-994812\n2026-11-01, Unit 204 Interac, 1650.00, ET-994819",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bn_=new A.J(null,null,null,"Master Utility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bn8=new A.J(null,null,null,"Master Bill Total ($ CAD) *",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bpW=new A.J(null,null,null,"Interac Reference # (Optional)",null,null,null,null,null,null,"e.g. CA1983921",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bqB=new A.J(null,null,null,"Paste RBC / TD / Scotiabank / BMO / CIBC / Tangerine Statement CSV (Outgoing debits are ignored automatically)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bus=new A.J(null,null,null,"Canadian Bank Format",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.buF=new A.J(null,null,null,"Target Unit / Lease",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bvv=new A.J(null,null,null,"Owner Common Area Deduction %",null,null,null,null,null,null,"10.0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,"%",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bvV=new A.J(null,null,null,"Grace Period (Days)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bx0=new A.J(null,null,null,"Unit Override (Auto-Detect)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.by_=new A.J(null,null,null,"Amount (CAD $)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.byL=new A.J(null,null,null,"e-Transfer Message / Memo",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.byM=new A.J(null,null,null,"Select Unit for Official Rent Receipt",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bzi=new A.J(null,null,null,"Utility Provider (Optional)",null,null,null,null,null,null,"Enbridge Gas / Municipal Water",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bzO=new A.J(null,null,null,"Billing Period (YYYY-MM)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.cZ8=new A.bf("ON","Ontario (O. Reg. 394/10)")
D.d0K=new A.bf("BC","BC (RTB Policy 1)")
D.d_c=new A.bf("AB","Alberta RTA")
D.c6u=x([D.cZ8,D.d0K,D.d_c],A.b2("a5<+(m,m)>"))
D.dIU=new A.d("ON \u2022 Form N4",null,null,null,null,null,null,null,null,null,null)
D.aQ7=new A.V("ON",D.dIU,C.S,null,y.r)
D.e9U=new A.d("BC \u2022 RTB-30",null,null,null,null,null,null,null,null,null,null)
D.aKO=new A.V("BC",D.e9U,C.S,null,y.r)
D.dy2=new A.d("AB \u2022 s.29",null,null,null,null,null,null,null,null,null,null)
D.aLV=new A.V("AB",D.dy2,C.S,null,y.r)
D.dT9=new A.d("QC \u2022 TAL",null,null,null,null,null,null,null,null,null,null)
D.aMt=new A.V("QC",D.dT9,C.S,null,y.r)
D.e3q=new A.d("MB \u2022 RTB",null,null,null,null,null,null,null,null,null,null)
D.aOW=new A.V("MB",D.e3q,C.S,null,y.r)
D.dri=new A.d("SK \u2022 ORT",null,null,null,null,null,null,null,null,null,null)
D.aLr=new A.V("SK",D.dri,C.S,null,y.r)
D.dMI=new A.d("NS \u2022 Form D",null,null,null,null,null,null,null,null,null,null)
D.aPW=new A.V("NS",D.dMI,C.S,null,y.r)
D.e1V=new A.d("NB \u2022 RTT",null,null,null,null,null,null,null,null,null,null)
D.aNF=new A.V("NB",D.e1V,C.S,null,y.r)
D.c9H=x([D.aQ7,D.aKO,D.aLV,D.aMt,D.aOW,D.aLr,D.aPW,D.aNF],y.t)
D.dwb=new A.d("Ledger Entry Description",null,null,null,null,null,null,null,null,null,null)
D.aID=new A.cM(D.dwb,!1,null)
D.dGV=new A.d("Charge (+)",null,null,null,null,null,null,null,null,null,null)
D.aIZ=new A.cM(D.dGV,!0,null)
D.dol=new A.d("Payment (-)",null,null,null,null,null,null,null,null,null,null)
D.aJW=new A.cM(D.dol,!0,null)
D.aIs=new A.cM(C.arm,!0,null)
D.ckV=x([C.Vp,D.aID,D.aIZ,D.aJW,D.aIs],y.K)
D.ckX=x([3,5,7,10,15],A.b2("a5<v>"))
D.dSy=new A.d("1-Click Rent Roll Checkoff",null,null,null,null,null,null,null,null,null,null)
D.azF=new A.cq(0,M.a1X,D.dSy,y._)
D.e97=new A.d("Bank / Interac e-Transfer CSV Matcher",null,null,null,null,null,null,null,null,null,null)
D.azJ=new A.cq(1,F.LR,D.e97,y._)
D.cnt=x([D.azF,D.azJ],A.b2("a5<cq<v>>"))
D.coU=x(["Auto","RBC Royal Bank","TD Canada Trust","Scotiabank","BMO Bank of Montreal","CIBC","Tangerine"],y.s)
D.dRX=new A.d("Suite Floor Area (Sq.Ft.)",null,null,null,null,null,null,null,null,null,null)
D.aKB=new A.V("SquareFootage",D.dRX,C.S,null,y.r)
D.e44=new A.d("Equal Suite Division",null,null,null,null,null,null,null,null,null,null)
D.aOL=new A.V("EqualSplit",D.e44,C.S,null,y.r)
D.dLr=new A.d("Occupant Head-Count (BC/AB)",null,null,null,null,null,null,null,null,null,null)
D.aQC=new A.V("OccupancyCount",D.dLr,C.S,null,y.r)
D.dXG=new A.d("50/50 SqFt + Occupants (BC/AB)",null,null,null,null,null,null,null,null,null,null)
D.aPn=new A.V("Hybrid_50_50",D.dXG,C.S,null,y.r)
D.cpK=x([D.aKB,D.aOL,D.aQC,D.aPn],y.t)
D.csf=x([],A.b2("a5<aX<m,ae>>"))
D.e3H=new A.d("Select",null,null,null,null,null,null,null,null,null,null)
D.aJX=new A.cM(D.e3H,!1,null)
D.dJh=new A.d("Property & Unit",null,null,null,null,null,null,null,null,null,null)
D.aK_=new A.cM(D.dJh,!1,null)
D.e7_=new A.d("Tenant / Status",null,null,null,null,null,null,null,null,null,null)
D.aJj=new A.cM(D.e7_,!1,null)
D.e5u=new A.d("Lease / Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aJi=new A.cM(D.e5u,!0,null)
D.dPb=new A.d("Paid Month / YTD",null,null,null,null,null,null,null,null,null,null)
D.aJU=new A.cM(D.dPb,!0,null)
D.dNo=new A.d("Arrears Balance",null,null,null,null,null,null,null,null,null,null)
D.aJ2=new A.cM(D.dNo,!0,null)
D.dYf=new A.d("Aging Bucket",null,null,null,null,null,null,null,null,null,null)
D.aJ6=new A.cM(D.dYf,!0,null)
D.dw3=new A.d("Statutory Notice Action",null,null,null,null,null,null,null,null,null,null)
D.aJQ=new A.cM(D.dw3,!1,null)
D.ctl=x([D.aJX,D.aK_,D.aJj,D.aJi,D.aJU,D.aJ2,D.aJ6,D.aJQ],y.K)
D.aPI=new A.V("Enbridge Natural Gas",G.asI,C.S,null,y.r)
D.e0j=new A.d("Municipal Water / Sewer",null,null,null,null,null,null,null,null,null,null)
D.aQl=new A.V("Water / Sewer",D.e0j,C.S,null,y.r)
D.cuT=x([D.aPI,D.aQl,H.Ia,E.VZ],y.t)
D.WA=new A.aO(14,6,14,4)
D.Ra=new A.ax(!0,C.cC,null,null,null,null,11,C.b4,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAO=new A.d("EXPORT",null,D.Ra,null,null,null,null,null,null,null,null)
D.cUQ=new A.P(D.WA,D.dAO,null)
D.dRP=new A.d("BILLING, RUBS & CRA / LTB",null,D.Ra,null,null,null,null,null,null,null,null)
D.cUU=new A.P(D.WA,D.dRP,null)
D.aS7=new A.aO(14,8,14,4)
D.dBb=new A.d("RECONCILIATION & MATCHING",null,D.Ra,null,null,null,null,null,null,null,null)
D.cVK=new A.P(D.aS7,D.dBb,null)
D.ba9=new A.A(C.kP,null,C.au,null,null)
D.e0v=new A.d("Automated Monthly Rent Ledger, Recurring Bills & RTA s.109 Receipts",null,null,null,null,null,null,null,null,null,null)
D.aUw=new A.by(1,C.ai,D.e0v,null)
D.ctI=x([D.ba9,C.O,D.aUw],y.p)
D.d3d=new A.cU(C.at,C.h,C.j,C.m,null,C.l,null,0,D.ctI,null)
D.bf8=new A.A(D.KU,null,C.au,null,null)
D.dzj=new A.d("1-Tap Canadian Interac e-Transfer Auto-Reconciliation",null,null,null,null,null,null,null,null,null,null)
D.aVJ=new A.by(1,C.ai,D.dzj,null)
D.coG=x([D.bf8,C.O,D.aVJ],y.p)
D.d3C=new A.cU(C.at,C.h,C.j,C.m,null,C.l,null,0,D.coG,null)
D.dt2=new A.d("Batch Rent Roll Posting & Bank / Interac e-Transfer Matcher",null,null,null,null,null,null,null,null,null,null)
D.aVk=new A.by(1,C.ai,D.dt2,null)
D.cm9=x([D.a3d,C.O,D.aVk],y.p)
D.d3D=new A.cU(C.at,C.h,C.j,C.m,null,C.l,null,0,D.cm9,null)
D.e16=new A.d("Canadian Multi-Bank Statement & Interac e-Transfer Batch Studio",null,null,null,null,null,null,null,null,null,null)
D.aUQ=new A.by(1,C.ai,D.e16,null)
D.c7h=x([F.a0S,C.O,D.aUQ],y.p)
D.d4h=new A.cU(C.at,C.h,C.j,C.m,null,C.l,null,0,D.c7h,null)
D.e1M=new A.d("Connect to CoreApi server to export server PDF statement.",null,null,null,null,null,null,null,null,null,null)
D.d9f=new A.bo(D.e1M,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dG_=new A.d("Please select a valid property before posting RUBS.",null,null,null,null,null,null,null,null,null,null)
D.daj=new A.bo(D.dG_,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.e4Y=new A.d("Enter a Master Bill Total greater than $0.00 CAD.",null,null,null,null,null,null,null,null,null,null)
D.dam=new A.bo(D.e4Y,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dpi=new A.d("Downloaded & copied all Statutory Notices & Certificates of Service!",null,null,null,null,null,null,null,null,null,null)
D.daK=new A.bo(D.dpi,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dKK=new A.d("Tenant Running Ledger Statement downloaded & copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.db5=new A.bo(D.dKK,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dnL=new A.d("Could not generate statutory notices. Check CoreApi connection.",null,null,null,null,null,null,null,null,null,null)
D.dbo=new A.bo(D.dnL,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dW6=new A.d("Select a property and enter a Master Bill Total (> $0.00) to export PDF.",null,null,null,null,null,null,null,null,null,null)
D.dcb=new A.bo(D.dW6,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dsT=new A.d("Official Canadian Rent Receipts Packet downloaded & copied to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.dcQ=new A.bo(D.dsT,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dyj=new A.d("Select a property or load rent roll units before opening RUBS Utility Billing.",null,null,null,null,null,null,null,null,null,null)
D.apy=new A.bo(D.dyj,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dPT=new A.d("Select or assign at least one matched unit row to post.",null,null,null,null,null,null,null,null,null,null)
D.dd7=new A.bo(D.dPT,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.doE=new A.d("Canadian CRA & LTB/RTB Suite",null,null,null,null,null,null,null,null,null,null)
D.dqu=new A.d("Select All",null,null,null,null,null,null,null,null,null,null)
D.dsC=new A.d("Monthly Billing & RTA s.109 Receipts",null,null,null,null,null,null,null,null,null,null)
D.ar4=new A.d("Quick Rent Matcher",null,null,null,null,null,null,null,null,null,null)
D.dtP=new A.d("Arrears Only",null,null,null,null,null,null,null,null,null,null)
D.dtU=new A.d("Export Rent Receipts",null,null,null,null,null,null,null,null,null,null)
D.dul=new A.d("Preview Match",null,null,null,null,null,null,null,null,null,null)
D.dxY=new A.d("Load RBC / Interac Sample",null,null,null,null,null,null,null,null,null,null)
D.dy4=new A.d("Load",null,null,null,null,null,null,null,null,null,null)
D.dyc=new A.d("Export Tenant Ledger Statement",null,null,null,null,null,null,null,null,null,null)
D.dyr=new A.d("Vacant Units",null,null,null,null,null,null,null,null,null,null)
D.dz3=new A.d("Export All Packets",null,null,null,null,null,null,null,null,null,null)
D.dAP=new A.d("Interac e-Transfer Reconcile",null,null,null,null,null,null,null,null,null,null)
D.dFd=new A.d("Running Ledger & Late Fee",null,C.ab,null,null,null,null,null,null,null,null)
D.dFB=new A.d("Upload Bank .CSV",null,null,null,null,null,null,null,null,null,null)
D.dFM=new A.d("Quick Tools:",null,C.em,null,null,null,null,null,null,null,null)
D.dGt=new A.d("Record Owner Common-Area Share to CRA Form T776 Line 9220 (Utilities)",null,null,null,null,null,null,null,null,null,null)
D.dHA=new A.d("Statutory Notice",null,C.ab,null,null,null,null,null,null,null,null)
D.dHR=new A.d("Monthly Billing & RTA s.109",null,null,null,null,null,null,null,null,null,null)
D.dLP=new A.d("Log Payment",null,null,null,null,null,null,null,null,null,null)
D.dM0=new A.d("Load Sample e-Transfer CSV",null,null,null,null,null,null,null,null,null,null)
D.dNZ=new A.d("Reconcile & Post Receipt",null,null,null,null,null,null,null,null,null,null)
D.dO7=new A.d("Canadian Bank CSV Studio",null,null,null,null,null,null,null,null,null,null)
D.dOq=new A.d("Reconcile & Tools \u25be",null,null,null,null,null,null,null,null,null,null)
D.dP8=new A.d("One-Time Courtesy Waiver",null,null,null,null,null,null,null,null,null,null)
D.dVO=new A.d("CRA & LTB/RTB Suite",null,null,null,null,null,null,null,null,null,null)
D.dVX=new A.d("Auto-Post Recurring T776 Bills",null,null,null,null,null,null,null,null,null,null)
D.dWe=new A.d("Export Rent Roll CSV",null,null,null,null,null,null,null,null,null,null)
D.dX3=new A.d("Record Payment Form",null,null,null,null,null,null,null,null,null,null)
D.dXV=new A.d("Post Monthly Rent Charges",null,null,null,null,null,null,null,null,null,null)
D.dZ8=new A.d("Ledger & Late Fee",null,C.ab,null,null,null,null,null,null,null,null)
D.e_9=new A.d("Sub-Meters",null,null,null,null,null,null,null,null,null,null)
D.e1h=new A.d("Preview Receipt",null,null,null,null,null,null,null,null,null,null)
D.e2S=new A.d("Post Apportioned Utility Charges to Tenant Running Ledgers",null,null,null,null,null,null,null,null,null,null)
D.e5G=new A.d("Official Canadian Rent Receipt Generator (Ontario RTA s.109 / CRA Rent Credit)",null,C.av,null,null,null,null,null,null,null,null)
D.e8Z=new A.d("Load Sample Interac Email",null,null,null,null,null,null,null,null,null,null)
D.e95=new A.d("Bank CSV Studio",null,null,null,null,null,null,null,null,null,null)
D.ea1=new A.d("Preview Auto-Match (Dry Run)",null,null,null,null,null,null,null,null,null,null)
D.eaE=new A.d("Aging Buckets:",null,C.bN,null,null,null,null,null,null,null,null)
D.atq=new A.d("RUBS Utility Billing",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["p+FBwosES0yMCaNiNA3t/SihZhM="]=a.current})($__dart_deferred_initializers__);