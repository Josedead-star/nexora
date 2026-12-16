import{i as se,j as ae,k as ce,c as A,P as re,l as we,m as ye,n as L,o as te,V as C,G as T,Q as ne,p as xe,T as ge,b as ie,a as le,q as fe,L as be,r as Me,e as ze,s as Pe,W as Se,f as ke,O as Ae}from"./three-DCuyrdGp.js";import{R as Ve}from"./RoundedBoxGeometry-DqF9-lnf.js";import{t as j,s as _,a as E,l as de,b as Fe}from"./App-CbPF4u-S.js";import"./index-DTYIxPwk.js";import"./identity-CDn32SRk.js";import"./motion-Bof6PphJ.js";const he=`
  varying vec3 N, P;
  varying vec2 tex;
  void main() {
    N = normalMatrix * normal;
    P = position;
    tex = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }
`,Ge=`
  varying vec3 N, P;
  varying vec2 tex;
  float bar(float distance,float width) {
    return 1. - smoothstep(width*.34, width, abs(distance));
  }
  float key(vec3 n) {
    return max(0., dot(n, normalize(vec3(-.6,.83,.6))));
  }
  float fresnel(vec3 n) {
    return pow(1.-clamp(n.z,0.,1.),3.);
  }
`;function K(i,t){return new ae({uniforms:i,vertexShader:he,fragmentShader:Ge+t})}function Ce(i,t,m){return K({center:{value:i},axis:{value:t},height:{value:m},closed:{value:0}},`
    uniform mat3 normalMatrix;
    uniform float height,closed;
    uniform vec3 center,axis;
    void main() {
      vec3 n=normalize(N);
      vec3 delta=P-center;
      vec3 planar=delta-axis*dot(delta,axis);
      float d=length(planar);
      bool front = dot(delta,axis)>-24.;
      if(front) {
        if(d<23.) discard;
        vec3 bevel = normalize(normalMatrix * planar);
        n=normalize(n-bevel*(1.-smoothstep(23.,27.,d))*.93);
      }
      float h=clamp(-P.y/height,0.,1.);
      float a=atan(n.x,max(.01,n.z));
      float satin=.175*exp(-3.5*(a+.60)*(a+.60))+.028*cos(3.3*a+.8);
      float softbox=bar(a+.64,.68)*.12+bar(a-1.23,.51)*.16;
      float diffuse=.152+.14*key(n)+satin+softbox;
      diffuse+=.155*max(0.,n.y)+.11*fresnel(n);
      diffuse-=.071*h;
      vec3 c=vec3(.975,.991,1.01)*diffuse;
      c+=.16*bar(n.y-.17,.23)+.18*bar(n.y+.82,.14);
      c+=.05*bar(a+.31,.47)*bar(n.y+.57,.27);
      c*=.79+.21*smoothstep(0.,.36,h);
      if(front){
        c*=1.-.34*exp(-max(0.,d-23.)*.08);
        c+=vec3(1.,.43,.045)*exp(-.071*max(0.,d-23.))*.19*(1.-closed);
        c*=1.-.47*(1.-smoothstep(29.,55.,d))*closed;
      }
      gl_FragColor = vec4(c,1.);
    }
  `)}function Ie(){return K({},`
    void main(){
      vec3 n=normalize(N);
      float k=key(n);
      vec3 c=mix(vec3(.78,.13,.018),vec3(1.,.343,.071),.55+k*.68+n.y*.25);
      c+=.22*pow(k,9.)+.09*bar(n.y-0.66,.07)+.21*fresnel(n);
      gl_FragColor=vec4(c,1.);
    }
  `)}function O(i,t){const m=K({phase:i,mode:{value:t}},`
    uniform float phase;
    uniform int mode;
    // Modes: 0 flowing metal, 1 the rippled reservoir, 2 floor splash, 3 coin.
    void main() {
      vec3 n=normalize(N);
      float p = phase;
      if(mode==1 || mode==2) {
        vec2 surface=P.xz;
        float r=length(surface);
        float a=atan(surface.y,surface.x+.00001);
        float f=mode==1 ? .085 : .43;
        float wave=f*r-8.*p+.56*sin(3.*a+2.*p)+.7*cos(2.*a+f*r*.3);
        float h = .047*sin(wave) + .013*cos(wave*2.)+.055*sin(1.96+surface.x*.013+surface.y*.025);
        h *= smoothstep(0.,9.,r);
        n=normalize(n+vec3(cos(a)*h,.1*h,-sin(a)*h));
      }
      if(mode==0) {
        float wave=tex.y*22.-23.*p+.7*sin(tex.y*14.-13.*p+tex.x*6.283185);
        n=normalize(n+vec3(.075*sin(wave),.035*cos(wave*2.),.07*sin(wave*2.+1.)));
      }
      vec3 ray=reflect(vec3(0.,0.,-1.),n);
      float a=atan(ray.x,ray.z);
      float u=ray.y+.21*ray.x+.055*sin(a*4.);
      float light=.5+.5*cos(3.*a+.5);
      vec3 tint=vec3(.985,.623,.042);
      vec3 c=tint*(.85+.27*light+.095*n.y);
      c+=vec3(.15,.20,.18)*max(0.,ray.y);
      c=mix(c,vec3(.58,.23,.005),.76*bar(u-.23,.21));
      c=mix(c,vec3(.61,.22,.0),.67*bar(a-.83,.36));
      c=mix(c,vec3(1.,.89,.36),.87*bar(u+.64,.34));
      c=mix(c,vec3(1.,.925,.69),.87*bar(a+.84,.46));
      c=mix(c,vec3(1.,.98,.86),.85*bar(a+.68,.14));
      c+=vec3(.18,.39,.61)*(bar(a-1.85,.20)+.88*bar(u-.57,.082));
      c+=vec3(.15,.18,.13)*bar(a+1.71,.25);
      c=mix(c,vec3(1.,.86,.38),.32*fresnel(n));
      if(mode==1){
        c*=.54+.37*(1.-smoothstep(130.,242.,length(P.xz)));
        c+=vec3(.13,.12,.04)*bar(P.x+65.+P.z*.5,123.);
        c+=vec3(.20,.20,.16)*bar(P.x+138.+P.z*.5,34.);
        c+=vec3(.18,.13,.06)*bar(P.x-173.+P.z*.5,76.);
      }
      if(mode==3){
        c*=.63+.37*smoothstep(-5.,-2.,P.y);
        c*=.93+.07*cos(P.x*.082);
        c*=1.-.19*bar(length(P.xz)-67.,2.);
        c+=.14*bar(length(P.xz)-69.,2.);
        c+=vec3(.1,.05,.04)*bar(P.y-3.7,.65);
      }
      gl_FragColor=vec4(c,1.);
    }
  `);return m.side=se,m}function H(i,t,m,s=3875606){const a=new ae({uniforms:{strength:{value:m},tint:{value:new ce(s)}},vertexShader:he,transparent:!0,depthWrite:!1,fragmentShader:`varying vec2 tex;
      uniform float strength;
      uniform vec3 tint;
      void main(){
        float d=length(tex*2.-1.);
        float alpha=pow(max(0.,1.-d*d),3.)*strength;
        gl_FragColor=vec4(tint,alpha);
      }`}),e=new A(new re(i,t),a);return e.rotation.x=-Math.PI/2,e}function qe(i,t){const s=new ye,a=(t+1)*19,e=new L(new Float32Array(a*3),3).setUsage(te),h=new L(new Float32Array(a*3),3).setUsage(te),u=new L(new Float32Array(a*2),2),g=[];for(let c=0;c<=t;c++)for(let v=0;v<=18;v++){const y=c*19+v;u.setXY(y,v/18,c/t),c&&v&&g.push(y-18-2,y-1,y,y-18-2,y,y-18-1)}s.setAttribute("position",e),s.setAttribute("normal",h),s.setAttribute("uv",u),s.setIndex(g);const r=new A(s,i);r.frustumCulled=!1;const l=Array.from({length:19},(c,v)=>[Math.sin(j*v/18),Math.cos(j*v/18)]),w=new C,M=new C,b=new C,V=new C,X=new C(0,.238,.97126),n=Array.from({length:t+1},()=>({v:new C,radius:1}));function f(){for(let c=0;c<n.length;c++){const{v,radius:y}=n[c],p=n[Math.max(0,c-1)],z=n[Math.min(t,c+1)];b.subVectors(z.v,p.v);const q=(p.radius-z.radius)/Math.max(.01,b.length());b.normalize(),w.crossVectors(X,b).normalize(),M.crossVectors(b,w);for(let P=0;P<=18;P++){const[F,d]=l[P],o=c*19+P;V.copy(w).multiplyScalar(F).addScaledVector(M,d),e.setXYZ(o,v.x+y*V.x,v.y+y*V.y,v.z+y*V.z),V.addScaledVector(b,q).normalize(),h.setXYZ(o,V.x,V.y,V.z)}}e.needsUpdate=!0,h.needsUpdate=!0}return{mesh:r,rings:n,update:f}}const W=new we(1,24,12);function oe(i,t,m,s,a){const e=a===4,h=qe(t.stream,e?32:88);i.add(h.mesh);const u=m.clone();e||(u.z+=3,s.z=u.z+44);const g=e?.22:Math.sqrt(2*(u.y-s.y)/1570),r=a*2.17,l=new A(W,t.floor),w=Array.from({length:e?0:2},()=>{const n=new A(W,t.stream);return i.add(n),n}),M=new A(W,t.stream);i.add(l,M);const b=H(111,90,.34);e||i.add(b);const V=Array.from({length:6},()=>{const n=new A(W,t.stream);return i.add(n),n});function X(n,f,c){if(!e&&_(n,a)===1&&_(n-g-.18,a)===1){h.mesh.visible=M.visible=l.visible=b.visible=!1;for(const d of w)d.visible=!1;for(const d of V)d.visible=!1;return}b.visible=!e,e&&(s.y=c.y);const v=e?c.scale:1-_(n-g,a),y=e?v:1-_(n-g-.18,a),p=e?v:1-_(n,a);M.visible=p>.001,M.position.copy(u),M.scale.set(16*p,e?4:11*p,13*p);let z=!1;const q=h.rings.length-1;for(let d=0;d<=q;d++){const o=d/q,S=h.rings[d],k=e?1:1-_(n-g*o,a),x=r+f*22-o*g*22*j/de,G=x*2+.9*Math.sin(x),N=(e?.72:.17)*o+(e?.28:.83)*o*o;S.v.set(u.x+(s.x-u.x)*o+(e?.55:1.6)*Math.sin(x+o*6)*Math.sin(o*Math.PI),u.y+(s.y-u.y)*N,u.z+(s.z-u.z)*o);const ue=.048*Math.sin(G)+.041*Math.cos(3*x+.47),pe=Math.sin(x*3+1),me=Math.pow(.5-.5*pe,3),ve=e?1:1+E(.15,.87,o)*(.84*me-.25-.08*Math.cos(4*x)),ee=(e?17.7*c.scale*(1-.2*Math.sin(Math.PI*o)):(14.9/Math.sqrt(1+6.6*o)+.35)*(1-.058*a))*(1+ue)*Math.max(0,ve)*k;S.radius=ee*(1+1.23*E(.958,1,o)),z=z||ee>.01}h.mesh.visible=z,z&&h.update();for(let d=0;d<w.length;d++){const o=(f/j*18+.48*d+.2*a)%1,S=w[d],k=(o-.1)*.5,x=1-_(n-g*o,a),G=(d?3.3:4.6)*x*E(.07,.44,o)*(1-E(.93,1,o));S.visible=G>.08,S.scale.set(G,G*1.37,G);const N=Math.floor(o*q);S.position.lerpVectors(h.rings[N].v,h.rings[N+1].v,o*q-N),S.position.x+=k*(d?53:-41)}const P=Math.sqrt(y);l.position.copy(s);const F=1+.065*Math.cos(f*15+r);l.scale.set((e?32:41-a*2.4)*P*F,(e?5:5.2)*P,(e?32:25)*P/F),l.position.y+=1.5,l.visible=y>.001,b.position.copy(s),b.scale.setScalar(P);for(let d=0;d<V.length;d++){const o=V[d],S=r+d*2.4,k=(f/j*(22+d%3)+d*.271+.134*a)%1,x=(e?2.8:4.35)*v*(.72+.32*Math.cos(S))*Math.sin(Math.PI*k);if(o.visible=x>.1,!o.visible)continue;const G=(e?44:58)*k;o.position.set(s.x+G*Math.cos(S),s.y+(e?15:27)*4*k*(1-k),s.z+G*Math.sin(S)),o.scale.set(x,x*(1.54-.51*Math.sin(k*Math.PI)),x)}}return{update:X}}const J=.238,$=Math.sqrt(1-J*J),R=236/$,U=-250/$,I=79,Y=87,Z=[246,194,142,90,38];function B(i,t,m=112){const s=i.map(([a,e])=>new fe(a,e));return new A(new be(s,m),t)}const D=new ie({color:1183499,side:se}),Q=new ie({color:16776438}),Ne=Ie();function _e(i){const t=new T,m=new A(new Me(21,19,18,32),D);m.rotation.x=Math.PI/2,m.position.z=-9,t.add(m);const s=new A(new Ve(60,60,13,4,6.5),Ne);s.position.z=4,t.add(s);const a=new T;a.position.z=10.7;function e(u){const g=new ze(u.map(([r,l])=>new fe(r,l)));a.add(new A(new Pe(g),Q))}function h(u,g=2.3){const r=u.map(([l,w])=>new C(l,w,0));for(let l=0;l<r.length;l++){const w=new A(new le(g,12),Q);if(w.position.copy(r[l]),a.add(w),!l)continue;const M=r[l].clone().sub(r[l-1]),b=new A(new re(M.length(),g*2),Q);b.position.copy(r[l-1]).addScaledVector(M,.5),b.rotation.z=Math.atan2(M.y,M.x),a.add(b)}}if(i===0&&e([[1,20],[-14,-2],[-2,-2],[-7,-20],[15,4],[3,4],[10,20]]),i===1){h([[-12,-9],[-16,-6],[-16,10],[-13,13],[13,13],[16,10],[16,-6],[13,-9],[0,-9],[-10,-16],[-10,-9],[-12,-9]],1.85);for(const u of[-8,0,8])h([[u,2]],2)}if(i===2){h([[-14,7],[-14,14],[-6,14]],2);const u=Array.from({length:30},(g,r)=>[15*Math.cos(2.36+r*.183),15*Math.sin(2.36+r*.183)]);h(u,2.1),h([[0,8],[0,0],[7,-4]],1.95)}return i===3&&h([[-15,0],[-5,-10],[15,12]],3.55),t.add(a),t}function Ue(i){const t=new T,m=[],s=[],a=[];for(let n=0;n<4;n++){const f=Z[n],c=Z[n+1],v=R-n*Y,y=n%2===0?-1:1,p=y*[.68,.65,.6,.47][n],z=new C(Math.sin(p),-(f-c)/I,Math.cos(p)).normalize(),q=new C(Math.sin(p)*(f+c)/2,-I/2,Math.cos(p)*(f+c)/2),P=Ce(q,z,I),F=B([[c-10,-I+4],[c-9,-I+1.7],[c-6,-I],[c-1,-I],[c+1.8,-I+.9],[c+3.6,-I+3.9],[f-4.6,-8],[f-3.8,-6.2],[f-3.6,-4],[f-4.4,-2],[f-6,-.63],[f-8,0],[f-11,0],[f-13,-.65],[f-14,-2],[f-14.5,-4],[f-14.9,-7]],P);F.position.y=v,t.add(F),m.push(P);const d=B([[c-9,-I+4],[f-16,-6]],D);if(d.position.y=v,t.add(d),n<3){const N=B([[c-13,-Y-10],[c-10,-Y+1],[c-8,-I+2],[c-7,-I+6]],D);N.position.y=v,t.add(N)}const o=q.clone();o.y+=v;const S=new ne().setFromEuler(new xe(.418,p*.82,0,"YXZ")),k=new A(new ge(22.7,1.15,10,48),D);k.position.copy(o).addScaledVector(z,-3.25),k.quaternion.setFromUnitVectors(new C(0,0,1),z),t.add(k);const x=_e(n);t.add(x),s.push({plug:x,pose:S,origin:o,normal:z,s:y});const G=new C(y*[292,248,172,123][n],U,0);a.push(oe(t,i,o,G,n))}const e=new A(new le(Z[0]-13.6,128),i.bath);e.position.y=R-5,e.geometry.rotateX(-Math.PI/2),t.add(e);const h=R-3*Y-I,u=B([[16,-23],[28,-23],[31,-21],[31,-15],[31,-12],[37,1],[33,5],[17,5]],m[3]);u.position.y=h,t.add(u);const g=H(597,364,.195);g.position.set(0,U-.1,0),t.add(g);const r=H(243,208,.37);r.position.set(4,U-.02,0),t.add(r);const l=[],w=9;for(let n=0;n<8;n++){const f=B([[.01,-6],[73,-6],[76,-5.7],[78,-4.1],[78,3.9],[77.7,4.8],[76,5.95],[74,6],[72,5.1],[.01,5.1]],i.coin,84);f.scale.set(.916,w/12,.916),l.push(f),t.add(f)}const M=oe(t,i,new C(0,h-18,0),new C(0,U+52,0),4),b=new ne,V=new C(0,0,1);function X(n,f,c){let v=0;for(let p=0;p<4;p++){const{slide:z,shut:q,gain:P}=c[p],{plug:F,pose:d,origin:o,s:S,normal:k}=s[p],x=1-z;F.visible=z>.001,F.position.copy(o).addScaledVector(k,5+112*x),F.position.x+=S*102*x,F.position.y+=46*Math.sin(Math.PI*x)+75*x,F.scale.setScalar(Math.min(1,z*3.35)*(1+.3*Math.sin(Math.PI*z))),F.quaternion.copy(d).multiply(b.setFromAxisAngle(V,S*1.45*x)),m[p].uniforms.closed.value=q,v+=P,a[p].update(n,f);const G=l[4+p];G.visible=P>.001,G.scale.y=P*w/12}let y=0;for(const p of l)p.position.y=U+y+6*p.scale.y,y+=12*p.scale.y;M.update(n,f,{y:U+y-.6,scale:.58+v*.135})}return{group:t,animate:X}}function De(i){const t=i.getContext("webgl2",{antialias:!0,alpha:!1});if(!t)return null;const m=new Se({canvas:i,context:t,antialias:!0}),s={value:0},a=Ue({stream:O(s,0),bath:O(s,1),floor:O(s,2),coin:O(s,3)}),e=new ke;e.background=new ce(16119024),e.add(a.group);const h=new Ae(-360,360,360,-360,.1,4e3);h.position.set(0,J*2e3,$*2e3),h.lookAt(0,0,0);const u=[0,1,2,3];function g(r){s.value=j*r/de,a.animate(r,s.value,u.map(l=>Fe(r,l)))}return g(0),{ready:m.compileAsync(e,h),size(r){m.setSize(r,r,!1)},draw(r){g(r),m.render(e,h)},dispose(){const r=new Set,l=new Set;a.group.traverse(w=>{if(w instanceof A){r.add(w.geometry);for(const M of[w.material].flat())l.add(M)}}),r.forEach(w=>w.dispose()),l.forEach(w=>w.dispose()),m.dispose()}}}export{De as createFunnel};
