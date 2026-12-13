import { useEffect, useRef, useState } from "react";
import { GLOBE_COUNTRIES } from "@/lib/globe-countries";

type Country = (typeof GLOBE_COUNTRIES)[number];
const LIST: readonly Country[] = GLOBE_COUNTRIES;
const D2R = Math.PI / 180;
const FAR = 3.5; // vista do globo inteiro
const NEAR = 1.75; // aproximação ao país
const STATIC_VIEW = { lon: 2, lat: 46, dist: 2.6 };

type View = { lon: number; lat: number; dist: number };
type Stop = View & { move: number; hold: number; country: number | null };

/** Ciclo: afastar para o globo → aproximar ao país (pino + bandeira) → seguinte. */
const STOPS: Stop[] = LIST.flatMap((c, i) => [
  { lon: (c.pin[0] ?? 0) + 25, lat: 28, dist: FAR, move: 2600, hold: 900, country: null },
  { lon: c.pin[0] ?? 0, lat: c.pin[1] ?? 0, dist: NEAR, move: 2800, hold: 3200, country: i },
]);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function inRing(lon: number, lat: number, ring: readonly (readonly number[])[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi = 0, yi = 0] = ring[i] ?? [];
    const [xj = 0, yj = 0] = ring[j] ?? [];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Globo terrestre 3D (NASA Blue Marble) que percorre os cinco países com pino, bandeira e nome. */
export function WorkMap() {
  const host = useRef<HTMLDivElement>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const jumpRef = useRef<((i: number) => void) | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};
    void import("three").then((THREE) => {
      if (disposed) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.domElement.className = "absolute inset-0 block h-full w-full";
      el.prepend(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 20);
      const tex = new THREE.TextureLoader().load("/images/globo-satelite.webp", () => renderer.render(scene, camera));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const globe = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, metalness: 0 }));
      globe.rotation.order = "XYZ";
      scene.add(globe);
      scene.add(new THREE.Mesh(
        new THREE.SphereGeometry(1.045, 64, 48),
        new THREE.ShaderMaterial({
          side: THREE.BackSide, transparent: true, depthWrite: false,
          vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
          fragmentShader: "varying vec3 n; void main(){ float i = pow(max(0.0, 0.7 - dot(n, vec3(0.0,0.0,1.0))), 3.0); gl_FragColor = vec4(0.35,0.7,1.0,1.0)*i; }",
        }),
      ));
      scene.add(new THREE.AmbientLight(0xffffff, 1.4));
      const sun = new THREE.DirectionalLight(0xffffff, 1.8);
      sun.position.set(-2, 1.5, 3);
      scene.add(sun);

      // Pontos 3D dos pinos (mesma convenção de UV da esfera)
      const anchors = LIST.map((c) => {
        const lon = (c.pin[0] ?? 0) * D2R;
        const lat = (c.pin[1] ?? 0) * D2R;
        return new THREE.Vector3(-Math.cos(lat) * Math.cos(lon + Math.PI), Math.sin(lat), Math.cos(lat) * Math.sin(lon + Math.PI));
      });
      const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cur: View = motion ? { ...(STOPS[0] as Stop) } : { ...STATIC_VIEW };
      let from: View = { ...cur };
      let idx = 0;
      let to: Stop = STOPS[0] as Stop;
      let t0 = performance.now();
      let size = el.clientWidth;
      const v = new THREE.Vector3();
      const n = new THREE.Vector3();

      const apply = (s: View) => {
        globe.rotation.y = -s.lon * D2R - Math.PI / 2;
        globe.rotation.x = s.lat * D2R;
        camera.position.set(0, 0, s.dist);
        camera.lookAt(0, 0, 0);
        globe.updateMatrixWorld();
      };
      const placePins = (show: (i: number) => boolean) => {
        anchors.forEach((a, i) => {
          const pin = pins.current[i];
          if (!pin) return;
          v.copy(a).applyMatrix4(globe.matrixWorld);
          n.copy(v).normalize();
          const facing = n.dot(v.clone().sub(camera.position).normalize().negate());
          v.project(camera);
          const visible = show(i) && facing > 0.25;
          pin.style.transform = `translate(${((v.x + 1) / 2) * size}px, ${((1 - v.y) / 2) * size}px)`;
          pin.style.opacity = visible ? "1" : "0";
        });
      };
      const render = () => renderer.render(scene, camera);
      const resize = () => {
        size = el.clientWidth;
        renderer.setSize(size, size, false);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
        apply(cur);
        placePins((i) => !motion || (to.country === i && performance.now() - t0 > to.move * 0.85));
        render();
      };
      const goTo = (i: number) => {
        idx = i;
        to = STOPS[i] as Stop;
        from = { ...cur };
        t0 = performance.now();
        setActive(to.country);
      };
      jumpRef.current = (c: number) => goTo(c * 2 + 1);

      let raf = 0;
      const loop = (now: number) => {
        const e = now - t0;
        const k = ease(Math.min(1, e / to.move));
        const drift = e > to.move ? ((e - to.move) / to.hold) * (to.country === null ? 6 : 1.5) : 0;
        let dl = to.lon - from.lon;
        if (dl > 180) dl -= 360; else if (dl < -180) dl += 360;
        cur.lon = from.lon + dl * k + drift;
        cur.lat = from.lat + (to.lat - from.lat) * k;
        // arco cinematográfico: a câmara recua um pouco a meio do trajeto
        cur.dist = from.dist + (to.dist - from.dist) * k + Math.sin(Math.PI * k) * 0.25;
        apply(cur);
        placePins((i) => to.country === i && e > to.move * 0.85);
        render();
        if (e >= to.move + to.hold) { from = { ...cur }; goTo((idx + 1) % STOPS.length); }
        raf = requestAnimationFrame(loop);
      };

      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();
      if (motion) { setActive(null); raf = requestAnimationFrame(loop); }
      else { const id = window.setInterval(render, 500); window.setTimeout(() => window.clearInterval(id), 4000); }

      const ray = new THREE.Raycaster();
      const onClick = (ev: MouseEvent) => {
        if (!motion) return;
        const r = renderer.domElement.getBoundingClientRect();
        ray.setFromCamera(new THREE.Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1), camera);
        const uv = ray.intersectObject(globe)[0]?.uv;
        if (!uv) return;
        const lon = uv.x * 360 - 180;
        const lat = uv.y * 180 - 90;
        const i = LIST.findIndex((c) => c.rings.some((ring) => inRing(lon, lat, ring)));
        if (i >= 0) jumpRef.current?.(i);
      };
      renderer.domElement.addEventListener("click", onClick);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        renderer.domElement.removeEventListener("click", onClick);
        renderer.dispose();
        tex.dispose();
        renderer.domElement.remove();
        jumpRef.current = null;
      };
    });
    return () => { disposed = true; cleanup(); };
  }, [reduced]);

  return (
    <figure className="relative mx-auto w-full min-w-0 max-w-[520px]">
      <div
        ref={host}
        role="img"
        aria-label="Globo terrestre com os países onde a Metaláxis tem trabalhos: Portugal, Espanha, Bélgica, Alemanha e Inglaterra"
        className="map-glow relative aspect-square w-full cursor-pointer overflow-hidden rounded-full bg-black"
      >
        {LIST.map((c, i) => (
          <div key={c.id} ref={(n) => { pins.current[i] = n; }} data-testid={`pin-${c.id}`} className="globe-pin pointer-events-none absolute left-0 top-0" style={{ opacity: 0 }}>
            <span className="globe-pin-dot" aria-hidden="true" />
            {!reduced && active === i && (
              <span className="globe-pin-label" key={c.id}>
                <img src={c.flag} alt={`Bandeira de ${c.name}`} width={36} height={24} className="h-5 w-7 shrink-0 rounded-[1px] object-cover ring-1 ring-white/25 sm:h-6 sm:w-9" />
                <span data-testid="map-label" className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-foreground sm:text-sm">{c.name}</span>
              </span>
            )}
          </div>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-2" aria-label="Países com trabalhos">
        {LIST.map((c, i) => {
          const on = active === i;
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={on}
                data-testid={`map-${c.id}`}
                disabled={reduced}
                onClick={() => jumpRef.current?.(i)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] outline-hidden transition-colors focus-visible:ring-2 focus-visible:ring-electric disabled:cursor-default ${on ? "border-electric bg-electric/15 text-foreground" : "border-foreground/15 text-foreground/75 hover:border-foreground/40"}`}
              >
                <img src={c.flag} alt="" width={20} height={14} className="h-3.5 w-5 rounded-[1px] object-cover" />
                {c.name}
              </button>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}
