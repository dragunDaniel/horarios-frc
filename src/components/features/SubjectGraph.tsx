"use client";
import { useEffect, useCallback, useState } from 'react';

import { ReactFlowProvider, useReactFlow, ReactFlow, Background, useNodesState, useEdgesState, addEdge, Handle, Position, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Search } from 'lucide-react';

const CustomSubjectNode = ({ data, selected }: any) => {
  const isHovered = data.isHovered;
  const isDimmed = data.isDimmed;
  
  const opacity = isDimmed ? 'opacity-20' : 'opacity-100';
  const border = (isHovered || selected) ? 'border-primary' : 'border-outline-variant';
  const bg = (isHovered || selected) ? 'bg-surface-container-highest' : 'bg-surface-container-lowest';
  const textColor = (isHovered || selected) ? 'text-primary' : 'text-on-surface-variant';

  return (
    <div 
      className={`w-[180px] p-3 rounded border ${border} ${bg} ${opacity} transition-all duration-300 shadow-sm relative group bg-surface-container`}
      onMouseEnter={data.onMouseEnter}
      onMouseLeave={data.onMouseLeave}
    >
      <Handle type="target" position={Position.Left} className="w-1 h-1 !bg-transparent !border-none" />
      <h4 className={`text-xs font-mono tracking-tight ${textColor}`}>{data.label}</h4>
      <Handle type="source" position={Position.Right} className="w-1 h-1 !bg-transparent !border-none" />
    </div>
  );
};

const nodeTypes = {
  subjectNode: CustomSubjectNode,
};

const FlowContent = ({ originalData, setOriginalData, loading, setLoading }: any) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchText, setSearchText] = useState('');
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  
  const { setCenter, fitView } = useReactFlow();

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // Center node function
  const centerNode = useCallback((nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      setCenter(node.position.x + 90, node.position.y + 40, { duration: 800, zoom: 1.2 });
    }
  }, [nodes, setCenter]);

  // Search logic via Select
  useEffect(() => {
    if (!searchQuery) return;
    const foundNode = nodes.find(n => n.id === searchQuery);
    if (foundNode) {
      setHoveredNode(foundNode.id);
      centerNode(foundNode.id);
    }
  }, [searchQuery, nodes, centerNode]);

  useEffect(() => {
    if (!originalData) return;
    const { materias, correlativas } = originalData;

    // Calculate connected edges and nodes for hover effect
    const connectedEdges = new Set<string>();
    const connectedNodes = new Set<string>();
    
    if (hoveredNode) {
      connectedNodes.add(hoveredNode);
      correlativas.forEach((c: any) => {
        if (c.source.toString() === hoveredNode || c.target.toString() === hoveredNode) {
          connectedEdges.add(`e${c.source}-${c.target}`);
          connectedNodes.add(c.source.toString());
          connectedNodes.add(c.target.toString());
        }
      });
    }

    let hoveredOrigX = 0;
    let hoveredOrigY = 0;
    const prereqs: string[] = [];
    const dependents: string[] = [];
    
    if (hoveredNode) {
      const hNode = materias.find((x: any) => x.id.toString() === hoveredNode);
      if (hNode) {
         const peers = materias.filter((x: any) => x.nivel === hNode.nivel);
         const indexInLevel = peers.findIndex((x: any) => x.id === hNode.id);
         hoveredOrigX = (hNode.nivel - 1) * 250;
         hoveredOrigY = indexInLevel * 80 + 50;
      }
      
      correlativas.forEach((c: any) => {
        if (c.target.toString() === hoveredNode) prereqs.push(c.source.toString());
        if (c.source.toString() === hoveredNode) dependents.push(c.target.toString());
      });
    }

    const newNodes: Node[] = materias.map((m: any) => {
      const peers = materias.filter((x: any) => x.nivel === m.nivel);
      const indexInLevel = peers.findIndex((x: any) => x.id === m.id);
      
      const origX = (m.nivel - 1) * 250;
      const origY = indexInLevel * 80 + 50;
      let x = origX;
      let y = origY;
      
      const idStr = m.id.toString();
      const isDimmed = hoveredNode !== null && !connectedNodes.has(idStr);
      const isHovered = hoveredNode === idStr;

      if (hoveredNode && !isDimmed) {
         if (isHovered) {
             x = hoveredOrigX;
             y = hoveredOrigY;
         } else if (prereqs.includes(idStr)) {
             const idx = prereqs.indexOf(idStr);
             const total = prereqs.length;
             x = hoveredOrigX - 300;
             y = hoveredOrigY + (idx - (total - 1) / 2) * 90;
         } else if (dependents.includes(idStr)) {
             const idx = dependents.indexOf(idStr);
             const total = dependents.length;
             x = hoveredOrigX + 300;
             y = hoveredOrigY + (idx - (total - 1) / 2) * 90;
         }
      }

      return {
        id: idStr,
        type: 'subjectNode',
        position: { x, y },
        className: 'transition-transform duration-500 ease-in-out cursor-pointer',
        hidden: isDimmed,
        data: { 
          label: m.nombre,
          isHovered,
          isDimmed,
        },
      };
    });

    const newEdges: Edge[] = correlativas.map((c: any) => {
      const edgeId = `e${c.source}-${c.target}`;
      const isDimmed = hoveredNode !== null && !connectedEdges.has(edgeId);
      const isHighlighted = hoveredNode !== null && connectedEdges.has(edgeId);
      
      const reqState = c.estado_requerido || 'aprobada';
      const isApprovedReq = reqState === 'aprobada';
      const isSourceHovered = c.source.toString() === hoveredNode;
      
      const highlightColor = isApprovedReq ? '#4ade80' : '#facc15';
      const labelText = isSourceHovered 
        ? (isApprovedReq ? 'Habilita si Aprobada' : 'Habilita si Regular')
        : (isApprovedReq ? 'Requiere Aprobada' : 'Requiere Regular');
      
      return {
        id: edgeId,
        source: c.source.toString(),
        target: c.target.toString(),
        animated: isHighlighted,
        hidden: isDimmed,
        label: isHighlighted ? labelText : undefined,
        labelStyle: { fill: highlightColor, fontWeight: 700, fontSize: 10, fontFamily: 'monospace' },
        labelBgStyle: { fill: '#0a0a0a', fillOpacity: 0.8, stroke: '#333' },
        labelBgBorderRadius: 4,
        labelBgPadding: [4, 2],
        style: { 
          stroke: isHighlighted ? highlightColor : '#333333', 
          strokeWidth: isHighlighted ? 2 : 1,
          opacity: 1,
          transition: 'all 0.3s ease'
        }
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [originalData, hoveredNode, setNodes, setEdges]);

  const handleNodeClick = (_: any, node: Node) => {
    if (hoveredNode === node.id) {
      setHoveredNode(null);
      setTimeout(() => fitView({ duration: 800 }), 50);
    } else {
      setHoveredNode(node.id);
      setSearchQuery(node.id);
      setSearchText(node.data.label as string);
      centerNode(node.id);
    }
  };

  return (
    <>
      <div className="absolute top-4 left-4 z-10 w-64 max-w-[calc(100vw-32px)] bg-surface-container/90 backdrop-blur-sm border border-outline-variant rounded-full flex items-center px-4 py-2 shadow-lg">
        <Search className="w-4 h-4 text-on-surface-variant shrink-0" />
        <input 
            type="text"
            list="materias-list"
            value={searchText}
            onChange={(e) => {
              const val = e.target.value;
              setSearchText(val);
              const match = originalData?.materias?.find((m: any) => m.nombre === val);
              if (match) {
                setSearchQuery(match.id.toString());
              } else {
                setSearchQuery('');
              }
            }}
            placeholder="Buscar materia..."
            className="bg-transparent border-none outline-none w-full ml-2 font-mono text-[11px] text-primary"
          />
          <datalist id="materias-list">
            {originalData?.materias?.map((m: any) => (
              <option key={m.id} value={m.nombre} />
            ))}
          </datalist>
      </div>
      <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={handleNodeClick}
          onPaneClick={() => {
            setHoveredNode(null);
            setSearchQuery('');
            fitView({ duration: 800 });
          }}
          nodeTypes={nodeTypes}
          fitView
          colorMode={isDark ? "dark" : "light"}
          className="bg-background"
          minZoom={0.2}
          proOptions={{ hideAttribution: true }}
        >
        <Background gap={20} size={1} />
      </ReactFlow>
    </>
  );
};

export default function SubjectGraph() {
  const [loading, setLoading] = useState(true);
  const [originalData, setOriginalData] = useState<any>(null);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (!data.materias) return;
        setOriginalData(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="w-full h-full min-h-[600px] lg:border border-outline-variant lg:rounded-xl overflow-hidden bg-background relative">
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/80 font-mono text-sm text-on-surface-variant">
          Generando grafo...
        </div>
      )}
      <ReactFlowProvider>
        <FlowContent originalData={originalData} setOriginalData={setOriginalData} loading={loading} setLoading={setLoading} />
      </ReactFlowProvider>
    </div>
  );
}
