((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
fNR(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=J.ac(d),h=i.h(d,"keyRing")
if(h==null)h=i.h(d,"KeyRing")
y.L.a(h)
x=h==null?B.aV:h
h=i.h(d,"activeDekKeyId")
if(h==null)h=i.h(d,"ActiveDekKeyId")
h=J.o(h==null?"k1":h)
w=i.h(d,"masterKekId")
if(w==null)w=i.h(d,"MasterKekId")
w=J.o(w==null?"kek-v1":w)
v=i.h(d,"splitKeyEnvironmentConfigured")
J.D(v==null?i.h(d,"SplitKeyEnvironmentConfigured"):v,!0)
v=i.h(d,"retentionDaysAfterDecision")
if(v==null)v=i.h(d,"RetentionDaysAfterDecision")
v=A.eu(v==null?30:v)
u=i.h(d,"autoPurgeEnabled")
if(u==null)u=i.h(d,"AutoPurgeEnabled")
u=J.D(u==null?!0:u,!0)
t=i.h(d,"requireTwoFactorEmailOtp")
if(t==null)t=i.h(d,"RequireTwoFactorEmailOtp")
t=J.D(t==null?!1:t,!0)
s=i.h(d,"trustedDeviceRememberDays")
if(s==null)s=i.h(d,"TrustedDeviceRememberDays")
s=A.eu(s==null?30:s)
r=i.h(d,"enableIdleSessionTimeout")
if(r==null)r=i.h(d,"EnableIdleSessionTimeout")
r=J.D(r==null?!1:r,!0)
q=i.h(d,"idleSessionTimeoutMinutes")
if(q==null)q=i.h(d,"IdleSessionTimeoutMinutes")
q=A.eu(q==null?20:q)
p=i.h(d,"encryptedApplicationsCount")
p=A.eu(p==null?i.h(d,"EncryptedApplicationsCount"):p)
o=i.h(d,"pipedaPurgedApplicationsCount")
o=A.eu(o==null?i.h(d,"PipedaPurgedApplicationsCount"):o)
n=i.h(d,"encryptedUserDetailsCount")
n=A.eu(n==null?i.h(d,"EncryptedUserDetailsCount"):n)
m=i.h(d,"encryptedUnitLockboxesCount")
m=A.eu(m==null?i.h(d,"EncryptedUnitLockboxesCount"):m)
l=i.h(d,"watchlistTotalCount")
l=A.eu(l==null?i.h(d,"WatchlistTotalCount"):l)
k=i.h(d,"watchlistDeclinedCount")
k=A.eu(k==null?i.h(d,"WatchlistDeclinedCount"):k)
j=i.h(d,"auditRevealEventsCount")
A.eu(j==null?i.h(d,"AuditRevealEventsCount"):j)
i=J.b4(x,y.f)
j=i.$ti
j=A.b_(i,j.i("CD(q.E)").a(new C.bqa()),j.i("q.E"),y.S)
i=A.t(j,A.F(j).i("q.E"))
return new C.abV(h,w,v,u,t,s,r,q,p,o,n,m,l,k,i)},
fFU(d){var x,w,v,u,t,s,r,q,p,o=d.h(0,"retainedFingerprints")
if(o==null)o=d.h(0,"RetainedFingerprints")
y.L.a(o)
x=o==null?B.aV:o
o=d.h(0,"id")
o=A.eu(o==null?d.h(0,"Id"):o)
w=d.h(0,"applicationId")
A.eu(w==null?d.h(0,"ApplicationId"):w)
w=d.h(0,"propertyName")
if(w==null)w=d.h(0,"PropertyName")
w=J.o(w==null?"":w)
v=d.h(0,"unitName")
if(v==null)v=d.h(0,"UnitName")
v=J.o(v==null?"":v)
u=d.h(0,"applicantDisplayName")
if(u==null)u=d.h(0,"ApplicantDisplayName")
u=J.o(u==null?"Applicant":u)
t=d.h(0,"decisionOutcome")
if(t==null)t=d.h(0,"DecisionOutcome")
t=J.o(t==null?"Submitted":t)
s=d.h(0,"decisionReason")
if(s==null)s=d.h(0,"DecisionReason")
s=J.o(s==null?"":s)
r=J.bb(x,new C.aZQ(),y.N)
r=A.t(r,r.$ti.i("Y.E"))
q=d.h(0,"rawPiiPurged")
q=J.D(q==null?d.h(0,"RawPiiPurged"):q,!0)
p=d.h(0,"updatedAtUtc")
if(p==null)p=d.h(0,"UpdatedAtUtc")
J.o(p==null?"":p)
return new C.EX(o,w,v,u,t,s,r,q)},
aXJ(d){var x=0,w=A.j(y.b),v,u=2,t=[],s,r,q,p,o
var $async$aXJ=A.e(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(new A.aq().a7(0,"/api/v1/security-governance/summary"),$async$aXJ)
case 7:s=f
if(s.b===200){q=s
q=A.M(A.L(q.e)).v(0,q.w).length!==0}else q=!1
if(q){q=s
r=B.A.J(0,A.M(A.L(q.e)).v(0,q.w),null)
if(y.P.b(r)){q=C.fNR(r)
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
return A.i($async$aXJ,w)},
aXH(d,e){return C.fFe(d,e)},
fFe(d,e){var x=0,w=A.j(y.Q),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aXH=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
p=B.b.j(e)
s=p.length!==0?"?search="+A.bQ(1,p,B.ac,!0):""
x=7
return A.b(new A.aq().a7(0,"/api/v1/security-governance/audit-logs"+A.k(s)),$async$aXH)
case 7:r=g
if(r.b===200){p=r
p=A.M(A.L(p.e)).v(0,p.w).length!==0}else p=!1
if(p){p=r
q=B.A.J(0,A.M(A.L(p.e)).v(0,p.w),null)
if(y.j.b(q)){p=J.b4(q,y.f)
o=p.$ti
o=A.b_(p,o.i("GO(q.E)").a(new C.aXI()),o.i("q.E"),y.n)
p=A.t(o,A.F(o).i("q.E"))
v=p
x=1
break}}u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:v=D.aaX
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXH,w)},
aXF(d,e){var x=null
return C.fFd(d,e)},
fFd(d,e){var x=0,w=A.j(y.g),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aXF=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:m=null
u=4
s=A.a(["declinedOnly="+e],y.s)
if(m!=null){o=B.b.j(m)
o=o.gaL(o)}else o=!1
if(o)J.aw(s,"search="+A.bQ(1,B.b.j(m),B.ac,!0))
r=J.fb(s,"&")
x=7
return A.b(new A.aq().a7(0,"/api/v1/security-governance/watchlist?"+A.k(r)),$async$aXF)
case 7:q=g
if(q.b===200){s=q
s=A.M(A.L(s.e)).v(0,s.w).length!==0}else s=!1
if(s){s=q
p=B.A.J(0,A.M(A.L(s.e)).v(0,s.w),null)
if(y.j.b(p)){s=J.b4(p,y.f)
o=s.$ti
o=A.b_(s,o.i("EX(q.E)").a(new C.aXG()),o.i("q.E"),y.J)
s=A.t(o,A.F(o).i("q.E"))
v=s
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
case 6:v=D.aaW
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXF,w)},
aXE(d,e){return C.fFb(d,e)},
fFb(d,e){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$aXE=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(new A.aq().cI(0,"/api/v1/security-governance/watchlist/"+e),$async$aXE)
case 7:s=g
r=s.b===200||s.b===204
v=r
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXE,w)},
aXN(d,e,f){return C.fFj(d,e,f)},
fFj(d,e,f){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$aXN=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(new A.aq().a4("/api/v1/security-governance/retention-policy",A.at(["retentionDaysAfterDecision",f,"autoPurgeEnabled",e],y.N,y.z)),$async$aXN)
case 7:s=h
r=s.b
v=r===200
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXN,w)},
aXM(d,e,f,g,h){return C.fFi(d,e,f,g,h)},
fFi(d,e,f,g,h){var x=0,w=A.j(y.y),v,u=2,t=[],s,r,q,p
var $async$aXM=A.e(function(i,j){if(i===1){t.push(j)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(new A.aq().a4("/api/v1/security-governance/access-policy",A.at(["requireTwoFactorEmailOtp",g,"trustedDeviceRememberDays",h,"enableIdleSessionTimeout",e,"idleSessionTimeoutMinutes",f],y.N,y.z)),$async$aXM)
case 7:s=j
r=s.b
v=r===200
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXM,w)},
aXL(d,e,f){return C.fFg(d,e,f)},
fFg(d,e,f){var x=0,w=A.j(y.I),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aXL=A.e(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=A.C(y.N,y.z)
r="retentionDaysOverride"
q=f
if(q!=null)J.u(s,r,q)
if(e.length!==0)J.u(s,"reason",e)
x=7
return A.b(new A.aq().a4("/api/v1/security-governance/purge-expired",s),$async$aXL)
case 7:p=h
if(p.b===200){s=p
s=A.M(A.L(s.e)).v(0,s.w).length!==0}else s=!1
if(s){s=p
o=B.A.J(0,A.M(A.L(s.e)).v(0,s.w),null)
if(y.f.b(o)){s=J.l(o,"purgedApplicationsCount")
s=A.eu(s==null?J.l(o,"PurgedApplicationsCount"):s)
v=s
x=1
break}}u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXL,w)},
aXK(d,e){var x=null
return C.fFf(d,e)},
fFf(d,e){var x=0,w=A.j(y.u),v,u=2,t=[],s,r,q,p,o,n
var $async$aXK=A.e(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:o=null
u=4
s=A.C(y.N,y.z)
if(o!=null&&B.b.gaL(o))J.u(s,"newKeyId",o)
if(e.length!==0)J.u(s,"reason",e)
x=7
return A.b(new A.aq().a4("/api/v1/security-governance/rotate-key",s),$async$aXK)
case 7:r=g
if(r.b===200){s=r
s=A.M(A.L(s.e)).v(0,s.w).length!==0}else s=!1
if(s){s=r
q=B.A.J(0,A.M(A.L(s.e)).v(0,s.w),null)
if(y.f.b(q)){s=J.l(q,"activeKeyId")
if(s==null)s=J.l(q,"ActiveKeyId")
s=s==null?null:J.o(s)
v=s
x=1
break}}u=2
x=6
break
case 4:u=3
n=t.pop()
x=6
break
case 3:x=2
break
case 6:v=null
x=1
break
case 1:return A.h(v,w)
case 2:return A.f(t.at(-1),w)}})
return A.i($async$aXK,w)},
CD:function CD(d,e){this.a=d
this.d=e},
abV:function abV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=p
_.ax=q
_.ch=r},
bqa:function bqa(){},
GO:function GO(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l},
EX:function EX(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
aZQ:function aZQ(){},
aXI:function aXI(){},
aXG:function aXG(){},
a_G:function a_G(d){this.a=d},
akF:function akF(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=!0
_.as=!1
_.at=!0
_.CW=_.ch=_.ay=_.ax=!1
_.cx=null
_.cy=l
_.db=m
_.dx=n
_.c=_.a=null},
dPk:function dPk(d){this.a=d},
dPl:function dPl(d,e,f){this.a=d
this.b=e
this.c=f},
dPi:function dPi(d){this.a=d},
dPj:function dPj(d){this.a=d},
dPo:function dPo(d){this.a=d},
dPm:function dPm(d){this.a=d},
dPn:function dPn(d){this.a=d},
dPp:function dPp(d){this.a=d},
dPq:function dPq(d){this.a=d},
dPD:function dPD(d){this.a=d},
dPE:function dPE(d){this.a=d},
dPd:function dPd(d){this.a=d},
dPe:function dPe(d){this.a=d},
dPB:function dPB(d){this.a=d},
dPC:function dPC(d){this.a=d},
dPt:function dPt(d,e){this.a=d
this.b=e},
dPr:function dPr(d){this.a=d},
dPs:function dPs(d){this.a=d},
dPu:function dPu(d){this.a=d},
dPv:function dPv(d){this.a=d},
dPF:function dPF(d){this.a=d},
dPG:function dPG(d){this.a=d},
dPy:function dPy(d){this.a=d},
dPw:function dPw(d){this.a=d},
dPx:function dPx(d){this.a=d},
dPz:function dPz(d){this.a=d},
dPA:function dPA(d){this.a=d},
dPh:function dPh(d){this.a=d},
dPf:function dPf(d){this.a=d},
dPg:function dPg(d){this.a=d},
dPL:function dPL(){},
dPM:function dPM(d){this.a=d},
dPK:function dPK(d,e){this.a=d
this.b=e},
dPN:function dPN(d){this.a=d},
dPJ:function dPJ(d,e){this.a=d
this.b=e},
dPO:function dPO(d,e){this.a=d
this.b=e},
dPP:function dPP(d,e){this.a=d
this.b=e},
dPQ:function dPQ(d){this.a=d},
dPI:function dPI(d,e){this.a=d
this.b=e},
dPR:function dPR(d){this.a=d},
dPH:function dPH(d,e){this.a=d
this.b=e},
dPS:function dPS(d,e){this.a=d
this.b=e},
dPT:function dPT(d){this.a=d}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[20],C)
D=c[26]
C.CD.prototype={}
C.abV.prototype={}
C.GO.prototype={
gbm(d){return this.a}}
C.EX.prototype={
gbm(d){return this.a},
gbw(d){return this.c},
gbF(){return this.d}}
C.a_G.prototype={
a0(){var x=$.ar()
return new C.akF(new A.PE(new A.aq()),new A.iP(new A.aq()),new A.H(new A.as("30",B.R,B.P),x),new A.H(new A.as("30",B.R,B.P),x),new A.H(new A.as("20",B.R,B.P),x),new A.H(B.M,x),new A.H(B.M,x),new A.H(B.M,x),B.aaV,D.aaW,D.aaX)}}
C.akF.prototype={
a9(){this.ac()
this.y.sT(0,A.fzm())
this.mH()},
B(){var x=this,w=x.f,v=w.K$=$.ar()
w.I$=0
w=x.r
w.K$=v
w.I$=0
w=x.w
w.K$=v
w.I$=0
w=x.x
w.K$=v
w.I$=0
w=x.y
w.K$=v
w.I$=0
w=x.z
w.K$=v
w.I$=0
x.af()},
mH(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$mH=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:if(u.c==null){x=1
break}u.l(new C.dPk(u))
t=u.d
s=u.e
x=3
return A.b(A.d4(A.a([C.aXJ(t),C.aXF(t,u.ch),C.aXH(t,u.x.a.a),s.aqk(),s.VJ()],y.T),y.z),$async$mH)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dPl(u,y.b.a(J.l(r,0)),r))
case 1:return A.h(v,w)}})
return A.i($async$mH,w)},
a0b(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a0b=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dPi(u))
t=u.c.G(y.q).f
s=u.e
x=3
return A.b(s.tp(B.b.j(u.y.a.a)),$async$a0b)
case 3:r=e
x=4
return A.b(u.mH(),$async$a0b)
case 4:if(u.c==null){x=1
break}u.l(new C.dPj(u))
if(r)s="Registered Biometric / Phone PIN Passkey! You can now sign in with 1 tap."
else{s=s.b
if(s==null)s="Passkey enrollment cancelled."}t.N(A.aL(null,null,null,null,null,B.k,null,A.c(s,null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a0b,w)},
RT(d){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$RT=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:r=u.c
r.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dPo(d),r,null,!0,!0,y.y),$async$RT)
case 3:if(f!==!0||u.c==null){x=1
break}u.l(new C.dPp(u))
t=u.c.G(y.q).f
r=u.e
x=4
return A.b(r.ao0(d.a),$async$RT)
case 4:s=f
x=5
return A.b(u.mH(),$async$RT)
case 5:if(u.c==null){x=1
break}u.l(new C.dPq(u))
if(s)r='Removed passkey "'+d.b+'".'
else{r=r.b
if(r==null)r="Could not remove passkey."}t.N(A.aL(null,null,null,null,null,B.k,null,A.c(r,null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$RT,w)},
a4_(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p
var $async$a4_=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=u.z
p=B.b.j(q.a.a)
u.l(new C.dPD(u))
t=u.c.G(y.q).f
s=u.e
x=3
return A.b(s.Fl(p),$async$a4_)
case 3:r=e
if(r)q.bQ(0,B.bd)
x=4
return A.b(u.mH(),$async$a4_)
case 4:if(u.c==null){x=1
break}u.l(new C.dPE(u))
if(r)q="Quick Sign-In PIN saved on this device!"
else{q=s.b
if(q==null)q="Enter a 4 to 8 digit PIN."}t.N(A.aL(null,null,null,null,null,B.k,null,A.c(q,null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a4_,w)},
a_h(){var x=0,w=A.j(y.H),v,u=this,t
var $async$a_h=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:u.l(new C.dPd(u))
t=u.c.G(y.q).f
x=3
return A.b(u.e.a7n(),$async$a_h)
case 3:x=4
return A.b(u.mH(),$async$a_h)
case 4:if(u.c==null){x=1
break}u.l(new C.dPe(u))
t.N(D.dcg)
case 1:return A.h(v,w)}})
return A.i($async$a_h,w)},
Sf(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$Sf=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=A.aF(B.b.j(u.r.a.a),null)
o=B.r.am(p==null?30:p,1,365)
p=A.aF(B.b.j(u.w.a.a),null)
t=B.r.am(p==null?20:p,2,720)
u.l(new C.dPB(u))
s=u.c.G(y.q).f
p=u.ax
x=3
return A.b(C.aXM(u.d,u.ay,t,p,o),$async$Sf)
case 3:r=e
x=r?4:5
break
case 4:x=6
return A.b(A.Xe(u.ay,t),$async$Sf)
case 6:case 5:x=7
return A.b(u.mH(),$async$Sf)
case 7:if(u.c==null){x=1
break}u.l(new C.dPC(u))
if(r){p=u.ax?"ON":"OFF"
q=u.ay?"ON ("+t+"m)":"OFF"
q="Saved Account Access Security Policy (2FA: "+p+", Idle Auto-Lock: "+q+")."
p=q}else p="Could not save Account Access Security Policy."
s.N(A.aL(null,null,null,null,null,B.k,null,A.c(p,null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$Sf,w)},
S7(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q,p,o
var $async$S7=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:p=u.cx
o=p==null?null:p.a
if(o==null)o="current DEK"
t=new A.H(B.M,$.ar())
p=u.c
p.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dPt(o,t),p,null,!0,!0,y.y),$async$S7)
case 3:if(e!==!0||u.c==null){x=1
break}s=B.b.j(t.a.a)
u.l(new C.dPu(u))
r=u.c.G(y.q).f
p=s.length===0?"Admin Console AES-256-GCM DEK Rotation":s
x=4
return A.b(C.aXK(u.d,p),$async$S7)
case 4:q=e
x=5
return A.b(u.mH(),$async$S7)
case 5:if(u.c==null){x=1
break}u.l(new C.dPv(u))
r.N(A.aL(null,null,null,null,null,B.k,null,A.c(q!=null?'Rotated active AES-256-GCM DEK to "'+q+'" in RE.KeyRing (prior keys retained for dual-read decryption).':"Could not rotate DEK \u2014 verify CoreApi connection.",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$S7,w)},
a40(){var x=0,w=A.j(y.H),v,u=this,t,s,r
var $async$a40=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:r=A.aF(B.b.j(u.f.a.a),null)
if(r==null)r=30
u.l(new C.dPF(u))
t=u.c.G(y.q).f
x=3
return A.b(C.aXN(u.d,u.at,r),$async$a40)
case 3:s=e
x=4
return A.b(u.mH(),$async$a40)
case 4:if(u.c==null){x=1
break}u.l(new C.dPG(u))
t.N(A.aL(null,null,null,null,null,B.k,null,A.c(s?"Saved PIPEDA post-decision auto-purge policy ("+r+" days).":"Could not save PIPEDA retention policy.",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$a40,w)},
Sd(){var x=0,w=A.j(y.H),v,u=this,t,s,r,q
var $async$Sd=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:q=A.aF(B.b.j(u.f.a.a),null)
if(q==null)q=30
t=u.c
t.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dPy(q),t,null,!0,!0,y.y),$async$Sd)
case 3:if(e!==!0||u.c==null){x=1
break}u.l(new C.dPz(u))
s=u.c.G(y.q).f
x=4
return A.b(C.aXL(u.d,"Manual PIPEDA Purge Sweep from Flutter Admin Console",q),$async$Sd)
case 4:r=e
x=5
return A.b(u.mH(),$async$Sd)
case 5:if(u.c==null){x=1
break}u.l(new C.dPA(u))
s.N(A.aL(null,null,null,null,null,B.k,null,A.c(r!=null?"PIPEDA Purge Sweep complete: scrubbed raw SIN/DL from "+A.k(r)+" decided application(s) while retaining one-way watchlist hashes.":"Could not execute PIPEDA purge sweep.",null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 1:return A.h(v,w)}})
return A.i($async$Sd,w)},
Py(d){var x=0,w=A.j(y.H),v,u=this,t,s
var $async$Py=A.e(function(e,f){if(e===1)return A.f(f,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.aN(null,null,!0,null,new C.dPh(d),s,null,!0,!0,y.y),$async$Py)
case 3:if(f!==!0||u.c==null){x=1
break}t=u.c.G(y.q).f
x=6
return A.b(C.aXE(u.d,d.a),$async$Py)
case 6:x=f?4:5
break
case 4:x=7
return A.b(u.mH(),$async$Py)
case 7:if(u.c==null){x=1
break}t.N(A.aL(null,null,null,null,null,B.k,null,A.c('Removed watchlist entry for "'+d.e+'".',null,null,null,null,null,null,null,null),null,B.I,null,null,null,null,null,null,null,null,null,null))
case 5:case 1:return A.h(v,w)}})
return A.i($async$Py,w)},
P(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1="\u2022"
if(d.Q)return B.cj
x=d.cx
if(x==null)x=D.cXD
w=A.r(a2)
v=w.ax.b
u=A.R(B.ZF,v,a0,a0)
t=w.ok
s=t.w
r=y.p
s=A.E(A.a([u,B.ap,new A.cw(1,B.aK,A.c("Canadian PIPEDA & Split-Key AES-256-GCM Governance Vault",a0,a0,a0,a0,s==null?a0:s.aP(B.K),a0,a0,a0),a0)],r),B.m,B.h,B.J,0,a0)
u=d.gbVN()
s=A.a([A.a6(B.am,A.a([s,A.E(A.a([A.bh(B.w7,a0,D.dxj,d.as?a0:d.gbZj(),a0),B.O,A.au(a0,a0,a0,B.d_,a0,a0,u,a0,a0,a0,"Refresh Security Vault",a0)],r),B.m,B.h,B.J,0,a0)],r),B.Y,8,10),B.Q,A.a6(B.N,A.a([A.bi(B.a1K,a0,A.c("Active DEK: "+x.a+" (Master: "+x.b+")",a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0,a0,a0,a0,a0),A.bi(B.Bb,a0,A.c("Encrypted Apps: "+x.y+" ("+x.z+" PIPEDA Purged)",a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0,a0,a0,a0,a0),A.bi(D.b7R,a0,A.c("Encrypted Contacts: "+x.Q+" \u2022 Lockboxes: "+x.as,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0,a0,a0,a0,a0),A.bi(D.b4y,a0,A.c("Watchlist Hashes: "+x.at+" ("+x.ax+" Declined)",a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0,a0,a0,a0,a0)],r),B.W,8,10)],r)
q=x.ch
if(q.length!==0){p=A.B(q)
B.c.q(s,A.a([B.V,A.c("SQL KeyRing ([RE].[KeyRing]): "+new A.y(q,p.i("m(1)").a(new C.dPL()),p.i("y<1,m>")).Y(0," \u2022 "),a0,a0,a0,a0,t.Q,a0,a0,a0)],r))}s=A.av(new A.P(B.a7,A.z(s,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)
q=A.R(B.i4,v,a0,a0)
t=t.x
p=t==null
o=A.a1(A.c("Optional Account & Access Security Guardrails (Landlords & Property Managers)",a0,a0,a0,a0,p?a0:t.aP(B.K),a0,a0,a0),1)
q=A.a([A.E(A.a([q,B.O,o,A.aV(B.fv,a0,D.e5D,d.as?a0:d.gbZU(),a0)],r),B.m,B.h,B.j,0,a0),B.aa,D.e6R,B.cI,A.dK(a0,B.X,a0,a0,new C.dPM(d),B.Bh,a0,D.dYA,a0,D.dw_,d.ax)],r)
if(d.ax)q.push(new A.P(B.bM,A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.r,a0,a0,a0,a0,a0,2,D.bp6,B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,B.aN,a0,a0,a0,1,a0,a0,!1,a1,a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,240),a0))
q.push(A.dK(a0,B.X,a0,a0,new C.dPN(d),B.a1l,a0,D.e3Y,a0,D.dnN,d.ay))
if(d.ay)q.push(new A.P(B.ec,A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.w,a0,a0,a0,a0,a0,2,D.byJ,B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,B.aN,a0,a0,a0,1,a0,a0,!1,a1,a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,240),a0))
q=A.av(new A.P(B.a7,A.z(q,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)
v=A.R(B.oH,v,a0,a0)
o=A.a1(A.c("Biometric / Phone PIN Passkeys & Quick Sign-In (Existing Users)",a0,a0,a0,a0,p?a0:t.aP(B.K),a0,a0,a0),1)
v=A.a([A.E(A.a([v,B.O,o,A.aG(B.a27,a0,D.dKi,d.as?a0:new C.dPO(d,a2),a0)],r),B.m,B.h,B.j,0,a0),B.aa,D.dIA,B.cI],r)
if(A.Pm()){o=A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.y,a0,a0,a0,a0,a0,2,D.byc,B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,a0,a0,a0,a0,1,a0,a0,!1,a1,a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,280)
B.c.q(v,A.a([A.a6(B.N,A.a([o,A.aV(B.a1T,a0,D.dq8,d.as?a0:d.gbDL(),a0)],r),B.Y,10,10),B.H],r))}if(J.bK(d.cy)){o=A.a([A.c("Enrolled Passkeys ("+J.ai(d.cy)+"):",a0,a0,a0,a0,B.bN,a0,a0,a0),B.aa],r)
for(n=J.an(d.cy);n.u();){m=n.gF(n)
l=A.c(m.b,a0,a0,a0,a0,a0,a0,a0,a0)
k=B.c.gS(m.c.split("T"))
j=m.d
j=j!=null?" \u2022 Last used: "+B.c.gS(j.split("T")):""
j=A.c("Added: "+k+j,a0,a0,a0,a0,a0,a0,a0,a0)
o.push(new A.c2(D.bdU,l,j,A.au(a0,a0,a0,D.b8E,a0,a0,d.as?a0:new C.dPP(d,m),a0,a0,a0,"Remove Passkey",a0),a0,!0,a0,a0,a0,a0,B.X,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}o.push(B.kr)
B.c.q(v,o)}o=A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.z,a0,a0,a0,a0,a0,2,A.bk(a0,B.q,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0,d.CW?"Update Quick PIN (4\u20138 digits)":"Set Quick PIN (4\u20138 digits)",!0,!0,!1,a0,B.BG,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,B.aN,a0,a0,a0,1,a0,a0,!0,a1,a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,220)
n=d.as?a0:d.gc_k()
o=A.a([o,A.bh(B.lY,a0,A.c(d.CW?"Update Quick PIN":"Enable Quick PIN",a0,a0,a0,a0,a0,a0,a0,a0),n,a0)],r)
if(d.CW)o.push(A.bO(B.kX,D.dQ_,d.as?a0:d.gbzz(),a0))
v.push(A.a6(B.N,o,B.Y,10,10))
v=A.av(new A.P(B.a7,A.z(v,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)
o=A.c('PIPEDA "Collect, Screen, Purge" Post-Decision Retention Policy',a0,a0,a0,a0,p?a0:t.aP(B.K),a0,a0,a0)
n=A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.f,a0,a0,a0,a0,a0,2,D.byf,B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,B.aN,a0,a0,a0,1,a0,a0,!1,a1,a0,a0,a0,a0,a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,180)
m=A.E(A.a([A.HU(a0,a0,a0,a0,!1,B.n,a0,a0,a0,a0,a0,a0,new C.dPQ(d),a0,a0,a0,a0,a0,a0,a0,a0,d.at),D.e50],r),B.m,B.h,B.J,0,a0)
l=d.as
k=A.aG(B.fv,a0,B.as2,l?a0:d.gc_l(),a0)
o=A.av(new A.P(B.a7,A.z(A.a([o,B.aa,D.dT6,B.H,A.a6(B.N,A.a([n,m,k,A.aV(B.vK,a0,D.eaz,l?a0:d.gbZA(),a0)],r),B.Y,10,12)],r),B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)
n=J.ai(d.db)
m=p?a0:t.aP(B.K)
m=A.a([A.E(A.a([A.a1(A.c("One-Way Applicant Identity Watchlist ("+n+")",a0,a0,a0,a0,m,a0,a0,a0),1),A.cT(a0,a0,D.dJP,new C.dPR(d),d.ch,a0,a0,a0)],r),B.m,B.h,B.j,0,a0),B.aY],r)
if(J.bD(d.db))m.push(D.cVg)
else for(n=J.ks(d.db,20),l=n.$ti,n=new A.cu(n,n.gH(0),l.i("cu<Y.E>")),k=y.s,l=l.i("Y.E");n.u();){j=n.d
if(j==null)j=l.a(j)
i=j.f
h=i.toLowerCase()==="declined"?B.Ab:B.dI
h=A.R(h,i.toLowerCase()==="declined"?B.e9:B.au,a0,a0)
g=j.e
f=j.x?" \u2022 Raw SIN/DL Purged":""
f=A.c(g+" \u2014 "+i+f,a0,a0,a0,a0,B.az,a0,a0,a0)
i=A.a([],k)
g=j.c
if(g.length!==0){e=j.d
i.push(g+(e.length!==0?" ("+e+")":""))}g=j.w
if(g.length!==0)i.push("Signals: "+B.c.Y(g,", "))
g=j.r
if(g.length!==0)i.push("Reason: "+g)
i=A.c(B.c.Y(i," \u2022 "),a0,a0,a0,a0,a0,a0,a0,a0)
m.push(new A.c2(h,f,i,A.au(a0,a0,a0,B.eh,a0,a0,d.as?a0:new C.dPS(d,j),a0,a0,a0,"Remove Watchlist Hash",a0),a0,!0,a0,a0,a0,a0,B.X,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}n=A.av(new A.P(B.a7,A.z(m,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)
m=J.ai(d.dx)
t=p?a0:t.aP(B.K)
u=A.a([A.E(A.a([A.a1(A.c("Immutable Tier-1 PII Reveal & Purge Audit Log ([RE].[PiiAuditLog]) ("+m+")",a0,a0,a0,a0,t,a0,a0,a0),1),A.aU(A.a2(a0,B.v,!1,a0,!0,B.k,a0,A.a3(),d.x,a0,a0,a0,a0,a0,2,A.bk(a0,B.q,a0,a0,a0,a0,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"Search action, actor, field...",a0,a0,a0,a0,a0,!0,a0,a0,a0,!0,!0,!1,a0,a0,a0,a0,a0,a0,a0,a0,A.au(a0,a0,a0,B.lX,a0,a0,u,a0,a0,a0,"Search audit logs",a0),a0,a0,a0,a0,a0),B.n,!0,a0,!0,a0,!1,a0,B.D,a0,a0,a0,a0,a0,a0,a0,a0,1,a0,a0,!1,a1,a0,a0,a0,new C.dPT(d),a0,!1,a0,a0,!1,a0,!0,a0,B.x,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,!0,B.p,a0,B.E,a0,a0,a0,a0),a0,240)],r),B.m,B.h,B.j,0,a0),B.aY],r)
if(J.bD(d.dx))u.push(D.cVf)
else for(t=J.ks(d.dx,30),p=t.$ti,t=new A.cu(t,t.gH(0),p.i("cu<Y.E>")),p=p.i("Y.E");t.u();){m=t.d
if(m==null)m=p.a(m)
l=A.c(m.d+" \u2022 "+m.e+" #"+m.f,a0,a0,a0,a0,B.az,a0,a0,a0)
k=m.r
j=m.c
j=j.length!==0?j:"User #"+m.b
i=m.x
i=i.length!==0?" \u2022 Reason: "+i:""
u.push(new A.c2(D.bby,l,A.c("Field: "+k+" \u2022 Actor: "+j+i+" \u2022 "+m.y,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,!0,a0,a0,a0,a0,B.X,!0,a0,a0,a0,!1,a0,a0,a0,!1,a0,a0,a0,a0,a0,a0,a0,a0,!0,a0,a0))}return A.eW(A.a([s,B.H,q,B.H,v,B.H,o,B.H,n,B.H,A.av(new A.P(B.a7,A.z(u,B.u,B.h,B.j,0,B.l),a0),a0,a0,a0,a0,a0,a0)],r),a0,B.a7,a0,a0,B.U,!1)}}
var z=a.updateTypes(["aZ<~>()","CD(Q<@,@>)","GO(Q<@,@>)","EX(Q<@,@>)","m(CD)"])
C.bqa.prototype={
$1(d){var x,w,v=A.aY(y.f.a(d),y.N,y.z),u=v.h(0,"keyId")
if(u==null)u=v.h(0,"KeyId")
u=J.o(u==null?"k1":u)
x=v.h(0,"purpose")
if(x==null)x=v.h(0,"Purpose")
J.o(x==null?"AES-256-GCM PII DEK":x)
x=v.h(0,"masterKeyId")
if(x==null)x=v.h(0,"MasterKeyId")
J.o(x==null?"kek-v1":x)
x=v.h(0,"isActive")
x=J.D(x==null?v.h(0,"IsActive"):x,!0)
w=v.h(0,"createdAtUtc")
v=w==null?v.h(0,"CreatedAtUtc"):w
J.o(v==null?"":v)
return new C.CD(u,x)},
$S:z+1}
C.aZQ.prototype={
$1(d){return J.o(d)},
$S:19}
C.aXI.prototype={
$1(d){var x,w,v,u,t,s,r,q,p=A.aY(y.f.a(d),y.N,y.z),o=p.h(0,"id")
o=A.eu(o==null?p.h(0,"Id"):o)
x=p.h(0,"actorUserId")
x=A.eu(x==null?p.h(0,"ActorUserId"):x)
w=p.h(0,"actorEmail")
if(w==null)w=p.h(0,"ActorEmail")
w=J.o(w==null?"":w)
v=p.h(0,"actionType")
if(v==null)v=p.h(0,"ActionType")
v=J.o(v==null?"":v)
u=p.h(0,"entityType")
if(u==null)u=p.h(0,"EntityType")
u=J.o(u==null?"":u)
t=p.h(0,"entityId")
t=A.eu(t==null?p.h(0,"EntityId"):t)
s=p.h(0,"fieldRevealed")
if(s==null)s=p.h(0,"FieldRevealed")
s=J.o(s==null?"":s)
r=p.h(0,"clientIp")
if(r==null)r=p.h(0,"ClientIp")
J.o(r==null?"":r)
r=p.h(0,"reason")
if(r==null)r=p.h(0,"Reason")
r=J.o(r==null?"":r)
q=p.h(0,"createdAtUtc")
p=q==null?p.h(0,"CreatedAtUtc"):q
return new C.GO(o,x,w,v,u,t,s,r,J.o(p==null?"":p))},
$S:z+2}
C.aXG.prototype={
$1(d){return C.fFU(A.aY(y.f.a(d),y.N,y.z))},
$S:z+3}
C.dPk.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.dPl.prototype={
$0(){var x,w=this.a,v=w.cx=this.b
if(v!=null){w.f.sT(0,B.r.t(v.d))
w.at=v.e
w.ax=v.f
w.r.sT(0,B.r.t(v.r))
w.ay=v.w
w.w.sT(0,B.r.t(v.x))}v=this.c
x=J.ac(v)
w.db=y.g.a(x.h(v,1))
w.dx=y.Q.a(x.h(v,2))
w.cy=y.h.a(x.h(v,3))
w.CW=A.bH(x.h(v,4))
w.Q=!1},
$S:0}
C.dPi.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPj.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPo.prototype={
$1(d){var x,w=null
y.r.a(d)
x=A.c('Remove biometric / phone PIN passkey "'+this.a.b+'"? You will no longer be able to use 1-tap sign-in with this device credential until you re-enroll.',w,w,w,w,w,w,w,w)
return A.aS(A.a([A.aI(!1,B.a6,w,w,!0,w,w,new C.dPm(d),w,w),A.aV(B.eh,w,D.dPI,new C.dPn(d),A.cD(A.r(d).ax.fy,A.r(d).ax.go,w,w,w,w,w))],y.p),w,new A.aQ(B.eX,x,w),w,w,w,!1,w,D.d3Q,w)},
$S:12}
C.dPm.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dPn.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dPp.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPq.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPD.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPE.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPd.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPe.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPB.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPC.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPt.prototype={
$1(d){var x,w,v,u,t,s=null
y.r.a(d)
x=A.r(d).ax
w=x.fy
v=y.p
u=A.E(A.a([A.R(B.oM,w,s,s),B.O,D.aUO],v),B.m,B.h,B.j,0,s)
t=A.z(A.a([A.c('Promote a newly generated 256-bit Data Encryption Key in RE.KeyRing to replace "'+this.a+"\" for all future SIN, Driver's Licence, Contact, and Lockbox encryptions?\n\nExisting ciphertexts remain readable via dual-read decryption against historical DEK versions.",s,s,s,s,s,s,s,s),B.H,A.a2(s,B.v,!1,s,!0,B.k,s,A.a3(),this.b,s,s,s,s,s,2,D.bks,B.n,!0,s,!0,s,!1,s,B.D,s,s,s,s,s,s,s,s,1,s,s,!1,"\u2022",s,s,s,s,s,!1,s,s,!1,s,!0,s,B.x,s,s,s,s,s,s,s,s,s,s,s,s,!0,B.p,s,B.E,s,s,s,s)],v),B.u,B.h,B.J,0,B.l)
return A.aS(A.a([A.aI(!1,B.a6,s,s,!0,s,s,new C.dPr(d),s,s),A.aV(B.w7,s,D.dt5,new C.dPs(d),A.cD(w,x.go,s,s,s,s,s))],v),s,new A.aQ(B.dh,t,s),s,s,s,!0,s,u,s)},
$S:12}
C.dPr.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dPs.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dPu.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPv.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPF.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPG.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPy.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.E(A.a([A.R(B.bB,A.r(d).ax.fy,u,u),B.O,D.aTL],x),B.m,B.h,B.j,0,u)
v=A.c("This action will permanently scrub encrypted SIN and Driver's Licence ciphertexts on all decided (Approved, Declined, or Withdrawn) rental applications older than "+this.a+" day(s).\n\nOnly irreversible one-way PBKDF2 watchlist hashes will be retained. Scrubbed ciphertexts cannot be recovered.",u,u,u,u,u,u,u,u)
return A.aS(A.a([A.aI(!1,B.a6,u,u,!0,u,u,new C.dPw(d),u,u),A.aV(B.vK,u,D.dIo,new C.dPx(d),A.cD(A.r(d).ax.fy,A.r(d).ax.go,u,u,u,u,u))],x),u,new A.aQ(B.dh,v,u),u,u,u,!1,u,w,u)},
$S:12}
C.dPw.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dPx.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dPz.prototype={
$0(){return this.a.as=!0},
$S:0}
C.dPA.prototype={
$0(){return this.a.as=!1},
$S:0}
C.dPh.prototype={
$1(d){var x,w,v,u=null
y.r.a(d)
x=y.p
w=A.E(A.a([A.R(B.bB,A.r(d).ax.fy,u,u),B.O,D.aU0],x),B.m,B.h,B.j,0,u)
v=this.a
v=A.c('Delete the one-way applicant watchlist fingerprint for "'+v.e+'" ('+v.f+")?\n\nFuture applications from this identity will no longer flag against this prior screening record.",u,u,u,u,u,u,u,u)
return A.aS(A.a([A.aI(!1,B.a6,u,u,!0,u,u,new C.dPf(d),u,u),A.aV(B.eh,u,D.dIx,new C.dPg(d),A.cD(A.r(d).ax.fy,A.r(d).ax.go,u,u,u,u,u))],x),u,new A.aQ(B.cG,v,u),u,u,u,!1,u,w,u)},
$S:12}
C.dPf.prototype={
$0(){A.T(this.a,!1).M(!1,y.y)
return null},
$S:0}
C.dPg.prototype={
$0(){A.T(this.a,!1).M(!0,y.y)
return null},
$S:0}
C.dPL.prototype={
$1(d){var x
y.S.a(d)
x=d.d?" (Active)":""
return d.a+x},
$S:z+4}
C.dPM.prototype={
$1(d){var x=this.a
return x.l(new C.dPK(x,A.bH(d)))},
$S:3}
C.dPK.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.dPN.prototype={
$1(d){var x=this.a
return x.l(new C.dPJ(x,A.bH(d)))},
$S:3}
C.dPJ.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.dPO.prototype={
$0(){var x=0,w=A.j(y.H),v,u=this,t
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,w)
for(;;)switch(x){case 0:x=3
return A.b(u.a.e.qw(),$async$$0)
case 3:t=u.b
if(t.e==null){x=1
break}A.al(t).U(0,"/login",null)
case 1:return A.h(v,w)}})
return A.i($async$$0,w)},
$S:1}
C.dPP.prototype={
$0(){return this.a.RT(this.b)},
$S:0}
C.dPQ.prototype={
$1(d){var x=this.a
return x.l(new C.dPI(x,A.bH(d)))},
$S:3}
C.dPI.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.dPR.prototype={
$1(d){var x=this.a
x.l(new C.dPH(x,d))
x.mH()},
$S:3}
C.dPH.prototype={
$0(){return this.a.ch=this.b},
$S:0}
C.dPS.prototype={
$0(){return this.a.Py(this.b)},
$S:0}
C.dPT.prototype={
$1(d){return this.a.mH()},
$S:2};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.akF.prototype,"gbVN","mH",0)
x(w,"gbDL","a0b",0)
x(w,"gc_k","a4_",0)
x(w,"gbzz","a_h",0)
x(w,"gbZU","Sf",0)
x(w,"gbZj","S7",0)
x(w,"gc_l","a40",0)
x(w,"gbZA","Sd",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.aC,[C.CD,C.abV,C.GO,C.EX])
x(A.iQ,[C.bqa,C.aZQ,C.aXI,C.aXG,C.dPo,C.dPt,C.dPy,C.dPh,C.dPL,C.dPM,C.dPN,C.dPQ,C.dPR,C.dPT])
w(C.a_G,A.aA)
w(C.akF,A.a0)
x(A.lC,[C.dPk,C.dPl,C.dPi,C.dPj,C.dPm,C.dPn,C.dPp,C.dPq,C.dPD,C.dPE,C.dPd,C.dPe,C.dPB,C.dPC,C.dPr,C.dPs,C.dPu,C.dPv,C.dPF,C.dPG,C.dPw,C.dPx,C.dPz,C.dPA,C.dPf,C.dPg,C.dPK,C.dPJ,C.dPO,C.dPP,C.dPI,C.dPH,C.dPS])})()
A.o0(b.typeUniverse,JSON.parse('{"a_G":{"aA":[],"x":[],"I":[]},"akF":{"a0":["a_G"],"a0.T":"a_G"}}'))
var y=(function rtii(){var x=A.b2
return{J:x("EX"),r:x("a4"),T:x("a5<aZ<@>>"),s:x("a5<m>"),p:x("a5<x>"),S:x("CD"),g:x("U<EX>"),Q:x("U<GO>"),h:x("U<DA>"),j:x("U<@>"),P:x("Q<m,@>"),f:x("Q<@,@>"),n:x("GO"),N:x("m"),q:x("np"),y:x("w"),z:x("@"),L:x("U<@>?"),b:x("abV?"),u:x("m?"),I:x("v?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dXi=new A.d("Confirm PIPEDA PII Purge Sweep",null,null,null,null,null,null,null,null,null,null)
D.aTL=new A.by(1,B.ai,D.dXi,null)
D.dPj=new A.d("Delete PIPEDA Watchlist Entry?",null,null,null,null,null,null,null,null,null,null)
D.aU0=new A.by(1,B.ai,D.dPj,null)
D.dsv=new A.d("Rotate Active AES-256-GCM DEK?",null,null,null,null,null,null,null,null,null,null)
D.aUO=new A.by(1,B.ai,D.dsv,null)
D.b4y=new A.A(B.JZ,16,null,null,null)
D.b7R=new A.A(B.jA,16,null,null,null)
D.b8E=new A.A(B.bu,20,null,null,null)
D.bby=new A.A(B.K7,20,null,null,null)
D.bdU=new A.A(B.KW,20,null,null,null)
D.bks=new A.J(null,null,null,"Audit Log Reason (Optional)",null,null,null,null,null,null,"e.g. Scheduled PIPEDA quarterly AES-256-GCM DEK rotation",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bp6=new A.J(null,null,null,'"Trust This Browser" Days',null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.byc=new A.J(null,null,null,"Device / Passkey Label",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.byf=new A.J(null,null,null,"Retention Days Post-Decision",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.byJ=new A.J(null,null,null,"Idle Lock Timeout (Minutes)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.PN=new C.a_G(null)
D.aaW=x([],A.b2("a5<EX>"))
D.aaX=x([],A.b2("a5<GO>"))
D.e4r=new A.d("No Tier-1 PII reveal or rotation events logged yet.",null,null,null,null,null,null,null,null,null,null)
D.cVf=new A.P(B.j8,D.e4r,null)
D.dHI=new A.d("No applicant watchlist fingerprints recorded.",null,null,null,null,null,null,null,null,null,null)
D.cVg=new A.P(B.j8,D.dHI,null)
D.csR=x([],A.b2("a5<CD>"))
D.cXD=new C.abV("k1","kek-v1",30,!0,!1,30,!1,20,0,0,0,0,0,0,D.csR)
D.b4n=new A.A(B.bB,null,B.e9,null,null)
D.dUZ=new A.d("Remove Enrolled Passkey?",null,null,null,null,null,null,null,null,null,null)
D.aWm=new A.by(1,B.ai,D.dUZ,null)
D.cpr=x([D.b4n,B.O,D.aWm],y.p)
D.d3Q=new A.cU(B.at,B.h,B.j,B.m,null,B.l,null,0,D.cpr,null)
D.dWa=new A.d("Removed Quick Sign-In PIN from this device.",null,null,null,null,null,null,null,null,null,null)
D.dcg=new A.bo(D.dWa,null,null,null,null,null,null,null,null,null,null,null,null,B.I,!1,null,null,null,B.k,null)
D.dnN=new A.d("Automatic Idle Session Lock / Inactivity Timeout (Optional)",null,B.az,null,null,null,null,null,null,null,null)
D.dq8=new A.d("Add Biometric / Phone PIN Passkey",null,null,null,null,null,null,null,null,null,null)
D.dt5=new A.d("Confirm Rotate DEK",null,null,null,null,null,null,null,null,null,null)
D.dw_=new A.d("Require 2FA Email Verification Code on Login (Optional)",null,B.az,null,null,null,null,null,null,null,null)
D.dxj=new A.d("Rotate Active DEK",null,null,null,null,null,null,null,null,null,null)
D.dIo=new A.d("Scrub & Purge Now",null,null,null,null,null,null,null,null,null,null)
D.dIx=new A.d("Delete Watchlist Entry",null,null,null,null,null,null,null,null,null,null)
D.dIA=new A.d("Link your phone fingerprint/Face ID, screen-lock PIN, or Windows Hello as a WebAuthn Passkey\u2014or set a 4\u20138 digit Quick Sign-In PIN on this device for instant unlock.",null,B.b5,null,null,null,null,null,null,null,null)
D.dJP=new A.d("Prior Declines Only",null,null,null,null,null,null,null,null,null,null)
D.dKi=new A.d("Lock Session Now",null,null,null,null,null,null,null,null,null,null)
D.dPI=new A.d("Remove Passkey",null,null,null,null,null,null,null,null,null,null)
D.dQ_=new A.d("Remove PIN",null,null,null,null,null,null,null,null,null,null)
D.dT6=new A.d("Automatically scrubs reversible SIN & Driver's Licence ciphertexts once the retention window elapses after an application is Approved, Declined, or Withdrawn, while keeping irreversible PBKDF2 one-way Watchlist hashes.",null,B.b5,null,null,null,null,null,null,null,null)
D.dYA=new A.d("When enabled, landlords and property managers are emailed a 6-digit verification code when signing in from a new browser.",null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.d("When enabled, automatically signs out and locks an unattended web session after the configured minutes of keyboard/mouse inactivity.",null,null,null,null,null,null,null,null,null,null)
D.e50=new A.d("12h Background Auto-Purge",null,null,null,null,null,null,null,null,null,null)
D.e5D=new A.d("Save Access Settings",null,null,null,null,null,null,null,null,null,null)
D.e6R=new A.d("Configure optional Two-Factor Authentication (2FA Email Code) and Automatic Idle Session Lock. Both options are OFF by default so you can enable only what your team prefers.",null,B.b5,null,null,null,null,null,null,null,null)
D.eaz=new A.d("Run Purge Sweep Now",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["havt/wacQ1yB03YJfteQTn7PCt0="]=a.current})($__dart_deferred_initializers__);