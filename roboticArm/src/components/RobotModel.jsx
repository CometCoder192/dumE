import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import RoboticArm from "./RoboticArm";

export default function RobotModel() {
  const [angles, setAngles] = useState([-40, 60, 30, -10]); // default angles
  const [grip, setGrip] = useState("open");

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8765");

    ws.onopen = () => {
      console.log("Connected to WebSocket server");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.angles) setAngles(data.angles);
        if (data.grip) setGrip(data.grip);
      } catch (err) {
        console.error("Failed to parse WebSocket message:", err);
      }
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    return () => ws.close(); // cleanup on unmount
  }, []);

  return (
    <Canvas camera={{ position: [3, 3, 3], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} />
      <RoboticArm angles={angles} grip={grip} />
    </Canvas>
  );
}
