"use client";

import { useEffect, useRef } from "react";

// A soft shaft of sunlight moves across the storefront on arrival.
const vertex = `attribute vec2 position;
varying vec2 point;
void main() { point = position; gl_Position = vec4(position, 0., 1.); }`;
const fragment = `precision mediump float;
varying vec2 point;
uniform float t;
uniform float aspect;
void main() {
  vec2 p = point * vec2(aspect, 1.);
  float edge = p.x - .55 * p.y;
  float rays = .5 + .5 * sin(edge * 6. + t * 1.8 + .6 * sin(edge * 3. - t));
  float glow = exp(-1.5 * length(p - vec2(aspect * .84, 1.)));
  float light = glow * (.26 + .3 * rays * rays);
  gl_FragColor = vec4(1., .82, .53, light);
}`;

export default function AvenueLight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const program = gl.createProgram();
    if (!program) return;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) continue;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "t");
    const aspect = gl.getUniformLocation(program, "aspect");
    let frame = 0;
    let visible = false;
    let previous = 0;
    let elapsed = 0;
    // Stop drawing once the entrance has finished.
    function paint(now: number) {
      if (!gl || !canvas) return;
      if (previous) elapsed = Math.min(4000, elapsed + now - previous);
      previous = now;
      gl.uniform1f(time, motion.matches ? 0 : elapsed * 0.00035);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !document.hidden && !motion.matches && elapsed < 4000)
        frame = requestAnimationFrame(paint);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(paint);
    }
    const resize = new ResizeObserver(() => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(aspect, canvas.width / canvas.height);
      refresh();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    observer.observe(canvas);
    resize.observe(canvas);
    motion.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      motion.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);
  return <canvas ref={canvasRef} className="avenue-light" aria-hidden="true" />;
}
