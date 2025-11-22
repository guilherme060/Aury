import React, { useMemo } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform, MotionValue } from 'framer-motion';
import { MEAL_IMAGES, MealImage } from '../constants';

interface OrbitingImagesProps {
  radius?: number;
}

const OrbitingImages: React.FC<OrbitingImagesProps> = ({ radius = 800 }) => {
  // Curated selection: 8 images for perfect spacing and cleaner orbital paths.
  const images = useMemo(() => MEAL_IMAGES.slice(0, 8), []);
  
  const angleMotion = useMotionValue(0);

  // Animation loop
  useAnimationFrame((time) => {
    // "Spatial Slow Motion" - extremely fluid and slow
    const speed = 0.00001; 
    angleMotion.set(time * speed);
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none preserve-3d">
      {images.map((img, i) => (
        <OrbitItem 
          key={`${img.id}-${i}`} 
          img={img} 
          index={i} 
          total={images.length} 
          radius={radius}
          angleMotion={angleMotion}
        />
      ))}
    </div>
  );
};

const OrbitItem: React.FC<{ 
  img: MealImage; 
  index: number; 
  total: number; 
  radius: number;
  angleMotion: MotionValue<number>; 
}> = ({ img, index, total, radius, angleMotion }) => {
  
  // --- 3D Configuration ---
  const offset = (index / total) * Math.PI * 2; 
  // Slight tilt for realistic 3D ring perspective, not too flat, not too steep.
  const tiltAngle = 0.15; 
  
  // Random micro-variations for organic floating
  const yOffset = useMemo(() => Math.random() * 40 - 20, []); 
  const rotationOffset = useMemo(() => Math.random() * 10 - 5, []);
  
  // --- 3D Projection Math ---
  const currentAngle = useTransform(angleMotion, (latest) => latest + offset);
  
  const x3d = useTransform(currentAngle, (a) => Math.cos(a) * radius);
  const z3d = useTransform(currentAngle, (a) => Math.sin(a) * radius);
  
  // Apply tilt transformation to Y and Z coordinates
  const y3dTilted = useTransform(z3d, (z) => z * Math.sin(tiltAngle) + yOffset);
  const z3dTilted = useTransform(z3d, (z) => z * Math.cos(tiltAngle));
  
  // Perspective Projection
  const focalLength = 1200; // Longer focal length for more "cinematic/telephoto" look
  const scaleProjection = useTransform(z3dTilted, (z) => {
    const depth = Math.max(focalLength + z, 10); 
    return focalLength / depth;
  });
  
  // 2D Screen Coordinates
  const x2d = useTransform([x3d, scaleProjection], ([x, s]) => x * (s as number));
  const y2d = useTransform([y3dTilted, scaleProjection], ([y, s]) => y * (s as number));
  
  // --- Cinematic Visual Engine ---
  
  // Z-Index: Ensure correct layering
  const zIndex = useTransform(z3dTilted, (z) => Math.round(z + radius));
  
  // Opacity: 
  // Front: High visibility (0.95)
  // Back: Deep fade (0.1)
  const opacity = useTransform(z3dTilted, (z) => {
    const n = (z + radius) / (radius * 2); // 0 (back) to 1 (front)
    // Non-linear curve to keep front items visible longer
    return 0.05 + (Math.pow(n, 1.8) * 0.9);
  });
  
  // Dynamic CSS Filter:
  // Simulates lighting (brightness), depth of field (blur), and atmosphere (grayscale/contrast)
  const filter = useTransform(z3dTilted, (z) => {
    const n = (z + radius) / (radius * 2); // 0 (back) to 1 (front)
    
    // Blur: Only the back items get significant blur
    const blurAmount = n > 0.6 ? 0 : (1 - n) * 6;
    
    // Brightness: Front items catch the light, back items fall into shadow
    const brightness = 35 + (n * 75); // Range: 35% to 110%
    
    // Grayscale: Back items are desaturated by the "atmosphere"
    const grayscale = (1 - n) * 90; // Range: 90% to 0%
    
    return `blur(${blurAmount}px) brightness(${brightness}%) grayscale(${grayscale}%) contrast(110%)`;
  });

  const finalScale = useTransform(scaleProjection, (s) => s * 0.9); // Base scale adjustment

  return (
    <motion.div
      style={{
        x: x2d,
        y: y2d,
        scale: finalScale,
        opacity,
        zIndex,
        filter, // Apply the dynamic composite filter
        position: 'absolute',
      }}
      className="will-change-transform"
    >
      <motion.div 
        className="relative w-48 h-64 md:w-60 md:h-80 rounded-md overflow-hidden shadow-2xl"
        style={{ rotate: rotationOffset }}
      >
        {/* Image */}
        <img 
          src={img.url} 
          alt={img.alt} 
          className="w-full h-full object-cover"
        />
        
        {/* Inner Shadow/Vignette for depth */}
        <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)] z-10" />
        
        {/* Glassy reflection overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-40 z-20 mix-blend-overlay" />
      </motion.div>
    </motion.div>
  );
};

export default OrbitingImages;