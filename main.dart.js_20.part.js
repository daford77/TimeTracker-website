((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Jn(d){return new B.zb(d,null)},
fmj(d){var x
A:{if(0===d){x="/admin/accounts"
break A}if(1===d){x="/admin/users"
break A}if(2===d){x="/admin/userdetails"
break A}if(3===d){x="/admin/qr-codes"
break A}if(4===d){x="/admin/security"
break A}x="/admin"
break A}return x},
fmi(a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0=a3.a,a1=J.ac(a0),a2=A.dm(a1.h(a0,"is_admin"))
if(a2!=null)return a2
n=A.af(a1.h(a0,"role_type_id"))
if(n!=null&&n>=3)return!1
m=A.N(a1.h(a0,"user_role"))
l=C.b.j(m==null?"":m).toLowerCase()
if(l==="tenant"||l==="vendor"||l==="occupant"||l==="applicant"||l==="fieldtech"||l==="viewer")return!1
x=n===1||n===2||l==="admin"||l==="owner"||l==="landlord"||l==="propertymanager"||l==="manager"
k=A.u2(a3)
m=y.s
w=A.a((k==null?"":k).split("."),m)
if(J.ai(w)===3)try{v=C.nY.FS(0,J.l(w,1))
u=C.ac.v(0,C.eY.bk(A.a9(v)))
t=C.A.J(0,u,d)
if(y.P.b(t)){j=J.l(t,"isAdmin")
s=j==null?J.l(t,"IsAdmin"):j
if(!J.D(s,!0)){i=s
i=(i==null?d:J.o(i).toLowerCase())==="true"}else i=!0
if(i)x=!0
i=J.l(t,"role")
if(i==null)i=J.l(t,"roles")
h=i==null?J.l(t,"re_role"):i
r=h==null?J.l(t,"http://schemas.microsoft.com/ws/2008/06/identity/claims/role"):h
q=A.a([],m)
if(typeof r=="string")J.aw(q,r.toLowerCase())
if(y._.b(r))J.eU(q,J.bb(r,new B.aXA(),y.R))
p=q
if(J.ai(p)!==0){o=J.cB(p,new B.aXB())
q=!1
if(!o)if(!J.D(s,!0)){q=s
q=(q==null?d:J.o(q).toLowerCase())!=="true"}if(q)return!1
if(o)x=!0}else{if(!J.D(s,!1)){q=s
q=(q==null?d:J.o(q).toLowerCase())==="false"}else q=!0
if(q)if(!x)return!1}}}catch(g){}q=A.N(a1.h(a0,"sql_user_email"))
f=C.b.j(q==null?"":q).toLowerCase()
if(f.length!==0&&J.bK(a4)){q=J.ap(a4,new B.aXC(f))
e=A.t(q,q.$ti.i("q.E"))
if(e.length!==0){if(!C.c.aw(e,new B.aXD()))return!1
x=!0}}return x},
fFa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=d.a,k=J.ac(l),j=A.dm(k.h(l,"is_admin"))
if(j!=null)return j
r=A.af(k.h(l,"account_id"))
if((r==null?A.af(k.h(l,"sql_account_id")):r)===2)return!0
l=A.N(k.h(l,"user_role"))
q=C.b.j(l==null?"":l).toLowerCase()
if(q==="admin"||q==="superadmin"||q==="systemadmin")return!0
p=A.u2(d)
x=A.a((p==null?"":p).split("."),y.s)
if(J.ai(x)===3)try{w=C.nY.FS(0,J.l(x,1))
v=C.ac.v(0,C.eY.bk(A.a9(w)))
u=C.A.J(0,v,null)
if(y.P.b(u)){o=J.l(u,"isAdmin")
t=o==null?J.l(u,"IsAdmin"):o
if(!J.D(t,!0)){l=t
l=(l==null?null:J.o(l).toLowerCase())==="true"}else l=!0
if(l)return!0
n=J.l(u,"accountId")
s=n==null?J.l(u,"AccountId"):n
l=s
if((l==null?null:J.o(l))==="2")return!0}}catch(m){}return!1},
fUd(d,e){var x,w,v,u=null
if(d.z!=null&&J.bD(d.Q))return new A.eC("Unable to load Accounts",u,d.z,d.gZH(),"Retry",u)
x=y.p
w=A.E(A.a([A.aV(C.dc,u,D.dMR,new B.bTv(d),u)],x),C.m,C.iJ,C.j,0,u)
if(e.length===0){v=d.ay!=null||d.cx.length!==0?"No accounts match the selected filter or search query.":"Create an account to organize portfolios, users, and properties."
v=A.ei("Create Account",C.it,v,new B.bTw(d),u,u,"No Accounts Found")}else v=new A.dT(new B.bTx(e,d),u)
return A.z(A.a([D.avP,new A.P(C.mH,w,u),A.a1(v,1)],x),C.m,C.h,C.j,0,C.l)},
aGF(d,e){return B.fUg(d,e)},
fUg(d,e){var x=0,w=A.j(y.H),v,u,t,s,r,q,p,o,n,m
var $async$aGF=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:n={}
x=3
return A.b(B.ard(d.d,e.a),$async$aGF)
case 3:m=g
if(d.c==null){x=1
break}u=m==null
t=u?null:J.l(m,"planTier")
if(t==null)t=u?null:J.l(m,"PlanTier")
n.a=J.o(t==null?"Pro":t)
t=u?null:J.l(m,"billingStatus")
if(t==null)t=u?null:J.l(m,"BillingStatus")
n.b=J.o(t==null?"Active":t)
t=u?null:J.l(m,"activeSeatsUsed")
if(t==null)t=u?null:J.l(m,"ActiveSeatsUsed")
s=C.d.A(A.ag(t==null?e.e:t))
t=u?null:J.l(m,"seatQuota")
if(t==null)t=u?null:J.l(m,"SeatQuota")
t=C.r.t(C.d.A(A.ag(t==null?5:t)))
r=$.ar()
q=new A.H(new A.as(t,C.R,C.P),r)
t=u?null:J.l(m,"maxProperties")
if(t==null)t=u?null:J.l(m,"MaxProperties")
t=C.r.t(C.d.A(A.ag(t==null?50:t)))
p=new A.H(new A.as(t,C.R,C.P),r)
t=u?null:J.l(m,"maxUnits")
if(t==null)t=u?null:J.l(m,"MaxUnits")
t=C.r.t(C.d.A(A.ag(t==null?250:t)))
o=new A.H(new A.as(t,C.R,C.P),r)
t=u?null:J.l(m,"syncV2Enabled")
if(t==null)t=u?null:J.l(m,"SyncV2Enabled")
n.c=J.D(t==null?!0:t,!0)
t=u?null:J.l(m,"quickBooksAutopilotEnabled")
if(t==null)t=u?null:J.l(m,"QuickBooksAutopilotEnabled")
n.d=J.D(t==null?!0:t,!0)
t=u?null:J.l(m,"canadianTaxSuiteEnabled")
if(t==null)t=u?null:J.l(m,"CanadianTaxSuiteEnabled")
n.e=J.D(t==null?!0:t,!0)
t=u?null:J.l(m,"notes")
if(t==null)u=u?null:J.l(m,"Notes")
else u=t
u=J.o(u==null?"":u)
t=d.c
t.toString
x=4
return A.b(A.aN(null,null,!0,null,new B.bUy(n,q,s,e,new B.bUw(n,q,p,o),p,o,new A.H(new A.as(u,C.R,C.P),r),d),t,null,!0,!0,y.y),$async$aGF)
case 4:if(g===!0&&d.c!=null)d.c.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c("Updated "+A.k(e.b)+" to "+n.a+" plan.",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$aGF,w)},
ag0(d){return B.fUh(d)},
fUh(d){var x=0,w=A.j(y.H),v,u,t,s,r,q,p
var $async$ag0=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:q={}
p=$.df()
x=!p.r?3:4
break
case 3:u=d.c
u.toString
x=5
return A.b(A.Ad(u,"Verify your own email address first before sending team or co-owner invitations."),$async$ag0)
case 5:if(!f||d.c==null){x=1
break}case 4:t=p.b
u=d.c
u.toString
x=6
return A.b(A.kj(u,"Add Team Members & Co-Owners",p.gb3Q(),"Team Seats Used: "+t.f+" / "+t.e+" ("+t.b+" Plan)","Invite co-owners, property managers, bookkeepers, or field crew with role-scoped access. External Tenant QR portals and Vendor Magic Links never consume seats."),$async$ag0)
case 6:if(!f||d.c==null){x=1
break}u=$.ar()
q.a="PropertyManager"
s=d.ay
if(s==null){r=A.aE(d.Q,y.D)
s=r==null?null:r.a}q.b=!1
q.c=null
r=d.c
r.toString
x=7
return A.b(A.aN(null,null,!0,null,new B.bUI(q,new A.H(C.M,u),s,d),r,null,!0,!0,y.H),$async$ag0)
case 7:case 1:return A.h(v,w)}})
return A.i($async$ag0,w)},
fUi(d){return new B.bUJ(d)},
fUf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null
if(d.z!=null&&J.bD(d.as))return new A.eC("Unable to load Users",k,d.z,d.gZH(),"Retry",k)
x=y.p
w=A.a([new A.P(C.mH,A.a6(C.fF,A.a([A.bh(C.vN,k,D.dI2,B.fUi(d),k),A.aV(C.Lo,k,D.dBL,new B.bUc(d),k)],x),C.W,8,10),k)],x)
if(J.bK(d.ax)){v=A.a_(12)
u=d.c
u.toString
u=A.r(u).ax
t=u.to
if(t==null){t=u.L
u=t==null?u.k3:t}else u=t
t=A.a([A.c("Team Invitations ("+J.ai(d.ax)+")",k,k,k,k,C.to,k,k,k),C.aa],x)
for(s=J.an(d.ax);s.u();){r=s.gF(s)
q=r.w
p=q==="accepted"
o=A.R(p?C.qS:C.Ak,k,k,19)
n=A.c(r.b+" \u2022 "+r.c,k,k,k,k,k,k,k,k)
m=r.f
m=m!=null?" \u2022 "+m:""
m=A.c("Status: "+q.toUpperCase()+m,k,k,k,k,C.aqr,k,k,k)
q=A.a([],x)
if(r.y.length!==0)q.push(A.au(k,k,k,C.a0n,k,k,new B.bUd(d,r),k,k,k,"Copy invitation link",k))
if(!p){p=A.au(k,k,k,C.r8,k,k,new B.bUe(d,r),k,k,k,"Resend invitation email (7d)",k)
l=d.c
l.toString
C.c.q(q,A.a([p,A.au(k,k,k,A.R(C.AF,A.r(l).ax.fy,k,18),k,k,new B.bUf(d,r),k,k,k,"Revoke invite & free seat quota",k)],x))}t.push(new A.c2(o,n,m,new A.nl(C.N,4,0,C.W,q,k),k,!0,k,k,k,k,C.X,!0,k,k,k,!1,k,k,k,!1,k,k,k,k,k,k,k,k,!0,k,k))}w.push(new A.P(C.Iw,A.av(new A.P(C.ao,A.z(t,C.u,C.h,C.j,0,C.l),k),k,k,0,k,k,new A.cG(v,new A.bv(u,1,C.ag,-1))),k))}if(e.length===0){x=d.ay!=null||d.cx.length!==0?"No login users match the selected account filter or search query.":"Add a login user to grant portfolio and property management access."
x=A.ei("Create User",C.jA,x,new B.bUg(d),k,k,"No Users Found")}else x=new A.dT(new B.bUh(e,d),k)
w.push(A.a1(x,1))
return A.z(w,C.m,C.h,C.j,0,C.l)},
fUe(d,e){var x,w,v,u=null
if(d.z!=null&&J.bD(d.at))return new A.eC("Unable to load User Details",u,d.z,d.gZH(),"Retry",u)
x=y.p
w=A.E(A.a([A.aV(D.a1S,u,D.e2I,new B.bTQ(d),u)],x),C.m,C.iJ,C.j,0,u)
if(e.length===0){v=d.ay!=null||d.ch!=null||d.cx.length!==0?"No user details match the selected account, role, or search query.":"Create user details for owners, managers, tenants, and vendors."
v=A.ei("Create User Detail",C.mV,v,new B.bTR(d),u,u,"No Contacts or Role Profiles Found")}else v=new A.dT(new B.bTS(e,d),u)
return A.z(A.a([new A.P(C.mH,w,u),A.a1(v,1)],x),C.m,C.h,C.j,0,C.l)},
zb:function zb(d,e){this.c=d
this.a=e},
aXA:function aXA(){},
aXB:function aXB(){},
aXC:function aXC(d){this.a=d},
aXD:function aXD(){},
ag_:function ag_(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.f=_.e=$
_.r=!0
_.y=_.x=_.w=!1
_.z=null
_.Q=e
_.as=f
_.at=g
_.ax=h
_.ch=_.ay=null
_.CW=i
_.cx=""
_.dx=_.db=_.cy=25
_.eD$=j
_.c3$=k
_.c=_.a=null},
bSa:function bSa(){},
bS5:function bS5(d){this.a=d},
bS6:function bS6(d){this.a=d},
bS7:function bS7(d){this.a=d},
bS8:function bS8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bS9:function bS9(d,e){this.a=d
this.b=e},
bS4:function bS4(d,e,f){this.a=d
this.b=e
this.c=f},
bSv:function bSv(d,e){this.a=d
this.b=e},
bSu:function bSu(d){this.a=d},
bSt:function bSt(d){this.a=d},
bRN:function bRN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRM:function bRM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSs:function bSs(d,e,f){this.a=d
this.b=e
this.c=f},
bSr:function bSr(d,e){this.a=d
this.b=e},
bSp:function bSp(d){this.a=d},
bSq:function bSq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bSm:function bSm(d,e){this.a=d
this.b=e},
bSl:function bSl(d,e){this.a=d
this.b=e},
bSn:function bSn(d){this.a=d},
bSo:function bSo(d){this.a=d},
bSk:function bSk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bSj:function bSj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bSi:function bSi(d,e){this.a=d
this.b=e},
bSf:function bSf(d,e){this.a=d
this.b=e},
bSd:function bSd(d){this.a=d},
bSe:function bSe(){},
bSg:function bSg(d,e){this.a=d
this.b=e},
bSh:function bSh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bSb:function bSb(d){this.a=d},
bSc:function bSc(d){this.a=d},
bS1:function bS1(d,e){this.a=d
this.b=e},
bS3:function bS3(d,e,f){this.a=d
this.b=e
this.c=f},
bS2:function bS2(d,e){this.a=d
this.b=e},
bT_:function bT_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSZ:function bSZ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSY:function bSY(d,e){this.a=d
this.b=e},
bSV:function bSV(d,e){this.a=d
this.b=e},
bSP:function bSP(d){this.a=d},
bSR:function bSR(){},
bSS:function bSS(d){this.a=d},
bST:function bST(d,e){this.a=d
this.b=e},
bSQ:function bSQ(d,e){this.a=d
this.b=e},
bSU:function bSU(){},
bSW:function bSW(d,e){this.a=d
this.b=e},
bSX:function bSX(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bSN:function bSN(d){this.a=d},
bSO:function bSO(d){this.a=d},
bSM:function bSM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bSL:function bSL(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bSK:function bSK(d,e){this.a=d
this.b=e},
bSH:function bSH(d,e){this.a=d
this.b=e},
bSy:function bSy(d){this.a=d},
bSB:function bSB(d,e){this.a=d
this.b=e},
bSC:function bSC(d,e){this.a=d
this.b=e},
bSD:function bSD(){},
bSE:function bSE(d){this.a=d},
bSF:function bSF(d,e){this.a=d
this.b=e},
bSA:function bSA(d,e){this.a=d
this.b=e},
bSG:function bSG(d,e){this.a=d
this.b=e},
bSz:function bSz(d,e){this.a=d
this.b=e},
bSI:function bSI(d,e){this.a=d
this.b=e},
bSJ:function bSJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bSw:function bSw(d){this.a=d},
bSx:function bSx(d){this.a=d},
bRT:function bRT(d){this.a=d},
bRS:function bRS(d){this.a=d},
bRU:function bRU(d){this.a=d},
bRR:function bRR(d,e){this.a=d
this.b=e},
bRV:function bRV(d){this.a=d},
bRW:function bRW(d){this.a=d},
bRQ:function bRQ(d,e){this.a=d
this.b=e},
bRX:function bRX(d){this.a=d},
bRP:function bRP(d,e){this.a=d
this.b=e},
bRY:function bRY(d){this.a=d},
bRO:function bRO(d){this.a=d},
bT1:function bT1(d){this.a=d},
bT2:function bT2(d){this.a=d},
bT3:function bT3(d){this.a=d},
bT4:function bT4(d){this.a=d},
bT5:function bT5(d){this.a=d},
bT6:function bT6(d){this.a=d},
bT7:function bT7(d){this.a=d},
bT0:function bT0(d){this.a=d},
bT8:function bT8(d,e){this.a=d
this.b=e},
bS0:function bS0(d,e){this.a=d
this.b=e},
bS_:function bS_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bRZ:function bRZ(d,e){this.a=d
this.b=e},
bTv:function bTv(d){this.a=d},
bTw:function bTw(d){this.a=d},
bTx:function bTx(d,e){this.a=d
this.b=e},
bTt:function bTt(d,e){this.a=d
this.b=e},
bTc:function bTc(d){this.a=d},
bTk:function bTk(d,e){this.a=d
this.b=e},
bT9:function bT9(d,e){this.a=d
this.b=e},
bTd:function bTd(d,e){this.a=d
this.b=e},
bTl:function bTl(d,e){this.a=d
this.b=e},
bTa:function bTa(d,e){this.a=d
this.b=e},
bTm:function bTm(d,e){this.a=d
this.b=e},
bTn:function bTn(d,e){this.a=d
this.b=e},
bTo:function bTo(d,e){this.a=d
this.b=e},
bTp:function bTp(d,e){this.a=d
this.b=e},
bTq:function bTq(d,e){this.a=d
this.b=e},
bTr:function bTr(d,e){this.a=d
this.b=e},
bTs:function bTs(d,e){this.a=d
this.b=e},
bTe:function bTe(d,e){this.a=d
this.b=e},
bTf:function bTf(d,e){this.a=d
this.b=e},
bTg:function bTg(d,e){this.a=d
this.b=e},
bTh:function bTh(d,e){this.a=d
this.b=e},
bTi:function bTi(d,e){this.a=d
this.b=e},
bTj:function bTj(d,e){this.a=d
this.b=e},
bTu:function bTu(d){this.a=d},
bTb:function bTb(d){this.a=d},
bUw:function bUw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUx:function bUx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bUy:function bUy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bUv:function bUv(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bUn:function bUn(d,e){this.a=d
this.b=e},
bUo:function bUo(d,e){this.a=d
this.b=e},
bUm:function bUm(d,e){this.a=d
this.b=e},
bUp:function bUp(d){this.a=d},
bUl:function bUl(){},
bUq:function bUq(d,e){this.a=d
this.b=e},
bUk:function bUk(d,e){this.a=d
this.b=e},
bUr:function bUr(d,e){this.a=d
this.b=e},
bUj:function bUj(d,e){this.a=d
this.b=e},
bUs:function bUs(d,e){this.a=d
this.b=e},
bUi:function bUi(d,e){this.a=d
this.b=e},
bUt:function bUt(d){this.a=d},
bUu:function bUu(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bUJ:function bUJ(d){this.a=d},
bUI:function bUI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUH:function bUH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bUE:function bUE(d,e){this.a=d
this.b=e},
bUD:function bUD(d,e){this.a=d
this.b=e},
bUF:function bUF(d){this.a=d},
bUG:function bUG(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bUz:function bUz(d){this.a=d},
bUA:function bUA(d){this.a=d},
bUB:function bUB(d){this.a=d},
bUC:function bUC(d,e){this.a=d
this.b=e},
bUc:function bUc(d){this.a=d},
bUd:function bUd(d,e){this.a=d
this.b=e},
bUe:function bUe(d,e){this.a=d
this.b=e},
bUf:function bUf(d,e){this.a=d
this.b=e},
bUg:function bUg(d){this.a=d},
bUh:function bUh(d,e){this.a=d
this.b=e},
bUa:function bUa(d,e){this.a=d
this.b=e},
bTW:function bTW(d){this.a=d},
bTX:function bTX(d){this.a=d},
bU1:function bU1(d,e,f){this.a=d
this.b=e
this.c=f},
bTT:function bTT(d,e,f){this.a=d
this.b=e
this.c=f},
bU2:function bU2(d,e,f){this.a=d
this.b=e
this.c=f},
bTU:function bTU(d,e,f){this.a=d
this.b=e
this.c=f},
bU3:function bU3(d,e){this.a=d
this.b=e},
bU4:function bU4(d,e){this.a=d
this.b=e},
bU5:function bU5(d,e){this.a=d
this.b=e},
bU6:function bU6(d,e){this.a=d
this.b=e},
bU7:function bU7(d,e){this.a=d
this.b=e},
bU8:function bU8(d,e){this.a=d
this.b=e},
bU9:function bU9(d,e){this.a=d
this.b=e},
bTY:function bTY(d,e){this.a=d
this.b=e},
bTZ:function bTZ(d,e){this.a=d
this.b=e},
bU_:function bU_(d,e){this.a=d
this.b=e},
bU0:function bU0(d,e){this.a=d
this.b=e},
bUb:function bUb(d){this.a=d},
bTV:function bTV(d){this.a=d},
bTQ:function bTQ(d){this.a=d},
bTR:function bTR(d){this.a=d},
bTS:function bTS(d,e){this.a=d
this.b=e},
bTO:function bTO(d,e){this.a=d
this.b=e},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTy:function bTy(d,e){this.a=d
this.b=e},
bTB:function bTB(d,e){this.a=d
this.b=e},
bTz:function bTz(d,e){this.a=d
this.b=e},
bTC:function bTC(d,e){this.a=d
this.b=e},
bTG:function bTG(d,e){this.a=d
this.b=e},
bTH:function bTH(d,e){this.a=d
this.b=e},
bTI:function bTI(d,e){this.a=d
this.b=e},
bTJ:function bTJ(d,e){this.a=d
this.b=e},
bTK:function bTK(d,e){this.a=d
this.b=e},
bTL:function bTL(d,e){this.a=d
this.b=e},
bTM:function bTM(d,e){this.a=d
this.b=e},
bTN:function bTN(d,e){this.a=d
this.b=e},
bTD:function bTD(d,e){this.a=d
this.b=e},
bTE:function bTE(d,e){this.a=d
this.b=e},
bTP:function bTP(d){this.a=d},
bTA:function bTA(d){this.a=d},
ap6:function ap6(){},
WQ:function WQ(d){this.a=d},
afZ:function afZ(){this.c=this.a=this.d=null},
bRK:function bRK(d,e){this.a=d
this.b=e},
bRL:function bRL(d){this.a=d},
ard(d,e){return B.fFc(d,e)},
fFc(d,e){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$ard=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
q=""+e
x=7
return A.b(new A.aq().a7(0,"/api/v1/accounts/"+q+"/license"),$async$ard)
case 7:s=g
x=s.b===404?8:9
break
case 8:x=10
return A.b(new A.aq().a7(0,"/api/Accounts/"+q+"/license"),$async$ard)
case 10:s=g
case 9:if(s.b===200){q=s
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=s
r=C.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.f.b(r)){q=A.aY(r,y.R,y.z)
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$ard,w)},
arf(d,e,f){return B.fFh(d,e,f)},
fFh(d,e,f){var x=0,w=A.j(y.h),v,u=2,t=[],s,r,q,p,o
var $async$arf=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
q=""+e
x=7
return A.b(new A.aq().a4("/api/v1/accounts/"+q+"/license",f),$async$arf)
case 7:s=h
x=s.b===404?8:9
break
case 8:x=10
return A.b(new A.aq().a4("/api/Accounts/"+q+"/license",f),$async$arf)
case 10:s=h
case 9:if(s.b===200){q=s
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=s
r=C.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.f.b(r)){q=A.aY(r,y.R,y.z)
v=q
x=1
break}}u=2
x=6
break
case 4:u=3
o=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$arf,w)}},D,E,G,F
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[9],B)
D=c[25]
E=c[27]
G=c[21]
F=c[26]
B.zb.prototype={
a0(){var x=A.a([],y.i),w=A.a([],y.A),v=A.a([],y.l),u=A.a([],y.W)
return new B.ag_(new A.PE(new A.aq()),x,w,v,u,new A.H(C.M,$.ar()),null,null)}}
B.ag_.prototype={
a9(){var x,w,v=this
v.ac()
x=A.AE(null,C.r.am(v.a.c,0,4),5,v)
w=v.gaW4()
x.ao(0,w)
v.e!==$&&A.bV()
v.e=x
x=A.AE(null,v.a.c===4?1:0,2,v)
x.ao(0,w)
v.f!==$&&A.bV()
v.f=x
v.kJ()},
b1(d){var x,w,v,u,t=this
y.L.a(d)
t.be(d)
x=C.r.am(t.a.c,0,4)
w=d.c
if(w!==t.a.c){v=t.e
v===$&&A.n()
v=v.d!==x}else v=!1
if(v){v=t.e
v===$&&A.n()
v.mQ(x)}v=t.a.c
u=v===4?1:0
if(w!==v){w=t.f
w===$&&A.n()
w=w.d!==u}else w=!1
if(w){w=t.f
w===$&&A.n()
w.mQ(u)}},
bSy(){if(this.c!=null)this.l(new B.bSa())},
B(){var x,w=this,v=w.CW
v.K$=$.ar()
v.I$=0
v=w.e
v===$&&A.n()
x=w.gaW4()
v.a6(0,x)
v.B()
v=w.f
v===$&&A.n()
v.a6(0,x)
v.B()
w.bog()},
kJ(){var x=0,w=A.j(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$kJ=A.e(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new B.bS5(s))
u=4
x=7
return A.b(A.aK(),$async$kJ)
case 7:r=e
k=y.C
j=y.J
q=B.fmi(k.a(r),j.a(D.abl))
p=B.fFa(r)
if(!q&&!p){if(s.c!=null)s.l(new B.bS6(s))
x=1
break}if(!p){if(s.c!=null)s.l(new B.bS7(s))
x=1
break}i=s.d
x=8
return A.b(A.d4(A.a([i.abu(),i.acM(s.ay),i.acL(s.ay,s.ch),new A.iP(new A.aq()).aqm(s.ay)],y.T),y.Q),$async$kJ)
case 8:o=e
if(s.c!=null){n=j.a(J.l(o,2))
m=p||B.fmi(k.a(r),j.a(n))
s.l(new B.bS8(s,m,p,o,n))}u=2
x=6
break
case 4:u=3
g=t.pop()
l=A.aa(g)
if(s.c!=null)s.l(new B.bS9(s,l))
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$kJ,w)},
aht(d,e,f,g,h){var x,w,v,u=this
if(e!=null){x=A.bmP(e)
w=x!=null&&x.d6()}else w=!1
if(w)A.T(e,!1).M(null,y.X)
if(d!=null){u.l(new B.bS4(u,f,g))
u.kJ()
w=u.e
w===$&&A.n()
w.mQ(C.r.am(d,0,4))
return}if(h.length!==0){if(f!=null&&f>0&&!C.b.m(h,"accountId="))v=h+(C.b.m(h,"?")?"&":"?")+"accountId="+A.k(f)
else v=h
w=u.c
w.toString
A.al(w).U(0,v,null)}},
ahs(d,e,f){return this.aht(d,null,e,null,f)},
ja(d,e){return this.aht(null,null,d,null,e)},
aUy(d,e,f,g){return this.aht(d,null,e,f,g)},
aRs(d){var x,w
if(d==null)return null
for(x=J.an(this.Q);x.u();){w=x.gF(x)
if(w.a===d)return w}return null},
bNv(d){var x=d.toLowerCase()
if(C.b.m(x,"propert"))return C.dk
if(C.b.m(x,"building"))return C.jb
if(C.b.m(x,"unit"))return C.cZ
if(C.b.m(x,"tenant"))return C.jA
if(C.b.m(x,"lease")||C.b.m(x,"occupanc"))return C.kG
if(C.b.m(x,"portfolio"))return C.AS
if(C.b.m(x,"room"))return C.oz
if(C.b.m(x,"appliance"))return C.dQ
if(C.b.m(x,"fixture"))return C.mM
if(C.b.m(x,"work order"))return C.cz
if(C.b.m(x,"maintenance"))return C.f2
if(C.b.m(x,"time log"))return C.dX
if(C.b.m(x,"expense"))return C.dR
if(C.b.m(x,"mileage"))return C.a_h
if(C.b.m(x,"vehicle"))return C.fs
if(C.b.m(x,"pet"))return C.kI
if(C.b.m(x,"application"))return C.is
if(C.b.m(x,"user")&&C.b.m(x,"login"))return D.K1
if(C.b.m(x,"contact")||C.b.m(x,"detail"))return C.mV
return D.b_U},
avp(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o=null
y.b.a(i)
x=this.c
x.toString
w=A.r(x).ax
v=d>0
if(g&&v){x=w.id
u=x==null?w.fy:x}else if(v){if(e){x=w.cy
if(x==null){x=w.CW
if(x==null)x=w.y}}else{x=w.Q
if(x==null)x=w.y}u=x}else{x=w.RG
x=(x==null?w.k2:x).E(0.6)
u=x}if(g&&v){x=w.k1
t=x==null?w.go:x}else if(v){if(e){x=w.db
if(x==null){x=w.cx
if(x==null)x=w.z}}else{x=w.as
if(x==null)x=w.z}t=x}else{x=w.rx
if(x==null)x=w.k3
t=x}x=A.a_(12)
if(v)s=t.E(0.35)
else{s=w.to
if(s==null){s=w.L
if(s==null)s=w.k3}}s=A.aW(s,1)
r=A.R(f,t,o,14)
q=y.p
r=A.a([r,C.b9,A.c(h+": "+d,o,o,o,o,A.K(o,o,t,o,o,o,o,o,o,o,o,12,o,o,v?C.a4:C.bc,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],q)
C.c.q(r,A.a([C.b9,A.R(C.vm,t.E(0.75),o,11)],q))
p=A.a7(o,A.E(r,C.m,C.h,C.J,0,o),C.C,o,o,new A.ab(u,o,s,x,o,o,C.F),o,o,o,o,C.ee,o,o,o)
return A.hX(A.c3(!1,A.a_(12),!0,p,o,!0,o,o,o,o,o,o,o,o,o,o,o,i,o,o,o,o,o,o,o),o,"Jump to "+h,o,o)},
r7(d,e,f,g,h){return this.avp(d,e,f,!1,g,h)},
bvb(d,e,f,g,h){return this.avp(d,!1,e,f,g,h)},
mB(d,e,f,g){return this.avp(d,!1,e,!1,f,g)},
zV(d){return this.c2N(y.O.a(d))},
c2N(d){var x=0,w=A.j(y.H),v=this,u
var $async$zV=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.aN(null,null,!0,null,new B.bSv(v,d),u,null,!0,!0,y.H),$async$zV)
case 2:return A.h(null,w)}})
return A.i($async$zV,w)},
aNZ(d,e){var x,w,v,u,t,s,r,q=null,p=this.c
p.toString
x=A.r(p).ax
p=x.to
if(p==null){p=x.L
if(p==null)p=x.k3}p=A.aW(p,1)
w=A.a_(8)
v=x.RG
if(v==null)v=x.k2
u=x.k3
t=y.p
v=A.a([A.a7(q,A.E(A.a([A.c("Linked Record Type (Click to View)",q,q,q,q,A.K(q,q,u,q,q,q,q,q,q,q,q,13,q,q,C.K,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),A.c("Count ("+d.r+" total)",q,q,q,q,A.K(q,q,u,q,q,q,q,q,q,q,q,13,q,q,C.K,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],t),C.m,C.aS,C.j,0,q),C.C,q,q,new A.ab(v,q,q,D.awB,q,q,C.F),q,q,q,q,C.cJ,q,q,q),C.bp],t)
for(u=d.x,s=0;s<u.length;++s){r=A.a([],t)
if(s>0)r.push(C.bp)
r.push(new A.dT(new B.bRN(this,d,s,e),q))
C.c.q(v,r)}return A.a7(q,A.z(v,C.m,C.h,C.J,0,C.l),C.C,q,q,new A.ab(q,q,p,w,q,q,C.F),q,q,q,q,q,q,q,q)},
SR(d){return this.c2t(y.O.a(d))},
c2t(d){var x=0,w=A.j(y.y),v,u=this,t,s
var $async$SR=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s={}
s.a=!1
t=u.c
t.toString
x=3
return A.b(A.aN(null,null,!1,null,new B.bSs(s,u,d),t,null,!0,!0,y.y),$async$SR)
case 3:v=f===!0
x=1
break
case 1:return A.h(v,w)}})
return A.i($async$SR,w)},
avr(d,e){var x,w,v,u,t,s=null,r=A.r(d).ax,q=r.id
if(q==null)q=r.fy
x=A.a_(8)
w=A.aW(r.fy.E(0.45),1)
v=r.k1
u=v==null
t=A.R(C.i0,u?r.go:v,s,18)
return A.a7(s,A.E(A.a([t,C.O,A.a1(A.c(e,s,s,s,s,A.K(s,s,u?r.go:v,s,s,s,s,s,s,s,s,12.5,s,s,C.a4,s,s,!0,s,s,s,s,s,s,s,s),s,s,s),1)],y.p),C.u,C.h,C.j,0,s),C.C,s,s,new A.ab(q,s,w,x,s,s,C.F),s,s,s,C.bM,C.b0,s,s,1/0)},
SD(d){return this.c1g(d)},
aZQ(){return this.SD(null)},
c1g(d){var x=0,w=A.j(y.H),v=this,u,t,s,r,q
var $async$SD=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s={}
r=d==null
q=r?null:d.b
if(q==null)q=""
u=$.ar()
r=r?null:d.c
if(r==null)r=""
s.a=s.b=!1
s.c=null
t=v.c
t.toString
x=4
return A.b(A.aN(null,null,!1,null,new B.bSk(s,v,d,new A.cy(null,y.w),new A.H(new A.as(q,C.R,C.P),u),new A.H(new A.as(r,C.R,C.P),u)),t,null,!0,!0,y.y),$async$SD)
case 4:x=f===!0?2:3
break
case 2:x=5
return A.b(v.kJ(),$async$SD)
case 5:case 3:return A.h(null,w)}})
return A.i($async$SD,w)},
Pn(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$Pn=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=d.b
if(p==null)p="Account #"+d.a
x=3
return A.b(u.SR(new B.bS1(u,d)),$async$Pn)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.d.anW(d.a),$async$Pn)
case 4:t=f
s=u.c
if(s==null){x=1
break}r=y.q
x=t.a?5:7
break
case 5:s.G(r).f.N(A.aL(null,null,null,null,null,C.k,null,A.c('Account "'+p+'" deleted successfully.',null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.kJ(),$async$Pn)
case 8:x=6
break
case 7:s=s.G(r).f
r=u.c
r.toString
r=A.r(r)
q=t.b
if(q==null)q="Unknown error"
s.N(A.aL(null,null,null,r.ax.fy,null,C.k,null,A.c('Failed to delete "'+p+'": '+q,null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
case 6:case 1:return A.h(v,w)}})
return A.i($async$Pn,w)},
Po(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$Po=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:x=3
return A.b(u.SR(new B.bS3(u,d,u.aRs(d.c))),$async$Po)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.d.ao5(d.a),$async$Po)
case 4:t=f
s=u.c
if(s==null){x=1
break}r=y.q
q=d.b
x=t.a?5:7
break
case 5:s.G(r).f.N(A.aL(null,null,null,null,null,C.k,null,A.c('User "'+q+'" deleted successfully.',null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.kJ(),$async$Po)
case 8:x=6
break
case 7:s=s.G(r).f
r=u.c
r.toString
r=A.r(r)
p=t.b
if(p==null)p="Unknown error"
s.N(A.aL(null,null,null,r.ax.fy,null,C.k,null,A.c('Failed to delete user "'+q+'": '+p,null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
case 6:case 1:return A.h(v,w)}})
return A.i($async$Po,w)},
Pp(d){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$Pp=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:p=C.b.j(d.b+" "+d.c)
if(p.length===0)p="Contact #"+d.a
x=3
return A.b(u.SR(new B.bS2(u,d)),$async$Pp)
case 3:if(!f||u.c==null){x=1
break}x=4
return A.b(u.d.ao4(d.a),$async$Pp)
case 4:t=f
s=u.c
if(s==null){x=1
break}r=y.q
x=t.a?5:7
break
case 5:s.G(r).f.N(A.aL(null,null,null,null,null,C.k,null,A.c('"'+p+'" deleted successfully.',null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
x=8
return A.b(u.kJ(),$async$Pp)
case 8:x=6
break
case 7:s=s.G(r).f
r=u.c
r.toString
r=A.r(r)
q=t.b
if(q==null)q="Unknown error"
s.N(A.aL(null,null,null,r.ax.fy,null,C.k,null,A.c('Failed to delete "'+p+'": '+q,null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
case 6:case 1:return A.h(v,w)}})
return A.i($async$Pp,w)},
T4(d){return this.c3P(d)},
b_6(){return this.T4(null)},
c3P(d){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p,o
var $async$T4=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:q={}
p=d==null
o=p?null:d.b
if(o==null)o=""
u=$.ar()
t=p?null:d.e
if(t==null)t=""
if(p)s=null
else{s=d.f
s=s==null?null:C.r.t(s)}if(s==null)s=""
r=p?null:d.c
if(r==null){p=A.aE(v.Q,y.D)
r=p==null?null:p.a}q.a=r
q.b=q.c=!1
q.d=null
p=v.c
p.toString
x=4
return A.b(A.aN(null,null,!1,null,new B.bT_(q,v,d,new A.cy(null,y.w),new A.H(new A.as(o,C.R,C.P),u),new A.H(new A.as(s,C.R,C.P),u),new A.H(new A.as(t,C.R,C.P),u)),p,null,!0,!0,y.y),$async$T4)
case 4:x=f===!0?2:3
break
case 2:x=5
return A.b(v.kJ(),$async$T4)
case 5:case 3:return A.h(null,w)}})
return A.i($async$T4,w)},
T3(d){return this.c3O(d)},
b_5(){return this.T3(null)},
c3O(d){var x=0,w=A.j(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k
var $async$T3=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:m={}
l=d==null
k=l?null:d.b
if(k==null)k=""
u=$.ar()
t=l?null:d.c
if(t==null)t=""
s=l?null:d.d
if(s==null)s=""
r=l?null:d.e
if(r==null)r=""
q=l?null:d.f
if(q==null)q=""
p=l?null:d.r
if(p==null){o=A.aE(v.Q,y.D)
p=o==null?null:o.a}m.a=p
n=l?null:d.x
if(n==null)n=1
m.b=n
if(!D.OO.aD(0,n))m.b=1
m.c=m.d=!1
m.e=null
l=v.c
l.toString
x=4
return A.b(A.aN(null,null,!1,null,new B.bSM(m,v,d,new A.cy(null,y.w),new A.H(new A.as(k,C.R,C.P),u),new A.H(new A.as(t,C.R,C.P),u),new A.H(new A.as(s,C.R,C.P),u),new A.H(new A.as(r,C.R,C.P),u),new A.H(new A.as(q,C.R,C.P),u)),l,null,!0,!0,y.y),$async$T3)
case 4:x=f===!0?2:3
break
case 2:x=5
return A.b(v.kJ(),$async$T3)
case 5:case 3:return A.h(null,w)}})
return A.i($async$T3,w)},
bwJ(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=A.r(d).ax,k=n.e
k===$&&A.n()
x=k.d
if(x>2)return C.aT
k=l.p3
if(k==null)k=l.k2
if(x===0)w="Search accounts..."
else w=x===1?"Search users, email, or account...":"Search contacts, email, phone, or role..."
w=A.aU(A.a2(m,C.v,!1,m,!0,C.k,m,A.a3(),n.CW,m,m,m,m,m,2,A.bk(m,C.q,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,w,!0,!0,!1,m,C.a_N,m,m,m,m,m,m,n.cx.length!==0?A.au(m,m,m,D.b6M,m,m,new B.bRT(n),m,m,m,"Clear search",m):m,m,m,m,m,m),C.n,!0,m,!0,m,!1,m,C.D,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,new B.bRU(n),m,m,m,!1,m,m,!1,m,!0,m,C.x,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.p,m,C.E,m,m,m,m),m,280)
v=n.ay
u=y.a
t=J.cB(n.Q,new B.bRV(n))?n.ay:m
s=A.a([D.aO3],y.Y)
for(r=J.an(n.Q),q=y.n;r.u();){p=r.gF(r)
o=p.a
p=p.b
s.push(new A.V(o,A.c(p==null?"Account #"+o:p,m,C.a1,m,m,m,m,m,m),C.S,m,q))}r=y.t
v=A.a([w,A.aU(A.aT(D.bzh,t,!0,!0,s,new A.cd("acc-"+A.k(v),u),new B.bRW(n),m,r),m,240)],y.p)
if(x===2){w=n.ch
v.push(A.aU(A.aT(D.btt,w,!0,!0,D.bBB,new A.cd("role-"+A.k(w),u),new B.bRX(n),m,r),m,210))}if(n.ay!=null||n.ch!=null||n.cx.length!==0)v.push(A.bO(D.bcT,D.dJe,new B.bRY(n),m))
return A.fe(!1,C.b1,!0,m,new A.P(C.hD,A.a6(C.N,v,C.Y,10,12),m),C.C,k,0,m,m,m,m,m,C.ct)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null
if(!g.r&&!g.w){x=A.r(d).ax
w=x.fy
v=A.R(C.Ab,w,f,52)
u=A.r(d).ok.r
w=A.c("Access Denied",f,f,f,f,u==null?f:u.d0(w,C.K),f,f,f)
u=x.rx
return A.cL(C.ax,f,A.du(new A.aQ(C.dD,A.av(new A.P(C.aJ,A.z(A.a([v,C.H,w,C.Q,A.c("You do not have administrator permissions to access the Accounts, Users, and PIPEDA Governance console.",f,f,f,f,A.K(f,f,u==null?x.k3:u,f,f,f,f,f,f,f,f,f,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),C.bh,f,f),C.Z,A.aV(C.Me,f,D.e1W,new B.bT1(d),f)],y.p),C.m,C.h,C.J,0,C.l),f),f,f,f,f,C.aJ,f),f),f,f),f,f,f,C.mO,!1,C.ax,f,f,"Administration")}t=g.cx.toLowerCase()
w=g.ay
v=g.Q
w=w==null?v:J.ap(v,new B.bT2(g))
w=J.ap(w,new B.bT3(t))
s=A.t(w,w.$ti.i("q.E"))
w=J.ap(g.as,new B.bT4(t))
r=A.t(w,w.$ti.i("q.E"))
w=J.ap(g.at,new B.bT5(t))
q=A.t(w,w.$ti.i("q.E"))
if(!g.r&&!g.x){p=A.al(d)
if(p==null)o=f
else{w=p.d
w===$&&A.n()
w=w.c.gkB()
w=w.gbS(w)
o=w}if(o==null)o=""
n=C.b.V(o,"/admin/accounts")||C.b.V(o,"/admin/users")||C.b.V(o,"/admin/userdetails")
m=A.dY(d)
w=y.p
v=A.a([A.au(f,f,f,C.d_,f,f,g.gZH(),f,f,f,"Refresh",f)],w)
u=g.f
u===$&&A.n()
l=A.v1(u,!0,new B.bT6(p),D.cn1)
k=A.a([],w)
if(n&&!g.y){j=A.a_(10)
i=A.aW(m.d.E(0.55),1)
h=m.f
k.push(A.a7(f,A.E(A.a([A.R(C.dS,h,f,18),C.ap,A.a1(A.c("System Accounts, Users, and User Details are restricted to System Super-Admins. Showing your landlord Workspace Governance tools.",f,f,f,f,A.K(f,f,h,f,f,f,f,f,f,f,f,12.5,f,f,C.a4,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),1),A.au(f,f,f,A.R(C.jd,h,f,16),f,f,new B.bT7(g),f,f,f,"Dismiss notice",C.T)],w),C.m,C.h,C.j,0,f),C.C,f,f,new A.ab(m.e,f,i,j,f,f,C.F),f,f,f,C.mH,C.ip,f,f,f))}k.push(A.a1(A.nh(D.coh,u),1))
return A.cL(v,f,new A.c9(A.z(k,C.m,C.h,C.j,0,C.l),1480,f,f),l,f,f,C.dI,!1,C.ax,f,"Manage resident unit QR portal codes, split-key PII encryption, and Canadian PIPEDA data governance","Workspace Governance \u2014 Unit QR Codes & PIPEDA Vault")}w=y.p
v=A.a([A.au(f,f,f,C.d_,f,f,g.gZH(),f,f,f,"Refresh",f)],w)
u=g.e
u===$&&A.n()
l=A.v1(u,!0,new B.bT8(g,d),A.a([A.ln(f,"Accounts ("+s.length+")"),A.ln(f,"Users ("+r.length+")"),A.ln(f,"User Details ("+q.length+")"),D.apU,D.apT],w))
k=A.a([],w)
if(!g.r){j=s.length
i=r.length
k.push(g.bxk(d,j,q.length,i))}k.push(g.bwJ(d))
k.push(A.a1(g.r?C.dz:A.nh(A.a([B.fUd(g,s),B.fUf(g,r),B.fUe(g,q),D.anT,F.PN],w),u),1))
return A.cL(v,f,new A.c9(A.z(k,C.m,C.h,C.j,0,C.l),1480,f,f),l,f,f,C.Zn,!1,C.ax,f,"Manage multi-tenant system accounts, user identities, role assignments, and platform governance","System Administration \u2014 Accounts, Users, QR & PIPEDA Vault")},
bxk(d,e,f,g){var x=A.r(d)
return new A.P(D.aSd,A.fE(new B.bS_(this,A.a([new A.Bi([0,C.hl,"Accounts","System accounts & workspace plans",e]),new A.Bi([1,C.mQ,"Users","Authentication & sign-in identities",g]),new A.Bi([2,C.mV,"User Details","Profiles, roles & portfolio contacts",f])],y.x),new B.bS0(this,d),x.ax)),null)},
$icz:1}
B.ap6.prototype={
cB(){this.dl()
this.dd()
this.h6()},
B(){var x=this,w=x.c3$
if(w!=null)w.a6(0,x.gfY())
x.c3$=null
x.af()}}
B.WQ.prototype={
a0(){return new B.afZ()}}
B.afZ.prototype={
a9(){this.ac()
this.a34()},
a34(){var x=0,w=A.j(y.H),v=this,u
var $async$a34=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=2
return A.b(new A.Az(new A.aq()).abw(),$async$a34)
case 2:u=e
if(v.c!=null)v.l(new B.bRK(v,u))
return A.h(null,w)}})
return A.i($async$a34,w)},
P(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h="pastDueGraceWorkspaces",g=this.d
if(g==null)return C.aT
x=A.r(d).ax
w=J.ac(g)
v=y.V
u=v.a(w.h(g,"conversionRates"))
if(u==null)u=C.cB
t=y.g.a(w.h(g,"topUpgradeTriggers"))
if(t==null)t=C.aV
s=v.a(w.h(g,"acquisitionChannels"))
if(s==null)s=C.cB
r=new B.bRL(x)
v=y.p
q=A.E(A.a([A.R(C.AH,x.b,i,19),C.O,D.aVL,A.au(i,i,i,D.baM,i,i,this.gbWr(),i,i,i,"Refresh Funnel Telemetry",C.T)],v),C.m,C.h,C.j,0,i)
p=w.h(g,"totalWorkspaces")
p=r.$2("Workspaces",A.k(p==null?0:p))
o=w.h(g,"verifiedEmailCount")
o=r.$2("Verified Emails",A.k(o==null?0:o))
n=w.h(g,"realPropertyActivatedWorkspaces")
n=A.k(n==null?0:n)
m=J.ac(u)
l=m.h(u,"propertyActivationPct")
n=r.$2("Real Property Active",n+" ("+A.k(l==null?0:l)+"%)")
l=w.h(g,"demoLoadedWorkspaces")
l=r.$2("[DEMO] Loaded",A.k(l==null?0:l))
k=w.h(g,"trialStartedWorkspaces")
k=A.k(k==null?0:k)
j=m.h(u,"trialActivationPct")
k=r.$2("Pro Trial Started",k+" ("+A.k(j==null?0:j)+"%)")
j=w.h(g,"paidSubscribedWorkspaces")
j=A.k(j==null?0:j)
m=m.h(u,"paidFromTrialPct")
p=A.a([p,o,n,l,k,r.$2("Paid Subscribers",j+" ("+A.k(m==null?0:m)+"% of trials)")],v)
o=w.h(g,h)
if(!J.D(o==null?0:o,0))p.push(r.$2("Past-Due Grace (7d)",A.k(w.h(g,h))))
w=A.a([q,C.Q,A.a6(C.N,p,C.W,8,8)],v)
q=J.ac(s)
if(q.gaL(s)){p=A.a([D.dr_],v)
for(q=q.gd4(s),q=q.gag(q);q.u();){o=q.gF(q)
p.push(A.bi(i,i,A.c(A.k(o.a)+": "+A.k(o.b),i,i,i,i,C.aR,i,i,i),i,i,i,i,i,i,C.T))}C.c.q(w,A.a([C.Q,A.a6(C.N,p,C.Y,6,6)],v))}q=J.ac(t)
if(q.gaL(t)){p=A.a([D.dSn],v)
for(q=q.abg(t,y.f),o=J.an(q.a),q=q.$ti,n=new A.c7(o,q.i("c7<1>")),q=q.c;n.u();){m=q.a(o.gF(o))
l=J.ac(m)
p.push(A.bi(i,i,A.c(A.k(l.h(m,"feature"))+" ("+A.k(l.h(m,"count"))+")",i,i,i,i,C.aR,i,i,i),i,i,i,i,i,i,C.T))}C.c.q(w,A.a([C.Q,A.a6(C.N,p,C.W,6,6)],v))}return A.av(new A.P(C.ba,A.z(w,C.u,C.h,C.j,0,C.l),i),i,i,i,i,C.zs,i)}}
var z=a.updateTypes(["aZ<~>()","~()"])
B.aXA.prototype={
$1(d){return J.o(d).toLowerCase()},
$S:19}
B.aXB.prototype={
$1(d){A.a9(d)
return C.b.m(d,"admin")||C.b.m(d,"owner")||C.b.m(d,"landlord")||C.b.m(d,"manager")},
$S:5}
B.aXC.prototype={
$1(d){var x=y.G.a(d).d
return C.b.j(x==null?"":x).toLowerCase()===this.a},
$S:194}
B.aXD.prototype={
$1(d){var x=y.G.a(d).x
return x===1||x===2},
$S:194}
B.bSa.prototype={
$0(){},
$S:0}
B.bS5.prototype={
$0(){var x=this.a
x.r=!0
x.z=null},
$S:0}
B.bS6.prototype={
$0(){var x=this.a
x.r=x.x=x.w=!1},
$S:0}
B.bS7.prototype={
$0(){var x=this.a
x.w=!0
x.x=!1
x.Q=D.csq
x.as=D.csr
x.at=D.abl
x.ax=C.abm
x.r=!1},
$S:0}
B.bS8.prototype={
$0(){var x,w,v=this,u=v.a
u.w=v.b
u.x=v.c
x=v.d
w=J.ac(x)
u.Q=y.u.a(w.h(x,0))
u.as=y.Z.a(w.h(x,1))
u.at=v.e
u.ax=y.m.a(w.h(x,3))
u.r=!1},
$S:0}
B.bS9.prototype={
$0(){var x=this.a
x.z=this.b
x.r=!1},
$S:0}
B.bS4.prototype={
$0(){var x=this.a
x.ay=this.b
x.ch=this.c},
$S:0}
B.bSv.prototype={
$1(d){y.r.a(d)
return new A.fr(this.b.$0(),new B.bSu(this.a),null,null,y.U)},
$S:895}
B.bSu.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=y.j.a(e).b
if(p==null)return D.avQ
x=A.r(d).ax
w=y.p
v=A.E(A.a([A.R(C.vF,x.b,q,q),C.O,A.a1(A.c(p.c+" Linked Items \u2014 "+p.b,q,q,q,q,C.aqB,q,q,q),1)],w),C.m,C.h,C.j,0,q)
u=p.a
t=p.r
s=x.rx
r=s==null
u=A.c("ID: #"+u+" \u2022 Total Linked Records: "+t,q,q,q,q,A.K(q,q,r?x.k3:s,q,q,q,q,q,q,q,q,q,q,q,C.a4,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
p=A.b9(A.z(A.a([u,C.ar,A.c("Click any line item below to jump directly to its screen.",q,q,q,q,A.K(q,q,r?x.k3:s,q,q,q,q,q,q,q,q,12,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),C.V,this.a.aNZ(p,d)],w),C.u,C.h,C.J,0,C.l),q,C.n,q,q,q,q,C.U)
return A.aS(A.a([A.aI(!1,C.bw,q,q,!0,q,q,new B.bSt(d),q,q)],w),q,new A.aQ(C.dD,p,q),q,q,q,!1,q,v,q)},
$S:2469}
B.bSt.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.bRN.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.r(y.r.a(d)).ax,j=m.b,i=j.x,h=m.c
if(!(h<i.length))return A.p(i,h)
x=i[h]
w=x.d.length!==0||x.e!=null
i=x.a
h=w?"Jump to "+i:i
j=w?new B.bRM(m.a,m.d,x,j):l
v=m.a.bNv(i)
u=x.c
if(u)t=k.fy
else if(x.b>0){t=k.CW
if(t==null)t=k.y}else{t=k.rx
if(t==null)t=k.k3}t=A.R(v,t,l,16)
v=u?" (Blocks Delete)":""
s=x.b
r=s>0
q=r?C.a4:C.bc
p=w&&r?C.ey:C.aD
if(u)o=k.fy
else{o=k.ry
if(o==null){o=k.L
if(o==null)o=k.k3}}if(u)n=k.fy
else if(r)n=k.k3
else{n=k.rx
if(n==null)n=k.k3}q=A.a1(A.c(i+v,l,l,l,l,A.K(l,l,n,l,p,o,l,l,l,l,l,13,l,l,q,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),1)
if(u){i=k.id
if(i==null)i=k.fy}else if(r){i=k.cy
if(i==null){i=k.CW
if(i==null)i=k.y}}else{i=k.RG
if(i==null)i=k.k2}v=A.a_(10)
if(u){u=k.k1
if(u==null)u=k.go}else if(r){u=k.db
if(u==null){u=k.cx
if(u==null)u=k.z}}else{u=k.rx
if(u==null)u=k.k3}p=y.p
v=A.a([t,C.O,q,A.a7(l,A.c(""+s,l,l,l,l,A.K(l,l,u,l,l,l,l,l,l,l,l,12,l,l,C.K,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.C,l,l,new A.ab(i,l,l,v,l,l,C.F),l,l,l,l,C.c5,l,l,l)],p)
if(w){if(r)i=k.b
else{i=k.rx
if(i==null)i=k.k3}C.c.q(v,A.a([C.O,A.R(C.vm,i,l,15)],p))}return A.hX(A.c3(!1,l,!0,new A.P(C.cJ,A.E(v,C.m,C.h,C.j,0,l),l),l,!0,l,l,l,l,l,l,l,l,l,l,l,j,l,l,l,l,l,l,l),l,h,l,l)},
$S:854}
B.bRM.prototype={
$0(){var x=this,w=x.c,v=w.f
if(v==null)v=x.d.d
return x.a.aht(w.e,x.b,v,w.r,w.d)},
$S:0}
B.bSs.prototype={
$1(d){y.r.a(d)
return new A.fr(this.c.$0(),new B.bSr(this.a,this.b),null,null,y.U)},
$S:895}
B.bSr.prototype={
$2(d,e){var x,w=null,v=y.j.a(e).b
if(v==null)return A.aS(A.a([A.aI(!1,C.a6,w,w,!0,w,w,new B.bSp(d),w,w)],y.p),w,new A.aQ(C.eX,D.d8f,w),w,w,w,!1,w,D.dIu,w)
x=v.e&&v.f
return new A.bR(new B.bSq(this.a,this.b,v,x),w)},
$S:2470}
B.bSp.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
B.bSq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
y.r.a(d)
y.E.a(e)
x=A.r(d).ax
w=i.c
v=w.e
if(v)u=!i.d||i.a.a
else u=!1
if(v)if(w.f){t=x.Q
if(t==null)t=x.y
s=t}else{t=x.cy
if(t==null){t=x.CW
if(t==null)t=x.y}s=t}else{t=x.id
s=t==null?x.fy:t}if(v)if(w.f){t=x.as
if(t==null)t=x.z
r=t}else{t=x.db
if(t==null){t=x.cx
if(t==null)t=x.z}r=t}else{t=x.k1
r=t==null?x.go:t}if(v)if(w.f){t=x.y.E(0.4)
q=t}else{t=x.CW
t=(t==null?x.y:t).E(0.4)
q=t}else q=x.fy.E(0.45)
t=v?C.bB:D.b_k
p=x.fy
t=A.R(t,p,h,28)
o=w.c
n=y.p
t=A.E(A.a([t,C.ap,A.a1(A.c(v?"Confirm Delete "+o:"Cannot Delete "+o,h,h,h,h,C.av,h,h,h),1)],n),C.m,C.h,C.j,0,h)
m=A.a_(8)
l=A.aW(q,1)
k=w.b
m=A.a([A.a7(h,A.z(A.a([A.c(k+" (ID: #"+w.a+")",h,h,h,h,A.K(h,h,r,h,h,h,h,h,h,h,h,15,h,h,C.K,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.aa,A.c(w.w,h,h,h,h,A.K(h,h,r,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],n),C.u,C.h,C.j,0,C.l),C.C,h,h,new A.ab(s,h,l,m,h,h,C.F),h,h,h,h,C.ao,h,h,1/0),C.aH,D.dVg,C.Q,i.b.aNZ(w,d)],n)
if(i.d){l=i.a
j=l.a
C.c.q(m,A.a([C.H,A.d3(C.X,C.dU,h,h,h,h,new B.bSm(l,e),h,h,A.c('I understand that deleting "'+k+'" affects '+w.r+" linked item(s) and cannot be undone.",h,h,h,h,A.K(h,h,p,h,h,h,h,h,h,h,h,13,h,h,C.a4,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),j,h)],n))}w=A.b9(A.z(m,C.u,C.h,C.J,0,C.l),h,C.n,h,h,h,h,C.U)
n=A.a([A.aI(!1,C.a6,h,h,!0,h,h,new B.bSn(d),h,h)],n)
if(v){v=A.cD(p,x.go,h,h,h,h,h)
p=u?new B.bSo(d):h
n.push(A.aV(C.a2g,h,A.c("Delete "+o,h,h,h,h,h,h,h,h),p,v))}return A.aS(n,h,new A.aQ(C.j_,w,h),h,h,h,!1,h,t,h)},
$S:8}
B.bSm.prototype={
$1(d){return this.b.$1(new B.bSl(this.a,d))},
$S:10}
B.bSl.prototype={
$0(){return this.a.a=this.b===!0},
$S:0}
B.bSn.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
B.bSo.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
B.bSk.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new B.bSj(x.a,x.b,x.c,x.d,x.e,x.f),null)},
$S:6}
B.bSj.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
y.r.a(d)
y.E.a(e)
x=m.a
w=m.c
v=w==null
u=y.p
t=A.a([A.a1(A.c(v?"Create Account":"Edit Account",l,l,l,l,l,l,l,l),1)],u)
if(x.a)t.push(C.G3)
t=A.E(t,C.m,C.h,C.j,0,l)
s=m.d
r=A.a([],u)
q=x.c
if(q!=null)r.push(m.b.avr(d,q))
q=m.e
r.push(A.bp(l,!1,q,D.buH,l,!1,l,l,l,l,l,1,l,!1,l,l,l,l,l,!1,l,l,C.p,l,new B.bSe()))
r.push(C.H)
p=m.f
r.push(A.bp(l,!1,p,C.BK,l,!1,l,l,l,l,l,2,l,!1,l,l,l,l,l,!1,l,l,C.p,l,l))
r=A.kb(C.eo,A.z(r,C.m,C.h,C.J,0,C.l),s,new B.bSf(x,e))
o=x.b
n=A.aI(!1,C.a6,l,l,!0,l,l,o?l:new B.bSg(x,d),l,l)
w=o?l:new B.bSh(x,m.b,s,q,e,w,p,d)
if(o)v="Saving..."
else v=v?"Create":"Save"
return A.GU(!1,A.aS(A.a([n,A.bP(A.c(v,l,l,l,l,l,l,l,l),w,l)],u),l,new A.aQ(C.eX,r,l),l,l,l,!0,l,t,l),new B.bSi(x,d),y.K)},
$S:238}
B.bSi.prototype={
$2(d,e){var x=0,w=A.j(y.H),v,u=this,t
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d||u.a.b){x=1
break}t=u.b
x=3
return A.b(A.AX(t,u.a.a),$async$$2)
case 3:if(g&&t.e!=null)A.T(t,!1).M(!1,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:209}
B.bSf.prototype={
$0(){return this.b.$1(new B.bSd(this.a))},
$S:0}
B.bSd.prototype={
$0(){var x=this.a
x.a=!0
x.c=null},
$S:0}
B.bSe.prototype={
$1(d){A.N(d)
return d==null||C.b.j(d).length===0?"Account Name is required.":null},
$S:33}
B.bSg.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.AX(u,v.a.a),$async$$0)
case 2:if(e&&u.e!=null)A.T(u,!1).M(!1,y.y)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSh.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:n=u.c.gaE()
if((n==null?null:n.eU())!==!0){x=1
break}t=C.b.j(u.d.a.a)
n=u.e
s=u.a
n.$1(new B.bSb(s))
r=u.f
q=u.b.d
p=u.r.a
x=r==null?3:5
break
case 3:x=6
return A.b(q.ans(t,C.b.j(p.a)),$async$$0)
case 6:x=4
break
case 5:x=7
return A.b(q.asI(r.a,t,C.b.j(p.a)),$async$$0)
case 7:case 4:o=e
r=u.w
if(r.e==null){x=1
break}if(o)A.T(r,!1).M(!0,y.y)
else n.$1(new B.bSc(s))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSb.prototype={
$0(){var x=this.a
x.b=!0
x.c=null},
$S:0}
B.bSc.prototype={
$0(){var x=this.a
x.b=!1
x.c="Failed to save account on CoreApi. Check your inputs or server connection and try again."},
$S:0}
B.bS1.prototype={
$0(){return this.a.d.Ur(this.b)},
$S:156}
B.bS3.prototype={
$0(){return this.a.d.Us(this.b,this.c)},
$S:156}
B.bS2.prototype={
$0(){return this.a.d.Ut(this.b)},
$S:156}
B.bT_.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new B.bSZ(x.a,x.b,x.c,x.d,x.e,x.f,x.r),null)},
$S:6}
B.bSZ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
y.r.a(d)
y.E.a(e)
x=i.a
w=i.c
v=w==null
u=y.p
t=A.a([A.a1(A.c(v?"Create User":"Edit User",h,h,h,h,h,h,h,h),1)],u)
if(x.b)t.push(C.G3)
t=A.E(t,C.m,C.h,C.j,0,h)
s=i.d
r=A.a([],u)
q=x.d
if(q!=null)r.push(i.b.avr(d,q))
q=i.e
r.push(A.bp(h,!1,q,D.bj2,h,!1,h,h,h,h,h,1,h,!1,h,h,h,h,h,!1,h,h,C.p,h,new B.bSR()))
r.push(C.H)
p=i.b
o=J.cB(p.Q,new B.bSS(x))?x.a:h
n=A.a([],y.Y)
for(m=J.an(p.Q),l=y.n;m.u();){k=m.gF(m)
j=k.a
k=k.b
n.push(new A.V(j,A.c(k==null?"Account #"+j:k,h,h,h,h,h,h,h,h),C.S,h,l))}r.push(A.aT(D.a3D,o,!0,!1,n,h,new B.bST(x,e),h,y.t))
r.push(C.H)
o=i.f
r.push(A.bp(h,!1,o,D.bwc,h,!1,h,h,h,h,C.aN,1,h,!1,h,h,h,h,h,!1,h,h,C.p,h,new B.bSU()))
r.push(C.H)
n=i.r
r.push(A.bp(h,!1,n,D.bkM,h,!1,h,h,h,h,h,1,h,!1,h,h,h,h,h,!1,h,h,C.p,h,h))
r=A.b9(A.kb(C.eo,A.z(r,C.m,C.h,C.J,0,C.l),s,new B.bSV(x,e)),h,C.n,h,h,h,h,C.U)
m=x.c
l=A.aI(!1,C.a6,h,h,!0,h,h,m?h:new B.bSW(x,d),h,h)
w=m?h:new B.bSX(x,p,s,q,e,w,n,o,d)
if(m)v="Saving..."
else v=v?"Create":"Save"
return A.GU(!1,A.aS(A.a([l,A.bP(A.c(v,h,h,h,h,h,h,h,h),w,h)],u),h,new A.aQ(C.eX,r,h),h,h,h,!1,h,t,h),new B.bSY(x,d),y.K)},
$S:238}
B.bSY.prototype={
$2(d,e){var x=0,w=A.j(y.H),v,u=this,t
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d||u.a.c){x=1
break}t=u.b
x=3
return A.b(A.AX(t,u.a.b),$async$$2)
case 3:if(g&&t.e!=null)A.T(t,!1).M(!1,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:209}
B.bSV.prototype={
$0(){return this.b.$1(new B.bSP(this.a))},
$S:0}
B.bSP.prototype={
$0(){var x=this.a
x.b=!0
x.d=null},
$S:0}
B.bSR.prototype={
$1(d){A.N(d)
return d==null||C.b.j(d).length===0?"User Name is required.":null},
$S:33}
B.bSS.prototype={
$1(d){return y.D.a(d).a===this.a.a},
$S:161}
B.bST.prototype={
$1(d){return this.b.$1(new B.bSQ(this.a,A.af(d)))},
$S:4}
B.bSQ.prototype={
$0(){var x=this.a
x.a=this.b
x.b=!0},
$S:0}
B.bSU.prototype={
$1(d){var x
A.N(d)
if(d==null||C.b.j(d).length===0)return null
x=A.aF(C.b.j(d),null)
if(x==null||x<=0)return"Enter a valid positive Portfolio ID."
return null},
$S:33}
B.bSW.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.AX(u,v.a.b),$async$$0)
case 2:if(e&&u.e!=null)A.T(u,!1).M(!1,y.y)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSX.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:l=u.c.gaE()
if((l==null?null:l.eU())!==!0){x=1
break}t=C.b.j(u.d.a.a)
l=u.e
s=u.a
l.$1(new B.bSN(s))
r=u.f
q=r==null
r=q?null:r.a
if(r==null)r=0
p=s.a
o=C.b.j(u.r.a.a)
if(o.length===0)o=null
n=A.fml(p,null,o,0,A.aF(C.b.j(u.w.a.a),null),0,0,0,0,0,0,0,0,r,t,0,0)
r=u.b.d
x=q?3:5
break
case 3:x=6
return A.b(r.anL(n),$async$$0)
case 6:x=4
break
case 5:x=7
return A.b(r.asV(n),$async$$0)
case 7:case 4:m=e
r=u.x
if(r.e==null){x=1
break}if(m)A.T(r,!1).M(!0,y.y)
else l.$1(new B.bSO(s))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSN.prototype={
$0(){var x=this.a
x.c=!0
x.d=null},
$S:0}
B.bSO.prototype={
$0(){var x=this.a
x.c=!1
x.d="Failed to save user on CoreApi. Verify the username/account and try again."},
$S:0}
B.bSM.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new B.bSL(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x),null)},
$S:6}
B.bSL.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
y.r.a(a0)
y.E.a(a1)
x=e.a
w=e.c
v=w==null
u=y.p
t=A.a([A.a1(A.c(v?"Create User Detail":"Edit User Detail",d,d,d,d,d,d,d,d),1)],u)
if(x.c)t.push(C.G3)
t=A.E(t,C.m,C.h,C.j,0,d)
s=e.d
r=A.a([],u)
q=x.e
if(q!=null)r.push(e.b.avr(a0,q))
q=e.e
p=e.f
r.push(new A.ba(A.a([A.bp(d,!1,q,D.bpg,d,!1,d,d,d,d,d,1,d,!1,d,d,d,d,d,!1,d,d,C.p,d,new B.bSB(q,p)),A.bp(d,!1,p,D.bj6,d,!1,d,d,d,d,d,1,d,!1,d,d,d,d,d,!1,d,d,C.p,d,new B.bSC(q,p))],u),460,12,12,d,d))
r.push(C.H)
o=e.r
r.push(A.bp(d,!1,o,C.a40,d,!1,d,d,d,d,d,1,d,!1,d,d,d,d,d,!1,d,d,C.p,d,new B.bSD()))
r.push(C.H)
n=e.w
m=e.x
r.push(new A.ba(A.a([A.bp(d,!1,n,C.a3q,d,!1,d,d,d,d,d,1,d,!1,d,d,d,d,d,!1,d,d,C.p,d,d),A.bp(d,!1,m,D.bpa,d,!1,d,d,d,d,d,1,d,!1,d,d,d,d,d,!1,d,d,C.p,d,d)],u),460,12,12,d,d))
r.push(C.H)
l=e.b
k=J.cB(l.Q,new B.bSE(x))?x.a:d
j=A.a([],y.Y)
for(i=J.an(l.Q),h=y.n;i.u();){g=i.gF(i)
f=g.a
g=g.b
j.push(new A.V(f,A.c(g==null?"Account #"+f:g,d,d,d,d,d,d,d,d),C.S,d,h))}r.push(A.aT(D.a3D,k,!0,!1,j,d,new B.bSF(x,a1),d,y.t))
r.push(C.H)
k=x.b
j=A.a([],y.v)
for(i=D.OO.gd4(D.OO),i=i.gag(i),h=y.c;i.u();){g=i.gF(i)
j.push(new A.V(g.a,A.c(g.b,d,d,d,d,d,d,d,d),C.S,d,h))}r.push(A.aT(D.brY,k,!0,!1,j,d,new B.bSG(x,a1),d,y.S))
r=A.b9(A.kb(C.eo,A.z(r,C.m,C.h,C.J,0,C.l),s,new B.bSH(x,a1)),d,C.n,d,d,d,d,C.U)
k=x.d
j=A.aI(!1,C.a6,d,d,!0,d,d,k?d:new B.bSI(x,a0),d,d)
w=k?d:new B.bSJ(x,l,s,a1,w,q,p,o,n,m,a0)
if(k)v="Saving..."
else v=v?"Create":"Save"
return A.GU(!1,A.aS(A.a([j,A.bP(A.c(v,d,d,d,d,d,d,d,d),w,d)],u),d,new A.aQ(C.cG,r,d),d,d,d,!1,d,t,d),new B.bSK(x,a0),y.K)},
$S:238}
B.bSK.prototype={
$2(d,e){var x=0,w=A.j(y.H),v,u=this,t
var $async$$2=A.e(function(f,g){if(f===1)return A.f(g,w)
for(;;)switch(x){case 0:if(d||u.a.d){x=1
break}t=u.b
x=3
return A.b(A.AX(t,u.a.c),$async$$2)
case 3:if(g&&t.e!=null)A.T(t,!1).M(!1,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$2,w)},
$S:209}
B.bSH.prototype={
$0(){return this.b.$1(new B.bSy(this.a))},
$S:0}
B.bSy.prototype={
$0(){var x=this.a
x.c=!0
x.e=null},
$S:0}
B.bSB.prototype={
$1(d){A.N(d)
return C.b.j(this.a.a.a).length===0&&C.b.j(this.b.a.a).length===0?"First or Last Name is required.":null},
$S:33}
B.bSC.prototype={
$1(d){A.N(d)
return C.b.j(this.a.a.a).length===0&&C.b.j(this.b.a.a).length===0?"First or Last Name is required.":null},
$S:33}
B.bSD.prototype={
$1(d){A.N(d)
if(d==null||C.b.j(d).length===0)return null
if(!C.b.m(C.b.j(d),"@"))return"Enter a valid email address."
return null},
$S:33}
B.bSE.prototype={
$1(d){return y.D.a(d).a===this.a.a},
$S:161}
B.bSF.prototype={
$1(d){return this.b.$1(new B.bSA(this.a,A.af(d)))},
$S:4}
B.bSA.prototype={
$0(){var x=this.a
x.a=this.b
x.c=!0},
$S:0}
B.bSG.prototype={
$1(d){A.af(d)
if(d!=null)this.b.$1(new B.bSz(this.a,d))},
$S:4}
B.bSz.prototype={
$0(){var x=this.a
x.b=this.b
x.c=!0},
$S:0}
B.bSI.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.b
x=2
return A.b(A.AX(u,v.a.c),$async$$0)
case 2:if(e&&u.e!=null)A.T(u,!1).M(!1,y.y)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSJ.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:j=u.c.gaE()
if((j==null?null:j.eU())!==!0){x=1
break}j=u.d
t=u.a
j.$1(new B.bSw(t))
s=u.e
r=s==null
s=r?null:s.a
if(s==null)s=0
q=C.b.j(u.f.a.a)
p=C.b.j(u.r.a.a)
o=C.b.j(u.w.a.a)
n=C.b.j(u.x.a.a)
m=C.b.j(u.y.a.a)
l=A.fmk(t.a,null,0,0,m,o,q,p,0,null,0,0,n,0,0,t.b,null,0,s,null)
s=u.b.d
x=r?3:5
break
case 3:x=6
return A.b(s.anM(l),$async$$0)
case 6:x=4
break
case 5:x=7
return A.b(s.asW(l),$async$$0)
case 7:case 4:k=e
s=u.z
if(s.e==null){x=1
break}if(k)A.T(s,!1).M(!0,y.y)
else j.$1(new B.bSx(t))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.bSw.prototype={
$0(){var x=this.a
x.d=!0
x.e=null},
$S:0}
B.bSx.prototype={
$0(){var x=this.a
x.d=!1
x.e="Failed to save user detail on CoreApi. Check your inputs or connection and try again."},
$S:0}
B.bRT.prototype={
$0(){var x=this.a
x.CW.bQ(0,C.bd)
x.l(new B.bRS(x))},
$S:0}
B.bRS.prototype={
$0(){var x=this.a
x.cx=""
x.dx=x.db=x.cy=25},
$S:0}
B.bRU.prototype={
$1(d){var x=this.a
return x.l(new B.bRR(x,d))},
$S:2}
B.bRR.prototype={
$0(){var x=this.a
x.cx=C.b.j(this.b)
x.dx=x.db=x.cy=25},
$S:0}
B.bRV.prototype={
$1(d){return y.D.a(d).a===this.a.ay},
$S:161}
B.bRW.prototype={
$1(d){var x=this.a
x.l(new B.bRQ(x,A.af(d)))
x.kJ()},
$S:4}
B.bRQ.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.bRX.prototype={
$1(d){var x=this.a
x.l(new B.bRP(x,A.af(d)))
x.kJ()},
$S:4}
B.bRP.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.bRY.prototype={
$0(){var x=this.a
x.CW.bQ(0,C.bd)
x.l(new B.bRO(x))
x.kJ()},
$S:0}
B.bRO.prototype={
$0(){var x=this.a
x.ch=x.ay=null
x.cx=""
x.dx=x.db=x.cy=25},
$S:0}
B.bT1.prototype={
$0(){var x=this.a,w=A.al(x)
if(w!=null)w.e1(0,"/dashboard")
else if(A.T(x,!1).d6())A.T(x,!1).bp(y.X)},
$S:0}
B.bT2.prototype={
$1(d){return y.D.a(d).a===this.a.ay},
$S:161}
B.bT3.prototype={
$1(d){var x,w,v,u
y.D.a(d)
x=this.a
if(x.length===0)return!0
w=d.b
if(w==null)w=""
v=d.c
if(v==null)v=""
u=d.d
if(u==null)u=""
return C.b.m(C.c.Y(A.a([""+d.a,w,v,u],y.s)," ").toLowerCase(),x)},
$S:161}
B.bT4.prototype={
$1(d){var x,w,v
y.k.a(d)
x=this.a
if(x.length===0)return!0
w=d.d
if(w==null)w=""
v=d.c
return C.b.m(C.c.Y(A.a([""+d.a,d.b,w,A.k(v==null?"":v)],y.s)," ").toLowerCase(),x)},
$S:2472}
B.bT5.prototype={
$1(d){var x,w,v,u,t,s
y.G.a(d)
x=this.a
if(x.length===0)return!0
w=C.b.j(d.b+" "+d.c)
v=d.d
if(v==null)v=""
u=d.e
if(u==null)u=""
t=d.y
if(t==null)t=""
s=d.w
if(s==null)s=""
return C.b.m(C.c.Y(A.a([""+d.a,w,v,u,t,s],y.s)," ").toLowerCase(),x)},
$S:194}
B.bT6.prototype={
$1(d){var x=this.a
if(x!=null)x.e1(0,d===1?"/admin/security":"/admin/qr-codes")},
$S:37}
B.bT7.prototype={
$0(){var x=this.a
return x.l(new B.bT0(x))},
$S:0}
B.bT0.prototype={
$0(){return this.a.y=!0},
$S:0}
B.bT8.prototype={
$1(d){var x,w,v=A.al(this.b)
if(v!=null){x=B.fmj(d)
w=this.a.ay
v.e1(0,w!=null&&w>0?x+"?accountId="+A.k(w):x)}},
$S:37}
B.bS0.prototype={
$1(d){var x,w,v=this.a,u=v.e
u===$&&A.n()
u.mQ(d)
x=A.al(this.b)
if(x!=null){w=B.fmj(d)
v=v.ay
x.e1(0,v!=null&&v>0?w+"?accountId="+A.k(v):w)}},
$S:37}
B.bS_.prototype={
$2(b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=y.e.a(b3).b
if(b1>=760)b1=(b1-24)/3
x=y.p
w=A.a([],x)
for(v=a9.b,u=a9.d,t=u.rx,s=u.e,r=u.d,q=u.to,p=a9.a,o=u.p3,n=a9.c,m=u.k2,l=u.b,k=u.L,j=u.k3,u=u.c,i=0;i<3;++i){h={}
g=v[i]
h.a=null
g=g.a
f=g[0]
h.a=f
e=g[1]
d=g[2]
a0=g[3]
a1=g[4]
g=new A.cF(10,10)
a2=p.e
a2===$&&A.n()
if(a2.d===f)a3=(r==null?l:r).E(0.45)
else a3=o==null?m:o
a4=new A.cF(10,10)
if(a2.d===h.a)a2=l
else if(q==null)a2=k==null?j:k
else a2=q
a5=new A.bv(a2,1,C.ag,-1)
a2=r==null?l:r
a6=new A.cF(8,8)
a2=A.a7(b0,A.R(e,s==null?u:s,b0,18),C.C,b0,b0,new A.ab(a2,b0,b0,new A.ez(a6,a6,a6,a6),b0,b0,C.F),b0,36,b0,b0,b0,b0,b0,36)
a6=A.c(d+" ("+a1+")",b0,b0,b0,b0,C.bm,b0,b0,b0)
a7=t==null
a8=a7?j:t
a6=A.z(A.a([a6,A.c(a0,1,C.a1,b0,b0,new A.ax(!0,a8,b0,b0,b0,b0,11.5,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0),b0,b0,b0)],x),C.u,C.h,C.J,0,C.l)
w.push(new A.dq(b1,b0,A.c3(!1,new A.ez(g,g,g,g),!0,A.a7(b0,A.E(A.a([a2,C.ap,new A.by(1,C.ai,a6,b0),A.R(C.v7,a7?j:t,b0,18)],x),C.m,C.h,C.j,0,b0),C.C,b0,b0,new A.ab(a3,b0,new A.em(a5,a5,a5,a5),new A.ez(a4,a4,a4,a4),b0,b0,C.F),b0,b0,b0,b0,C.dM,b0,b0,b0),b0,!0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,b0,new B.bRZ(h,n),b0,b0,b0,b0,b0,b0,b0),b0))}return A.a6(C.N,w,C.W,8,12)},
$S:213}
B.bRZ.prototype={
$0(){return this.b.$1(this.a.a)},
$S:0}
B.bTv.prototype={
$0(){return this.a.aZQ()},
$S:0}
B.bTw.prototype={
$0(){return this.a.aZQ()},
$S:0}
B.bTx.prototype={
$1(d){var x,w,v,u,t
y.r.a(d)
x=this.a
w=this.b
v=A.dy(x,0,A.e6(w.cy,"count",y.S),A.B(x).c).dk(0)
u=v.length
t=A.a1(A.hw(null,new B.bTt(v,w),u,C.a7,null,!1),1)
x=x.length
return A.z(A.a([t,A.om(u<x,!1,"accounts",u,new B.bTu(w),x)],y.p),C.m,C.h,C.j,0,C.l)},
$S:264}
B.bTt.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
y.r.a(d)
A.az(e)
x=this.a
if(!(e>=0&&e<x.length))return A.p(x,e)
w=x[e]
v=A.r(d).ax
u=w.Q
u=u>0?u:J.ap(this.b.at,new B.bTc(w)).gH(0)
x=A.a_(12)
t=this.b
s=""+w.a
r=A.dG(l,A.c(s,l,l,l,l,l,l,l,l),l,l)
q=w.b
s=A.c(q==null?"Account #"+s:q,l,l,l,l,C.bT,l,l,l)
q=v.d
if(q==null)q=v.b
p=A.a_(10)
o=w.d
o=o!=null&&C.b.j(o).length!==0?C.b.j(o):"N/A"
n=v.e
m=y.p
p=A.a([A.a6(C.N,A.a([s,A.a7(l,A.c("Type: "+o,l,l,l,l,A.K(l,l,n==null?v.c:n,l,l,l,l,l,l,l,l,11.5,l,l,C.a4,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),C.C,l,l,new A.ab(q,l,l,p,l,l,C.F),l,l,l,l,C.c5,l,l,l)],m),C.Y,4,8)],m)
s=w.c
if(s!=null&&s.length!==0){q=v.rx
p.push(new A.P(C.hC,A.c(s,l,l,l,l,A.K(l,l,q==null?v.k3:q,l,l,l,l,l,l,l,l,13,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l))}s=A.E(A.a([r,C.aZ,A.a1(A.z(p,C.u,C.h,C.j,0,C.l),1),A.au(l,l,l,A.R(C.L5,A.dY(d).d,l,l),l,l,new B.bTd(t,w),l,l,l,"Manage Account License & Seat Quotas",l),A.au(l,l,l,E.B5,l,l,new B.bTl(t,w),l,l,l,"View All Linked Counts",l),A.au(l,l,l,C.dT,l,l,new B.bTm(t,w),l,l,l,"Edit Account",l),A.au(l,l,l,A.R(C.bu,v.fy,l,l),l,l,new B.bTn(t,w),l,l,l,"Delete Account",l)],m),C.m,C.h,C.j,0,l)
r=A.a([t.r7(w.r,!0,C.dk,"Properties",new B.bTo(t,w)),t.r7(w.x,!0,C.jb,"Buildings",new B.bTp(t,w)),t.r7(w.y,!0,C.cZ,"Units",new B.bTq(t,w)),t.r7(u,!0,C.jA,"Tenants",new B.bTr(t,w)),t.mB(w.e,D.K1,"Users",new B.bTs(t,w)),t.mB(w.f,C.mV,"Contacts",new B.bTe(t,w))],m)
q=w.w
if(q>0)r.push(t.mB(q,C.AS,"Portfolios",new B.bTf(t,w)))
q=w.z
if(q>0)r.push(t.mB(q,C.oz,"Rooms",new B.bTg(t,w)))
q=w.ax
if(q>0)r.push(t.mB(q,C.cz,"Work Orders",new B.bTh(t,w)))
q=w.as
if(q>0)r.push(t.mB(q,C.dQ,"Appliances",new B.bTi(t,w)))
q=w.at
if(q>0)r.push(t.mB(q,C.mM,"Fixtures",new B.bTj(t,w)))
return A.av(A.c3(!1,x,!0,new A.P(C.ao,A.z(A.a([s,C.V,A.a6(C.N,r,C.W,6,6)],m),C.u,C.h,C.j,0,C.l),l),l,!0,l,l,l,l,l,l,l,l,l,l,l,new B.bTk(t,w),l,l,l,l,l,l,l),l,l,l,l,C.bA,l)},
$S:44}
B.bTc.prototype={
$1(d){y.G.a(d)
return d.r===this.a.a&&d.x===3},
$S:194}
B.bTk.prototype={
$0(){var x=this.a
return x.zV(new B.bT9(x,this.b))},
$S:0}
B.bT9.prototype={
$0(){return this.a.d.Ur(this.b)},
$S:156}
B.bTd.prototype={
$0(){return B.aGF(this.a,this.b)},
$S:0}
B.bTl.prototype={
$0(){var x=this.a
return x.zV(new B.bTa(x,this.b))},
$S:0}
B.bTa.prototype={
$0(){return this.a.d.Ur(this.b)},
$S:156}
B.bTm.prototype={
$0(){return this.a.SD(this.b)},
$S:0}
B.bTn.prototype={
$0(){return this.a.Pn(this.b)},
$S:0}
B.bTo.prototype={
$0(){return this.a.ja(this.b.a,"/properties")},
$S:0}
B.bTp.prototype={
$0(){return this.a.ja(this.b.a,"/buildings")},
$S:0}
B.bTq.prototype={
$0(){return this.a.ja(this.b.a,"/units")},
$S:0}
B.bTr.prototype={
$0(){return this.a.aUy(2,this.b.a,3,"/tenants")},
$S:0}
B.bTs.prototype={
$0(){return this.a.ahs(1,this.b.a,"/admin?tab=1")},
$S:0}
B.bTe.prototype={
$0(){return this.a.ahs(2,this.b.a,"/admin?tab=2")},
$S:0}
B.bTf.prototype={
$0(){return this.a.ja(this.b.a,"/portfolios")},
$S:0}
B.bTg.prototype={
$0(){return this.a.ja(this.b.a,"/rooms")},
$S:0}
B.bTh.prototype={
$0(){return this.a.ja(this.b.a,"/work-orders")},
$S:0}
B.bTi.prototype={
$0(){return this.a.ja(this.b.a,"/appliances")},
$S:0}
B.bTj.prototype={
$0(){return this.a.ja(this.b.a,"/fixtures")},
$S:0}
B.bTu.prototype={
$0(){var x=this.a,w=y.M.a(new B.bTb(x))
if(x.c!=null)x.l(w)
return null},
$S:0}
B.bTb.prototype={
$0(){return this.a.cy+=25},
$S:0}
B.bUw.prototype={
$2(d,e){var x=this
y.E.a(e).$1(new B.bUx(x.a,d,x.b,x.c,x.d))},
$S:858}
B.bUx.prototype={
$0(){var x=this,w=x.b,v=x.a
v.a=w
switch(w.toLowerCase()){case"free":x.c.sT(0,"1")
x.d.sT(0,"1")
x.e.sT(0,"3")
v.e=v.d=!1
break
case"pro":x.c.sT(0,"5")
x.d.sT(0,"15")
x.e.sT(0,"50")
v.e=v.d=v.c=!0
break
case"portfolio":x.c.sT(0,"15")
x.d.sT(0,"200")
x.e.sT(0,"1000")
v.e=v.d=v.c=!0
break
case"enterprise":x.c.sT(0,"999")
x.d.sT(0,"9999")
x.e.sT(0,"50000")
v.e=v.d=v.c=!0
break}},
$S:0}
B.bUy.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new B.bUv(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x),null)},
$S:6}
B.bUv.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
y.r.a(d)
y.E.a(e)
x=i.b
w=A.aF(x.a.a,h)
if(w==null)w=5
v=w>0?C.d.am(i.c/w,0,1):0
u=i.d
t=y.p
s=A.E(A.a([A.R(C.a_g,A.dY(d).d,h,h),C.O,A.a1(A.c("Account Licensing & Seats \u2014 "+A.k(u.b),h,h,h,h,h,h,h,h),1)],t),C.m,C.h,C.j,0,h)
r=A.c("Active Seats: "+i.c+" / "+w+" used",h,h,h,h,A.r(d).ok.x,h,h,h)
q=A.lJ(h,h,h,h,v)
p=i.a
o=C.c.m(D.clr,p.a)?p.a:"Pro"
n=y.R
o=A.aT(D.byV,o,!0,!1,D.clj,h,new B.bUn(i.e,e),h,n)
m=C.c.m(D.ck0,p.b)?p.b:"Active"
l=i.f
k=i.r
j=i.w
n=A.aU(A.b9(A.z(A.a([r,C.aa,q,C.aH,o,C.V,A.aT(D.byz,m,!0,!1,D.cpi,h,new B.bUo(p,e),h,n),C.V,A.E(A.a([A.a1(A.a2(h,C.v,!1,h,!0,C.k,h,A.a3(),x,h,h,h,h,h,2,D.bxe,C.n,!0,h,!0,h,!1,h,C.D,h,h,h,h,C.aN,h,h,h,1,h,h,!1,"\u2022",h,new B.bUp(e),h,h,h,!1,h,h,!1,h,!0,h,C.x,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.p,h,C.E,h,h,h,h),1),C.O,A.a1(A.a2(h,C.v,!1,h,!0,C.k,h,A.a3(),l,h,h,h,h,h,2,D.bxt,C.n,!0,h,!0,h,!1,h,C.D,h,h,h,h,C.aN,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.x,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.p,h,C.E,h,h,h,h),1),C.O,A.a1(A.a2(h,C.v,!1,h,!0,C.k,h,A.a3(),k,h,h,h,h,h,2,D.brS,C.n,!0,h,!0,h,!1,h,C.D,h,h,h,h,C.aN,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.x,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.p,h,C.E,h,h,h,h),1)],t),C.m,C.h,C.j,0,h),C.Q,A.dK(h,C.X,h,h,new B.bUq(p,e),h,h,h,h,D.e2m,p.c),A.dK(h,C.X,h,h,new B.bUr(p,e),h,h,h,h,D.dDj,p.d),A.dK(h,C.X,h,h,new B.bUs(p,e),h,h,h,h,D.dBp,p.e),A.a2(h,C.v,!1,h,!0,C.k,h,A.a3(),j,h,h,h,h,h,2,D.bxE,C.n,!0,h,!0,h,!1,h,C.D,h,h,h,h,h,h,h,h,1,h,h,!1,"\u2022",h,h,h,h,h,!1,h,h,!1,h,!0,h,C.x,h,h,h,h,h,h,h,h,h,h,h,h,!0,C.p,h,C.E,h,h,h,h)],t),C.u,C.h,C.J,0,C.l),h,C.n,h,h,h,h,C.U),h,480)
return A.aS(A.a([A.aI(!1,C.a6,h,h,!0,h,h,new B.bUt(d),h,h),A.aV(C.fv,h,D.dmZ,new B.bUu(p,i.x,u,x,l,k,j,d),h)],t),h,n,h,h,h,!1,h,s,h)},
$S:8}
B.bUn.prototype={
$1(d){A.N(d)
if(d!=null)this.a.$2(d,this.b)},
$S:9}
B.bUo.prototype={
$1(d){A.N(d)
if(d!=null)this.b.$1(new B.bUm(this.a,d))},
$S:9}
B.bUm.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.bUp.prototype={
$1(d){return this.a.$1(new B.bUl())},
$S:2}
B.bUl.prototype={
$0(){},
$S:0}
B.bUq.prototype={
$1(d){return this.b.$1(new B.bUk(this.a,A.bH(d)))},
$S:3}
B.bUk.prototype={
$0(){return this.a.c=this.b},
$S:0}
B.bUr.prototype={
$1(d){return this.b.$1(new B.bUj(this.a,A.bH(d)))},
$S:3}
B.bUj.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bUs.prototype={
$1(d){return this.b.$1(new B.bUi(this.a,A.bH(d)))},
$S:3}
B.bUi.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.bUt.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
B.bUu.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.c.a
p=u.a
o=p.a
n=p.b
m=A.aF(u.d.a.a,null)
if(m==null)m=5
t=A.aF(u.e.a.a,null)
if(t==null)t=50
s=A.aF(u.f.a.a,null)
if(s==null)s=250
x=3
return A.b(B.arf(u.b.d,q,A.at(["accountId",q,"planTier",o,"billingStatus",n,"billingSource","AdminGrant","seatQuota",m,"maxProperties",t,"maxUnits",s,"syncV2Enabled",p.c,"quickBooksAutopilotEnabled",p.d,"canadianTaxSuiteEnabled",p.e,"notes",C.b.j(u.r.a.a)],y.R,y.z)),$async$$0)
case 3:r=e
q=u.w
if(q.e==null){x=1
break}A.T(q,!1).M(r!=null,y.y)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.bUJ.prototype={
$0(){return B.ag0(this.a)},
$S:1}
B.bUI.prototype={
$1(d){var x=this
y.r.a(d)
return new A.bR(new B.bUH(x.a,x.b,x.c,x.d),null)},
$S:6}
B.bUH.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
y.r.a(d)
y.E.a(e)
x=o.b
w=A.a2(n,C.v,!1,n,!0,C.k,n,A.a3(),x,n,n,n,n,n,2,D.bqM,C.n,!0,n,!0,n,!1,n,C.D,n,n,n,n,C.dq,n,n,n,1,n,n,!1,"\u2022",n,n,n,n,n,!1,n,n,!1,n,!0,n,C.x,n,n,n,n,n,n,n,n,n,n,n,n,!0,C.p,n,C.E,n,n,n,n)
v=o.a
u=v.a
t=A.a([],y.I)
for(s=y.N,r=0;r<4;++r){q=D.cu6[r]
t.push(new A.V(q.a,A.c(q.b,n,n,n,n,n,n,n,n),C.S,n,s))}s=y.p
u=A.a([D.e20,C.aH,w,C.H,A.hT(n,new A.kV(A.hR(n,n,n,n,!0,!0,t,new B.bUE(v,e),n,n,u,y.R),n),D.bpF,!1,!1,!1,!1,n,n)],s)
w=v.c
if(w!=null)C.c.q(u,A.a([C.V,A.c(w,n,n,n,n,A.K(n,n,A.r(d).ax.fy,n,n,n,n,n,n,n,n,12.5,n,n,C.a4,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)],s))
w=A.z(u,C.a8,C.h,C.J,0,C.l)
u=v.b
t=A.aI(!1,C.a6,n,n,!0,n,n,u?n:new B.bUF(d),n,n)
p=A.c(u?"Sending\u2026":"Send Invitation",n,n,n,n,n,n,n,n)
return A.aS(A.a([t,A.aV(D.be7,n,p,u?n:new B.bUG(v,x,e,o.c,d,o.d),n)],s),n,new A.aQ(C.cG,w,n),n,n,n,!0,n,D.d3P,n)},
$S:8}
B.bUE.prototype={
$1(d){A.N(d)
if(d!=null)this.b.$1(new B.bUD(this.a,d))},
$S:9}
B.bUD.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.bUF.prototype={
$0(){A.T(this.a,!1).M(null,y.X)
return null},
$S:0}
B.bUG.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=C.b.j(u.b.a.a)
if(p.length===0||!C.b.m(p,"@")){u.c.$1(new B.bUz(u.a))
x=1
break}t=u.c
s=u.a
t.$1(new B.bUA(s))
x=3
return A.b(new A.iP(new A.aq()).bhN(u.d,p,s.a),$async$$0)
case 3:r=e
q=u.e
if(q.e==null){x=1
break}t.$1(new B.bUB(s))
x=r.a?4:5
break
case 4:A.T(q,!1).M(null,y.X)
t=r.e
x=t!=null&&t.length!==0?6:7
break
case 6:x=8
return A.b(A.cQ(new A.cO(t)),$async$$0)
case 8:case 7:t=u.f
s=t.c
if(s==null){x=1
break}s.G(y.q).f.N(A.aL(null,null,null,null,null,C.k,null,A.c("Invitation sent to "+p+" (accept link also copied to clipboard).",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
x=9
return A.b(t.kJ(),$async$$0)
case 9:x=1
break
case 5:x=r.b?10:11
break
case 10:A.T(q,!1).M(null,y.X)
t=u.f.c
if(t==null){x=1
break}s=r.r
x=12
return A.b(A.kj(t,"Team Seat Limit Reached",!1,null,s==null?"Upgrade to Pro Landlord for up to 5 team & co-owner seats.":s),$async$$0)
case 12:x=1
break
case 11:t.$1(new B.bUC(s,r))
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
B.bUz.prototype={
$0(){return this.a.c="Enter a valid email address."},
$S:0}
B.bUA.prototype={
$0(){var x=this.a
x.b=!0
x.c=null},
$S:0}
B.bUB.prototype={
$0(){return this.a.b=!1},
$S:0}
B.bUC.prototype={
$0(){var x=this.b.r
if(x==null)x="Could not send invitation."
this.a.c=x},
$S:0}
B.bUc.prototype={
$0(){return this.a.b_6()},
$S:0}
B.bUd.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a.c.G(y.q).f
x=2
return A.b(A.cQ(new A.cO(v.b.y)),$async$$0)
case 2:u.N(D.d9N)
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bUe.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c.G(y.q).f
s=v.b
x=2
return A.b(new A.iP(new A.aq()).as1(s.a),$async$$0)
case 2:r=e
t.N(A.aL(null,null,null,null,null,C.k,null,A.c(r?"Re-sent invitation to "+s.b+".":"Could not resend invitation.",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
if(r)u.kJ()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bUf.prototype={
$0(){var x=0,w=A.j(y.H),v=this,u,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u=v.a
t=u.c.G(y.q).f
s=v.b
x=2
return A.b(new A.iP(new A.aq()).aav(s.a),$async$$0)
case 2:r=e
t.N(A.aL(null,null,null,null,null,C.k,null,A.c(r?"Revoked invite for "+s.b+" (seat freed).":"Could not revoke invite.",null,null,null,null,null,null,null,null),null,C.I,null,null,null,null,null,null,null,null,null,null))
if(r)u.kJ()
return A.h(null,w)}})
return A.i($async$$0,w)},
$S:1}
B.bUg.prototype={
$0(){return this.a.b_6()},
$S:0}
B.bUh.prototype={
$1(d){var x,w,v,u,t
y.r.a(d)
x=this.a
w=this.b
v=A.dy(x,0,A.e6(w.db,"count",y.S),A.B(x).c).dk(0)
u=v.length
t=A.a1(A.hw(null,new B.bUa(v,w),u,C.a7,null,!1),1)
x=x.length
return A.z(A.a([t,A.om(u<x,!1,"users",u,new B.bUb(w),x)],y.p),C.m,C.h,C.j,0,C.l)},
$S:264}
B.bUa.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null
y.r.a(d)
A.az(e)
x=this.a
if(!(e>=0&&e<x.length))return A.p(x,e)
w=x[e]
v=A.r(d).ax
x=this.b
u=w.c
t=x.aRs(u)
s=w.w
if(!(s>0)){r=t==null?h:t.r
s=r==null?0:r}q=w.x
if(!(q>0)){r=t==null?h:t.x
q=r==null?0:r}p=w.y
if(!(p>0)){r=t==null?h:t.y
p=r==null?0:r}o=w.z
if(!(o>0)){r=t==null?h:t.Q
o=r==null?J.ap(x.at,new B.bTW(w)).gH(0):r}n=w.r
if(!(n>0)){r=t==null?h:t.w
n=r==null?0:r}m=w.Q
m=m>0?m:J.ap(x.at,new B.bTX(w)).gH(0)
r=w.d
if(r==null){r=t==null?h:t.b
l=r}else l=r
if(l==null)l=u!=null?"Account #"+A.k(u):"None"
u=A.a_(12)
r=A.c(w.b,h,h,h,h,C.bT,h,h,h)
k=w.f
k=A.k(k==null?"None":k)
j=v.rx
i=y.p
j=A.E(A.a([D.aD5,C.aZ,A.a1(A.z(A.a([r,C.bz,A.c("User ID: "+w.a+" \u2022 Account: "+l+" \u2022 Default Portfolio: "+k,h,h,h,h,A.K(h,h,j==null?v.k3:j,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],i),C.u,C.h,C.j,0,C.l),1),A.au(h,h,h,E.B5,h,h,new B.bU2(x,w,t),h,h,h,"View All Linked Counts",h),A.au(h,h,h,C.dT,h,h,new B.bU3(x,w),h,h,h,"Edit User",h),A.au(h,h,h,A.R(C.bu,v.fy,h,h),h,h,new B.bU4(x,w),h,h,h,"Delete User",h)],i),C.m,C.h,C.j,0,h)
k=A.a([x.r7(s,!0,C.dk,"Properties",new B.bU5(x,w)),x.r7(q,!0,C.jb,"Buildings",new B.bU6(x,w)),x.r7(p,!0,C.cZ,"Units",new B.bU7(x,w)),x.r7(o,!0,C.jA,"Tenants",new B.bU8(x,w)),x.mB(n,C.AS,"Portfolios",new B.bU9(x,w)),x.mB(m,C.mV,"Contacts",new B.bTY(x,w))],i)
r=w.as
if(r>0)k.push(x.mB(r,C.cz,"Work Orders",new B.bTZ(x,w)))
r=w.at
if(r>0)k.push(x.mB(r,C.dX,"Time Logs",new B.bU_(x,w)))
r=w.ax
if(r>0)k.push(x.mB(r,C.dR,"Expenses",new B.bU0(x,w)))
return A.av(A.c3(!1,u,!0,new A.P(C.ao,A.z(A.a([j,C.V,A.a6(C.N,k,C.W,6,6)],i),C.u,C.h,C.j,0,C.l),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,new B.bU1(x,w,t),h,h,h,h,h,h,h),h,h,h,h,C.bA,h)},
$S:44}
B.bTW.prototype={
$1(d){y.G.a(d)
return d.r==this.a.c&&d.x===3},
$S:194}
B.bTX.prototype={
$1(d){return y.G.a(d).r==this.a.c},
$S:194}
B.bU1.prototype={
$0(){var x=this.a
return x.zV(new B.bTT(x,this.b,this.c))},
$S:0}
B.bTT.prototype={
$0(){return this.a.d.Us(this.b,this.c)},
$S:156}
B.bU2.prototype={
$0(){var x=this.a
return x.zV(new B.bTU(x,this.b,this.c))},
$S:0}
B.bTU.prototype={
$0(){return this.a.d.Us(this.b,this.c)},
$S:156}
B.bU3.prototype={
$0(){return this.a.T4(this.b)},
$S:0}
B.bU4.prototype={
$0(){return this.a.Po(this.b)},
$S:0}
B.bU5.prototype={
$0(){return this.a.ja(this.b.c,"/properties")},
$S:0}
B.bU6.prototype={
$0(){return this.a.ja(this.b.c,"/buildings")},
$S:0}
B.bU7.prototype={
$0(){return this.a.ja(this.b.c,"/units")},
$S:0}
B.bU8.prototype={
$0(){return this.a.aUy(2,this.b.c,3,"/tenants")},
$S:0}
B.bU9.prototype={
$0(){return this.a.ja(this.b.c,"/portfolios")},
$S:0}
B.bTY.prototype={
$0(){return this.a.ahs(2,this.b.c,"/admin?tab=2")},
$S:0}
B.bTZ.prototype={
$0(){return this.a.ja(this.b.c,"/work-orders")},
$S:0}
B.bU_.prototype={
$0(){return this.a.ja(this.b.c,"/time-logs")},
$S:0}
B.bU0.prototype={
$0(){return this.a.ja(this.b.c,"/financials")},
$S:0}
B.bUb.prototype={
$0(){var x=this.a,w=y.M.a(new B.bTV(x))
if(x.c!=null)x.l(w)
return null},
$S:0}
B.bTV.prototype={
$0(){return this.a.db+=25},
$S:0}
B.bTQ.prototype={
$0(){return this.a.b_5()},
$S:0}
B.bTR.prototype={
$0(){return this.a.b_5()},
$S:0}
B.bTS.prototype={
$1(d){var x,w,v,u,t
y.r.a(d)
x=this.a
w=this.b
v=A.dy(x,0,A.e6(w.dx,"count",y.S),A.B(x).c).dk(0)
u=v.length
t=A.a1(A.hw(null,new B.bTO(v,w),u,C.a7,null,!1),1)
x=x.length
return A.z(A.a([t,A.om(u<x,!1,"user details",u,new B.bTP(w),x)],y.p),C.m,C.h,C.j,0,C.l)},
$S:264}
B.bTO.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null
y.r.a(d)
A.az(e)
x=this.a
if(!(e>=0&&e<x.length))return A.p(x,e)
w=x[e]
v=A.r(d).ax
u=C.b.j(w.b+" "+w.c)
if(u.length===0)u="Contact #"+w.a
x=A.a_(12)
t=this.b
s=A.c(u,o,o,o,o,C.bT,o,o,o)
r=A.a(["ID: #"+w.a],y.s)
q=w.y
if(q!=null)r.push("Role: "+q)
q=w.w
if(q!=null)r.push("Account: "+q)
q=w.d
if(q!=null&&q.length!==0)r.push(q)
q=w.e
if(q!=null&&q.length!==0)r.push(q)
r=C.c.Y(r," \u2022 ")
q=v.rx
p=y.p
q=A.E(A.a([D.aD1,C.aZ,A.a1(A.z(A.a([s,C.bz,A.c(r,o,o,o,o,A.K(o,o,q==null?v.k3:q,o,o,o,o,o,o,o,o,13,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o)],p),C.u,C.h,C.j,0,C.l),1),A.au(o,o,o,E.B5,o,o,new B.bTB(t,w),o,o,o,"View All Linked Counts",o),A.au(o,o,o,C.dT,o,o,new B.bTC(t,w),o,o,o,"Edit User Detail",o),A.au(o,o,o,A.R(C.bu,v.fy,o,o),o,o,new B.bTG(t,w),o,o,o,"Delete User Detail",o)],p),C.m,C.h,C.j,0,o)
r=w.ay
r=A.a([t.r7(w.as,!0,C.dk,"Properties",new B.bTH(t,w)),t.r7(w.at,!0,C.jb,"Buildings",new B.bTI(t,w)),t.r7(w.ax,!0,C.cZ,"Units",new B.bTJ(t,w)),t.bvb(r,C.kG,r>0,"Leases",new B.bTK(t,w)),t.mB(w.cy,C.mQ,"Roles",new B.bTL(t,w))],p)
s=w.ch
if(s>0)r.push(t.mB(s,C.is,"Applications",new B.bTM(t,w)))
s=w.CW
if(s>0)r.push(t.mB(s,C.kI,"Pets",new B.bTN(t,w)))
s=w.cx
if(s>0)r.push(t.mB(s,C.f2,"Maintenance",new B.bTD(t,w)))
s=w.Q
if(s!=null&&s>0)r.push(t.r7(1,!0,D.K1,"Login User #"+A.k(s),new B.bTE(t,w)))
return A.av(A.c3(!1,x,!0,new A.P(C.ao,A.z(A.a([q,C.V,A.a6(C.N,r,C.W,6,6)],p),C.u,C.h,C.j,0,C.l),o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new B.bTF(t,w),o,o,o,o,o,o,o),o,o,o,o,C.bA,o)},
$S:44}
B.bTF.prototype={
$0(){var x=this.a
return x.zV(new B.bTy(x,this.b))},
$S:0}
B.bTy.prototype={
$0(){return this.a.d.Ut(this.b)},
$S:156}
B.bTB.prototype={
$0(){var x=this.a
return x.zV(new B.bTz(x,this.b))},
$S:0}
B.bTz.prototype={
$0(){return this.a.d.Ut(this.b)},
$S:156}
B.bTC.prototype={
$0(){return this.a.T3(this.b)},
$S:0}
B.bTG.prototype={
$0(){return this.a.Pp(this.b)},
$S:0}
B.bTH.prototype={
$0(){return this.a.ja(this.b.r,"/properties")},
$S:0}
B.bTI.prototype={
$0(){return this.a.ja(this.b.r,"/buildings")},
$S:0}
B.bTJ.prototype={
$0(){return this.a.ja(this.b.r,"/units")},
$S:0}
B.bTK.prototype={
$0(){return this.a.ja(this.b.r,"/leasing-hub")},
$S:0}
B.bTL.prototype={
$0(){return this.a.ja(this.b.r,"/owners")},
$S:0}
B.bTM.prototype={
$0(){return this.a.ja(this.b.r,"/applications")},
$S:0}
B.bTN.prototype={
$0(){return this.a.ja(this.b.r,"/pets")},
$S:0}
B.bTD.prototype={
$0(){return this.a.ja(this.b.r,"/maintenance-requests")},
$S:0}
B.bTE.prototype={
$0(){return this.a.ahs(1,this.b.r,"/admin?tab=1")},
$S:0}
B.bTP.prototype={
$0(){var x=this.a,w=y.M.a(new B.bTA(x))
if(x.c!=null)x.l(w)
return null},
$S:0}
B.bTA.prototype={
$0(){return this.a.dx+=25},
$S:0}
B.bRK.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bRL.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.p2
if(s==null)s=t.k2
x=A.a_(10)
w=t.to
if(w==null){w=t.L
if(w==null)w=t.k3}w=A.aW(w,1)
v=t.rx
return A.a7(u,A.z(A.a([A.c(d,u,u,u,u,A.K(u,u,v==null?t.k3:v,u,u,u,u,u,u,u,u,11,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.c(e,u,u,u,u,D.dh3,u,u,u)],y.p),C.u,C.h,C.J,0,C.l),C.C,u,u,new A.ab(s,u,w,x,u,u,C.F),u,u,u,u,C.cJ,u,u,u)},
$S:2473};(function aliases(){var x=B.ap6.prototype
x.bog=x.B})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ag_.prototype,"gaW4","bSy",1)
x(w,"gZH","kJ",0)
x(B.afZ.prototype,"gbWr","a34",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.aA,[B.zb,B.WQ])
w(A.iQ,[B.aXA,B.aXB,B.aXC,B.aXD,B.bSv,B.bRN,B.bSs,B.bSm,B.bSk,B.bSe,B.bT_,B.bSR,B.bSS,B.bST,B.bSU,B.bSM,B.bSB,B.bSC,B.bSD,B.bSE,B.bSF,B.bSG,B.bRU,B.bRV,B.bRW,B.bRX,B.bT2,B.bT3,B.bT4,B.bT5,B.bT6,B.bT8,B.bS0,B.bTx,B.bTc,B.bUy,B.bUn,B.bUo,B.bUp,B.bUq,B.bUr,B.bUs,B.bUI,B.bUE,B.bUh,B.bTW,B.bTX,B.bTS])
w(A.a0,[B.ap6,B.afZ])
v(B.ag_,B.ap6)
w(A.lC,[B.bSa,B.bS5,B.bS6,B.bS7,B.bS8,B.bS9,B.bS4,B.bSt,B.bRM,B.bSp,B.bSl,B.bSn,B.bSo,B.bSf,B.bSd,B.bSg,B.bSh,B.bSb,B.bSc,B.bS1,B.bS3,B.bS2,B.bSV,B.bSP,B.bSQ,B.bSW,B.bSX,B.bSN,B.bSO,B.bSH,B.bSy,B.bSA,B.bSz,B.bSI,B.bSJ,B.bSw,B.bSx,B.bRT,B.bRS,B.bRR,B.bRQ,B.bRP,B.bRY,B.bRO,B.bT1,B.bT7,B.bT0,B.bRZ,B.bTv,B.bTw,B.bTk,B.bT9,B.bTd,B.bTl,B.bTa,B.bTm,B.bTn,B.bTo,B.bTp,B.bTq,B.bTr,B.bTs,B.bTe,B.bTf,B.bTg,B.bTh,B.bTi,B.bTj,B.bTu,B.bTb,B.bUx,B.bUm,B.bUl,B.bUk,B.bUj,B.bUi,B.bUt,B.bUu,B.bUJ,B.bUD,B.bUF,B.bUG,B.bUz,B.bUA,B.bUB,B.bUC,B.bUc,B.bUd,B.bUe,B.bUf,B.bUg,B.bU1,B.bTT,B.bU2,B.bTU,B.bU3,B.bU4,B.bU5,B.bU6,B.bU7,B.bU8,B.bU9,B.bTY,B.bTZ,B.bU_,B.bU0,B.bUb,B.bTV,B.bTQ,B.bTR,B.bTF,B.bTy,B.bTB,B.bTz,B.bTC,B.bTG,B.bTH,B.bTI,B.bTJ,B.bTK,B.bTL,B.bTM,B.bTN,B.bTD,B.bTE,B.bTP,B.bTA,B.bRK])
w(A.qE,[B.bSu,B.bSr,B.bSq,B.bSj,B.bSi,B.bSZ,B.bSY,B.bSL,B.bSK,B.bS_,B.bTt,B.bUw,B.bUv,B.bUH,B.bUa,B.bTO,B.bRL])
x(B.ap6,A.eG)})()
A.o0(b.typeUniverse,JSON.parse('{"zb":{"aA":[],"x":[],"I":[]},"ag_":{"eG":["zb"],"a0":["zb"],"cz":[],"a0.T":"zb"},"WQ":{"aA":[],"x":[],"I":[]},"afZ":{"a0":["WQ"],"a0.T":"WQ"}}'))
var y=(function rtii(){var x=A.b2
return{D:x("lz"),L:x("zb"),G:x("u0"),k:x("u1"),j:x("dF<nv>"),e:x("b6"),r:x("a4"),N:x("V<m>"),c:x("V<v>"),n:x("V<v?>"),U:x("fr<nv>"),O:x("aZ<nv>()"),i:x("a5<lz>"),l:x("a5<u0>"),A:x("a5<u1>"),I:x("a5<V<m>>"),v:x("a5<V<v>>"),Y:x("a5<V<v?>>"),T:x("a5<aZ<U<aC>>>"),x:x("a5<+(v,W,m,m,v)>"),s:x("a5<m>"),W:x("a5<AH>"),p:x("a5<x>"),w:x("cy<KV>"),u:x("U<lz>"),J:x("U<u0>"),Z:x("U<u1>"),Q:x("U<aC>"),m:x("U<AH>"),_:x("U<@>"),P:x("Q<m,@>"),f:x("Q<@,@>"),K:x("aC"),C:x("HA"),R:x("m"),a:x("cd<m>"),q:x("np"),y:x("w"),z:x("@"),S:x("v"),g:x("U<@>?"),h:x("Q<m,@>?"),V:x("Q<@,@>?"),X:x("aC?"),t:x("v?"),b:x("~()?"),H:x("~"),M:x("~()"),E:x("~(~())")}})();(function constants(){var x=a.makeConstList
D.avP=new B.WQ(null)
D.dRm=new A.d("Loading Linked Records...",null,null,null,null,null,null,null,null,null,null)
D.d8c=new A.dq(null,100,C.cj,null)
D.avQ=new A.vu(null,D.dRm,null,D.d8c,null,null,null,null,null,!1,null)
D.awB=new A.ez(C.t6,C.t6,C.b7,C.b7)
D.baE=new A.A(C.mV,null,null,null,null)
D.aD1=new A.mv(D.baE,null,null,null,null)
D.aD5=new A.mv(C.na,null,null,null,null)
D.dny=new A.d("All Accounts",null,null,null,null,null,null,null,null,null,null)
D.aO3=new A.V(null,D.dny,C.S,null,y.n)
D.aSd=new A.aO(16,10,16,2)
D.dDP=new A.d("SaaS Onboarding & Free-to-Pro Conversion Funnel",null,C.FJ,null,null,null,null,null,null,null,null)
D.aVL=new A.by(1,C.ai,D.dDP,null)
D.b_k=new A.W(61137,"MaterialIcons",null,!1)
D.b_U=new A.W(61801,"MaterialIcons",null,!1)
D.K1=new A.W(61848,"MaterialIcons",null,!1)
D.b6M=new A.A(C.AE,16,null,null,null)
D.baM=new A.A(C.vr,17,null,null,null)
D.a1S=new A.A(C.mQ,18,null,null,null)
D.bcT=new A.A(C.L2,16,null,null,null)
D.be7=new A.A(C.vu,17,null,null,null)
D.bj2=new A.J(null,null,null,"User Name *",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bj6=new A.J(null,null,null,"Last Name *",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bkM=new A.J(null,null,null,"ASP.NET User ID (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.a3D=new A.J(null,null,null,"Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bpa=new A.J(null,null,null,"Cell Phone",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bpg=new A.J(null,null,null,"First Name *",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bpF=new A.J(null,null,null,"Workspace Role",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.bqM=new A.J(null,null,null,"Email Address *",null,null,null,null,null,null,"partner@example.ca",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,C.i6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.brS=new A.J(null,null,null,"Max Units",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.brY=new A.J(null,null,null,"Role Type (controls Owner/Manager dropdown eligibility)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.btt=new A.J(null,null,null,"Filter by Role",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.a1S,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.buH=new A.J(null,null,null,"Account Name *",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bwc=new A.J(null,null,null,"Default Portfolio ID",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxe=new A.J(null,null,null,"Seat Quota",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxt=new A.J(null,null,null,"Max Properties",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.bxE=new A.J(null,null,null,"Admin Notes / Billing Reference",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byz=new A.J(null,null,null,"Billing & Entitlement Status",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.byV=new A.J(null,null,null,"Subscription Plan Tier",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.b8G=new A.A(C.it,18,null,null,null)
D.bzh=new A.J(null,null,null,"Filter by Account",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,D.b8G,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.q,!0,null,null,null,null)
D.doj=new A.d("All Roles",null,null,null,null,null,null,null,null,null,null)
D.aPb=new A.V(null,D.doj,C.S,null,y.n)
D.dPg=new A.d("Owners / Admins",null,null,null,null,null,null,null,null,null,null)
D.aOK=new A.V(1,D.dPg,C.S,null,y.n)
D.dSd=new A.d("Managers",null,null,null,null,null,null,null,null,null,null)
D.aNU=new A.V(2,D.dSd,C.S,null,y.n)
D.dvf=new A.d("Tenants",null,null,null,null,null,null,null,null,null,null)
D.aMK=new A.V(3,D.dvf,C.S,null,y.n)
D.e1b=new A.d("Vendors",null,null,null,null,null,null,null,null,null,null)
D.aNv=new A.V(4,D.e1b,C.S,null,y.n)
D.bBB=x([D.aPb,D.aOK,D.aNU,D.aMK,D.aNv],y.Y)
D.ck0=x(["Active","Trialing","PastDue","Expired"],y.s)
D.dzi=new A.d("Free (1 Seat \u2022 Up to 2 Properties)",null,null,null,null,null,null,null,null,null,null)
D.aPk=new A.V("Free",D.dzi,C.S,null,y.N)
D.e2R=new A.d("Pro (5 Seats \u2022 SyncV2 & CRA T776 Suite)",null,null,null,null,null,null,null,null,null,null)
D.aNy=new A.V("Pro",D.e2R,C.S,null,y.N)
D.dJF=new A.d("Portfolio (15 Seats \u2022 Multi-Manager)",null,null,null,null,null,null,null,null,null,null)
D.aQq=new A.V("Portfolio",D.dJF,C.S,null,y.N)
D.e9z=new A.d("Enterprise (Unlimited Seats & Units)",null,null,null,null,null,null,null,null,null,null)
D.aKT=new A.V("Enterprise",D.e9z,C.S,null,y.N)
D.clj=x([D.aPk,D.aNy,D.aQq,D.aKT],y.I)
D.clr=x(["Free","Pro","Portfolio","Enterprise"],y.s)
D.apU=new A.fW("Unit QR Codes",C.vQ,null)
D.bgl=new A.A(C.JW,18,null,null,null)
D.apT=new A.fW("PIPEDA & PII Vault",D.bgl,null)
D.cn1=x([D.apU,D.apT],y.p)
D.anT=new G.T0(null,null,null)
D.coh=x([D.anT,F.PN],y.p)
D.dwY=new A.d("Active",null,null,null,null,null,null,null,null,null,null)
D.aOc=new A.V("Active",D.dwY,C.S,null,y.N)
D.dPQ=new A.d("Trialing",null,null,null,null,null,null,null,null,null,null)
D.aP3=new A.V("Trialing",D.dPQ,C.S,null,y.N)
D.e5v=new A.d("Past Due",null,null,null,null,null,null,null,null,null,null)
D.aPw=new A.V("PastDue",D.e5v,C.S,null,y.N)
D.duU=new A.d("Expired",null,null,null,null,null,null,null,null,null,null)
D.aKR=new A.V("Expired",D.duU,C.S,null,y.N)
D.cpi=x([D.aOc,D.aP3,D.aPw,D.aKR],y.I)
D.csq=x([],y.i)
D.abl=x([],y.l)
D.csr=x([],y.A)
D.d_m=new A.bf("CoOwner","Co-Owner / Equity Partner")
D.cZe=new A.bf("PropertyManager","Property Manager")
D.d0G=new A.bf("FieldCrew","Field Crew / Technician")
D.cZb=new A.bf("Bookkeeper","Bookkeeper / Tax Preparer (Read-Only)")
D.cu6=x([D.d_m,D.cZe,D.d0G,D.cZb],A.b2("a5<+(m,m)>"))
D.OO=new A.bc([1,"Owner / Landlord",2,"Property Manager",3,"Tenant",4,"Vendor / Contractor",5,"Occupant",6,"Applicant"],A.b2("bc<v,m>"))
D.dHT=new A.d("Invite Team Member by Email",null,null,null,null,null,null,null,null,null,null)
D.aUC=new A.by(1,C.ai,D.dHT,null)
D.cpf=x([C.rc,C.ap,D.aUC],y.p)
D.d3P=new A.cU(C.at,C.h,C.j,C.m,null,C.l,null,0,D.cpf,null)
D.dHO=new A.d("Inspecting linked Properties, Buildings, Units, Tenants...",null,null,null,null,null,null,null,null,null,null)
D.ctj=x([C.mz,C.Z,D.dHO],y.p)
D.aHj=new A.hB(C.U,C.c3,C.j,C.m,null,C.l,null,0,D.ctj,null)
D.d8f=new A.dq(null,120,D.aHj,null)
D.drA=new A.d("Invitation link copied to clipboard.",null,null,null,null,null,null,null,null,null,null)
D.d9N=new A.bo(D.drA,null,null,null,null,null,null,null,null,null,null,null,null,C.I,!1,null,null,null,C.k,null)
D.dh3=new A.ax(!0,null,null,null,null,null,14.5,C.b4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dmZ=new A.d("Save Entitlements",null,null,null,null,null,null,null,null,null,null)
D.dr_=new A.d("Acquisition Channels:",null,C.k2,null,null,null,null,null,null,null,null)
D.dBp=new A.d("Canadian CRA T776 / T5018 Tax Suite",null,null,null,null,null,null,null,null,null,null)
D.dBL=new A.d("Create User",null,null,null,null,null,null,null,null,null,null)
D.dDj=new A.d("QuickBooks Online Autopilot",null,null,null,null,null,null,null,null,null,null)
D.dI2=new A.d("Invite Team Member",null,null,null,null,null,null,null,null,null,null)
D.dIu=new A.d("Checking Linked Records...",null,null,null,null,null,null,null,null,null,null)
D.dJe=new A.d("Clear Filters",null,null,null,null,null,null,null,null,null,null)
D.dMR=new A.d("Create Account",null,null,null,null,null,null,null,null,null,null)
D.dSn=new A.d("Top Upgrade Gate Triggers:",null,C.k2,null,null,null,null,null,null,null,null)
D.dVg=new A.d("Linked Items Breakdown (click any row to view):",null,C.cn,null,null,null,null,null,null,null,null)
D.e1W=new A.d("Return to Dashboard",null,null,null,null,null,null,null,null,null,null)
D.e20=new A.d("Sends a secure 7-day invitation link (/accept-invite) so your teammate can set their password and join this workspace directly.",null,C.Fx,null,null,null,null,null,null,null,null)
D.e2m=new A.d("Multi-Device SyncV2 & Live Hub",null,null,null,null,null,null,null,null,null,null)
D.e2I=new A.d("Create User Detail",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["NPqqJM7D35vaocEFNutll6wbRVI="]=a.current})($__dart_deferred_initializers__);