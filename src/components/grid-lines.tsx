"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function GridLines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Define 4 vertical lines (representing columns) and 3 horizontal lines
    const vLines = [0.08, 0.25, 0.5, 0.75, 0.92]; // percentage relative to width
    const hLines = [0.2, 0.5, 0.8]; // percentage relative to height

    // We'll create path elements in the SVG dynamically to allow curvature distortion
    const width = window.innerWidth;
    const height = window.innerHeight;

    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const createdPaths: {
      element: SVGPathElement;
      axis: "v" | "h";
      pct: number;
    }[] = [];

    // Clear previous
    svg.innerHTML = "";

    // Generate vertical paths
    vLines.forEach((pct) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("stroke", "rgba(30, 30, 30, 0.08)");
      path.setAttribute("stroke-width", "0.5");
      path.setAttribute("fill", "none");
      svg.appendChild(path);
      createdPaths.push({ element: path, axis: "v", pct });
    });

    // Generate horizontal paths
    hLines.forEach((pct) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("stroke", "rgba(30, 30, 30, 0.08)");
      path.setAttribute("stroke-width", "0.5");
      path.setAttribute("fill", "none");
      svg.appendChild(path);
      createdPaths.push({ element: path, axis: "h", pct });
    });

    // Draw initial paths
    const drawPaths = (mx = -9999, my = -9999) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);

      createdPaths.forEach(({ element, axis, pct }) => {
        if (axis === "v") {
          const lx = w * pct;
          // Distort slightly (max 2px) if mouse is close horizontally
          const dist = Math.abs(mx - lx);
          let pathData = `M ${lx} 0 L ${lx} ${h}`;

          if (dist < 150) {
            const pull = (1 - dist / 150) * 2.5 * (mx > lx ? 1 : -1);
            pathData = `M ${lx} 0 Q ${lx + pull} ${my} ${lx} ${h}`;
          }
          element.setAttribute("d", pathData);
        } else {
          const ly = h * pct;
          const dist = Math.abs(my - ly);
          let pathData = `M 0 ${ly} L ${w} ${ly}`;

          if (dist < 150) {
            const pull = (1 - dist / 150) * 2.5 * (my > ly ? 1 : -1);
            pathData = `M 0 ${ly} Q ${mx} ${ly + pull} ${w} ${ly}`;
          }
          element.setAttribute("d", pathData);
        }
      });
    };

    // Initialize drawings
    drawPaths();

    // Self-assembling SVG animations on load
    gsap.fromTo(
      svg,
      { opacity: 0 },
      { opacity: 1, duration: 2.5, ease: "power2.out" }
    );

    const onMouseMove = (e: MouseEvent) => {
      drawPaths(e.clientX, e.clientY);
    };

    const onResize = () => {
      drawPaths();
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[1] select-none"
    >
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
}
