// components/Cube.jsx
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Cube = () => {
  const ref = useRef();

  useFrame(() => {
    ref.current.rotation.x += 0.01;
    ref.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#02AF99" metalness={0.6} roughness={0.2} />
    </mesh>
  );
};

export default Cube;
