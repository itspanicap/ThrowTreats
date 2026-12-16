import * as T from 'three'
import { paint, rand, sin, cos, clock } from './mesh.js'
import { stalls } from './game.js'

// Sculpt the banks outside the walkable plane, keeping contact with shoes,
// shovel, pickup shadows and the ends of the three pads.
export function powder(scene) {
  const g = new T.PlaneGeometry(34, 19, 170, 95).rotateX(-Math.PI / 2).translate(0, 0, 1.5)
  const v = g.attributes.position
  const colors = []
  const lamps = [
    [5.48, -7.1],
    [-5.48, -7.1],
    [-10.38, 3.45],
  ]
  for (const { x, z, angle } of Object.values(stalls)) {
    const s = sin(angle),
      c = cos(angle)
    for (const d of [-1, 1]) lamps.push([x + 1.66 * s + d * 1.58 * c, z + 1.66 * c - d * 1.58 * s])
  }
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      z = v.getZ(i)
    const drift =
      0.52 * sin(1.78 * x + 0.44 * z) + 0.32 * cos(1.37 * z - 0.62 * x) + 0.16 * sin(3.12 * x + 2.6 * z)
    const edge = Math.min(12.92 - Math.abs(x), 8.36 - z, Math.abs(x) > 4.68 ? 8 + z : 10)
    const bank = 1 - T.MathUtils.smoothstep(edge + 0.14 * drift, 0, 1.28)
    v.setY(i, -0.008 + 0.01 * drift + (0.42 + 0.23 * drift) * bank)
    let shade = 1 - 0.13 * bank
    for (const { x: cx, z: cz } of Object.values(stalls))
      shade -= 0.36 * Math.exp(-0.26 * (x - cx) ** 2 - 0.42 * (z - cz) ** 2)
    const col = new T.Color(0xe1f0ff).multiplyScalar(shade * (0.982 + 0.027 * drift + 0.028 * rand()))
    for (const [u, w] of lamps) {
      const l = Math.exp(-0.37 * ((x - u) ** 2 + (z - w) ** 2))
      col.r += l * 0.78
      col.g += l * 0.23
      col.b -= l * 0.22
    }
    colors.push(col.r, col.g, col.b)
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.computeVertexNormals()
  const mat = paint({
    rim: 0.07,
    gloss: 0.035,
    declarations: `
    float grain(vec2 p){
      vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
      q+=dot(q,q.yzx+33.33);
      return fract((q.x+q.y)*q.z);
    }`,
    fragment: `
      vec2 cell=pos.xz*6.;
      float seed=grain(floor(cell));
      vec2 f=abs(fract(cell)-.5);
      float star=max(0.,1.-min(f.x+f.y*4.,f.y+f.x*4.)*1.94);
      float glint=star*smoothstep(.936,.985,seed)*pow(.5+.5*sin(seed*1600.+time*2.6),4.);
      outgoingLight+=.027*(grain(floor(pos.xz*72.))-.5)+vec3(.62,.74,.94)*glint;
    `,
  })
  const floor = new T.Mesh(g, mat)
  floor.receiveShadow = true
  scene.add(floor)
  // Press soft, alternating boot prints into the powder. A circular buffer
  // bounds the cost even on long walks back and forth between the shops.
  const count = 36,
    shoe = new T.PlaneGeometry(0.294, 0.479).rotateX(-Math.PI / 2)
  const stamps = new T.InstancedBufferAttribute(new Float32Array(count).fill(-20), 1)
  shoe.setAttribute('born', stamps)
  const prints = new T.InstancedMesh(
    shoe,
    new T.ShaderMaterial({
      uniforms: { time: clock },
      transparent: true,
      depthWrite: false,
      vertexShader: `attribute float born; uniform float time; varying vec2 v; varying float fade;
    void main(){v=uv*2.-1.;fade=1.-smoothstep(1.5,5.8,time-born);
     gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 v;varying float fade;
    void main(){float d=length(vec2(v.x,v.y*.84));
     vec3 color=mix(vec3(.38,.48,.74),vec3(1.),smoothstep(.45,.88,d)*smoothstep(-.2,.65,v.y));
     gl_FragColor=vec4(color,(1.-smoothstep(.51,.92,d))*fade*.32);}`,
    }),
    count,
  )
  prints.frustumCulled = false
  prints.count = 0
  scene.add(prints)
  let slot = 0
  const transform = new T.Matrix4()
  return (x, z, yaw, step, t) => {
    const offset = step % 2 ? 0.153 : -0.153
    transform
      .makeRotationY(yaw + offset * 0.64)
      .setPosition(x + offset * cos(yaw), 0.009, z - offset * sin(yaw))
    prints.setMatrixAt(slot, transform)
    stamps.setX(slot, t)
    stamps.needsUpdate = prints.instanceMatrix.needsUpdate = true
    prints.count = Math.min(prints.count + 1, count)
    slot = (slot + 1) % count
  }
}

// Camera-facing pools of light for window panes, lanterns and fairy lights.
// One transparent batch per independently fading group.
export function glow(parent, points) {
  const g = new T.BufferGeometry(),
    pos = [],
    uv = [],
    data = [],
    indices = []
  points.forEach(([x, y, z, r, power], i) => {
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      pos.push(x, y, z)
      uv.push(u, v)
      data.push(r, power, i * 4.56)
    }
    const k = 4 * i
    indices.push(k, k + 1, k + 2, k, k + 2, k + 3)
  })
  for (const [name, a, n] of [
    ['position', pos, 3],
    ['uv', uv, 2],
    ['lightData', data, 3],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(a, n))
  g.setIndex(indices)
  const m = new T.Mesh(
    g,
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { time: clock },
      vertexShader: `attribute vec3 lightData; varying vec2 v; varying float strength; uniform float time;
    void main(){v=uv; strength=lightData.y*(.95+.05*sin(time*2.+lightData.z));
      vec4 center=modelViewMatrix*vec4(position,1.);
      center.xy+=uv*lightData.x;center.z+=min(.46,lightData.x*.48);
      gl_Position=projectionMatrix*center;}`,
      fragmentShader: `varying vec2 v; varying float strength;
    void main(){float d=dot(v,v);
      gl_FragColor=vec4(1.,.52,.15,strength*(exp(-d*6.)+.68*exp(-d*32.)));}`,
    }),
  )
  m.userData.glow = true
  m.renderOrder = 3
  parent.add(m)
  return m
}
