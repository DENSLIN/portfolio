"use client";

import { useRef, useEffect, useState, useMemo, ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Line } from "@react-three/drei";
import * as THREE from "three";
import { ThreeEvent } from "@react-three/fiber";
import styles from "./NeuralNetworkViz.module.css";
import React from "react";

/* -------------------------------------------------
   RotatingGroup – lives inside Canvas, can use R3F hooks
   ------------------------------------------------- */
interface RotatingGroupProps {
  children: ReactNode;
}
const RotatingGroup = ({ children }: RotatingGroupProps) => {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) {
      const speed = 0.2; // radians per second – tweak to taste
      groupRef.current.rotation.y += speed * delta;          // yaw
      groupRef.current.rotation.x += speed * 0.3 * delta;    // optional pitch
    }
  });
  return <group ref={groupRef}>{children}</group>;
};

/* -------------------------------------------------
   Types for the network
   ------------------------------------------------- */
interface Node {
  id: number;
  position: THREE.Vector3;
}
interface Link {
  source: number;
  target: number;
}

/* -------------------------------------------------
   Configuration constants
   ------------------------------------------------- */
const NODE_COUNT = 80;
const NODE_RADIUS = 0.12;
const LINK_OPACITY = 0.15;
const ACTIVE_LINK_OPACITY = 0.8;
const RIPPLE_DURATION = 2000; // ms

/* -------------------------------------------------
   Helper generators
   ------------------------------------------------- */
function generateNodes(): Node[] {
  const nodes: Node[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    nodes.push({
      id: i,
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      ),
    });
  }
  return nodes;
}
function generateLinks(nodes: Node[]): Link[] {
  const links: Link[] = [];
  nodes.forEach((node) => {
    const targetCount = 2 + Math.floor(Math.random() * 2);
    for (let j = 0; j < targetCount; j++) {
      const target = nodes[Math.floor(Math.random() * nodes.length)];
      if (target.id !== node.id) links.push({ source: node.id, target: target.id });
    }
  });
  return links;
}

/* -------------------------------------------------
   Memoised node map (id → Node)
   ------------------------------------------------- */
const useNodeMap = (nodes: Node[]) =>
  useMemo(() => {
    const map = new Map<number, Node>();
    nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [nodes]);

/* -------------------------------------------------
   Main component
   ------------------------------------------------- */
export default function NeuralNetworkViz() {
  const [nodes] = useState<Node[]>(() => generateNodes());
  const [links] = useState<Link[]>(() => generateLinks(nodes));
  const nodeMap = useNodeMap(nodes);

  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [rippleStart, setRippleStart] = useState<number>(0);

  // State to keep highlighted nodes up to 5 steps
  const [highlighted, setHighlighted] = useState<Set<number>>(new Set());

  const handleNodeClick = (e: ThreeEvent<PointerEvent>, nodeId: number) => {
    // Highlight the clicked node and its neighbours up to 5 steps (BFS)
    const maxDepth = 1;
    const visited = new Set<number>();
    const queue: Array<{ id: number; depth: number }> = [{ id: nodeId, depth: 0 }];
    while (queue.length) {
      const { id, depth } = queue.shift()!;
      if (depth > maxDepth) continue;
      visited.add(id);
      if (depth === maxDepth) continue; // stop expanding deeper
      // Find neighbor ids from links
      const neighborIds = links
        .filter((l) => l.source === id || l.target === id)
        .map((l) => (l.source === id ? l.target : l.source));
      neighborIds.forEach((nid) => {
        if (!visited.has(nid)) {
          queue.push({ id: nid, depth: depth + 1 });
        }
      });
    }
    setHighlighted(visited);
    // Clear any existing ripple timer before setting a new one
    if (rippleTimerRef.current) {
      clearTimeout(rippleTimerRef.current);
      rippleTimerRef.current = null;
    }
    setActiveNode(nodeId);
    setRippleStart(Date.now());
  };

  // Ref to store ripple timeout so we can clear it on new clicks
  const rippleTimerRef = React.useRef<NodeJS.Timeout | null>(null);

  // Reset ripple after the timeout (or clear previous timer on new click)
  useEffect(() => {
    if (activeNode === null) {
      // Clear highlighted nodes when ripple finishes
      setHighlighted(new Set());
      return;
    }
    // Clear any existing timer before setting a new one
    if (rippleTimerRef.current) {
      clearTimeout(rippleTimerRef.current);
    }
    rippleTimerRef.current = setTimeout(() => {
      setActiveNode(null);
      setHighlighted(new Set());
      rippleTimerRef.current = null;
    }, RIPPLE_DURATION);
    return () => {
      if (rippleTimerRef.current) {
        clearTimeout(rippleTimerRef.current);
        rippleTimerRef.current = null;
      }
    };
  }, [activeNode]);

  const getLinkOpacity = (link: Link) => {
    // If either endpoint is in the highlighted set, make it fully visible
    if (highlighted.has(link.source) || highlighted.has(link.target)) {
      return ACTIVE_LINK_OPACITY;
    }
    return LINK_OPACITY;
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>NEXT GEN DEVELEOPER</h1>
      <p className={styles.instruct}>Click on the nodes to interact with the neural network</p>
      <Canvas
        className={styles.canvas}
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        {/* ←←← ROTATING GROUP →→→ */}
        <RotatingGroup>
          {/* Nodes */}
          {nodes.map((node) => (
            <Sphere
              key={node.id}
              args={[NODE_RADIUS, 16, 16]}
              position={node.position}
              onPointerDown={(e) => handleNodeClick(e, node.id)}
            >
              <meshStandardMaterial
                color={highlighted.has(node.id) ? new THREE.Color(0x2944bc) : new THREE.Color(0xc285ed)}
                transparent
                opacity={0.9}
              />
            </Sphere>
          ))}

          {/* Links */}
          {links.map((link, idx) => {
            const sourceNode = nodeMap.get(link.source);
            const targetNode = nodeMap.get(link.target);
            if (!sourceNode || !targetNode) return null;
            return (
              <Line
                key={idx}
                points={[sourceNode.position, targetNode.position]}
                linewidth={1}
                color={new THREE.Color(0x51eaf0)}
                transparent
                opacity={getLinkOpacity(link)}
              />
            );
          })}
        </RotatingGroup>
      </Canvas>

    </div>
  );
}
