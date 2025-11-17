import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

interface ScanningAnimationProps {
  onScanComplete?: () => void;
}

const ScanningAnimation: React.FC<ScanningAnimationProps> = ({ onScanComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const points: { x: number; y: number; vx: number; vy: number }[] = [];
    const numPoints = 50;
    const connectionRadius = 100;
    let scanLine = 0;
    let scanDirection = 1;

    // Initialize points
    for (let i = 0; i < numPoints; i++) {
      points.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw points
      points.forEach((point) => {
        point.x += point.vx;
        point.y += point.vy;

        // Bounce off walls
        if (point.x < 0 || point.x > canvas.width) point.vx *= -1;
        if (point.y < 0 || point.y > canvas.height) point.vy *= -1;

        // Draw point
        ctx.beginPath();
        ctx.arc(point.x, point.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#4CAF50';
        ctx.fill();
      });

      // Draw connections
      points.forEach((point1, i) => {
        points.slice(i + 1).forEach((point2) => {
          const dx = point2.x - point1.x;
          const dy = point2.y - point1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionRadius) {
            ctx.beginPath();
            ctx.moveTo(point1.x, point1.y);
            ctx.lineTo(point2.x, point2.y);
            ctx.strokeStyle = `rgba(76, 175, 80, ${1 - distance / connectionRadius})`;
            ctx.stroke();
          }
        });
      });

      // Draw scanning line
      ctx.beginPath();
      ctx.moveTo(0, scanLine);
      ctx.lineTo(canvas.width, scanLine);
      ctx.strokeStyle = 'rgba(76, 175, 80, 0.8)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Update scan line
      scanLine += scanDirection * 2;
      if (scanLine >= canvas.height) {
        scanDirection = -1;
      } else if (scanLine <= 0) {
        scanDirection = 1;
        if (onScanComplete) {
          onScanComplete();
        }
      }

      requestAnimationFrame(animate);
    };

    const animation = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animation);
    };
  }, [onScanComplete]);

  return (
    <Box sx={{ width: '100%', height: '300px', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#000',
          borderRadius: '8px',
        }}
      />
    </Box>
  );
};

export default ScanningAnimation;
