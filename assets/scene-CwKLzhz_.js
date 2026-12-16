import{G as H,t as se,q as Q,u as ne,m as re,F as X,c as F,V as O,M as $,T as ie,r as ce,j as ee,i as le,l as me,W as fe,v as he,f as J,D as de,H as pe,O as K}from"./three-DCuyrdGp.js";import{c as ue,g as ve,h as ge,f as we}from"./aura-BI28g1SV.js";const E=(u,a,s=0)=>new O(u,a,s),G=Math.PI/180,j=[930,837,0],xe=[[812,940],[760,890],[350,708],[365,661],[410,631],[453,603],[485,584],[486,568],[452,566],[413,568],[388,540],[381,500],[403,470],[430,447],[439,438],[481,424],[493,438],[539,433],[551,375],[568,342],[717,294],[995,358],[1028,383],[1060,398],[1118,384],[1168,402],[1213,410],[1215,524],[1114,697],[1147,731],[1080,757],[1036,818],[946,895],[854,962]],be=[[820,940],[898,895],[993,811],[1040,755],[1074,733],[1144,707],[1402,968],[1402,1762],[841,1762]],ye=[{name:"index",axis:[[574,403,-68],[405,331,-61],[332,212,-52],[338,53,-45]],widths:[63,55,56],curl:[8.25,13,13],lag:0,shells:[[[345,323],[424,298],[466,264],[569,318],[577,348],[559,368],[546,407],[552,437],[510,452],[489,442],[439,401],[408,382],[374,355]],[[282,205],[333,204],[397,173],[479,284],[466,306],[438,315],[416,342],[387,361],[366,331]],[[270,2],[440,0],[418,132],[398,204],[365,220],[325,233],[276,198]]]},{name:"middle",axis:[[468,464,-31],[246,354,-24],[181,186,-16],[167,16,-5]],widths:[72,60,57],curl:[6,11.5,14.5],lag:.28,shells:[[[209,365],[245,345],[302,321],[331,316],[373,352],[425,397],[453,432],[450,448],[413,479],[378,467],[305,415],[260,401]],[[124,167],[194,167],[239,135],[329,330],[284,352],[247,379],[208,370],[170,256]],[[107,0],[282,0],[259,114],[242,179],[218,204],[171,210],[128,193]]]},{name:"ring",axis:[[426,533,20],[220,466,28],[98,300,31],[26,126,31]],widths:[76,66,59],curl:[4,8.35,12.5],lag:.54,shells:[[[177,466],[221,457],[268,419],[304,423],[404,476],[393,504],[393,543],[421,563],[321,570],[274,554],[237,528]],[[46,288],[106,281],[140,250],[181,298],[290,427],[262,457],[237,481],[210,492],[160,456]],[[0,73],[119,78],[146,233],[162,258],[140,301],[99,327],[40,292]]]},{name:"little",axis:[[484,618,82],[253,627,85],[123,518,91],[15,377,93]],widths:[67,53,53],curl:[3.2,6.75,9],lag:.76,shells:[[[189,631],[238,606],[265,550],[308,555],[400,560],[436,568],[462,552],[498,557],[519,591],[521,640],[497,677],[457,685],[396,707],[285,686]],[[60,516],[102,503],[148,477],[179,481],[273,541],[278,613],[254,646],[188,651]],[[0,324],[90,324],[178,488],[156,519],[115,546],[35,524],[0,445]]]},{name:"thumb",axis:[[1156,448,43],[1169,238,56],[1074,50,66]],widths:[105,103],curl:[-15,-15],lag:.12,shells:[[[1018,387],[1073,256],[1145,218],[1252,235],[1210,425],[1182,480],[1143,491],[1120,429],[1099,402],[1077,398],[1028,406]],[[959,0],[1242,0],[1250,235],[1183,268],[1085,295],[975,223]]]}];function Y(u,a,s,f,x,M){const b=u.map(([e,t])=>new Q(e,t)),h=ne.triangulateShape(b,[]),n=E(...a),d=E(...s),p=d.x-n.x,z=d.y-n.y,g=Math.hypot(p,z),v=-z/g,C=p/g,w=[],T=[],i=[],l=[],S=new Map;function A(e,t){const o=Math.round(e*1024)*4194304+Math.round(t*1024);if(S.has(o))return S.get(o);const r=((e-n.x)*p+(t-n.y)*z)/(g*g),c=Math.max(-.998,Math.min(.998,((e-n.x)*v+(t-n.y)*C)/f)),m=Math.sqrt(1-c*c),L=(d.z-n.z)*r+(m-.5)*x,P=w.length/3,V=Math.max(0,t-1122);w.push(e-n.x+V*(.45+59e-5*(e-919)),t-n.y,L),T.push(e/1402,1-t/1122);const k=E(v*c*x/f,C*c*x/f,m).normalize();return i.push(...k.toArray()),S.set(o,P),P}function q(e,t,o){const r=e.distanceToSquared(t),c=e.distanceToSquared(o),m=t.distanceToSquared(o);if(Math.max(r,c,m)>(f>160?33:14)**2){m>=r&&m>=c?[e,t,o]=[t,o,e]:c>=r&&c>=m&&([e,t,o]=[o,e,t]);const L=e.clone().lerp(t,.5);q(e,L,o),q(L,t,o)}else l.push(A(e.x,e.y),A(t.x,t.y),A(o.x,o.y))}h.forEach(([e,t,o])=>q(b[e],b[t],b[o]));const y=new re;return y.setIndex(l),y.setAttribute("position",new X(w,3)),y.setAttribute("normal",new X(i,3)),y.setAttribute("uv",new X(T,2)),new F(y,M)}const Me=new $({color:2367780,metalness:.69,roughness:.32}),ze=new $({color:7432552,metalness:.67,roughness:.29}),Se=new ce(1,1,1,36).rotateX(Math.PI/2),qe=new ie(.84,.055,8,36);function Ce(u,a){const s=new H,f=new F(Se,Me);f.scale.z=.81;const x=new F(qe,ze);x.position.z=.415,s.add(f,x),s.scale.setScalar(a),s.position.z=-a*.69,u.add(s)}function Te(u){const a=new H,s=new H;s.name="Wrist",s.position.set(...j),a.add(s);const f=Y(be,j,[1180,1122,0],234,51,u);f.position.copy(s.position),f.position.z+=30,a.add(f);const x=Y(xe,j,[697,441,0],510,51,u);x.name="Palm",s.add(x);const M=ye.map(({name:h,axis:n,widths:d,shells:p,curl:z,lag:g})=>{let v=s;const C=p.map((T,i)=>{const l=new H;l.name=h+"."+(i+1),l.position.copy(E(...n[i])).sub(E(...i?n[i-1]:j)),v.add(l),Ce(l,d[i]*(h==="thumb"?.32:i===0?.68:.46));const S=Y(T,n[i],n[i+1],d[i],d[i]*.54,u);return l.add(S),v=l,l}),w=new se;return w.position.copy(E(...n.at(-1))).sub(E(...n.at(-2))),v.add(w),{name:h,lag:g,joints:C,curl:z,tip:w}});function b(h){const{angle:n,approach:d,swirl:p,pulse:z,x:g,y:v,touch:C,fold:w}=h;s.rotation.order="ZXY",s.rotation.set(G*(2*p+1.6*v),G*(1.8*p+2*g),G*(.54*p+1.12*d+.65*g));for(const{name:T,lag:i,joints:l,curl:S}of M){const A=T==="thumb"?-1:1;l.forEach((q,y)=>{const e=w(i+.095*y),t=Math.sin(n*2-i*3.4-.48*y),o=e+.1*t+.035*p+C*.1,r=Math.max(-.12,Math.min(1.1,o));q.rotation.order="ZXY",q.rotation.z=G*(S[y]*r+A*(y?.55:1.8)*g),q.rotation.x=G*((y===0?-3.6:4.1)*r+1.5*t),q.rotation.y=G*A*(1.9*p-2.8*r+.7*v)})}}return{root:a,pose:b,chains:M}}const Le=`
  varying vec3 point;
  uniform float t; uniform float charge;
  uniform float turn;
  uniform vec2 pointer;
  uniform float impulse;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  float strip(vec3 ray, vec3 light, float width, float height){
    vec3 normal = normalize(light);
    vec3 right = normalize(cross(normal, vec3(0.,1.,0.)));
    vec3 up = cross(right,normal);
    vec2 uv = vec2(dot(ray,right),dot(ray,up))/vec2(width,height);
    return (1.-smoothstep(.8,1.05,length(uv)))*step(0.,dot(normal,ray));
  }
  void main(){
    vec3 n=normalize(point);
    vec2 xy=n.xy;
    float rim=1.-n.z;
    vec3 reflected=reflect(vec3(0.,0.,-1.),n);
    reflected.xy=rotate(pointer.x*.13)*reflected.xy;
    reflected.yz=rotate(pointer.y*.14)*reflected.yz;
    vec3 refracted=refract(vec3(0.,0.,-1.),n,0.71);
    vec3 inner=normalize(n-2.*dot(refracted,n)*refracted);
    vec3 field=inner;
    field.xy=rotate(.47+sin(t)*.24+turn*.5)*field.xy;
    field.xz=rotate(1.24+sin(t-.28)*1.34+turn)*field.xz;
    float vein=field.y+.17*sin(field.x*3.+field.z*2.+t)+.12*cos(field.z*3.-turn);
    float bands=pow(.5+.5*cos(vein*10.+t),3.);
    float filaments=pow(.5+.5*cos(vein*54.+field.x*4.+t),8.);
    float caustic=pow(1.-abs(clamp(vein+.19,-1.,1.)),5.);
    vec3 base=mix(vec3(.99,.175,.015),vec3(.73,.045,.0),smoothstep(-.32,1.,xy.y));
    base=mix(base,vec3(1.,.44,.015),(1.-smoothstep(-.97,.45,xy.y))*.85);
    base+=vec3(.25,.17,.005)*bands + vec3(.025,.036,.005)*filaments;
    base+=vec3(.17,.21,.015)*caustic;
    float fire=pow(max(0.,dot(n,normalize(vec3(.14,-.78,.6)))),9.);
    base+=vec3(.38,.28,.055)*fire;
    base=mix(base,vec3(.61,.075,.01),.85*smoothstep(.38,.9,rim));
    base+=vec3(.32,.23,.03)*exp(-abs(rim-.68)*24.);
    base+=vec3(.42,.17,.04)*pow(rim,7.);
    float band=strip(reflected,vec3(-.63,.69,-.12),.53,.29);
    float white=strip(reflected,vec3(-.63,.69,-.12),.38,.17);
    float pin=strip(reflected,vec3(.92,.37,-.37),.055,.49);
    float gleam=strip(reflected,vec3(-.65,-.62,-.31),.094,.41);
    base=mix(base,vec3(1.,.95,.83),.17*band+.55*white+.75*pin+.35*gleam);
    base+=vec3(.85,.66,.5)*pow(max(0.,dot(reflected,normalize(vec3(-.55,.67,.51)))),65.);
    base+=vec3(.23,.19,.17)*pow(max(0.,dot(reflected,normalize(vec3(.04,1.,-.24)))),3.);
    base+=vec3(.4,.29,.09)*impulse*(.5+.5*sin(15.*n.z-t*4.));
    
    float angle=atan(n.y,n.x);
    float arc=cos(angle-t*2.+.4);
    float arc2=cos(angle+t-1.16);
    float blade=pow(max(arc,0.),12.)+.38*pow(max(arc2,0.),20.);
    vec3 amber=vec3(1.,.54,.09),cream=vec3(1.,.91,.63);
    float heat=pow(max(0.,dot(n,normalize(vec3(-.21+.34*sin(t),-.63,.75)))),7.);
    base+=charge*(vec3(.1,.145,.027)+heat*vec3(.14,.29,.15));
    base+=cream*(.19+.78*charge)*blade*exp(-abs(n.z-.29)*17.);
    base+=amber*(.16+.58*charge)*pow(rim,3.);
    base+=cream*.37*charge*exp(-abs(n.z-.19)*19.);
    float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
    gl_FragColor=vec4(base+(grain-.5)*.019,1.);
  }
`;function We(u){const a={metal:{value:u},light:{value:new O},power:{value:0},time:{value:0},radius:{value:0}};return new ee({uniforms:a,side:le,vertexShader:`
      varying vec2 v; varying vec3 p,n;
      void main(){
        v=uv;
        n=normalize(normalMatrix*normal);
        vec4 q=modelMatrix*vec4(position,1.);
        p=q.xyz;
        gl_Position=projectionMatrix*viewMatrix*q;
      }`,fragmentShader:`
      uniform sampler2D metal;
      uniform vec3 light;
      uniform float power,time,radius;
      varying vec2 v; varying vec3 p,n;
      void main(){
        vec4 skin=texture2D(metal,v);
        if(skin.a<.42) discard;
        vec3 col=skin.rgb;
        if(v.y<0.){
          float q=v.x*1402.-919.;
          float h=-v.y*1122.;
          float axial=h+.58*q-183.+.00035*(q-120.)*(q-120.);
          float brushed=fract(sin(dot(v,vec2(1896.54,8218.44)))*538.79);
          col+=(brushed-.5)*.063*smoothstep(0.,8.,h);
          
          float v1=.18+.44*exp(-pow(abs((q-60.)*.018),2.))+.34*exp(-pow(abs((q-219.)*.008),2.));
          float trim=1.-smoothstep(16.,18.,abs(axial-45.));
          vec3 chrome=vec3(v1)*vec3(1.,.985,.973)+.18*exp(-abs(q-123.)*.035)+.24*exp(-abs(axial-35.)*.52);
          chrome+=.28*exp(-abs(q-27.)*.12);
          float recess=smoothstep(17.,20.,axial)*(1.-smoothstep(67.,72.,axial));
          vec3 g=mix(.12*col,chrome,trim);
          g+=vec3(.86,.31,.06)*(1.-smoothstep(1.,2.,abs(axial-56.)));
          col=mix(col,g,recess*smoothstep(0.,20.,h));
          col*=1.-.17*smoothstep(90.,390.,axial);
        }
        vec3 delta=light-p;
        vec3 L=normalize(delta);
        float dist=length(delta)/radius;
        float lum=dot(col,vec3(.25,.64,.11));
        float chrome=smoothstep(.05,.41,lum);
        vec3 N=normalize(n);
        float incidence=max(0.,dot(N,L));
        float spec=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),14.);
        float shade=pow(max(.001,1.-smoothstep(.92,5.28,dist)),2.);
        float gold=smoothstep(.02,.46,col.r-col.b);
        float run=exp(-pow(abs(dist-2.35-.92*cos(time*2.+.4))*2.7,2.));
        float contour=pow(1.-max(0.,N.z),2.);
        float powerAt=power*(.26+1.24*shade);
        vec3 amber=vec3(1.,.37,.046);
        // A soft source with a sharper reflection travelling up the links.
        col+=powerAt*amber*(.10+incidence*.26+spec*.47+contour*.21)*chrome;
        col+=vec3(1.,.61,.19)*gold*(.61*shade*power+.36*run*power);
        col+=vec3(.61,.33,.10)*spec*run*chrome*(.15+.69*power);
        col+=vec3(1.,.35,.025)*pow(max(.001,shade),2.)*power*.17;
        float cable=gold*smoothstep(.12,.36,col.r)*smoothstep(.53,.66,v.x)*(1.-smoothstep(.29,.46,v.y));
        col+=cable*vec3(.99,.64,.12)*(.16+.58*power+.34*sin(26.*v.y-time*3.));
        gl_FragColor=vec4(col,1.);
      }`})}function Ae(){const u={t:{value:0},pointer:{value:new Q},turn:{value:0},impulse:{value:0},charge:{value:0}},a=new ee({uniforms:u,vertexShader:`varying vec3 point;
      void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Le});return new F(new me(1,128,72),a)}const U=1402,te=1122,B=-.08*U,I=.16*te,_=U*1.16,Pe=te*1.16;function Ge(u,a,s){const f=document.createElement("canvas"),x=f.getContext("webgl2",{alpha:!0,antialias:!0}),M=a.getContext("2d"),b=s.getContext("2d");if(!x||!M||!b)return;const h=new fe({canvas:f,context:x,alpha:!0,antialias:!0});h.setClearColor(0,0),h.autoClear=!1;const n=new he(u);n.anisotropy=4,n.needsUpdate=!0;const d=We(n),p=Te(d);p.root.scale.y=-1;const z=new J,g=new de(16767420,2.8);g.position.set(0,3,5),z.add(p.root,new pe(16774376,14539745,1.3),g);const v=new K(B,B+_,I,I-Pe,10,3800);v.position.z=1800;const C=Ae(),w=new J;w.add(C);const T=new K(-1.035,1.035,1.035,-1.035,.1,10);T.position.z=3;const i=new O,l={x:0,y:0,r:0};function S(e,t,o){a.width=e,a.height=t,v.bottom=I-_*t/e,v.updateProjectionMatrix(),s.width=s.height=3*o,l.x=l.y=o*1.5,l.r=o/2.07,h.setSize(Math.max(e,o),t+o,!1)}function A(e){S(e,Math.round(e*1.04),Math.round(e*.385)),d.uniforms.light.value.set(750,180,215),d.uniforms.radius.value=248}function q(){const e=u.parentElement,t=s.closest(".ed-orb-track"),o=t.parentElement,r=e.offsetWidth/U;if(!r||!t.offsetWidth)return;const c=t.offsetWidth,m=Math.min(devicePixelRatio,2,1450/a.clientWidth),L=Math.max(1,Math.round(c*m));S(Math.round(a.clientWidth*m),Math.round(a.clientHeight*m),L);const P=(o.offsetLeft+t.offsetLeft+c/2-e.offsetLeft)/r,V=(o.offsetTop+t.offsetTop+c/2-e.offsetTop)/r,k=c/2.07/r;d.uniforms.light.value.set(P,-V,k*.78),d.uniforms.radius.value=Math.max(k,165)}return{surface:f,resize:q,filmSize:A,draw:(e,t,o,r=!1)=>{const c=ue(e,t),{angle:m,swirl:L,charge:P,pulse:V,touch:k,x:N,y:Z}=c;p.root.position.set((2.3*Math.sin(m)+6*N)/.628,(3.8*Math.sin(m)+21*c.approach+2.7*Z)/.628,0),p.pose(c),d.uniforms.power.value=P,d.uniforms.time.value=m;const D=C.material.uniforms;D.t.value=m,D.charge.value=P,D.turn.value=.16*L+.24*N+o,D.pointer.value.set(N+.32*L,Z+.36*Math.cos(m)),D.impulse.value=.24*V+.48*k;const W=s.width/3;if(h.clear(),r||(h.setViewport(0,0,a.width,a.height),h.render(z,v)),h.setViewport(0,a.height,W,W),h.render(w,T),!r){M.setTransform(1,0,0,1,0,0),M.clearRect(0,0,a.width,a.height),M.drawImage(f,0,W,a.width,a.height,0,0,a.width,a.height),M.scale(a.width/_,a.width/_);for(const[R,oe]of p.chains.entries()){i.setFromMatrixPosition(oe.tip.matrixWorld);const ae=Math.exp((Math.cos(m-2.45-.095*R)-1)*43)+.48*k;ve(M,i.x-B,I-i.y,41,ae*(R===0||R===4?.92:.55),-.6)}}b.clearRect(0,0,s.width,s.height),ge(b,l,c),b.drawImage(f,0,0,W,W,W,W,W,W),we(b,l,c)},dispose(){const e=new Set,t=new Set;for(const o of[z,w])o.traverse(r=>{r instanceof F&&(e.add(r.geometry),t.add(r.material))});e.forEach(o=>o.dispose()),t.forEach(o=>o.dispose()),n.dispose(),h.dispose()}}}export{Ge as createScene};
