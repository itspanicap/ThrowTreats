import * as T from 'three'
import { paint, TAU, sin, cos } from './mesh.js'

export function pond(x, z) {
  x = (x - 6.12) / 3.67
  z = (z + 0.12) / 4.38
  return Math.hypot(x, z) + 0.047 * sin(z * 5 + x * 3) + 0.036 * cos(x * 7 - z * 3)
}
export function lawn(x, z) {
  const edge = Math.max(
    -x - 4.42 + 0.79 * cos(z * 1.24) + 0.32 * sin(z * 2.14),
    Math.abs(z + 0.16) - 5.44 + 0.46 * sin(x * 1.73) + 0.29 * cos(x * 2.38),
    x - 7.43,
  )
  return edge + 0.09 * sin(z * 4 + x * 4) + 0.037 * cos(x * 9 - z * 5)
}
export const swimmer = (x, z) => 1 - T.MathUtils.smoothstep(pond(x, z), 0.47, 0.83)
export function ground() {
  // An opaque surface clips submerged geometry without a second refraction pass.
  const mat = paint({
    color: 0xfefefe,
    rim: 0,
    gloss: 0,
    declarations: `
    float hash(vec2 p) {
      vec3 p3=fract(vec3(p.xyx)*.1031);
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                 mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
  `,
    fragment: `
    vec2 p=pos.xz;
    float x=p.x,z=p.y;
    vec2 uv=p/1.42+vec2(.48,.5);
    vec2 tile=floor(uv);
    vec2 q=abs(fract(uv)-.5);
    float seam=1.-smoothstep(.487,.503,max(q.x,q.y));
    float check=mod(tile.x+tile.y,2.);
    vec3 pavement=mix(vec3(.094,.091,.13),vec3(.147,.142,.196),check);
    pavement*=.93+.07*hash(tile);
    pavement*=.77+.23*seam;
    float l=max(max(-x-4.42+.79*cos(z*1.24)+.32*sin(z*2.14),abs(z+.16)-5.44+.46*sin(x*1.73)+.29*cos(x*2.38)),x-7.43)
            +.09*sin(z*4.+x*4.)+.037*cos(x*9.-z*5.);
    float grassNoise=noise(p*2.1)*.34+noise(p*.64)*.46+.06*hash(floor(p*16.))+.07;
    vec3 lawn=mix(vec3(.13,.55,.079),vec3(.418,.786,.081),smoothstep(.17,.89,grassNoise));
    lawn=mix(lawn,vec3(.69,.93,.169),.62*(1.-smoothstep(.02,.12,l)));
    pavement*=.75+.25*smoothstep(-.015,.24,abs(l));
    pavement=mix(pavement,vec3(.043,.226,.096),smoothstep(-.082,-.055,l));
    pavement=mix(pavement,lawn,smoothstep(-.014,.012,l));
    vec2 v=(p-vec2(6.12,-.12))/vec2(3.67,4.38);
    float r=length(v)+.047*sin(v.y*5.+v.x*3.)+.036*cos(v.x*7.-v.y*3.);
    pavement*=.62+.38*smoothstep(1.06,1.18,r);
    pavement=mix(pavement,vec3(.56,.392,.305),1.-smoothstep(1.083,1.09,r));
    pavement=mix(pavement,vec3(.98,.809,.567),1.-smoothstep(1.06,1.075,r));
    pavement=mix(pavement,vec3(.8,.574,.359),1.-smoothstep(1.006,1.035,r));
    vec3 light=outgoingLight;
    outgoingLight=light*pavement;
    if(r<1.01){
      float t=time*.55;
      vec2 w=p*vec2(1.47,2.75);
      float a=noise(w+vec2(t,.44*t)), b=noise(w*1.24-vec2(.46*t,t));
      float caustic=abs(a+b-1.);
      float foam=r+.014*sin(w.x*4.+t*2.)+.017*sin(w.y*3.-t)+.02*(a-b);
      vec3 blue=mix(vec3(.006,.29,.705),vec3(.005,.738,.896),smoothstep(.13,.86,r+.064*a));
      blue=mix(blue,vec3(.179,.949,.856),smoothstep(.77,.99,foam));
      blue+=.049*(a+b-.85)+vec3(.028,.083,.062)*(1.-smoothstep(.016,.062,caustic));
      float white=smoothstep(.953,.966,foam)+.56*(1.-smoothstep(.004,.012,abs(foam-.878)))*smoothstep(.32,.69,b);
      white+=.47*smoothstep(1.52,1.66,a+b)+.76*smoothstep(.855,.922,noise(p*vec2(2.3,12.)+t));
      blue=mix(blue,vec3(.87,1.,.99),min(white,1.));
      outgoingLight=mix(outgoingLight,blue*(.49+.56*light),1.-smoothstep(.995,1.006,r));
    }
    outgoingLight*=.98+.04*hash(floor(120.*p));
  `,
  })
  const mesh = new T.Mesh(new T.PlaneGeometry(160, 160).rotateX(-TAU / 4), mat)
  mesh.receiveShadow = true
  return mesh
}
