((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={au6:function au6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=!1},
feh(d,e){var w=x.N,v=A.a([],x.e),u=$.eP8()
if(!u.b.test(d))A.bh(A.mf(d,"method","Not a valid method"))
return new C.au7(A.J(w,w),v,d,e,A.Po(new A.ao5(),new A.ao6(),w,w))},
au7:function au7(d,e,f,g,h){var _=this
_.x=d
_.y=e
_.a=f
_.b=g
_.r=h
_.w=!1},
ben:function ben(d,e){this.a=d
this.b=e},
eY3(d){return new C.G2(d,null)},
G2:function G2(d,e){this.c=d
this.a=e},
ajE:function ajE(d,e,f,g,h,i,j){var _=this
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
eaN:function eaN(d){this.a=d},
eaO:function eaO(d){this.a=d},
eaP:function eaP(d){this.a=d},
eaQ:function eaQ(d,e,f){this.a=d
this.b=e
this.c=f},
eaR:function eaR(d,e){this.a=d
this.b=e},
eaS:function eaS(d,e){this.a=d
this.b=e},
eaT:function eaT(d){this.a=d},
eaU:function eaU(d){this.a=d},
eaV:function eaV(d){this.a=d},
eaW:function eaW(d){this.a=d},
eaX:function eaX(d,e){this.a=d
this.b=e},
eaY:function eaY(d,e){this.a=d
this.b=e},
eaZ:function eaZ(d){this.a=d},
eb1:function eb1(d,e){this.a=d
this.b=e},
eb0:function eb0(d,e){this.a=d
this.b=e},
eb2:function eb2(d,e){this.a=d
this.b=e},
eb_:function eb_(d,e){this.a=d
this.b=e}},D
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[7],C)
D=c[51]
C.au6.prototype={
gH(d){return this.b}}
C.au7.prototype={
gawi(){var w,v,u,t=this,s={},r=s.a=0
t.x.bg(0,new C.ben(s,t))
for(w=t.y,v=w.length;r<w.length;w.length===v||(0,A.a1)(w),++r){u=w[r]
s.a=s.a+(74+B.d5.bl(t.aLW(u)).length+u.b+2)}return s.a+2+70+4},
aiF(){var w=this,v=w.bj3()
w.r.k(0,"content-type","multipart/form-data; boundary="+v)
w.aDc()
return new A.y3(w.pT(v))},
pT(d){var $async$pT=A.e(function(e,f){switch(e){case 2:r=u
w=r.pop()
break
case 1:s.push(f)
w=t}for(;;)switch(w){case 0:j="--"+d
i=B.d5.bl(j+"\r\n")
h=B.d5.bl(j+"--\r\n")
j=q.x,j=new A.bg(j,A.F(j).i("bg<1,2>")).gap(0)
case 3:if(!j.A()){w=4
break}p=j.d
p.toString
w=5
u=[1]
return A.CU(A.SK(i),$async$pT,v)
case 5:o=p.b
n=$.eIo()
p=A.bH(p.a,n,"%0D%0A")
m='content-disposition: form-data; name="'+A.bH(p,'"',"%22")+'"'
p=$.ePJ()
w=6
u=[1]
return A.CU(A.SK(B.d5.bl((!p.b.test(o)?m+y.c:m)+"\r\n\r\n")),$async$pT,v)
case 6:w=7
u=[1]
return A.CU(A.SK(B.d5.bl(o)),$async$pT,v)
case 7:w=8
u=[1]
return A.CU(A.SK(D.a2O),$async$pT,v)
case 8:w=3
break
case 4:j=q.y,p=j.length,l=0
case 9:if(!(l<j.length)){w=11
break}k=j[l]
w=12
u=[1]
return A.CU(A.SK(i),$async$pT,v)
case 12:w=13
u=[1]
return A.CU(A.SK(B.d5.bl(q.aLW(k))),$async$pT,v)
case 13:if(k.f)A.bh(A.bA("Can't finalize a finalized MultipartFile."))
k.f=!0
w=14
u=[1]
return A.CU(A.flv(k.e),$async$pT,v)
case 14:w=15
u=[1]
return A.CU(A.SK(D.a2O),$async$pT,v)
case 15:case 10:j.length===p||(0,A.a1)(j),++l
w=9
break
case 11:w=16
u=[1]
return A.CU(A.SK(h),$async$pT,v)
case 16:case 1:return A.CU(null,0,v)
case 2:return A.CU(s.at(-1),1,v)}})
var w=0,v=A.fpk($async$pT,x.L),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
return A.fq_(v)},
bCp(d,e){var w,v=$.eIo()
v=A.bH(d,v,"%0D%0A")
w='content-disposition: form-data; name="'+A.bH(v,'"',"%22")+'"'
v=$.ePJ()
return(!v.b.test(e)?w+y.c:w)+"\r\n\r\n"},
aLW(d){var w=d.d.t(0),v=$.eIo(),u=A.bH(d.a,v,"%0D%0A"),t="content-type: "+w+'\r\ncontent-disposition: form-data; name="'+A.bH(u,'"',"%22")+'"'
w=A.bH(d.c,v,"%0D%0A")
t=t+'; filename="'+A.bH(w,'"',"%22")+'"'
return t+"\r\n\r\n"},
bj3(){var w,v,u=J.P5(51,x.S)
for(w=0;w<51;++w){v=$.f3Y().qJ(66)
if(!(v>=0&&v<66))return A.o(D.a8U,v)
u[w]=D.a8U[v]}return"dart-http-boundary-"+A.jK(u,0,null)}}
C.G2.prototype={
a_(){var w=$.aq()
return new C.ajE(new A.ar(),new A.E(B.N,w),new A.E(B.N,w),new A.E(new A.am("2000000",B.Q,B.P),w),new A.E(B.N,w),new A.W(Date.now(),0,!1),new A.W(Date.now(),0,!1).aM(31536e9))}}
C.ajE.prototype={
gaf1(){var w=this.a.c
if(w==null)w=A.dX().gbn().h(0,"token")
return B.b.j(w==null?"":w)},
a6(){this.aa()
this.abH()},
u(){var w=this,v=w.e,u=v.K$=$.aq()
v.J$=0
v=w.f
v.K$=u
v.J$=0
v=w.r
v.K$=u
v.J$=0
v=w.w
v.K$=u
v.J$=0
w.af()},
abH(){var w=0,v=A.j(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$abH=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.gaf1().length===0){r.l(new C.eaN(r))
w=1
break}t=4
w=7
return A.b(r.d.a9(0,"/api/TenantPortal/compliance-renewal/"+r.gaf1()),$async$abH)
case 7:q=e
if(q.b===200){l=q
l=A.R(A.Q(l.e)).C(0,l.w).length!==0}else l=!1
if(l){l=q
p=B.D.M(0,A.R(A.Q(l.e)).C(0,l.w),null)
if(x.P.b(p)){r.at=p
l=J.n(p,"carrierName")
r.e.sT(0,J.p(l==null?"":l))
l=J.n(p,"policyNumber")
r.f.sT(0,J.p(l==null?"":l))
o=J.n(p,"coverageAmount")
if(typeof o=="number"&&o>0)r.r.sT(0,B.e.p(o,0))
l=J.n(p,"expiryDate")
n=A.bV(J.p(l==null?"":l))
if(n!=null){l=n.eo(new A.W(Date.now(),0,!1))?n:new A.W(Date.now(),0,!1)
r.ax=l
r.ay=l.n(0,B.TF)}l=A.ap(J.n(p,"documentMediaId"))
r.ch=l==null?null:B.e.D(l)}}else r.as="This renewal link is invalid or has expired."
t=2
w=6
break
case 4:t=3
j=s.pop()
m=A.ae(j)
r.as="Unable to load insurance renewal details: "+A.k(m)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.l(new C.eaO(r))
case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$abH,v)},
GE(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$GE=A.e(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:w=3
return A.b($.uI.c9().a4B(A.a(["pdf","png","jpg","jpeg","webp"],x.s),B.fO,!0),$async$GE)
case 3:a2=a5
if(a2==null||J.bI(a2.a)){w=1
break}p=J.dn(a2.a)
o=p.c
if(o==null||o.length===0){w=1
break}q.l(new C.eaP(q))
t=5
w=8
return A.b(q.d.lG(),$async$GE)
case 8:n=a5
m=A.hH(A.k(n)+"/api/TenantPortal/compliance-renewal/"+q.gaf1()+"/upload",0,null)
l=C.feh("POST",m)
g=l.y
f=o
e=p.b
d=A.eXE(f,x.L)
f=f.length
d=A.eP0(new A.y3(d))
a0=A.atO("application","octet-stream",null)
B.c.n(g,new C.au6("file",f,e,a0,d))
w=9
return A.b(J.f6X(l),$async$GE)
case 9:k=a5
w=10
return A.b(B.aj.c8k(k.w),$async$GE)
case 10:j=a5
if(k.b===200&&J.al(j)!==0){i=B.D.M(0,j,null)
if(x.P.b(i))q.l(new C.eaQ(q,i,p))}else q.l(new C.eaR(q,k))
r.push(7)
w=6
break
case 5:t=4
a3=s.pop()
h=A.ae(a3)
q.l(new C.eaS(q,h))
r.push(7)
w=6
break
case 4:r=[2]
case 6:t=2
if(q.c!=null)q.l(new C.eaT(q))
w=r.pop()
break
case 7:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$GE,v)},
aeQ(){var w=0,v=A.j(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h
var $async$aeQ=A.e(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:i=q.e
if(B.b.j(i.a.a).length===0||B.b.j(q.f.a.a).length===0){q.l(new C.eaU(q))
w=1
break}q.l(new C.eaV(q))
t=4
l=A.cl(B.b.j(q.r.a.a))
p=l==null?2e6:l
k=q.gaf1()
o=A.J(x.N,x.z)
J.v(o,"carrierName",B.b.j(i.a.a))
J.v(o,"policyNumber",B.b.j(q.f.a.a))
J.v(o,"coverageAmount",p)
J.v(o,"effectiveDate",q.ax.ab().a7())
J.v(o,"expiryDate",q.ay.ab().a7())
i=q.ch
if(i!=null)J.v(o,"documentMediaId",i)
i=B.b.j(q.w.a.a)
if(i.length!==0)J.v(o,"notes",i)
w=7
return A.b(q.d.a8("/api/TenantPortal/compliance-renewal/"+k,o),$async$aeQ)
case 7:n=e
if(n.b===200)q.l(new C.eaW(q))
else q.l(new C.eaX(q,n))
r.push(6)
w=5
break
case 4:t=3
h=s.pop()
m=A.ae(h)
q.l(new C.eaY(q,m))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.eaZ(q))
w=r.pop()
break
case 6:case 1:return A.h(u,v)
case 2:return A.f(s.at(-1),v)}})
return A.i($async$aeQ,v)},
P(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.at
l=l==null?m:J.n(l,"propertyName")
w=J.p(l==null?"Rental Property":l)
l=n.at
l=l==null?m:J.n(l,"unitName")
v=J.p(l==null?"":l)
l=n.at
l=l==null?m:J.n(l,"tenantName")
u=J.p(l==null?"Resident":l)
l=A.cA(m,m,!0,m,m,m,m,m,m,m,D.dqL,m)
if(n.x)t=B.bL
else if(n.Q)t=A.ay(new A.M(B.aH,A.A(A.a([D.b4w,B.G,A.c("Renewal Submitted",m,m,m,m,A.q(d).ok.f,m,m,m),B.R,D.dH5],x.p),B.m,B.i,B.L,0,B.l),m),m,m,m,m,m)
else{t=A.c(w+(v.length!==0?" \u2014 "+v:""),m,m,m,m,m,m,m,m)
s=x.p
t=A.a([A.ay(A.bw(!1,m,m,m,!0,m,m,m,!0,m,m,B.JK,m,m,m,m,m,m,!1,m,m,m,m,m,A.c("Resident: "+u,m,m,m,m,m,m,m,m),m,t,m,m,m,m),m,m,m,m,m),B.G],s)
if(n.as!=null){r=x.B.i("aG.T")
q=B.aG.h(0,r.a(50))
q.toString
p=A.a6(8)
o=n.as
o.toString
r=B.aG.h(0,r.a(900))
r.toString
t.push(new A.M(B.bS,A.fN(!1,B.b4,!0,p,new A.M(B.an,A.c(o,m,m,m,m,A.O(m,m,r,m,m,m,m,m,m,m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m),m,m,m),m),B.E,q,0,m,m,m,m,m,B.cG),m))}t.push(A.Y(m,B.v,!1,m,!0,B.k,m,A.Z(),n.e,m,m,m,m,m,2,D.bsE,B.o,!0,m,!0,m,!1,m,B.B,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.y,m,m,m,m,m,m,m,m,m,m,m,m,!0,B.p,m,B.C,m,m,m,m))
t.push(B.G)
t.push(A.Y(m,B.v,!1,m,!0,B.k,m,A.Z(),n.f,m,m,m,m,m,2,D.bdg,B.o,!0,m,!0,m,!1,m,B.B,m,m,m,m,m,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.y,m,m,m,m,m,m,m,m,m,m,m,m,!0,B.p,m,B.C,m,m,m,m))
t.push(B.G)
t.push(A.Y(m,B.v,!1,m,!0,B.k,m,A.Z(),n.r,m,m,m,m,m,2,D.bkw,B.o,!0,m,!0,m,!1,m,B.B,m,m,m,m,B.aI,m,m,m,1,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.y,m,m,m,m,m,m,m,m,m,m,m,m,!0,B.p,m,B.C,m,m,m,m))
t.push(B.G)
t.push(A.H(A.a([A.a2(A.aI(B.je,m,A.c("Effective: "+B.c.gS(n.ax.a7().split("T")),m,m,m,m,m,m,m,m),new C.eb1(n,d),m),1),B.aW,A.a2(A.aI(B.zH,m,A.c("Expiry: "+B.c.gS(n.ay.a7().split("T")),m,m,m,m,m,m,m,m),new C.eb2(n,d),m),1)],s),B.m,B.i,B.j,0,m))
t.push(B.G)
s=n.z
r=s?m:n.gbKd()
s=s?B.cs:B.Js
q=n.CW
if(q!=null)q="Uploaded: "+q
else{q=n.ch
q=q!=null?"Declaration Attached (ID #"+A.k(q)+")":"Upload Renewed Declaration (PDF / Photo)"}t.push(A.aI(s,m,A.c(q,m,m,m,m,m,m,m,m),r,m))
t.push(B.G)
t.push(A.Y(m,B.v,!1,m,!0,B.k,m,A.Z(),n.w,m,m,m,m,m,2,D.bsW,B.o,!0,m,!0,m,!1,m,B.B,m,m,m,m,m,m,m,m,2,m,m,!1,"\u2022",m,m,m,m,m,!1,m,m,!1,m,!0,m,B.y,m,m,m,m,m,m,m,m,m,m,m,m,!0,B.p,m,B.C,m,m,m,m))
t.push(B.U)
s=n.y
r=s?m:n.gbUa()
t.push(A.aX(B.iE,m,A.c(s?"Submitting...":"Submit Insurance Renewal",m,m,m,m,m,m,m,m),r,m))
t=A.eS(t,m,m,m,m,B.T,!1)}return A.cd(l,m,A.dh(new A.aZ(B.rA,new A.M(B.y,t,m),m),m,m),m,m,m,m)}}
var z=a.updateTypes(["b0<~>()"])
C.ben.prototype={
$2(d,e){var w
A.a8(d)
A.a8(e)
w=this.a
w.a=w.a+(74+B.d5.bl(this.b.bCp(d,e)).length+B.d5.bl(e).length+2)},
$S:121}
C.eaN.prototype={
$0(){var w=this.a
w.x=!1
w.as="Missing insurance compliance renewal token."},
$S:0}
C.eaO.prototype={
$0(){return this.a.x=!1},
$S:0}
C.eaP.prototype={
$0(){var w=this.a
w.z=!0
w.as=null},
$S:0}
C.eaQ.prototype={
$0(){var w=this.a,v=this.b,u=J.ad(v),t=A.ap(u.h(v,"documentMediaId"))
w.ch=t==null?null:B.e.D(t)
v=u.h(v,"fileName")
w.CW=J.p(v==null?this.c.b:v)},
$S:0}
C.eaR.prototype={
$0(){return this.a.as="Document upload failed ("+this.b.b+")."},
$S:0}
C.eaS.prototype={
$0(){return this.a.as="Document upload failed: "+A.k(this.b)},
$S:0}
C.eaT.prototype={
$0(){return this.a.z=!1},
$S:0}
C.eaU.prototype={
$0(){return this.a.as="Please enter your insurer name and policy number."},
$S:0}
C.eaV.prototype={
$0(){var w=this.a
w.y=!0
w.as=null},
$S:0}
C.eaW.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.eaX.prototype={
$0(){return this.a.as="Submission failed ("+this.b.b+")."},
$S:0}
C.eaY.prototype={
$0(){return this.a.as="Submission error: "+A.k(this.b)},
$S:0}
C.eaZ.prototype={
$0(){return this.a.y=!1},
$S:0}
C.eb1.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.ax
w=2
return A.b(A.dy(u.b,A.aV(2020,1,1,0,0,0,0),null,s,A.aV(2035,1,1,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)t.l(new C.eb0(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eb0.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.eb2.prototype={
$0(){var w=0,v=A.j(x.H),u=this,t,s,r
var $async$$0=A.e(function(d,e){if(d===1)return A.f(e,v)
for(;;)switch(w){case 0:t=u.a
s=t.ay
w=2
return A.b(A.dy(u.b,A.aV(2020,1,1,0,0,0,0),null,s,A.aV(2040,1,1,0,0,0,0)),$async$$0)
case 2:r=e
if(r!=null)t.l(new C.eb_(t,r))
return A.h(null,v)}})
return A.i($async$$0,v)},
$S:1}
C.eb_.prototype={
$0(){return this.a.ay=this.b},
$S:0};(function installTearOffs(){var w=a._instance_0u
var v
w(v=C.ajE.prototype,"gbKd","GE",0)
w(v,"gbUa","aeQ",0)})();(function inheritance(){var w=a.inherit,v=a.inheritMany
w(C.au6,A.aw)
w(C.au7,A.Nn)
w(C.ben,A.pR)
w(C.G2,A.aB)
w(C.ajE,A.a_)
v(A.lN,[C.eaN,C.eaO,C.eaP,C.eaQ,C.eaR,C.eaS,C.eaT,C.eaU,C.eaV,C.eaW,C.eaX,C.eaY,C.eaZ,C.eb1,C.eb0,C.eb2,C.eb_])})()
A.oO(b.typeUniverse,JSON.parse('{"au7":{"Nn":[]},"G2":{"aB":[],"w":[],"G":[]},"ajE":{"a_":["G2"],"a_.T":"G2"}}'))
var y={c:"\r\ncontent-type: text/plain; charset=utf-8\r\ncontent-transfer-encoding: binary"}
var x=(function rtii(){var w=A.b2
return{e:w("a3<au6>"),s:w("a3<m>"),p:w("a3<w>"),t:w("a3<u>"),L:w("V<u>"),P:w("P<m,@>"),B:w("jc"),N:w("m"),z:w("@"),S:w("u"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.b4w=new A.z(B.dC,56,B.ay,null,null)
D.bdg=new A.B(null,null,null,"Policy Number",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bkw=new A.B(null,null,null,"Liability Coverage Limit (CAD)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bsE=new A.B(null,null,null,"Insurance Carrier / Provider",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.bsW=new A.B(null,null,null,"Notes (Optional)",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.q,!0,null,null,null,null)
D.a2O=w([13,10],x.t)
D.a8U=w([43,95,45,46,48,49,50,51,52,53,54,55,56,57,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122],x.t)
D.dqL=new A.d("Tenant Insurance Compliance Renewal",null,null,null,null,null,null,null,null,null,null)
D.dH5=new A.d("Thank you! Your updated insurance declaration has been queued for landlord verification.",null,null,B.bu,null,null,null,null,null,null,null)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fBP","eIo",()=>A.bc("\\r\\n|\\r|\\n",!0,!1))
w($,"fy8","f3Y",()=>A.eWb(null))
w($,"fAP","ePJ",()=>A.bc("^[\\x00-\\x7F]+$",!0,!1))})()};
(a=>{a["v1HRo6JE95HoRc0M+PaPq6va5Ec="]=a.current})($__dart_deferred_initializers__);