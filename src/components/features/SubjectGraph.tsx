"use client";

import { useEffect, useCallback, useState } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
  Node,
  Edge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CheckCircle2, Clock, Hourglass, Lock } from 'lucide-react';

const CustomSubjectNode = ({ data }: any) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'aprobada':
        return { 
          borderColor: 'border-[#4ade80]', 
          bg: 'bg-[#4ade80]/10', 
          icon: <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
        };
      case 'regular':
        return { 
          borderColor: 'border-[#facc15]', 
          bg: 'bg-[#facc15]/10', 
          icon: <Hourglass className="w-4 h-4 text-[#facc15]" />
        };
      case 'cursando':
        return { 
          borderColor: 'border-[#3D8BFF]', 
          bg: 'bg-[#3D8BFF]/10', 
          icon: <Clock className="w-4 h-4 text-[#3D8BFF]" />
        };
      default: // pendiente
        return { 
          borderColor: 'border-outline-variant', 
          bg: 'bg-surface-container', 
          icon: <Lock className="w-4 h-4 text-outline" />,
          opacity: 'opacity-70'
        };
    }
  };

  const config = getStatusConfig(data.status);

  return (
    <div className={`w-[250px] p-4 rounded-lg border-2 ${config.borderColor} ${config.bg} ${config.opacity || ''} shadow-sm shadow-black/40 relative group bg-surface-container hover:-translate-y-1 transition-transform duration-200`}>
      <Handle type="target" position={Position.Left} className="w-2 h-2 !bg-outline-variant" />
      
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm text-on-surface-variant font-bold">{data.codigo}</span>
        {config.icon}
      </div>
      <h4 className="text-sm font-bold text-on-surface mb-1">{data.label}</h4>
      <p className="text-xs text-on-surface-variant">{data.details}</p>
      
      <Handle type="source" position={Position.Right} className="w-2 h-2 !bg-outline-variant" />
    </div>
  );
};

const nodeTypes = {
  subjectNode: CustomSubjectNode,
};

export default function SubjectGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(true);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (!data.materias) return;

        // Auto layout logic (naive row/col based on level for MVP)
        const newNodes: Node[] = data.materias.map((m: any, i: number) => {
          // Find how many items exist in this level before this one
          const peers = data.materias.filter((x: any) => x.nivel === m.nivel);
          const indexInLevel = peers.findIndex((x: any) => x.id === m.id);

          return {
            id: m.id.toString(),
            type: 'subjectNode',
            position: { x: (m.nivel - 1) * 350, y: indexInLevel * 150 + 100 },
            data: { 
              label: m.nombre, 
              codigo: m.codigo?.toString().padStart(2, '0') || m.id, 
              status: m.estado, 
              details: `${m.modalidad === 'A' ? 'Anual' : 'Cuatrimestral'} • ${m.carga_horaria_semanal} hs` 
            },
          };
        });

        const getEdgeColor = (sourceId: string) => {
          const sourceNode = data.materias.find((m:any) => m.id.toString() === sourceId);
          if(sourceNode?.estado === 'aprobada') return '#4ade80';
          if(sourceNode?.estado === 'regular') return '#facc15';
          return '#414754';
        };

        const newEdges: Edge[] = data.correlativas.map((c: any) => ({
          id: `e${c.source}-${c.target}`,
          source: c.source.toString(),
          target: c.target.toString(),
          animated: true,
          style: { stroke: getEdgeColor(c.source.toString()), strokeWidth: 2 }
        }));

        setNodes(newNodes);
        setEdges(newEdges);
        setLoading(false);
      })
      .catch(console.error);
  }, [setNodes, setEdges]);

  return (
    <div className="w-full h-[600px] border border-outline-variant rounded-xl overflow-hidden bg-background relative">
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/80 text-on-surface-variant font-bold">
          Cargando Plan de Estudios...
        </div>
      )}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        colorMode="dark"
        className="bg-background"
      >
        <Background color="#2a2a2a" gap={16} />
        <Controls className="bg-surface-container border-outline-variant fill-on-surface" />
      </ReactFlow>

      {/* Legend */}
      <div className="absolute top-4 left-4 z-10 flex gap-4 p-3 bg-surface-container/90 backdrop-blur-md rounded-lg border border-outline-variant shadow-lg shadow-black/20">
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#4ade80]"></div><span className="text-xs text-on-surface">Aprobada</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#facc15]"></div><span className="text-xs text-on-surface">Regular</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#3D8BFF]"></div><span className="text-xs text-on-surface">Cursando</span></div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#414754]"></div><span className="text-xs text-on-surface">Pendiente</span></div>
      </div>
    </div>
  );
}
