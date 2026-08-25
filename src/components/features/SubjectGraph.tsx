"use client";

import { useCallback } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Handle,
  Position,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { CheckCircle2, Clock, Hourglass, Lock } from 'lucide-react';

// Componente Node personalizado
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

const initialNodes = [
  {
    id: '1',
    type: 'subjectNode',
    position: { x: 0, y: 100 },
    data: { label: 'Análisis Matemático I', codigo: '01', status: 'aprobada', details: 'Anual • 6 hs' },
  },
  {
    id: '2',
    type: 'subjectNode',
    position: { x: 0, y: 250 },
    data: { label: 'Álgebra y Geometría Analítica', codigo: '02', status: 'aprobada', details: 'Anual • 5 hs' },
  },
  {
    id: '3',
    type: 'subjectNode',
    position: { x: 350, y: 175 },
    data: { label: 'Análisis Matemático II', codigo: '11', status: 'regular', details: 'Anual • 5 hs' },
  },
  {
    id: '4',
    type: 'subjectNode',
    position: { x: 350, y: 350 },
    data: { label: 'Física I', codigo: '12', status: 'cursando', details: 'Anual • 5 hs' },
  },
  {
    id: '5',
    type: 'subjectNode',
    position: { x: 700, y: 175 },
    data: { label: 'Física II', codigo: '21', status: 'pendiente', details: 'Anual • 5 hs' },
  },
];

const initialEdges = [
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#4ade80', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#4ade80', strokeWidth: 2 } },
  { id: 'e3-5', source: '3', target: '5', animated: true, style: { stroke: '#facc15', strokeWidth: 2 } },
];

export default function SubjectGraph() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  return (
    <div className="w-full h-[600px] border border-outline-variant rounded-xl overflow-hidden bg-background relative">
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
