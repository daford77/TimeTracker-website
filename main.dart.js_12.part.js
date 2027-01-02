((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={ayF:function ayF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
fMS(d,e){var w=x.N,v=A.a([],x.e),u=$.fkK()
if(!u.b.test(d))A.bn(A.mY(d,"method","Not a valid method"))
return new C.ayG(A.C(w,w),v,d,e,A.Gk(new A.aso(),new A.asp(),w,w))},
ayG:function ayG(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.r=h
_.w=!1},
bms:function bms(d,e){this.a=d
this.b=e},
fus(d){return new C.I1(d,null)},
I1:function I1(d,e){this.c=d
this.a=e},
anN:function anN(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=!0
_.Q=_.z=_.y=!1
_.at=_.as=null
_.ax=i
_.ay=j
_.c=_.a=_.CW=_.ch=null},
eCZ:function eCZ(d){this.a=d},
eD_:function eD_(d){this.a=d},
eD0:function eD0(d){this.a=d},
eD1:function eD1(d,e,f){this.a=d
this.b=e
this.c=f},
eD2:function eD2(d,e){this.a=d
this.b=e},
eD3:function eD3(d,e){this.a=d
this.b=e},
eD4:function eD4(d){this.a=d},
eD5:function eD5(d){this.a=d},
eD6:function eD6(d){this.a=d},
eD7:function eD7(d){this.a=d},
eD8:function eD8(d,e){this.a=d
this.b=e},
eD9:function eD9(d,e){this.a=d
this.b=e},
eDa:function eDa(d){this.a=d},
eDd:function eDd(d,e){this.a=d
this.b=e},
eDc:function eDc(d,e){this.a=d
this.b=e},
eDe:function eDe(d,e){this.a=d
this.b=e},
eDb:function eDb(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[7],C)
D=c[54]
C.ayF.prototype={
gH(d){return this.b}}
C.ayG.prototype={
gaDC(){var w,v,u,t=this,s={},r=s.a=0
t.x.bq(0,new C.bms(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.X)(w),++r){u=w[r]
s.a=s.a+(74+B.da.bk(t.aTL(u)).length+u.b+2)}return s.a+2+70+4},
aph(){var w=this,v=w.bsZ()
w.r.k(0,"content-type","multipart/form-data; boundary="+v)
w.aKP()
return new A.zg(w.rb(v))},
rb(d){var $async$rb=A.e(function(e,f){switch(e){case 2:r=u
w=r.pop()
break
case 1:s.push(f)
w=t}for(;;)switch(w){case 0:j="--"+d
i=B.da.bk(j+"\r\n")
h=B.da.bk(j+"--\r\n")
j=q.x,j=new A.bg(j,A.F(j).i("bg<1,2>")).gag(0)
case 3:if(!j.u()){w=4
break}p=j.d
p.toString
w=5
u=[1]
return A.EF(A.Vv(i),$async$rb,v)
case 5:o=p.b
n=$.fdv()
p=A.bC(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.bC(p,'"',"%22")+'"'
p=$.flq()
w=6
u=[1]
return A.EF(A.Vv(B.da.bk((!p.b.test(o)?m+y.c:m)+"\r\n\r\n")),$async$rb,v)
case 6:w=7
u=[1]
return A.EF(A.Vv(B.da.bk(o)),$async$rb,v)
case 7:w=8
u=[1]
return A.EF(A.Vv(D.a5z),$async$rb,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.EF(A.Vv(i),$async$rb,v)
case 12:w=13
u=[1]
return A.EF(A.Vv(B.da.bk(q.aTL(k))),$async$rb,v)
case 13:if(k.f)A.bn(A.bF("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.EF(A.fVe(k.e),$async$rb,v)
case 14:w=15
u=[1]
return A.EF(A.Vv(D.a5z),$async$rb,v)
case 15:case 10:j.length===p||(0,A.X)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.EF(A.Vv(h),$async$rb,v)
case 16:case 1:return A.EF(null,0,v)
case 2:return A.EF(s.at(-1),1,v)}})
var w=0,v=A.fZh($async$rb,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.fZY(v)},
bN6(d,e){var w,v=$.fdv()
v=A.bC(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.bC(v,'"',"%22")+'"'
v=$.flq()
return(!v.b.test(e)?w+y.c:w)+"\r\n\r\n"},
aTL(d){var w=d.d.t(0),v=$.fdv(),u=A.bC(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.bC(u,'"',"%22")+'"'
w=A.bC(d.c,v,"%0D%0A")
t=t+'; filename="'+A.bC(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
bsZ(){var w,v,u=J.RG(51,x.S)
for(w=0;w<51;++w){v=$.fBM().nd(66)
if(!(v>=0&&v<66))return A.p(D.abQ,v)
u[w]=D.abQ[v]}return"dart-http-boundary-"+A.jM(u,0,null)}}
C.I1.prototype={
a0(){var w=$.ar()
return new C.anN(new A.aq(),new A.H(B.M,w),new A.H(B.M,w),new A.H(new A.as("2000000",B.R,B.P),w),new A.H(B.M,w),new A.Z(Date.now(),0,!1),new A.Z(Date.now(),0,!1).aM(31536e9))}}
C.anN.prototype={
gald(){var w=this.a.c
if(w==null)w=A.dC().gb_().h(0,"token")
return B.b.j(w==null?"":w)},
a9(){this.ac()
this.ahB()},
B(){var w=this,v=w.e,u=v.K$=$.ar()
v.I$=0
v=w.f
v.K$=u
v.I$=0
v=w.r
v.K$=u
v.I$=0
v=w.w
v.K$=u
v.I$=0
w.af()},
ahB(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$ahB=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gald().length===0){r.l(new C.eCZ(r))
w=1
break}t=4
w=7
return A.b(r.d.a7(0,"/api/TenantPortal/compliance-renewal/"+r.gald()),$async$ahB)
case 7:q=e
if(q.b===200){l=q
l=A.M(A.L(l.e)).v(0,l.w).length!==0}else l=!1
if(l){l=q
p=B.A.J(0,A.M(A.L(l.e)).v(0,l.w),null)
if(x.P.b(p)){r.at=p
l=J.l(p,"carrierName")
r.e.sT(0,J.o(l==null?"":l))
l=J.l(p,"policyNumber")
r.f.sT(0,J.o(l==null?"":l))
o=J.l(p,"coverageAmount")
if(typeof o=="number"&&o>0)r.r.sT(0,B.d.p(o,0))
l=J.l(p,"expiryDate")
n=A.bY(J.o(l==null?"":l))
if(n!=null){l=n.dX(new A.Z(Date.now(),0,!1))?n:new A.Z(Date.now(),0,!1)
r.ax=l
r.ay=l.n(0,B.Wb)}l=A.ad(J.l(p,"documentMediaId"))
r.ch=l==null?null:B.d.A(l)}}else r.as="This renewal link is invalid or has expired."
t=2
w=6
break
case 4:t=3
j=s.pop()
m=A.aa(j)
r.as="Unable to load insurance renewal details: "+A.k(m)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.l(new C.eD_(r))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$ahB,v)},
Jd(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Jd=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:w=3
return A.b($.t5.c1().a9y(A.a(["pdf","png","jpg","jpeg","webp"],x.s),B.fS,!0),$async$Jd)
case 3:a2=a5
if(a2==null||J.bD(a2.a)){w=1
break}p=J.dB(a2.a)
o=p.c
if(o==null||o.length===0){w=1
break}q.l(new C.eD0(q))
t=5
w=8
return A.b(q.d.jI(),$async$Jd)
case 8:n=a5
m=A.hL(A.k(n)+"/api/TenantPortal/compliance-renewal/"+q.gald()+"/upload",0,null)
l=C.fMS("POST",m)
g=l.y
f=o
e=p.b
d=A.ftY(f,x.L)
f=f.length
d=A.fkC(new A.zg(d))
a0=A.ayl("application","octet-stream",null)
B.c.n(g,new C.ayF("file",f,e,a0,d))
w=9
return A.b(J.fES(l),$async$Jd)
case 9:k=a5
w=10
return A.b(B.ac.clw(k.w),$async$Jd)
case 10:j=a5
if(k.b===200&&J.ai(j)!==0){i=B.A.J(0,j,null)
if(x.P.b(i))q.l(new C.eD1(q,i,p))}else q.l(new C.eD2(q,k))
r.push(7)
w=6
break
case 5:t=4
a3=s.pop()
h=A.aa(a3)
q.l(new C.eD3(q,h))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new C.eD4(q))
w=r.pop()
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$Jd,v)},
al_(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$al_=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=q.e
if(B.b.j(i.a.a).length===0||B.b.j(q.f.a.a).length===0){q.l(new C.eD5(q))
w=1
break}q.l(new C.eD6(q))
t=4
l=A.c4(B.b.j(q.r.a.a))
p=l==null?2e6:l
k=q.gald()
o=A.C(x.N,x.z)
J.u(o,"carrierName",B.b.j(i.a.a))
J.u(o,"policyNumber",B.b.j(q.f.a.a))
J.u(o,"coverageAmount",p)
J.u(o,"effectiveDate",q.ax.aa().a3())
J.u(o,"expiryDate",q.ay.aa().a3())
i=q.ch
if(i!=null)J.u(o,"documentMediaId",i)
i=B.b.j(q.w.a.a)
if(i.length!==0)J.u(o,"notes",i)
w=7
return A.b(q.d.a4("/api/TenantPortal/compliance-renewal/"+k,o),$async$al_)
case 7:n=e
if(n.b===200)q.l(new C.eD7(q))
else q.l(new C.eD8(q,n))
r.push(6)
w=5
break
case 4:t=3
h=s.pop()
m=A.aa(h)
q.l(new C.eD9(q,m))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.eDa(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$al_,v)},
P(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.at
k=k==null?l:J.l(k,"propertyName")
w=J.o(k==null?"Rental Property":k)
k=m.at
k=k==null?l:J.l(k,"unitName")
v=J.o(k==null?"":k)
k=m.at
k=k==null?l:J.l(k,"tenantName")
u=J.o(k==null?"Resident":k)
t=A.dY(d)
k=v.length!==0
s=k?" \u2022 "+v:""
if(m.x)k=B.cj
else if(m.Q)k=A.av(new A.P(B.aJ,A.z(A.a([A.R(B.dt,t.a,l,56),B.H,A.c("Renewal Submitted",l,l,l,l,A.r(d).ok.f,l,l,l),B.Q,D.dV1],x.p),B.m,B.h,B.J,0,B.l),l),l,l,l,l,l,l)
else{r=A.c(w+(k?" \u2014 "+v:""),l,l,l,l,l,l,l,l)
q=x.p
r=A.a([A.av(A.bu(!1,l,l,l,!0,l,l,l,!0,l,l,B.re,l,l,l,l,l,l,!1,l,l,l,l,l,A.c("Resident: "+u,l,l,l,l,l,l,l,l),l,r,l,l,l,l),l,l,l,l,l,l),B.H],q)
if(m.as!=null){k=x.B.i("aM.T")
p=B.aX.h(0,k.a(50))
p.toString
o=A.a_(8)
n=m.as
n.toString
k=B.aX.h(0,k.a(900))
k.toString
r.push(new A.P(B.bM,A.fe(!1,B.b1,!0,o,new A.P(B.ao,A.c(n,l,l,l,l,A.K(l,l,k,l,l,l,l,l,l,l,l,l,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l),l),B.C,p,0,l,l,l,l,l,B.ct),l))}r.push(A.a2(l,B.v,!1,l,!0,B.k,l,A.a3(),m.e,l,l,l,l,l,2,D.bxn,B.n,!0,l,!0,l,!1,l,B.D,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,l,l,!1,l,l,!1,l,!0,l,B.x,l,l,l,l,l,l,l,l,l,l,l,l,!0,B.p,l,B.E,l,l,l,l))
r.push(B.H)
r.push(A.a2(l,B.v,!1,l,!0,B.k,l,A.a3(),m.f,l,l,l,l,l,2,D.bix,B.n,!0,l,!0,l,!1,l,B.D,l,l,l,l,l,l,l,l,1,l,l,!1,"\u2022",l,l,l,l,l,!1,l,l,!1,l,!0,l,B.x,l,l,l,l,l,l,l,l,l,l,l,l,!0,B.p,l,B.E,l,l,l,l))
r.push(B.H)
r.push(A.a2(l,B.v,!1,l,!0,B.k,l,A.a3(),m.r,l,l,l,l,l,2,D.bpx,B.n,!0,l,!0,l,!1,l,B.D,l,l,l,l,B.aN,l,l,l,1,l,l,!1,"\u2022",l,l,l,l,l,!1,l,l,!1,l,!0,l,B.x,l,l,l,l,l,l,l,l,l,l,l,l,!0,B.p,l,B.E,l,l,l,l))
r.push(B.H)
r.push(A.E(A.a([A.a1(A.aG(B.kV,l,A.c("Effective: "+B.c.gS(m.ax.a3().split("T")),l,l,l,l,l,l,l,l),new C.eDd(m,d),l),1),B.aZ,A.a1(A.aG(B.Bo,l,A.c("Expiry: "+B.c.gS(m.ay.a3().split("T")),l,l,l,l,l,l,l,l),new C.eDe(m,d),l),1)],q),B.m,B.h,B.j,0,l))
r.push(B.H)
k=m.z
q=k?l:m.gbVy()
k=k?B.cq:B.LB
p=m.CW
if(p!=null)p="Uploaded: "+p
else{p=m.ch
p=p!=null?"Declaration Attached (ID #"+A.k(p)+")":"Upload Renewed Declaration (PDF / Photo)"}r.push(A.aG(k,l,A.c(p,l,l,l,l,l,l,l,l),q,l))
r.push(B.H)
r.push(A.a2(l,B.v,!1,l,!0,B.k,l,A.a3(),m.w,l,l,l,l,l,2,D.bxG,B.n,!0,l,!0,l,!1,l,B.D,l,l,l,l,l,l,l,l,2,l,l,!1,"\u2022",l,l,l,l,l,!1,l,l,!1,l,!0,l,B.x,l,l,l,l,l,l,l,l,l,l,l,l,!0,B.p,l,B.E,l,l,l,l))
r.push(B.Z)
k=m.y
q=k?l:m.gc5C()
r.push(A.aV(B.iA,l,A.c(k?"Submitting...":"Submit Insurance Renewal",l,l,l,l,l,l,l,l),q,l))
r=A.eW(r,l,l,l,l,B.U,!1)
k=r}return A.kH(new A.Af("Tenant Insurance Compliance Renewal",w+s,B.dS,B.ax,l,l),l,A.du(new A.aQ(B.q5,new A.P(B.x,k,l),l),l,l),l,l,l,l,l,l,!0)}}
var z=a.updateTypes(["aZ<~>()"])
C.bms.prototype={
$2(d,e){var w
A.a9(d)
A.a9(e)
w=this.a
w.a=w.a+(74+B.da.bk(this.b.bN6(d,e)).length+B.da.bk(e).length+2)},
$S:130}
C.eCZ.prototype={
$0(){var w=this.a
w.x=!1
w.as="Missing insurance compliance renewal token."},
$S:0}
C.eD_.prototype={
$0(){return this.a.x=!1},
$S:0}
C.eD0.prototype={
$0(){var w=this.a
w.z=!0
w.as=null},
$S:0}
C.eD1.prototype={
$0(){var w=this.a,v=this.b,u=J.ac(v),t=A.ad(u.h(v,"documentMediaId"))
w.ch=t==null?null:B.d.A(t)
v=u.h(v,"fileName")
w.CW=J.o(v==null?this.c.b:v)},
$S:0}
C.eD2.prototype={
$0(){return this.a.as="Document upload failed ("+this.b.b+")."},
$S:0}
C.eD3.prototype={
$0(){return this.a.as="Document upload failed: "+A.k(this.b)},
$S:0}
C.eD4.prototype={
$0(){return this.a.z=!1},
$S:0}
C.eD5.prototype={
$0(){return this.a.as="Please enter your insurer name and policy number."},
$S:0}
C.eD6.prototype={
$0(){var w=this.a
w.y=!0
w.as=null},
$S:0}
C.eD7.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.eD8.prototype={
$0(){return this.a.as="Submission failed ("+this.b.b+")."},
$S:0}
C.eD9.prototype={
$0(){return this.a.as="Submission error: "+A.k(this.b)},
$S:0}
C.eDa.prototype={
$0(){return this.a.y=!1},
$S:0}
C.eDd.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.ax
w=2
return A.b(A.dR(u.b,A.b3(2020,1,1,0,0,0,0),null,s,A.b3(2035,1,1,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)t.l(new C.eDc(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eDc.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.eDe.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.ay
w=2
return A.b(A.dR(u.b,A.b3(2020,1,1,0,0,0,0),null,s,A.b3(2040,1,1,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)t.l(new C.eDb(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eDb.prototype={
$0(){return this.a.ay=this.b},
$S:0};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.anN.prototype,"gbVy","Jd",0)
w(v,"gc5C","al_",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.ayF,A.aC)
w(C.ayG,A.Q1)
w(C.bms,A.qE)
w(C.I1,A.aA)
w(C.anN,A.a0)
v(A.lC,[C.eCZ,C.eD_,C.eD0,C.eD1,C.eD2,C.eD3,C.eD4,C.eD5,C.eD6,C.eD7,C.eD8,C.eD9,C.eDa,C.eDd,C.eDc,C.eDe,C.eDb])})()
A.o0(b.typeUniverse,JSON.parse('{"ayG":{"Q1":[]},"I1":{"aA":[],"x":[],"I":[]},"anN":{"a0":["I1"],"a0.T":"I1"}}'))
var y={c:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary"}
var x=(function rtii(){var w=A.b2
return{e:w("a5<ayF>"),s:w("a5<m>"),p:w("a5<x>"),t:w("a5<v>"),L:w("U<v>"),P:w("Q<m,@>"),B:w("kf"),N:w("m"),z:w("@"),S:w("v"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.bix=new A.J(null,null,null,"Policy Number",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bpx=new A.J(null,null,null,"Liability Coverage Limit (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bxn=new A.J(null,null,null,"Insurance Carrier / Provider",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bxG=new A.J(null,null,null,"Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.a5z=w([13,10],x.t)
D.abQ=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.dV1=new A.d("Thank you! Your updated insurance declaration has been queued for landlord verification.",null,null,B.bh,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"hbA","fdv",()=>A.be("\\r\\n|\\r|\\n",!0,!1))
w($,"h7C","fBM",()=>A.aAU(null))
w($,"haA","flq",()=>A.be("^[\\x00-\\x7F]+$",!0,!1))})()};
(a=>{a["UfaN1OR7QaTYBZ5FCoyqK+Y4tEE="]=a.current})($__dart_deferred_initializers__);