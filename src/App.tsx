//@ts-nocheck
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, Environment, OrbitControls, Html } from "@react-three/drei";
import { Suspense, useState} from "react";
import { Snoopy } from "./components/Snoopy";
import { Woodstock } from "./components/Woodstock";
import ReactConfetti from "react-confetti";
import "./App.css";
function GlbModel() {
  const [message, setMessage] = useState<string>("");
  const [celebrate, setCelebrate] = useState(false);
  const [fadeOut, setFadeOut] = useState(false); // controla o fade-out

  const handleSnoopyClick = (event) => {
    event.stopPropagation();
    setMessage("Oi bebêzico ❤️❤️❤️ Clica aqui!");
  };

  const handleCelebrateClick = () => {
    setCelebrate(true);
    setMessage("");

    // Ativa o fade-out antes de sumir
    setTimeout(() => {
      setFadeOut(true);
    }, 8000); // inicia o fade-out aos 8s

    // Desliga tudo depois de 10 segundos
    setTimeout(() => {
      setCelebrate(false);
      setFadeOut(false);
    }, 10000);
  };

  return (
    <>
      <title>GLB Model</title>
      {celebrate && (
        <div
          className={`celebration-container ${fadeOut ? "fade-out" : ""}`}
        >
          <ReactConfetti
            width={window.innerWidth}
            height={window.innerHeight}
            numberOfPieces={400}
            recycle={false}
          />
          <h1 className="celebrate-text slide-in">
            AMO VOCÊ MAIS QUE TUDO NO MUNDO, PRINCESA!
          </h1>
        </div>
      )}
      <main className="px-5">
        <Canvas style={{ width: "100vw", height: "100vh" }}>
          <color attach="background" args={["#add8e6"]} />
          <PerspectiveCamera makeDefault fov={75} position={[-2, 0, 1]} resolution={1024} />
          <OrbitControls
            minDistance={1}
            maxDistance={10}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 1.8}
          />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />

          <Suspense fallback={null}>
            <Snoopy
              onClick={handleSnoopyClick}
              position={[0, -0.4, -0]}
              scale={2}
            />
            <Woodstock position={[0.3, -0.4, -0.1]} scale={0.2} />
            {message !== "" && (
              <Html position={[0, 1, 0]} center occlude>
                <button
                  className="celebrate-button"
                  onClick={handleCelebrateClick}
                >
                  {message}
                </button>
              </Html>
            )}
          </Suspense>

          <Environment preset="sunset" />
        </Canvas>
      </main>
    </>
  );
}

export default GlbModel;
