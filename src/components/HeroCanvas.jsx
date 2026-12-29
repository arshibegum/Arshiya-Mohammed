import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function KineticSystemSculpture({ reducedMotion }) {
  const outerGroupRef = useRef(null);
  const innerCoreRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    if (outerGroupRef.current) {
      outerGroupRef.current.rotation.y += delta * 0.14;
      outerGroupRef.current.rotation.x =
        Math.sin(t * 0.35) * 0.12 + state.pointer.y * 0.25;
      outerGroupRef.current.rotation.z = state.pointer.x * -0.18;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.24;
      innerCoreRef.current.rotation.x += delta * 0.12;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.15;
    }
  });

  return (
    <group ref={outerGroupRef}>
      {/* Outer architectural wireframe polyhedron */}
      <mesh>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial color="#141413" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Inner warm terracotta faceted core */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.88, 0]} />
        <meshStandardMaterial
          color="#B8502B"
          roughness={0.38}
          metalness={0.15}
          flatShading
        />
      </mesh>

      {/* Precision orbital ring A */}
      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.3, 0]}>
        <torusGeometry args={[2.08, 0.014, 12, 96]} />
        <meshBasicMaterial color="#141413" transparent opacity={0.35} />
      </mesh>

      {/* Precision orbital ring B */}
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.4, 0.4]}>
        <torusGeometry args={[2.32, 0.011, 12, 96]} />
        <meshBasicMaterial color="#245243" transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function StaticArchitecturalFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <svg viewBox="0 0 280 280" className="h-full w-full max-w-[260px]" fill="none">
        <circle cx="140" cy="140" r="108" stroke="#141413" strokeOpacity="0.16" strokeDasharray="4 6" />
        <ellipse cx="140" cy="140" rx="116" ry="52" transform="rotate(-24 140 140)" stroke="#245243" strokeOpacity="0.45" />
        <ellipse cx="140" cy="140" rx="116" ry="52" transform="rotate(32 140 140)" stroke="#141413" strokeOpacity="0.3" />
        <polygon points="140,66 204,140 140,214 76,140" stroke="#B8502B" strokeWidth="1.75" fill="#B8502B" fillOpacity="0.12" />
        <circle cx="140" cy="140" r="10" fill="#141413" />
      </svg>
    </div>
  );
}

export default function HeroCanvas() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <WebGLErrorBoundary fallback={<StaticArchitecturalFallback />}>
      <div className="h-full w-full">
        <Canvas
          camera={{ position: [0, 0, 5.8], fov: 42 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 6, 5]} intensity={1.6} color="#FFFDF8" />
          <directionalLight position={[-4, -3, 2]} intensity={0.6} color="#E6DDD0" />
          <Suspense fallback={null}>
            <KineticSystemSculpture reducedMotion={prefersReducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
