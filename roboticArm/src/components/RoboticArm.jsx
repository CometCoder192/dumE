import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Joint({ radius = 0.15, length = 0.6, color = "silver" }) {
  return (
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[radius, radius, length, 32]} />
      <meshStandardMaterial color={color} metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function LinkWithPlates({ length, width = 0.2, thickness = 0.1, color = "lightgray" }) {
  return (
    <group>
      {/* Two side plates */}
      <mesh position={[-width / 2, length / 2, 0]}>
        <boxGeometry args={[thickness, length, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[width / 2, length / 2, 0]}>
        <boxGeometry args={[thickness, length, 0.3]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

export default function RoboticArm({ angles = [-40, 60, 30, -10], grip = "open" }) {
  const gripOffset = grip === "closed" ? 0.1 : grip === "pinch" ? 0.3 : 0.6;

  return (
    <group>
      {/* Base */}
      <mesh>
        <boxGeometry args={[1, 0.4, 1]} />
        <meshStandardMaterial color="gray" />
      </mesh>

      {/* Shoulder rotation */}
      <group rotation={[0, angles[0] * Math.PI / 180, 0]}>
        <LinkWithPlates length={1.2} />
        <Joint position={[0, 1.2, 0]} />

        {/* Elbow */}
        <group position={[0, 1.2, 0]} rotation={[angles[1] * Math.PI / 180, 0, 0]}>
          <LinkWithPlates length={1.0} />
          <Joint position={[0, 1.0, 0]} />

          {/* Wrist */}
          <group position={[0, 1.0, 0]} rotation={[angles[2] * Math.PI / 180, 0, 0]}>
            <LinkWithPlates length={0.8} />
            <Joint position={[0, 0.8, 0]} />

            {/* Gripper */}
            <mesh position={[-0.2, 0.9, 0]}>
              <boxGeometry args={[0.1, gripOffset, 0.1]} />
              <meshStandardMaterial color="darkgray" />
            </mesh>
            <mesh position={[0.2, 0.9, 0]}>
              <boxGeometry args={[0.1, gripOffset, 0.1]} />
              <meshStandardMaterial color="darkgray" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
