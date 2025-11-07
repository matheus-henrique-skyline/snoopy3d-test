//@ts-nocheck
import React, { useEffect } from 'react' // 1. Importe o useEffect
import { useGraph } from '@react-three/fiber'
import { useGLTF, useAnimations } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'

// 2. CERTIFIQUE-SE QUE SEU ARQUIVO 'snoopy.glb' ESTÁ NA PASTA 'public/'
const modelPath = '/snoopy.glb' // <-- Este é o caminho correto no Vite

export function Snoopy(props) {
  const group = React.useRef()
  
  // 3. Use a variável 'modelPath'
  const { scene, animations } = useGLTF(modelPath)
  
  // O clone e o useGraph estão corretos, ótimo trabalho do gltfjsx
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene])
  const { nodes, materials } = useGraph(clone)
  
  // 4. Pegue as 'actions' para dar play
  const { actions } = useAnimations(animations, group)

  // 5. ADICIONE ISTO: Dê play na animação
  useEffect(() => {
    // Isso vai listar todas as animações no console (ex: "walk", "idle", "run")
    console.log('Animações disponíveis:', Object.keys(actions))
    
    // Mude "NOME_DA_ANIMACAO" para o nome que aparecer no console
    // Se for a única, você pode usar: const anim = actions[Object.keys(actions)[0]]
    const anim = actions['Walk'] // <-- Tente 'walk', 'run', 'idle' ou o que aparecer no log
    
    if (anim) {
      anim.play()
    }
    
  }, [actions]) // Rode isso quando as animações carregarem

  return (
    <group ref={group} {...props} dispose={null}>
      {/* O resto do seu código gerado pelo gltfjsx está perfeito... */}
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group name="4b2290708a034ee3a2fa0c97c32c9396fbx" rotation={[Math.PI / 2, 0, 0]}>
            <group name="Object_2">
              <group name="RootNode">
                <group name="snoopy001" position={[0, 0.297, -0.01]} rotation={[-Math.PI / 2, 0, 0]} />
                <group name="rig" position={[0, 0.096, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <group name="Object_6">
                    <primitive object={nodes._rootJoint} />
                    <group name="Object_8" position={[0, 0.297, -0.01]} rotation={[-Math.PI / 2, 0, 0]} />
                    <skinnedMesh name="Object_9" geometry={nodes.Object_9.geometry} material={materials.fur_m} skeleton={nodes.Object_9.skeleton} />
                    <skinnedMesh name="Object_10" geometry={nodes.Object_10.geometry} material={materials.misc_m} skeleton={nodes.Object_10.skeleton} />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

// 6. Use o mesmo caminho correto aqui
useGLTF.preload(modelPath)