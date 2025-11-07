//@ts-nocheck
import React, { useRef } from 'react' // 1. Importe o useRef
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber' // 2. Importe o useFrame

export function Woodstock(props) {
  const { nodes, materials } = useGLTF('/woodstock.glb')
  
  // 3. Crie uma ref para o grupo
  const groupRef = useRef()

  // 4. Adicione a animação de flutuar
  useFrame((state) => {
    if (groupRef.current) {
      // Pega o tempo do relógio da cena
      const t = state.clock.elapsedTime;
      
      // Faz o Woodstock flutuar suavemente para cima e para baixo
      // props.position[1] é a posição Y inicial que você definiu no GlbModel.tsx
      //@ts-ignore
      groupRef.current.position.y = props.position[1] + Math.sin(t * 3) * 0.03; // (t * 3) = velocidade, 0.1 = altura

      // Faz ele girar levemente para os lados
      groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
    }
  });

  return (
    // 5. Passe a ref para o <group>
    <group ref={groupRef} {...props} dispose={null}>
      <mesh 
        geometry={nodes.Object_2.geometry} 
        material={materials.Woodstock1Mtl} 
        rotation={[-Math.PI / 2, 0, 0]} 
      />
    </group>
  )
}

useGLTF.preload('/woodstock.glb')