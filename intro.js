(function(){
    var intro=document.getElementById('intro'),cv=document.getElementById('sky'),root=document.documentElement,R=null,raf=0,alive=true;
    if(location.hash.length>1){intro.hidden=true;return}
    document.body.style.overflow='hidden';
    function enter(){alive=false;cancelAnimationFrame(raf);intro.classList.add('out');document.body.style.overflow='';window.scrollTo(0,0);setTimeout(function(){intro.hidden=true;if(R)R.dispose()},1000)}
    document.getElementById('enter').onclick=enter;
    document.getElementById('itheme').onclick=function(){document.getElementById('theme').click()};
    if(typeof THREE==='undefined')return;
    var T=THREE,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
    var sc=new T.Scene(),cam=new T.PerspectiveCamera(45,1,.1,100);cam.position.set(0,.4,9);
    sc.add(new T.AmbientLight(0xffffff,.8));var dl=new T.DirectionalLight(0xffffff,.7);dl.position.set(3,5,6);sc.add(dl);
    function M(c){return new T.MeshLambertMaterial({color:c})}
    function sp(r,c,x,y,z,a,b,d){var m=new T.Mesh(new T.SphereGeometry(r,20,16),M(c));m.position.set(x||0,y||0,z||0);m.scale.set(a||1,b||1,d||1);return m}
    var cMats=[];
    function cloud(s){var g=new T.Group(),m=new T.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.95});cMats.push(m);
    [[0,0,0,1],[1,-.15,.1,.8],[-1,-.15,0,.8],[.5,.35,0,.7],[-.5,.3,.1,.65],[1.8,-.3,0,.5],[-1.8,-.3,0,.5]].forEach(function(a){var b=new T.Mesh(new T.SphereGeometry(a[3],18,14),m);b.position.set(a[0],a[1],a[2]);b.scale.y=.8;g.add(b)});g.scale.setScalar(s);return g}
    function critter(kind,base){var G=new T.Group(),F=0xffffff,P=0xff8fc2,D=0x3b1d2c;
    G.add(sp(1,F,0,-1,0,1,.95,.9));G.add(sp(.3,F,-.5,-1.75,.65,1,.7,1.2));G.add(sp(.3,F,.5,-1.75,.65,1,.7,1.2));
    var tail=new T.Group();tail.position.set(.8,-1.3,-.5);tail.add(kind==='cat'?sp(.25,P,.5,.3,0,1,2.2,1):sp(.32,F,.1,0,0));G.add(tail);
    var H=new T.Group();H.position.y=.5;G.add(H);H.add(sp(1.15,F,0,0,0,1.12,.95,1));
    var ears=[];[-1,1].forEach(function(s){var e,i;if(kind==='cat'){e=new T.Mesh(new T.ConeGeometry(.45,.85,4),M(F));e.position.set(s*.75,.95,0);e.rotation.z=-s*.4;i=new T.Mesh(new T.ConeGeometry(.24,.5,4),M(P));i.position.set(0,-.05,.18);e.add(i)}else{e=sp(.3,F,s*.5,1.55,0,1,2.5,.6);e.rotation.z=-s*.12;e.add(sp(.15,P,0,0,.14,1,2.3,.5))}H.add(e);ears.push(e)});
    var eyes=[];[-1,1].forEach(function(s){var e=sp(.14,D,s*.5,.12,1.05,1,1.3,.6);H.add(e);eyes.push(e);H.add(sp(.05,F,s*.5+.04,.2,1.15));H.add(sp(.2,P,s*.85,-.28,.85,1,.65,.4))});
    H.add(sp(.11,P,0,-.12,1.14,1.2,.8,.7));
    if(kind==='cat'){[-1,1].forEach(function(s){[.08,-.1].forEach(function(y,j){var w=new T.Mesh(new T.CylinderGeometry(.015,.015,.7,6),M(P));w.position.set(s*1,-.18+y,.95);w.rotation.z=Math.PI/2+s*(j?-.15:.15);H.add(w)})})}
    return {g:G,H:H,eyes:eyes,tail:tail,ears:ears,base:base}}
    var world=new T.Group();sc.add(world);
    var cat=critter('cat',.3),bun=critter('bunny',-.7);world.add(cat.g);
    var cc=cloud(2.3);cc.position.set(0,-2.4,-.3);world.add(cc);
    bun.g.scale.setScalar(.45);bun.g.position.set(2.2,-.7,.8);world.add(bun.g);
    var bc=cloud(.9);bc.position.set(2.2,-1.5,.6);world.add(bc);
    var sun=new T.Mesh(new T.SphereGeometry(1.8,32,24),new T.MeshBasicMaterial({color:0xffc4de})),halo=new T.Mesh(new T.SphereGeometry(2.6,32,24),new T.MeshBasicMaterial({color:0xffc4de,transparent:true,opacity:.28}));
    sun.position.set(-3.5,3.2,-9);halo.position.copy(sun.position);sc.add(sun,halo);
    var far=[];for(var i=0;i<7;i++){var c=cloud(.7+Math.random()*.9);c.position.set(-12+i*4,-3.5+Math.random()*8,-7+Math.random()*5);c.userData.v=.15+Math.random()*.3;sc.add(c);far.push(c)}
    var N=260,pos=new Float32Array(N*3);for(var j=0;j<N;j++){pos[j*3]=(Math.random()-.5)*28;pos[j*3+1]=(Math.random()-.4)*16;pos[j*3+2]=-12+Math.random()*5}
    var sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(pos,3));
    var stars=new T.Points(sg,new T.PointsMaterial({size:.09,transparent:true,opacity:.4,color:0xff7ab6}));sc.add(stars);
    var cLight=new T.Color(0xffc4de),cMoon=new T.Color(0xfff6fa),cNight=new T.Color(0xe3b0cc),cW=new T.Color(0xffffff),cP=new T.Color(0xff7ab6);
    var bal=[],bf=[],spanX=3,BC=[0xff7ab6,0xffb3d3,0xffffff,0xc79bff,0xffd1e6,0xff9fcb];
    for(var b=0;b<6;b++){var g=new T.Group();g.add(sp(.5,BC[b],0,0,0,.85,1.05,.85));g.add(sp(.12,0xffffff,-.2,.3,.4));g.add(sp(.07,BC[b],0,-.56,0,1.4,.8,1.4));
    g.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,-.6,0),new T.Vector3(.06,-1,0),new T.Vector3(-.06,-1.5,0),new T.Vector3(0,-2,0)]),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.7})));
    g.userData={ph:b*1.3,v:.25+Math.random()*.25,y:-6+b*2.2,bx:0};g.position.z=-2-Math.random()*2;sc.add(g);bal.push(g)}
    var BFC=[0xff7ab6,0xc79bff,0xffd166];
    for(var q=0;q<3;q++){var B=new T.Group(),wm=new T.MeshBasicMaterial({color:BFC[q],side:T.DoubleSide,transparent:true,opacity:.92}),ws=[];
    [-1,1].forEach(function(s){var p=new T.Group(),u=new T.Mesh(new T.CircleGeometry(.32,14),wm),l=new T.Mesh(new T.CircleGeometry(.22,14),wm);u.position.set(s*.28,.15,0);u.scale.set(1,1.2,1);l.position.set(s*.2,-.2,0);p.add(u,l);B.add(p);ws.push(p)});
    B.add(sp(.06,0x3b1d2c,0,0,0,.7,2,.7));B.userData={ws:ws,ph:q*2.1,cx:q-1,cy:q*.8-.2};B.position.z=1.5;sc.add(B);bf.push(B)}
    function fly(t,dt){bal.forEach(function(g){var d=g.userData;d.y+=d.v*dt;if(d.y>7)d.y=-7;g.position.x=d.bx+Math.sin(t*.8+d.ph)*.3;g.position.y=d.y;g.rotation.z=Math.sin(t+d.ph)*.08});
    bf.forEach(function(B){var d=B.userData,a=Math.sin(t*16+d.ph)*.9;B.position.x=d.cx*spanX*.45+Math.sin(t*.6+d.ph)*2.2;B.position.y=d.cy+Math.sin(t*.9+d.ph*1.3)*1.1;B.rotation.z=Math.cos(t*.6+d.ph)*.4;d.ws[0].rotation.y=a;d.ws[1].rotation.y=-a})}
    var px=0,py=0,hop=0,kk=0,last=0;
    function size(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();spanX=4.55*(w/h);bal.forEach(function(g,i){g.userData.bx=((i/(bal.length-1))-.5)*1.8*spanX});if(w/h<.9){world.scale.setScalar(.6);world.position.set(0,1.9,0)}else{world.scale.setScalar(1);world.position.set(3,-.2,0)}}
    function pet(c,t,ph,hv){c.g.position.y=c.base+Math.sin(t*1.6+ph)*.12+hv;c.tail.rotation.z=Math.sin(t*3+ph)*.4;c.ears[0].rotation.z+= (Math.sin(t*5+ph)*.04-0)*(((t+ph)%5)<.4?1:0);
    var b=((t+ph)%4.5)<.12?.1:1.3;c.eyes.forEach(function(e){e.scale.y=b});c.H.rotation.y+=(px*.5-c.H.rotation.y)*.08;c.H.rotation.x+=(py*.3-c.H.rotation.x)*.08}
    function draw(t){var dt=Math.min(t-last,.05);last=t;var dark=root.getAttribute('data-theme')==='dark';kk+=((dark?1:0)-kk)*.06;
    sun.material.color.copy(cLight).lerp(cMoon,kk);halo.material.color.copy(sun.material.color);
    cMats.forEach(function(m){m.color.copy(cW).lerp(cNight,kk);m.opacity=.95-.3*kk});
    stars.material.color.copy(cP).lerp(cW,kk);stars.material.opacity=(.3+.65*kk)*(.75+.25*Math.sin(t*2));
    far.forEach(function(c){c.position.x+=c.userData.v*dt;if(c.position.x>14)c.position.x=-14});
    hop=Math.max(0,hop-dt/.7);var hv=hop>0?Math.sin((1-hop)*Math.PI)*.9:0;
    pet(cat,t,0,hv);pet(bun,t,1.7,hv*.6);fly(t,dt);
    cam.position.x+=(px*.4-cam.position.x)*.05;cam.position.y+=(.4-py*.25-cam.position.y)*.05;cam.lookAt(0,0,0);R.render(sc,cam)}
    function frame(){if(!alive)return;raf=requestAnimationFrame(frame);draw(performance.now()/1000)}
    intro.addEventListener('pointermove',function(e){px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2});
    cv.addEventListener('pointerdown',function(){hop=1});
    addEventListener('resize',function(){if(alive)size()});
    size();if(rm){draw(1)}else{frame()}
    })();