import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Network nodes
    const nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    for (let i = 0; i < 60; i++) {
      nodes.push({
        x: Math.random() * 2000,
        y: Math.random() * 1200,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2.5 + 1,
      });
    }

    // Mini chart positions
    const charts = [
      { x: 0.1, y: 0.2 },
      { x: 0.85, y: 0.15 },
      { x: 0.15, y: 0.75 },
      { x: 0.9, y: 0.8 },
      { x: 0.7, y: 0.3 },
      { x: 0.3, y: 0.85 },
    ];

    function drawWaves(t: number) {
      const w = canvas!.width;
      const h = canvas!.height;

      // Wave layers
      const waves = [
        { amp: 40, freq: 0.003, speed: 0.02, yOff: 0.3, color: "rgba(78, 198, 224, 0.09)" },   // #4EC6E0 azul claro
        { amp: 30, freq: 0.004, speed: 0.015, yOff: 0.45, color: "rgba(45, 179, 158, 0.07)" },  // #2DB39E verde água
        { amp: 50, freq: 0.002, speed: 0.01, yOff: 0.6, color: "rgba(70, 85, 100, 0.06)" },     // #465564 azul institucional
        { amp: 25, freq: 0.005, speed: 0.025, yOff: 0.75, color: "rgba(0, 130, 65, 0.05)" },    // #008241 verde institucional
      ];

      waves.forEach((wave) => {
        ctx!.beginPath();
        ctx!.moveTo(0, h);
        for (let x = 0; x <= w; x += 2) {
          const y =
            h * wave.yOff +
            Math.sin(x * wave.freq + t * wave.speed) * wave.amp +
            Math.sin(x * wave.freq * 1.5 + t * wave.speed * 0.7) * wave.amp * 0.5;
          ctx!.lineTo(x, y);
        }
        ctx!.lineTo(w, h);
        ctx!.closePath();
        ctx!.fillStyle = wave.color;
        ctx!.fill();
      });
    }

    function drawNetworkLines(t: number) {
      const w = canvas!.width;
      const h = canvas!.height;

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;
      });

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const alpha = (1 - dist / 180) * 0.12;
            ctx!.beginPath();
            ctx!.moveTo(nodes[i].x, nodes[i].y);
            ctx!.lineTo(nodes[j].x, nodes[j].y);
            ctx!.strokeStyle = `rgba(70, 85, 100, ${alpha})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach((node) => {
        ctx!.beginPath();
        ctx!.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(45, 179, 158, 0.25)";
        ctx!.fill();
      });
    }

    function drawMiniCharts(t: number) {
      const w = canvas!.width;
      const h = canvas!.height;

      charts.forEach((chart, idx) => {
        const cx = chart.x * w;
        const cy = chart.y * h;
        const opacity = 0.08 + Math.sin(t * 0.01 + idx) * 0.03;

        // Mini bar chart
        ctx!.globalAlpha = opacity;
        for (let b = 0; b < 4; b++) {
          const bh = 8 + Math.sin(t * 0.02 + b + idx * 2) * 6;
          ctx!.fillStyle = `rgba(0, 180, 160, 0.6)`;
          ctx!.fillRect(cx + b * 6, cy - bh, 4, bh);
        }

        // Tiny dots
        for (let d = 0; d < 3; d++) {
          ctx!.beginPath();
          ctx!.arc(
            cx + 30 + d * 8,
            cy - 5 + Math.sin(t * 0.015 + d + idx) * 4,
            1.5,
            0,
            Math.PI * 2
          );
          ctx!.fillStyle = "rgba(78, 198, 224, 0.5)";
          ctx!.fill();
        }
        ctx!.globalAlpha = 1;
      });
    }

    function animate() {
      const w = canvas!.width;
      const h = canvas!.height;
      time++;

      // Background gradient
      const grad = ctx!.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#eaf3f7");
      grad.addColorStop(0.3, "#e4eff5");
      grad.addColorStop(0.6, "#e6f2ee");
      grad.addColorStop(1, "#eef6f1");
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, w, h);

      drawWaves(time);
      drawNetworkLines(time);
      drawMiniCharts(time);

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}