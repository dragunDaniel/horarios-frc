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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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
    if (!originalData) return;
    const connectedNodesIds = new Set<string>();
    connectedNodesIds.add(nodeId);
    
    originalData.correlativas.forEach((c: any) => {
      if (c.source.toString() === nodeId || c.target.toString() === nodeId) {
        connectedNodesIds.add(c.source.toString());
        connectedNodesIds.add(c.target.toString());
      }
    });
    
    fitView({
      nodes: Array.from(connectedNodesIds).map(id => ({ id })),
      duration: 800,
      padding: 0.2
    });
  }, [originalData, fitView]);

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
      
      // Google-style vivid colors
          const highlightColor = isApprovedReq ? '#0f9d58' : '#f4b400';
          const labelText = isApprovedReq ? 'A' : 'R';
          
          const baseStroke = isDark ? '#333333' : '#cbd5e1';
          const bgFill = isDark ? '#111111' : '#ffffff';
          const bgStroke = isDark ? '#333333' : '#e2e8f0';
          
          return {
            id: edgeId,
            source: c.source.toString(),
            target: c.target.toString(),
            animated: true,
            hidden: isDimmed,
            label: isHighlighted ? labelText : undefined,
            labelStyle: { fill: highlightColor, fontWeight: 800, fontSize: 12, fontFamily: 'monospace' },
            labelBgStyle: { fill: bgFill, fillOpacity: 1, stroke: highlightColor, strokeWidth: 1.5 },
            labelBgBorderRadius: 10,
            labelBgPadding: [6, 4],
            style: { 
              stroke: isHighlighted ? highlightColor : baseStroke, 
              strokeWidth: isHighlighted ? 2.5 : 1.5,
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
      <div className="absolute top-4 left-4 z-20 w-64 max-w-[calc(100vw-32px)]">
          <div className="bg-surface-container/90 backdrop-blur-sm border border-outline-variant rounded-full flex items-center px-4 py-2 shadow-lg">
            <Search className="w-4 h-4 text-on-surface-variant shrink-0" />
            <input 
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
              placeholder="Buscar materia..."
              className="bg-transparent border-none outline-none w-full ml-2 font-mono text-[11px] text-primary"
            />
          </div>
          
          {isDropdownOpen && searchText.trim() !== '' && (
            <ul className="absolute top-full left-0 mt-2 w-full max-h-60 overflow-y-auto bg-surface-container border border-outline-variant rounded-xl shadow-xl flex flex-col py-1 z-30 hide-scrollbar">
              {originalData?.materias
                ?.filter((m: any) => m.nombre.toLowerCase().includes(searchText.toLowerCase()))
                .map((m: any) => (
                  <li 
                    key={m.id}
                    onClick={() => {
                      setSearchText(m.nombre);
                      setSearchQuery(m.id.toString());
                      setIsDropdownOpen(false);
                    }}
                    className="px-4 py-3 font-mono text-[11px] text-on-surface hover:bg-surface-variant cursor-pointer truncate border-b border-outline-variant/30 last:border-0"
                  >
                    {m.nombre}
                  </li>
                ))}
                
              {originalData?.materias?.filter((m: any) => m.nombre.toLowerCase().includes(searchText.toLowerCase())).length === 0 && (
                <li className="px-4 py-3 font-mono text-[11px] text-on-surface-variant text-center">
                  Sin resultados
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="absolute bottom-4 left-4 z-20 bg-surface-container/90 backdrop-blur-sm border border-outline-variant rounded-lg p-3 shadow-lg flex flex-col gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-2 text-on-surface">
            <span className="w-3 h-3 rounded-full bg-[#0f9d58]"></span>
            <span>Requiere Aprobada (A)</span>
          </div>
          <div className="flex items-center gap-2 text-on-surface">
            <span className="w-3 h-3 rounded-full bg-[#f4b400]"></span>
            <span>Requiere Regular (R)</span>
          </div>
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
