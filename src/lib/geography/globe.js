import * as T from "three"
import { spherePoint, rad, daylight, sunLatitudes, solarMinutes } from "./science"
import { arrow, stroke } from "./shapes"

const blue = 0x114f9f,
  red = 0xbc3121
const coordinate = (angle, latitude) =>
  Math.abs(angle) + "°" + (angle === 0 ? "" : latitude ? (angle > 0 ? " K" : " G") : angle > 0 ? " D" : " B")
const clock = (minutes) => Math.floor(minutes / 60) + " sa " + String(minutes % 60).padStart(2, "0") + " dk"
let earth
export async function texture() {
  earth ??= await new T.TextureLoader().loadAsync("/natural-earth.webp")
  earth.wrapS = T.RepeatWrapping
  earth.anisotropy = 4
}
export function globe(seasons, mode, lat, lon) {
  const group = new T.Group()
  const declination = sunLatitudes[mode]
  const sun = spherePoint(declination, -38)
  const geometry = new T.SphereGeometry(2, 192, 96)
  geometry.rotateY(-Math.PI / 2)
  const material = new T.ShaderMaterial({
    uniforms: { world: { value: earth }, sun: { value: new T.Vector3(...sun) }, seasons: { value: seasons } },
    vertexShader: `
      varying vec2 st;
      varying vec3 axis, view;
      void main(){
        axis=normal;
        view=normalMatrix*normal;
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 st;
      varying vec3 axis, view;
      uniform sampler2D world;
      uniform vec3 sun;
      uniform bool seasons;
      void main(){
        vec3 p=normalize(axis);
        vec3 col=texture2D(world,st).rgb;
        float water=smoothstep(.03,.18,col.b-col.r);
        col=mix(col,vec3(.23,.64,.83),.65*water);
        vec2 grid=st*vec2(24.,12.);
        vec2 line=abs(fract(grid+.5)-.5)/max(fwidth(grid),vec2(.0001));
        float lat=1.-smoothstep(.15,1.,line.y);
        float lon=(1.-smoothstep(.15,1.,line.x))*smoothstep(.02,.14,1.-abs(p.y));
        col*=1.-max(lat,lon)*(seasons?.13:.35);
        float d=dot(sun,p);
        if(seasons){
          col=mix(vec3(.035,.071,.18)+.21*col,col*(.81+.22*max(d,0.)),smoothstep(-.016,.016,d));
          col+=vec3(.86,.44,.08)*(1.-smoothstep(.0,.014,abs(d)));
        }
        float rim=pow(1.-max(0.,normalize(view).z),2.);
        gl_FragColor=vec4(mix(col,vec3(.15,.38,.65),rim*.56),1.);
      }`,
  })
  const sphere = new T.Mesh(geometry, material)
  group.add(sphere)
  const ring = (lat, color, r = 0.009) =>
    stroke(
      group,
      Array.from({ length: 181 }, (_, i) => spherePoint(lat, i * 2, 2.006)),
      color,
      r,
    )
  const meridian = (lon, color, r = 0.009) =>
    stroke(
      group,
      Array.from({ length: 91 }, (_, i) => spherePoint(i * 2 - 90, lon, 2.006)),
      color,
      r,
    )
  ring(0, 0x402e20)
  const parallel = ring(0, red, 0.016)
  function positionParallel(angle) {
    const radius = Math.cos(angle * rad)
    parallel.scale.set(radius, 1, radius)
    parallel.position.y = 2.006 * Math.sin(angle * rad)
  }
  if (!seasons) {
    meridian(0, 0x402e20)
    const selectedMeridian = meridian(0, blue, 0.016)
    const pin = new T.Mesh(new T.SphereGeometry(0.067, 32, 20), new T.MeshBasicMaterial({ color: 0x85142c }))
    group.add(pin)
    const pins = [
      ["Konum", [], "Kırmızı paralel enlemi, mavi meridyen boylamı gösterir."],
      ["Ekvator", [], "0° enlemidir. Küreyi kuzey ve güney yarım kürelere ayırır."],
      ["Meridyen", [], "Aynı boylamdaki noktalar aynı yerel güneş saatini kullanır."],
    ]
    function update(lat, lon) {
      positionParallel(lat)
      selectedMeridian.rotation.y = lon * rad
      pin.position.set(...spherePoint(lat, lon, 2.025))
      pins[0][1] = pin.position.toArray()
      pins[1][1] = spherePoint(0, lon - 43, 2.01)
      pins[2][1] = spherePoint(lat >= 0 ? -29 : 29, lon, 2.01)
      const offset = solarMinutes(lon)
      model.home = [lon * rad, 0.6 * lat * rad]
      model.caption = [
        coordinate(lat, true) + " · " + coordinate(lon, false),
        offset
          ? "Yerel güneş saati Greenwich’ten " +
            clock(Math.abs(offset)) +
            (offset > 0 ? " ileride." : " geride.")
          : "Başlangıç meridyeni üzerinde yerel saat farkı sıfırdır.",
      ]
    }
    const model = {
      group,
      solid: sphere,
      pins,
      update,
      question: mode
        ? [
            "Greenwich’in 15° doğusundaki bir noktanın yerel güneş saati nasıldır?",
            "1 saat geride",
            "1 saat ileride",
            1,
            "Dünya doğuya döner. 15° × 4 dakika = 60 dakika.",
          ]
        : [
            "Aynı meridyen boyunca kuzeye gidince hangi koordinat değişir?",
            "Enlem",
            "Boylam",
            0,
            "Meridyen boyunca boylam sabit kalır.",
          ],
    }
    model.update(lat, lon)
    return model
  }
  stroke(
    group,
    [
      [0, -2.23, 0],
      [0, 2.23, 0],
    ],
    0x433735,
    0.016,
  )
  const toSun = new T.Vector3(...sun)
  const across = new T.Vector3(0, 1, 0).addScaledVector(toSun, -sun[1]).normalize()
  for (const shift of [-1.15, -0.57, 0, 0.57, 1.15]) {
    const point = (d) => toSun.clone().multiplyScalar(d).addScaledVector(across, shift).toArray()
    arrow(group, [point(3.22), point(Math.sqrt(4 - shift ** 2) + 0.055)], 0xe39116, 0.022)
  }
  const subsolar = declination === 0 ? "Ekvator" : declination > 0 ? "Yengeç Dönencesi" : "Oğlak Dönencesi"
  const model = {
    group,
    solid: sphere,
    home: [0.54, 0.04],
    pins: [
      ["Kuzey Kutbu", [0, 2.01, 0], "Dönme ekseninin Dünya yüzeyini kuzeyde kestiği noktadır."],
      [
        "Gündüz",
        spherePoint(declination, 1, 2.01),
        "Bu bölgede Güneş ufkun üzerindedir. Işınlar öğle vakti " + subsolar + " üzerine dik gelir.",
      ],
      [
        "Gece",
        spherePoint(-declination, 80, 2.01),
        "Bu bölge Güneş’e dönük olmadığı için doğrudan ışık almaz.",
      ],
    ],
    update(lat) {
      positionParallel(lat)
      const minutes = Math.round(daylight(lat, declination) * 60)
      model.caption = [
        coordinate(lat, true) + " · " + clock(minutes) + " gündüz",
        "Öğle vakti dik ışın alan paralel " +
          subsolar +
          ". Kırmızı paralelin aydınlık ve karanlık kısımlarını karşılaştır.",
      ]
    },
    question: [
      [
        "Haziran gün dönümünde hangi paralelde gündüz daha uzundur?",
        "41° K",
        "41° G",
        0,
        "Kuzey Yarım Küre Güneş’e dönüktür.",
      ],
      [
        "Ekinoksta 41° kuzeyde gündüz yaklaşık kaç saattir?",
        "16 saat",
        "12 saat",
        1,
        "Aydınlanma çemberi kutuplardan geçer.",
      ],
      [
        "Aralık gün dönümünde öğle vakti ışınlar nereye dik düşer?",
        "Ekvator",
        "Oğlak Dönencesi",
        1,
        "Güneş’in dik geldiği enlem yaklaşık 23,44° güney olur.",
      ],
    ][mode],
  }
  model.update(lat)
  return model
}
