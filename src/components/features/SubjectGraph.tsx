"use client";

import { useEffect, useCallback, useState, useRef, useMemo } from 'react';
import { 
  ReactFlowProvider, 
  useReactFlow, 
  ReactFlow, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge, 
  Handle, 
  Position, 
  Node, 
  Edge,
  MarkerType
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { 
  Search, 
  Network, 
  CheckCircle2, 
  Clock, 
  Hourglass, 
  Lock, 
  ChevronRight, 
  X, 
  Maximize2, 
  Minimize2, 
  BookOpen, 
  Info,
  Layers,
  Sparkles
} from 'lucide-react';
import { PageLoading } from '@/components/ui/LoadingState';

// Acronym and alias dictionary for smart academic search
const ACRONYMS_MAP: Record<string, string[]> = {
  // 1° Año
  "aga": ["álgebra y geometría analítica", "algebra", "aga", "geometria"],
  "ami": ["análisis matemático i", "analisis matematico 1", "am1", "ami"],
  "am1": ["análisis matemático i", "analisis matematico 1", "am1", "ami"],
  "aed": ["algoritmos y estructuras de datos", "algoritmos", "aed", "algo", "estructuras"],
  "aco": ["arquitectura de computadores", "arquitectura", "aco", "arqui"],
  "syd": ["sistemas y procesos de negocio", "sistemas y organizaciones", "spn", "syd", "organizaciones"],
  "spn": ["sistemas y procesos de negocio", "sistemas y organizaciones", "spn", "syd"],
  "iyc": ["ingeniería y sociedad", "sociedad", "iys", "iyc"],
  "fis1": ["física i", "fisica 1", "fis1", "fisi"],
  "qui": ["química general", "quimica", "qui"],
  "ing1": ["inglés i", "ingles 1", "ing1"],

  // 2° Año
  "am2": ["análisis matemático ii", "analisis matematico 2", "am2", "amii"],
  "amii": ["análisis matemático ii", "analisis matematico 2", "am2", "amii"],
  "fis2": ["física ii", "fisica 2", "fis2", "fisii"],
  "ssl": ["sintaxis y semántica de los lenguajes", "sintaxis", "ssl", "semantica"],
  "asi": ["análisis de sistemas de información", "analisis de sistemas", "asi"],
  "so": ["sistemas operativos", "sistemas operativos", "so", "sop"],
  "sop": ["sistemas operativos", "sistemas operativos", "so", "sop"],
  "ppr": ["paradigmas de programación", "paradigmas", "ppr"],
  "est": ["probabilidad y estadística", "estadistica", "probabilidad", "est", "pye"],
  "pye": ["probabilidad y estadística", "estadistica", "probabilidad", "est", "pye"],
  "ing2": ["inglés ii", "ingles 2", "ing2"],

  // 3° Año
  "dsi": ["diseño de sistemas", "diseno de sistemas", "dsi"],
  "com": ["comunicación de datos", "comunicacion de datos", "com", "comu", "datos", "comunicacion"],
  "comu": ["comunicación de datos", "comunicacion de datos", "com", "comu"],
  "gdd": ["gestión de datos", "gestion de datos", "gdd", "bd", "base de datos"],
  "bd": ["gestión de datos", "gestion de datos", "gdd", "bd", "base de datos"],
  "sim": ["modelos y simulación", "simulacion", "modelos", "sim", "mys"],
  "mys": ["modelos y simulación", "simulacion", "modelos", "sim", "mys"],
  "eco": ["economía", "economia", "eco"],
  "adms": ["administración de recursos", "administracion", "adr", "adms"],
  "bda": ["backend de aplicaciones", "backend", "bda"],

  // 4° Año
  "isw": ["ingeniería y calidad de software", "ingenieria de software", "calidad de software", "isw", "isc", "software"],
  "isc": ["ingeniería y calidad de software", "ingenieria de software", "calidad de software", "isw", "isc", "software"],
  "red": ["redes de información", "redes", "red"],
  "redes": ["redes de información", "redes", "red"],
  "leg": ["legislación", "legislacion", "leg"],
  "tdc": ["teoría de control", "teoria de control", "tc", "tdc"],
  "admsi": ["administración de sistemas de información", "admsi", "asi2"],
  "seg": ["seguridad en el desarrollo de software", "seguridad", "ciberseguridad", "seg"],

  // 5° Año
  "ia": ["inteligencia artificial", "ia", "artificial"],
  "pfi": ["proyecto final", "proyecto", "tesis", "pfi"],
  "sig": ["sistemas integrados de gestión", "sig", "erp", "gestion"],
  "gp": ["gestión gerencial", "gestion de proyectos", "gerencial", "gp"],
};

function matchesAcronymOrText(subjectName: string, subjectCode: string | undefined, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase().trim();
  const name = subjectName.toLowerCase();
  const code = (subjectCode || "").toLowerCase();

  // Direct substring in name or code
  if (name.includes(q) || code.includes(q)) return true;

  // Acronym lookup in dictionary
  for (const [acronym, keywords] of Object.entries(ACRONYMS_MAP)) {
    if (q === acronym || acronym.startsWith(q) || q.startsWith(acronym)) {
      if (keywords.some(k => name.includes(k))) return true;
    }
  }

  // Initial letters match (e.g. "cd" -> "Comunicación de Datos")
  const stopWords = ["de", "y", "en", "el", "la", "los", "las", "del", "e", "i", "ii"];
  const initials = name
    .split(/\s+/)
    .filter(word => !stopWords.includes(word))
    .map(word => word[0])
    .join("");

  if (initials.includes(q) || q.includes(initials)) return true;

  return false;
}

const CustomSubjectNode = ({ data, selected }: any) => {
  const isHovered = data.isHovered;
  const isDimmed = data.isDimmed;
  const estado = data.estado || "pendiente";
  const isSelected = selected || isHovered;

  // Status visual mapping
  let statusBorder = "border-slate-800";
  let statusBadgeBg = "bg-slate-800/80 text-slate-400";
  let statusGlow = "";

  if (estado === "aprobada") {
    statusBorder = "border-emerald-500/60";
    statusBadgeBg = "bg-emerald-950/80 text-emerald-400 border border-emerald-500/30";
    statusGlow = isSelected ? "shadow-[0_0_15px_rgba(16,185,129,0.3)] border-emerald-400" : "";
  } else if (estado === "cursando") {
    statusBorder = "border-cyan-500/70";
    statusBadgeBg = "bg-cyan-950/80 text-cyan-300 border border-cyan-500/30";
    statusGlow = isSelected ? "shadow-[0_0_15px_rgba(6,182,212,0.35)] border-cyan-400" : "";
  } else if (estado === "regular") {
    statusBorder = "border-amber-500/60";
    statusBadgeBg = "bg-amber-950/80 text-amber-300 border border-amber-500/30";
    statusGlow = isSelected ? "shadow-[0_0_15px_rgba(245,158,11,0.3)] border-amber-400" : "";
  } else if (isSelected) {
    statusBorder = "border-cyan-400";
    statusGlow = "shadow-[0_0_15px_rgba(56,189,248,0.25)]";
  }

  const opacity = isDimmed ? "opacity-20 pointer-events-none" : "opacity-100";

  return (
    <div 
      className={`w-[210px] p-3 rounded-xl border bg-[#0F131C] ${statusBorder} ${statusGlow} ${opacity} transition-all duration-200 shadow-sm relative group`}
      onMouseEnter={data.onMouseEnter}
      onMouseLeave={data.onMouseLeave}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-cyan-400 !border-none" />
      
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-mono text-[9px] text-slate-400 bg-slate-900 border border-slate-800 px-1.5 py-0.2 rounded font-bold">
          {data.nivel}° Año
        </span>
        <span className={`font-mono text-[9px] px-1.5 py-0.2 rounded font-semibold uppercase ${statusBadgeBg}`}>
          {estado}
        </span>
      </div>

      <h4 className="text-xs font-bold text-white tracking-tight leading-snug line-clamp-2">
        {data.label}
      </h4>

      {data.tipo === "electiva" && (
        <div className="mt-1.5 font-mono text-[9px] text-purple-400">
          Electiva · {data.creditos || 3} créditos
        </div>
      )}

      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-cyan-400 !border-none" />
    </div>
  );
};

const nodeTypes = {
  subjectNode: CustomSubjectNode,
};

const FlowContent = ({ originalData, isPublic = false }: { originalData: any; isPublic?: boolean }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNodeData, setSelectedNodeData] = useState<any | null>(null);
  const [searchText, setSearchText] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [filtroNivel, setFiltroNivel] = useState<number | "all">("all");

  const searchInputRef = useRef<HTMLInputElement>(null);
  const { fitView } = useReactFlow();

  // Global keypress listener: type anywhere to search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable)) {
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key.length === 1 && !e.key.match(/[\x00-\x1F]/)) {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          setSearchText((prev) => prev + e.key);
          setIsDropdownOpen(true);
        }
      } else if (e.key === "Backspace") {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          setSearchText((prev) => prev.slice(0, -1));
          setIsDropdownOpen(true);
        }
      } else if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setHoveredNode(null);
        setSelectedNodeData(null);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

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
      duration: 600,
      padding: 0.3
    });
  }, [originalData, fitView]);

  // Build nodes & edges
  useEffect(() => {
    if (!originalData) return;
    const { materias, correlativas } = originalData;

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

    const newNodes: Node[] = materias.map((m: any) => {
      const peers = materias.filter((x: any) => x.nivel === m.nivel);
      const indexInLevel = peers.findIndex((x: any) => x.id === m.id);
      
      const origX = (m.nivel - 1) * 290;
      const origY = indexInLevel * 95 + 40;
      
      const idStr = m.id.toString();
      const isDimmed = hoveredNode !== null && !connectedNodes.has(idStr);
      const isHovered = hoveredNode === idStr;

      // Filter by level if specified
      const levelMatches = filtroNivel === "all" || m.nivel === Number(filtroNivel);

      return {
        id: idStr,
        type: 'subjectNode',
        position: { x: origX, y: origY },
        hidden: !levelMatches || isDimmed,
        data: { 
          id: m.id,
          label: m.nombre,
          nivel: m.nivel,
          estado: m.estado,
          tipo: m.tipo,
          creditos: m.creditos,
          codigo: m.codigo,
          modalidad: m.modalidad,
          carga_horaria_semanal: m.carga_horaria_semanal,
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
      
      const highlightColor = isApprovedReq ? '#10B981' : '#F59E0B';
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
        labelBgStyle: { fill: '#0A0E17', fillOpacity: 0.95, stroke: '#1E293B' },
        labelBgBorderRadius: 6,
        labelBgPadding: [6, 4],
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isHighlighted ? highlightColor : '#334155',
          width: 14,
          height: 14,
        },
        style: { 
          stroke: isHighlighted ? highlightColor : '#1E293B', 
          strokeWidth: isHighlighted ? 2.5 : 1.2,
          transition: 'all 0.2s ease'
        }
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [originalData, hoveredNode, filtroNivel, setNodes, setEdges]);

  // Search filtered matches
  const searchResults = useMemo(() => {
    if (!originalData?.materias || !searchText.trim()) return [];
    return originalData.materias.filter((m: any) => 
      matchesAcronymOrText(m.nombre, m.codigo?.toString(), searchText)
    );
  }, [originalData, searchText]);

  const handleSelectMateriaFromSearch = (materia: any) => {
    setSearchText(materia.nombre);
    setHoveredNode(materia.id.toString());
    setSelectedNodeData(materia);
    setIsDropdownOpen(false);
    centerNode(materia.id.toString());
  };

  const handleNodeClick = (_: any, node: Node) => {
    const rawMateria = originalData?.materias?.find((m: any) => m.id.toString() === node.id);
    if (hoveredNode === node.id && selectedNodeData) {
      setHoveredNode(null);
      setSelectedNodeData(null);
      fitView({ duration: 600 });
    } else {
      setHoveredNode(node.id);
      setSelectedNodeData(rawMateria || node.data);
      setSearchText(node.data.label as string);
      centerNode(node.id);
    }
  };

  return (
    <div className="w-full h-full relative flex">
      {/* Top Omni-Search and Filter Bar */}
      <div className="absolute top-4 left-4 z-30 flex flex-wrap items-center gap-3 max-w-[calc(100vw-32px)]">
        {/* Omni Search Box with Keypress hint */}
        <div className="relative w-72 sm:w-80">
          <div className="bg-[#0F131C]/95 backdrop-blur-md border border-slate-700/80 rounded-xl flex items-center px-3.5 py-2 shadow-xl focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input 
              ref={searchInputRef}
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setIsDropdownOpen(true);
              }}
              onFocus={() => setIsDropdownOpen(true)}
              placeholder="Buscar nombre o sigla (ej. com, isc, aed)..."
              className="bg-transparent border-none outline-none w-full ml-2 text-xs font-mono text-white placeholder:text-slate-500"
            />
            {searchText ? (
              <button 
                onClick={() => {
                  setSearchText('');
                  setHoveredNode(null);
                  setSelectedNodeData(null);
                }}
                className="text-slate-400 hover:text-white text-xs font-mono px-1"
              >
                ✕
              </button>
            ) : (
              <span className="hidden sm:inline-block text-[9px] font-mono text-slate-500 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded">
                ⌨️ Tipea
              </span>
            )}
          </div>
          
          {/* Autocomplete Dropdown List */}
          {isDropdownOpen && searchText.trim() !== '' && (
            <ul className="absolute top-full left-0 mt-1.5 w-full max-h-64 overflow-y-auto bg-[#0F131C] border border-slate-700 rounded-xl shadow-2xl flex flex-col py-1 z-40">
              {searchResults.map((m: any) => (
                <li 
                  key={m.id}
                  onClick={() => handleSelectMateriaFromSearch(m)}
                  className="px-3.5 py-2.5 hover:bg-slate-800/80 cursor-pointer flex items-center justify-between border-b border-slate-800/50 last:border-0 transition-colors"
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-xs font-bold text-white truncate">{m.nombre}</p>
                    <p className="text-[10px] font-mono text-slate-400">{m.nivel}° Año · {m.tipo}</p>
                  </div>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold shrink-0 ${
                    m.estado === 'aprobada' ? 'bg-emerald-950 text-emerald-400' :
                    m.estado === 'cursando' ? 'bg-cyan-950 text-cyan-400' :
                    m.estado === 'regular' ? 'bg-amber-950 text-amber-400' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {m.estado || 'Pendiente'}
                  </span>
                </li>
              ))}
                
              {searchResults.length === 0 && (
                <li className="px-4 py-3 font-mono text-xs text-slate-500 text-center">
                  Sin coincidencias para "{searchText}"
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Level Filters */}
        <div className="hidden md:flex items-center gap-1 bg-[#0F131C]/90 backdrop-blur-md p-1 rounded-xl border border-slate-700/80 shadow-lg">
          {["all", 1, 2, 3, 4, 5].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFiltroNivel(lvl as any)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                filtroNivel === lvl
                  ? "bg-cyan-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              {lvl === "all" ? "Todos" : `${lvl}°`}
            </button>
          ))}
        </div>

        {/* Legend pills */}
        <div className="hidden xl:flex items-center gap-2 bg-[#0F131C]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 text-[10px] font-mono">
          <span className="flex items-center gap-1 text-emerald-400"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Aprobada</span>
          <span className="flex items-center gap-1 text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-500" /> Cursando</span>
          <span className="flex items-center gap-1 text-amber-400"><span className="w-2 h-2 rounded-full bg-amber-500" /> Regular</span>
          <span className="flex items-center gap-1 text-slate-400"><span className="w-2 h-2 rounded-full bg-slate-600" /> Pendiente</span>
        </div>
      </div>

      {/* Main Flow Canvas */}
      <div className="flex-1 h-full relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={handleNodeClick}
          onPaneClick={() => {
            setHoveredNode(null);
            setSelectedNodeData(null);
            setSearchText('');
            fitView({ duration: 600 });
          }}
          nodeTypes={nodeTypes}
          fitView
          colorMode="dark"
          className="bg-[#090D16]"
          minZoom={0.2}
          maxZoom={2}
          proOptions={{ hideAttribution: true }}
        >
          <Background gap={24} size={1} color="#1E293B" />
        </ReactFlow>
      </div>

      {/* Right Detail Inspection Drawer */}
      {selectedNodeData && (
        <aside className="w-80 sm:w-96 bg-[#0F131C] border-l border-slate-800 p-5 z-40 overflow-y-auto flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
          <div>
            <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="font-mono text-[10px] text-cyan-400 font-bold bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                  {selectedNodeData.nivel}° Año · Plan 2023
                </span>
                <h3 className="text-base font-bold text-white mt-1.5 leading-snug">
                  {selectedNodeData.nombre || selectedNodeData.label}
                </h3>
              </div>
              <button 
                onClick={() => {
                  setSelectedNodeData(null);
                  setHoveredNode(null);
                }}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs font-mono">
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Modalidad:</span>
                <span className="text-white font-bold">{selectedNodeData.modalidad === 'A' ? 'Anual' : selectedNodeData.modalidad || 'Cuatrimestral'}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Tipo:</span>
                <span className="text-white font-bold uppercase">{selectedNodeData.tipo || 'Obligatoria'}</span>
              </div>
              {selectedNodeData.creditos && (
                <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                  <span className="text-slate-400">Créditos:</span>
                  <span className="text-purple-400 font-bold">{selectedNodeData.creditos} U.A.</span>
                </div>
              )}
              <div className="flex justify-between py-1.5 border-b border-slate-800/60">
                <span className="text-slate-400">Estado actual:</span>
                <span className={`font-bold uppercase ${
                  selectedNodeData.estado === 'aprobada' ? 'text-emerald-400' :
                  selectedNodeData.estado === 'cursando' ? 'text-cyan-400' :
                  selectedNodeData.estado === 'regular' ? 'text-amber-400' : 'text-slate-400'
                }`}>
                  {selectedNodeData.estado || 'Pendiente'}
                </span>
              </div>
            </div>

            {/* Prerequisites Section */}
            <div className="mt-6">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Network className="w-3.5 h-3.5 text-cyan-400" /> Correlativas Exigidas
              </h4>
              {originalData?.correlativas?.filter((c: any) => c.target.toString() === selectedNodeData.id.toString()).length === 0 ? (
                <p className="text-xs text-slate-500 font-mono italic">Sin materias previas exigidas (Materia Inicial)</p>
              ) : (
                <div className="space-y-1.5 font-mono text-[11px]">
                  {originalData?.correlativas
                    ?.filter((c: any) => c.target.toString() === selectedNodeData.id.toString())
                    .map((c: any, idx: number) => {
                      const reqMat = originalData?.materias?.find((m: any) => m.id.toString() === c.source.toString());
                      return (
                        <div key={idx} className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                          <span className="text-slate-300 truncate">{reqMat?.nombre || `Materia #${c.source}`}</span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase shrink-0 ${
                            c.estado_requerido === 'aprobada' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                          }`}>
                            {c.estado_requerido}
                          </span>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            {!isPublic ? (
              <a
                href="/dashboard/configurar-horario"
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
              >
                <span>Ver Comisiones y Horarios</span>
                <span>→</span>
              </a>
            ) : (
              <a
                href="/api/auth/google"
                className="w-full bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition shadow-md"
              >
                <span>Ingresar para Guardar Mi Estado</span>
                <span>→</span>
              </a>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};

export default function SubjectGraph({ isPublic = false }: { isPublic?: boolean }) {
  const [loading, setLoading] = useState(true);
  const [originalData, setOriginalData] = useState<any>(null);

  useEffect(() => {
    const url = isPublic ? "/api/progress?public=1" : "/api/progress";
    fetch(url, { cache: "no-store" })
      .then(res => res.json())
      .then((data: any) => {
        if (!data.materias) return;
        setOriginalData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [isPublic]);

  return (
    <div className="w-full h-full min-h-[550px] border-0 lg:border border-slate-800 lg:rounded-2xl overflow-hidden bg-[#090D16] relative">
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#090D16]/90 backdrop-blur-sm">
          <PageLoading 
            icon={Network} 
            label="Cargando Grafo de Correlativas..." 
            sublabel="Mapeando Plan de Estudio 2023 ISI UTN FRC" 
          />
        </div>
      )}
      <ReactFlowProvider>
        <FlowContent originalData={originalData} isPublic={isPublic} />
      </ReactFlowProvider>
    </div>
  );
}
