import * as T from 'three'
import { clock } from './mesh.js'
import { sites } from './game.js'
import sheet from './hud.webp?inline'
import { cell } from './icons.js'

// One transparent plane per zone. Distance around the rounded perimeter
// controls dash phase so the marks turn corners at a constant speed.
export function pads(scene) {
  const atlas = new T.TextureLoader().load(sheet)
  atlas.colorSpace = T.SRGBColorSpace
  atlas.anisotropy = 4
  for (const [key, name] of Object.entries({ shop: 'tool1', sell: 'coin', speed: 'boot' })) {
    const { x, z, w, d, angle } = sites[key],
      i = cell(name)
    const m = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        time: clock,
        atlas: { value: atlas },
        tile: { value: new T.Vector2(i % 4, 3 - Math.floor(i / 4)) },
        size: { value: new T.Vector2(w, d) },
      },
      vertexShader: `varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;uniform vec2 size,tile;uniform sampler2D atlas;uniform float time;
 void main(){
 vec2 p=v*size;
 float r=.22;
 vec2 b=size*.5-.11-r,q=abs(p)-b;
 float dist=length(max(q,0.))+min(max(q.x,q.y),0.)-r;
 float aa=max(.009,fwidth(dist)*.66);
 float arc=1.5707963*r,L=b.x+b.y+arc;
 float s=q.x<=0.?abs(p.x):q.y<=0.?L-abs(p.y):b.x+r*atan(q.x,q.y);
 if(p.y<0.)s=2.*L-s;
 if(p.x<0.)s=-s;
 float t=abs(fract(9.*s/L-time*1.1)-.5)*L/9.;
 float dash=1.-smoothstep(.035-aa,.035+aa,length(vec2(max(t-.073,0.),dist)));
 float bg=.60*(1.-smoothstep(.092-aa,.092+aa,dist));
 vec2 local=p/vec2(1.42,1.83)+.5;
 vec4 icon=texture2D(atlas,(tile+clamp(local,.012,.988))/4.);
 if(any(greaterThan(abs(local-.5),vec2(.49))))icon.a=0.;
 gl_FragColor=vec4(mix(vec3(dash),icon.rgb,icon.a),max(max(bg,dash),icon.a));
 #include <colorspace_fragment>
 }`,
    })
    const zone = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m)
    zone.position.set(x, 0.013, z)
    zone.rotation.y = angle
    zone.renderOrder = 1
    scene.add(zone)
  }
}
