((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,I,K,L,E,F,B={
bms(d,e){var x=0,w=A.i(y.h),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$bms=A.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=d.w
m=m>0?m:d.x
p=y.R
o=y.z
s=A.aD(["propertyId",d.b,"unitId",d.a,"propertyName",d.c,"unitName",d.d,"tenantName",d.e,"jurisdictionCode",e,"monthlyRent",m,"arrearsBalance",d.y,"daysPastDue",d.at,"deliveryMethod","Hand Delivered to Tenant","servedBy","Landlord / Property Manager"],p,o)
u=4
x=7
return A.b($.lW().a8("/api/v1/notices/generate-from-arrears",s),$async$bms)
case 7:r=g
if(r.b===200){m=r
m=A.V(A.U(m.e)).C(0,m.w).length!==0}else m=!1
if(m){m=r
q=C.D.N(0,A.V(A.U(m.e)).C(0,m.w),null)
if(y.P.b(q)){v=q
x=1
break}if(y.f.b(q)){m=A.bq(q,p,o)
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
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$bms,w)},
XH(d,e,f,g){var x=0,w=A.i(y.cq),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$XH=A.j(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:k=$.lW()
j=$.qA
i=j==null?$.k4().a:j
j=y.R
p=y.z
o=A.K(j,p)
if(i!=null&&i>0)o.k(0,"portfolioId",i)
if(f!=null&&f>0)o.k(0,"propertyId",f)
o.k(0,"dryRunPreviewOnly",d)
if(g!=null&&C.b.j(g).length!==0)o.k(0,"rawBankOrETransferCsv",C.b.j(g))
if(e!=null&&e.length!==0){n=A.E(e)
m=n.i("z<1,P<m,@>>")
n=A.t(new A.z(e,n.i("P<m,@>(1)").a(new B.bmp()),m),m.i("S.E"))
o.k(0,"entries",n)}s=o
u=4
x=7
return A.b(k.a8("/api/v1/payments/batch-reconcile",s),$async$XH)
case 7:r=a1
if(r.b===200){k=r
k=A.V(A.U(k.e)).C(0,k.w).length!==0}else k=!1
if(k){k=r
q=C.D.N(0,A.V(A.U(k.e)).C(0,k.w),null)
if(y.P.b(q)){k=B.eF1(q)
v=k
x=1
break}else if(y.f.b(q)){k=B.eF1(A.bq(q,j,p))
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
case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$XH,w)},
eF1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=J.aa(d),h=i.h(d,"items")
if(h==null)h=i.h(d,"Items")
x=A.a([],y.U)
if(y.j.b(h))for(w=J.as(h),v=y.f,u=y.R,t=y.z;w.B();){s=w.gG(w)
if(v.b(s)){r=A.bq(s,u,t)
q=r.h(0,"paymentId")
q=A.ap(q==null?r.h(0,"PaymentId"):q)
if(q!=null)C.f.D(q)
q=r.h(0,"unitId")
q=A.fZ(q==null?r.h(0,"UnitId"):q)
p=r.h(0,"propertyName")
if(p==null)p=r.h(0,"PropertyName")
p=J.p(p==null?"":p)
o=r.h(0,"unitName")
if(o==null)o=r.h(0,"UnitName")
o=J.p(o==null?"":o)
n=r.h(0,"tenantName")
if(n==null)n=r.h(0,"TenantName")
n=J.p(n==null?"":n)
m=r.h(0,"amount")
m=A.cN(m==null?r.h(0,"Amount"):m)
l=r.h(0,"receiptNumber")
if(l==null)l=r.h(0,"ReceiptNumber")
l=J.p(l==null?"":l)
k=r.h(0,"matchConfidence")
if(k==null)k=r.h(0,"MatchConfidence")
k=J.p(k==null?"":k)
j=r.h(0,"posted")
C.c.n(x,new B.anv(q,p,o,n,m,l,k,J.D(j==null?r.h(0,"Posted"):j,!0)))}}w=i.h(d,"dryRunPreviewOnly")
J.D(w==null?i.h(d,"DryRunPreviewOnly"):w,!0)
w=i.h(d,"matchedCount")
w=A.fZ(w==null?i.h(d,"MatchedCount"):w)
v=i.h(d,"unmatchedCount")
v=A.fZ(v==null?i.h(d,"UnmatchedCount"):v)
u=i.h(d,"postedCount")
u=A.fZ(u==null?i.h(d,"PostedCount"):u)
t=i.h(d,"totalAmountPosted")
return new B.anw(w,v,u,A.cN(t==null?i.h(d,"TotalAmountPosted"):t),x)},
bmp:function bmp(){},
Hs:function Hs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
anv:function anv(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
anw:function anw(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
eRu(d,e,f){var x=null
return A.aP(x,x,!0,x,new B.err(f,e),d,x,!0,!0,y.y)},
err:function err(d,e){this.a=d
this.b=e},
HC:function HC(d,e,f){this.c=d
this.d=e
this.a=f},
acl:function acl(d,e,f,g){var _=this
_.d=d
_.e=e
_.f="Auto"
_.w=_.r=!1
_.x=null
_.y=f
_.z=g
_.c=_.a=null},
c1T:function c1T(){},
c1U:function c1U(d,e){this.a=d
this.b=e},
c1V:function c1V(d,e){this.a=d
this.b=e},
c1W:function c1W(d){this.a=d},
c1X:function c1X(d,e){this.a=d
this.b=e},
c1R:function c1R(d){this.a=d},
c1S:function c1S(d,e){this.a=d
this.b=e},
c25:function c25(){},
c26:function c26(d){this.a=d},
c24:function c24(d,e){this.a=d
this.b=e},
c27:function c27(d,e){this.a=d
this.b=e},
c23:function c23(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c2_:function c2_(d,e){this.a=d
this.b=e},
c1Z:function c1Z(d,e,f){this.a=d
this.b=e
this.c=f},
c20:function c20(d){this.a=d},
c21:function c21(){},
c22:function c22(d,e){this.a=d
this.b=e},
c1Y:function c1Y(d,e,f){this.a=d
this.b=e
this.c=f},
c28:function c28(d,e){this.a=d
this.b=e},
c29:function c29(d){this.a=d},
f4x(d){return new B.F_(d,null)},
F_:function F_(d,e){this.c=d
this.a=e},
ahv:function ahv(d,e,f,g,h){var _=this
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
dF5:function dF5(d){this.a=d},
dF6:function dF6(d,e,f){this.a=d
this.b=e
this.c=f},
dF3:function dF3(){},
dF4:function dF4(d){this.a=d},
dF2:function dF2(d){this.a=d},
dF7:function dF7(d,e){this.a=d
this.b=e},
dF1:function dF1(d,e){this.a=d
this.b=e},
dF0:function dF0(){},
dEU:function dEU(d){this.a=d},
dEV:function dEV(d){this.a=d},
dEW:function dEW(d){this.a=d},
dEX:function dEX(d,e){this.a=d
this.b=e},
dER:function dER(){},
dES:function dES(d,e){this.a=d
this.b=e},
dET:function dET(d){this.a=d},
dGG:function dGG(){},
dGH:function dGH(){},
dGI:function dGI(){},
dGT:function dGT(){},
dH3:function dH3(){},
dHa:function dHa(){},
dHb:function dHb(d){this.a=d},
dGx:function dGx(d,e){this.a=d
this.b=e},
dHc:function dHc(d,e){this.a=d
this.b=e},
dHd:function dHd(d,e){this.a=d
this.b=e},
dHe:function dHe(d){this.a=d},
dHf:function dHf(d){this.a=d},
dGP:function dGP(d){this.a=d},
dHg:function dHg(d){this.a=d},
dGJ:function dGJ(d,e){this.a=d
this.b=e},
dGK:function dGK(d,e,f){this.a=d
this.b=e
this.c=f},
dGL:function dGL(d,e){this.a=d
this.b=e},
dGM:function dGM(d,e){this.a=d
this.b=e},
dGN:function dGN(d,e,f){this.a=d
this.b=e
this.c=f},
dGO:function dGO(d,e,f){this.a=d
this.b=e
this.c=f},
dGQ:function dGQ(d,e){this.a=d
this.b=e},
dGS:function dGS(d){this.a=d},
dGF:function dGF(){},
dGR:function dGR(d){this.a=d},
dGw:function dGw(){},
dGU:function dGU(){},
dGV:function dGV(d){this.a=d},
dGE:function dGE(d,e){this.a=d
this.b=e},
dGW:function dGW(d){this.a=d},
dGD:function dGD(d,e){this.a=d
this.b=e},
dGX:function dGX(d){this.a=d},
dGC:function dGC(d){this.a=d},
dGY:function dGY(d){this.a=d},
dGB:function dGB(d,e){this.a=d
this.b=e},
dGs:function dGs(d,e){this.a=d
this.b=e},
dGZ:function dGZ(d){this.a=d},
dGA:function dGA(d){this.a=d},
dH_:function dH_(d,e){this.a=d
this.b=e},
dH0:function dH0(d,e){this.a=d
this.b=e},
dH1:function dH1(d,e,f){this.a=d
this.b=e
this.c=f},
dH2:function dH2(d,e){this.a=d
this.b=e},
dH4:function dH4(d,e){this.a=d
this.b=e},
dH5:function dH5(d,e,f){this.a=d
this.b=e
this.c=f},
dH6:function dH6(d,e,f){this.a=d
this.b=e
this.c=f},
dH7:function dH7(d,e){this.a=d
this.b=e},
dH8:function dH8(d,e){this.a=d
this.b=e},
dGt:function dGt(d,e){this.a=d
this.b=e},
dGr:function dGr(d,e,f){this.a=d
this.b=e
this.c=f},
dGu:function dGu(d,e){this.a=d
this.b=e},
dGv:function dGv(d,e){this.a=d
this.b=e},
dGy:function dGy(d,e,f){this.a=d
this.b=e
this.c=f},
dGz:function dGz(d){this.a=d},
dH9:function dH9(){},
dGo:function dGo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dGn:function dGn(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dGc:function dGc(d){this.a=d},
dGd:function dGd(){},
dGe:function dGe(d,e){this.a=d
this.b=e},
dGb:function dGb(d,e){this.a=d
this.b=e},
dGf:function dGf(d,e){this.a=d
this.b=e},
dGa:function dGa(d){this.a=d},
dGg:function dGg(d,e){this.a=d
this.b=e},
dG9:function dG9(d){this.a=d},
dGh:function dGh(d,e){this.a=d
this.b=e},
dG8:function dG8(d,e){this.a=d
this.b=e},
dGi:function dGi(d){this.a=d},
dGj:function dGj(d){this.a=d},
dGk:function dGk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dGl:function dGl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dGm:function dGm(d,e){this.a=d
this.b=e},
dFz:function dFz(){},
dFA:function dFA(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dFy:function dFy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dFl:function dFl(d){this.a=d},
dFm:function dFm(d){this.a=d},
dFn:function dFn(d,e){this.a=d
this.b=e},
dFk:function dFk(d,e){this.a=d
this.b=e},
dFq:function dFq(d,e,f){this.a=d
this.b=e
this.c=f},
dFj:function dFj(d,e){this.a=d
this.b=e},
dFa:function dFa(){},
dFr:function dFr(d,e){this.a=d
this.b=e},
dFi:function dFi(d){this.a=d},
dFt:function dFt(){},
dFs:function dFs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFg:function dFg(d,e,f){this.a=d
this.b=e
this.c=f},
dF9:function dF9(d,e,f){this.a=d
this.b=e
this.c=f},
dFh:function dFh(d){this.a=d},
dF8:function dF8(){},
dFu:function dFu(d,e,f){this.a=d
this.b=e
this.c=f},
dFf:function dFf(d,e){this.a=d
this.b=e},
dFv:function dFv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFd:function dFd(d){this.a=d},
dFe:function dFe(d,e){this.a=d
this.b=e},
dFx:function dFx(){},
dFw:function dFw(d,e){this.a=d
this.b=e},
dFo:function dFo(d){this.a=d},
dFp:function dFp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dFb:function dFb(d){this.a=d},
dFc:function dFc(d){this.a=d},
dF_:function dF_(d){this.a=d},
dEY:function dEY(d,e){this.a=d
this.b=e},
dEZ:function dEZ(d,e){this.a=d
this.b=e},
dGp:function dGp(d,e){this.a=d
this.b=e},
dGq:function dGq(d,e){this.a=d
this.b=e},
dFR:function dFR(){},
dFS:function dFS(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dFQ:function dFQ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dFK:function dFK(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dFH:function dFH(){},
dFI:function dFI(d){this.a=d},
dFJ:function dFJ(d,e,f,g,h,i,j,k,l,m){var _=this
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
dFL:function dFL(){},
dFM:function dFM(d,e){this.a=d
this.b=e},
dFG:function dFG(d,e){this.a=d
this.b=e},
dFN:function dFN(d){this.a=d},
dFO:function dFO(d,e,f,g,h,i,j,k,l,m){var _=this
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
dFE:function dFE(d){this.a=d},
dFF:function dFF(d,e){this.a=d
this.b=e},
dFP:function dFP(d,e,f,g,h,i,j,k,l,m){var _=this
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
dFB:function dFB(d){this.a=d},
dFC:function dFC(d){this.a=d},
dFD:function dFD(d,e){this.a=d
this.b=e},
dG7:function dG7(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dG6:function dG6(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dG_:function dG_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dFY:function dFY(d){this.a=d},
dFZ:function dFZ(d,e,f){this.a=d
this.b=e
this.c=f},
dG0:function dG0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFW:function dFW(d){this.a=d},
dFX:function dFX(d,e,f){this.a=d
this.b=e
this.c=f},
dG1:function dG1(){},
dG2:function dG2(d,e){this.a=d
this.b=e},
dFV:function dFV(d,e){this.a=d
this.b=e},
dG3:function dG3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dFT:function dFT(d){this.a=d},
dFU:function dFU(d,e,f){this.a=d
this.b=e
this.c=f},
dG4:function dG4(d){this.a=d},
dG5:function dG5(d){this.a=d},
aQz(d,e,f,g){var x=0,w=A.i(y.H)
var $async$aQz=A.j(function(h,i){if(h===1)return A.e(i,w)
for(;;)switch(x){case 0:x=2
return A.b(A.aP(null,null,!0,null,new B.euz(f,g,e),d,null,!0,!0,y.H),$async$aQz)
case 2:return A.f(null,w)}})
return A.h($async$aQz,w)},
euz:function euz(d,e,f){this.a=d
this.b=e
this.c=f},
M8:function M8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahM:function ahM(d,e,f,g){var _=this
_.d=d
_.e=$
_.r=_.f=null
_.w="Enbridge Natural Gas"
_.x="SquareFootage"
_.Q=_.y=!0
_.as=e
_.at=f
_.ax=g
_.ch=_.ay=!1
_.c=_.a=_.CW=null},
dNb:function dNb(d){this.a=d},
dNa:function dNa(d,e,f){this.a=d
this.b=e
this.c=f},
dMN:function dMN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dMQ:function dMQ(d){this.a=d},
dMR:function dMR(d,e){this.a=d
this.b=e},
dMS:function dMS(d){this.a=d},
dMO:function dMO(d){this.a=d},
dMP:function dMP(d){this.a=d},
dN_:function dN_(d){this.a=d},
dN0:function dN0(d,e){this.a=d
this.b=e},
dMZ:function dMZ(d){this.a=d},
dMY:function dMY(d,e,f){this.a=d
this.b=e
this.c=f},
dN1:function dN1(d,e){this.a=d
this.b=e},
dMX:function dMX(d,e){this.a=d
this.b=e},
dN2:function dN2(d){this.a=d},
dMW:function dMW(d,e){this.a=d
this.b=e},
dN3:function dN3(d){this.a=d},
dMV:function dMV(d,e){this.a=d
this.b=e},
dN4:function dN4(d){this.a=d},
dN5:function dN5(d){this.a=d},
dN6:function dN6(d){this.a=d},
dN7:function dN7(d){this.a=d},
dMU:function dMU(d,e){this.a=d
this.b=e},
dN8:function dN8(d){this.a=d},
dMT:function dMT(d,e){this.a=d
this.b=e},
dN9:function dN9(d){this.a=d}},D,M,N,G
J=c[1]
A=c[0]
C=c[2]
H=c[40]
I=c[47]
K=c[34]
L=c[20]
E=c[36]
F=c[44]
B=a.updateHolder(c[11],B)
D=c[43]
M=c[42]
N=c[46]
G=c[45]
B.Hs.prototype={
ad(){var x=this,w=A.K(y.R,y.z)
w.k(0,"unitId",x.a)
w.k(0,"senderOrTenantName",x.b)
w.k(0,"amount",x.c)
w.k(0,"paymentMethod",x.d)
w.k(0,"receiptOrReference",x.e)
return w},
gaT(){return this.a}}
B.anv.prototype={
gaT(){return this.b},
gbk(d){return this.c},
gbC(){return this.d}}
B.anw.prototype={}
B.HC.prototype={
a0(){var x=y.S
return new B.acl(new A.kQ(new A.at()),new A.H(C.Q,$.aq()),A.K(x,x),A.bo(x))},
gah(){return this.d}}
B.acl.prototype={
u(){var x=this.e
x.K$=$.aq()
x.J$=0
this.ag()},
bAd(){var x,w,v,u,t,s,r=this,q="Chequing,00192-4812091,",p=A.a(["Account Type,Account Number,Transaction Date,Cheque Number,Description 1,Description 2,CAD$,USD$"],y.s),o=C.c.gS(new A.X(Date.now(),0,!1).a7().split("T")),n=r.a.c,m=A.E(n),l=m.i("J<1>")
l=A.v2(new A.J(n,m.i("x(1)").a(new B.c1T()),l),3,l.i("q.E"))
x=A.t(l,A.G(l).i("q.E"))
n=x.length
if(n!==0)for(m=q+o+',,"e-Transfer - Autodeposit","',w=101,v=0;v<x.length;x.length===n||(0,A.a1)(x),++v,w=s){u=x[v]
t=u.e
t=C.b.j(t).length!==0&&t.toLowerCase()!=="vacant"?t:u.d
s=w+1
C.c.n(p,m+t+" CA9928"+w+'",'+C.f.p(u.w,2)+",")}else C.c.n(p,q+o+',,"e-Transfer - Autodeposit","ALEX TREMBLAY UNIT 2 CA9928101",1850.00,')
C.c.n(p,q+o+',,"Hydro One Bill Payment","OUTGOING DEBIT",-142.30,')
r.l(new B.c1U(r,p))
r.La()},
Yi(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Yi=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.Li(M.L8,null,C.hO),$async$Yi)
case 7:r=e
if(r==null){x=1
break}s.l(new B.c1V(s,r))
x=8
return A.b(s.La(),$async$Yi)
case 8:u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.af(n)
o=s.c
if(o==null){x=1
break}o.H(y.q).f.P(A.aN(null,null,null,null,null,C.k,null,A.c("Could not read CSV file: "+A.k(q),null,null,null,null,null,null,null,null),null,C.N,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$Yi,w)},
La(){var x=0,w=A.i(y.H),v,u=this,t,s,r
var $async$La=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:r=u.e
if(C.b.j(r.a.a).length===0){x=1
break}u.l(new B.c1W(u))
t=u.a.d
x=3
return A.b(u.d.bUH(u.f,!0,t,r.a.a),$async$La)
case 3:s=e
if(u.c==null){x=1
break}u.l(new B.c1X(u,s))
case 1:return A.f(v,w)}})
return A.h($async$La,w)},
Vh(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Vh=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:h=u.x
if(h==null||h.y.length===0){x=1
break}t=A.a([],y.Z)
for(s=h.y,r=s.length,q=y.R,p=y.z,o=u.y,n=u.z,m=0;m<s.length;s.length===r||(0,A.a1)(s),++m){l=s[m]
k=l.a
if(n.m(0,k)||l.ax)continue
j=o.h(0,k)
if(j==null)j=l.c
if(j<=0)continue
C.c.n(t,A.aD(["unitId",j,"transactionDate",l.w,"senderOrTenantName",l.r,"rawMemo",l.x,"amount",l.y,"receiptOrReference",l.z],q,p))}if(t.length===0){u.c.H(y.q).f.P(D.cZV)
x=1
break}u.l(new B.c1R(u))
s=u.a.d
x=3
return A.b(u.d.bUG(h.b,!1,t,s),$async$Vh)
case 3:i=e
if(u.c==null){x=1
break}u.l(new B.c1S(u,i))
x=i!=null?4:5
break
case 4:s=i.x
x=s.length!==0?6:7
break
case 6:x=8
return A.b(A.cW(new A.cT(s)),$async$Vh)
case 8:case 7:s=u.c
if(s==null){x=1
break}s.H(y.q).f.P(A.aN(null,null,null,null,null,C.k,null,A.c("Posted "+i.r+" rent payment(s) ($"+C.f.p(i.w,2)+" CAD) & copied Canadian Rent Receipts to clipboard!",null,null,null,null,null,null,null,null),null,C.n4,null,null,null,null,null,null,null,null,null,null))
s=u.c
s.toString
A.a0(s,!1).M(!0,y.y)
case 5:case 1:return A.f(v,w)}})
return A.h($async$Vh,w)},
bPX(d){var x=y.e.i("au.T")
switch(d){case"Exact":x=C.au.h(0,x.a(700))
x.toString
return x
case"Probable":x=C.bb.h(0,x.a(800))
x.toString
return x
default:x=C.as.h(0,x.a(700))
x.toString
return x}},
O(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.x,m=A.bu(d,C.bg,y.w).w,l=p.f,k=y.o
k=A.t(new A.z(D.ci4,y.a.a(new B.c25()),k),k.i("S.E"))
l=A.aI(A.aT(D.boN,l,!0,!1,k,o,new B.c26(p),o,y.R),o,220)
k=A.aH(D.b5M,o,D.dpa,p.gbFX(),o)
x=A.aH(C.pU,o,D.dix,p.gbAc(),o)
w=p.r
v=w?o:p.gblg()
u=y.p
v=A.a([A.ae(C.O,A.a([l,k,x,A.bf(D.b82,A.c(w?"Matching...":"Parse & Match Rent Roll",o,o,o,o,o,o,o,o),v,o)],u),C.a3,8,8),C.Y,A.Y(o,C.x,!1,o,!0,C.k,o,A.Z(),p.e,o,o,o,o,o,2,D.bkU,C.o,!0,o,!0,o,!1,o,C.B,o,o,o,o,o,o,o,o,4,3,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.y,o,o,o,o,o,o,o,o,o,o,o,C.fU,!0,C.p,o,C.C,o,o,o,o),C.Y],u)
l=n!=null
if(l){k=C.ax.E(0.08)
x=A.a5(8)
w=A.c("Format: "+n.b,o,o,o,o,C.eQ,o,o,o)
t=n.d
s=y.e.i("au.T")
s.a(800)
r=C.au.h(0,800)
r.toString
r=A.c("Exact Matches: "+t,o,o,o,o,A.R(o,o,r,o,o,o,o,o,o,o,o,12.5,o,o,C.a5,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
t=n.e
s=C.bb.h(0,s.a(900))
s.toString
s=A.c("Probable: "+t,o,o,o,o,A.R(o,o,s,o,o,o,o,o,o,o,o,12.5,o,o,C.a5,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)
t=n.f
q=C.as.h(0,800)
q.toString
x=A.ah(o,A.ae(C.O,A.a([w,r,s,A.c("Unmatched: "+t,o,o,o,o,A.R(o,o,q,o,o,o,o,o,o,o,o,12.5,o,o,C.a5,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],u),C.W,6,16),C.E,o,o,new A.aj(k,o,o,x,o,o,C.I),o,o,o,o,C.cP,o,o,o)
k=n.y.length
C.c.q(v,A.a([x,C.R,A.O(k===0?D.axu:A.hj(o,new B.c27(p,n),k,o,o,!1),1)],u))}else v.push(D.aQo)
k=A.aI(A.A(v,C.ag,C.i,C.j,0,C.m),o,17976931348623157e292)
u=A.a([],u)
if(l&&n.x.length!==0)u.push(A.bQ(C.pY,D.dHr,new B.c28(n,d),o))
u.push(A.aL(!1,C.a9,o,o,!0,o,o,new B.c29(d),o,o))
x=p.w
l=x||!l||n.y.length===0?o:p.gbm7()
u.push(A.b_(D.b8d,o,A.c(x?"Posting Rent Roll Batch...":"1-Click Approve & Post Matched Payments",o,o,o,o,o,o,o,o),l,o))
return A.aV(u,new A.bm(new A.b7(0,920,0,m.a.b*0.84),k,o),o,o,D.cS_,o)}}
B.F_.prototype={
a0(){var x=A.mO(null,null,"$"),w=y.S
return new B.ahv(x,new A.H(C.Q,$.aq()),C.uW,A.bo(w),A.bo(w))}}
B.ahv.prototype={
a6(){var x,w=this
w.aa()
x=w.a.c
if(x==null){x=$.ea().a
if(typeof x!=="number")return x.aC()
if(!(x>0))x=null}w.Q=x
$.dS().al(0,w.gapw())
$.ea().al(0,w.gaLp())
w.lM()},
bD5(){var x,w=this
if(w.c==null)return
x=$.ea().a
w.Q=x>0?x:w.a.c
w.lM()},
u(){var x,w=this
$.dS().a4(0,w.gapw())
$.ea().a4(0,w.gaLp())
x=w.e
x.K$=$.aq()
x.J$=0
w.ag()},
lM(){var x=0,w=A.i(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lM=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}s.l(new B.dF5(s))
u=4
r=$.dS().a
x=7
return A.b(A.db(A.a([L.aw4(r,s.Q),$.e4().b32(s.Q,"Pending")],y.T),y.z),$async$lM)
case 7:q=e
p=y.d4.a(J.n(q,0))
o=y.g.a(J.n(q,1))
if(s.c==null){x=1
break}s.l(new B.dF6(s,p,o))
u=2
x=6
break
case 4:u=3
l=t.pop()
n=A.af(l)
if(s.c==null){x=1
break}s.l(new B.dF7(s,n))
x=6
break
case 3:x=2
break
case 6:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$lM,w)},
gbqA(){var x,w=this.w,v=w==null?null:w.z
if(v==null)v=E.ckR
w=A.E(v)
x=w.i("J<1>")
w=A.t(new A.J(v,w.i("x(1)").a(new B.dF1(this,C.b.j(this.e.a.a).toLowerCase())),x),x.i("q.E"))
return w},
aN9(d){var x,w,v,u,t,s,r,q,p,o,n=null
y.c.a(d)
for(x=d.length,w=y.G,v=0,u="Property,Unit,Tenant,Occupied,BaseRent,MarketRent,CollectedThisMonth,CollectedYTD,ArrearsBalance,DaysPastDue,AgingBucket,RecommendedNotice\n";v<d.length;d.length===x||(0,A.a1)(d),++v,u=s){t=d[v]
s=new B.dF0()
r=s.$1(t.c)
q=s.$1(t.d)
p=s.$1(t.e)
o=t.f?"Yes":"No"
s=u+(C.c.Z(A.a([r,q,p,o,C.f.p(t.w,2),C.f.p(t.x,2),C.f.p(t.z,2),C.f.p(t.Q,2),C.f.p(t.y,2),t.at,s.$1(t.ax),s.$1(t.ay)],w),",")+"\n")}A.cW(new A.cT(u.charCodeAt(0)==0?u:u))
this.c.H(y.q).f.P(A.aN(n,n,n,n,n,C.k,n,A.c("Copied "+d.length+" Rent Roll & Arrears rows to clipboard as CSV!",n,n,n,n,n,n,n,n),n,C.N,n,n,n,n,n,n,n,n,n,n))},
UT(d){return this.bfH(y.c.a(d))},
bfH(d){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o
var $async$UT=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:q=A.E(d)
p=q.i("J<1>")
o=A.t(new A.J(d,q.i("x(1)").a(new B.dEU(u)),p),p.i("q.E"))
if(o.length===0){x=1
break}u.l(new B.dEV(u))
t=A.a([],y.Z)
q=o.length,s=0
case 3:if(!(s<o.length)){x=5
break}x=6
return A.b(B.bms(o[s],u.at),$async$UT)
case 6:r=f
if(r!=null)C.c.n(t,r)
case 4:o.length===q||(0,A.a1)(o),++s
x=3
break
case 5:if(u.c==null){x=1
break}u.l(new B.dEW(u))
if(t.length===0){u.c.H(y.q).f.P(D.cYu)
x=1
break}q=u.c
q.toString
x=7
return A.b(A.aP(null,null,!0,null,new B.dEX(u,t),q,null,!0,!0,y.H),$async$UT)
case 7:u.lM()
case 1:return A.f(v,w)}})
return A.h($async$UT,w)},
O(b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5=a3.w,a6=a3.gbqA(),a7=y.R,a8=A.K(y.S,a7),a9=a5==null,b0=!a9
if(b0)for(x=a5.z,w=x.length,v=0;v<x.length;x.length===w||(0,A.a1)(x),++v){u=x[v]
t=u.b
if(t>0)a8.k(0,t,u.c)}s=b0&&a5.c>0?a5.d/a5.c*100:0
r=A.bu(b1,C.bg,y.w).w.a.a<960
b0=y.i
q=C.c.b5(a6,0,new B.dGG(),b0)
p=C.c.b5(a6,0,new B.dGH(),b0)
o=C.c.b5(a6,0,new B.dGI(),b0)
n=C.c.b5(a6,0,new B.dGT(),b0)
m=C.c.b5(a6,0,new B.dH3(),b0)
b0=A.E(a6)
x=b0.i("x(1)")
w=b0.i("J<1>")
l=new A.J(a6,x.a(new B.dHa()),w).gF(0)
t=y.p
a7=A.a([new A.ks(A.hf(a4,a4,a4,a4,!1,!1,D.c3A,new B.dHb(a3),a4,a4,a3.at,a7),a4),C.J],t)
k=y.e
j=k.i("au.T")
if(r){j=C.au.h(0,j.a(700))
j.toString
a7.push(new A.t1(a4,a4,a4,a4,C.zz,a4,new B.dHc(a3,b1),"Post Expected Rent",a4,a4,A.DX(a4,j,a4,a4,a4,a4,a4,C.a7,a4,a4,a4,a4,a4,a4,a4,a4,a4),C.dX5,a4))}else{j=C.au.h(0,j.a(700))
j.toString
a7.push(A.b_(C.zz,a4,C.anP,new B.dHd(a3,b1),A.da(j,C.a7,a4,a4,a4,a4)))}a7.push(C.J)
if(r)a7.push(A.art(D.YO,new B.dHe(b1),"Record Payment"))
else a7.push(A.bf(D.YO,E.api,new B.dHf(b1),a4))
a7.push(C.J)
j=a6.length===0
i=A.dP(D.dl1,D.b_k,j?a4:new B.dGJ(a3,a6))
h=A.dP(D.dx1,F.Jd,j?a4:new B.dGK(a3,b1,a6))
g=A.dP(D.an9,C.XT,j?a4:new B.dGL(a3,a6))
f=A.dP(D.ddA,C.IG,new B.dGM(a3,a6))
e=A.dP(D.apr,C.q3,new B.dGN(a3,b1,a6))
d=A.dP(D.da6,D.b_E,new B.dGO(a3,b1,a6))
a7.push(A.pR(new B.dGP(r),A.a([D.cLD,i,h,g,C.xk,D.cKN,f,e,d,C.xk,D.cKJ,A.dP(D.dEJ,C.pV,j?a4:new B.dGQ(a3,a6))],t)))
a7.push(C.aZ)
i=a3.gapw()
a7.push(A.aw(a4,a4,a4,C.cE,a4,a4,i,a4,a4,a4,"Refresh Rent Roll from cloud",a4))
a7.push(C.J)
a7=A.cD(a7,a4,!0,a4,a4,a4,a4,a4,a4,a4,D.dwe,a4)
if(a3.f)a9=C.qS
else{j=a3.r
if(j!=null)a9=new A.fJ("Could not load Rent Roll",a4,j,i,"Retry",a4)
else{j=a3.d
i=a9?a4:a5.f
i=j.R(i==null?0:i)
h=a9?a4:a5.d
if(h==null)h=0
g=a9?a4:a5.c
if(g==null)g=0
i=a3.aml(C.ax,C.jZ,""+h+" of "+g+" units occupied ("+C.f.p(s,0)+"%)","Scheduled Monthly Rent",i)
h=a9?a4:a5.r
h=j.R(h==null?0:h)
g=a9?a4:a5.w
g=j.R(g==null?0:g)
k=k.i("au.T")
k.a(700)
f=C.au.h(0,700)
f.toString
h=a3.aml(f,C.Ia,"YTD Collected: "+g,"Collected This Month",h)
g=a9?a4:a5.x
g=j.R(g==null?0:g)
f=a9?a4:a5.e
if(f==null)f=0
e=a9?a4:a5.x
if((e==null?0:e)>0){e=C.as.h(0,700)
e.toString}else e=C.ah
g=A.a([A.ae(C.O,A.a([i,h,a3.aml(e,C.bU,""+f+" delinquent unit(s) requiring action","Total Arrears Balance",g)],t),C.W,14,14)],t)
if(a3.x.length!==0)C.c.q(g,A.a([C.U,a3.biF(b1)],t))
g.push(C.qQ)
i=a3.e
i=A.Y(a4,C.x,!1,a4,!0,C.k,a4,A.Z(),i,a4,a4,a4,a4,a4,2,A.c2(a4,C.r,a4,a4,a4,a4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!0,a4,a4,"Search Property, Unit, Tenant, or Notice Type",!0,!0,!1,a4,C.hx,a4,a4,a4,a4,a4,a4,i.a.a.length!==0?A.aw(a4,a4,a4,C.u5,a4,a4,new B.dGR(a3),a4,a4,a4,a4,a4):a4,a4,a4,a4,a4,a4),C.o,!0,a4,!0,a4,!1,a4,C.B,a4,a4,a4,a4,a4,a4,a4,a4,1,a4,a4,!1,"\u2022",a4,new B.dGS(a3),a4,a4,a4,!1,a4,a4,!1,a4,!0,a4,C.y,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!0,C.p,a4,C.C,a4,a4,a4,a4)
h=a8.aB(0,a3.Q)?a3.Q:a4
f=A.a([C.kM],y.Y)
e=a8.$ti.i("bi<1,2>")
C.c.q(f,A.b4(new A.bi(a8,e),e.i("T<u?>(q.E)").a(new B.dGU()),e.i("q.E"),y.n))
f=A.a([i,A.C(A.a([A.O(A.aT(C.ul,h,!0,!1,f,a4,new B.dGV(a3),a4,y.I),1),C.ar,A.cQ(C.l3,a4,D.deJ,new B.dGW(a3),a3.as,a4,a4,a4)],t),C.l,C.i,C.j,0,a4)],t)
i=a9?a4:a5.z.length
i=A.a([D.dSl,A.cI(a4,a4,A.c("All ("+(i==null?0:i)+")",a4,a4,a4,a4,a4,a4,a4,a4),a4,new B.dGX(a3),a3.z==="All",a4,a4)],t)
if(a9)a9=a4
else{a9=a5.y
a9=a9.gdE(a9)}if(a9==null)a9=D.ckQ
C.c.q(i,J.b6(a9,new B.dGY(a3),y.c7))
i.push(A.cI(a4,a4,D.diW,a4,new B.dGZ(a3),a3.z==="Vacant",a4,a4))
a9=a3.ax
if(a9.a!==0){h=C.as.h(0,700)
h.toString
h=A.da(h,a4,a4,a4,a4,a4)
e=a3.ay
d=e?a4:new B.dH_(a3,a6)
e=e?G.NR:C.l3
C.c.q(i,A.a([C.J,A.b_(e,a4,A.c("Batch Issue "+a9.a+" Statutory Notice(s) ("+a3.at+")",a4,a4,a4,a4,a4,a4,a4,a4),d,h)],t))}a9=A.ae(C.O,i,C.a3,8,8)
i=a6.length===0
h=A.cg(D.b2V,a4,C.any,i?a4:new B.dH0(a3,a6),a4,a4,a4)
e=A.cg(D.b6l,a4,D.dR2,i?a4:new B.dH1(a3,b1,a6),a4,a4,a4)
d=A.cg(D.b5D,a4,D.an9,i?a4:new B.dH2(a3,a6),a4,a4,a4)
a0=A.cg(D.bbp,a4,D.dr8,new B.dH4(a3,a6),a4,a4,a4)
a1=A.cg(C.m5,a4,D.apr,new B.dH5(a3,b1,a6),a4,a4,a4)
a2=A.cg(C.uc,a4,D.dEl,new B.dH6(a3,b1,a6),a4,a4,a4)
g.push(A.ay(new A.M(C.a8,A.A(A.a([new A.bk(f,760,12,12,C.eD,a4),C.H,a9,C.rO,A.ae(C.O,A.a([D.dpm,h,e,d,a0,a1,a2,A.cg(E.XH,a4,C.ao_,i?a4:new B.dH7(a3,a6),a4,a4,a4)],t),C.a3,8,8)],t),C.z,C.i,C.j,0,C.m),a4),a4,a4,a4,a4,a4))
g.push(C.U)
if(a6.length===0)a9=D.aO9
else{a9=A.t(new A.z(a6,b0.i("dN(1)").a(new B.dH8(a3,b1)),b0.i("z<1,dN>")),y.b)
b0=A.r(b1).ax
t=b0.RG
b0=(t==null?b0.k2:t).E(0.72)
t=A.cj(A.c("Totals ("+a6.length+" units)",a4,a4,a4,a4,C.oz,a4,a4,a4),a4)
w=A.cj(A.c(""+new A.J(a6,x.a(new B.dH9()),w).gF(0)+" occupied",a4,a4,a4,a4,A.b3(C.az),a4,a4,a4),a4)
x=A.cj(A.c(j.R(q)+" / "+j.R(p),a4,a4,a4,a4,A.b3(C.oz),a4,a4,a4),a4)
i=j.R(o)
h=j.R(n)
k.a(800)
f=C.au.h(0,800)
f.toString
f=A.cj(A.c(i+" / "+h,a4,a4,a4,a4,A.b3(A.R(a4,a4,f,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.bB,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4)
j=j.R(m)
if(m>0){i=C.as.h(0,800)
i.toString}else{i=C.bN.h(0,700)
i.toString}i=A.cj(A.c(j,a4,a4,a4,a4,A.b3(A.R(a4,a4,i,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.bB,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4)
if(l>0){k=C.as.h(0,k.a(900))
k.toString}else{k=C.au.h(0,800)
k.toString}a9.push(A.m3(A.a([E.Fn,t,w,x,f,i,A.cj(A.c(""+l+" past due",a4,a4,a4,a4,A.b3(A.R(a4,a4,k,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,C.bB,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4)),a4,a4,a4),a4),E.Fn],y.F),new A.cH(b0,y.A),a4,!1))
a9=A.b9(A.nR(a4,D.cpP,a4,a4,a4,a4,a9,!0),a4,C.o,a4,a4,a4,C.ao)}g.push(A.ay(new A.M(C.a8,a9,a4),a4,a4,a4,a4,a4))
g=A.b9(new A.cX(A.A(g,C.z,C.i,C.j,0,C.m),1480,a4,a4),a4,C.o,C.y,a4,a4,C.T)
a9=g}}return A.ck(a7,a4,a9,a4,a4,a4,a4)},
aaT(d){return this.bEt(d)},
bEt(d){var x=0,w=A.i(y.H),v=this,u,t,s,r,q
var $async$aaT=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:q={}
q.a=5
q.b=!0
q.c=!1
u=d.w
u=u>0?u:d.x
t=Date.now()
s=A.bH("yyyy-MM-dd",null)
r=v.c
r.toString
x=2
return A.b(A.aP(null,null,!0,null,new B.dGo(q,v,d,u,5,50,s,new A.X(t,0,!1)),r,null,!0,!0,y.H),$async$aaT)
case 2:return A.f(null,w)}})
return A.h($async$aaT,w)},
XR(d){return this.bDN(y.c.a(d))},
bDN(d){var x=0,w=A.i(y.H),v=this,u,t,s,r,q,p,o,n,m
var $async$XR=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:q={}
p=A.E(d)
o=p.i("J<1>")
n=A.t(new A.J(d,p.i("x(1)").a(new B.dFz()),o),o.i("q.E"))
m=n.length!==0?n:d
p=y.S
o=A.bo(p)
for(u=m.length,t=0;s=m.length,t<s;m.length===u||(0,A.a1)(m),++t)o.n(0,m[t].a)
p=A.K(p,y.aQ)
for(t=0;t<m.length;m.length===s||(0,A.a1)(m),++t){r=m[t]
u=r.w
if(!(u>0)){u=r.x
u=u>0?u:1500}u=C.f.p(u,2)
p.k(0,r.a,new A.H(new A.al(u,C.M,C.L),$.aq()))}u=$.aq()
q.a=0
q.b=!1
q.c=null
s=v.c
s.toString
x=2
return A.b(A.aP(null,null,!0,null,new B.dFA(q,v,m,o,p,new A.H(C.Q,u)),s,null,!0,!0,y.H),$async$XR)
case 2:return A.f(null,w)}})
return A.h($async$XR,w)},
aml(d,e,f,g,h){var x,w,v=null,u=A.dE(d.E(0.14),A.a7(e,d,v,v),v,22),t=y.e.i("au.T"),s=C.bN.h(0,t.a(700))
s.toString
s=A.c(g,v,v,v,v,A.R(v,v,s,v,v,v,v,v,v,v,v,12,v,v,C.a5,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=A.c(h,v,v,v,v,A.b3(A.R(v,v,d,v,v,v,v,v,v,v,v,20,v,v,C.K,v,v,!0,v,v,v,v,v,v,v,v)),v,v,v)
t=C.bN.h(0,t.a(600))
t.toString
w=y.p
return A.aI(A.ay(new A.M(C.a8,A.C(A.a([u,C.hd,A.O(A.A(A.a([s,C.av,x,C.bA,A.c(f,v,v,v,v,A.b3(A.R(v,v,t,v,v,v,v,v,v,v,v,11,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)),v,v,v)],w),C.z,C.i,C.j,0,C.m),1)],w),C.l,C.i,C.j,0,v),v),v,v,1,v,v),v,300)},
biF(d){var x,w,v=null,u=A.a5(12),t=C.ah.E(0.45),s=y.p
s=A.a([A.C(A.a([D.a_N,C.J,A.O(A.c("Pending Tenant Portal Payment Submissions ("+this.x.length+") \u2014 1-Click Reconciliation",v,v,v,v,C.bV,v,v,v),1)],s),C.l,C.i,C.j,0,v),C.Y],s)
x=this.x
w=A.E(x)
C.c.q(s,new A.z(x,w.i("v(1)").a(new B.dF_(this)),w.i("z<1,v>")))
return A.ay(new A.M(C.a8,A.A(s,C.z,C.i,C.j,0,C.m),v),v,v,2,v,new A.cU(u,new A.bz(t,1.5,C.an,-1)))},
Gb(d,e){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$Gb=A.j(function(f,g){if(f===1)return A.e(g,w)
for(;;)switch(x){case 0:u.l(new B.dGp(u,d))
t=$.e4()
s=d.a
r=d.r
x=3
return A.b(t.vP(e,r,s,e?"Reconciled from Interactive Rent Roll":"Declined from Interactive Rent Roll"),$async$Gb)
case 3:q=g
t=$.lw()
p=e?"TenantPaymentApproved":"TenantPaymentDeclined"
o=u.d
n=d.d
if(e){m=o.R(r)
l=q==null?null:q.at
if(l==null)l="Generated"
l="Approved "+m+" for "+n+" ("+d.f+") \u2022 Receipt "+l
m=l}else m="Declined "+o.R(r)+" submission for "+n
x=4
return A.b(t.jL(s,"TenantPaymentSubmission",p,d.c,m),$async$Gb)
case 4:if(u.c==null){x=1
break}u.l(new B.dGq(u,d))
x=5
return A.b(u.lM(),$async$Gb)
case 5:t=u.c
if(t==null){x=1
break}t=t.H(y.q).f
if(e){s=o.R(r)
r=q==null?null:q.at
if(r==null)r=""
r="\u2705 Approved "+s+" for "+n+" & posted Receipt "+r+"!"
s=r}else s="Declined payment submission for "+n+"."
s=A.c(s,null,null,null,null,null,null,null,null)
r=y.e.i("au.T")
if(e){r=C.au.h(0,r.a(700))
r.toString}else{r=C.as.h(0,r.a(700))
r.toString}t.P(A.aN(null,null,null,r,null,C.k,null,s,null,C.N,null,null,null,null,null,null,null,null,null,null))
case 1:return A.f(v,w)}})
return A.h($async$Gb,w)},
XW(d){return this.bE_(y.c.a(d))},
bE_(d){var x=0,w=A.i(y.H),v=this,u,t,s,r,q
var $async$XW=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:u={}
t=A.E(d)
s=t.i("J<1>")
r=A.t(new A.J(d,t.i("x(1)").a(new B.dFR()),s),s.i("q.E"))
q=r.length!==0?r:d
u.a=null
t=$.aq()
u.b=!1
u.c=u.d=null
s=v.c
s.toString
x=2
return A.b(A.aP(null,null,!0,null,new B.dFS(u,v,q,new A.H(C.Q,t),new A.H(C.Q,t),new A.H(C.Q,t),new A.H(C.Q,t),new A.H(C.Q,t),new A.H(C.Q,t)),s,null,!0,!0,y.H),$async$XW)
case 2:return A.f(null,w)}})
return A.h($async$XW,w)},
XZ(d){return this.bE3(y.c.a(d))},
bE3(d){var x=0,w=A.i(y.H),v=this,u,t,s,r,q
var $async$XZ=A.j(function(e,f){if(e===1)return A.e(f,w)
for(;;)switch(x){case 0:t={}
s=new A.X(Date.now(),0,!1)
r=C.b.c5(C.v.t(A.cb(s)),2,"0")
q=$.aq()
t.a=d.length!==0?C.c.gS(d).a:null
t.b=!1
t.c=t.d=t.e=null
u=v.c
u.toString
x=2
return A.b(A.aP(null,null,!0,null,new B.dG7(t,v,new A.H(new A.al(""+A.bj(s)+"-"+r,C.M,C.L),q),new A.H(new A.al("0.00",C.M,C.L),q),new A.H(C.Q,q),d,s),u,null,!0,!0,y.H),$async$XZ)
case 2:return A.f(null,w)}})
return A.h($async$XZ,w)}}
B.M8.prototype={
a0(){var x=$.aq()
return new B.ahM(new A.kQ(new A.at()),new A.H(C.Q,x),new A.H(C.Q,x),new A.H(new A.al("10.0",C.M,C.L),x))},
gah(){return this.c},
gbk(d){return this.d}}
B.ahM.prototype={
a6(){var x,w,v,u=this
u.aa()
x=u.a
w=x.c
u.f=w>0?w:null
u.r=x.d
v=C.b.j(x.e).toUpperCase()
if(C.b.Y(v,"BC"))x="BC"
else x=C.b.Y(v,"AB")?"AB":"ON"
u.e=x
x=$.by
x.toString
C.c.n(x.aQ$,y.bP.a(new B.dNb(u)))},
u(){var x=this,w=x.as,v=w.K$=$.aq()
w.J$=0
w=x.at
w.K$=v
w.J$=0
w=x.ax
w.K$=v
w.J$=0
x.ag()},
ganN(){var x=C.b.j(this.as.a.a)
return x.length!==0?x:"Enbridge Gas / Municipal Water"},
wM(){var x,w,v=this,u=A.c0(v.at.a.a)
if(u==null)u=0
x=A.c0(v.ax.a.a)
if(x==null)x=10
w=v.f
v.l(new B.dMN(v,u,w==null?0:w,x))},
acE(){var x=0,w=A.i(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$acE=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k=r.f
j=A.c0(r.at.a.a)
i=j==null?0:j
if(k==null||k<=0){r.c.H(y.q).f.P(D.cXG)
x=1
break}p=i
if(typeof p!=="number"){v=p.d_()
x=1
break}if(p<=0){r.c.H(y.q).f.P(D.cXJ)
x=1
break}r.l(new B.dMQ(r))
u=3
p=r.r
o=r.e
o===$&&A.l()
n=r.w
m=r.ganN()
l=A.c0(r.ax.a.a)
if(l==null)l=10
x=6
return A.b(r.d.bTW(r.x,o,!0,l,r.y,k,p,m,r.Q,i,n),$async$acE)
case 6:q=e
if(r.c==null||q==null){s=[1]
x=4
break}r.l(new B.dMR(r,q))
r.c.H(y.q).f.P(A.aN(null,null,null,null,null,C.k,null,A.c("Apportioned $"+C.f.p(q.as,2)+" across "+q.CW.length+" suites ("+q.y+")!",null,null,null,null,null,null,null,null),null,C.N,null,null,null,null,null,null,null,null,null,null))
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dMS(r))
x=s.pop()
break
case 5:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$acE,w)},
Z0(){var x=0,w=A.i(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Z0=A.j(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=r.f
k=A.c0(r.at.a.a)
j=k==null?0:k
i=!0
if(l!=null)if(!(l<=0)){i=j
if(typeof i!=="number"){v=i.d_()
x=1
break}i=i<=0}if(i){r.c.H(y.q).f.P(D.cZ4)
x=1
break}r.l(new B.dMO(r))
u=3
i=r.r
p=r.e
p===$&&A.l()
o=r.w
n=r.ganN()
m=A.c0(r.ax.a.a)
if(m==null)m=10
x=6
return A.b(r.d.afH(r.x,p,m,l,i,n,j,o),$async$Z0)
case 6:q=e
if(r.c==null){s=[1]
x=4
break}x=q!=null&&!C.aA.gaj(q)?7:9
break
case 7:x=10
return A.b(A.EK(q,"RUBS_Statement_"+r.e+"_Prop_"+A.k(l)+".pdf"),$async$Z0)
case 10:x=8
break
case 9:r.c.H(y.q).f.P(D.cWM)
case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.dMP(r))
x=s.pop()
break
case 5:case 1:return A.f(v,w)
case 2:return A.e(t.at(-1),w)}})
return A.h($async$Z0,w)},
O(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=A.r(a2),d=e.ax,a0=A.ac(a2,!0,y.J),a1=a0==null?f:a0.gdr()
if(a1==null)a1=C.dF
x=g.CW
a0=g.at
w=A.c0(a0.a.a)
if(w==null)w=0
v=g.f
u=(v==null?0:v)>0
v=y.p
t=A.C(A.a([A.a7(C.fO,d.b,f,f),C.J,D.aQd],v),C.l,C.i,C.j,0,f)
s=A.a([],v)
if(g.a.c<=0&&a1.length!==0){r=C.c.aJ(a1,new B.dN_(g))?g.f:f
q=A.a([],y.v)
for(p=a1.length,o=y.u,n=0;n<a1.length;a1.length===p||(0,A.a1)(a1),++n){m=a1[n]
l=m.au
k=l==null
j=k?m.a:l
if((j==null?0:j)>0){if(k)l=m.a
q.push(new A.T(l,A.c(m.Q,f,C.a2,f,f,f,f,f,f),C.S,f,o))}}C.c.q(s,A.a([A.aT(C.a04,r,!0,!0,q,f,new B.dN0(g,a1),f,y.S),C.H],v))}r=A.a([],v)
for(n=0;n<3;++n){m=D.c0r[n]
q=A.c(m.b,f,f,f,f,f,f,f,f)
p=g.e
p===$&&A.l()
r.push(A.cI(f,f,q,f,new B.dN1(g,m),p===m.a,f,f))}s.push(A.ae(C.O,r,C.W,6,8))
s.push(C.H)
r=y.R
s.push(new A.bk(A.a([A.aT(D.bhf,g.w,!0,!0,D.cmQ,f,new B.dN2(g),f,r),A.aT(D.bdX,g.x,!0,!0,D.ciQ,f,new B.dN3(g),f,r)],v),520,12,12,f,f))
s.push(C.Y)
s.push(A.Y(f,C.x,!1,f,!0,C.k,f,A.Z(),g.as,f,f,f,f,f,2,D.btp,C.o,!0,f,!0,f,!1,f,C.B,f,f,f,f,f,f,f,f,1,f,f,!1,"\u2022",f,new B.dN4(g),f,f,f,!1,f,f,!1,f,!0,f,C.y,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.p,f,C.C,f,f,f,f))
s.push(C.Y)
s.push(new A.bk(A.a([A.Y(f,C.x,!1,f,!0,C.k,f,A.Z(),a0,f,f,f,f,f,2,D.bhp,C.o,!0,f,!0,f,!1,f,C.B,f,f,f,f,C.am,f,f,f,1,f,f,!1,"\u2022",f,new B.dN5(g),f,f,f,!1,f,f,!1,f,!0,f,C.y,f,f,f,f,f,f,f,f,f,f,f,A.b3(f),!0,C.p,f,C.C,f,f,f,f),A.Y(f,C.x,!1,f,!0,C.k,f,A.Z(),g.ax,f,f,f,f,f,2,D.bpL,C.o,!0,f,!0,f,!1,f,C.B,f,f,f,f,C.am,f,f,f,1,f,f,!1,"\u2022",f,new B.dN6(g),f,f,f,!1,f,f,!1,f,!0,f,C.y,f,f,f,f,f,f,f,f,f,f,f,A.b3(f),!0,C.p,f,C.C,f,f,f,f)],v),520,12,12,f,f))
s.push(C.R)
s.push(A.d_(C.Z,f,!0,f,f,f,new B.dN7(g),f,f,D.dLu,g.y,f))
s.push(A.d_(C.Z,f,!0,f,f,f,new B.dN8(g),f,f,D.dq_,g.Q,f))
if(x!=null){a0=A.a([],v)
r=x.f
if(r!=null&&r.length!==0){q=d.cy
if(q==null){q=d.CW
if(q==null)q=d.y}q=q.E(0.45)
p=A.a5(8)
o=d.CW
o=A.b5((o==null?d.y:o).E(0.45),1)
l=d.db
k=l==null
if(k){j=d.cx
if(j==null)j=d.z}else j=l
j=A.a7(C.bU,j,f,f)
i=e.ok.Q
if(i==null)l=f
else{if(k){l=d.cx
if(l==null)l=d.z}l=i.bM(l)}a0.push(A.ah(f,A.C(A.a([j,C.J,A.O(A.c(r,f,f,f,f,l,f,f,f),1)],v),C.l,C.i,C.j,0,f),C.E,f,f,new A.aj(q,f,o,p,f,f,C.I),f,f,f,C.bX,C.bc,f,f,f))}a0.push(C.aS)
a0.push(A.c("Owner Common Share: $"+C.f.p(x.Q,2)+" CAD  \u2022  Tenant Allocable Pool: $"+C.f.p(x.as,2)+" CAD ("+x.y+")",f,f,f,f,A.b3(C.az),f,f,f))
a0.push(C.ae)
for(r=x.CW,q=r.length,n=0;n<r.length;r.length===q||(0,A.a1)(r),++n){h=r[n]
p=C.f.p(h.e,0)
p=A.c(h.b+" ("+p+" sq.ft.)",f,f,f,f,C.hg.li(C.eN),f,f,f)
o=C.f.p(h.f,1)
l=C.f.p(h.r,2)
a0.push(new A.c7(f,p,f,A.c(o+"%  \u2192  $"+l+" CAD",f,f,f,f,C.az.li(C.eN),f,f,f),f,!0,f,f,f,f,C.Z,!0,f,f,f,!1,f,f,f,!1,f,f,f,f,f,f,f,f,!0,f,f))}C.c.q(s,a0)}else{a0=e.ok.Q
if(a0==null)a0=f
else{r=d.rx
a0=a0.bM(r==null?d.k3:r)}C.c.q(s,A.a([C.aS,A.c("Enter the Master Bill Total above to preview suite-by-suite RUBS apportionment.",f,f,f,f,a0,f,f,f)],v))}a0=A.aI(A.b9(A.A(s,C.z,C.i,C.j,0,C.m),f,C.o,f,f,f,C.T),f,17976931348623157e292)
s=A.aL(!1,C.bQ,f,f,!0,f,f,new B.dN9(a2),f,f)
r=g.ch
q=r||!u||w<=0?f:g.gbJn()
q=A.aH(C.Jf,f,A.c(r?"Exporting...":"O. Reg. 394/10 PDF",f,f,f,f,f,f,f,f),q,f)
r=g.ay
p=r||!u||w<=0?f:g.gbOP()
return A.aV(A.a([s,q,A.b_(C.u_,f,A.c(r?"Posting...":"Post to Tenant Ledgers",f,f,f,f,f,f,f,f),p,f)],v),new A.bm(D.atI,a0,f),f,f,t,f)}}
var z=a.updateTypes(["x(kC)","aY<~>()","a8(a8,kC)","~()","T<u>(kC)","P<m,@>(Hs)","HC(a3)","dN(kC)","u(kC)","kC()","T<u?>(kC)","M8(a3)"])
B.bmp.prototype={
$1(d){return y.C.a(d).ad()},
$S:z+5}
B.err.prototype={
$1(d){y.N.a(d)
return new B.HC(this.a,this.b,null)},
$S:z+6}
B.c1T.prototype={
$1(d){return y.E.a(d).w>0},
$S:z+0}
B.c1U.prototype={
$0(){var x=this.a
x.f="Auto"
x.e.sT(0,C.c.Z(this.b,"\n"))},
$S:0}
B.c1V.prototype={
$0(){this.a.e.sT(0,C.ai.rZ(0,this.b.b,!0))},
$S:0}
B.c1W.prototype={
$0(){var x=this.a
x.r=!0
x.y.ai(0)
x.z.ai(0)},
$S:0}
B.c1X.prototype={
$0(){var x=this.a
x.r=!1
x.x=this.b},
$S:0}
B.c1R.prototype={
$0(){return this.a.w=!0},
$S:0}
B.c1S.prototype={
$0(){var x,w=this.a
w.w=!1
x=this.b
if(x!=null)w.x=x},
$S:0}
B.c25.prototype={
$1(d){var x=null
A.a6(d)
return A.be(A.c(d,x,x,x,x,x,x,x,x),d,y.R)},
$S:27}
B.c26.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new B.c24(x,d))}},
$S:7}
B.c24.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.c27.prototype={
$2(d,e){var x,w,v,u,t,s,r=null
y.N.a(d)
A.ao(e)
x=this.b.y
if(!(e>=0&&e<x.length))return A.o(x,e)
w=x[e]
x=this.a
v=w.a
u=x.z.m(0,v)
t=x.y
s=t.h(0,v)
if(s==null)s=w.c
return A.ay(new A.M(C.pc,A.fk(new B.c23(x,u,s,w,x.bPX(t.aB(0,v)?"Exact":w.as))),r),r,r,r,C.eo,r)},
$S:38}
B.c23.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
y.k.a(e)
x=!m.b&&m.c>0
w=m.a
v=m.d
u=A.jr(l,!1,l,l,l,!1,l,l,new B.c2_(w,v),l,l,l,l,l,!1,x,l)
x=A.c("$"+C.f.p(v.y,2)+" CAD \u2022 "+v.w,l,l,l,l,A.b3(C.bu),l,l,l)
t=v.x
t=A.c(t.length!==0?t:v.r,1,C.a2,l,l,C.bi,l,l,l)
s=A.r(d).ax
r=s.rx
q=y.p
p=A.A(A.a([x,t,A.c("Ref: "+v.z,l,l,l,l,A.R(l,l,r==null?s.k3:r,l,l,l,l,l,l,l,l,11,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],q),C.z,C.i,C.j,0,C.m)
r=m.e
s=r.E(0.14)
t=A.a5(12)
if(w.y.aB(0,v.a))x="Manual Override (100%)"
else{x=v.at
x=x>0?""+x+"%":""
x=v.as+" "+x}o=A.ah(l,A.c(x,l,l,l,l,A.b3(A.R(l,l,r,l,l,l,l,l,l,l,l,11,l,l,C.K,l,l,!0,l,l,l,l,l,l,l,l)),l,l,l),C.E,l,l,new A.aj(s,l,l,t,l,l,C.I),l,l,l,l,C.dV,l,l,l)
x=m.c
x=C.c.aJ(w.a.c,new B.c20(x))?x:0
t=A.a([D.aHV],y.v)
s=w.a.c
r=A.E(s)
C.c.q(t,new A.z(s,r.i("T<u>(1)").a(new B.c21()),r.i("z<1,T<u>>")))
n=A.aT(D.boZ,x,!0,!0,t,l,new B.c22(w,v),l,y.S)
if(e.b<680)return A.A(A.a([A.C(A.a([u,A.O(p,1),C.J,o],q),C.l,C.i,C.j,0,l),C.R,n],q),C.ag,C.i,C.j,0,C.m)
return A.C(A.a([u,A.O(p,3),C.J,o,C.ar,A.O(n,3)],q),C.l,C.i,C.j,0,l)},
$S:57}
B.c2_.prototype={
$1(d){var x=this.a
x.l(new B.c1Z(x,d,this.b))},
$S:12}
B.c1Z.prototype={
$0(){var x=this.a.z,w=this.c.a
if(this.b===!0)x.W(0,w)
else x.n(0,w)},
$S:0}
B.c20.prototype={
$1(d){return y.E.a(d).a===this.a},
$S:z+0}
B.c21.prototype={
$1(d){var x=null
y.E.a(d)
return A.be(A.c(d.d+" \u2022 "+d.e+" ($"+C.f.p(d.w,0)+")",x,C.a2,x,x,A.b3(x),x,x,x),d.a,y.S)},
$S:z+4}
B.c22.prototype={
$1(d){var x
A.ad(d)
if(d!=null){x=this.a
x.l(new B.c1Y(x,this.b,d))}},
$S:5}
B.c1Y.prototype={
$0(){var x=this.a,w=this.b.a,v=this.c
x.y.k(0,w,v)
if(v>0)x.z.W(0,w)},
$S:0}
B.c28.prototype={
$0(){A.cW(new A.cT(this.a.x))
this.b.H(y.q).f.P(D.cZf)},
$S:0}
B.c29.prototype={
$0(){return A.a0(this.a,!1).M(!1,y.y)},
$S:0}
B.dF5.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dF6.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
x=J.ar(this.c,new B.dF3())
x=A.t(x,x.$ti.i("q.E"))
w.x=x
w.f=!1
w=w.ax
w.EX(A.G(w).i("x(1)").a(new B.dF4(v)),!0)},
$S:0}
B.dF3.prototype={
$1(d){return y.l.a(d).Q.toLowerCase()==="pending"},
$S:152}
B.dF4.prototype={
$1(d){var x
A.ao(d)
x=this.a
x=x==null?null:C.c.aJ(x.z,new B.dF2(d))
return x!==!0},
$S:70}
B.dF2.prototype={
$1(d){return y.E.a(d).a===this.a},
$S:z+0}
B.dF7.prototype={
$0(){var x=this.a
x.r="Failed to load rent roll from CoreApi: "+A.k(this.b)
x.f=!1},
$S:0}
B.dF1.prototype={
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
B.dF0.prototype={
$1(d){return'"'+A.bU(d,'"','""')+'"'},
$S:26}
B.dEU.prototype={
$1(d){y.E.a(d)
return this.a.ax.m(0,d.a)&&d.y>0},
$S:z+0}
B.dEV.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.dEW.prototype={
$0(){var x=this.a
x.ay=!1
x.ax.ai(0)},
$S:0}
B.dEX.prototype={
$1(d){var x,w,v,u,t,s=null
y.N.a(d)
x=this.b
w=A.E(x)
v=new A.z(x,w.i("m(1)").a(new B.dER()),w.i("z<1,m>")).Z(0,"\n\n----------------------------------------\n\n")
w=y.p
x=A.C(A.a([C.Xk,C.J,A.O(A.c("Batch Generated "+x.length+" Statutory Notice Packet(s)",s,s,s,s,s,s,s,s),1)],w),C.l,C.i,C.j,0,s)
u=A.bu(d,C.bg,y.w).w
t=A.b9(A.hb(v,C.amg),s,C.o,s,s,s,C.T)
return A.aV(A.a([A.bQ(C.eh,D.dyv,new B.dES(this.a,v),s),A.bT(C.jr,new B.dET(d),s)],w),new A.bm(new A.b7(0,760,0,u.a.b*0.8),t,s),s,s,x,s)},
$S:11}
B.dER.prototype={
$1(d){var x,w,v,u
y.P.a(d)
x=J.aa(d)
w=x.h(d,"formCode")
w=A.k(w==null?"Statutory Notice":w)
v=x.h(d,"propertyAndUnit")
v=A.k(v==null?"":v)
u=x.h(d,"statutoryNoticeDocument")
u=A.k(u==null?"":u)
x=x.h(d,"certificateOfServiceDocument")
return"=== "+w+" ("+v+") ===\n"+u+"\n\n"+A.k(x==null?"":x)},
$S:455}
B.dES.prototype={
$0(){A.cW(new A.cT(this.b))
this.a.c.H(y.q).f.P(D.cX7)},
$S:0}
B.dET.prototype={
$0(){return A.a0(this.a,!1).bF(y.X)},
$S:0}
B.dGG.prototype={
$2(d,e){return A.ai(d)+y.E.a(e).w},
$S:z+2}
B.dGH.prototype={
$2(d,e){return A.ai(d)+y.E.a(e).x},
$S:z+2}
B.dGI.prototype={
$2(d,e){return A.ai(d)+y.E.a(e).z},
$S:z+2}
B.dGT.prototype={
$2(d,e){return A.ai(d)+y.E.a(e).Q},
$S:z+2}
B.dH3.prototype={
$2(d,e){return A.ai(d)+y.E.a(e).y},
$S:z+2}
B.dHa.prototype={
$1(d){return y.E.a(d).y>0},
$S:z+0}
B.dHb.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new B.dGx(x,d))}},
$S:7}
B.dGx.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.dHc.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.a4U(v.b,u.Q),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lM()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
B.dHd.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.a4U(v.b,u.Q),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lM()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
B.dHe.prototype={
$0(){return A.am(this.a).V(0,"/payments/new",null)},
$S:0}
B.dHf.prototype={
$0(){return A.am(this.a).V(0,"/payments/new",null)},
$S:0}
B.dGP.prototype={
$3(d,e,f){var x=new B.dHg(e)
if(this.a)return A.a5O(C.l8,x,"Reconcile & Tools")
return A.aH(C.a_C,null,D.dxe,x,null)},
$S:2246}
B.dHg.prototype={
$0(){var x=this.a
if(x.gkH())x.bG(0)
else x.a.lo(null)},
$S:0}
B.dGJ.prototype={
$0(){return this.a.XW(this.b)},
$S:0}
B.dGK.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.eRu(v.b,u.Q,v.c),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lM()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
B.dGL.prototype={
$0(){return this.a.XR(this.b)},
$S:0}
B.dGM.prototype={
$0(){return this.a.XZ(this.b)},
$S:0}
B.dGN.prototype={
$0(){var x,w=this,v=w.a,u=v.Q
if(u==null){u=w.c
u=u.length!==0?C.c.gS(u).b:1}x=w.c
x=x.length!==0?C.c.gS(x).c:null
return B.aQz(w.b,v.at,u,x)},
$S:0}
B.dGO.prototype={
$0(){var x=this.a.Q,w=this.c
w=w.length!==0?C.c.gS(w).a:1
return A.eCP(this.b,x,w)},
$S:0}
B.dGQ.prototype={
$0(){return this.a.aN9(this.b)},
$S:0}
B.dGS.prototype={
$1(d){return this.a.l(new B.dGF())},
$S:2}
B.dGF.prototype={
$0(){},
$S:0}
B.dGR.prototype={
$0(){var x=this.a
x.e.c7(0,C.bx)
x.l(new B.dGw())},
$S:0}
B.dGw.prototype={
$0(){},
$S:0}
B.dGU.prototype={
$1(d){var x=null
y.m.a(d)
return A.be(A.c(d.b,x,C.a2,x,x,x,x,x,x),d.a,y.I)},
$S:211}
B.dGV.prototype={
$1(d){var x=this.a
x.l(new B.dGE(x,A.ad(d)))},
$S:5}
B.dGE.prototype={
$0(){return this.a.Q=this.b},
$S:0}
B.dGW.prototype={
$1(d){var x=this.a
return x.l(new B.dGD(x,d))},
$S:3}
B.dGD.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.dGX.prototype={
$1(d){var x=this.a
return x.l(new B.dGC(x))},
$S:3}
B.dGC.prototype={
$0(){return this.a.z="All"},
$S:0}
B.dGY.prototype={
$1(d){var x,w,v=null
y.B.a(d)
x=d.a
w=this.a
return A.cI(v,v,A.c(x+": "+w.d.R(d.b),v,v,v,v,A.b3(v),v,v,v),v,new B.dGB(w,d),w.z===x,v,v)},
$S:840}
B.dGB.prototype={
$1(d){var x=this.a
return x.l(new B.dGs(x,this.b))},
$S:3}
B.dGs.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
B.dGZ.prototype={
$1(d){var x=this.a
return x.l(new B.dGA(x))},
$S:3}
B.dGA.prototype={
$0(){return this.a.z="Vacant"},
$S:0}
B.dH_.prototype={
$0(){return this.a.UT(this.b)},
$S:0}
B.dH0.prototype={
$0(){return this.a.XW(this.b)},
$S:0}
B.dH1.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(B.eRu(v.b,u.Q,v.c),$async$$0)
case 2:if(e===!0&&u.c!=null)u.lM()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
B.dH2.prototype={
$0(){return this.a.XR(this.b)},
$S:0}
B.dH4.prototype={
$0(){return this.a.XZ(this.b)},
$S:0}
B.dH5.prototype={
$0(){var x,w=this,v=w.a,u=v.Q
if(u==null){u=w.c
u=u.length!==0?C.c.gS(u).b:1}x=w.c
x=x.length!==0?C.c.gS(x).c:null
return B.aQz(w.b,v.at,u,x)},
$S:0}
B.dH6.prototype={
$0(){var x=this.a.Q,w=this.c
w=w.length!==0?C.c.gS(w).a:1
return A.eCP(this.b,x,w)},
$S:0}
B.dH7.prototype={
$0(){return this.a.aN9(this.b)},
$S:0}
B.dH8.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
y.E.a(d)
x=d.y
w=x>0
v=this.a
u=d.a
t=v.ax.m(0,u)
s=w?new A.cH(C.aW.E(0.05),y.A):g
r=A.cj(A.jr(g,!1,g,g,g,!1,g,g,w?new B.dGt(v,d):g,g,g,g,g,g,!1,t,g),g)
u=u>0?new B.dGu(this.b,d):g
q=this.b
p=y.p
u=A.cj(A.c6(!1,g,!0,A.A(A.a([A.c(d.c,g,g,g,g,C.az,g,g,g),A.c(d.d,g,g,g,g,A.R(g,g,A.r(q).ax.b,g,g,g,g,g,g,g,g,12,g,g,g,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],p),C.z,C.ca,C.j,0,C.m),g,!0,g,g,g,g,g,g,g,g,g,g,g,u,g,g,g,g,g,g,g),g)
o=d.f
n=o?C.td:C.dh
n=A.cj(A.C(A.a([A.a7(n,o?C.bj:C.bw,g,16),C.aJ,A.c(d.e,g,g,g,g,g,g,g,g)],p),C.l,C.i,C.P,0,g),g)
m=v.d
l=A.cj(A.c(m.R(d.w)+" / "+m.R(d.x),g,g,g,g,A.b3(g),g,g,g),g)
k=m.R(d.z)
j=m.R(d.Q)
i=y.e.i("au.T")
i.a(800)
h=C.au.h(0,800)
h.toString
h=A.cj(A.c(k+" / "+j,g,g,g,g,A.b3(A.R(g,g,h,g,g,g,g,g,g,g,g,g,g,g,C.a5,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
x=m.R(x)
if(w){o=C.as.h(0,800)
o.toString}else{o=C.bN.h(0,i.a(700))
o.toString}x=A.cj(A.c(x,g,g,g,g,A.b3(A.R(g,g,o,g,g,g,g,g,g,g,g,g,g,g,w?C.K:C.b6,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g)
if(w){o=C.as.h(0,i.a(50))
o.toString}else{o=C.au.h(0,i.a(50))
o.toString}m=d.ax
if(w)m=m+" ("+d.at+"d)"
if(w){k=C.as.h(0,i.a(900))
k.toString}else{k=C.au.h(0,i.a(900))
k.toString}k=A.cj(A.bb(g,o,A.c(m,g,g,g,g,A.b3(A.R(g,g,k,g,g,g,g,g,g,g,g,11,g,g,C.a5,g,g,!0,g,g,g,g,g,g,g,g)),g,g,g),g,g,g,g,g,g,C.a0),g)
p=A.a([A.aH(D.b4W,g,D.doR,new B.dGv(v,d),g)],p)
if(w){o=C.aW.E(0.14)
i=C.as.h(0,i.a(900))
i.toString
i=A.da(o,i,g,g,g,g)
o=d.ay
p.push(A.bf(C.l3,A.c(o.length!==0?"Escalate & Serve "+o:"Escalate & Serve Statutory Notice",g,g,g,g,g,g,g,g),new B.dGy(v,q,d),i))}else p.push(A.bQ(C.dj,D.duI,new B.dGz(q),g))
return A.m3(A.a([r,u,n,l,h,x,k,A.cj(A.ae(C.O,p,C.W,6,6),g)],y.F),s,g,t)},
$S:z+7}
B.dGt.prototype={
$1(d){var x=this.a
x.l(new B.dGr(x,d,this.b))},
$S:12}
B.dGr.prototype={
$0(){var x=this.a.ax,w=this.c.a
if(this.b===!0)x.n(0,w)
else x.W(0,w)},
$S:0}
B.dGu.prototype={
$0(){return A.am(this.a).V(0,"/units/"+this.b.a,null)},
$S:0}
B.dGv.prototype={
$0(){return this.a.aaT(this.b)},
$S:0}
B.dGy.prototype={
$0(){var x=0,w=A.i(y.H),v=this,u,t,s
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:t=v.c
s=t.w
s=s>0?s:t.x
u=v.a
x=2
return A.b(A.alL(v.b,t.y,t.at,u.at,null,null,s,t.b,t.c,t.e,t.a,t.d),$async$$0)
case 2:u.lM()
return A.f(null,w)}})
return A.h($async$$0,w)},
$S:1}
B.dGz.prototype={
$0(){return A.am(this.a).V(0,"/payments/new",null)},
$S:0}
B.dH9.prototype={
$1(d){return y.E.a(d).f},
$S:z+0}
B.dGo.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bX(new B.dGn(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w),null)},
$S:8}
B.dGn.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0={}
y.N.a(a1)
y.D.a(a2)
x=e.c
w=x.y
if(!(w>0&&x.at>e.a.a)||e.a.c)v=0
else v=e.a.b?e.d*(e.e/100):e.f
u=e.r
t=e.w
s=e.d
r=x.d
q=A.a([new A.Cv([s,u.R(A.aW(A.bj(t),A.cb(t)-1,1,0,0,0,0)),"Prior Month Base Rent Charge",0]),new A.Cv([0,u.R(A.aW(A.bj(t),A.cb(t)-1,2,0,0,0,0)),"Prior Month Rent Payment Received",s]),new A.Cv([s,u.R(A.aW(A.bj(t),A.cb(t),1,0,0,0,0)),"Current Month Base Rent Charge ("+r+")",0])],y.W)
p=x.z
if(p>0)q.push(new A.Cv([0,u.R(A.aW(A.bj(t),A.cb(t),3,0,0,0,0)),"Tenant Payment Recorded (Ledger)",p]))
p=s-p
if(w>C.f.ak(p,0,1/0)){o=u.R(A.aW(A.bj(t),A.cb(t),4,0,0,0,0))
q.push(new A.Cv([w-C.f.ak(p,0,1/0),o,"Carryover Arrears / Utility RUBS Charge",0]))}w=v>0
if(w){p=e.a
q.push(new A.Cv([v,u.R(A.aW(A.bj(t),A.cb(t),1+p.a,0,0,0,0)),"Grace-Period Late Fee ("+x.at+"d past due > "+p.a+"d grace)",0]))}a0.a=0
u=y.Q
n=A.t(new A.z(q,y.a3.a(new B.dGc(a0)),u),u.i("S.E"))
a0=y.p
r=A.C(A.a([D.b1A,C.J,A.O(A.c("Running Tenant Ledger & Grace-Period Late Fee \u2014 "+r,d,C.a2,d,d,d,d,d,d),1)],a0),C.l,C.i,C.j,0,d)
u=A.bu(a1,C.bg,y.w).w
t=y.e.i("au.T")
q=C.bN.h(0,t.a(700))
q.toString
q=A.c(x.c+" \u2022 Tenant: "+x.e+" \u2022 Days Past Due: "+x.at+"d",d,d,d,d,A.R(d,d,q,d,d,d,d,d,d,d,d,13,d,d,C.a5,d,d,!0,d,d,d,d,d,d,d,d),d,d,d)
p=C.ax.E(0.06)
o=A.a5(10)
m=A.b5(C.ax.E(0.25),1)
l=e.a
k=l.a
j=y.L
j=A.t(new A.z(D.ceB,y.V.a(new B.dGd()),j),j.i("S.E"))
k=A.aI(A.aT(D.bq8,k,!0,!1,j,d,new B.dGe(l,a2),d,y.S),d,150)
j=A.cI(d,d,A.c(C.v.p(e.e,0)+"% of Rent",d,d,d,d,d,d,d,d),d,new B.dGf(l,a2),l.b,d,d)
i=A.cI(d,d,A.c("$"+C.v.p(e.f,0)+" Flat Fee",d,d,d,d,d,d,d,d),d,new B.dGg(l,a2),!l.b,d,d)
h=A.cQ(d,d,D.dxQ,new B.dGh(l,a2),l.c,d,d,d)
if(w){g=C.as.h(0,t.a(50))
g.toString}else{g=C.au.h(0,t.a(50))
g.toString}f=w?"Late Fee Assessed: "+e.b.d.R(v):"Within Grace / No Late Fee"
if(w){w=C.as.h(0,t.a(900))
w.toString}else{w=C.au.h(0,t.a(900))
w.toString}o=A.ah(d,A.ae(C.O,A.a([k,j,i,h,A.bb(d,g,A.c(f,d,d,d,d,A.b3(A.R(d,d,w,d,d,d,d,d,d,d,d,d,d,d,C.K,d,d,!0,d,d,d,d,d,d,d,d)),d,d,d),d,d,d,d,d,d,d)],a0),C.a3,10,12),C.E,d,d,new A.aj(p,d,m,o,d,d,C.I),d,d,d,d,C.ap,d,d,d)
m=e.b
p=A.E(n)
w=p.i("z<1,dN>")
w=A.t(new A.z(n,p.i("dN(1)").a(new B.dGi(m)),w),w.i("S.E"))
w=A.b9(A.A(A.a([q,C.H,o,C.U,A.b9(A.nR(d,D.cn_,d,d,d,38,w,!0),d,C.o,d,d,d,C.ao)],a0),C.z,C.i,C.P,0,C.m),d,C.o,d,d,d,C.T)
return A.aV(A.a([A.aL(!1,C.bQ,d,d,!0,d,d,new B.dGj(a1),d,d),A.aH(C.za,d,D.dN2,new B.dGk(l,m,x,v,n,a1),d),A.bf(C.m5,A.c("Quick Post "+m.d.R(s),d,d,d,d,d,d,d,d),new B.dGl(m,x,s,a1),d),A.b_(D.b8Q,d,D.dFv,new B.dGm(m,a1),d)],a0),new A.bm(new A.b7(0,760,0,u.a.b*0.8),w,d),d,d,r,d)},
$S:9}
B.dGc.prototype={
$1(d){var x,w,v,u,t,s
y.M.a(d)
x=this.a
w=x.a
v=d.a
u=v[0]
t=v[3]
s=w+(u-t)
x.a=s
return new A.agX([s,u,v[1],v[2],t])},
$S:2247}
B.dGd.prototype={
$1(d){var x=null
A.ao(d)
return A.be(A.c(""+d+" Days Grace",x,x,x,x,x,x,x,x),d,y.S)},
$S:100}
B.dGe.prototype={
$1(d){A.ad(d)
if(d!=null)this.b.$1(new B.dGb(this.a,d))},
$S:5}
B.dGb.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.dGf.prototype={
$1(d){return this.b.$1(new B.dGa(this.a))},
$S:3}
B.dGa.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dGg.prototype={
$1(d){return this.b.$1(new B.dG9(this.a))},
$S:3}
B.dG9.prototype={
$0(){return this.a.b=!1},
$S:0}
B.dGh.prototype={
$1(d){return this.b.$1(new B.dG8(this.a,d))},
$S:3}
B.dG8.prototype={
$0(){return this.a.c=this.b},
$S:0}
B.dGi.prototype={
$1(d){var x,w,v,u=null,t=y.af.a(d).a,s=A.cj(A.c(t[2],u,u,u,u,A.b3(u),u,u,u),u),r=A.cj(A.c(t[3],u,u,u,u,u,u,u,u),u),q=t[1]
q=q>0?this.a.d.R(q):"\u2014"
if(t[1]>0){x=C.as.h(0,y.e.i("au.T").a(800))
x.toString}else x=u
x=A.cj(A.c(q,u,u,u,u,A.b3(A.R(u,u,x,u,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)
q=t[4]
q=q>0?this.a.d.R(q):"\u2014"
if(t[4]>0){w=C.au.h(0,y.e.i("au.T").a(800))
w.toString}else w=u
q=A.cj(A.c(q,u,u,u,u,A.b3(A.R(u,u,w,u,u,u,u,u,u,u,u,u,u,u,t[4]>0?C.a5:u,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)
w=this.a.d.R(t[0])
v=y.e.i("au.T")
if(t[0]>0){t=C.as.h(0,v.a(900))
t.toString}else{t=C.au.h(0,v.a(800))
t.toString}return A.m3(A.a([s,r,x,q,A.cj(A.c(w,u,u,u,u,A.b3(A.R(u,u,t,u,u,u,u,u,u,u,u,u,u,u,C.K,u,u,!0,u,u,u,u,u,u,u,u)),u,u,u),u)],y.F),u,u,!1)},
$S:2248}
B.dGj.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
B.dGk.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:p=u.c
o=u.b.d
p="TENANT RUNNING LEDGER STATEMENT \u2014 "+p.c+" ("+p.d+")\n"+("Tenant: "+p.e+"\n")+("Grace Period: "+u.a.a+" days | Late Fee Assessed: "+o.R(u.d)+"\n")+"------------------------------------------------------------\n"
for(t=u.e,s=t.length,r=0;r<t.length;t.length===s||(0,A.a1)(t),++r,p=q){q=t[r].a
q=p+(q[2]+" | "+q[3]+" | Charge: "+o.R(q[1])+" | Paid: "+o.R(q[4])+" | Bal: "+o.R(q[0])+"\n")}x=3
return A.b(A.cW(new A.cT(p.charCodeAt(0)==0?p:p)),$async$$0)
case 3:p=u.f
if(p.e==null){x=1
break}p.H(y.q).f.P(D.cY5)
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dGl.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.b
p=q.a
o=q.e
n=u.c
x=3
return A.b(B.XH(!1,A.a([new B.Hs(p,o,n,"Ledger Quick Post","LEDGER-"+A.bH("yyyyMMdd",null).R(new A.X(Date.now(),0,!1))+"-U"+p)],y.x),q.b,null),$async$$0)
case 3:m=e
p=u.d
if(p.e==null){x=1
break}A.a0(p,!1).M(null,y.X)
p=u.a
t=p.c
if(t==null){x=1
break}t=t.H(y.q).f
s=C.b5.h(0,y.e.i("au.T").a(700))
s.toString
r=m!=null&&m.d>0
q=q.d
t.P(A.aN(null,null,null,s,null,C.k,null,A.c(r?"Posted "+p.d.R(n)+" payment for "+q+" ("+o+")!":"Payment recorded for "+q+".",null,null,null,null,null,null,null,null),null,C.N,null,null,null,null,null,null,null,null,null,null))
p.lM()
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dGm.prototype={
$0(){A.a0(this.b,!1).M(null,y.X)
var x=this.a.c
x.toString
A.am(x).V(0,"/payments/new",null)},
$S:0}
B.dFz.prototype={
$1(d){y.E.a(d)
return d.f||C.b.j(d.e).length!==0},
$S:z+0}
B.dFA.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bX(new B.dFy(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:8}
B.dFy.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
y.N.a(d)
y.D.a(e)
x=i.c
w=i.d
v=A.E(x)
u=i.e
t=new A.J(x,v.i("x(1)").a(new B.dFl(w)),v.i("J<1>")).b5(0,0,new B.dFm(u),y.i)
v=y.w
s=A.bu(d,C.bg,v).w
v=C.f.ak(A.bu(d,C.bg,v).w.a.b*0.72,320,540)
r=i.a
q=y.S
p=y.p
q=A.a([A.hl(h,new B.dFn(r,e),D.cgR,A.dc([r.a],q),!0,q),C.H],p)
if(r.a===0){o=i.b
C.c.q(q,A.a([A.C(A.a([A.c("Selected: "+w.a+" of "+x.length+" units \u2022 Batch Total: "+o.d.R(t),h,h,h,h,C.bL,h,h,h),A.C(A.a([A.aL(!1,D.dbN,h,h,!0,h,h,new B.dFq(e,w,x),h,h),A.aL(!1,C.Du,h,h,!0,h,h,new B.dFr(e,w),h,h)],p),C.l,C.i,C.j,0,h)],p),C.l,C.aI,C.j,0,h),C.rP,A.O(A.fl(h,new B.dFs(o,x,w,e,u),x.length,h,h,C.T,new B.dFt(),!1),1)],p))}else{o=i.f
n=A.C(A.a([D.aOW,A.bQ(C.zk,D.duV,new B.dFu(x,e,o),h)],p),C.l,C.aI,C.j,0,h)
m=A.Y(h,C.x,!1,h,!0,C.k,h,A.Z(),o,h,h,h,h,h,2,D.bg5,C.o,!0,h,!0,h,!1,h,C.B,h,h,h,h,h,h,h,h,6,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.y,h,h,h,h,h,h,h,h,h,h,h,C.fU,!0,C.p,h,C.C,h,h,h,h)
o=A.a([A.aH(D.a_A,h,D.dRO,r.b?h:new B.dFv(r,i.b,o,e,d),h),C.aD],p)
l=r.c
if(l!=null){k=l.b
l=l.c
j=y.e.i("au.T")
if(l>0){j=C.bb.h(0,j.a(800))
j.toString}else{j=C.au.h(0,j.a(700))
j.toString}o.push(A.c("Matched: "+k+" \u2022 Unmatched: "+l,h,h,h,h,A.R(h,h,j,h,h,h,h,h,h,h,h,h,h,h,C.K,h,h,!0,h,h,h,h,h,h,h,h),h,h,h))}o=A.C(o,C.l,C.i,C.j,0,h)
l=r.c
C.c.q(q,A.a([n,C.ae,m,C.R,o,C.R,A.O(l==null?D.axN:A.fl(h,new B.dFw(r,i.b),l.f.length,h,h,C.T,new B.dFx(),!1),1)],p))}v=A.aI(A.A(q,C.z,C.i,C.j,0,C.m),v,760)
q=r.b
o=A.aL(!1,C.a9,h,h,!0,h,h,q?h:new B.dFo(d),h,h)
n=q?C.ej:D.b3j
m=A.c(r.a===0?"Post "+w.a+" Selected Rent Payment(s)":"Post Matched CSV Payments to Ledger",h,h,h,h,h,h,h,h)
return A.aV(A.a([o,A.b_(n,h,m,q?h:new B.dFp(r,i.b,e,x,w,u,i.f,d),h)],p),new A.bm(new A.b7(0,760,0,s.a.b*0.8),v,h),h,h,D.cRj,h)},
$S:9}
B.dFl.prototype={
$1(d){return this.a.m(0,y.E.a(d).a)},
$S:z+0}
B.dFm.prototype={
$2(d,e){var x
A.ai(d)
x=this.a.h(0,y.E.a(e).a)
x=x==null?null:x.a.a
x=A.bA(x==null?"":x)
return d+(x==null?0:x)},
$S:z+2}
B.dFn.prototype={
$1(d){this.b.$1(new B.dFk(this.a,y.bz.a(d)))},
$S:170}
B.dFk.prototype={
$0(){var x=this.b,w=this.a
w.a=x.gS(x)
w.c=null},
$S:0}
B.dFq.prototype={
$0(){return this.a.$1(new B.dFj(this.b,this.c))},
$S:0}
B.dFj.prototype={
$0(){var x=this.b,w=A.E(x)
this.a.q(0,new A.z(x,w.i("u(1)").a(new B.dFa()),w.i("z<1,u>")))},
$S:0}
B.dFa.prototype={
$1(d){return y.E.a(d).a},
$S:z+8}
B.dFr.prototype={
$0(){return this.a.$1(new B.dFi(this.b))},
$S:0}
B.dFi.prototype={
$0(){return this.a.ai(0)},
$S:0}
B.dFt.prototype={
$2(d,e){return C.bz},
$S:32}
B.dFs.prototype={
$2(d,e){var x,w,v,u,t,s,r=this,q=null,p=r.b
if(!(e>=0&&e<p.length))return A.o(p,e)
x=p[e]
p=r.c
w=x.a
v=p.m(0,w)
u=r.d
t=x.e
t=t.length!==0?t:"Occupied"
t=A.c(x.c+" \u2014 "+x.d+" ("+t+")",q,q,q,q,C.bL,q,q,q)
s=r.a.d
s=A.c("Base Rent: "+s.R(x.w)+" \u2022 Current Arrears: "+s.R(x.y),q,q,q,q,C.bi,q,q,q)
return A.d_(q,C.dY,!0,q,q,q,new B.dFg(u,p,x),A.aI(A.Y(q,C.x,!1,q,!0,C.k,q,A.Z(),r.e.h(0,w),q,q,q,q,q,2,D.bfZ,C.o,!0,q,!0,q,!1,q,C.B,q,q,q,q,C.am,q,q,q,1,q,q,!1,"\u2022",q,new B.dFh(u),q,q,q,!1,q,q,!1,q,!0,q,C.y,q,q,q,q,q,q,q,q,q,q,q,q,!0,C.p,q,C.C,q,q,q,q),q,125),s,t,v,q)},
$S:180}
B.dFg.prototype={
$1(d){return this.a.$1(new B.dF9(d,this.b,this.c))},
$S:12}
B.dF9.prototype={
$0(){var x=this.b,w=this.c.a
if(this.a===!0)x.n(0,w)
else x.W(0,w)},
$S:0}
B.dFh.prototype={
$1(d){return this.a.$1(new B.dF8())},
$S:2}
B.dF8.prototype={
$0(){},
$S:0}
B.dFu.prototype={
$0(){var x,w,v,u,t,s,r=A.bH("yyyy-MM-dd",null).R(new A.X(Date.now(),0,!1)),q=A.a(["Date,Sender,Amount,Reference"],y.s)
for(x=this.a,x=A.dz(x,0,A.es(4,"count",y.S),A.E(x).c),w=x.$ti,x=new A.cp(x,x.gF(0),w.i("cp<S.E>")),v=r+",",w=w.i("S.E");x.B();){u=x.d
if(u==null)u=w.a(u)
t=u.e
t=t.length!==0?t:u.d
s=u.w
q.push(v+t+","+C.f.p(s>0?s:1650,2)+",ET-"+C.b.bx(C.v.t(Date.now()),7)+"-U"+u.a)}this.b.$1(new B.dFf(this.c,q))},
$S:0}
B.dFf.prototype={
$0(){this.a.sT(0,C.c.Z(this.b,"\n"))},
$S:0}
B.dFv.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.c
if(C.b.j(q.a.a).length===0){x=1
break}t=u.d
s=u.a
t.$1(new B.dFd(s))
x=3
return A.b(B.XH(!0,null,u.b.Q,q.a.a),$async$$0)
case 3:r=e
if(u.e.e==null){x=1
break}t.$1(new B.dFe(s,r))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFd.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dFe.prototype={
$0(){var x=this.a
x.b=!1
x.c=this.b},
$S:0}
B.dFx.prototype={
$2(d,e){return C.bz},
$S:32}
B.dFw.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a.c.f
if(!(e>=0&&e<s.length))return A.o(s,e)
x=s[e]
s=x.b>0
w=s?C.l_:C.bU
w=A.a7(w,s?C.aq:C.bw,t,t)
v=A.c(x.d+" \u2014 "+x.e+" ("+this.b.d.R(x.f)+")",t,t,t,t,C.dQ,t,t,t)
u=A.c(x.w+" \u2022 Ref: "+x.r,t,t,t,t,C.aQ,t,t,t)
return A.bv(!1,t,!0,t,!0,t,t,t,!0,t,t,w,t,t,t,t,t,t,!1,t,t,t,t,t,u,t,v,t,t,A.bb(t,t,A.c(x.x?"POSTED":"PREVIEW",t,t,t,t,C.vT,t,t,t),t,t,t,t,t,t,t),t)},
$S:43}
B.dFo.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
B.dFp.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:i=u.c
h=u.a
i.$1(new B.dFb(h))
x=h.a===0?3:5
break
case 3:t=A.a([],y.x)
for(s=u.d,r=s.length,q=u.f,p=u.e,o=0;o<s.length;s.length===r||(0,A.a1)(s),++o){n=s[o]
m=n.a
if(!p.m(0,m))continue
l=q.h(0,m)
l=l==null?null:C.b.j(l.a.a)
k=A.bA(l==null?"":l)
if(k==null)k=0
if(k<=0)continue
C.c.n(t,new B.Hs(m,n.e,k,"Interac e-Transfer / EFT","BATCH-"+A.bH("yyyyMMdd",null).R(new A.X(Date.now(),0,!1))+"-U"+m))}s=u.b
x=6
return A.b(B.XH(!1,t,s.Q,null),$async$$0)
case 6:j=e
x=4
break
case 5:s=u.b
x=7
return A.b(B.XH(!1,null,s.Q,u.r.a.a),$async$$0)
case 7:j=e
case 4:r=u.w
if(r.e==null){x=1
break}i.$1(new B.dFc(h))
A.a0(r,!1).M(null,y.X)
i=s.c
if(i==null){x=1
break}i=i.H(y.q).f
h=C.b5.h(0,y.e.i("au.T").a(700))
h.toString
i.P(A.aN(null,null,null,h,null,C.k,null,A.c(j!=null?"Posted "+j.d+" rent payment(s) totaling "+s.d.R(j.e)+" to cloud!":"Batch rent reconciliation completed.",null,null,null,null,null,null,null,null),null,C.N,null,null,null,null,null,null,null,null,null,null))
s.lM()
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFb.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dFc.prototype={
$0(){return this.a.b=!1},
$S:0}
B.dF_.prototype={
$1(d){var x,w,v,u,t,s,r=null
y.l.a(d)
x=this.a
w=x.y.m(0,d.a)
v=C.ah.E(0.14)
u=C.b5.h(0,y.e.i("au.T").a(800))
u.toString
u=A.dE(v,C.JC,u,r)
v=A.c(d.e+" \u2022 "+d.d+" \u2014 "+d.f+" ("+x.d.R(d.r)+")",r,r,r,r,C.az,r,r,r)
t=d.x
if(t.length===0)t="N/A"
t=A.c(d.w+" \u2022 Ref: "+t+" \u2022 Submitted "+C.c.gS(d.ax.split("T")),r,r,r,r,r,r,r,r)
s=A.aH(D.b86,r,C.OI,w?r:new B.dEY(x,d),r)
x=w?r:new B.dEZ(x,d)
return A.ay(A.bv(!1,r,r,r,!0,r,r,r,!0,r,r,u,r,r,r,r,r,r,!1,r,r,r,r,r,t,r,v,r,r,A.ae(C.O,A.a([s,A.b_(w?G.NR:C.hV,r,C.ann,x,r)],y.p),C.W,0,8),r),r,r,r,C.cx,r)},
$S:807}
B.dEY.prototype={
$0(){return this.a.Gb(this.b,!1)},
$S:0}
B.dEZ.prototype={
$0(){return this.a.Gb(this.b,!0)},
$S:0}
B.dGp.prototype={
$0(){return this.a.y.n(0,this.b.a)},
$S:0}
B.dGq.prototype={
$0(){return this.a.y.W(0,this.b.a)},
$S:0}
B.dFR.prototype={
$1(d){y.E.a(d)
return d.f||C.b.j(d.e).length!==0},
$S:z+0}
B.dFS.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bX(new B.dFQ(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x),null)},
$S:8}
B.dFQ.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="\u2022"
y.N.a(a0)
y.D.a(a1)
x=A.bu(a0,C.bg,y.w).w
w=f.a
v=f.c
u=f.d
t=f.e
s=f.f
r=f.r
q=f.w
p=y.p
o=A.C(A.a([D.aPV,A.bQ(C.zu,D.dQX,new B.dFK(w,v,a1,u,t,s,r,q),e)],p),C.l,C.aI,C.j,0,e)
n=A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),u,e,e,e,e,e,2,D.bdm,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,e,e,e,e,4,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,C.fU,!0,C.p,e,C.C,e,e,e,e)
m=A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),t,e,e,e,e,e,2,D.bkd,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.C,e,e,e,e)
l=A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),r,e,e,e,e,e,2,D.bsk,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,C.am,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.C,e,e,e,e)
k=w.a
j=A.a([D.aHx],y.Y)
i=A.E(v)
C.c.q(j,new A.z(v,i.i("T<u?>(1)").a(new B.dFL()),i.i("z<1,T<u?>>")))
i=f.x
j=A.a([o,C.R,n,C.H,new A.bk(A.a([m,l,A.aT(D.brp,k,!0,!0,j,e,new B.dFM(w,a1),e,y.I)],p),640,12,12,e,e),C.Y,new A.bk(A.a([A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),s,e,e,e,e,e,2,D.bec,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.C,e,e,e,e),A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),i,e,e,e,e,e,2,D.be2,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.C,e,e,e,e),A.Y(e,C.x,!1,e,!0,C.k,e,A.Z(),q,e,e,e,e,e,2,D.bsX,C.o,!0,e,!0,e,!1,e,C.B,e,e,e,e,e,e,e,e,1,e,e,!1,d,e,e,e,e,e,!1,e,e,!1,e,!0,e,C.y,e,e,e,e,e,e,e,e,e,e,e,e,!0,C.p,e,C.C,e,e,e,e)],p),640,12,12,e,e)],p)
if(w.d!=null){v=y.e.i("au.T")
o=C.as.h(0,v.a(50))
o.toString
n=A.a5(8)
m=C.as.h(0,v.a(200))
m.toString
m=A.b5(m,1)
l=w.d
l.toString
v=C.as.h(0,v.a(900))
v.toString
C.c.q(j,A.a([C.H,A.ah(e,A.c(l,e,e,e,e,A.R(e,e,v,e,e,e,e,e,e,e,e,12.5,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.E,e,e,new A.aj(o,e,m,n,e,e,C.I),e,e,e,e,C.bc,e,e,e)],p))}v=w.c
if(v!=null){v=v.a?C.ah.E(0.08):C.bw.E(0.1)
o=A.a5(10)
n=A.b5(w.c.a?C.ah.E(0.35):C.bw.E(0.4),1)
m=w.c.a
l=m?C.di:C.Wr
k=y.e
h=k.i("au.T")
if(m){m=C.b5.h(0,h.a(700))
m.toString}else{m=C.bb.h(0,h.a(800))
m.toString}m=A.a7(l,m,e,20)
l=w.c
m=A.C(A.a([m,C.J,A.O(A.c(l.a?"Matched: "+l.w+" \u2022 "+l.x+" ("+l.y+")":"No High-Confidence Unit Match Found \u2014 Select Unit Override Above",e,e,e,e,C.dd,e,e,e),1),A.bb(e,e,A.c(f.b.d.R(l.as),e,e,e,e,C.de,e,e,e),e,e,e,e,e,e,C.a0)],p),C.l,C.i,C.j,0,e)
l=w.c
h=l.ay
if(h.length===0)h="Standard"
g=l.at
if(g.length===0)g="Auto"
l=l.ch
l=l!=null?" \u2022 Auto-Approves Portal Submission #"+A.k(l):""
l=A.a([m,C.ae,A.c("Confidence: "+h+" \u2022 Ref #: "+g+l,e,e,e,e,C.aj,e,e,e)],p)
m=w.c.cx
if(m.length!==0){k=C.bN.h(0,k.i("au.T").a(800))
k.toString
C.c.q(l,A.a([C.av,A.c(m,e,e,e,e,A.R(e,e,k,e,e,e,e,e,e,e,e,12,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e)],p))}C.c.q(j,A.a([C.H,A.ah(e,A.A(l,C.z,C.i,C.j,0,C.m),C.E,e,e,new A.aj(v,e,n,o,e,e,C.I),e,e,e,e,C.ap,e,e,e)],p))}v=A.b9(A.A(j,C.z,C.i,C.P,0,C.m),e,C.o,e,e,e,C.T)
o=w.b
n=A.aL(!1,C.a9,e,e,!0,e,e,o?e:new B.dFN(a0),e,e)
m=A.aH(D.a_A,e,D.dfc,o?e:new B.dFO(w,f.b,a1,u,t,s,i,q,r,a0),e)
l=o?C.ej:C.ID
return A.aV(A.a([n,m,A.b_(l,e,D.dwS,o?e:new B.dFP(w,f.b,a1,u,t,s,i,q,r,a0),e)],p),new A.bm(new A.b7(0,760,0,x.a.b*0.8),v,e),e,e,D.cRi,e)},
$S:9}
B.dFK.prototype={
$0(){var x,w,v,u,t=this,s=t.b,r=s.length!==0?C.c.h8(s,new B.dFH(),new B.dFI(s)):null
s=r==null
x=!s
w=x&&r.e.length!==0?r.e:"Alex Tremblay"
v=s?null:r.d
if(v==null)v="Unit 204"
u=x&&r.w>0?r.w:1850
t.c.$1(new B.dFJ(t.a,t.d,w,u,"CA1A"+C.b.bx(C.v.t(Date.now()),6),v,t.e,t.f,t.r,t.w))},
$S:0}
B.dFH.prototype={
$1(d){return y.E.a(d).y>0},
$S:z+0}
B.dFI.prototype={
$0(){return C.c.gS(this.a)},
$S:z+9}
B.dFJ.prototype={
$0(){var x=this,w=x.c,v=x.d,u=x.e,t=x.f
x.b.sT(0,"INTERAC e-Transfer: "+w+" has sent you $"+C.f.p(v,2)+" (CAD) and the funds have been automatically deposited into your account.\nReference Number: "+u+"\nMessage: Rent for "+t)
x.r.sT(0,u)
x.w.sT(0,w)
x.x.sT(0,C.f.p(v,2))
x.y.sT(0,"Rent for "+t)
x.a.d=null},
$S:0}
B.dFL.prototype={
$1(d){var x=null
y.E.a(d)
return A.be(A.c(d.d+" ("+d.e+")",x,C.a2,x,x,x,x,x,x),d.a,y.I)},
$S:z+10}
B.dFM.prototype={
$1(d){return this.b.$1(new B.dFG(this.a,A.ad(d)))},
$S:5}
B.dFG.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.dFN.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
B.dFO.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:l=u.c
k=u.a
l.$1(new B.dFE(k))
t=u.b.Q
s=k.a
r=u.d.a.a
q=u.e.a.a
p=u.f.a.a
o=u.r.a.a
n=u.w.a.a
x=3
return A.b(new A.kQ(new A.at()).RH(A.bA(C.b.j(u.x.a.a)),!0,n,t,r,q,o,p,s),$async$$0)
case 3:m=e
if(u.y.e==null){x=1
break}l.$1(new B.dFF(k,m))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFE.prototype={
$0(){var x=this.a
x.b=!0
x.d=null},
$S:0}
B.dFF.prototype={
$0(){var x,w=this.a
w.b=!1
x=this.b
if(x==null)w.d="Could not reach CoreApi /api/Payments/reconcile-etransfer. Verify text or amount and try again."
else w.c=x},
$S:0}
B.dFP.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:k=u.c
j=u.a
k.$1(new B.dFB(j))
t=u.b
s=t.Q
r=j.a
q=u.d.a.a
p=u.e.a.a
o=u.f.a.a
n=u.r.a.a
m=u.w.a.a
x=3
return A.b(new A.kQ(new A.at()).RH(A.bA(C.b.j(u.x.a.a)),!1,m,s,q,p,n,o,r),$async$$0)
case 3:l=e
s=u.y
if(s.e==null){x=1
break}k.$1(new B.dFC(j))
if(l==null||!l.a){k.$1(new B.dFD(j,l))
x=1
break}A.a0(s,!1).M(null,y.X)
k=t.c
if(k==null){x=1
break}k=k.H(y.q).f
j=C.b5.h(0,y.e.i("au.T").a(800))
j.toString
s=l.c
r=l.at
q=l.x
k.P(A.aN(null,null,null,j,null,C.k,null,A.c(s?"Interac Ref #"+r+" was already recorded for "+q+".":"\u2705 Reconciled "+t.d.R(l.as)+" Interac e-Transfer for "+q+" ("+l.y+") \u2022 Ref #"+r+"!",null,null,null,null,null,null,null,null),null,C.N,null,null,null,null,null,null,null,null,null,null))
t.lM()
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFB.prototype={
$0(){var x=this.a
x.b=!0
x.d=null},
$S:0}
B.dFC.prototype={
$0(){return this.a.b=!1},
$S:0}
B.dFD.prototype={
$0(){var x=this.a,w=x.c=this.b
x.d=(w==null?null:w.cx.length!==0)===!0?w.cx:"Unable to auto-match Interac e-Transfer. Please choose a Unit Override above and retry."},
$S:0}
B.dG7.prototype={
$1(d){var x=this
y.N.a(d)
return new A.bX(new B.dG6(x.a,x.b,x.c,x.d,x.e,x.f,x.r),null)},
$S:8}
B.dG6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=this,o=null
y.N.a(d)
y.D.a(e)
x=A.bu(d,C.bg,y.w).w
w=p.c
v=p.d
u=p.e
t=y.p
s=A.a([A.Y(o,C.x,!1,o,!0,C.k,o,A.Z(),w,o,o,o,o,o,2,D.btW,C.o,!0,o,!0,o,!1,o,C.B,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.y,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.C,o,o,o,o),A.Y(o,C.x,!1,o,!0,C.k,o,A.Z(),v,o,o,o,o,o,2,D.bfD,C.o,!0,o,!0,o,!1,o,C.B,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.y,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.C,o,o,o,o),A.Y(o,C.x,!1,o,!0,C.k,o,A.Z(),u,o,o,o,o,o,2,D.bdh,C.o,!0,o,!0,o,!1,o,C.B,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,C.y,o,o,o,o,o,o,o,o,o,o,o,o,!0,C.p,o,C.C,o,o,o,o)],t)
r=p.a
q=r.b
v=A.b_(D.b60,o,D.dGq,q?o:new B.dG_(r,p.b,e,w,v,u,d),o)
w=A.a([new A.bk(s,640,12,12,o,o),C.H,A.ae(C.O,A.a([v,A.bf(C.IU,D.dEu,q?o:new B.dG0(r,p.b,e,w,d),o)],t),C.W,8,8),C.bm,D.dO2,C.R],t)
v=p.f
if(v.length!==0){u=r.a
s=A.E(v)
q=s.i("z<1,T<u>>")
v=A.t(new A.z(v,s.i("T<u>(1)").a(new B.dG1()),q),q.i("S.E"))
v=A.O(A.aT(D.bsY,u,!0,!1,v,o,new B.dG2(r,e),o,y.S),1)
w.push(A.C(A.a([v,C.J,A.aH(C.YD,o,D.dK8,r.b||r.a==null?o:new B.dG3(r,p.b,e,p.r,d),o)],t),C.l,C.i,C.j,0,o))}v=r.e
if(v!=null){u=C.b5.h(0,y.e.i("au.T").a(800))
u.toString
C.c.q(w,A.a([C.H,A.c(v,o,o,o,o,A.R(o,o,u,o,o,o,o,o,o,o,o,13,o,o,C.a5,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],t))}v=r.d
if(v!=null&&v.r.length!==0){v=A.a([C.H],t)
u=r.d.r
u=A.dz(u,0,A.es(6,"count",y.S),A.E(u).c)
s=u.$ti
C.c.q(v,new A.z(u,s.i("v(S.E)").a(new B.dG4(p.b)),s.i("z<S.E,v>")))
C.c.q(w,v)}if(r.c!=null){v=C.ah.E(0.08)
u=A.a5(8)
s=r.c
C.c.q(w,A.a([C.H,A.ah(o,A.A(A.a([A.c(s.x+" \u2022 Tax Year "+s.c,o,o,o,o,C.de,o,o,o),C.av,A.c("Tenant: "+s.r+" \u2022 Premises: "+s.e+" ("+s.f+")",o,o,o,o,C.aj,o,o,o),A.c("Total Lawful Rent Received: "+p.b.d.R(s.y)+" CAD ("+r.c.z+" payments)",o,o,o,o,C.bL,o,o,o)],t),C.z,C.i,C.j,0,C.m),C.E,o,o,new A.aj(v,o,o,u,o,o,C.I),o,o,o,o,C.ap,o,o,o)],t))}w=A.b9(A.A(w,C.ag,C.i,C.P,0,C.m),o,C.o,o,o,o,C.T)
return A.aV(A.a([A.aL(!1,C.bQ,o,o,!0,o,o,new B.dG5(d),o,o)],t),new A.bm(new A.b7(0,760,0,x.a.b*0.8),w,o),o,o,D.cQU,o)},
$S:9}
B.dG_.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:o=u.c
n=u.a
o.$1(new B.dFY(n))
t=u.b
s=t.Q
r=C.b.j(u.d.a.a)
q=A.bA(C.b.j(u.e.a.a))
if(q==null)q=0
x=3
return A.b(new A.kQ(new A.at()).a4L(r,!1,q,s,A.aG(C.b.j(u.f.a.a),null)),$async$$0)
case 3:p=e
if(u.r.e==null){x=1
break}o.$1(new B.dFZ(n,t,p))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFY.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dFZ.prototype={
$0(){var x,w=this.a
w.b=!1
x=w.d=this.c
w.e=x!=null?"Posted "+x.d+" new monthly rent charge(s) ("+x.e+" already posted) \u2022 Total "+this.b.d.R(x.f)+".":"Could not reach CoreApi /api/Payments/generate-monthly-charges."},
$S:0}
B.dG0.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:q=u.c
p=u.a
q.$1(new B.dFW(p))
t=u.b
s=t.Q
x=3
return A.b(new A.kQ(new A.at()).aiA(C.b.j(u.d.a.a),!1,s),$async$$0)
case 3:r=e
if(u.e.e==null){x=1
break}q.$1(new B.dFX(p,t,r))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFW.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dFX.prototype={
$0(){var x,w=this.a
w.b=!1
x=this.c
w.e=x!=null?"Auto-posted "+x.d+" recurring T776 fixed bill(s) ("+x.e+" already posted) \u2022 "+this.b.d.R(x.f)+".":"No active recurring expense templates found."},
$S:0}
B.dG1.prototype={
$1(d){var x=null
y.E.a(d)
return A.be(A.c(d.c+" \u2022 "+d.d+" ("+d.e+")",x,C.a2,x,x,x,x,x,x),d.a,y.S)},
$S:z+4}
B.dG2.prototype={
$1(d){return this.b.$1(new B.dFV(this.a,A.ad(d)))},
$S:5}
B.dFV.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.dG3.prototype={
$0(){var x=0,w=A.i(y.H),v,u=this,t,s,r,q
var $async$$0=A.j(function(d,e){if(d===1)return A.e(e,w)
for(;;)switch(x){case 0:r=u.c
q=u.a
r.$1(new B.dFT(q))
t=q.a
t.toString
x=3
return A.b(new A.kQ(new A.at()).a4V(A.bj(u.d),t),$async$$0)
case 3:s=e
if(u.e.e==null){x=1
break}r.$1(new B.dFU(q,u.b,s))
case 1:return A.f(v,w)}})
return A.h($async$$0,w)},
$S:1}
B.dFT.prototype={
$0(){return this.a.b=!0},
$S:0}
B.dFU.prototype={
$0(){var x,w=this.a
w.b=!1
x=w.c=this.c
w.e=x!=null?"Loaded "+x.z+" rent payment receipt(s) totaling "+this.b.d.R(x.y)+" CAD.":"Unable to load rent receipt package."},
$S:0}
B.dG4.prototype={
$1(d){var x,w=null
y.aq.a(d)
x=A.c(d.c+" \u2022 "+d.e+" ("+d.f+")",w,w,w,w,w,w,w,w)
return A.bv(!1,w,!0,w,!0,w,w,w,!0,w,w,D.bav,w,w,w,w,w,w,!1,w,w,w,w,w,A.c(d.cx,w,w,w,w,w,w,w,w),w,x,w,w,A.c(this.a.d.R(d.ay),w,w,w,w,C.az,w,w,w),w)},
$S:2249}
B.dG5.prototype={
$0(){A.a0(this.a,!1).M(null,y.X)
return null},
$S:0}
B.euz.prototype={
$1(d){y.N.a(d)
return new B.M8(this.a,this.b,this.c,null)},
$S:z+11}
B.dNb.prototype={
$1(d){var x,w,v,u,t
y.d.a(d)
x=this.a
w=x.c
if(w==null)return
if(x.f==null){w=A.ac(w,!1,y.J)
v=w==null?null:w.gdr()
if(v==null)v=C.dF
if(v.length!==0){u=C.c.gS(v)
t=u.au
if(t==null)t=u.a
if(t!=null&&t>0)x.l(new B.dNa(x,t,u))}}x.wM()},
$S:13}
B.dNa.prototype={
$0(){var x=this.a
x.f=this.b
x.r=this.c.Q},
$S:0}
B.dMN.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=q.b
if(o>0&&q.c>0){x=q.c
w=p.r
if(w==null)w="Property #"+x
v=p.e
v===$&&A.l()
u=p.w
t=p.ganN()
s=Date.now()
r=C.b.c5(C.v.t(A.cb(new A.X(Date.now(),0,!1))),2,"0")
u=A.eKR(p.x,!1,""+A.bj(new A.X(s,0,!1))+"-"+r,v,q.d,p.y,x,w,t,o,null,u)
o=u}else o=null
p.CW=o},
$S:0}
B.dMQ.prototype={
$0(){return this.a.ay=!0},
$S:0}
B.dMR.prototype={
$0(){return this.a.CW=this.b},
$S:0}
B.dMS.prototype={
$0(){return this.a.ay=!1},
$S:0}
B.dMO.prototype={
$0(){return this.a.ch=!0},
$S:0}
B.dMP.prototype={
$0(){return this.a.ch=!1},
$S:0}
B.dN_.prototype={
$1(d){var x
y.O.a(d)
x=d.au
if(x==null)x=d.a
return x==this.a.f},
$S:10}
B.dN0.prototype={
$1(d){var x,w,v
A.ad(d)
if(d==null)return
x=this.b
w=A.E(x)
v=this.a
v.l(new B.dMY(v,d,A.aF(new A.J(x,w.i("x(1)").a(new B.dMZ(d)),w.i("J<1>")),y.O)))
v.wM()},
$S:5}
B.dMZ.prototype={
$1(d){var x
y.O.a(d)
x=d.au
if(x==null)x=d.a
return x===this.a},
$S:10}
B.dMY.prototype={
$0(){var x,w=this.a
w.f=this.b
x=this.c
w.r=x==null?null:x.Q},
$S:0}
B.dN1.prototype={
$1(d){var x=this.a
x.l(new B.dMX(x,this.b))
x.wM()},
$S:3}
B.dMX.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
B.dN2.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new B.dMW(x,d))
x.wM()}},
$S:7}
B.dMW.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.dN3.prototype={
$1(d){var x
A.I(d)
if(d!=null){x=this.a
x.l(new B.dMV(x,d))
x.wM()}},
$S:7}
B.dMV.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.dN4.prototype={
$1(d){return this.a.wM()},
$S:2}
B.dN5.prototype={
$1(d){return this.a.wM()},
$S:2}
B.dN6.prototype={
$1(d){return this.a.wM()},
$S:2}
B.dN7.prototype={
$1(d){var x=this.a
x.l(new B.dMU(x,d))
x.wM()},
$S:12}
B.dMU.prototype={
$0(){return this.a.y=this.b!==!1},
$S:0}
B.dN8.prototype={
$1(d){var x=this.a
return x.l(new B.dMT(x,d))},
$S:12}
B.dMT.prototype={
$0(){return this.a.Q=this.b!==!1},
$S:0}
B.dN9.prototype={
$0(){return A.a0(this.a,!1).bF(y.X)},
$S:0};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.acl.prototype,"gbAc","bAd",3)
x(w,"gbFX","Yi",1)
x(w,"gblg","La",1)
x(w,"gbm7","Vh",1)
x(w=B.ahv.prototype,"gaLp","bD5",3)
x(w,"gapw","lM",1)
x(w=B.ahM.prototype,"gbOP","acE",1)
x(w,"gbJn","Z0",1)})();(function inheritance(){var x=a.inheritMany
x(A.iq,[B.bmp,B.err,B.c1T,B.c25,B.c26,B.c2_,B.c20,B.c21,B.c22,B.dF3,B.dF4,B.dF2,B.dF1,B.dF0,B.dEU,B.dEX,B.dER,B.dHa,B.dHb,B.dGP,B.dGS,B.dGU,B.dGV,B.dGW,B.dGX,B.dGY,B.dGB,B.dGZ,B.dH8,B.dGt,B.dH9,B.dGo,B.dGc,B.dGd,B.dGe,B.dGf,B.dGg,B.dGh,B.dGi,B.dFz,B.dFA,B.dFl,B.dFn,B.dFa,B.dFg,B.dFh,B.dF_,B.dFR,B.dFS,B.dFH,B.dFL,B.dFM,B.dG7,B.dG1,B.dG2,B.dG4,B.euz,B.dNb,B.dN_,B.dN0,B.dMZ,B.dN1,B.dN2,B.dN3,B.dN4,B.dN5,B.dN6,B.dN7,B.dN8])
x(A.ax,[B.Hs,B.anv,B.anw])
x(A.aA,[B.HC,B.F_,B.M8])
x(A.a_,[B.acl,B.ahv,B.ahM])
x(A.m1,[B.c1U,B.c1V,B.c1W,B.c1X,B.c1R,B.c1S,B.c24,B.c1Z,B.c1Y,B.c28,B.c29,B.dF5,B.dF6,B.dF7,B.dEV,B.dEW,B.dES,B.dET,B.dGx,B.dHc,B.dHd,B.dHe,B.dHf,B.dHg,B.dGJ,B.dGK,B.dGL,B.dGM,B.dGN,B.dGO,B.dGQ,B.dGF,B.dGR,B.dGw,B.dGE,B.dGD,B.dGC,B.dGs,B.dGA,B.dH_,B.dH0,B.dH1,B.dH2,B.dH4,B.dH5,B.dH6,B.dH7,B.dGr,B.dGu,B.dGv,B.dGy,B.dGz,B.dGb,B.dGa,B.dG9,B.dG8,B.dGj,B.dGk,B.dGl,B.dGm,B.dFk,B.dFq,B.dFj,B.dFr,B.dFi,B.dF9,B.dF8,B.dFu,B.dFf,B.dFv,B.dFd,B.dFe,B.dFo,B.dFp,B.dFb,B.dFc,B.dEY,B.dEZ,B.dGp,B.dGq,B.dFK,B.dFI,B.dFJ,B.dFG,B.dFN,B.dFO,B.dFE,B.dFF,B.dFP,B.dFB,B.dFC,B.dFD,B.dG_,B.dFY,B.dFZ,B.dG0,B.dFW,B.dFX,B.dFV,B.dG3,B.dFT,B.dFU,B.dG5,B.dNa,B.dMN,B.dMQ,B.dMR,B.dMS,B.dMO,B.dMP,B.dMY,B.dMX,B.dMW,B.dMV,B.dMU,B.dMT,B.dN9])
x(A.qG,[B.c27,B.c23,B.dGG,B.dGH,B.dGI,B.dGT,B.dH3,B.dGn,B.dFy,B.dFm,B.dFt,B.dFs,B.dFx,B.dFw,B.dFQ,B.dG6])})()
A.pr(b.typeUniverse,JSON.parse('{"HC":{"aA":[],"v":[],"F":[]},"acl":{"a_":["HC"],"a_.T":"HC"},"F_":{"aA":[],"v":[],"F":[]},"ahv":{"a_":["F_"],"a_.T":"F_"},"M8":{"aA":[],"v":[],"F":[]},"ahM":{"a_":["M8"],"a_.T":"M8"}}'))
var y=(function rtii(){var x=A.aZ
return{C:x("Hs"),k:x("b7"),N:x("a3"),_:x("cJ<u>"),b:x("dN"),r:x("T<m>"),a:x("T<m>(m)"),u:x("T<u>"),V:x("T<u>(u)"),n:x("T<u?>"),d:x("ch"),x:x("a2<Hs>"),U:x("a2<anv>"),F:x("a2<A1>"),K:x("a2<cP>"),t:x("a2<T<m>>"),v:x("a2<T<u>>"),Y:x("a2<T<u?>>"),T:x("a2<aY<@>>"),Z:x("a2<P<m,@>>"),G:x("a2<ax>"),W:x("a2<+charge,date,description,payment(a8,m,m,a8)>"),s:x("a2<m>"),p:x("a2<v>"),c:x("W<kC>"),g:x("W<kD>"),j:x("W<@>"),B:x("aU<m,a8>"),m:x("aU<u,m>"),P:x("P<m,@>"),f:x("P<@,@>"),Q:x("z<+charge,date,description,payment(a8,m,m,a8),+balance,charge,date,description,payment(a8,a8,m,m,a8)>"),o:x("z<m,T<m>>"),L:x("z<u,T<u>>"),e:x("iu"),w:x("ni"),O:x("dR"),M:x("+charge,date,description,payment(a8,m,m,a8)"),af:x("+balance,charge,date,description,payment(a8,a8,m,m,a8)"),a3:x("+balance,charge,date,description,payment(a8,a8,m,m,a8)(+charge,date,description,payment(a8,m,m,a8))"),bz:x("cA<u>"),E:x("kC"),R:x("m"),aq:x("R7"),l:x("kD"),aQ:x("H"),c7:x("v"),A:x("cH<az?>"),q:x("n4"),y:x("x"),i:x("a8"),z:x("@"),S:x("u"),cq:x("anw?"),h:x("P<m,@>?"),X:x("ax?"),J:x("lI?"),d4:x("YA?"),I:x("u?"),H:x("~"),bP:x("~(ch)"),D:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.atI=new A.b7(0,660,0,1/0)
D.duE=new A.d("No positive deposit rows found in the provided CSV.",null,null,null,null,null,null,null,null,null,null)
D.axu=new A.e6(C.aV,null,null,D.duE,null)
D.dFl=new A.d('Paste CSV lines above and click "Preview Auto-Match" or "Post Matched Payments".',null,C.jq,null,null,null,null,null,null,null,null)
D.axN=new A.e6(C.aV,null,null,D.dFl,null)
D.dCL=new A.d("Auto-Match Unit & Tenant",null,null,null,null,null,null,null,null,null,null)
D.aHx=new A.T(null,D.dCL,C.S,null,y.n)
D.dlX=new A.d("\u2014 Select Unit \u2014",null,null,null,null,null,null,null,null,null,null)
D.aHV=new A.T(0,D.dlX,C.S,null,y.u)
D.aWr=new A.Q(63426,"MaterialIcons",null,!1)
D.aO9=new A.dB(D.aWr,"No Matching Units","No units match the selected search or aging bucket filters.",null,null,null)
D.dgI=new A.d("Paste Bank / Interac e-Transfer CSV rows (Date, Sender / Tenant Name, Amount, Reference). Auto-matches by Tenant Name, Unit #, or Rent Amount.",null,C.aj,null,null,null,null,null,null,null,null)
D.aOW=new A.bJ(1,C.at,D.dgI,null)
D.dP4=new A.d("Paste an Interac e-Transfer Autodeposit confirmation email/SMS or enter details below. Auto-matches Reference #, Tenant Name/Email, Unit, and Pending Resident Portal submissions.",null,C.b3,null,null,null,null,null,null,null,null)
D.aPV=new A.bJ(1,C.at,D.dP4,null)
D.dCq=new A.d("RUBS Utility Apportionment & Tenant Ledger Billing",null,C.dL,null,null,null,null,null,null,null,null)
D.aQd=new A.bJ(1,C.at,D.dCq,null)
D.dsB=new A.d('Upload a Canadian bank CSV (RBC, TD, Scotiabank, BMO, CIBC, Tangerine) or click "Load RBC / Interac Sample" to preview side-by-side confidence matching.',null,null,C.bO,null,null,null,null,null,null,null)
D.axI=new A.e6(C.aV,null,null,D.dsB,null)
D.aQo=new A.bJ(1,C.at,D.axI,null)
D.Im=new A.Q(983797,"MaterialIcons",null,!1)
D.b_k=new A.y(D.Im,18,null,null,null)
D.b_E=new A.y(C.eC,18,null,null,null)
D.b1A=new A.y(C.lZ,null,C.ax,null,null)
D.b2V=new A.y(D.Im,16,null,null,null)
D.aW2=new A.Q(63057,"MaterialIcons",null,!1)
D.b3j=new A.y(D.aW2,18,null,null,null)
D.YO=new A.y(K.WT,18,null,null,null)
D.b4W=new A.y(C.lZ,15,null,null,null)
D.b5D=new A.y(C.pF,16,null,null,null)
D.b5M=new A.y(C.yO,18,null,null,null)
D.b60=new A.y(C.WG,18,null,null,null)
D.b6l=new A.y(C.pC,16,null,null,null)
D.aYa=new A.Q(985126,"MaterialIcons",null,!1)
D.b82=new A.y(D.aYa,18,null,null,null)
D.b86=new A.y(C.hP,16,C.aW,null,null)
D.b8d=new A.y(C.yI,18,null,null,null)
D.b8Q=new A.y(C.h7,16,null,null,null)
D.aVk=new A.Q(62225,"MaterialIcons",null,!1)
D.bav=new A.y(D.aVk,18,C.ah,null,null)
D.a_A=new A.y(C.Ii,16,null,null,null)
D.bbp=new A.y(C.lZ,16,null,null,null)
D.a_N=new A.y(C.pF,null,C.ah,null,null)
D.bdh=new A.B(null,null,null,"Prorated Days (Optional)",null,null,null,null,null,null,"Full month",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bdm=new A.B(null,null,null,"Raw Interac e-Transfer Deposit Notification (Email / SMS)",null,null,null,null,null,null,"INTERAC e-Transfer: Jane Doe has sent you $1,850.00 (CAD)... Reference Number: CA1983921",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bdX=new A.B(null,null,null,"Apportionment Formula",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.be2=new A.B(null,null,null,"Sender Email (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bec=new A.B(null,null,null,"Sender Name (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bfD=new A.B(null,null,null,"Parking / Locker Fee (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bfZ=new A.B(null,null,null,"Amount",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bg5=new A.B(null,null,null,null,null,null,null,null,null,null,"2026-11-01, John Smith, 1850.00, ET-994812\n2026-11-01, Unit 204 Interac, 1650.00, ET-994819",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bhf=new A.B(null,null,null,"Master Utility Type",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bhp=new A.B(null,null,null,"Master Bill Total ($ CAD) *",null,null,null,null,null,null,"420.00",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$ ",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bkd=new A.B(null,null,null,"Interac Reference # (Optional)",null,null,null,null,null,null,"e.g. CA1983921",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bkU=new A.B(null,null,null,"Paste RBC / TD / Scotiabank / BMO / CIBC / Tangerine Statement CSV (Outgoing debits are ignored automatically)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.boN=new A.B(null,null,null,"Canadian Bank Format",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.boZ=new A.B(null,null,null,"Target Unit / Lease",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bpL=new A.B(null,null,null,"Owner Common Area Deduction %",null,null,null,null,null,null,"10.0",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,"%",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bq8=new A.B(null,null,null,"Grace Period (Days)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.brp=new A.B(null,null,null,"Unit Override (Auto-Detect)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bsk=new A.B(null,null,null,"Amount (CAD $)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,"$",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bsX=new A.B(null,null,null,"e-Transfer Message / Memo",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.bsY=new A.B(null,null,null,"Select Unit for Official Rent Receipt",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.btp=new A.B(null,null,null,"Utility Provider (Optional)",null,null,null,null,null,null,"Enbridge Gas / Municipal Water",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.btW=new A.B(null,null,null,"Billing Period (YYYY-MM)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.r,!0,null,null,null,null)
D.cON=new A.bM("ON","Ontario (O. Reg. 394/10)")
D.cPM=new A.bM("BC","BC (RTB Policy 1)")
D.cP9=new A.bM("AB","Alberta RTA")
D.c0r=x([D.cON,D.cPM,D.cP9],A.aZ("a2<+(m,m)>"))
D.ds6=new A.d("ON \u2022 Form N4",null,null,null,null,null,null,null,null,null,null)
D.aL5=new A.T("ON",D.ds6,C.S,null,y.r)
D.dRI=new A.d("BC \u2022 RTB-30",null,null,null,null,null,null,null,null,null,null)
D.aGg=new A.T("BC",D.dRI,C.S,null,y.r)
D.diC=new A.d("AB \u2022 s.29",null,null,null,null,null,null,null,null,null,null)
D.aHg=new A.T("AB",D.diC,C.S,null,y.r)
D.dBF=new A.d("QC \u2022 TAL",null,null,null,null,null,null,null,null,null,null)
D.aHN=new A.T("QC",D.dBF,C.S,null,y.r)
D.dM_=new A.d("MB \u2022 RTB",null,null,null,null,null,null,null,null,null,null)
D.aK1=new A.T("MB",D.dM_,C.S,null,y.r)
D.dct=new A.d("SK \u2022 ORT",null,null,null,null,null,null,null,null,null,null)
D.aGP=new A.T("SK",D.dct,C.S,null,y.r)
D.dvB=new A.d("NS \u2022 Form D",null,null,null,null,null,null,null,null,null,null)
D.aKU=new A.T("NS",D.dvB,C.S,null,y.r)
D.dKJ=new A.d("NB \u2022 RTT",null,null,null,null,null,null,null,null,null,null)
D.aIT=new A.T("NB",D.dKJ,C.S,null,y.r)
D.c3A=x([D.aL5,D.aGg,D.aHg,D.aHN,D.aK1,D.aGP,D.aKU,D.aIT],y.t)
D.ceB=x([3,5,7,10,15],A.aZ("a2<u>"))
D.dB4=new A.d("1-Click Rent Roll Checkoff",null,null,null,null,null,null,null,null,null,null)
D.avr=new A.cJ(0,N.ZA,D.dB4,y._)
D.dR3=new A.d("Bank / Interac e-Transfer CSV Matcher",null,null,null,null,null,null,null,null,null,null)
D.avv=new A.cJ(1,F.Jd,D.dR3,y._)
D.cgR=x([D.avr,D.avv],A.aZ("a2<cJ<u>>"))
D.ci4=x(["Auto","RBC Royal Bank","TD Canada Trust","Scotiabank","BMO Bank of Montreal","CIBC","Tangerine"],y.s)
D.dAw=new A.d("Suite Floor Area (Sq.Ft.)",null,null,null,null,null,null,null,null,null,null)
D.aG4=new A.T("SquareFootage",D.dAw,C.S,null,y.r)
D.dMA=new A.d("Equal Suite Division",null,null,null,null,null,null,null,null,null,null)
D.aJS=new A.T("EqualSplit",D.dMA,C.S,null,y.r)
D.duo=new A.d("Occupant Head-Count (BC/AB)",null,null,null,null,null,null,null,null,null,null)
D.aLy=new A.T("OccupancyCount",D.duo,C.S,null,y.r)
D.dGa=new A.d("50/50 SqFt + Occupants (BC/AB)",null,null,null,null,null,null,null,null,null,null)
D.aKp=new A.T("Hybrid_50_50",D.dGa,C.S,null,y.r)
D.ciQ=x([D.aG4,D.aJS,D.aLy,D.aKp],y.t)
D.ckQ=x([],A.aZ("a2<aU<m,a8>>"))
D.aKI=new A.T("Enbridge Natural Gas",I.aoE,C.S,null,y.r)
D.dJk=new A.d("Municipal Water / Sewer",null,null,null,null,null,null,null,null,null,null)
D.aLj=new A.T("Water / Sewer",D.dJk,C.S,null,y.r)
D.cmQ=x([D.aKI,D.aLj,H.FK,E.SP],y.t)
D.dgR=new A.d("Ledger Entry Description",null,null,null,null,null,null,null,null,null,null)
D.aEb=new A.cP(D.dgR,!1)
D.dqj=new A.d("Charge (+)",null,null,null,null,null,null,null,null,null,null)
D.aEZ=new A.cP(D.dqj,!0)
D.d9P=new A.d("Payment (-)",null,null,null,null,null,null,null,null,null,null)
D.aES=new A.cP(D.d9P,!0)
D.aFg=new A.cP(C.anr,!0)
D.cn_=x([C.Sb,D.aEb,D.aEZ,D.aES,D.aFg],y.K)
D.dMg=new A.d("Select",null,null,null,null,null,null,null,null,null,null)
D.aFh=new A.cP(D.dMg,!1)
D.dsp=new A.d("Property & Unit",null,null,null,null,null,null,null,null,null,null)
D.aFo=new A.cP(D.dsp,!1)
D.dPd=new A.d("Tenant / Status",null,null,null,null,null,null,null,null,null,null)
D.aFf=new A.cP(D.dPd,!1)
D.dNT=new A.d("Lease / Market Rent",null,null,null,null,null,null,null,null,null,null)
D.aEX=new A.cP(D.dNT,!0)
D.dxT=new A.d("Paid Month / YTD",null,null,null,null,null,null,null,null,null,null)
D.aEW=new A.cP(D.dxT,!0)
D.dwi=new A.d("Arrears Balance",null,null,null,null,null,null,null,null,null,null)
D.aEe=new A.cP(D.dwi,!0)
D.dGI=new A.d("Aging Bucket",null,null,null,null,null,null,null,null,null,null)
D.aET=new A.cP(D.dGI,!0)
D.dgL=new A.d("Statutory Notice Action",null,null,null,null,null,null,null,null,null,null)
D.aEi=new A.cP(D.dgL,!1)
D.cpP=x([D.aFh,D.aFo,D.aFf,D.aEX,D.aEW,D.aEe,D.aET,D.aEi],y.K)
D.To=new A.aM(14,6,14,4)
D.Oh=new A.av(!0,C.cf,null,null,null,null,11,C.bB,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dl0=new A.d("EXPORT",null,D.Oh,null,null,null,null,null,null,null,null)
D.cKJ=new A.M(D.To,D.dl0,null)
D.dAq=new A.d("BILLING, RUBS & CRA / LTB",null,D.Oh,null,null,null,null,null,null,null,null)
D.cKN=new A.M(D.To,D.dAq,null)
D.aMZ=new A.aM(14,8,14,4)
D.dlm=new A.d("RECONCILIATION & MATCHING",null,D.Oh,null,null,null,null,null,null,null,null)
D.cLD=new A.M(D.aMZ,D.dlm,null)
D.dJs=new A.d("Automated Monthly Rent Ledger, Recurring Bills & RTA s.109 Receipts",null,null,null,null,null,null,null,null,null,null)
D.aPa=new A.bJ(1,C.at,D.dJs,null)
D.cm5=x([C.YN,C.J,D.aPa],y.p)
D.cQU=new A.cF(C.ao,C.i,C.j,C.l,null,C.m,null,0,D.cm5,null)
D.b9m=new A.y(D.Im,null,C.ah,null,null)
D.djE=new A.d("1-Tap Canadian Interac e-Transfer Auto-Reconciliation",null,null,null,null,null,null,null,null,null,null)
D.aQ2=new A.bJ(1,C.at,D.djE,null)
D.chR=x([D.b9m,C.J,D.aQ2],y.p)
D.cRi=new A.cF(C.ao,C.i,C.j,C.l,null,C.m,null,0,D.chR,null)
D.ddY=new A.d("Batch Rent Roll Posting & Bank / Interac e-Transfer Matcher",null,null,null,null,null,null,null,null,null,null)
D.aPL=new A.bJ(1,C.at,D.ddY,null)
D.cfH=x([D.a_N,C.J,D.aPL],y.p)
D.cRj=new A.cF(C.ao,C.i,C.j,C.l,null,C.m,null,0,D.cfH,null)
D.dJX=new A.d("Canadian Multi-Bank Statement & Interac e-Transfer Batch Studio",null,null,null,null,null,null,null,null,null,null)
D.aPp=new A.bJ(1,C.at,D.dJX,null)
D.c1d=x([F.Yw,C.J,D.aPp],y.p)
D.cS_=new A.cF(C.ao,C.i,C.j,C.l,null,C.m,null,0,D.c1d,null)
D.dKC=new A.d("Connect to CoreApi server to export server PDF statement.",null,null,null,null,null,null,null,null,null,null)
D.cWM=new A.br(D.dKC,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.dgt=new A.d("Copied all Statutory Notices & Certificates of Service to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.cX7=new A.br(D.dgt,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.dpx=new A.d("Please select a valid property before posting RUBS.",null,null,null,null,null,null,null,null,null,null)
D.cXG=new A.br(D.dpx,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.dNr=new A.d("Enter a Master Bill Total greater than $0.00 CAD.",null,null,null,null,null,null,null,null,null,null)
D.cXJ=new A.br(D.dNr,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.d90=new A.d("Tenant Running Ledger Statement copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.cY5=new A.br(D.d90,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.d9e=new A.d("Could not generate statutory notices. Check CoreApi connection.",null,null,null,null,null,null,null,null,null,null)
D.cYu=new A.br(D.d9e,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.dEB=new A.d("Select a property and enter a Master Bill Total (> $0.00) to export PDF.",null,null,null,null,null,null,null,null,null,null)
D.cZ4=new A.br(D.dEB,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.djw=new A.d("Copied Official Canadian Rent Receipts Packet to clipboard!",null,null,null,null,null,null,null,null,null,null)
D.cZf=new A.br(D.djw,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.dyF=new A.d("Select or assign at least one matched unit row to post.",null,null,null,null,null,null,null,null,null,null)
D.cZV=new A.br(D.dyF,null,null,null,null,null,null,null,null,null,null,null,null,C.N,!1,null,null,null,C.k,null)
D.da6=new A.d("Canadian CRA & LTB/RTB Suite",null,null,null,null,null,null,null,null,null,null)
D.dbN=new A.d("Select All",null,null,null,null,null,null,null,null,null,null)
D.ddA=new A.d("Monthly Billing & RTA s.109 Receipts",null,null,null,null,null,null,null,null,null,null)
D.an9=new A.d("Quick Rent Matcher",null,null,null,null,null,null,null,null,null,null)
D.deJ=new A.d("Arrears Only",null,null,null,null,null,null,null,null,null,null)
D.dfc=new A.d("Preview Match",null,null,null,null,null,null,null,null,null,null)
D.dix=new A.d("Load RBC / Interac Sample",null,null,null,null,null,null,null,null,null,null)
D.diW=new A.d("Vacant Units",null,null,null,null,null,null,null,null,null,null)
D.dl1=new A.d("Interac e-Transfer Reconcile",null,null,null,null,null,null,null,null,null,null)
D.doR=new A.d("Running Ledger & Late Fee",null,C.aj,null,null,null,null,null,null,null,null)
D.dpa=new A.d("Upload Bank .CSV",null,null,null,null,null,null,null,null,null,null)
D.dpm=new A.d("Quick Tools:",null,C.dQ,null,null,null,null,null,null,null,null)
D.dq_=new A.d("Record Owner Common-Area Share to CRA Form T776 Line 9220 (Utilities)",null,null,null,null,null,null,null,null,null,null)
D.dr8=new A.d("Monthly Billing & RTA s.109",null,null,null,null,null,null,null,null,null,null)
D.duI=new A.d("Log Payment",null,null,null,null,null,null,null,null,null,null)
D.duV=new A.d("Load Sample e-Transfer CSV",null,null,null,null,null,null,null,null,null,null)
D.dwe=new A.d("Interactive Rent Roll, Arrears Aging & Statutory Notice Generator",null,null,null,null,null,C.a2,null,null,null,null)
D.dwS=new A.d("Reconcile & Post Receipt",null,null,null,null,null,null,null,null,null,null)
D.dx1=new A.d("Canadian Bank CSV Studio",null,null,null,null,null,null,null,null,null,null)
D.dxe=new A.d("Reconcile & Tools \u25be",null,null,null,null,null,null,null,null,null,null)
D.dxQ=new A.d("One-Time Courtesy Waiver",null,null,null,null,null,null,null,null,null,null)
D.dyv=new A.d("Copy All Packets",null,null,null,null,null,null,null,null,null,null)
D.dEl=new A.d("CRA & LTB/RTB Suite",null,null,null,null,null,null,null,null,null,null)
D.dEu=new A.d("Auto-Post Recurring T776 Bills",null,null,null,null,null,null,null,null,null,null)
D.dEJ=new A.d("Export Rent Roll CSV",null,null,null,null,null,null,null,null,null,null)
D.dFv=new A.d("Record Payment Form",null,null,null,null,null,null,null,null,null,null)
D.dGq=new A.d("Post Monthly Rent Charges",null,null,null,null,null,null,null,null,null,null)
D.dHr=new A.d("Copy Rent Receipts",null,null,null,null,null,null,null,null,null,null)
D.dK8=new A.d("Preview Receipt",null,null,null,null,null,null,null,null,null,null)
D.dLu=new A.d("Post Apportioned Utility Charges to Tenant Running Ledgers",null,null,null,null,null,null,null,null,null,null)
D.dN2=new A.d("Copy Tenant Ledger Statement",null,null,null,null,null,null,null,null,null,null)
D.dO2=new A.d("Official Canadian Rent Receipt Generator (Ontario RTA s.109 / CRA Rent Credit)",null,C.az,null,null,null,null,null,null,null,null)
D.dQX=new A.d("Load Sample Interac Email",null,null,null,null,null,null,null,null,null,null)
D.dR2=new A.d("Bank CSV Studio",null,null,null,null,null,null,null,null,null,null)
D.dRO=new A.d("Preview Auto-Match (Dry Run)",null,null,null,null,null,null,null,null,null,null)
D.dSl=new A.d("Aging Buckets:",null,C.bL,null,null,null,null,null,null,null,null)
D.apr=new A.d("RUBS Utility Billing",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["gNWTqGj7fZu0nmgk/51CXywf+7o="]=a.current})($__dart_deferred_initializers__);