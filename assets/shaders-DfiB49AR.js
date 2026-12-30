var e=`#include <skinning_pars_vertex>
uniform float time;
uniform vec2 cloakRange;
uniform vec3 cloth;
varying vec3 pigment;
varying vec3 world;
varying vec3 normalW;
#ifdef FACE_RIG
attribute vec4 expression;
uniform vec4 face;
#endif
void main(){
  vec3 transformed = position;
  #ifdef FACE_RIG
    transformed.y += dot(face.xyz,expression.xyz);
    transformed.z += face.x*expression.w;
  #endif
  vec3 objectNormal = normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  // Bend the hanging fabric about its upper seam. Leave the collar, clasp
  // and armoured shoulders entirely on their authored skinning weights.
  if (float(gl_VertexID) >= cloakRange.x && float(gl_VertexID) < cloakRange.y && position.y < 1.34) {
    float lengthwise = 1.34-position.y;
    float flex = smoothstep(0.,.64,lengthwise);
    float wave = sin(time*6.9-8.*lengthwise+9.*position.x);
    float a = max(0.,cloth.x+cloth.z*wave)*flex;
    float c=cos(a), s=sin(a);
    mat2 bend = mat2(c,s,-s,c);
    vec2 rest = vec2(-lengthwise, position.z+.18);
    transformed.yz += bend*rest-rest;
    objectNormal.yz = bend*objectNormal.yz;
    transformed.x += flex*(cloth.y+.35*cloth.z*sin(time*4.1-lengthwise*6.));
  }
  world = (modelMatrix * vec4(transformed,1.)).xyz;
  normalW = normalize(mat3(modelMatrix)*objectNormal);
  // The landscape writes display-space colours into its offscreen target.
  pigment = pow(max(vec3(0.),color.rgb),vec3(.45455));
  gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
}
`,t=`uniform float daylight, twilight, blood, beam, cloudCover, wetness, flash, texel;
uniform vec3 sunlight, sunDir, camp;
uniform float heat, enclosure, lakeY, inLake, finish;
uniform highp sampler2D lightDepth;
uniform mat4 sunVP;
uniform vec4 firelight;
varying vec3 world;
#ifndef FIR_LIGHT
varying vec3 pigment;
varying vec3 normalW;
#endif

float canopy(vec3 normal){
  vec3 p=(sunVP*vec4(world,1.)).xyz*.5+.5;
  if(enclosure>.98||any(greaterThan(abs(p.xy-.5),vec2(.498))))return 0.;
  p.z-=.0002+.0003*(1.-abs(dot(sunlight,normal)));
  vec2 f=fract(p.xy/texel-.5);
  vec2 uv=p.xy-texel*f;
  float a=step(p.z,texture2D(lightDepth,uv).r);
  float b=step(p.z,texture2D(lightDepth,uv+vec2(texel,0.)).r);
  float c=step(p.z,texture2D(lightDepth,uv+vec2(0.,texel)).r);
  float d=step(p.z,texture2D(lightDepth,uv+vec2(texel)).r);
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
#ifdef RANGER
uniform vec4 face;
#endif
vec3 scoutLight(vec3 pigment,vec3 normalW){
  vec3 n=normalize(normalW), eye=normalize(cameraPosition-world);
  float top=.5+.5*n.y;
  float rim=pow(1.-max(0.,dot(n,eye)),3.);
  vec3 night=mix(vec3(.34,.50,.74),vec3(.72,.34,.41),blood);
  vec3 color=mix(night,vec3(.98,1.,.98),daylight);
  color=mix(color,vec3(1.,.71,.50),.75*twilight);
  color*=mix(vec3(1.),vec3(.81,.89,1.),cloudCover);
  color=mix(color,vec3(.34,.42,.51),enclosure);
  float sun=canopy(n)*beam*(1.-enclosure);
  vec3 direct=mix(mix(vec3(.46,.69,1.),vec3(1.,.34,.22),blood),vec3(1.07,1.,.79),daylight);
  direct=mix(direct,vec3(1.23,.67,.34),twilight);
  vec3 lit=color*(.49+.41*top+.095*max(0.,dot(n,eye)))+direct*sun*(.075+.50*max(0.,dot(n,sunlight)));
  #ifdef RANGER
    // Soft, warm bounce for reading a face in the shade, still keyed by dusk.
    lit+=mix(vec3(.13,.095,.074),vec3(.112,.086,.06),daylight)
         *(.21+face.w)*max(.0,dot(n,eye));
  #endif
  vec3 warm=firelight.xyz-world;
  float dist=dot(warm,warm);
  lit+=vec3(1.,.62,.31)*firelight.w*(.23+.82*max(0.,dot(n,normalize(warm))))/(1.+dist*.53);
  lit+=vec3(.74,.85,1.)*flash*(.16+.59*top)*(1.-enclosure);
  float sparkle=pow(max(0.,dot(n,normalize(eye+sunlight))),mix(17.,48.,finish));
  vec3 c=pigment*lit*(1.-.10*wetness)+(.052+.20*finish+.072*wetness)*rim*color;
  c+=direct*(.05+.39*finish+.08*wetness)*sparkle*sun;
  float submerged=inLake*smoothstep(-.03,.23,lakeY-world.y);
  c=mix(c,c*vec3(.5,.86,.96)+vec3(.01,.05,.06),submerged);
  return c;
}
#ifndef FIR_LIGHT
void main(){
  gl_FragColor=vec4(scoutLight(pigment,normalW),1.);
}
#endif
`,n=`// Project in metres on each wall. Stains continue through the timber
// bays, but the brick courses underneath the render remain horizontal.
#ifdef DETAIL
vec3 oldLime(vec3 lime, vec3 n, vec3 p) {
  vec2 uv=vec2(abs(n.x)>.7?p.z:p.x,p.y);
  float floorY=p.y>3.48?p.y-3.51:p.y;
  vec3 stain=texture2D(windMap,uv*.178+vec2(.037,-.012)*dot(p.xz,vec2(1.1,.4))).rgb-.5;
  vec3 flakes=texture2D(windMap,uv*.928+stain.gb*.149).rgb-.5;
  vec3 runs=texture2D(windMap,uv*vec2(1.426,.27)+.11*stain.gb+.029*flakes.rb).rgb-.5;
  float sand=texture2D(detailMap,uv*2.31).g-.28;
  float wet=1.-smoothstep(-.24,1.39,floorY+.63*stain.g+.461*runs.r+.39*flakes.b);
  float bleed=smoothstep(.05,.417,runs.g+.55*stain.b+.139*wet)*(.34+.66*wet);
  float bloom=smoothstep(.016,.416,stain.r+.491*flakes.b+.28*runs.r+.288*wet);
  vec3 render=mix(lime*vec3(1.026,1.023,.98),vec3(.295,.303,.192),bloom*.727);
  render*=1.02-.275*wet-.237*bleed+.21*stain.g+.35*flakes.r+.815*sand;
  float crumble=stain.b+.438*flakes.g+.12*runs.r+.472*sand+.207*wet;
  float lip=smoothstep(.184,.236,crumble)-smoothstep(.235,.284,crumble);
  float worn=smoothstep(.234,.271,crumble);
  vec2 bond=(uv+vec2(.015*flakes.g,.004*runs.r+.011*flakes.b))/vec2(.43,.197);
  bond.x+=.5*mod(floor(bond.y),2.);
  vec2 cell=abs(fract(bond)-.5);
  float joint=smoothstep(.413,.492,max(cell.y,cell.x*.982)+.16*sand);
  float brick=fract(sin(dot(floor(bond),vec2(5.18,9.43)))*131.1);
  vec3 core=mix(vec3(.294,.211,.166),vec3(.492,.341,.228),brick);
  core=mix(core,vec3(.151,.142,.113),joint);
  core*=.979+.72*flakes.r+1.249*sand-.239*wet;
  vec3 under=mix(vec3(.37,.292,.221)*(.98+.71*flakes.b+sand),core,smoothstep(.255,.391,crumble));
  float seam=abs(stain.r+.218*flakes.b+.057*runs.b+.074*sand);
  float width=clamp(fwidth(seam),.002,.041);
  float crack=(1.-smoothstep(.002,.004+width,seam))*smoothstep(.068,.282,flakes.g+.52*stain.b);
  render=mix(render,under,worn);
  return render*(1.+.173*lip-.304*crack-.17*worn*(1.-smoothstep(.261,.305,crumble)));
}

// Sample across all three axes so the bloom can wrap the fruit without
// stretching into streaks at the sides. Only the food uses these samples.
vec3 spoiledFood(vec3 skin, float high, bool loaf){
  vec3 p=vRest-farmOrigin;
  vec3 a=texture2D(windMap,p.xy*2.18).rgb-.5;
  vec3 b=texture2D(windMap,p.zy*2.75+.067*a.rb).rgb-.5;
  vec3 c=texture2D(windMap,p.xz*3.15+.088*b.gb).rgb-.5;
  float dust=texture2D(detailMap,vec2(p.x+p.z,p.y-.64*p.z)*4.88).g-.28;
  float flecks=texture2D(windMap,vec2(p.x-.68*p.y,p.z+.44*p.y)*12.).b-.5;
  float spore=.38*(a.g+b.r+c.b)+.091*flecks+.46*dust+.114*high;
  float rot=smoothstep(-.109,.164,spore);
  float grey=smoothstep(.138,.211,spore);
  float fur=smoothstep(.218,.359,spore+.246*flecks);
  vec3 bruise=loaf?vec3(.364,.218,.103):vec3(.265,.108,.049);
  skin=mix(skin*1.14,bruise,rot);
  skin=mix(skin,vec3(.319,.386,.233),grey);
  skin=mix(skin,vec3(.737,.702,.531),fur);
  return skin*(.993+.775*dust+.287*flecks-.182*(1.-high));
}

// Rubbed coping stones catch light on their arrises. Water and lichen
// collect in the pores low on the mill footing and around the well.
vec3 yardStone(vec3 stone, vec3 n){
  vec3 p=vRest-farmOrigin;
  vec2 uv=abs(n.y)>.67?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
  vec3 wash=texture2D(windMap,uv*vec2(.43,.268)).rgb-.5;
  vec3 pores=texture2D(windMap,uv*2.16+.143*wash.rg).rgb-.5;
  float fleck=texture2D(detailMap,uv*.95).g-.28;
  float h=vRest.y-groundHeight(groundAt(vRest.xz));
  float low=1.-smoothstep(-.094,.66,h+.368*wash.b);
  float shaft=1.-smoothstep(.698,.983,length(p.xz-vec2(-8.2,-8.65)));
  float damp=max(shaft,low);
  float spores=.57*wash.g+wash.r+.424*pores.r+1.06*fleck+.296*damp+.126*max(n.y,0.);
  float lichen=smoothstep(.193,.442,spores);
  float pit=smoothstep(.243,.584,pores.b-.192*wash.b+.614*fleck);
  stone=mix(stone,vec3(.236,.266,.146)+pores.g*.095,.84*lichen);
  stone*=vec3(.953,.989,1.014)*(.977+.554*wash.b+.318*pores.r+1.19*fleck-.218*pit);
  return stone*(1.-.419*damp-.109*wetness);
}

vec3 oldSlates(vec3 base,vec3 p) {
  vec2 uv=p.xz+vec2(.22,.14)*p.y;
  vec3 bloom=texture2D(windMap,uv*.318).gbr-.5;
  vec3 flake=texture2D(windMap,uv*2.62+.182*bloom.rg).rgb-.5;
  float moss=smoothstep(.063,.315,bloom.g+.47*flake.r+.28*bloom.b);
  float frost=smoothstep(.156,.319,flake.b+.47*bloom.r)*(1.-moss);
  return mix(base*vec3(.93,.98,.981),vec3(.229,.257,.104),moss*.84)*(.921+.49*flake.g+.32*bloom.r)+frost*vec3(.098,.093,.071);
}
#endif

#if defined(CRAFT) || defined(CANVAS)
vec3 wornSurface(vec3 base, vec3 n){
  vec3 p=vRest-farmOrigin;
  if(abs(p.x)>23.5 || p.z< -28. || p.z>9.6)return base;
  bool yard=abs(p.x-2.25)>7.96 || abs(p.z-1.62)>7.34;
  if(!yard && p.y<-.18)return base;
  float h=yard?vRest.y-groundHeight(groundAt(vRest.xz)):(p.y>3.47?p.y-3.51:p.y);
  vec2 q=abs(n.y)>.61?p.xz:vec2(p.x+.83*p.z,p.y);
  vec3 shed=vRest-barnOrigin;
  bool stall=abs(shed.x)<3.94 && abs(shed.z)<3.1;
  float floorBoards=1.-smoothstep(.012,.21,stall?abs(shed.y):abs(h));
  vec3 stain=texture2D(windMap,.237*q+.035*p.y).rgb-.5;
  vec3 mottling=texture2D(windMap,q*1.364+.167*stain.br).rgb-.5;
  float grit=texture2D(detailMap,q*2.11).g-.28;
  float damp=(1.-smoothstep(-.16,.86,h+.57*mottling.g+.741*stain.r))*(1.-.74*floorBoards);
  float mould=smoothstep(.073,.412,stain.g+.623*mottling.b+.73*grit+.204*damp)*(1.-.573*floorBoards);
  float grey=dot(base,vec3(.29,.59,.12));
  #ifdef CRAFT
    if(vCraft>1.2)return base;
    // Sun-bleached sapwood on high points and dark splits along the grain.
    vec3 grain=texture2D(windMap,vUv*vec2(3.8,.304)+mottling.rg*.046).rgb-.5;
    float wear=smoothstep(.012,.368,grain.g+.673*mottling.g+.34*stain.b);
    float check=(1.-smoothstep(.003,.024,abs(grain.r+.15*grain.b)))*smoothstep(.011,.209,grain.g+.36*stain.r);
    base=mix(base,vec3(1.18,1.065,.843)*(.098+grey),.51*wear);
    base*=1.032-.18*damp-.212*mould-.369*check+.281*stain.b+.178*mottling.g+.664*grit;
    if(yard){
      float pale=smoothstep(-.254,.412,grain.b+.483*stain.r+.127*n.y);
      float track=smoothstep(.073,.397,grain.r+.381*stain.b+.492*mottling.r+.204*damp);
      vec3 faded=vec3(1.071,1.009,.902)*(.051+dot(base,vec3(.29,.59,.12)));
      base=mix(base,faded,.184+.466*pale);
      base*=1.-(.314*track+.167*damp)*(1.-.69*floorBoards)-.101*wetness;
      // Low-saturation fittings are wrought iron. Keep rust off the oak.
      if(abs(vTint.b-vTint.r)<.042 && vTint.r<.33) {
        base=mix(base,vec3(.354,.168,.075)*(.91+.644*mottling.b),.825*track);
      }
    }
    // Drip lines and the mark of the abandoned meal in the tabletop.
    if(abs(p.y-.89)<.026 && p.x< -1.132 && p.x> -3.351 && abs(p.z-1.37)<.53){
      float ring=abs(length(p.xz-vec2(-2.852,1.159))-.144);
      float smear=length((p.xz-vec2(-1.703,1.366))*vec2(.75,1.27));
      base*=1.-.42*(1.-smoothstep(.003,.016,ring))-.52*(1.-smoothstep(.083,.343,smear+.175*mottling.b));
    }
  #else
    if(vUv.x>9.){
      // Sails retain a faded ochre hem and dark stains at the lacing.
      float seam=1.-smoothstep(.013,.038,abs(vUv.y-.821));
      float rain=smoothstep(-.052,.353,stain.r+.47*mottling.g+.25*grit);
      base=mix(base,vec3(.36,.203,.121),.64*seam);
      base*=.916-.276*rain+.12*mottling.b;
    }
    float fade=smoothstep(-.313,.293,stain.b+.743*mottling.g+.18*damp);
    base=mix(base,vec3(1.096,1.026,.849)*(grey+.069),.21+fade*.535);
    base*=.983+.242*stain.r+.287*mottling.b+.673*grit-.176*damp-.26*mould;
  #endif
  return mix(base,vec3(.196,.192,.097),.217*mould);
}
#endif
`,r=`// Rigid roofs must stop even the share that drips through porous tree crowns.
// Test world positions after wind drift, so outdoor flakes remain visible
// through a window while the observer stands inside.
uniform vec3 farmOrigin, barnOrigin, cryptOrigin;
uniform vec3 farmLights[8];
float duskLights(float sun){
  return 1.-smoothstep(.095,.71,sun);
}
bool underRoof(vec3 pos){
  vec3 house=pos-farmOrigin;
  float r=abs(house.x+.25)/5.07;
  if(r<1. && house.z> -4.90 && house.z<8.64 && house.y<9.46-4.38*r+1.21*r*r)return true;
  if(abs(house.x)<1.743 && house.z> -5.286 && house.z< -4.116 && house.y<3.677-.58*abs(house.x))return true;
  float w=(house.x-4.)/5.8;
  if(w>=0. && w<1. && house.z> -4.28 && house.z<4.17 && house.y<6.05-3.38*w+.76*w*w)return true;
  vec3 shed=pos-barnOrigin;
  float a=abs(shed.z)/3.83;
  if(a<1. && shed.x> -3.32 && shed.x<3.4 && shed.y<6.69-1.52*a-2.25*max(0.,(a-.62)/.38))return true;
  if(abs(house.x+8.2)<1.51 && abs(house.z+8.65)<1.08 && house.y<4.03-.72*abs(house.x+8.2))return true;
  if(length(house.xz-vec2(-17.3,-.8))<2.24 && house.y<6.67)return true;
  vec3 tomb=pos-cryptOrigin;
  if(abs(tomb.x)<2.53 && tomb.z<.45 && tomb.z> -6.66 && tomb.y<2.93)return true;
  if(abs(tomb.x)<2. && tomb.z< -6. && tomb.z> -10.5)return tomb.y<3.28+.55*tomb.z;
  return tomb.x> -14. && tomb.x<15.3 && tomb.z<= -10.5 && tomb.z> -30.5 && tomb.y< -2.38;
}
`,i=`// The skyline is shared between the background and its broken reflection.
// Only the two far silhouettes are sampled, without another scene render.
float hillSeed(float x) {
  float a=fract(x*.1031);
  a*=a+33.33;
  return fract(a*(a+a));
}
float hillside(float p){
  float x=floor(p),t=fract(p);
  return mix(hillSeed(x),hillSeed(x+1.),t*t*(3.-2.*t));
}
vec3 farBank(vec3 skyColour, vec3 eyePoint, vec3 ray, float amount){
  if(ray.x<.08 || ray.y>.24 || eyePoint.x<115. || amount<.002)return skyColour;
  float strength=smoothstep(115.,171.,eyePoint.x)*smoothstep(.08,.36,ray.x)*amount;
  vec3 horizon=skyColour;
  for(int i=0;i<2;i++){
    bool farRidge=i==0;
    float r=((farRidge?610.:429.)-eyePoint.x)/ray.x;
    float z=eyePoint.z+r*ray.z+float(i)*179.;
    float height=eyePoint.y-lakeY+r*ray.y;
    float p=z*(farRidge?.0117:.0187);
    float ridge=hillside(p+.71)*.55+hillside(p*2.22-7.3)*.23
          +hillside(p*5.12+7.13)*.125+hillside(p*11.78)*.062+hillside(p*26.5)*.033;
    float line=farRidge?5.+62.*ridge:1.+23.*ridge;
    if(!farRidge){
      // Two staggered rows of tapered pine crowns above the rock.
      float k=z*.401;
      float a=hillSeed(floor(k));
      float crown=max(0.,1.-abs(fract(k)-.5)*2.36);
      float b=hillSeed(floor(k*1.22+.49));
      float back=max(0.,1.-abs(fract(k*1.22+.49)-.5)*2.05);
      line+=max(crown*(1.8+4.1*a),back*(1.5+3.1*b));
    }
    float bank=1.-smoothstep(line-.51,line+.51,height);
    float veil=smoothstep(-4.,farRidge?38.:19.,height);
    vec3 forest=mix(vec3(.106,.199,.218),vec3(.217,.295,.304),ridge);
    forest*=mix(vec3(.32,.46,.77),vec3(1.),daylight);
    float aerial=farRidge?.16:.31;
    horizon=mix(horizon,forest,bank*aerial*(.33+.67*veil)*strength);
  }
  return horizon;
}
`,a=`// Grain follows a fixed bedding plane through the ridge, including the
// underside of the vault. Blend three projections on steep and tilted faces.
vec3 shale(vec3 stone,vec3 n,bool exterior) {
  vec3 p=vRest;
  vec3 weight=n*n;
  vec3 faults=texture2D(windMap,p.zy*.052).rgb*weight.x
    +texture2D(windMap,p.xz*.067).rgb*weight.y+texture2D(windMap,p.xy*.049).rgb*weight.z-.5;
  vec3 chips=texture2D(windMap,p.zy*.31+faults.xy*.13).rgb*weight.x
    +texture2D(windMap,p.xz*.36+faults.zx*.13).rgb*weight.y+texture2D(windMap,p.xy*.33+faults.yz*.13).rgb*weight.z-.5;
  vec3 fleck=vec3(texture2D(detailMap,p.zy*.65).g,texture2D(detailMap,p.xz*.65).g,texture2D(detailMap,p.xy*.65).g);
  float grit=dot(fleck,n*n)-.268;
  float seam=1.16*p.y-.26*p.x+.146*p.z+.59*faults.g+.13*chips.b+.16*grit;
  float ridge=abs(fract(seam)-.5);
  float band=(1.-smoothstep(.012,.065,ridge))*smoothstep(-.15,.22,faults.b+chips.r*.38);
  float stain=smoothstep(-.39,.27,faults.r+.32*chips.r);
  vec3 color=stone*mix(vec3(.72,.77,.84),vec3(1.09,1.04,.95),stain);
  float grain=1.+grit*1.19+.33*chips.g+.45*faults.b;
  if(!exterior)return color*max(.31,grain)*(1.-.42*band);

  // Unevenly spaced breaks in two directions. The dark cut is edged on
  // the exposed side, and the fine seams fade before they can alias.
  float nearFace=1.-smoothstep(21.,85.,distance(cameraPosition,p));
  float shelf=p.y-.19*p.x+.127*p.z;
  float fault=shelf*.35+.12*sin(.91*shelf)+.53*faults.g+.055*chips.b+.085*grit;
  float across=.207*p.x+.191*p.z-.063*p.y+.63*faults.r+.087*chips.g+.031*grit;
  float bed=fract(fault)-.5;
  float joint=fract(across)-.5;
  float edge=1.-smoothstep(.006,.047,abs(bed));
  float crack=(1.-smoothstep(.0,.027,abs(joint)))*smoothstep(-.16,.26,faults.g+.4*chips.g);
  float exposed=smoothstep(-.22,.17,faults.b+.42*chips.r);
  float lip=smoothstep(.0,.04,bed)*(1.-smoothstep(.04,.114,bed));
  float cuts=(.17*lip-.36*edge)*exposed-.34*crack-.06*band;
  // Thin mineral washes follow gravity, especially under an overhang.
  vec2 uv=vec2(p.x+p.z*.64,p.z-p.x*.33)*.22+.043*faults.rb+.013*chips.bg;
  vec3 seep=texture2D(windMap,uv).rgb;
  float runoff=smoothstep(.48,.78,seep.r+.17*chips.g-.21*faults.b+.15*grit);
  float wet=runoff*(1.-smoothstep(.28,.86,n.y))*.78;
  float low=1.-smoothstep(30.,62.,p.y+faults.r*14.);
  float stainDark=wet*(.17+.18*wetness)+.08*low;
  color=mix(color,color*vec3(.66,.83,.925),wet*.69);
  // At a distance let the silhouette carry most of the contrast.
  color*=max(.43,mix(1.,grain,.54+.46*nearFace))*(1.+cuts*mix(.32,1.,nearFace)-stainDark);
  // Thin mats on sheltered faces, thicker moss on pockets of soil.
  float patchiness=.77*faults.g+.52*chips.r+.31*(seep.g-.5)+.69*grit;
  // Let green mats spread sideways along damp shelves, with bare faces
  // between them. Keep the upper ridgeline exposed to wind.
  float ledge=smoothstep(.24,.84,n.y+.32*faults.r);
  float moss=smoothstep(.015,.30,patchiness+.29*ledge+.14*n.y+.20*runoff-.12);
  float lichen=smoothstep(.36,.47,patchiness+chips.g*.38+.33*grit);
  vec3 turf=mix(vec3(.084,.139,.106),vec3(.292,.354,.169),smoothstep(-.45,.54,patchiness+.46*chips.g));
  turf*=max(.54,.71+1.21*grit+.31*n.y+.26*chips.b);
  color=mix(color,turf,low*moss*.98);
  return mix(color,vec3(.468,.518,.35)*(.86+grit),low*lichen*.51);
}
vec3 outcrop(vec3 n,float tone) {
  return shale(vec3(.337,.344,.352),n,true)*tone;
}
uniform vec3 mouth;
// The two materials share the same last metre of compacted dirt and
// windblown snow, hiding the topological join even in a winter storm.
vec3 threshold(vec3 color) {
  vec3 d=vRest-mouth;
  if(abs(d.x)>2.4 || abs(d.z)>5.7 || abs(d.y)>.65)return color;
  vec4 drift=texture2D(windMap,vRest.xz*.21);
  float grit=texture2D(detailMap,vRest.xz*.9).g;
  float weight=1.-smoothstep(.03,1.33+.85*drift.g,abs(d.x));
  float snowline=groundSnow*smoothstep(-1.6,.92,d.x+1.2*drift.b+.6*grit-.56);
  float rim=smoothstep(.08,.53,snowline+.19*grit+.23*drift.g-.21);
  vec3 soil=vec3(.232,.199,.157)*(.56+1.47*grit+.21*drift.r)*(1.-.24*wetness);
  vec3 base=mix(soil,vec3(.59,.66,.79)*(.89+.42*grit),rim);
  vec3 ambient=mix(vec3(.27,.42,.73),vec3(1.),daylight);
  ambient=mix(ambient,vec3(1.,.61,.42),twilight*.74);
  return mix(color,base*(ambient*.66+flash*vec3(.59,.78,1.)),weight);
}
#ifdef CAVE
uniform vec3 ore[DEPOSITS];
uniform vec2 basinCenter;

vec3 cavernLight() {
  vec3 p=vRest;
  vec3 eye=normalize(cameraPosition-p);
  vec3 face=normalize(cross(dFdx(p),dFdy(p)));
  vec3 normal=normalize(vNormal);
  if(dot(normal,face)<.0)normal=-normal;
  vec3 n=normalize(mix(normal,face,.61));
  float s=mouth.x-p.x;
  float indoors=smoothstep(-.8,3.8,s);
  // Retain a dark recess when approaching from the sunlit slope, then
  // let the eye adjust continuously while walking through the first bend.
  float adapted=smoothstep(-1.6,10.,mouth.x-cameraPosition.x);
  float sky=1.-smoothstep(-2.5,14.,s);
  float opening=sky*(.37+.63*max(0.,dot(n,normalize(mouth+vec3(4.,4.3,.0)-p))));
  float up=max(.0,n.y);
  vec3 albedoRock=shale(vTint,n,false);
  float grain=texture2D(detailMap,p.xz*.77+p.y*.25).g;
  vec3 mottling=texture2D(windMap,(p.xz+p.y*vec2(.4,.67))*.22).rgb;
  if(vUv.x>1.5 && vUv.x<2.5) {
    float glint=pow(1.-abs(dot(face,eye)),3.);
    float edge=1.-smoothstep(.0,.079,min(vUv.y,1.-vUv.y));
    float line=sin(p.y*21.+p.x*11.+p.z*8.+grain*3.);
    float inclusions=smoothstep(.16,.71,grain+.16*line+.12*mottling.g);
    vec3 core=vTint*(.61+.28*mottling.b+.44*inclusions+.41*grain);
    return core+vec3(.36,.82,.93)*(.24*edge+.61*glint+.16*inclusions);
  }
  if(vUv.x<.5){
    float lichen=smoothstep(.45,.84,mottling.r+grain*.34+.12*up);
    albedoRock=mix(albedoRock,albedoRock*vec3(.67,.86,.39),lichen*sky*.8);
  }else if(vUv.x<1.5){
    float gravel=texture2D(detailMap,p.xz*1.77).g;
    albedoRock*=.64+1.34*gravel;
  }else if(vUv.x>3.5){
    albedoRock=vTint*(.71+texture2D(silverMap,vec2(p.x+p.z,p.y*.64)).g);
  }
  // Diffuse skylight bends around the threshold but dies before the first
  // elbow. Lightning and the wet/snow layers only affect exposed stone.
  float day=.41+.59*daylight;
  vec3 tint=mix(vec3(.34,.56,.84),vec3(.93,.99,1.),daylight);
  tint=mix(tint,vec3(1.,.71,.49),twilight*.78);
  vec3 outdoor=tint*(.41+.3*up)*(.93-.17*cloudCover)+vec3(1.,.94,.72)*beam*shadow(n)*(.16+.82*max(0.,dot(n,sunlight)));
  vec3 bounce=vec3(.32,.385,.49)*(.74+.38*up+.26*n.z+.3*n.x);
  bounce+=vec3(.49,.67,.92)*opening*day;
  bounce*=mix(.17,1.,adapted);
  bounce+=vec3(.074,.121,.17)*adapted*smoothstep(.1,.87,mottling.g);
  vec3 lighting=mix(outdoor,bounce,indoors);
  lighting+=flash*vec3(.65,.78,1.)*mix(.71,opening,indoors);
  albedoRock*=1.-.24*wetness*(1.-indoors);
  float ice=smoothstep(.26,.76,groundSnow+.21*grain+.36*mottling.b-.35)*smoothstep(.39,.92,up);
  albedoRock=mix(albedoRock,vec3(.72,.78,.87)*(.86+.49*grain),ice*(1.-indoors));
  vec3 light=vec3(.0);
  float spec=.0;
  vec2 waves=texture2D(windMap,p.xz*.52+vec2(.0,time*.021)).rg-.5;
  vec3 waterN=normalize(vec3(waves.x*.145,1.,waves.y*.145));
  for(int i=0;i<DEPOSITS;i++){
    vec3 d=ore[i]-p;
    float r2=dot(d,d);
    vec3 dir=d*inversesqrt(max(.01,r2));
    float strength=1./(1.+.199*r2);
    vec3 mineral=i==2 || i==4 ? vec3(.139,.86,.845) : vec3(.195,.48,.87);
    light+=mineral*strength*(.41+2.38*max(.0,dot(n,dir)));
    if(vUv.x>2.5 && vUv.x<3.5){
      float reflection=max(.0,dot(reflect(-eye,waterN),dir));
      spec+=(.47*pow(reflection,39.)+.96*pow(reflection,191.))/(1.+r2*.035);
    }
  }
  vec3 result=albedoRock*(lighting+light*mix(.41,1.,adapted));
  if(vUv.x>2.5 && vUv.x<3.5) {
    float wave=.76+.17*sin(13.*p.z+waves.x*6.+time*.82)+.06*sin(46.*p.z-p.x*7.-time*.39);
    float fresnel=pow(1.-abs(dot(eye,waterN)),3.);
    vec2 basin=p.xz-basinCenter;
    float ripple=.0;
    for(int i=0;i<3;i++){
      float phase=fract(time*.43+.334*float(i));
      vec2 drop=vec2(sin(float(i)*12.3+1.8)*2.32,cos(float(i)*22.4)*1.36);
      float d=length(basin-drop)-phase*.96;
      ripple+=exp(-abs(d)*18.)*(1.-phase)*(.55+.45*cos(113.*d));
    }
    float bottom=texture2D(detailMap,p.xz*.49+waves*.095).g;
    result=vec3(.043,.106,.125)*(.27+bottom*2.42)+vec3(.082,.19,.245)*fresnel*wave;
    result+=vec3(.19,.57,.66)*(spec+.55*ripple)+light*.12;
  }else {
    float rim=pow(1.-abs(dot(n,eye)),3.);
    result+=rim*(.17+.53*grain)*(.58*light+vec3(.125,.15,.18)*(.43+opening));
  }
  float air=(1.-exp(-distance(cameraPosition,p)*.043))*indoors*adapted;
  result=mix(result+vec3(.006,.012,.021),vec3(.101,.201,.242),air*.75);
  if(vUv.x>.5 && vUv.x<1.5)result=threshold(result);
  return result;
}
#endif
`,o=`// Shared by the open sky and the ray reflected in the lake. windTravel
// comes from the same wind field so cloud cover and drift stay in phase.
uniform vec3 sunDir, moonDir, childDir, strikeDir;
uniform float daylight, twilight, blood, cloudCover, rainfall, flash, time;

float hash(vec2 p) {
  vec3 p3 = fract(p.xyx*.1031);
  p3 += dot(p3, p3.yzx+33.33);
  return fract((p3.x + p3.y)*p3.z);
}
float noise(vec2 p) {
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
             mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
}
float fbm(vec2 p) {
  return .51*noise(p)+.27*noise(p*2.08)+.14*noise(p*4.19)+.08*noise(p*9.57);
}
vec3 warmSky(){
  return mix(vec3(.99,.343,.155),vec3(1.,.65,.29),smoothstep(-.6,.6,sunDir.x));
}
float stars(vec2 p) {
  vec2 cell=floor(p);
  float star=hash(cell);
  vec2 uv=fract(p)-.22-.56*vec2(hash(cell+3.),hash(cell-7.));
  float r=length(uv);
  return smoothstep(.92,1.,star)*(.8+.2*sin(time*1.25+star*830.))*
    (exp(-r*r*290.)+.10*exp(-r*r*26.));
}

// Noise at several scales gives the silver highlands and darker low basins.
vec3 satellite(vec3 sky, vec2 uv, vec3 tint, float alpha, float eclipse) {
  float r=length(uv);
  float glow=.24*exp(-r*r*.27)+.32*exp(-abs(r-1.)*6.);
  sky+=glow*tint*alpha;
  if(r>1.035) return sky;
  float h=sqrt(max(0.,1.-r*r));
  vec2 p=uv*(1.-h*.28)+.12*h;
  float basin=fbm(p*5.+32.);
  float marks=fbm(uv*14.+3.)-.49;
  float mineral=.66+.33*smoothstep(.32,.66,basin+.2*marks)+.36*marks+.13*noise(p*91.);
  vec3 normal=normalize(vec3(uv,h));
  float diffuse=clamp(dot(normal,normalize(vec3(-.46,.26,.94))),0.,1.);
  vec3 lit=tint*(mineral*(.77+.35*diffuse)+.35*pow(1.-h,3.));
  lit=mix(lit,lit*(.22+.70*r+.28*diffuse)+vec3(.49,.12,.016)*pow(r,9.),eclipse);
  return mix(sky,lit,(1.-smoothstep(.985,1.01,r))*alpha);
}
vec2 disc(vec3 ray,vec3 dir,float radius) {
  vec3 right=normalize(cross(dir,vec3(0.,1.,0.)));
  vec3 up=cross(right,dir);
  return vec2(dot(ray,right),dot(ray,up))/radius;
}
vec3 moonColor() { return mix(vec3(1.11,1.14,1.03),vec3(1.42,.245,.105),blood); }
vec3 childColor(){ return vec3(.45,.83,1.37)*(1.-blood*.28); }
vec3 nightSky(float high) {
  vec3 bottom=mix(vec3(.13,.22,.365),vec3(.47,.097,.12),blood);
  vec3 top=mix(vec3(.013,.022,.091),vec3(.082,.014,.068),blood);
  return mix(bottom,top,smoothstep(.0,.87,high));
}

vec3 cloudySky(vec3 clear,float cloud,float high){
  vec3 cool=mix(vec3(.50,.58,.64),vec3(.235,.305,.38),high);
  vec3 dark=mix(vec3(.059,.088,.15),vec3(.19,.052,.079),blood);
  vec3 overcast=mix(dark,cool,daylight);
  overcast=mix(overcast,vec3(.39,.31,.34),twilight*.6);
  overcast*=(.68+.64*cloud)*(1.-.29*rainfall);
  float opacity=cloudCover*(.76+.24*smoothstep(.19,.59,cloud));
  return mix(clear,overcast,opacity);
}

vec3 sky(vec3 ray) {
  float high=max(0.,ray.y);
  vec2 p=ray.xz/(high+.18)*2.1-windTravel*.023;
  // Ripples blur the small cloud octaves and pinpoint stars. Keep the
  // two large scales in phase and replace the fine ones by their mean.
  #ifdef LAKE_TOP
    float cloud=.51*noise(p)+.27*noise(p*2.08)+.11;
  #else
    float cloud=fbm(p);
  #endif
  vec3 day=mix(vec3(.56,.69,.69),vec3(.14,.22,.32),smoothstep(.01,.88,high));
  float sun=clamp(dot(ray,sunDir),0.,1.);
  vec3 amber=mix(warmSky()*(.71+.48*sun),vec3(.102,.096,.208),smoothstep(0.,.7,high));
  amber+=vec3(.53,.23,.10)*pow(sun,8.);
  float dark=1.-daylight;
  vec3 c=mix(mix(nightSky(high),day,daylight),amber,twilight*.97);
  #ifndef LAKE_TOP
    vec2 dome=ray.xz/(.38+high);
    c+=dark*smoothstep(.06,.35,high)*(1.-twilight)*vec3(.86,.91,1.)*
      (stars(dome*125.)+.36*stars(dome*219.+93.));
  #endif
  float sunUp=smoothstep(-.075,.04,sunDir.y);
  c+=mix(vec3(1.,.89,.6),vec3(1.,.52,.17),twilight)*sunUp*
    (.10*pow(sun,8.)+.23*pow(sun,92.)+.32*pow(sun,670.)+1.05*smoothstep(.9989,.99904,sun));
  if(dark>0.){
    if(dot(ray,moonDir)>.58) c=satellite(c,disc(ray,moonDir,.067),moonColor(),dark,blood);
    if(dot(ray,childDir)>.65) c=satellite(c,disc(ray,childDir,.029),childColor(),dark,0.);
  }
  float haze=smoothstep(.49,.85,cloud);
  c=mix(c,mix(nightSky(high)*1.53,mix(vec3(.68,.73,.77),vec3(.54,.27,.29),twilight),daylight),haze*.54);
  c=cloudySky(c,cloud,high);
  float facing=max(0.,dot(ray,strikeDir));
  return c+flash*vec3(.65,.79,1.)*(.19+.84*pow(facing,6.))*(.58+.68*cloud);
}
`,s=`// Display-space water, matching the forest's hand-painted material pass.
uniform sampler2D behind,mirrorMap;
uniform highp sampler2D behindDepth;
uniform mat4 mirrorVP;
uniform bool mirrorReady;
uniform vec2 resolution, clipRange;
uniform float visibility;
uniform bool section;
uniform float worldHalf,atlasSpan,lakeY,mistStrength,snowfall;
uniform vec4 wakes[2], swimmer, ripples[9];
uniform highp sampler2D impactMap;
uniform vec2 heightRange;
uniform vec2 windVector, windTravel;
varying vec3 point;
varying float depth;

// SKY
// FAR_BANK

// Each source gives a world position and forward direction. Drawing the
// wake in this pass keeps it on the water, even over a deep lakebed.
vec2 duckWake(vec4 bird){
  vec2 q=point.xz-bird.xy;
  if(dot(q,q)>3.24||dot(bird.zw,bird.zw)<.5)return vec2(0.);
  float along=-dot(q,bird.zw);
  float across=abs(dot(q,vec2(bird.w,-bird.z)));
  float curl=length(vec2(across,along*.59));
  float bow=1.-smoothstep(.0,.026,abs(curl-.191));
  float trace=across-.187-.379*along+.012*sin(18.*along-4.1*time);
  float wave=1.-smoothstep(.003,.045,abs(trace));
  wave+=.52*(1.-smoothstep(.005,.024,abs(trace-.138)));
  wave*=smoothstep(-.09,.14,along)*(1.-smoothstep(.26,1.51,along));
  float shade=1.-smoothstep(.09,.373,curl);
  return vec2(.49*bow+.51*wave*(.65+.35*cos(along*25.-time*5.2)),shade);
}
vec3 disturbances(){
  vec3 wash=vec3(0.);
  vec2 q=point.xz-swimmer.xy;
  if(section || dot(q,q)>81.)return wash;
  float speed=length(swimmer.zw);
  if(speed>.06){
    vec2 heading=swimmer.zw/speed;
    float trail=-dot(q,heading);
    float side=dot(q,vec2(-heading.y,heading.x));
    float fold=abs(side)-.36-.414*trail+.046*sin(11.*trail-6.*time);
    float mask=smoothstep(-.42,.11,trail)*(1.-smoothstep(.23,2.91,trail))*speed;
    float wave=mask*exp(-5.4*abs(fold))*cos(fold*21.);
    wash.xy+=vec2(-heading.y,heading.x)*sign(side)*wave;
    wash.z+=abs(wave)*.7;
  }
  for(int i=0;i<9;i++){
    vec4 ring=ripples[i];
    if(ring.w<=0.)continue;
    vec2 delta=point.xz-ring.xy;
    float d=length(delta),age=ring.z;
    float radial=d-(.092+age*(1.52-.18*age));
    float amp=ring.w*exp(-7.*abs(radial))*(1.-smoothstep(.12,2.,age));
    wash.xy+=amp*delta/max(.001,d)*sin(radial*28.);
    wash.z+=amp*(.52+.45*cos(radial*28.));
  }
  return wash;
}
float viewZ(vec2 uv){
  float d=texture2D(behindDepth,uv).x;
  return clipRange.x*clipRange.y/mix(clipRange.y,clipRange.x,d);
}

void main(){
  if(section && worldHalf>0. && max(abs(point.x),abs(point.z))>worldHalf)discard;
  vec2 uv=gl_FragCoord.xy/resolution;
  float entry=1./gl_FragCoord.w;
  vec3 offset=point-cameraPosition;
  vec3 ray=normalize(offset);
  // Perspective depth measures axial distance. Convert the difference
  // to metres along this ray, excluding the entire portion in the air.
  float path=max(0.,viewZ(uv)/entry-1.)*length(offset);
  float distanceInWater=min(path,60.);
  float z=depth+max(0.,-ray.y)*distanceInWater;
  float force=length(windVector);
  // Integrate wind displacement. Rotating the sampling grid as gusts
  // change direction would sweep the waves sideways across the lake.
  vec2 q=point.xz-.19*windTravel;
  float t=time*.42;
  // At grazing angles a single pixel can cover several whole ripples.
  // Fade only the frequencies that no longer fit in the footprint.
  float footprint=max(length(dFdx(q)),length(dFdy(q)));
  float swell=mix(noise(q*vec2(.26,.63)+vec2(.21*t,.58*t)),.5,smoothstep(.46,1.74,footprint));
  vec2 waves=vec2(noise(q*vec2(.85,2.14)+vec2(t,-t)+swell),
                  noise(q*vec2(1.93,4.6)+vec2(.28*t,1.16*t)+swell))-.5;
  waves*=1.-smoothstep(vec2(.119,.057),vec2(.56,.27),vec2(footprint));
  vec3 wash=disturbances();
  waves+=.53*wash.xy;
  float sharp=mix(noise(q*vec2(3.1,8.3)-t),.5,smoothstep(.035,.17,footprint));
  float ripple=.54*waves.x+.34*waves.y+.12*(sharp-.5);
  ripple*=1.04+.46*force;
  if(rainfall>.01){
    vec2 cell=point.xz*4.;
    float pulse=fract(hash(floor(cell))+time*2.1);
    float ring=abs(length(fract(cell)-.5)-.44*pulse);
    ripple+=rainfall*(1.-smoothstep(.0,.086,ring))*(1.-pulse)*.39*(1.-smoothstep(.024,.16,footprint));
  }
  float level=exp(-.107*depth);
  float reflectance;
  float sparkle;
  vec2 bend;
  #ifdef LAKE_TOP
    vec3 N=normalize(vec3(.21*waves.x,1.,.32*ripple+.11*(swell-.5)));
    if(!gl_FrontFacing){
      float window=smoothstep(.62,.73,dot(ray,N));
      vec3 surface=mix(vec3(.134,.36,.38),vec3(.58,.79,.83),window)+.23*ripple;
      gl_FragColor=vec4(surface*mix(vec3(.18,.29,.46),vec3(1.),daylight),.94);
      return;
    }
    float grazing=1.-max(0.,dot(-ray,N));
    reflectance=.061+.79*pow(grazing,3.09);
    sparkle=.48*smoothstep(.208,.42,ripple)*(.45+.55*sharp);
    bend=waves*(3.1+3.*force+1.3*rainfall);
  #else
    // A cut exposes the interior. Only the actual horizontal interface
    // catches sky reflections. Keep its fine meniscus visible from the side.
    float line=1.-smoothstep(.012,.064+fwidth(depth),depth);
    float fan=noise(q*.47+vec2(depth*.13,.16*t));
    reflectance=.035+.33*line;
    sparkle=(.13+.28*fan)*line+.04*exp(-depth*.52)*fan;
    bend=vec2(fan-.5,0.)*.37;
  #endif

  // Reject refracted samples that would drag foreground rocks across the bank.
  vec2 warped=uv+bend*smoothstep(.03,1.1,path)/resolution;
  if(viewZ(warped)<entry) warped=uv;
  vec3 bottom=texture2D(behind,warped).rgb;
  vec3 hit=point+ray*distanceInWater;
  vec2 caustic=hit.xz+hit.y*vec2(.36,.13);
  float wave=noise(caustic*.74+t*.31)+.34*noise(caustic*1.9-t*.21);
  float lace=1.-smoothstep(.008,.085,abs(wave-.66));
  float sun=daylight*(1.-.67*cloudCover);
  vec3 night=mix(vec3(.32,.51,.68),vec3(.68,.19,.28),blood);
  vec3 fill=mix(night,vec3(1.),daylight);
  fill=mix(fill,warmSky(),.74*twilight*(1.-.78*cloudCover))*(1.-.19*cloudCover);
  vec3 scatter=mix(vec3(.032,.135,.192),vec3(.15,.445,.483),level);
  scatter*=.90+.14*noise(q*.15+depth*.065);
  // The sky is already lit. Tint only the suspended material and foam
  // with the ambient light, leaving the lakebed visible through the water.
  vec3 reflected;
  #ifdef LAKE_TOP
    vec3 mirrored=normalize(vec3(ray.x+.038*waves.g,-ray.y+.23*ripple,ray.z+.045*waves.r));
    reflected=sky(mirrored)*vec3(.90,.945,.966);
    if(!section && grazing>.42){
      reflected=farBank(reflected,point,mirrored,1.-smoothstep(.16,.83,max(mistStrength,max(rainfall,snowfall))));
    }
  #else
    reflected=fill*vec3(.45,.64,.705);
  #endif
  vec3 glint=vec3(.82,.94,.98)*sparkle;
  // Transmission falls to ~20% over one visibility length. An object
  // nearly touching the cut stays legible even when it is deep underwater.
  float through=exp(-1.64*path/max(visibility,.1)-.026*z);
  float transmission=(1.-reflectance)*through;
  vec3 tint=mix(vec3(1.),vec3(.47,.925,.99),1.-exp(-.13*(z+distanceInWater)));
  // Keep part of the original pixel in the blend and sample the refracted
  // part separately. The two contributions sum to the water's transmission.
  float direct=transmission*.26;
  vec3 color=reflected*reflectance+fill*(scatter*(1.-through)*(1.-reflectance)+glint);
  #ifdef LAKE_TOP
    if(mirrorReady && reflectance>.066){
      // Reflect the eye ray about the mean plane. Flattening the displaced
      // vertex instead would slide the image with every passing swell.
      vec4 projected=mirrorVP*vec4(ray.x,-ray.y,ray.z,0.);
      vec2 st=projected.xy/projected.w*.5+.5;
      // Near-surface ripples break the vertical columns of reflected trees.
      st+=vec2(.009*waves.x,.028*ripple+.012*waves.y)*(1.+force)*smoothstep(.0,.5,path);
      vec2 fade=min(st,1.-st);
      float onSheet=smoothstep(.01,.07,min(fade.x,fade.y))*step(.0,projected.w);
      vec4 reflection=texture2D(mirrorMap,clamp(st,0.,1.));
      vec3 bank=reflection.rgb*vec3(.84,.955,.976)+fill*vec3(.026,.045,.051);
      color+=reflectance*onSheet*reflection.a*.89*(bank-reflected);
    }
  #endif
  color+=bottom*(transmission*tint-direct);
  color+=vec3(.52,.81,.73)*(.17*lace+.06*wave)*transmission*sun*exp(-.09*z);
  #ifdef LAKE_TOP
    // Only exposed margins foam. A passing fish or a reed close to
    // the surface does not move the shoreline.
    float bed=z;
    if(atlasSpan>0. && path<9.){
      // Interpolate decoded heights. Filtering the two bytes separately can
      // quantize a gently sloping beach into parallel centimetre-high steps.
      vec2 coord=(point.xz/atlasSpan+.5)*vec2(textureSize(impactMap,0))-.5;
      vec2 f=fract(coord);
      ivec2 k=clamp(ivec2(floor(coord)),ivec2(0),textureSize(impactMap,0)-2);
      vec2 row0=mix(texelFetch(impactMap,k,0).rg,texelFetch(impactMap,k+ivec2(1,0),0).rg,f.x);
      vec2 row1=mix(texelFetch(impactMap,k+ivec2(0,1),0).rg,texelFetch(impactMap,k+1,0).rg,f.x);
      bed=point.y-heightRange.x-dot(mix(row0,row1,f.y),vec2(1.,1./255.))*heightRange.y;
    }
    float shore=1.-smoothstep(.026,.46,bed);
    float surge=.5+.5*cos(1.64*time+.29*point.z+.57*sin(.42*point.z-.38*time));
    float crest=.042+(1.-surge)*.074+force*.046+.056*waves.x;
    float bubbles=noise(point.xz*15.3+waves*2.8-t);
    float rim=bed+.032*(bubbles-.5);
    float skim=1.-smoothstep(.004,.055,abs(rim-crest));
    float laceEdge=1.-smoothstep(.003,.032,abs(rim-crest*2.32-.036*sharp));
    float broken=smoothstep(.29,.88,sharp*.7+.45*waves.x+.23*swell+.36*bubbles);
    float foam=shore*(.098+.83*skim+.38*laceEdge)*broken*(.46+.43*surge+.43*force);
    color=mix(color,fill*vec3(.841,.912,.88)*(1.-direct),min(.92,foam));
    if(!section){
      color=mix(color,fill*vec3(.762,.91,.925)*(1.-direct),min(.65,wash.z*.74));
      vec2 wake=duckWake(wakes[0])+duckWake(wakes[1]);
      color*=1.-.48*wake.y;
      color=mix(color,fill*vec3(.75,.91,.928)*(1.-direct),min(.65,wake.x));
    }
  #endif
  float alpha=1.-direct;
  gl_FragColor=vec4(color/alpha,alpha);
}
`,c=`// U follows the rim in metres. V measures depth from the local surface.
// Bedding and fractures are anchored to world elevation, well below the sod.
uniform sampler2D albedo;
uniform float daylight, twilight, blood, cloudCover;
uniform bool baking;
varying vec2 vUv;
varying vec3 vNormal, vRest, vTint;
varying float vCorruption;
varying vec3 vRecess;

float hash(vec2 p) {
  vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

float noiseAt(vec2 p) {
  vec2 cell=floor(p), t=fract(p);
  t=t*t*(3.-2.*t);
  return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),t.x),
             mix(hash(cell+vec2(0.,1.)),hash(cell+1.),t.x),t.y);
}

// A joint, a lighter weathered lip and the colour of each individual block.
vec3 bedding(vec2 q) {
  vec2 cell=floor(q), f=fract(q);
  float first=8., second=8., seed=0.;
  for(int j=-1;j<=1;++j) for(int i=-1;i<=1;++i) {
    vec2 tile=vec2(float(i),float(j));
    vec2 point=vec2(hash(cell+tile),hash(cell+tile+73.));
    vec2 offset=tile+.16+.68*point-f;
    float d=dot(offset,offset);
    if(d<first) {
      second=first;
      first=d;
      seed=point.x;
    } else second=min(d,second);
  }
  float edge=sqrt(second)-sqrt(first);
  float joint=1.-smoothstep(.0,.063,edge);
  float lip=1.-smoothstep(.04,.19,edge);
  return vec3(seed,joint,lip);
}

// Antialiased seams stay thin in close-ups and fade at the full map scale.
float seam(float d,float w) {
  float aa=max(fwidth(d)*.65,.003);
  return (1.-smoothstep(w-aa,w+aa,abs(d)))*min(1.,w/aa);
}

// Only the bottom band of the painted map contains slate. Overlap two
// vertically offset strips instead of repeating the soil as the hill rises.
float stoneGrain(vec2 p) {
  vec2 dx=dFdx(p),dy=dFdy(p);
  float row=floor(p.y/.15),f=fract(p.y/.15);
  vec2 uv=vec2(p.x+.382*row,.023+.15*f);
  vec3 a=textureGrad(albedo,uv,dx,dy).rgb;
  vec3 b=textureGrad(albedo,uv+vec2(-.382,.15),dx,dy).rgb;
  return dot(mix(b,a,smoothstep(.05,.95,f)),vec3(.28,.53,.19))-.20;
}

vec3 earth(float s,float depth) {
  vec2 p=vec2(s,vRest.y);
  float block=noiseAt(p*vec2(.041,.052))-.5;
  float drift=noiseAt(p*vec2(.12,.184))-.5;
  float grit=noiseAt(p*vec2(.57,.98))-.5;
  float grain=noiseAt(p*vec2(2.63,3.42))-.5;
  float u=s+.69*drift+.22*grit;
  float thickness=4.9+3.2*block+1.54*drift+.72*grit+.31*grain;
  float v=clamp(.996-.65*depth/thickness,.299,.996);
  vec3 soil=mix(texture2D(albedo,vec2(u*.124,v)).rgb,
                texture2D(albedo,vec2(-u*.079,v)).rgb,
                smoothstep(-.31,.31,drift+.38*grit));
  float value=dot(soil,vec3(.28,.53,.19));
  soil=mix(soil,vec3(1.12,1.025,.871)*value,.56);
  float humus=1.-smoothstep(.27,1.65,depth+.56*grit+.38*drift);
  soil*=mix(vec3(1.07,1.04,1.),vec3(.57,.74,.61),humus);
  float clay=smoothstep(.09,.35,drift+.55*grit+.24*grain)*smoothstep(.42,2.3,depth);
  soil=mix(soil,vec3(.48,.332,.21)*(.85+.31*grit+.41*grain),clay*.64);

  // Broad tilted seams, interrupted by slippage on a steeper fracture.
  float trace=u+(.53*sin(.087*u)+.14)*p.y*.47+4.6*block+1.43*drift+.33*grain;
  trace+=.17*p.y+3.3*sin(.118*u+.07*p.y);
  float split=(trace+6.)/31.;
  float fracture=(fract(split)-.5)*31.;
  float slip=3.8*hash(vec2(floor(split+.5),15.2));
  float fold=3.6*sin(u*.066+.4)+2.1*sin(u*.142+1.4)+3.8*block;
  float bed=p.y+fold+slip+.78*drift+.26*grit+.09*grain;
  vec2 strata=vec2(u,bed);
  float shelf=noiseAt(strata*vec2(.047,.143));
  float shale=noiseAt(strata*vec2(.083,.55)+.29*drift);
  float fine=noiseAt(strata*vec2(.25,2.4)+.11*grain);
  vec3 slab=bedding(vec2((u+.37*p.y+1.82*drift)*.156,bed*.33+.14*grit));
  float gritA=stoneGrain(vec2(.073*u+.018*p.y,.081*(bed-slip)));
  float gritB=stoneGrain(vec2(-.14*u+.028*p.y,.136*p.y+.042*drift));
  // Blue-black shale, fractured grey rock and lenses of iron-stained sediment.
  vec3 rock=mix(vec3(.105,.148,.213),vec3(.314,.384,.425),smoothstep(.15,.84,shelf));
  float iron=smoothstep(.42,.84,shale+.43*block+.11*grit)*smoothstep(.15,.73,shelf);
  rock=mix(rock,vec3(.411,.326,.244),.58*iron);
  rock+=.48*mix(gritA,gritB,smoothstep(.17,.75,shale));
  rock*=.77+.40*shale+.14*(fine-.5)+.28*grit+.11*grain;
  rock*=.83+.34*slab.x-.33*slab.y+.103*slab.z;
  float splitLine=seam(fracture,.046+.19*shelf)*smoothstep(.08,.53,shale+.15*block);
  rock*=1.-.4*splitLine+.19*seam(fracture-.18,.07)*splitLine;
  // Discontinuous pale inclusions and the shadow of a narrow overhang.
  float seamBed=bed+1.57*drift+.23*grit+1.82*sin(s*.074);
  float line=(fract(seamBed/10.7)-.5)*10.7;
  float quartz=seam(line,.095+.14*shale)*smoothstep(.32,.72,shelf+grit*.61);
  rock=mix(rock,vec3(.69,.643,.526),.42*quartz);
  rock*=1.-.26*seam(line+.32,.15)*shale;
  // Thin deposits follow the lake floor more closely than the underlying shale.
  float bedMask=smoothstep(.09,.16,vTint.b-vTint.r);
  if(bedMask>0.){
    float layer=mix(-depth,p.y,.42)+.25*drift+.064*grit+.023*grain;
    float sediment=noiseAt(vec2(u*.14,layer*1.86));
    float fineSilt=noiseAt(vec2(u*.27,layer*5.7));
    vec3 silt=mix(vec3(.25,.248,.256),vec3(.436,.363,.282),smoothstep(.13,.93,sediment+.28*block));
    silt*=.96+.21*drift+.10*grit+.21*(fineSilt-.5)+.075*grain;
    soil=mix(soil,silt+.21*gritB,bedMask);
    thickness=mix(thickness,3.75+1.65*block+.68*drift+.31*grit,bedMask);
  }
  // The rock-soil contact crumbles into patches of coarse aggregate.
  float transition=depth-thickness+.73*(slab.x-.5)+.28*grain;
  vec3 color=mix(soil,rock,smoothstep(-1.1,1.3,transition));
  color*=1.-.25*seam(transition-.12,.31);

  if(vCorruption>.001){
    vec2 q=vec2(s+1.13*drift+.35*grit,depth);
    float vein=noiseAt(q*vec2(.37,.088)+grit*.24);
    float fissure=noiseAt(q*vec2(.84,.19)+vein*.41);
    float stainLine=1.-smoothstep(.025,.14,abs(fissure-.52+grain*.13));
    float reach=vCorruption*(8.+12.*vein+4.*stainLine+3.*slab.z+5.*drift);
    float stain=vCorruption*(1.-smoothstep(.42*reach,reach+1.,depth+grit));
    float light=dot(color,vec3(.27,.57,.16));
    vec3 rot=light*mix(vec3(.37,.43,.51),vec3(.55,.79,.66),vein);
    rot*=1.-.46*stainLine+.24*grit-.18*slab.z;
    color=mix(color,rot,stain);
  }
  return color*vTint;
}

void main() {
  #if !defined(ARTIFACT) && !defined(RUBBLE)
    // A broken silhouette inside the backing hides the regular recess rim.
    vec2 cut=vRecess.xy;
    float opening=2.;
    if(vRecess.z>.999){
      vec2 q=vec2(vRest.x+vRest.z,vRest.y);
      float chip=.26*(noiseAt(q*3.4)-.5)+.12*(noiseAt(q*9.3)-.5);
      opening=length(cut*vec2(1.,1.035))-.84+chip;
      if(opening<0.)discard;
    }
  #endif
  if(baking){gl_FragColor=vec4(1.);return;}
  vec3 fill=mix(mix(vec3(.34,.47,.67),vec3(.63,.34,.43),blood),vec3(1.),daylight);
  fill=mix(fill,vec3(.95,.76,.67),twilight*.57);
  fill*=mix(vec3(1.),vec3(.83,.90,.98),cloudCover);
  #ifdef ARTIFACT
    vec3 N=normalize(cross(dFdx(vRest),dFdy(vRest)));
    vec3 V=normalize(cameraPosition-vRest);
    float sun=max(0.,dot(N,normalize(V*.78+vec3(-.45,1.,.38))));
    float stone=stoneGrain(vec2(vRest.x+vRest.z,vRest.y)*.68);
    vec2 plane=vec2(vRest.x+vRest.z,vRest.y);
    float textureGrain=noiseAt(plane*33.)-.5;
    float patina=noiseAt(plane*vec2(7.,11.))-.5;
    vec3 color=vTint*(.59+.48*sun+.23*N.y+.98*stone+.16*textureGrain+.19*patina);
    color+=vTint*vUv.x*(.19+.42*pow(1.-abs(dot(V,N)),2.));
  #elif defined(RUBBLE)
    float stone=stoneGrain(vUv*.19);
    vec3 color=vTint*(1.+1.85*stone)*(.92+.64*vNormal.y+.14*vNormal.z);
  #else
    vec3 color=earth(vUv.x,vUv.y);
    color*=.74+.26*smoothstep(.0,.21,opening);
  #endif
  gl_FragColor=vec4(color*fill*(.96+.11*vNormal.x),1.);
}
`,l=`// Shared by the floor, drop impacts and ground spray. The atlas stores
// terrain height (RG), overhead sky (B) and spill depth up to 8 cm (A).
uniform highp sampler2D impactMap;
uniform sampler2D exposureMap;
uniform float pooling, atlasSpan, worldHalf;
uniform vec2 rainOrigin, heightRange;
vec4 groundAt(vec2 p){
  return texture2D(impactMap,p/atlasSpan+.5);
}
float exposureAt(vec2 p){
  vec2 uv=(p-rainOrigin)/76.;
  if(max(abs(uv.x),abs(uv.y))>.5)return groundAt(p).b;
  return texture2D(exposureMap,uv+.5).b;
}
float groundHeight(vec4 groundSample){
  return heightRange.x+(groundSample.r+groundSample.g/255.)*heightRange.y;
}
float waterDepth(vec4 groundSample){
  float fill=pooling*mix(.89,1.,groundSample.b);
  float deficit=1.-fill;
  return .08*(groundSample.a-.018-deficit*deficit*deficit);
}
`,u=`attribute vec3 landing;
uniform sampler2D roofDepth;
uniform mat4 roofVP;
uniform float rainTime, depthScale, rainfall, mistStrength, downpour, gust;
uniform vec2 resolution;
uniform vec3 tilt;
uniform bool section;
varying vec2 vUv;
varying float alpha;
varying float splash;
varying float phase;
varying vec2 curve;

// Integrate the horizontal wind per metre of fall. Above the crowns the
// prevailing wind dominates. Between trunks a whole swath bends together,
// then the sheltered lower layer slows it again. At h=0 the offset is zero.
vec2 flightPath(float h,vec2 shear,vec2 shelter,float depth) {
  return h*(tilt.xz+shear*(9./(9.+h))+shelter*(depth/(depth+h)));
}

void main() {
  vec3 foot=vec3(landing.x,0.,landing.y);
  if(section)foot.xz*=worldHalf/32.;
  else foot.xz=cameraPosition.xz+mod(foot.xz-cameraPosition.xz+32.,64.)-32.;
  vec4 terrain=groundAt(foot.xz);
  foot.y=groundHeight(terrain);
  float seed=landing.z;
  float size=fract(seed*157.93);
  float speed=mix(6.3,10.6,size);
  vec3 map=(roofVP*vec4(foot,1.)).xyz*.5+.5;
  float blocked=max(0.,(map.z-texture2D(roofDepth,map.xy).r)*depthScale);
  if(max(abs(map.x-.5),abs(map.y-.5))>.5)blocked=0.;
  // Keep the phase fixed when the wind moves the rain shadow. A branch
  // clips the path, it never resets the entire column of falling droplets.
  bool drip=blocked>1.2 && fract(seed*67.)<.19+.17*downpour;
  float top=drip ? blocked : 27.;
  if(drip)blocked=0.;
  float flight=max(0.,27.-blocked)/speed;
  float hang=.19+.106*size;
  float cycle=27./speed+hang;
  float t=fract(rainTime/cycle+seed)*cycle;
  float above=max(0.,flight-t)*speed;
  if(t>flight+hang || above+blocked>top+.001){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  // The rising pool moves only the contact point. Changing the duration of
  // the flight mid-cycle would make the falling drops jump between frames.
  if(above<.3 && blocked<.1)
    blocked=max(blocked,waterDepth(terrain)*(1.-smoothstep(.0,.3,above)));
  vec3 contact=foot+tilt*blocked;
  // Look upstream by the remaining fall time. Use a common descent speed
  // here so a whole swath bends together regardless of individual drop size.
  vec4 parcel=rainParcel(contact.xz,above);
  float pulse=rainBand(parcel);
  vec2 across=vec2(-rainLean.y,rainLean.x);
  vec2 spread=rainLean*(.19+1.63*parcel.r)+across*(1.14*parcel.g-.57);
  float floorLayer=1.-smoothstep(.4,4.,blocked);
  vec2 low=spread*(.16+.39*parcel.r+.17*terrain.b);
  vec2 shear=spread-tilt.xz;
  vec2 shelter=(low-spread)*floorLayer;
  float depth=.9+2.3*parcel.a;
  vec2 path=flightPath(above,shear,shelter,depth);
  vec3 p=contact+vec3(path.x,above,path.y);
  if(t>=flight)p.xz-=low*(t-flight)*(.64+.66*downpour+.60*gust);
  vec4 view=viewMatrix*vec4(p,1.);
  float d=-view.z;
  float reach=section ? 4800. : 32.;
  // Wind can carry a streak from the valley into a neighbouring cliff.
  if(d<.24 || d>reach || underRoof(p) || p.y<groundHeight(groundAt(p.xz))-.025 || (section && max(abs(p.x), abs(p.z))>worldHalf)){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec4 clip=projectionMatrix*view;
  float strength=mix(.38,.78,rainfall)*mix(.53,1.,size);
  float nearFade=smoothstep(.38,1.38,d);
  float farFade=1.-smoothstep(reach*.42,reach,d);
  alpha=nearFade*farFade*strength;
  float surge=downpour*(.54+.55*pulse)+.32*gust;
  alpha*=(1.+.17*surge)*(.34+1.28*pulse)*(.96+.12*sin(.86*rainTime+parcel.g*5.));
  if(!section)alpha*=1.-.33*downpour*smoothstep(6.,24.,d);
  if(section)alpha*=.38*(1.-smoothstep(20.,27.,p.y-foot.y));
  else alpha*=exp(-mistStrength*.12*d);
  vUv=vec2(position.x,position.y*2.-1.);
  phase=seed;
  splash=-1.;
  curve=vec2(1.,0.);
  if(t<flight){
    float len=mix(.079,.207,size)*mix(.74,1.27,rainfall)*(1.+.46*surge);
    len*=1.-.35*downpour*(1.-smoothstep(1.,4.,d));
    if(section)len*=1.85;
    // Sample the very same path at the head, midpoint and tail. Fit a
    // quadratic in screen space so long close streaks can arc in one quad.
    vec2 delta=flightPath(above+len,shear,shelter,depth)-path;
    vec2 bend=flightPath(above+.5*len,shear,shelter,depth)-path-.5*delta;
    vec4 trail=projectionMatrix*vec4(mat3(viewMatrix)*vec3(delta.x,len,delta.y),0.);
    vec2 tangent=(trail.xy*clip.w-clip.xy*trail.w)*resolution;
    vec2 side=vec2(-tangent.y,tangent.x)/max(length(tangent),.0001);
    float width=clamp(resolution.y*.0052/d,.80,2.35)*(.84+.26*size)*(1.+.13*surge);
    vec4 sag=projectionMatrix*vec4(mat3(viewMatrix)*vec3(bend.x,0.,bend.y),0.);
    float offset=.5*dot(side,(sag.xy-clip.xy*sag.w/clip.w)*resolution)/max(.15,clip.w+.5*trail.w+sag.w);
    float extent=width+abs(offset);
    curve=vec2(extent,offset)/width;
    clip+=trail*position.y;
    clip.xy+=side*position.x*extent*2.*clip.w/resolution;
    gl_Position=clip;
  } else {
    // Normalised age and a world-sized patch for the ballistic spray.
    splash=(t-flight)/hang;
    float radius=9.81*hang*hang/8.*(1.+.28*surge);
    vUv.y=vUv.y*.78+.48;
    view.xy+=vUv*radius;
    alpha*=min(1.,.38+rainfall)*(1.-smoothstep(.34,1.,splash))*(1.-.23*downpour);
    alpha*=1.-smoothstep(9.,17.,d);
    if(blocked>.25)alpha*=.42;
    gl_Position=projectionMatrix*view;
  }
}
`,d=`uniform sampler2D windMap;
uniform vec2 windVector, windTravel;
uniform vec2 rainLean, parcelMotion;

// All passes look up the same parcel of air in world coordinates. R controls
// the strength, G the crosswind, B the rain load and A the shelter depth.
vec4 parcelAt(vec2 xz) {
  return texture2D(windMap,(xz-windTravel)/64.);
}
vec4 rainParcel(vec2 contact,float height) {
  return parcelAt(contact-parcelMotion*min(height/8.5,.85));
}
float rainBand(vec4 parcel){
  return smoothstep(.05,.96,parcel.b);
}
`,f=`uniform sampler2D eyeDepth;
uniform vec2 resolution;
uniform float blood, twilight, daylight, flash;
varying vec2 vUv;
varying float alpha;
varying float splash;
varying float phase;
varying vec2 curve;
float crown(){
  float t=splash;
  float result=0.;
  float pixel=min(.17,fwidth(vUv.x));
  for(int i=0;i<5;i++){
    float s=phase+float(i)*.618034;
    float x=(fract(s)-.5)*1.92;
    float velocity=.48+.52*fract(12.73*s);
    vec2 drop=vec2(x*t,4.*t*(velocity-t));
    vec2 diff=vUv-drop;
    diff.y*=.62;
    result+=1.-smoothstep(.012,.057+pixel,length(diff));
  }
  float puff=max(0.,1.-length(vUv*vec2(1.1,1.85)))*(.56-.44*t);
  return min(1.,result+puff);
}
void main(){
  // The forest already contains fog. Keep the drop in front of that colour
  // only where it is closer than the bark, ground, leaves or animal.
  if(gl_FragCoord.z>texture2D(eyeDepth,gl_FragCoord.xy/resolution).r) discard;
  float lateral=vUv.x*curve.x-curve.y*(1.-vUv.y*vUv.y);
  float shape=max(0.,1.-abs(lateral))*(.64-.36*vUv.y)*(1.-smoothstep(.62,1.,vUv.y));
  if(splash>=0.)shape=crown();
  vec3 night=mix(vec3(.44,.61,.84),vec3(.89,.38,.25),blood);
  vec3 color=mix(night,vec3(.75,.864,.934),daylight);
  color=mix(color,vec3(.99,.714,.53),.63*twilight);
  color+=vec3(.56,.71,.92)*flash;
  gl_FragColor=vec4(color,shape*alpha);
}
`,p=`uniform sampler2D roofDepth;
uniform mat4 roofVP;
uniform float depthScale;
uniform float roofSpan;
varying vec2 groundXZ;

void main(){
  vec3 ground=vec3(groundXZ.x,groundHeight(groundAt(groundXZ)),groundXZ.y);
  vec3 q=(roofVP*vec4(ground,1.)).xyz*.5+.5;
  float openSky=0.;
  // Ignore grass and small stones. A little rain still drips off the canopy.
  for(int i=0;i<21;i++){
    float theta=float(i)*2.399963;
    vec2 delta=vec2(cos(theta),sin(theta))*sqrt(float(i))*.125;
    float top=texture2D(roofDepth,q.xy+delta/roofSpan).r;
    openSky+=1.-smoothstep(.25,1.3,(q.z-top)*depthScale);
  }
  gl_FragColor=vec4(0.,0.,.15+.85*openSky/21.,1.);
}
`,m=`attribute vec2 seed;
uniform vec2 resolution;
uniform float flight, snowfall, mistStrength, gust;
uniform bool section;
varying vec4 flake;
varying vec2 axis;

void main() {
  float size=seed.x*seed.x;
  float phase=6.283185*seed.y;
  float speed=.63+size*.66+.28*fract(39.83*seed.y);
  float response=1.45+.87*fract(16.33*seed.x)-.31*size;
  float force=length(windVector);
  // Integrate advection with the stand's windTravel. Changing the bearing
  // changes future travel without rotating an existing column of flakes.
  vec2 center=section ? vec2(0.) : cameraPosition.xz;
  vec2 xz=position.xz+windTravel*response;
  if(section)xz=mod(position.xz*worldHalf/32.+windTravel*response+worldHalf,2.*worldHalf)-worldHalf;
  else xz=mod(xz-center+32.,64.)-32.+center;
  // Wrap in the vertical direction below the local floor. Crossing a hill
  // never translates an entire snow column up and down with the observer.
  float base=groundHeight(groundAt(xz));
  float y=base+mod(position.y-flight*speed-base,31.)-2.;
  vec4 air=parcelAt(xz+vec2(.27,-.19)*y);
  float spin=phase+flight*(1.04+1.55*seed.x);
  // Nearby flakes ride one eddy, while individual tumbling adds a much
  // smaller side-to-side motion. Higher, exposed air carries larger waves.
  float eddy=(.27+.72*force)*(.65+.35*smoothstep(.1,6.,y));
  xz+=eddy*(air.rg-.5)*1.9;
  xz+=vec2(sin(spin),cos(spin*.73+phase))*(.07+.12*seed.y);
  y+=.055*sin(spin*1.42)+eddy*(air.a-.5)*.58;
  vec3 p=vec3(xz.x,y,xz.y);
  vec4 view=viewMatrix*vec4(p,1.);
  float d=-view.z;
  float border=max(abs(xz.x),abs(xz.y));
  float reach=section ? 4800. : 31.;
  if(d<.18 || d>reach || underRoof(p) || (section && border>worldHalf)){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  vec4 terrain=groundAt(xz);
  float floorY=groundHeight(terrain)+snowHeight(xz,terrain.b)+max(0.,waterDepth(terrain));
  float above=y-floorY;
  float open=snowOpenness(xz,terrain.b);
  float shelter=mix(.43+.57*open,1.,smoothstep(1.,14.,above));
  float fade=smoothstep(0.,.13,above)*(1.-smoothstep(25.,28.7,above));
  fade*=smoothstep(.25,1.05,d)*(1.-smoothstep(.37*reach,reach,d));
  if(section) fade*=.56*(1.-smoothstep(worldHalf-12.,worldHalf,border))*(1.-smoothstep(19.,27.,above));
  else fade*=exp(-d*(.015+.11*mistStrength));
  float sheet=.58+.70*air.b+.22*gust;
  float tumble=.77+.23*sin(2.7*spin+.9*air.a);
  float alpha=fade*shelter*sheet*tumble*(.95+.34*snowfall);
  // Project wind and fall into this camera's tangent plane. Only fast
  // flakes pick up a short, soft directional blur.
  vec2 drift=windVector*response*(2.2+2.4*gust);
  vec3 vel=mat3(viewMatrix)*vec3(drift.x,-speed,drift.y);
  vec2 travel=vel.xy+view.xy*vel.z/d;
  float blur=smoothstep(.85,7.,length(travel));
  axis=travel/max(.001,length(travel));
  if(length(travel)<.001)axis=vec2(1.,0.);
  float diameter=(.025+.064*size)*resolution.y*projectionMatrix[1][1]*.5/d;
  if(section) diameter*=1.45;
  float nearBlur=1.-smoothstep(.48,2.1,d);
  float width=clamp(diameter,2.45,23.)*(1.+.44*nearBlur);
  alpha*=mix(.55,1.,smoothstep(.35,2.4,diameter))*(1.-.52*nearBlur);
  gl_PointSize=width*(1.+.96*blur);
  flake=vec4(alpha,blur,spin,nearBlur);
  gl_Position=projectionMatrix*view;
}
`,h=`uniform sampler2D eyeDepth;
uniform vec2 resolution;
uniform float daylight, twilight, blood;
varying vec4 flake;
varying vec2 axis;

void main() {
  if(flake.x<.005 || gl_FragCoord.z>texture2D(eyeDepth,gl_FragCoord.xy/resolution).r) discard;
  vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);
  vec2 p=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x)));
  p.y*=1.+.96*flake.y;
  float a=flake.z;
  // A soft, tumbling cluster with an uneven rim rather than a bright disc.
  vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
  v.y*=1.+(.22+.18*cos(a))*(1.-flake.y);
  float r=length(v);
  float angle=atan(v.y,v.x+.0001);
  float edge=.80+.056*cos(6.*angle)+.086*sin(3.*angle+a)+.09*v.x;
  float shape=1.-smoothstep(.23-.22*flake.w,edge+.19*flake.w,r);
  shape+=.11*(1.-smoothstep(.25,1.,r));
  vec3 night=mix(vec3(.55,.72,.98),vec3(.97,.53,.49),blood);
  vec3 light=mix(night,vec3(.92,.97,1.),daylight);
  light=mix(light,vec3(1.,.8,.69),twilight*.64);
  gl_FragColor=vec4(light,min(.94,shape*flake.x));
}
`,g=`uniform float groundSnow, branchSnow;

// The vertical canopy atlas is independent of the current wind bearing.
// Use the same relief for the ground, the rim of the plot and flake contact.
float snowOpenness(vec2 xz, float gap) {
  float outside = smoothstep(worldHalf+52.,worldHalf+70.,max(abs(xz.x),abs(xz.y)));
  return mix(smoothstep(.1,.92,gap),.65,outside);
}
float snowHeight(vec2 xz, float gap) {
  float openness=snowOpenness(xz,gap);
  float drift=texture2D(windMap,xz/11.).r;
  return .105*groundSnow*groundSnow*(.34+.66*openness)*(.68+.57*drift);
}
`,_=`attribute vec4 tint;
uniform float time, gust;
uniform bool baking;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vTint;
varying vec3 vRest;
#ifdef CRAFT
  varying float vCraft;
#endif
#ifdef FLOOR
  attribute vec4 route;
  varying vec4 vRoute;
  varying float vTrail;
#endif
#ifdef SECTION
  attribute float corruption;
  attribute vec3 recess;
  varying vec3 vRecess;
  varying float vCorruption;
#endif

#if defined(GRASS) || (defined(NEEDLES) && !defined(BOUGH))
uniform vec4 brush;
uniform vec3 brushTail;

// Sweep a short capsule along the player's path. Use the same point on the
// blade for all of its vertices, so the blade folds without sliding its root.
void partLeaves(inout vec3 p, vec3 rest) {
  vec2 path=brushTail.xz-brush.xz;
  vec2 d=rest.xz-brush.xz;
  if(brush.w<=0. || tint.w==0. || dot(d,d)>12.)return;
  #ifdef GRASS
    bool blade=tint.w>0. && uv.y>=-14.5;
    vec2 arm=blade?uv:vec2(0.);
    d-=arm;
  #endif
  float t=clamp(dot(d,path)/(dot(path,path)+.003),0.,1.);
  vec2 side=d-t*path;
  float range=dot(side,side);
  if(range>.39)return;
  float above=rest.y-mix(brush.y,brushTail.y,t);
  float reach=smoothstep(-.13,.12,above)*(1.-smoothstep(.85,1.63,above));
  float load=reach*(1.-smoothstep(.017,.39,range))*(1.-.82*t*t);
  // Deflect to the sides, with a little forward drag near the centre.
  vec2 dir=side-.14*path;
  dir*=inversesqrt(.003+dot(dir,dir));
  #ifdef GRASS
    if(blade){
      vec2 offset=arm+p.xz-rest.xz;
      float h=max(.0,tint.w+p.y-rest.y);
      float along=dot(dir,offset);
      float a=load*1.09;
      float c=cos(a),s=sin(a);
      p.xz+=dir*(h*s+along*(c-1.));
      p.y+=max(-h*.93,h*(c-1.)-along*s);
      float nx=dot(vNormal.xz,dir);
      vNormal.xz+=dir*(nx*(c-1.)+vNormal.y*s);
      vNormal.y=vNormal.y*c-nx*s;
    }else{
      p.xz+=dir*load*min(.18,abs(tint.w)*.57);
    }
  #else
    // Fern textures use UV along the frond, with a fixed stem at v=0.
    p.xz+=dir*load*tint.w*.73;
    p.y-=load*min(max(.0,above),tint.w*1.05);
  #endif
}
#endif

void main() {
  vec3 p = position;
  vNormal = normal;
  #ifdef MOVABLE
    p = (modelMatrix * vec4(p,1.)).xyz;
    vNormal = mat3(modelMatrix) * normal;
  #endif
  #ifdef USE_INSTANCING
    p = (instanceMatrix * vec4(p, 1.)).xyz;
    mat3 basis = mat3(instanceMatrix);
    vNormal = normalize(basis * (normal / vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
  #endif
  vRest = p;
  #if defined(DETAIL) || defined(CRYPT)
    if(tint.w<0. && max(tint.r,tint.g)>1.5 && !baking) {
      float t=-tint.w;
      float phase=time*6.81+p.x*1.53+p.z*.71;
      p.y+=.069*t*sin(phase*1.66);
      p.xz+=t*t*vec2(.071*sin(phase),.059*cos(phase*1.41));
      #ifndef CRYPT
        p.xz+=.168*t*t*windVector;
      #endif
    }
  #endif
  #if defined(LAKESHORE) && defined(GRASS)
    // A negative U marks the floating end of a rooted pad or flower.
    if(uv.x < -9. && !baking)p.y+=swellAt(p.z,time,length(windVector));
  #endif
  #ifdef CRAFT
    vCraft = -tint.w;
  #endif
  #ifdef FLOOR
    vRoute=route;
    vTrail=-tint.w;
  #endif
  #ifdef SECTION
    vCorruption = corruption;
    vRecess = recess;
  #endif

  if(!baking){
    #if defined(FLOOR) || (defined(SECTION) && !defined(RUBBLE) && !defined(ARTIFACT))
      if(groundSnow>.001 || pooling>.001){
        vec4 ground=groundAt(p.xz);
        float lift=groundSnow>.001 ? snowHeight(p.xz,ground.b) : 0.;
        if(pooling>.001) lift+=max(0.,waterDepth(ground));
        #ifdef SECTION
          // Keep the rim welded to the snowy or puddled surface.
          lift*=1.-smoothstep(0.,.32,uv.y);
        #endif
        p.y+=lift;
      }
    #elif defined(CAVE)
      if(uv.x<1.5 && uv.y>0. && (groundSnow>.001 || pooling>.001)){
        vec4 ground=groundAt(p.xz);
        float lift=groundSnow>.001 ? snowHeight(p.xz,ground.b) : 0.;
        if(pooling>.001) lift+=max(0.,waterDepth(ground));
        p.y+=lift*uv.y;
      }
    #elif defined(FLAGSTONE)
      if(groundSnow>.001) p.y+=snowHeight(p.xz,groundAt(p.xz).b)*.59;
    #elif defined(TRUNK) || defined(DETAIL)
      #ifdef DETAIL
        if(uv.y < -19.){
          if(groundSnow>.001)p.y+=snowHeight(p.xz,groundAt(p.xz).b);
        }else
      #endif
      p.y+=.032*branchSnow*smoothstep(.28,.84,normal.y);
    #elif defined(BOUGH)
      // Tips droop more than the rigid branch socket under the added weight.
      p.y-=branchSnow*uv.y*uv.y*min(.16,.22*tint.w);
    #endif
  }

  #ifdef GRASS
  if(tint.w<0. && !baking){
    #if defined(LAKESHORE) && defined(USE_INSTANCING)
    vec3 root=instanceMatrix[3].xyz;
    float h=length(instanceMatrix[1].xyz);
    float phase=time*.94+dot(root.xz,vec2(.53,.29))-.87*p.y;
    float wind=mix(.053,.009,smoothstep(3.,9.,-root.y));
    // A shared current reaches neighbouring plants in waves. Deep,
    // short plants move little, even in a surface storm.
    p.xz-=tint.w*h*(vec2(.11*sin(phase),.065*cos(phase*.73))+wind*windVector);
    #else
    float phase=time*1.31+dot(p.xz,vec2(.73,.39))-.72*p.y;
    p.xz-=tint.w*(vec2(.102*sin(phase),.064*cos(phase*1.31))+.059*windVector);
    #endif
  }
  #endif
  float force=length(windVector);
  if (tint.w>0. && force>.0001) {
    vec4 parcel=parcelAt(p.xz);
    vec2 along=windVector/force;
    along=normalize(along+vec2(-along.y,along.x)*(.62*parcel.g-.31));
    vec2 across=vec2(-along.y,along.x);
    // Move a common field of gusts through the entire stand. The broad gust
    // bends neighbouring trees together, while shorter eddies move the tips.
    vec2 q=p.xz-windTravel;
    float wave=1.55*(parcel.r-.5)+.24*sin(dot(q,vec2(-.15,.78))+.15*p.y);
    float sway=sin(1.47*time+dot(p.xz,vec2(.23,-.17))-.19*p.y);
    float load=force*(.67+.47*wave+.21*sway+gust*(.39+.09*wave));
    float twist=force*(.14+.12*gust)*sin(.93*time+p.y*.31+dot(q,vec2(.37,-.31)));
    #ifdef GRASS
      float ripple=sin(4.8*time+dot(q,vec2(2.7,1.4)));
      float bend=clamp(load+.135*force*ripple,-.12,1.18+.08*gust)*(.39+.25*smoothstep(.01,.36,tint.w));
      float c=cos(bend),s=sin(bend);
      // Vegetable leaves store their across/along coordinates in UV,
      // rather than the horizontal offset of an upright grass blade.
      float lean=uv.y < -14.5 ? 0. : dot(uv,along);
      p.xz+=along*(lean*(c-1.)+tint.w*s)+across*(tint.w*twist);
      p.y+=tint.w*(c-1.)-lean*s;
      float nx=dot(normal.xz,along);
      vNormal.xz+=along*(nx*(c-1.)+normal.y*s);
      vNormal.y=normal.y*c-nx*s;
    #else
      p.xz+=tint.w*(along*load+across*twist);
      p.y-=.14*tint.w*load*load;
      #ifdef NEEDLES
        float flutter=sin(dot(q,vec2(1.73,2.29))+time*3.32+p.y*1.44);
        float tip=tint.w*uv.y*force;
        p.xz+=tip*along*.092*flutter;
        p.y+=tip*(.142*flutter-.075*wave);
        vNormal.xz+=along*tip*.16*flutter;
      #endif
    #endif
  }
  #if defined(GRASS) || (defined(NEEDLES) && !defined(BOUGH))
    if(!baking)partLeaves(p,vRest);
  #endif
  vWorld = p;
  vUv = uv;
  #if defined(USE_INSTANCING) && defined(LAKESHORE) && defined(GRASS)
    vUv.y+=4.;
  #endif
  vTint = tint.rgb;
  #ifdef USE_INSTANCING_COLOR
    vTint *= instanceColor;
  #endif
  gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
}
`,v=`uniform sampler2D albedo;
uniform sampler2D silverMap;
uniform sampler2D detailMap;
uniform sampler2D lightDepth;
uniform mat4 sunVP;
uniform vec3 sunlight;
uniform vec4 actorFeet;
uniform float daylight;
uniform float decay;
uniform vec3 camp;
#ifdef CRYPT
  uniform vec4 cryptLights[CRYPT];
#endif
uniform vec3 lamp;
uniform float heat;
uniform float lakeY;
uniform float twilight;
uniform float blood;
uniform float beam;
uniform float cloudCover;
uniform float wetness;
uniform float time, rainfall, flash;
uniform vec3 strikeDir;
uniform vec3 sunDir;
uniform bool baking,reflecting;
uniform bool section;
uniform float texel, lod;
varying vec2 vUv;
varying vec3 vWorld;
// Project a soft, moving contact shadow onto the actual terrain, stairs
// and paving. It fades as the player leaves the ground during a jump.
float footShade(){
  vec3 d=vWorld-actorFeet.xyz;
  if(actorFeet.w<=0.||dot(d,d)>1.65)return 1.;
  float height=abs(d.y);
  return 1.-.57*actorFeet.w*exp(-dot(d.xz,d.xz)*6.6-height*2.8);
}
varying vec3 vNormal;
varying vec3 vTint;
varying vec3 vRest;
#ifdef TRACKS
uniform vec4 footprints[TRACKS];
uniform vec4 trackBounds;
uniform vec4 impacts[KICKS], impulses[KICKS];

// A rounded toe, a narrow instep and a separate heel. The deep wall and
// uneven rolled edge pick up the local light from opposite directions.
// Read in metres on the surface itself, including the gaps between pavers.
vec2 bootPrint(vec2 p){
  if(any(lessThan(p,trackBounds.xy)) || any(greaterThan(p,trackBounds.zw)))return vec2(0.);
  vec2 result=vec2(0.);
  float aa=clamp(.0017*distance(cameraPosition,vWorld),.003,.035);
  for(int i=0;i<TRACKS;i++){
    vec4 stamp=footprints[i];
    vec2 d=p-stamp.xy;
    if(dot(d,d)>.045 || dot(stamp.zw,stamp.zw)<.0004)continue;
    float weight=length(stamp.zw);
    vec2 ahead=stamp.zw/weight;
    vec2 q=vec2(dot(d,vec2(ahead.y,-ahead.x)),dot(d,ahead));
    float grit=textureLod(windMap,p*3.89,0.).b-.5;
    float toe=length(vec2(q.x,max(0.,abs(q.y-.058)-.037)))-.071;
    float heel=length(vec2(q.x,max(0.,abs(q.y+.098)-.013)))-.059;
    float cut=min(toe,heel)+.041*grit;
    float instep=length(q*vec2(1.,.65))-.056+.026*grit;
    float tread=1.-smoothstep(.0,.008+aa,abs(fract((q.y+.3*abs(q.x))/.046)-.5)*.046);
    float press=1.-smoothstep(-.021-aa,.009+aa,cut);
    press=max(press,.43*(1.-smoothstep(-.012,.013+aa,instep)));
    press*=.91-.18*tread+.23*grit;
    float edge=1.-smoothstep(.0,.025+aa,abs(min(cut,instep)-.006));
    float light=dot(d,sunlight.xz)*9.;
    result=max(result,weight*vec2(press,edge*(.49+.45*light)));
  }
  return result;
}
#endif

#ifdef CRAFT
varying float vCraft;
#ifdef MOVABLE
uniform float propFocus;
#endif

// Metre-scale coordinates in the plane of the cut. The pith sits off
// centre. Close rings blend together once smaller than a pixel.
vec3 endGrain(vec2 uv, float radius, float grain) {
  vec2 q=uv/radius;
  vec2 p=q-vec2(.102,-.075);
  float bark=length(q);
  vec2 wobble=texture2D(windMap,uv*.84+.21).rg-.5;
  vec2 ripple=texture2D(windMap,uv*2.78+.49).bg-.5;
  p+=.068*wobble+.013*ripple+.018*sin(p.yx*7.+wobble);
  float r=length(p);
  float cycle=r*radius*58.+1.18*wobble.y+.47*sin(r*13.+p.x*3.)+.13*sin(r*41.);
  cycle+=.55*grain+.15*ripple.y;
  float fade=1.-smoothstep(.23,.75,fwidth(cycle));
  float late=1.-smoothstep(.035,.195,abs(fract(cycle)-.5));
  float band=.045*cos(cycle*6.283+.68)-.135*late;
  float sap=smoothstep(.66,.83,bark+.10*wobble.x);
  float knots=smoothstep(.62,.96,abs(sin(cycle*1.28)));
  vec3 heart=mix(vec3(.77,.59,.46),vec3(1.02,.93,.79),smoothstep(0.,.81,r));
  vec3 wood=mix(heart,vec3(1.09,1.065,1.01),sap);
  wood*=.986+fade*band*(.79+.43*knots)+.18*wobble.x+.71*grain;
  // Radial checks run in from the rim, with tapered ends.
  float angle=atan(p.y,p.x)+.035*wobble.x+.018*ripple.x;
  float notch=texture2D(windMap,uv*6.12).b-.5;
  float dist=abs(sin(3.*angle+1.8+.42*sin(2.*angle)+.027*notch+.041*grain))*r;
  float amount=smoothstep(.43+.31*cos(angle*5.+.3),.97,bark);
  float width=max(.005,fwidth(r)*1.1);
  float split=1.-smoothstep(.0,width+.029*amount,dist);
  wood*=1.-.76*split*amount*(1.-smoothstep(.024,.082,width));
  // Local occlusion below the head on the splitting block.
  if(radius>.27) wood*=1.-.48*exp(-dot(uv*vec2(665.,106.),uv));
  return wood*(1.-.27*smoothstep(.83,.94,bark+.036*wobble.y));
}
#endif

// Sample in the undeformed frame of the branch, so the cap moves with
// the needles. Different patch sizes form broken edges as the snowline grows.
vec3 settledSnow(vec3 base, vec3 n, vec3 fill, vec3 direct, float key, float lit, float detail){
  vec2 q=vRest.xz+vRest.y*vec2(.38,-.51);
  vec4 bank=texture2D(windMap,q/10.4);
  vec4 tuft=texture2D(windMap,q/1.51);
  float grain=texture2D(detailMap,q*1.17).g;
  #ifdef DETAIL
    if (vUv.x < 0.) grain = detail;
  #endif
  float patchiness=.48*bank.r+.32*tuft.g+.20*tuft.b;
  float layer=branchSnow;
  float edge=.93-.85*patchiness+.45*(.24-grain);
  float shade=.88+.13*tuft.a;
  #if defined(FLOOR) || defined(FLAGSTONE) || defined(CAVE)
    float exposure=snowOpenness(vRest.xz,groundAt(vRest.xz).b);
    float openness=.47+.63*exposure;
    #ifdef CAVE
      float contact=clamp(vTint.r/.36,.27,1.);
    #else
      float contact=clamp(vTint.r/.98,.27,1.);
    #endif
    layer=groundSnow*openness*smoothstep(.58,.95,n.y)*(.75+.25*contact);
    edge-=.10;
    shade*=mix(.54,1.,contact)*(.79+.21*exposure)*(.86+.14*lit);
  #elif defined(NEEDLES)
    // The upturned tufts catch snow first. Keep seams and dark lower needles
    // visible on the folded, two-sided sprays, even at maximum load.
    float upper=smoothstep(.03,.82,n.y);
    float ridge=1.-abs(vUv.x*2.-1.);
    float tips=smoothstep(.135,.40,detail);
    float socket=smoothstep(.03,.64,vUv.y);
    // A full bough still has dark gaps between the individual sprays.
    layer*=1.-.28*branchSnow;
    layer*=.50+.14*upper+.06*ridge+.18*socket+.09*tips;
    edge=1.13-.60*patchiness-.51*tips+.10*(1.-ridge)+.42*(.25-grain);
    shade*=(.43+.19*upper+.28*tips+.12*socket)*(.74+.26*lit)*clamp(.56+.48*vTint.g,.58,1.12);
    #ifndef BOUGH
      layer*=.77;
    #endif
  #elif defined(GRASS)
    layer=groundSnow*(.23+.52*smoothstep(.18,.91,abs(n.y)));
    shade*=.83;
  #else
    layer*=smoothstep(.21,.88,n.y);
    edge+=.07;
    shade*=(.58+.42*max(n.y,0.))*(.78+.22*lit);
  #endif
  float mask=smoothstep(edge-.14,edge+.14,layer)*smoothstep(.012,.21,layer);
  float crystal=.86+.48*grain+.18*(tuft.r-.5)+.19*(bank.g-.5);
  vec3 diffuse=vec3(.81,.84,.90)*fill;
  diffuse+=direct*key*(.085+.38*lit)*(.51+.49*max(0.,dot(n,sunlight)));
  diffuse+=vec3(.44,.55,.68)*flash;
  #ifdef TRACKS
    vec2 dent=bootPrint(vRest.xz);
    shade*=1.-.31*dent.x+.23*dent.y;
    mask*=1.-.103*dent.x;
  #endif
  return mix(base,shade*crystal*diffuse,mask*.94);
}

#if defined(FLOOR) || defined(DETAIL)
uniform vec4 fieldBounds;
// A single patch of worked soil carries through the low places between
// the raised beds. Organic debris and damp marks cross the mesh edges.
vec3 tilledSoil(vec3 base, float crest) {
  vec2 p=vRest.xz;
  vec2 local=p-farmOrigin.xz;
  local.x=abs(local.x);
  vec2 edge=max(fieldBounds.xz-local,local-fieldBounds.yw);
  if(max(edge.x,edge.y)>2.4)return base;
  vec3 broad=texture2D(windMap,p*.213).rgb-.5;
  vec3 coarse=texture2D(windMap,p*1.27+.064*broad.rg).rgb-.5;
  float crumb=texture2D(detailMap,p*1.49+.074*coarse.gb).g-.28;
  float grit=texture2D(detailMap,p*3.64).g-.28;
  float margin=max(edge.x,edge.y)+broad.b*1.13+.53*coarse.g+.43*crumb;
  float cover=1.-smoothstep(.17,1.97,margin);
  float clay=smoothstep(-.53,.54,broad.g+.66*coarse.r+.59*crumb);
  vec3 mud=mix(vec3(.194,.151,.125),vec3(.372,.283,.182),clay);
  float green=smoothstep(.075,.5,broad.r+.68*coarse.g+.36*grit-.24*crest);
  mud=mix(mud,vec3(.228,.236,.113),green*.72);
  float clump=smoothstep(.067,.241,grit+coarse.b*.15+crumb*.52);
  mud*=.943+.218*crest+.41*coarse.b+.27*broad.b+.95*crumb+.676*grit+.128*clump;
  mud*=1.-wetness*(.244-.118*crest);
  #ifdef FLOOR
    // Break up the outer boundary with fragments of old forest litter.
    return mix(base,mud,cover*(.979-.268*green));
  #else
    return mud*base;
  #endif
}
#endif

#ifdef FLOOR
// ROAD_SURFACE
// Each patch of water has a different impact time and centre. Stop the
// waves inside the cell so rings never get cut off along a grid seam.
vec2 wave(vec2 p, float t) {
  vec2 id=floor(p);
  vec3 h=fract(id.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  h=fract((h.xxy+h.yzz)*h.zyx);
  vec2 d=fract(p)-(.32+.36*h.xy);
  float r=length(d);
  float age=fract(t*(.91+.46*h.y)+h.z);
  float front=r-age*.34;
  float ripple=sin(102.*front)*exp(-abs(front)*28.);
  return d/max(r,.001)*ripple*(1.-smoothstep(.5,1.,age));
}
vec3 standingWater(vec3 under,vec3 eye,vec3 light,vec3 grain,float ruts){
  if(pooling<.001)return under;
  vec4 basin=groundAt(vWorld.xz);
  if(basin.a<.001 && ruts<=.0)return under;
  float depth=max(waterDepth(basin)+.006*(grain.g-.26),ruts*pooling-.006*(1.-pooling)-.001);
  float edge=smoothstep(-.0005,.0025,depth);
  if(edge<.001)return under;
  vec2 waves=vec2(0.);
  if(rainfall>.02 && distance(cameraPosition,vWorld)<17.){
    float t=time*1.54;
    waves=wave(vWorld.xz*1.59,t)+wave(vec2(vWorld.z,-vWorld.x)*2.03+3.4,t*1.17).yx*vec2(-1.,1.);
    waves*=rainfall*exposureAt(vWorld.xz);
  }
  // A boot displaces only the rainwater actually pooled at the surface.
  for(int i=0;i<KICKS;i++){
    float age=impacts[i].w;
    if(age>.81)continue;
    vec2 d=vWorld.xz-impacts[i].xz;
    float r=length(d), front=r-(.077+age*.86);
    float strength=impulses[i].z*exp(-15.*abs(front))*(1.-smoothstep(.12,.81,age));
    waves+=1.68*strength*d/max(.01,r)*cos(57.*front);
  }
  vec3 waterNormal=normalize(vec3(waves.x*.13,1.,waves.y*.13));
  vec3 ray=reflect(-eye,waterNormal);
  float fresnel=pow(1.-clamp(dot(eye,waterNormal),0.,1.),3.);
  // A broad, blurred return from gaps between the trees. The ground spray
  // is lit separately in the volume pass and disappears as soon as rain stops.
  vec2 canopy=vWorld.xz+ray.xz*(5./max(.42,ray.y));
  float gap=groundAt(canopy).b;
  vec3 reflected=light*(.27+.32*gap+.09*ray.y);
  float sparkle=pow(max(dot(ray,sunlight),0.),65.)*beam;
  float edgeLight=1.-smoothstep(.0,.004,depth);
  vec3 water=mix(under*vec3(.59,.74,.9),reflected,.5+.38*fresnel);
  water+=light*(.52*sparkle+.10*edgeLight+.24*length(waves));
  water+=vec3(.64,.79,1.)*flash*(.13+.44*pow(max(dot(ray,strikeDir),0.),6.));
  return mix(under,water,edge);
}
#endif

float shadow(vec3 n){
  vec3 p = (sunVP*vec4(vWorld,1.)).xyz*.5+.5;
  if (min(p.x,p.y)<.001 || max(p.x,p.y)>.999) return .3;
  float bias = .00016 + .00033*(1.-abs(dot(n,sunlight)));
  // At grazing angles a two-texel filter spans a large depth range.
  // Keep the ground from shadowing itself in thin parallel bands.
  #if defined(FLAGSTONE) || defined(FLOOR) || defined(SIGN) || defined(CRAFT) || defined(CAVE) || defined(DETAIL)
    #if defined(CAVE)
      bool slopeBias = vUv.x < 0. || (vUv.x>4.5 && vUv.x<5.5);
    #elif defined(DETAIL)
      bool slopeBias = vUv.x < -1.001 || vUv.y < -19.;
    #elif defined(FLOOR)
      bool slopeBias = !section || vRest.y>9.5;
    #else
      bool slopeBias = !section;
    #endif
    if(slopeBias) {
      vec3 face=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
      float incidence=abs(dot(face,sunlight));
      bias=max(bias,.000052+.84*texel*sqrt(max(0.,1.-incidence*incidence))/max(.13,incidence));
    }
  #endif
  float z = p.z-bias;
  vec2 a = vec2(.48,1.18)*texel;
  vec2 b = vec2(-1.18,.48)*texel;
  float value = step(z,texture2D(lightDepth,p.xy+a).r) + step(z,texture2D(lightDepth,p.xy-a).r)
      + step(z,texture2D(lightDepth,p.xy+b).r) + step(z,texture2D(lightDepth,p.xy-b).r);
  return value*.25;
}

// FARM_FINISH
// ROCK_SURFACE

// These painterly maps and tint swatches are authored in display space.
// All surfaces are batched in world coordinates.
void main(){
  if(reflecting && vWorld.y<lakeY-.025)discard;
  #ifndef FLOOR
    float coverage = fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    // Only Three's vertex stage defines USE_INSTANCING. A negative
    // threshold selects the complementary sample mask for the far tree.
    if (lod < 0. ? coverage < 1.+lod : coverage >= lod) discard;
  #endif
  // An opaque shadow or rain depth sample needs no pigment maps. Keep
  // the cut-outs and conditional flame visibility in their usual path.
  #if !defined(NEEDLES) && !defined(SILK) && !defined(SIGN) && !defined(DETAIL)
    if(baking){gl_FragColor=vec4(1.);return;}
  #endif
  vec3 pigment = vTint;
  float detail=0.;
  #ifdef TEXTURED
    vec4 paint = texture2D(albedo,vUv);
    #ifdef SILK
      // Fine silk is translucent even in a torch beam. No depth or shadow
      // writes: the wall behind the veil supplies depth for the mist pass.
      if(baking || paint.a<.007)discard;
      vec3 silkOffset=vWorld-farmOrigin;
      if(dot(silkOffset,silkOffset)<196. || distance(vWorld,barnOrigin)<9.){
        vec3 hue=mix(vec3(.241,.278,.337),vec3(.741,.737,.673),daylight);
        float wick=1./(1.+dot(vWorld-farmLights[6],vWorld-farmLights[6]));
        float wheel=1./(1.+dot(vWorld-farmLights[1],vWorld-farmLights[1]));
        hue+=vec3(.44,.29,.119)*(wick+wheel)*duskLights(daylight);
        float alpha=paint.a*vTint.r*(1.-smoothstep(7.,14.,distance(cameraPosition,vWorld)));
        gl_FragColor=vec4(hue,min(.597,alpha*.958));
        return;
      }
      float backlight=0.;
      for(int i=0;i<CRYPT;i++){
        vec3 d=cryptLights[i].xyz-vWorld;
        backlight+=cryptLights[i].w/(.429+dot(d,d));
      }
      float light=1.-exp(-backlight*.82);
      float sky=smoothstep(-6.,0.,vRest.z-cryptOrigin.z)*daylight;
      vec3 silk=mix(vec3(.337,.394,.473),vec3(.94,.684,.416),light)+sky*.241;
      float alpha=paint.a*vTint.r*(.749+.092*sky);
      gl_FragColor=vec4(silk,alpha);
      return;
    #endif
    #ifdef SIGN
      vec2 cut=vec2(.003,.003);
      float depth=texture2D(albedo,vUv-cut).a-texture2D(albedo,vUv+cut).a;
      if(paint.a<.32 && abs(depth)<.35)discard;
      vec2 grainUv=vec2(vUv.y*3.6,vUv.x*.54);
      float fibre=texture2D(silverMap,grainUv).g;
      float edge=.74+.29*sin(178.*vUv.y+fibre*4.)+.24*fibre;
      paint.rgb=vec3(.706,.648,.558)*edge*(.46+fibre*1.21)+.39*depth;
    #endif
    #ifdef TRUNK
      vec2 uv = vec2(vUv.x+.019*sin(vUv.y*9.),vUv.y*1.33);
      vec3 ridges = texture2D(silverMap,uv).rgb;
      float ridgePhase = dot(vWorld.xz,vec2(.76,1.79)) + vWorld.y*.42;
      float blend = .56+.26*sin(ridgePhase)+.15*sin(ridgePhase*2.9+vWorld.y*.88);
      paint.rgb = mix(paint.rgb,ridges*.84,blend)+.26*(ridges-vec3(.43,.35,.29));
    #endif
    #ifdef NEEDLES
      if(paint.a < .39) discard;
      // Thin only the needles obscuring the third-person actor. Never cut
      // a hole in a reflection, sunlight bake or the trees behind the player.
      #ifndef FLOOR
      if (!baking && !reflecting && actorFeet.w > .01) {
        vec3 sight = actorFeet.xyz + vec3(0.,1.22,0.) - cameraPosition;
        vec3 ray = vWorld - cameraPosition;
        float progress = dot(ray,sight)/max(.01,dot(sight,sight));
        if (progress > 0. && progress < 1.04) {
          float across = length(ray-progress*sight);
          float keep = smoothstep(.40,.97,across);
          if (coverage < (1.-keep)*actorFeet.w*(1.-smoothstep(.95,1.04,progress))) discard;
        }
      }
      #endif
      detail=paint.g;
    #endif
    #ifdef FLOOR
      // Break up the repeated litter without losing close-up details.
      vec3 coarse = texture2D(albedo,vec2(vUv.y,-vUv.x)*.43).rgb;
      paint.rgb = mix(paint.rgb,coarse,.21) * vec3(.96,1.05,.89);
    #endif
    pigment *= paint.rgb;
  #endif
  #ifdef DETAIL
    // Candle flames use a brighter red channel than the lantern glass.
    if(vTint.r>2. && duskLights(daylight)<.01 && distance(vRest,farmOrigin)<11.)discard;
  #endif
  if (baking) { gl_FragColor=vec4(1.); return; }

  #ifdef CAVE
    // The exposed rock receives the same directional light, shadows,
    // ambient fill and snow as the land. Only the recess uses cave light.
    if(vUv.x>=0. && vUv.x<4.5) {
      gl_FragColor=vec4(cavernLight()*footShade(),1.);
      return;
    }
  #endif
  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  #ifdef CRYPT
    vec3 local=vWorld-cryptOrigin;
    if(max(pigment.g,pigment.r)>1.5){
      gl_FragColor=vec4(pigment*(.954+.047*sin(time*7.1+vWorld.x)),1.);
      return;
    }
    // The dolomite has mineral seams wrapping over each moulding.
    // Use world space to continue the grain around the arched soffits.
    vec3 uvw=vWorld*.624;
    vec3 grit=vec3(texture2D(detailMap,uvw.zy).g,texture2D(detailMap,uvw.xz).g,texture2D(detailMap,uvw.xy).g);
    float grain=dot(n*n,grit);
    vec2 stone=vec2(local.x+.47*local.z+.23*local.y,local.y-.39*local.z+.43*local.x);
    vec3 layers=texture2D(windMap,stone*.173).rgb-.5;
    float branch=texture2D(windMap,stone*.446+.091*layers.rg).g-.5;
    float line=abs(sin(dot(stone,vec2(2.82,-1.982))+layers.r*5.3+branch*1.39+.473*grain));
    float seam=.5-smoothstep(.023,.103,line)+.51*smoothstep(.062,.167,line);
    float marble=1.-smoothstep(.042,.129,abs(pigment.r-pigment.b));
    float grime=smoothstep(.063,.298,layers.g+.532*branch+.217*(grain-.26));
    pigment*=.862+.709*grain+marble*(.323*layers.b+.158*branch+.237*seam);
    pigment*=1.-marble*grime*vec3(.251,.209,.198);
    pigment+=vec3(.081,.074,.067)*marble*(1.-smoothstep(.11,.247,line))*smoothstep(.21,.53,pigment.b);
    // Damp rises from the stone beds, seeps down as vertical runs and
    // turns to dark mineral scale underneath the crumbling whitewash.
    float floorY=local.y+min(5.76,-local.z*.54857);
    if(abs(local.x)<5.)floorY+=2.16*smoothstep(17.4,21.6,-local.z);
    vec2 face=vec2(local.x*.84+local.z,local.y+.64*n.y*local.x);
    vec3 drip=texture2D(windMap,face*vec2(.582,.092)+layers.rg*.063).rgb-.5;
    vec3 chip=texture2D(windMap,stone*1.79+layers.rg*.24).rgb-.5;
    float water=layers.g+.48*branch+.309*chip.b+.39*(grain-.283);
    float edge=1.-smoothstep(.03,1.21,floorY+.892*water);
    float damp=smoothstep(-.084,.249,.45*water+.674*drip.g+.241*edge-.093);
    float patches=smoothstep(.06,.176,water+.32*drip.r+.16*chip.g);
    float crust=smoothstep(.121,.204,abs(water)+.41*chip.r+.273*(grain-.271));
    float crack=abs(fract(.46*face.x-.21*face.y+layers.r*.38+branch*.231+chip.b*.057+.081*grain)-.5);
    float split=(1.-smoothstep(.001,.019,crack))*smoothstep(-.161,.081,drip.r);
    vec3 stained=mix(pigment,pigment*vec3(.733,.726,.689),patches);
    stained*=1.-.25*edge-.19*crust-.47*split;
    stained=mix(stained,stained*vec3(.686,.674,.658),damp);
    stained+=vec3(.104,.092,.066)*crust*patches*(1.-damp);
    pigment=mix(pigment,stained,marble*(.797-.419*abs(n.y)));
    // Vault lining and level stair courses. Stains run continuously across
    // the stones, but lime dust and small chips catch on the individual lips.
    if(vUv.x< -1.5 && vUv.x> -3.5){
      bool vault=vUv.x> -2.5;
      vec2 plane=vault?local.xz:local.zy;
      vec3 scaleMap=texture2D(windMap,plane*.31+layers.rg*.14).rgb-.5;
      vec3 pits=texture2D(windMap,plane*2.33+scaleMap.gb*.24).rgb-.5;
      float powder=smoothstep(.16,.35,scaleMap.b+.43*pits.b+.46*(grain-.267));
      float soot=smoothstep(.024,.314,scaleMap.g+pits.g*.38);
      float rim=1.-smoothstep(.18,.92,vUv.y);
      pigment*=1.-.32*soot+.237*pits.r;
      pigment+=vec3(.104,.089,.074)*powder*(1.-.69*soot);
      pigment*=1.-rim*.48;
      if(vault) pigment*=vec3(1.08,1.068,1.014);
    }
    // Old stone chests, pitted iron fittings and split oak are distinct
    // from the surrounding wall. The wood coordinates follow each plank.
    if(vUv.x< -3.5){
      float scaleDust=smoothstep(.033,.29,water+chip.b*.48+.43*max(n.y,0.));
      if(vUv.x< -7.5) {
        vec2 board=vec2(vUv.x+10.,vUv.y);
        vec2 flake=texture2D(windMap,board*vec2(.437,3.25)).rg-.5;
        vec2 uv=vec2(board.y*2.47+.041*flake.x,board.x*.514);
        float fibre=texture2D(silverMap,uv).g-.31;
        float checks=abs(fract(uv.x*11.2+flake.g*.591+.319*fibre)-.5);
        float peel=1.-smoothstep(.0,.067+fwidth(checks)*.5,checks);
        pigment=vTint*(1.01+fibre*1.236+.49*flake.y-.34*peel);
        pigment=mix(pigment,pigment*.62+vec3(.139,.137,.117),scaleDust*.94);
        pigment*=1.-.372*smoothstep(.11,.31,chip.r+.39*flake.r);
      } else if(vUv.x< -4.5){
        float oxide=smoothstep(-.16,.251,chip.g+branch+.38*grain);
        pigment=mix(vTint*vec3(.71,.76,.81),vec3(.387,.207,.107),oxide)*(.69+grain+.451*chip.b);
        pigment=mix(pigment,vec3(.211,.253,.22),scaleDust*.52);
      }else{
        pigment*=1.-.368*scaleDust-.307*split-.145*crust;
        pigment+=vec3(.101,.093,.071)*patches*scaleDust;
      }
    }
    float daylightAtDoor=smoothstep(-5.5,-.2,local.z)*daylight;
    vec3 lit=vec3(.252,.319,.427)*(.895+.20*n.y)+daylightAtDoor*vec3(.51,.55,.57);
    vec3 viewDirection=normalize(cameraPosition-vWorld);
    float shine=0.;
    for(int i=0;i<CRYPT;i++){
      vec4 lamp=cryptLights[i];
      vec3 delta=lamp.xyz-vWorld;
      float d2=dot(delta,delta);
      float r=lamp.w;
      if(d2>17.*r*r)continue;
      float pulse=.97+.04*sin(time*4.+lamp.x)+.046*sin(time*6.71+lamp.z);
      vec3 dir=delta*inversesqrt(max(d2,.001));
      float diffuse=max(0.,dot(n,dir));
      float dist2=d2/(r*r);
      float power=pulse*(1.-smoothstep(6.,17.,dist2))/(.63+.89*dist2);
      lit+=vec3(1.,.651,.347)*(.471+1.18*diffuse)*power;
      shine+=pow(max(0.,dot(reflect(-dir,n),viewDirection)),14.)*power;
    }
    vec3 room=local+vec3(-10.65,5.76,15.52);
    vec2 outside=max(abs(room.xz)-vec2(1.05,1.69),0.);
    lit*=1.-.49*exp(-4.2*length(outside))*(1.-smoothstep(.012,.28,room.y));
    float altar=length(room.xz);
    lit+=vec3(.203,.252,.319)*exp(-.45*altar);
    vec3 colour=lit*pigment+vec3(.113,.073,.045)*shine*marble;
    gl_FragColor=vec4(colour*footShade(),1.);
    return;
  #endif
  #ifdef CAVE
    vec3 plane=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    n=normalize(mix(n,plane,.44));
    if(vUv.x<5.5) {
      // Match the hillside normal along partly buried edges. The height
      // atlas contains the untouched terrain on both sides of the seam.
      if(vUv.x>4.5) {
        float gap=vRest.y-groundHeight(groundAt(vRest.xz));
        if(gap<1.12) {
          vec2 d=vec2(.625,0.);
          float dx=groundHeight(groundAt(vRest.xz-d.xy))-groundHeight(groundAt(vRest.xz+d.xy));
          float dz=groundHeight(groundAt(vRest.xz-d.yx))-groundHeight(groundAt(vRest.xz+d.yx));
          vec3 bank=normalize(vec3(dx,1.25,dz));
          n=normalize(mix(n,bank,.91*(1.-smoothstep(.0,1.12,gap))));
        }
      }
      pigment=outcrop(n,vTint.r/.366);
    } else {
      n=normalize(mix(n,vec3(0.,1.,0.),.31));
      float speckle=texture2D(detailMap,vRest.xz*1.4+vRest.y*vec2(.684,.95)).g;
      pigment*=.84+.83*speckle;
    }
  #endif
  #ifdef FLOOR
    vec3 plane=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    n=normalize(mix(n,plane,.27*smoothstep(13.,21.,vRest.y)));
  #endif
  vec3 snowNormal = n;
  #ifdef FLAGSTONE
    vec3 faceNormal=normalize(cross(dFdx(vWorld),dFdy(vWorld)));
    n=normalize(mix(n,faceNormal,.92));
    vec2 slateUv=vRest.xz+.16*vRest.y;
    vec4 fleck=texture2D(windMap,slateUv/1.13)-.5;
    float grain=texture2D(detailMap,slateUv*1.18).g-.26;
    float pits=texture2D(detailMap,-slateUv.yx*3.46).g-.26;
    float silt=1.-smoothstep(.015,.29,vUv.x+.33*fleck.r+.38*pits);
    float moss=smoothstep(.12,.41,fleck.b+grain+.56*pits)*(1.-smoothstep(.26,.87,vUv.x));
    vec2 axis=vec2(cos(vUv.y*6.28),sin(vUv.y*6.28));
    float split=abs(fract(dot(slateUv,axis)*1.94+.094*fleck.g+.069*pits)-.5);
    float crack=1.-smoothstep(.002,.016,split);
    pigment*=.965+.84*grain+.81*pits+.41*fleck.g+.32*fleck.b;
    pigment*=1.-.49*crack*smoothstep(.54,.78,vUv.y)*(1.-smoothstep(4.,12.,distance(cameraPosition,vWorld)));
    pigment=mix(pigment,vec3(.23,.178,.124)*(.81+grain+fleck.r),silt*.76);
    pigment=mix(pigment,vec3(.239,.277,.145)*(.91+pits),moss*.69);
    pigment*=1.-.25*wetness;
  #endif
  #ifdef DETAIL
    // Facets catch light individually, but snow follows the continuous slope.
    vec3 facet = cross(dFdx(vWorld), dFdy(vWorld));
    if (vUv.x < 0.) n = normalize(mix(normalize(facet),n,.39*max(0.,-1.-vUv.x)));
  #endif
  vec3 eye = normalize(cameraPosition-vWorld);
  float up = n.y*.5+.5;
  float lambert = max(0.,dot(n,sunlight));
  float rim = pow(max(0.,1.-abs(dot(eye,n))),3.);
  vec3 ambience = mix(vec3(.30,.29,.38),vec3(.66,.77,.85),up);
  #ifdef CRAFT
    float fibre=texture2D(detailMap,vRest.xz*1.33+vRest.y*.86).g-.26;
    float ember=0.;
    if(vCraft>.0 && vCraft<1.) {
      pigment*=endGrain(vUv,vCraft,fibre);
    } else if(vCraft>2.5) {
      // Pale ash clings to the outer pieces. Heat shows through cracks
      // in the char and fades toward the unburnt ends of the logs.
      vec2 p=vRest.xz-camp.xz;
      vec2 coord=vec2(vUv.x,vUv.y*1.6);
      vec2 ash=texture2D(windMap,coord+fibre*.19+p).rg;
      float coal=1.-smoothstep(.12,.57,length(p));
      float crack=1.-smoothstep(.012,.098,abs(ash.r+.22*ash.g-.61));
      pigment=mix(pigment,vec3(.118,.103,.105),coal);
      pigment=mix(pigment,vec3(.416,.393,.388),smoothstep(.39,1.,ash.g+fibre*1.23+.15*coal));
      pigment*=.66+.38*ash.r+fibre;
      ember=heat*coal*(.37+.6*ash.g+1.1*crack+.36*fibre);
    } else if(vCraft>1.24 && vCraft<1.49) {
      vec3 bed=vRest-farmLights[2];
      vec2 uv=vec2(-bed.z*.96,(bed.y-.31*bed.x)*2.691);
      vec3 charred=texture2D(windMap,uv*1.28).rgb-.5;
      float ash=smoothstep(-.18,.261,charred.g+fibre*1.349);
      float fault=abs(fract(uv.y*6.21+charred.r*.93+.31*fibre)-.5);
      ember=(1.-smoothstep(.011,.078,fault))*smoothstep(-.051,.32,charred.b+.36*fibre);
      pigment=mix(vec3(.078,.061,.064),vec3(.426,.383,.341),ash)*(.873+.42*charred.r+1.14*fibre);
    } else if(vCraft>1.001 && vCraft<1.24) {
      vec2 knot=texture2D(windMap,vUv*vec2(.68,.22)).rg-.5;
      vec2 board=vUv*vec2(2.48,.439)+.056*knot;
      float ring=texture2D(silverMap,board).g-.32;
      float lines=sin(244.*board.x+ring*5.+knot.x*4.);
      float strand=1.-smoothstep(.053,.319,fwidth(board.x*38.));
      float patina=smoothstep(.05,.31,knot.y+.463*fibre+.24*ring);
      pigment*=1.069+ring*1.248+.095*lines*strand+.41*fibre;
      pigment=mix(pigment,pigment*vec3(.619,.756,.931),patina);
    } else if(vCraft>2.29){
      vec3 straw=texture2D(windMap,vUv*vec2(6.73,.23)).rgb-.5;
      float dry=texture2D(detailMap,vUv*vec2(2.51,.364)+.016*straw.rg).g-.28;
      float stalk=171.*vUv.x+straw.g*.793+dry*.329;
      float glint=sin(6.283*stalk)*(1.-smoothstep(.127,.619,fwidth(stalk)));
      pigment*=.934+straw.g*.757+.814*dry+.118*glint+.316*fibre-.163*wetness;
    } else if(vCraft>1.5) {
      float scale=texture2D(detailMap,vUv*2.53).g-.28;
      float glint=pow(max(0.,dot(reflect(-eye,n),sunlight)),13.);
      pigment*=.94+.52*scale+.39*fibre+.18*rim;
      ambience+=vec3(.081,.084,.094)+.29*glint;
    } else {
      vec3 wood=texture2D(silverMap,vUv*vec2(2.7,1.18)).rgb;
      pigment*=.683+.99*wood.g+.55*fibre;
    }
  #endif
  #ifdef CANVAS
    if(vUv.x< -1.){
      // Coarse jute, worn dye and low tide marks. Resolve warp and weft
      // only while individual threads cover a pixel.
      vec2 f=texture2D(windMap,vUv*.79).rg-.5;
      vec2 fibres=vUv+f*.019;
      vec2 cell=fibres*vec2(121.,97.);
      vec2 thread=sin(cell*6.283);
      float yarn=1.-smoothstep(.23,.59,max(fwidth(cell).x,fwidth(cell).y));
      float dust=texture2D(detailMap,vRest.xz*1.017+vRest.y).g-.271;
      float mould=smoothstep(.068,.26,f.g+.47*dust+.147-.367*vUv.y);
      float stripe=abs(abs(fibres.x+3.269)-.052);
      pigment*=1.061+.28*f.x+.95*dust+.147*yarn*(thread.x+thread.y+.52*thread.x*thread.y);
      pigment=mix(pigment,pigment*vec3(.719,.318,.291),(1.-smoothstep(.012,.021,stripe))*(.71+dust));
      pigment*=1.-.298*mould;
    }else{
    float weave=texture2D(detailMap,vUv*2.3).g;
    pigment*=.865+.52*weave+.071*sin(vUv.x*74.+vUv.y*8.);
    float hem=abs(fract(vUv.y*6.)-.5);
    pigment*=1.-.157*smoothstep(.468,.494,hem);
    }
    ambience+=vec3(.11,.098,.083);
  #endif
  #if defined(CRAFT) || defined(CANVAS)
    pigment=wornSurface(pigment,n);
  #endif
  // Below the meniscus the direct forest shadow map gives way to a
  // diffuse skylight field. The signed shore channel excludes dry valleys.
  float immersed=0.;
  #ifdef FLOOR
    bool inLake=vRoute.z<-.04;
  #elif defined(LAKESHORE)
    bool inLake=true;
  #else
    bool inLake=false;
  #endif
  if(inLake && vWorld.y<lakeY+.28){
    float line=lakeY+(section?0.:swellAt(vRest.z,time,length(windVector)));
    immersed=smoothstep(-.105,.14,line-vWorld.y);
  }
  float sunMask=immersed>=1. ? 0. : shadow(n);
  if(immersed>0.){
    float waterColumn=max(0.,lakeY-vWorld.y);
    float sky=.62*exp(-.101*waterColumn);
    sunMask=mix(sunMask,sky,immersed);
    ambience*=mix(vec3(1.),vec3(.89,1.,1.04),immersed);
  }
  #ifdef FLOOR
    float ruts=0.;
    pigment=groundCover(pigment,n,ruts);
    if(vRest.y>9.5) {
      float cliff=smoothstep(16.,27.,vRest.y+3.8*(1.-n.y));
      cliff=max(cliff,smoothstep(9.5,16.,vRest.y)*(1.-smoothstep(.62,.93,n.y)));
      vec3 strata=outcrop(n,1.);
      pigment=mix(pigment,strata,cliff);
    }
  #endif
  #ifdef DETAIL
    if (vUv.x < 0.) {
      // Blend three projections across ridges so the stone grain and the
      // melting snow line don't smear down steep faces or jump at an edge.
      vec3 q = vRest*.82;
      if(vUv.y==0. && distance(vRest.xz,cryptOrigin.xz)<32.){
        vec2 stoneUV=vec2(q.x+.72*q.z+.19*q.y,q.y+.82*q.z-.24*q.x);
        vec3 mottling=texture2D(windMap,stoneUV*.26).rgb-.5;
        q=q*.72+.082*mottling;
        pigment*=.995+.37*mottling.b;
        // Damp stone at the graveyard. Keep the pattern in world space
        // across the mortar and returns. Bronze, plants and flame stay dry.
        if(abs(vTint.r-vTint.b)<.098 && vTint.b>.19 && vTint.r<.87){
          vec3 chips=texture2D(windMap,stoneUV*1.89+mottling.xy*.213).rgb-.5;
          vec2 run=vec2(q.x+.67*q.z,q.y+.082*q.x);
          vec3 runs=texture2D(windMap,run*vec2(.963,.127)+chips.rb*.063).rgb-.5;
          float above=vRest.y-groundHeight(groundAt(vRest.xz));
          float wet=1.-smoothstep(-.133,.974,above+mottling.g*.67+chips.b*.21);
          float crust=mottling.b+chips.r*.519+runs.g*.492;
          float fissure=abs(fract(run.x*.753+run.y*.329+.256*mottling.g+.058*chips.g)-.5);
          float scar=(1.-smoothstep(.003,.027,fissure))*smoothstep(-.12,.13,runs.b);
          float patina=smoothstep(-.037,.18,crust+.189*mottling.r);
          float growth=.853*mottling.g+.388*chips.b+.32*runs.r+.24*wet+.265*max(n.y,0.);
          float moss=smoothstep(.174,.364,growth)*(.812+.386*chips.r);
          pigment*=1.-.243*wet-.19*patina-.46*scar;
          pigment=mix(pigment,pigment*vec3(.743,.692,.563),smoothstep(.029,.321,runs.r+.429*crust));
          pigment+=vec3(.094,.081,.064)*smoothstep(.083,.183,abs(chips.b)+.14*runs.b)*patina;
          vec3 lichen=mix(vec3(.138,.164,.102),vec3(.382,.413,.198),smoothstep(-.126,.218,crust+chips.g));
          pigment=mix(pigment,lichen*(.72+.39*max(n.y,0.)),.794*moss);
        }
      }
      vec3 grain = vec3(texture2D(detailMap,q.zy).g, texture2D(detailMap,q.xz).g, texture2D(detailMap,q.xy).g);
      detail = dot(grain, snowNormal*snowNormal);
      if(vUv.y< -8.5){
        pigment=oldSlates(pigment,vRest-farmOrigin);
      }else if(vUv.y< -7.5){
        pigment=oldLime(pigment,n,vRest-farmOrigin);
        detail=.314;
      }else if(vUv.y< -6.5){
        pigment=yardStone(pigment,n);
        detail=.314;
      }else if(vUv.y< -1.5){
         vec3 grit=texture2D(windMap,vRest.xz*.51).rgb-.5;
         pigment=vec3(.994,.954,.926)*dot(pigment,vec3(.299,.587,.114))*(.947+.217*grit.b);
      }
      if(vUv.y>0.) {
        // Broken patches of dry lichen linger on the upper faces. Carry the
        // dark peat up the foot of each rock, following the actual hillside.
        vec2 stains=texture2D(windMap,vRest.xz*.49+vRest.y*vec2(.21,-.34)).rg-.5;
        float above=vRest.y-groundHeight(groundAt(vRest.xz));
        float damp=1.-smoothstep(.0,.31,above+.18*stains.g+.34*(detail-.28));
        float fleck=smoothstep(.18,.35,stains.r+.27*stains.g+1.38*(detail-.28));
        float lichen=fleck*smoothstep(.23,.83,snowNormal.y);
        pigment*=1.+vUv.y*(.24*stains.g-.25*damp-.13*wetness);
        pigment+=vUv.y*lichen*vec3(.073,.064,.034);
      }
    } else if(vUv.y < -19.){
      pigment=tilledSoil(pigment,vUv.x);
      detail=.314;
    } else if(vUv.y < -14.5){
      // Rind uses the groove depth and height from the vegetable mesh.
      // Broken streaks follow the ribs, without ground grain or amber glow.
      vec2 q=(vRest.xz+vec2(.13,-.17)*vRest.y)*vec2(2.46,2.18);
      vec2 mottle=texture2D(windMap,q).gb-.5;
      float stripe=smoothstep(.025,.276,vUv.x+.139*mottle.r);
      float shoulder=smoothstep(.23,.96,-16.-vUv.y);
      pigment*=1.-.121*stripe+.116*mottle.g+.085*shoulder;
      detail=.314;
    } else if(vUv.y< -9.5){
      pigment=spoiledFood(pigment,vUv.x,vUv.y< -10.5);
      detail=.314;
    } else {
      detail = texture2D(detailMap,vWorld.xz*.82+vWorld.y*vec2(.49,.67)).g;
    }
    // Cap, gills and stem lose their warm bounce together as the host wood decays.
    bool fungus = vUv.x >= 0. && abs(vUv.y + 4.) < .01;
    bool amber = vUv.x >= 0. && vUv.y >= 0. && pigment.r > 1.14*pigment.b && pigment.r > pigment.g;
    float warmth = fungus ? vUv.x : (amber ? 1. : 0.);
    pigment *= mix(.57 + 1.37*detail, .83 + .69*detail, warmth);
    if(vUv.x < -1.001){
      float above=vRest.y-groundHeight(groundAt(vRest.xz));
      float contact=.61+.39*smoothstep(-.035,.23,above);
      pigment=mix(pigment,outcrop(n,contact),-1.-vUv.x);
    }
    if(warmth > 0.) {
      pigment *= mix(vec3(1.),vec3(1.14,.94,.81),warmth);
      ambience += vec3(.27,.11,.04)*smoothstep(.12,.82,pigment.r)*warmth;
    }
  #endif
  #ifdef GRASS
    #ifdef LAKESHORE
    if(vUv.y>=4.){
      float across=abs(vUv.x);
      float fleck=texture2D(windMap,vRest.xz*2.71+vRest.y*.67).b-.5;
      float vein=1.-smoothstep(.018,.108+fwidth(across),across);
      float line=sin(23.*across+vUv.y*6.+fleck)*(1.-smoothstep(.02,.28,fwidth(across)));
      pigment*=.942+.051*line+.62*fleck+.14*vein;
      pigment+=vec3(.108,.094,.024)*(vein+.63*smoothstep(.8,1.,across));
    }
    #endif
    if(vUv.y < -14.5){
      // Veins fan out from the raised midrib. Sample the rest pose so
      // the mottling stays on the leaf as the wind lifts its edges.
      vec2 f=texture2D(windMap,3.73*vRest.xz+vRest.y*.97).rg-.5;
      float side=abs(vUv.x), t=-16.-vUv.y;
      float phase=t*4.18-side*(1.26-.53*side)+.194*f.g+.13*vUv.x;
      float vein=(1.-smoothstep(.012,.104,abs(fract(phase)-.5)))*(1.-side);
      float close=1.-smoothstep(1.8,6.2,distance(vRest,cameraPosition));
      float dry=smoothstep(.72,1.14,side+.63*f.r);
      pigment*=1.+.27*f.g+.23*f.r;
      pigment=mix(pigment,pigment*vec3(1.47,.96,.62),dry*.68);
      pigment+=vec3(.134,.127,.051)*close*(vein+.72*(1.-smoothstep(.01,.063,side)));
    }
  #endif
  #ifdef FOLIAGE
    // Translucent needles transmit less light than the sun-facing branches.
    float facing = dot(n,sunlight);
    lambert = .38 + .46*max(0.,facing) + .16*max(0.,-facing);
    ambience = vec3(.46,.57,.63) * (.82 + .32*up);
    rim *= .24;
  #endif
  #ifdef TRUNK
    float silver = dot(pigment,vec3(.27,.57,.16));
    pigment = mix(pigment, vec3(silver)*vec3(1.,1.07,1.11),.31);
    float aboveGround = vWorld.y-groundHeight(groundAt(vWorld.xz));
    pigment *= .68+.32*smoothstep(-.17,1.42,aboveGround);
    float moss = .5+.5*sin(4.*vWorld.x+2.1*vWorld.y+3.*vWorld.z);
    pigment *= mix(vec3(1.),vec3(.70,.88,.52),moss*(1.-smoothstep(.2,3.0,aboveGround)));
  #endif
  if (section) {
    ambience *= 1.18;
    ambience += vec3(.12,.14,.16)*max(0.,dot(n,normalize(vec3(.44,.54,.68))));
  }
  vec3 nightFill = mix(vec3(.29,.47,.71),vec3(.7,.28,.39),blood);
  vec3 warm = mix(vec3(1.05,.58,.39),vec3(1.07,.80,.63),smoothstep(-.75,.75,sunDir.x));
  vec3 fill = mix(mix(nightFill,vec3(1.),daylight),warm,twilight*.83);
  fill *= mix(vec3(1.), vec3(.78,.90,1.01),cloudCover);
  fill *= 1.-wetness*mix(.05,.17,daylight);
  fill += .09*cloudCover*(1.-daylight)*nightFill;
  vec3 moonLight = mix(vec3(.44,.68,1.),vec3(1.36,.24,.14),blood);
  vec3 direct = mix(moonLight,vec3(1.13,1.02,.77),daylight);
  direct = mix(direct,vec3(1.61,.76,.28),twilight);
  float key = mix(.78,1.,daylight)*beam*(1.-.42*decay);
  #ifdef FLAGSTONE
    key*=.79;
  #endif
  if(section) fill += .14*(1.-daylight);
  vec3 diffuse = ambience*fill + sunMask * (.12+.94*lambert)*direct*key;
  float stormLight=.25+.97*max(0.,dot(n,strikeDir))+.19*up;
  diffuse+=vec3(.68,.81,1.)*stormLight*flash;
  vec3 c = pigment * diffuse + vec3(.051,.083,.108)*rim*(.24+sunMask*beam)*fill;
  #ifdef TRACKS
    if(groundSnow<=.16 && snowNormal.y>.58){
      vec2 dent=bootPrint(vRest.xz);
      c*=1.-.58*dent.x;
      c+=fill*vec3(.066,.098,.129)*(dent.y*.47+dent.x*(.12+.76*rim));
    }
  #endif
  #ifdef FLAGSTONE
    c+=fill*wetness*(.026+.12*rim)*up;
  #endif
  #ifdef FLOOR
    if((wetness>.001 || pooling>.001) && (vRoute.z>=0. || vRest.y>lakeY+.02)){
      // Rough moss breaks up the sky reflection, with more sheen on shallow slopes.
      vec3 grain=texture2D(albedo,vUv*1.73).rgb;
      float film=smoothstep(.095,.40,grain.g+.08*sin(vWorld.z*1.64))*smoothstep(.90,.99,n.y);
      float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      float glint=pow(max(0.,dot(reflect(-eye,n),sunlight)),14.);
      vec3 reflection=mix(moonLight*.6,vec3(.62,.77,.84),daylight);
      c+=reflection*wetness*film*(.034+.18*fresnel+.14*glint);
      c=standingWater(c,eye,reflection,grain,ruts);
    }
  #else
    c+=wetness*vec3(.065,.092,.118)*fill*rim*up;
  #endif
  vec3 delta=camp-vWorld;
  float range=dot(delta,delta);
  bool frozen=max(groundSnow,branchSnow)>.001;
  #ifdef FLOOR
    frozen=frozen&&(vRoute.z>=0.||vRest.y>lakeY-.01);
  #endif
  if(frozen && immersed<.35 && !underRoof(vWorld+vec3(0.,.053,0.))){
    vec3 snowy=settledSnow(c,snowNormal,fill,direct,key,sunMask,detail);
    c=mix(c,snowy,mix(1.,smoothstep(.38,1.92,range+.43*rainfall),smoothstep(0.,.56,heat)));
  }
  if(range<60.) {
    vec3 hearth=delta+vec3(.0,.62,.0);
    vec3 amber=lamp-vWorld;
    float fireLight=heat*(.31+.83*max(.0,dot(n,normalize(hearth))))/(1.+dot(hearth,hearth)*.56);
    float lamplight=(1.-daylight)*(.4+.74*max(.0,dot(n,normalize(amber))))/(1.+dot(amber,amber)*3.7);
    vec3 warmLight=(1.-smoothstep(36.,60.,range))*(fireLight*2.69+lamplight*1.65)*vec3(1.,.455,.124);
    c+=warmLight*(.091+pigment)*(.99-.45*daylight);
    #ifdef CRAFT
      if(vCraft>2.5) c+=vec3(.96,.24*ember,.025)*ember;
      if(vTint.r>1.5) c=mix(vec3(1.,.796,.347),vec3(.63,.453,.233)*diffuse,daylight);
    #endif
  }
  #if defined(CRAFT) || defined(DETAIL) || defined(FLOOR) || defined(CANVAS)
    vec3 home=vWorld-farmOrigin;
    if(abs(home.z+1.)<12. && abs(home.x-7.5)<14.5){
      float dusk=duskLights(daylight);
      bool loft=home.y>3.405 && home.x<=4.;
      vec2 mainEdge=(loft?vec2(4.25,5.96):vec2(3.895,5.475))-abs(home.xz-(loft?vec2(-.25,1.92):vec2(-.255,1.975)));
      vec2 wingEdge=vec2(2.68,3.55)-abs(home.xz-vec2(6.32,.05));
      float edge=max(min(mainEdge.x,mainEdge.y),min(wingEdge.x,wingEdge.y));
      bool inside=edge>-.01;
      bool cellar=abs(home.x-4.72)<4.07 && abs(home.z)<3.57 && home.y<-.137;
      // Old limewash flakes away above the damp stone footing, timber
      // bleaches at the corners, soot settles above the firebox.
      if(abs(home.x-2.25)<7.95 && abs(home.z-1.94)<7.13){
        vec2 q=vec2(home.x+home.z*.78,home.y+.33*home.x*abs(n.y));
        vec3 blotches=texture2D(windMap,q*.316).rgb-.5;
        vec3 scuff=texture2D(windMap,q*1.62+.12*blotches.xy).rgb-.5;
        float water=1.-smoothstep(.084,1.026,home.y+.373*blotches.g);
        float stain=smoothstep(.002,.279,blotches.g+.59*scuff.r+.413*water);
        float dust=smoothstep(-.156,.183,blotches.r+.41*scuff.g);
        float soot=1.-smoothstep(.31,1.326,length(home.xz-vec2(2.235,4.94)));
        c=mix(c,vec3(1.024,.956,.852)*dot(c,vec3(.284,.597,.119)),.263+.316*dust);
        float boards=1.-smoothstep(.016,.16,abs(home.y-(loft?3.51:0.)));
        c*=1.-(.209*stain+.124*water)*(1.-.71*boards)-.341*soot;
        if(cellar){
          vec3 d=farmLights[5]-vWorld;
          float intensity=(.531+.76*max(0.,dot(n,normalize(d))))/(1.+.458*dot(d,d));
          c=pigment*(vec3(.296,.341,.409)*(.869-.296*stain)+vec3(1.604,.936,.373)*intensity);
          if(vTint.r>1.54)c=vTint*.898;
        }
      }
      vec3 shed=vWorld-barnOrigin;
      shed.xz=vec2(-shed.z,shed.x);
      if(abs(shed.x)<3.1 && abs(shed.z)<2.62 && shed.y<3.08){
        float perimeter=min(3.-abs(shed.x),2.5-abs(shed.z));
        float contact=1.-smoothstep(-.06,.746,min(perimeter,shed.y));
        vec2 pile=max(abs(shed.xz-vec2(2.,-1.039))-vec2(.413,.57),0.);
        float buried=1.-smoothstep(.193,.562,length(pile));
        float shards=texture2D(windMap,shed.xz*.48+shed.y*.17).b;
        c*=1.-.247*contact-.372*buried*(1.-smoothstep(.014,.217,shed.y))-.19*shards;
        c*=vec3(.937,.918,.88);
      }
      #ifdef CRAFT
        if(vCraft>1.24 && vCraft<1.49)
          c+=vec3(.489,.094,.019)*ember*(.186+.751*dusk)*(.914+.084*sin(time*1.23));
      #endif
      if(inside && home.y>-.1 && home.y<9.61-abs(home.x+.25)*.645) {
        // Soft contact shade on plaster and at the base of the furniture.
        float floorDistance=loft?abs(home.y-3.51):home.y;
        c*=.79+.21*smoothstep(.0,.44,min(abs(edge),floorDistance));
        // Indirect skylight from the casements fades in the corners.
        float bounce=1.-smoothstep(1.65,4.5,length((home.xz-vec2(.64,1.83))*vec2(.714,.613)));
        float grate=1.-smoothstep(.36,1.,length(home.xyz-vec3(1.88,.48,4.94)));
        c+=pigment*daylight*(.59+.41*max(n.y,0.))*(.091*bounce+.137*grate)*vec3(.935,.955,1.);
        if(loft && floorDistance<.15){
          vec2 bed=abs(home.xz-vec2(-2.24,5.99))-vec2(1.149,.543);
          vec2 chest=abs(home.xz-vec2(3.2,6.95))-vec2(.31,.516);
          vec2 desk=abs(home.xz-vec2(-3.57,-2.46))-vec2(.311,.646);
          float shade=min(length(max(bed,0.)),min(length(max(chest,0.)),length(max(desk,0.))));
          c*=1.-.49*(1.-smoothstep(0.,.441,shade))*(1.-smoothstep(.04,.15,floorDistance));
        }else if(!loft && floorDistance<.15){
          vec2 table=abs(home.xz-vec2(-2.23,1.37))-vec2(.939,.42);
          vec2 bench=abs(home.xz-vec2(-2.34,2.37))-vec2(.73,.196);
          vec2 worktop=abs(home.xz-vec2(6.36,2.896))-vec2(1.36,.309);
          float shade=min(length(max(table,0.)),length(max(worktop,0.)));
          float seat=length(max(bench,0.));
          float contact=max(.318*(1.-smoothstep(0.,.594,shade)),.429*(1.-smoothstep(0.,.261,seat)));
          c*=1.-contact*(1.-smoothstep(.026,.15,floorDistance));
        }
      }
      if(!cellar&&dusk>.001){
        vec3 glow=vec3(0.);
        for(int i=0;i<8;i++){
          if(i==5 || (loft && i!=6 && i!=3 && i!=7)||(!loft && i==6))continue;
          if(i==3 ? abs(shed.x)>3.2 : abs(home.x-1.95)>7.49)continue;
          vec3 d=farmLights[i]-vWorld;
          float d2=dot(d,d);
          float visible=1.;
          if(i==3) {
            if(shed.z>2.55 || (shed.z< -2.54 && abs(shed.x)>1.62))visible=0.;
          }else if(i==6){
            if(!inside || home.z<3.04)continue;
          }else if(i==7){
            if(!inside || home.z>3.04 || home.y<3.32)continue;
          }else if(i==0){
            if(inside && abs(home.x)>.98)visible=.06;
          }else if(!inside){
            // Only the doorway and the casements pass interior light.
            if(home.z> -3.5 || abs(home.x)>.99)visible=0.;
            if(abs(home.y-(loft?5.14:1.63))<.66){
              if(home.z< -3.47 && (abs(home.x+(loft?2.064:2.53))<.66 || abs(home.x-(loft?1.444:7.88))<.61))visible=.41;
              if(home.z>7.39 && (abs(home.x+(loft?.614:.224))<.7 || (loft && abs(home.x-1.782)<.53)))visible=.41;
              if(home.x< -4.13 && (abs(home.z+1.31)<.69 || abs(home.z-2.19)<.76))visible=.41;
            }
          }
          float falloff=i==4 ? 6. : (i==2 ? 3.9 : (i==6 ? 3.45 : (i==7 ? 1.32 : .94)));
          float gain=i==6 ? .917 : (i==7 ? 1.04 : (i==1 ? 1.03 : (i==2 ? .39 : 1.31)));
          float flame=.96+.026*sin(time*4.1+float(i))+.015*cos(time*6.4);
          float incidence=.39+.69*max(0.,dot(n,normalize(d)));
          glow+=vec3(1.,i==2?.33:.552,i==2?.083:.183)*gain*visible*flame*incidence*(1.-smoothstep(10.,27.,d2))/(1.+falloff*d2);
        }
        c+=dusk*glow*(.132+pigment);
      }
      if(!cellar&&vTint.r>1.54)c=mix(vec3(.29,.177,.049)*diffuse,vTint*(.93+.054*sin(5.31*time+vWorld.x)),dusk);
    }
    vec3 gate=vWorld-cryptOrigin;
    if(abs(gate.x)<17.&&abs(gate.z)<17.){
      float grove=(1.-smoothstep(10.,17.,length(gate.xz)));
      c*=mix(vec3(1.),vec3(.791,.847,.968),grove);
      vec3 lantern=vec3(2.369*sign(gate.x),1.913,1.216)-gate;
      float d2=dot(lantern,lantern);
      float flicker=.918+.051*sin(time*3.1)+.031*sin(time*6.39+sign(gate.x));
      if(d2<12.){
        float light=(.31+.89*max(0.,dot(n,normalize(lantern))))/(1.+2.2*d2);
        c+=vec3(1.,.491,.113)*flicker*(.174+pigment)*light*(1.21-.59*daylight)*(1.-smoothstep(6.,12.,d2));
      }
      if(vTint.g>1.5)c=vec3(.26,1.186,.978)*flicker;
      if(vTint.r>1.5)c=vTint*flicker;
    }
  #endif
  c += mix(vec3(.006,.014,.031),vec3(.026,.005,.012),blood);
  #ifdef FLOOR
    c=threshold(c);
  #elif defined(CAVE)
    if(vUv.x<0. && vUv.x>-.999)c=mix(cavernLight(),c,smoothstep(.0,.95,-vUv.x));
  #endif
  #if defined(FLOOR) || defined(CRAFT) || defined(FLAGSTONE) || defined(DETAIL) || defined(CAVE)
    c*=footShade();
  #endif
  #ifdef MOVABLE
    // Grazing edges catch the light. Keep the wood grain and metal legible in shadow.
    float edgeLight=pow(1.-clamp(abs(dot(n,eye)),0.,1.),2.);
    c+=vec3(1.,.69,.29)*propFocus*(.072+.29*edgeLight+.058*vTint.r);
  #endif
  gl_FragColor = vec4(c,1.);
}
`,y=`// Signed distances to the two centrelines and local pine dieback.
varying vec4 vRoute;
varying float vTrail;
uniform float forkX;

vec3 groundCover(vec3 base, inout vec3 normal, out float ruts) {
  ruts=0.;
  if(vRoute.z<0.){
    vec2 p=vRest.xz;
    vec3 grain=texture2D(windMap,p*.53).rgb-.5;
    vec3 shelf=texture2D(windMap,p*.105).gbr-.5;
    float grit=texture2D(detailMap,p*1.51).g-.28;
    float waterline=vRest.y-lakeY;
    float wind=length(windVector);
    float line=section?0.:swellAt(p.y,time,wind);
    // A short memory of the last breaking wave leaves a dark strip on
    // the receding bank. Earlier crests dry out progressively.
    float high=line;
    if(!section && waterline>-.12 && waterline<.6){
      for(int i=1;i<=4;i++){
        float ago=float(i)*.62;
        high=max(high,swellAt(p.y,time-ago,wind)-ago*.018);
      }
    }
    float wet=1.-smoothstep(.0,.26,waterline-high+.13*grain.g+.08*shelf.r);
    float film=1.-smoothstep(.0,.116,abs(waterline-high+.027*grain.r));
    float band=.5+.5*sin(p.x*7.+p.y*2.3+4.5*shelf.b+grain.r);
    vec3 sand=mix(vec3(.497,.417,.313),vec3(.322,.302,.245),wet);
    sand=mix(sand,vec3(.255,.286,.225),smoothstep(.2,2.,-waterline)*.87);
    sand=mix(sand,vec3(.26,.244,.207),1.-smoothstep(.78,.95,normal.y));
    if(waterline<-.23){
      // Patchy silt below the shelf, with scoured sand between the roots.
      float depth=smoothstep(3.8,8.5,-waterline+.58*shelf.r);
      float silt=smoothstep(-.19,.36,shelf.b+.41*grain.g+.29*grit);
      vec3 mud=mix(vec3(.263,.236,.156),vec3(.183,.233,.211),depth);
      sand=mix(mix(sand,vec3(.421,.374,.283),.38),mud,silt*.62);
      float contact=clamp(dot(vTint,vec3(.28,.52,.20)),.39,1.);
      sand*=mix(1.,contact,smoothstep(.23,.86,-waterline)*.78);
    }
    sand*=1.-.18*film;
    sand*=.97+.61*grit+.21*grain.r+.44*shelf.g+.065*band;
    return mix(base,sand,smoothstep(.01,.98,-vRoute.z+.36*grain.r+.26*shelf.g));
  }
  float mainRoad=abs(vRoute.x);
  base=tilledSoil(base,0.);
  float spur=length(vec2(min(vRest.x-forkX,0.),vRoute.y))*1.18;
  float distanceToRoad=min(mainRoad,spur);
  float campRadius=distance(vRest.xz,camp.xz);
  vec2 grave=vRest.xz-cryptOrigin.xz+vec2(0.,4.65);
  float edgeOfYard=max(abs(grave.x)-19.,abs(grave.y)-16.47);
  if(edgeOfYard>2.4 && distanceToRoad>3.45 && vRoute.z<=.001 && campRadius>7.6 && vTrail<=0.) return base;
  vec2 p=vRest.xz;
  vec4 rough=texture2D(windMap,p/6.8)-.5;
  vec4 speck=texture2D(windMap,p/1.35)-.5;

  float fleck=texture2D(detailMap,p*1.21).g-.28;
  float ao=clamp(dot(vTint,vec3(.22,.36,.30)),.18,1.);
  if(vRoute.z>.0) {
    float value=dot(base,vec3(.23,.56,.21));
    float stain=smoothstep(-.31,.32,rough.g+.54*speck.r);
    vec3 peat=mix(vec3(.67,.71,.76),vec3(1.28,1.09,.91),stain)*value;
    float line=abs(rough.b+.22*speck.r+.072*fleck);
    peat*=1.-.38*(1.-smoothstep(.005,.042,line))*smoothstep(-.24,.1,rough.g);
    base=mix(base,peat,.88*vRoute.z);
  }
  vec3 dirt=mix(vec3(.294,.218,.165),vec3(.457,.383,.278),.58+.76*rough.g);
  dirt*=ao*(.92+.5*rough.b+.49*speck.g+1.17*fleck);
  if(campRadius<7.6) {
    float bare=1.-smoothstep(3.25,6.67,campRadius+1.41*rough.r+.72*speck.r);
    float ash=1.-smoothstep(.6,1.29,campRadius+.36*rough.r+.16*speck.r);
    base=mix(base,dirt*(1.-ash*.74),bare);
  }
  if(vTrail>.0){
    float track=smoothstep(.48,.84,vTrail+.127*rough.r+.062*speck.g+.16*fleck);
    base=mix(base,dirt*(.94+.37*speck.b),track*.92);
  }
  if(edgeOfYard<2.4) {
    vec3 litter=texture2D(albedo,vec2(p.y,-p.x)*.564+.027*speck.xy).rgb;
    float mottle=rough.g+.624*speck.r+.22*rough.b+.243*fleck;
    float clay=smoothstep(-.31,.27,mottle);
    vec3 mud=mix(vec3(.137,.132,.144),vec3(.35,.262,.201),clay);
    vec3 dead=mix(vec3(.183,.207,.127),vec3(.401,.312,.179),smoothstep(-.17,.28,speck.g+.62*rough.r));
    vec3 field=mix(mud,dead,smoothstep(-.097,.208,rough.r+.49*speck.g-.21*mottle));
    field=mix(field,vec3(.33,.298,.246),smoothstep(.31,.78,vTrail+.11*rough.b));
    field*=ao*(.53+.68*litter.g+.79*fleck+.36*speck.b+.16*rough.b);
    field+=litter*ao*vec3(.311,.283,.276);
    base=mix(base,field,1.-smoothstep(-1.67,2.26,edgeOfYard+1.67*rough.r+.67*speck.b));
  }
  if(distanceToRoad>3.45)return base;
  float branch=smoothstep(-1.2,1.2,mainRoad-spur);
  float margin=distanceToRoad+.51*rough.r+.23*speck.r+.34*fleck;
  float clearing=1.-smoothstep(1.72,2.72,margin);
  // Nearby stones are a streamed, bevelled mesh. At a distance only
  // the broad variation in paving density is needed under the mist.
  float band=.51+.18*sin(.54*p.x+.39*p.y)+.21*sin(.17*p.y-.33*p.x);
  float wear=.16+.185*branch+.27*vRoute.z+.72*max(0.,margin-1.3);
  float paving=smoothstep(wear-.235,wear+.235,band+.13*rough.r);
  float distant=smoothstep(12.,23.,distance(cameraPosition,vWorld));
  float track=abs(distanceToRoad-.795-.08*sin(p.x*.78+p.y*.69)+.074*rough.b+.028*speck.r);
  // Only broken, sunken sections retain a cart imprint. The two wheels
  // cross the same hollow but encounter different patches of firm soil.
  float hollow=smoothstep(.014,.145,vRoute.w+.052*rough.g);
  float soft=hollow*(1.-paving);
  float rut=(1.-smoothstep(.049,.176,track))*soft*(.83+.38*rough.r);
  float ridge=(1.-smoothstep(.012,.062,abs(track-.17)))*soft;
  vec3 earth=dirt*(1.-.41*paving*(1.-distant)-.57*rut+.27*ridge);
  vec3 road=mix(earth,vec3(.337,.338,.323)*(.94+.65*fleck+.23*rough.r)*ao,distant*paving);
  // Centimetre-scale grooves are narrower than a terrain cell. Fill local
  // depressions as rain accumulates; leave ridges and steep grades dry.
  float pool=smoothstep(-.17,.21,rough.g+.41*speck.b+.19*(1.-paving));
  ruts=.044*pool*(rut+.48*hollow*(1.-paving)*smoothstep(.07,.36,rough.b))*clearing*smoothstep(.94,.992,normal.y);
  return mix(base,road,clearing);
}
`,b=`#define TOMBLIGHTS CRYPT_COUNT
uniform vec4 cryptLights[TOMBLIGHTS];
uniform sampler2D imageMap;
uniform sampler2D portraitMap;
uniform highp sampler2D portraitDepth;
uniform float portraitMix;
uniform highp sampler3D vaporMap;
uniform float strikeSeed;
uniform vec3 mouth;
uniform highp sampler2D eyeDepth;
uniform sampler2D lightDepth;
uniform mat4 invViewProjection;
uniform mat4 sunVP;
uniform vec3 sunlight;
uniform float decay;
uniform float beam;
uniform float mistStrength;
uniform float snowfall;
uniform vec3 eye;
uniform vec2 elevationBounds;
uniform bool section;
uniform float underwater, lakeY;
uniform vec2 resolution;
uniform float downpour, gust;
varying vec2 vUv;

// SKY

vec3 discharge(vec2 p);
// The overview uses a compressed arc so the horizon and sky fit around the miniature.
vec3 backdrop(vec2 uv){
  float aspect=resolution.x/resolution.y;
  vec2 p=uv*vec2(aspect,1.);
  float glow=exp(-2.7*dot(p,p));
  vec3 day=mix(vec3(.035,.053,.077),vec3(.175,.247,.283),glow);
  day+=smoothstep(.04,1.,vUv.y)*vec3(.028,.054,.067);
  vec3 night=nightSky(max(0.,vUv.y))*.83+vec3(.05,.09,.15)*glow;
  night+=stars(p*92.)*smoothstep(.27,.91,vUv.y)*.66;
  float nightArc=clamp(moonDir.y/.8,0.,1.);
  float size=min(1.,aspect);
  vec2 moonPos=vec2(-.25+.20*moonDir.x,.045+.34*nightArc);
  vec2 offset=(uv-moonPos)*vec2(aspect,1.)/size;
  float visible=smoothstep(.0,.3,nightArc);
  night=satellite(night,offset/.050,moonColor(),visible,blood);
  night=satellite(night,(offset-vec2(.101,.042))/.021,childColor(),visible,0.);
  vec2 sunOff=(uv-vec2(.33*sunDir.x,.06+.45*sunDir.y))*vec2(aspect,1.)/size;
  float radius=length(sunOff);
  float cloud=fbm(p*vec2(3.,12.)-windTravel*.012);
  vec3 sunset=vec3(.115,.083,.159)+warmSky()*(.72+cloud*.64)*exp(-radius*3.6);
  vec3 c=mix(mix(night,day,daylight),sunset,twilight);
  vec3 tint=mix(vec3(1.,.95,.79),vec3(1.,.75,.34),twilight);
  c+=tint*((.35+.31*twilight)*exp(-radius*15.)+1.-smoothstep(.046,.048,radius))*smoothstep(-.12,.065,sunDir.y);
  c=cloudySky(c,cloud,vUv.y);
  c+=flash*vec3(.62,.79,1.)*(.22+.47*cloud);
  if(flash>.01)c+=discharge(vec2((uv.x-strikeDir.x*.4)*aspect,.95*uv.y+.08));
  return c*smoothstep(-.23,.48,vUv.y);
}

// A fork follows a fixed azimuth in the storm, behind the canopy. The
// discharge lasts less than the diffuse light travelling through the clouds.
float channel(float y, float seed){
  vec2 p=vec2(y,seed);
  return .17*(noise(p*5.)-.5)+.070*(noise(p*17.)-.5)
       + .034*(noise(p*50.)-.5)+.012*(noise(p*164.)-.5);
}
vec3 discharge(vec2 p){
  float y=p.y;
  float x=p.x-.083*(y-.4);
  float line=abs(x-channel(y,strikeSeed));
  float forkY=.48+.12*fract(strikeSeed);
  float limb=x-channel(forkY,strikeSeed)+.55*(forkY-y);
  float fork=abs(limb-.56*(channel(y,strikeSeed+7.)-channel(forkY,strikeSeed+7.)));
  float width=.0016+.0016*y;
  float branch=(1.-smoothstep(forkY-.012,forkY,y))*smoothstep(forkY-.26,forkY-.1,y);
  float core=1.-smoothstep(width*.3,width,line)+branch*.71*(1.-smoothstep(.0003,.0018,fork));
  float halo=exp(-line*43.)+.55*branch*exp(-fork*86.);
  float edge=smoothstep(.025,.18,y)*(1.-smoothstep(.67,.86,y));
  return vec3(.76,.87,1.)*edge*(1.65*core+.53*halo)*flash*smoothstep(.015,.27,flash);
}

// A world-space field at two different speeds. A finer layer curls and
// lifts the larger lobes, leaving gaps between banks as they drift past.
vec2 cloudSample(vec3 p){
  vec3 drift=vec3(windTravel.x,.0,windTravel.y);
  vec3 scale=vec3(.042,.103,.043);
  vec3 uv=(p-drift)*scale;
  float curl=texture(vaporMap,uv.zxy*3.27+vec3(.0,.0,-.014)*time).r-.5;
  uv+=vec3(.12,.17,-.10)*curl;
  float cloud=texture(vaporMap,uv).r;
  float altitude=p.y-.48*sin(time*.36+p.x*.51+p.z*.62)-curl*1.75;
  float low=1.-smoothstep(.58,5.4,altitude);
  float wisps=smoothstep(.43,.645,cloud+.60*curl);
  // Sample toward the light to shade the underside of each moving lobe.
  float facing=texture(vaporMap,uv+scale*(sunlight+vec3(0.,.42,0.))*.93).r;
  float shade=.73+.27*smoothstep(-.18,.15,cloud-facing)+.15*(1.-low);
  return vec2(mistStrength*(.19+.54*mistStrength)*low*wisps*wisps,shade);
}

// Suspended spray hugs the *actual* floor. Its source is the fraction of
// falling water reaching this patch, independent of stored water or fog.
float impactSpray(vec3 p,float altitude,vec4 terrain){
  if(rainfall<.015 || altitude>1.04)return 0.;
  float above=max(0.,altitude-max(0.,waterDepth(terrain)));
  if(above>.65+.3*downpour)return 0.;
  vec3 drift=p*vec3(.24,.85,.24)-vec3(windTravel.x*.31,time*.32,windTravel.y*.31);
  float churning=texture(vaporMap,drift).r;
  float band=rainBand(parcelAt(p.xz));
  float strength=rainfall*rainfall*exposureAt(p.xz-windVector*above*(1.+gust))*(.55+.90*band);
  float scale=.035+(.052+.12*churning)*rainfall+.054*downpour+.082*gust*churning;
  return strength*(1.76+.61*downpour)*exp(-above/scale)*(.33+1.27*churning)
         *(1.-smoothstep(.42,.65+.3*downpour,above));
}

vec3 haze(vec3 color,vec3 ray,float distanceToEye,float jitter) {
  float nearDist=0., farDist=min(68.,distanceToEye);
  if(section){
    // In the overview only march through the visible portion of the plot.
    vec3 safeRay=mix(vec3(-1.),vec3(1.),step(vec3(0.),ray))*max(abs(ray),vec3(1.e-6));
    vec3 a=(vec3(-worldHalf,elevationBounds.x-1.,-worldHalf)-eye)/safeRay;
    vec3 b=(vec3(worldHalf, elevationBounds.y+12., worldHalf)-eye)/safeRay;
    vec3 lo=min(a,b), hi=max(a,b);
    nearDist=max(0.,max(lo.x,max(lo.y,lo.z)));
    farDist=min(distanceToEye,min(hi.x,min(hi.y,hi.z)));
    if(nearDist>=farDist)return color;
  }
  // Stop at the first opaque surface. At short range a fixed 28 samples
  // oversamples doorways, tree trunks and the ground at the player's feet.
  // Use a fractional last step so that the total path length stays exact.
  float span=farDist-nearDist;
  float steps=section?28.:min(28.,5.+.52*span);
  float ds=span/steps;
  // Farm and crypt are farther apart than two full march lengths.
  // Reject points outside the roofs' broad bounds before testing pitches,
  // eaves and stair clearances. The camera may see in through a doorway.
  bool farm=distance(eye.xz,farmOrigin.xz)<92.;
  vec2 roofCenter=farm?farmOrigin.xz+vec2(.6,-.75):cryptOrigin.xz+vec2(.65,-15.);
  vec2 roofRadius=farm?vec2(20.4,9.55):vec2(14.8,15.6);
  bool roofs=!section && all(lessThan(abs(eye.xz-roofCenter),roofRadius+farDist));
  bool cave=!section && distance(eye.xz,mouth.xz)<farDist+9.;
  vec3 origin=eye+ray*nearDist;
  vec3 start=(sunVP*vec4(origin,1.)).xyz*.5+.5;
  vec3 dUV=(sunVP*vec4(ray*ds,0.)).xyz*.5;
  float through=1., scatter=0., lowHaze=0., banks=0., bankLight=0., spray=0.;
  for(int i=0;i<28;++i){
    float portion=min(1.,steps-float(i));
    if(portion<=0.)break;
    float k=float(i)+jitter*portion;
    vec3 p=origin+ray*(k*ds);
    vec4 terrain=groundAt(p.xz);
    float altitude=p.y-groundHeight(terrain);
    // A ray looking out through the portal still accumulates the full
    // outdoor fog and spray after it leaves the roof's shadow.
    if(!section && altitude<-.1)continue;
    vec3 q=start+dUV*k;
    float lit=.38;
    if(min(q.x,q.y)>0. && max(q.x,q.y)<1.)lit=step(q.z-.0002,texture2D(lightDepth,q.xy).r);
    float vapor=(1.-smoothstep(.0,3.4,altitude))*(.55+.45*sin(dot(p.xz-windTravel,vec2(.46,.27))));
    float base=(.024+.031*vapor+.012*blood*vapor)*(1.-.66*smoothstep(4.,19.,altitude));
    float depth=smoothstep(.65,3.55,nearDist+k*ds);
    base+=decay*depth*(.005+.046*vapor*vapor);
    vec2 cloud=mistStrength>.001 && altitude<7. ? cloudSample(vec3(p.x,altitude,p.z)) : vec2(0.);
    float bank=cloud.x*depth;
    float droplets=impactSpray(p,altitude,terrain);
    base+=(.018*mistStrength+.013*rainfall)*depth;
    if(snowfall>.001 && !section){
      float flurry=smoothstep(.16,.86,parcelAt(p.xz+p.y*vec2(.27,-.19)).b);
      base+=depth*snowfall*(.009+.046*snowfall*flurry*(.65+gust));
    }
    // Bands of fine airborne spray briefly swallow the more distant pines.
    // Shear the noise in the rain direction and carry it through the plot.
    if(downpour>.001 && !section){
      float height=max(0.,altitude);
      vec2 intercept=p.xz-rainLean*height;
      float curtain=rainBand(rainParcel(intercept,height));
      base+=depth*(.012*downpour+(.080*downpour+.044*gust)*curtain*curtain);
    }
    if(section){
      float border=1.-smoothstep(worldHalf-12.,worldHalf,max(abs(p.x),abs(p.z)));
      base=0.;
      bank*=.63*border;
      droplets*=.38*border;
    }
    // The cliff overhang also shelters a short strip outside the lip.
    if(cave && abs(p.x-mouth.x)<6. && abs(p.z-mouth.z)<6. && p.y-mouth.y<7.8) {
      float cover=smoothstep(-6.,.0,mouth.x-p.x)*(1.-smoothstep(4.,6.,abs(p.z-mouth.z)));
      base*=1.-.84*cover;
      bank*=1.-cover;
      droplets*=1.-cover;
    }
    if(roofs && all(lessThan(abs(p.xz-roofCenter),roofRadius)) && underRoof(p)){
      base*=.11;
      bank=0.;
      droplets=0.;
    }
    float density=base+bank+droplets;
    float absorbed=1.-exp(-density*ds*portion);
    float w=through*absorbed/max(.00001,density);
    scatter+=w*lit*(base+.35*bank);
    lowHaze+=w*vapor*base;
    banks+=w*bank;
    bankLight+=w*bank*(cloud.y+.085*lit);
    spray+=w*droplets;
    through*=1.-absorbed;
    if(through<.009)break;
  }
  float sun=clamp(dot(ray,sunlight),0.,1.);
  vec3 day=mix(vec3(.207,.316,.399),vec3(.39,.54,.581),smoothstep(-.3,.88,sun));
  vec3 night=mix(vec3(.091,.17,.299),vec3(.365,.065,.093),blood);
  vec3 fog=mix(night,day,daylight);
  float warmth=.32+.47*max(0.,dot(ray,sunDir));
  fog=mix(fog,mix(vec3(.315,.20,.288),warmSky(),warmth),twilight);
  vec3 hazeTint=mix(mix(vec3(.135,.205,.338),vec3(.39,.12,.15),blood),vec3(.57,.655,.69),daylight);
  hazeTint=mix(hazeTint,mix(vec3(.39,.304,.361),warmSky(),warmth*.63),twilight);
  fog=mix(fog,hazeTint,mistStrength*.37);
  fog=mix(fog, mix(vec3(.087,.148,.212),vec3(.305,.409,.433),daylight),.71*decay*(1.-blood));
  fog*=mix(vec3(1.),vec3(.73,.84,.93),cloudCover)*(1.-rainfall*.16);
  fog=mix(fog,vec3(.68,.77,.85),.71*snowfall*daylight*(1.-twilight));
  vec3 light=mix(mix(vec3(.232,.459,.89),vec3(1.,.154,.064),blood),vec3(1.,.9,.62),daylight);
  light=mix(light,warmSky()*1.23,twilight);
  vec3 bloom=light*scatter*(.69+2.08*pow(sun,5.))*beam;
  bloom*=mix(1.,mix(.83,.255,smoothstep(.05,.57,ray.y)),daylight);
  bloom/=1.+max(bloom.r,max(bloom.g,bloom.b))*daylight*.85;
  bloom*=1.-.66*(1.-daylight)*smoothstep(.28,.76,ray.y);
  bloom*=1.-.56*decay;
  vec3 pool=mix(vec3(.09,.14,.13),vec3(.33,.033,.016),blood)*lowHaze;
  vec3 silver=mix(mix(vec3(.31,.41,.56),vec3(.49,.22,.25),blood),vec3(.80,.875,.91),daylight);
  float churchyard=section?0.:1.-smoothstep(12.,28.,length(eye.xz-cryptOrigin.xz));
  bloom*=1.-churchyard*.738;
  fog=mix(fog,mix(vec3(.107,.143,.219),vec3(.261,.385,.448),daylight),churchyard*.802);
  vec3 air=fog*max(0.,1.-through-banks-spray)+hazeTint*bankLight*(1.-.2*rainfall)+silver*spray;
  float cloudLight=.19+.42*pow(max(0.,dot(ray,strikeDir)),4.);
  air+=vec3(.68,.81,1.)*(1.-through)*flash*cloudLight;
  return color*through+air+bloom+pool;
}

// Depth terminates the halo at an occluding post or wall.
float penumbra(vec3 point,vec3 ray,float depth,float r) {
  vec3 d=point-eye;
  float along=dot(ray,d);
  if(along<.05 || along>depth+.24)return 0.;
  vec3 q=d-along*ray;
  float radius2=dot(q,q)/(r*r);
  return (.63*exp(-radius2*7.)+.29*exp(-radius2*.83))*smoothstep(-.24,.04,depth-along);
}
// FAR_BANK
void main(){
  float z=texture2D(eyeDepth,vUv).r;
  vec4 world=invViewProjection*vec4(vUv*2.-1.,z*2.-1.,1.);
  vec3 offset=world.xyz/world.w-eye;
  vec3 ray=normalize(offset);
  float dist=length(offset);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 c=texture2D(imageMap,vUv).rgb;
  vec2 uv=vUv-.5;
  if(underwater>0.){
    vec3 hit=eye+offset;
    vec2 p=hit.xz+.26*hit.y;
    float swell=texture2D(windMap,p*.129+time*.028).r+.38*texture2D(windMap,p*.327-time*.021).b;
    float caustic=1.-smoothstep(.011,.092,abs(swell-.64));
    float shaft=texture2D(windMap,(eye.xz+ray.xz*6.)*.047+time*.009).r;
    float sun=daylight*(1.-.57*cloudCover);
    vec3 ambient=mix(vec3(.34,.52,.75),vec3(1.),daylight);
    vec3 hazeWater=mix(vec3(.041,.166,.222),vec3(.206,.553,.591),.43+.32*ray.y+.17*shaft);
    // In the clear bays keep half the scene contrast at about 12 m.
    // Dim the incident light once, separately from horizontal visibility.
    float fade=exp(-(.058+.009*rainfall)*dist)*(1.-smoothstep(28.,47.,dist));
    float light=exp(-.094*max(0.,underwater-offset.y));
    c*=1.+daylight*(.12+.36*(1.-light));
    c+=vec3(.21,.32,.27)*sun*light*(caustic*.43+.22*swell);
    c*=mix(vec3(.535,.84,.9),vec3(.96,1.,1.),light);
    c=mix(ambient*hazeWater,c,fade);

    c+=vec3(.053,.147,.155)*shaft*sun*light*(1.-fade);
  } else if(section){
    if(z>=.999999) c=backdrop(uv);
    else {
      float aerial=smoothstep(350.,1400.,dist)*.21;
      vec3 mist=mix(mix(vec3(.14,.22,.42),vec3(.46,.12,.16),blood),vec3(.37,.55,.59),daylight);
      float h=eye.y+offset.y-groundHeight(groundAt(eye.xz+offset.xz));
      float bank=1.-smoothstep(2.,24.,h);
      float weight=aerial+mistStrength*(.08+.2*bank)+.07*rainfall+.08*snowfall;
      c=mix(c,mist,min(.90,weight)*smoothstep(-1.3,.2,h));
    }
    if(mistStrength>.001 || rainfall>.025) c=haze(c,ray,dist,jitter);
  } else {
    bool empty=z>=.999999;
    if(empty)c=sky(ray);
    vec3 volume=haze(c,ray,dist,jitter);
    c=empty ? mix(volume,c,smoothstep(.04,.69,ray.y)*.98*(1.-.66*mistStrength)) : volume;
    if(empty)c=farBank(c,eye,ray,1.-smoothstep(.22,.9,max(mistStrength,max(rainfall,snowfall))));
    if(empty && flash>.01 && dot(ray,strikeDir)>.54){
      vec3 right=normalize(cross(strikeDir,vec3(0.,1.,0.)));
      c+=discharge(vec2(dot(ray,right),ray.y))*(1.-.76*mistStrength);
    }
  }
  if(!section && distance(eye,farmOrigin)<39.){
    float glow=0.;
    for(int i=0;i<8;i++){
      if(i==5){
        c+=vec3(.454,.213,.071)*penumbra(farmLights[i],ray,dist,.519);
        continue;
      }
      if(daylight>.71)continue;
      if(i==1){
        for(int j=0;j<4;j++){
          float a=1.5707963*float(j);
          glow+=penumbra(farmLights[i]+vec3(.535*cos(a),0.,.535*sin(a)),ray,dist,.237);
        }
      } else glow+=penumbra(farmLights[i],ray,dist,(i==4 || i>=6)?.224:.46);
    }
    c+=vec3(.526,.309,.081)*glow*duskLights(daylight);
  }
  if(!section && distance(eye,cryptOrigin)<37.){
    if(eye.y<cryptOrigin.y+1.94){
      for(int i=0;i<TOMBLIGHTS;i++){
        vec4 source=cryptLights[i];
        float glow=penumbra(source.xyz,ray,dist,.51*source.w);
        c+=vec3(.657,.343,.111)*glow*(.92+.08*sin(7.73*time+source.x));
      }
    }
    for(int j=0;j<2;j++){
      float s=j==0?1.:-1.;
      float glow=penumbra(cryptOrigin+vec3(s*2.369,1.913,1.216),ray,dist,.629);
      c+=vec3(.731,.332,.061)*glow*(1.-.38*daylight);
    }
  }
  // Fade only the closest visible surface of the dressed character.
  // The scene behind it retains its own depth, sky, fog and lighting.
  if (portraitMix > 0. && texture2D(portraitDepth,vUv).r < z) {
    c=mix(c,texture2D(portraitMap,vUv).rgb,portraitMix);
  }
  // Soft highlight roll-off in display space. Keep the visible solar and lunar discs.
  if(z<.999999) {
    float peak=max(c.r,max(c.g,c.b));
    float hot=max(0.,peak-.55);
    c*=1.-(hot-hot/(1.+2.8*hot))/max(peak,.001);
  }
  c=(c-.32)*1.106+.32;
  c*=1.-.43*dot(uv,uv);
  c+=(jitter-.5)*.006;
  gl_FragColor=vec4(c,1.);
}
`,x=`uniform sampler2D viewMap, filmMap, frostMap;
uniform highp sampler3D vaporMap;
uniform vec2 resolution, frostWind;
uniform float film, rainMist, frost, flowTime, daylight, flash, blood;
uniform vec3 wash;
varying vec2 vUv;

// Fade the lower rim smoothly into the two side banks.
float lensEdge(vec2 uv){
  float x=abs(uv.x*2.-1.);
  float edge=smoothstep(.53,.93,x)*(1.-smoothstep(.38,.64,uv.y));
  float lower=1.-smoothstep(.023,.15+.14*x*x,uv.y);
  return edge+lower*(1.-edge);
}

vec3 softView(vec2 uv,vec2 blur){
  vec2 a=vec2(.94,.34)*blur, b=vec2(-.34,.94)*blur;
  return (texture2D(viewMap,uv+a).rgb+texture2D(viewMap,uv-a).rgb
         +texture2D(viewMap,uv+b).rgb+texture2D(viewMap,uv-b).rgb)*.25;
}

vec3 rainGlass(vec3 base, vec3 silver, vec2 p, vec2 scale, float edge){
  float side=min(resolution.x,resolution.y);
  vec3 color=base;
  if(rainMist>.005){
    float mist=texture(vaporMap,vec3(p*.94,flowTime*.015)).r;
    float grain=texture(vaporMap,vec3(p*4.4,1.7)).r;
    float wet=rainMist*edge*(.5+.71*mist+.29*grain);
    vec2 blur=scale*(.001+.005*wet);
    vec3 soft=softView(vUv,blur);
    color=mix(base,soft,min(.73,.61*wet));
    color=mix(color,silver,wet*(.048+.14*mist*mist));
  }

  vec3 water=texture2D(filmMap,vUv).rgb;
  float cover=max(water.g,water.b);
  if(cover>.005){
    // Wet trails and beads refract through the same surface. Sample its
    // gradient so a trail can taper into an existing bead without an outline.
    vec2 texel=1./resolution;
    vec2 slope=vec2(
      texture2D(filmMap,vUv+vec2(texel.x,0.)).r-texture2D(filmMap,vUv-vec2(texel.x,0.)).r,
      texture2D(filmMap,vUv+vec2(0.,texel.y)).r-texture2D(filmMap,vUv-vec2(0.,texel.y)).r
    )*(.008*side);
    vec3 n=normalize(vec3(slope,1.));
    // Invert a small view of the canopy and ground inside each meniscus.
    vec2 skyUV=.5+(vUv-.5)*.56+n.xy*vec2(.48,.72);
    vec3 through=texture2D(viewMap,clamp(skyUV,.002,.998)).rgb;
    vec3 local=texture2D(viewMap,vUv+scale*n.xy*.092).rgb;
    float light=dot(through,vec3(.22,.67,.11));
    float sky=smoothstep(.44,.80,skyUV.y)*smoothstep(.09,.49,light);
    vec3 glass=mix(local,through,.54)*(.88+.34*n.y)+silver*sky*.68;
    float spec=pow(max(0.,dot(n,normalize(vec3(.27,-.56,1.)))),88.);
    glass+=silver*spec*(.32+.6*light);
    float bead=smoothstep(.05,.9,water.g);
    float ridge=smoothstep(.025,.38,n.y+.53*n.x);
    vec3 trace=mix(base,local,.80)*(.68+.42*n.y)+through*.19+silver*(.13+light)*ridge;
    color=mix(color,mix(trace,glass,bead),edge*cover*.83);
  }
  return color;
}

// Two sizes of trapped air peel off the lower lens and rise at different
// speeds. The rim is shaded on one side and catches the sky on the other.
vec3 airPearls(vec3 base, vec3 light, vec2 uv, float opacity){
  vec2 cell=floor(uv);
  vec3 r=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
  r+=dot(r,r.yzx+33.33);
  r=fract((r.xxy+r.yzz)*r.zyx);
  float size=.039+.143*r.z*r.z;
  vec2 q=(fract(uv)-.5-.53*(r.xy-.5))/size;
  q.y*=1.+.16*r.x;
  float d=length(q);
  float aa=clamp(fwidth(d),.055,.67);
  float cover=(1.-smoothstep(1.-aa,1.+aa,d))*opacity*smoothstep(.22,.68,r.y);
  vec3 bubble=base*(.88-.42*smoothstep(.55,.97,d));
  float glint=1.-smoothstep(.04,.34+aa,length(q-vec2(-.28,.59)));
  float rim=smoothstep(.38,.89,d)*max(0.,q.y-.35*q.x);
  float bounce=1.-smoothstep(.06,.26+aa,length(q-vec2(.27,-.71)));
  return mix(base,bubble+light*(glint*.84+rim*.52+bounce*.28),cover);
}

// A moving meniscus along the two cheeks and the bottom. Work in short
// sides so its thickness and the highlights survive a portrait viewport.
vec3 lakeGlass(vec3 base, vec3 silver, vec2 p, vec2 scale, float edge){
  bool dive=wash.x>0.;
  float t=wash.y, phase=wash.z;
  float power=abs(wash.x);
  float rise=smoothstep(0.,.23,t);
  float drain=smoothstep(.02,1.07,t);
  float fade=dive ? 1.-smoothstep(.24,.82,t) : 1.-smoothstep(.36,1.14,t);
  vec2 rim=vec2(min(vUv.x,1.-vUv.x),vUv.y)/scale;
  float climb=dive ? rise : 1.-drain;
  rim.x/=(1.-.79*smoothstep(.06,.28+.43*climb,vUv.y));
  rim.y/=.61+.54*pow(abs(vUv.x*2.-1.),2.);
  // Round the corners between the wall of water and its lower lip.
  float join=max(0.,.20-abs(rim.x-rim.y));
  float dist=min(rim.x,rim.y)-join*join/.8;
  float travel=dive ? -.23*t : .21*t+.24*t*t;
  vec2 flow=vec2(p.x,p.y+travel);
  float wave=texture(vaporMap,vec3(flow*vec2(1.69,1.25),phase)).r-.5;
  float threads=texture(vaporMap,vec3(flow*vec2(5.3,1.13),phase+.17)).r-.5;
  float wrinkle=texture(vaporMap,vec3(flow*vec2(9.1,4.8),phase-.1)).r-.5;
  // The sheet drains faster in thin spots, separating into tongues.
  float reach=dive ? .015+.125*rise : .147-.19*drain;
  float current=wave*.236+threads*.10+wrinkle*.019;
  float spill=smoothstep(.012,.27,threads+.29*wave);
  float lip=dist-power*(reach+current+spill*(dive ? .02 : .033+.057*drain));
  float sheet=1.-smoothstep(-.028,.027,lip);
  float ridge=1.-smoothstep(.0,.029,abs(lip));
  vec2 grad=vec2(dFdx(lip),dFdy(lip))*min(resolution.x,resolution.y);
  vec2 n=grad*inversesqrt(.22+dot(grad,grad));
  vec2 offset=n*(.054*ridge-.013*sheet)+vec2(threads,wrinkle)*sheet*.083;
  vec3 bent=texture2D(viewMap,vUv+scale*offset*power).rgb;
  vec3 light=silver*vec3(.83,1.,1.06);
  float shine=1.-smoothstep(.0,.006,abs(lip+.007));
  float line=1.-smoothstep(.0,.011,abs(lip-.002));
  float glare=smoothstep(.46,1.04,n.y*.72-n.x*.49+threads+.72*wrinkle);
  vec3 liquid=bent*(vec3(.71,.88,.97)-.23*line)+light*(.092+.22*wave+.09*wrinkle);
  liquid+=light*(.066*ridge+.37*shine)*(.11+glare+.32*spill);
  float mask=(1.-smoothstep(-.006,.053,lip))*(.79+.21*spill);
  vec3 color=mix(base,liquid,edge*fade*power*mask);
  if(dive){
    float air=edge*power*smoothstep(.02,.16,t)*(1.-smoothstep(.47,1.2,t));
    vec2 b=p+vec2(.009*sin(p.y*33.+t*8.),-.32*t)+phase;
    color=airPearls(color,light,b*12.7,air);
    color=airPearls(color,light,(b+vec2(.13,.129*t))*27.4,air*.76);
  }
  return color;
}

// The second channel records distance travelled along each branching
// crystal. Growing and receding reveal the same fixed pattern in reverse.
float needles(vec2 uv, float amount){
  vec2 ice=texture2D(frostMap,uv).rg;
  float born=ice.g/max(.002,ice.r);
  return ice.r*smoothstep(born-.09,born+.11,amount);
}

vec3 frostGlass(vec3 base, vec3 silver, vec2 p, vec2 scale, float edge){
  // Work in short-side units so the ice crystals keep their proportions.
  float x=vUv.x*2.-1.;
  float bias=frostWind.y*.12-frostWind.x*x*.22;
  float amount=frost*(1.+bias);
  float corner=x*x;
  vec2 rim=vec2(min(vUv.x,1.-vUv.x),vUv.y)/scale;
  float bottom=.68+.5*corner;
  float side=1.12-.48*smoothstep(.12,.58,vUv.y);
  float dist=min(rim.x/side,rim.y/bottom);
  if(dist>.25) return base;

  float powder=texture(vaporMap,vec3(p*3.3,.16)).r;
  float grain=texture(vaporMap,vec3(p*19.1,.7)).r;
  float speck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
  // A second, finer family fills the gaps near the rim in heavy snow.
  vec2 warp=vec2(powder-.5,grain-.5)*vec2(.013,.024);
  vec2 uvB=vec2(p.x*.5+.53,4.*rim.y/bottom)+warp;
  vec2 uvS=vec2(p.y*.5*sign(x)+(x<0. ? .19 : .76),4.*rim.x/side)-warp;
  float fern=max(needles(uvB,amount),needles(uvS,amount));
  float lace=max(needles(uvB*1.89+.37*vec2(1.,0.),amount),needles(uvS*1.89+.62*vec2(1.,0.),amount));
  float reach=min(.24,(.026+.117*amount)*(.36+.92*powder+.32*grain));
  float haze=1.-smoothstep(.0,reach,dist);
  float cover=edge*smoothstep(.01,.28,amount)*(.27+.73*min(amount,1.));
  float filmIce=cover*haze*(.19+.38*grain+.24*speck)*(.43+.57*amount);
  float weave=fern+.74*lace*smoothstep(.38,1.,amount)*(1.-fern);
  float ridge=cover*min(1.,1.35*weave)*(.68+.22*speck+.2*grain);
  vec2 bend=vec2(grain-.5,speck-.5)*.013;
  vec3 soft=softView(vUv+bend*scale,scale*(.002+.01*haze));
  vec3 chilled=mix(base,soft,min(.87,1.72*filmIce+.61*ridge));
  vec3 tint=silver*vec3(.93,1.,1.06);
  chilled=mix(chilled,tint,min(.78,filmIce));
  vec3 crystal=tint*(.94+.33*grain)+soft*.12;
  return mix(chilled,crystal,.88*ridge);
}

void main(){
  vec3 color=texture2D(viewMap,vUv).rgb;
  float edge=lensEdge(vUv);
  if(edge>.001){
    vec2 scale=min(resolution.x,resolution.y)/resolution;
    vec2 p=(vUv-.5)/scale;
    vec3 silver=mix(mix(vec3(.32,.47,.69),vec3(.57,.28,.30),blood),vec3(.76,.87,.93),daylight);
    silver+=flash*vec3(.22,.29,.36);
    if(film>.005) color=rainGlass(color,silver,p,scale,edge);
    if(frost>.005) color=frostGlass(color,silver,p,scale,edge);
    if(wash.x!=0.) color=lakeGlass(color,silver,p,scale,edge);
  }
  gl_FragColor=vec4(color,1.);
}
`,S=`uniform vec2 resolution;
varying float opacity;
#ifdef TRACE
  attribute vec4 segment, trace;
  varying vec2 stroke;
#else
  attribute vec4 bead, motion;
  attribute vec3 profile;
  varying vec2 local, variation;
  varying float radius, stretch;
#endif

void main(){
  float side=min(resolution.x,resolution.y);
  vec2 uvScreen;
  #ifdef TRACE
    vec2 delta=(segment.zw-segment.xy)*resolution;
    vec2 normal=vec2(delta.y,-delta.x)/max(.0001,length(delta));
    float t=position.y*.5+.5;
    float width=mix(trace.x,trace.y,t)*side*sqrt(trace.w);
    // Thin patches evaporate earliest, leaving intermittent highlights.
    opacity=trace.z*trace.w*smoothstep(.06,.7,width);
    stroke=vec2(position.x*(width+1.),width);
    uvScreen=mix(segment.xy,segment.zw,t)+normal*stroke.x/resolution;
  #else
    radius=bead.z;
    opacity=bead.w;
    stretch=profile.z;
    float strain=length(motion.zw);
    vec2 axis=strain>.00001 ? motion.zw/strain : vec2(0.,-1.);
    vec2 across=vec2(axis.y,-axis.x);
    variation=vec2(sin(profile.x+profile.y*49.),cos(profile.x*2.51-profile.y*22.));
    local=position.xy*1.48;
    local.y*=1.+stretch*(position.y<0. ? 1. : .18);
    uvScreen=bead.xy+(across*local.x+axis*local.y)*radius*side/resolution;
  #endif
  gl_Position=vec4(uvScreen*2.-1.,0.,1.);
}
`,C=`// Accumulate a single water surface. R stores physical thickness in units
// of .016 short sides, G and B are antialiased bead and rivulet coverage.
uniform vec2 resolution;
varying float opacity;
#ifdef TRACE
  varying vec2 stroke;
#else
  varying vec2 local, variation;
  varying float radius, stretch;
#endif

void main(){
  float side=min(resolution.x,resolution.y);
  #ifdef TRACE
    float width=stroke.y;
    float mask=1.-smoothstep(width-.6,width+.6,abs(stroke.x));
    float h=max(0.,1.-pow(abs(stroke.x)/max(.76,width),2.));
    gl_FragColor=vec4(h*opacity*.6*width/(.016*side),0.,mask*opacity,1.);
  #else
    // Spread the water along the flow while narrowing and flattening the
    // cross section. Most of the elongation occurs at the trailing edge.
    vec2 p=local;
    float breadth=inversesqrt(1.+.59*stretch);
    p.y/=1.+stretch*(p.y<0. ? 1. : .18);
    p.x=p.x/breadth+variation.x*.072*p.y*p.y;
    p.x*=1.+.21*min(1.,stretch)*smoothstep(.0,1.,-p.y);
    p*=vec2(1.+.056*variation.y,1.-.052*variation.y);
    float d2=dot(p,p)+.102*variation.x*p.x*p.y+.096*variation.y*p.y*(p.y*p.y-3.*p.x*p.x);
    float aa=clamp(fwidth(d2)*.55,.036,.96);
    float mask=1.-smoothstep(1.-aa,1.+aa,d2);
    float cap=sqrt(max(0.,1.25-d2))-.5;
    float h=max(0.,cap)*breadth*(1.+.16*min(1.,stretch)*p.y+.064*variation.x*p.x);
    gl_FragColor=vec4(h*radius*opacity/.016,mask*opacity,0.,1.);
  #endif
}
`;export{t as C,n as S,s as _,y as a,i as b,g as c,p as d,f,c as g,l as h,b as i,h as l,u as m,S as n,v as o,d as p,x as r,_ as s,C as t,m as u,o as v,e as w,r as x,a as y};