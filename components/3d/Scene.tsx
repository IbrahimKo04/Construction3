import React, { useRef, useMemo, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

// --- CONFIGURATION ---
// Set this to true to use your local model from /images/model.glb (or .gltf)
const USE_LOCAL_MODEL = false; 
const LOCAL_MODEL_PATH = '/images/model.glb'; // Ensure file exists in public/images/

// --- Local GLTF Model Component ---
const LocalModel = ({ scrollY }: { scrollY: number }) => {
  // Use suspense safe loading
  const { scene } = useGLTF(LOCAL_MODEL_PATH);
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      // Gentle rotation based on scroll
      const targetRotation = scrollY * 0.0005;
      ref.current.rotation.y = targetRotation;
      
      // Floating animation
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <primitive 
      object={scene} 
      ref={ref} 
      scale={1} // Adjust scale as needed for your specific model
      position={[0, -2, 0]} // Adjust position to center your model
    />
  );
};

// --- Procedural Construction Building (Default) ---
const ProceduralBuilding = ({ scrollY }: { scrollY: number }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  // Create layers of "construction"
  const floors = useMemo(() => {
    return new Array(8).fill(0).map((_, i) => ({
      y: (i * 1.2) - 3,
      scale: 1 - (i * 0.05),
      rotationOffset: i * 0.2
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      // Base rotation + Scroll interaction
      const targetRotation = state.clock.elapsedTime * 0.1 + (scrollY * 0.002);
      
      // Smooth interpolation
      groupRef.current.rotation.y += (targetRotation - groupRef.current.rotation.y) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Core */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1, 12, 1]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Floors / Girders */}
      {floors.map((floor, i) => (
        <group key={i} position={[0, floor.y, 0]} rotation={[0, floor.rotationOffset, 0]}>
           {/* Floor Plate */}
           <mesh position={[0, -0.1, 0]}>
             <boxGeometry args={[2.5 * floor.scale, 0.1, 2.5 * floor.scale]} />
             <meshStandardMaterial color="#1F2937" transparent opacity={0.9} />
             <edgesGeometry args={[new THREE.BoxGeometry(2.5 * floor.scale, 0.1, 2.5 * floor.scale)]} /> 
           </mesh>
           
           {/* Glass Panels (Some missing to look like construction) */}
           {i % 2 === 0 && (
             <mesh position={[0, 0.5, 0]}>
               <boxGeometry args={[2.4 * floor.scale, 1, 2.4 * floor.scale]} />
               <meshPhysicalMaterial 
                 color={i % 3 === 0 ? "#F59E0B" : "#88ccff"} // Amber or Blue glass
                 transparent 
                 opacity={0.15} 
                 roughness={0}
                 metalness={0.9}
                 transmission={0.5}
               />
             </mesh>
           )}

           {/* Girders / Beams */}
           {/* Optimization: Reduced geometry complexity for performance */}
           <mesh position={[1.2 * floor.scale, 0, 1.2 * floor.scale]}>
              <boxGeometry args={[0.2, 1.2, 0.2]} />
              <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.4} />
           </mesh>
           <mesh position={[-1.2 * floor.scale, 0, 1.2 * floor.scale]}>
              <boxGeometry args={[0.2, 1.2, 0.2]} />
              <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.4} />
           </mesh>
           <mesh position={[1.2 * floor.scale, 0, -1.2 * floor.scale]}>
              <boxGeometry args={[0.2, 1.2, 0.2]} />
              <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.4} />
           </mesh>
           <mesh position={[-1.2 * floor.scale, 0, -1.2 * floor.scale]}>
              <boxGeometry args={[0.2, 1.2, 0.2]} />
              <meshStandardMaterial color="#F59E0B" metalness={0.6} roughness={0.4} />
           </mesh>
        </group>
      ))}

      {/* Floating Crane / Top Element */}
      <group position={[0, 5, 0]} rotation={[0, 0, 0.1]}>
        <mesh position={[1, 0, 0]}>
           <boxGeometry args={[4, 0.2, 0.2]} />
           <meshStandardMaterial color="#D97706" />
        </mesh>
      </group>
    </group>
  );
};

const Particles = () => {
  const count = 200;
  const mesh = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() * 0.02;
      const xFactor = -50 + Math.random() * 100;
      const yFactor = -50 + Math.random() * 100;
      const zFactor = -50 + Math.random() * 100;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
      t = particle.t += speed / 2;
      const a = Math.cos(t) + Math.sin(t * 1) / 10;
      const b = Math.sin(t) + Math.cos(t * 2) / 10;
      const s = Math.cos(t);
      
      dummy.position.set(
        (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      );
      dummy.scale.set(s, s, s);
      dummy.rotation.set(s * 5, s * 5, s * 5);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[0.05, 0]} />
      <meshBasicMaterial color="#F59E0B" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
    </instancedMesh>
  );
};

const SceneContent = () => {
  const [scrollY, setScrollY] = useState(0);

  // Sync scroll safely
  React.useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      
      {/* Lighting */}
      <ambientLight intensity={0.5} color="#ffffff" />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#F59E0B" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#4ade80" />
      
      {/* Environment */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <fog attach="fog" args={['#050505', 5, 30]} />

      {/* Dynamic Elements */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Suspense fallback={<ProceduralBuilding scrollY={scrollY} />}>
          {USE_LOCAL_MODEL ? (
            <LocalModel scrollY={scrollY} />
          ) : (
            <ProceduralBuilding scrollY={scrollY} />
          )}
        </Suspense>
      </Float>
      
      <Particles />
    </>
  );
};

const Scene = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
        <SceneContent />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/20 to-dark pointer-events-none"></div>
    </div>
  );
};

export default Scene;