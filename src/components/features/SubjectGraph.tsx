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
  MarkerType,
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type EdgeProps
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Search, Network, CheckCircle2, Clock, Hourglass, Lock, Sparkles, BookOpen, ZoomIn, ZoomOut, Crosshair } from 'lucide-react';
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

  if (name.includes(q) || code.includes(q)) return true;

  for (const [acronym, keywords] of Object.entries(ACRONYMS_MAP)) {
    if (q === acronym || acronym.startsWith(q) || q.startsWith(acronym)) {
      if (keywords.some(k => name.includes(k))) return true;
    }
  }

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
  const isPublic = data.isPublic;
  const isDark = data.isDark;
  const estado = isPublic ? "publico" : (data.estado || "pendiente");
  const isSelected = selected || isHovered;

  let badgeBorder = isDark ? "border-white/[0.08]" : "border-slate-200/80";
  let badgeBg = isDark ? "bg-slate-900/90" : "bg-white/95";
  let statusBadge = null;
  let glowEffect = "";

  if (!isPublic) {
    if (estado === "aprobada") {
      badgeBorder = "border-emerald-500/50 dark:border-emerald-500/40";
      badgeBg = isDark ? "bg-emerald-950/30" : "bg-emerald-50/90";
      glowEffect = isSelected ? "shadow-[0_0_18px_rgba(16,185,129,0.35)] ring-2 ring-emerald-500" : "";
      statusBadge = (
        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold shrink-0">
          Aprobada
        </span>
      );
    } else if (estado === "cursando") {
      badgeBorder = "border-cyan-500/50 dark:border-cyan-500/40";
      badgeBg = isDark ? "bg-cyan-950/30" : "bg-cyan-50/90";
      glowEffect = isSelected ? "shadow-[0_0_18px_rgba(6,182,212,0.35)] ring-2 ring-cyan-500" : "";
      statusBadge = (
        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-bold shrink-0">
          Cursando
        </span>
      );
    } else if (estado === "regular") {
      badgeBorder = "border-amber-500/50 dark:border-amber-500/40";
      badgeBg = isDark ? "bg-amber-950/30" : "bg-amber-50/90";
      glowEffect = isSelected ? "shadow-[0_0_18px_rgba(245,158,11,0.35)] ring-2 ring-amber-500" : "";
      statusBadge = (
        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold shrink-0">
          Regular
        </span>
      );
    } else {
      statusBadge = (
        <span className="font-mono text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
          Pendiente
        </span>
      );
    }
  }

  if (isSelected && !glowEffect) {
    badgeBorder = "border-primary";
    glowEffect = isDark ? "shadow-[0_0_18px_rgba(59,130,246,0.35)] ring-2 ring-primary" : "shadow-[0_0_18px_rgba(37,99,235,0.25)] ring-2 ring-primary";
  }

  return (
    <div 
      className={`w-[210px] h-[66px] px-3.5 py-2.5 rounded-xl border ${badgeBg} ${badgeBorder} ${glowEffect} ${
        isDimmed ? 'opacity-20 pointer-events-none' : 'opacity-100'
      } transition-all duration-300 shadow-sm backdrop-blur-md flex flex-col justify-between select-none relative`}
    >
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-primary !border-none" />
      
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 uppercase font-semibold">
          {data.nivel ? `${data.nivel}º Año` : 'Materia'}
        </span>
        {statusBadge}
      </div>

      <div className="font-sans font-bold text-slate-900 dark:text-slate-100 text-[11px] leading-tight line-clamp-2">
        {data.label}
      </div>

      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-primary !border-none" />
    </div>
  );
};

const nodeTypes = {
  subjectNode: CustomSubjectNode,
};

const CustomSubjectEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  data,
}: EdgeProps) => {
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const label = data?.label as string | undefined;
  const isApprovedReq = data?.isApprovedReq as boolean;
  const isDark = data?.isDark as boolean;
  const isHighlighted = data?.isHighlighted as boolean;

  return (
    <>
      <BaseEdge id={id} path={edgePath} markerEnd={markerEnd} style={style} />
      {label && isHighlighted && (
        <EdgeLabelRenderer>
          <div
            style={{
              position: 'absolute',
              transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
              pointerEvents: 'all',
              zIndex: 1000,
            }}
            className="nodrag nopan select-none"
          >
            <div
              className={`px-2.5 py-1 rounded-xl text-[10px] font-mono font-bold tracking-tight border shadow-xl backdrop-blur-md whitespace-nowrap transition-all duration-200 ${
                isApprovedReq
                  ? isDark
                    ? 'bg-slate-950/95 text-emerald-400 border-emerald-500/90 shadow-emerald-950/70'
                    : 'bg-white/95 text-emerald-700 border-emerald-500 shadow-emerald-200/50'
                  : isDark
                    ? 'bg-slate-950/95 text-amber-400 border-amber-500/90 shadow-amber-950/70'
                    : 'bg-white/95 text-amber-700 border-amber-500 shadow-amber-200/50'
              }`}
            >
              {label}
            </div>
          </div>
        </EdgeLabelRenderer>
      )}
    </>
  );
};

const edgeTypes = {
  subjectEdge: CustomSubjectEdge,
};

const FlowContent = ({ originalData, isPublic = false }: { originalData: any; isPublic?: boolean }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isDark, setIsDark] = useState(true);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const { fitView, zoomIn, zoomOut } = useReactFlow();

  // Search filtered matches
  const searchResults = useMemo(() => {
    if (!originalData?.materias || !searchText.trim()) return [];
    return originalData.materias.filter((m: any) => 
      matchesAcronymOrText(m.nombre, m.codigo?.toString(), searchText)
    );
  }, [originalData, searchText]);

  // Robust theme observer to keep ReactFlow canvas 100% in sync with Light/Dark mode
  useEffect(() => {
    const updateTheme = () => {
      const isDarkMode = document.documentElement.classList.contains("dark");
      setIsDark(isDarkMode);
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const handleSelectMateriaFromSearch = useCallback((materia: any) => {
    if (!materia) return;
    setSearchText(materia.nombre);
    setHoveredNode(materia.id.toString());
    setIsDropdownOpen(false);
  }, []);

  // Global keypress listener: type anywhere to search, navigate with arrows, and select with Enter
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInputActive = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);

      if (e.key === "ArrowDown") {
        if (searchResults.length > 0) {
          e.preventDefault();
          setSelectedIndex((prev) => Math.min(prev + 1, searchResults.length - 1));
          setIsDropdownOpen(true);
        }
        return;
      }

      if (e.key === "ArrowUp") {
        if (searchResults.length > 0) {
          e.preventDefault();
          setSelectedIndex((prev) => Math.max(prev - 1, 0));
          setIsDropdownOpen(true);
        }
        return;
      }

      if (e.key === "Enter") {
        if (isDropdownOpen && searchResults.length > 0) {
          e.preventDefault();
          const targetMateria = searchResults[selectedIndex] || searchResults[0];
          handleSelectMateriaFromSearch(targetMateria);
        }
        return;
      }

      if (e.key === "Escape") {
        setIsDropdownOpen(false);
        setHoveredNode(null);
        setSearchText('');
        return;
      }

      if (isInputActive) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key.length === 1 && !e.key.match(/[\x00-\x1F]/)) {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          setSearchText((prev) => prev + e.key);
          setSelectedIndex(0);
          setIsDropdownOpen(true);
        }
      } else if (e.key === "Backspace") {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
          setSearchText((prev) => prev.slice(0, -1));
          setSelectedIndex(0);
          setIsDropdownOpen(true);
        }
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [searchResults, selectedIndex, isDropdownOpen, handleSelectMateriaFromSearch]);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  // Build Dynamic Flow Layout (Center focus with Prerequisites left, Dependents right)
  useEffect(() => {
    if (!originalData) return;
    const { materias, correlativas } = originalData;

    const connectedEdges = new Set<string>();
    const connectedNodes = new Set<string>();
    
    let hoveredOrigX = 0;
    let hoveredOrigY = 0;
    const prereqs: string[] = [];
    const dependents: string[] = [];

    const COLUMN_GAP = 340;
    const ROW_GAP = 96;
    const SPREAD_X = 460;
    const SPREAD_Y = 115;

    if (hoveredNode) {
      connectedNodes.add(hoveredNode);
      const hNode = materias.find((x: any) => x.id.toString() === hoveredNode);
      if (hNode) {
        const peers = materias.filter((x: any) => x.nivel === hNode.nivel);
        const indexInLevel = peers.findIndex((x: any) => x.id === hNode.id);
        hoveredOrigX = (hNode.nivel - 1) * COLUMN_GAP;
        hoveredOrigY = indexInLevel * ROW_GAP + 50;
      }

      correlativas.forEach((c: any) => {
        if (c.source.toString() === hoveredNode || c.target.toString() === hoveredNode) {
          connectedEdges.add(`e${c.source}-${c.target}`);
          connectedNodes.add(c.source.toString());
          connectedNodes.add(c.target.toString());
          if (c.target.toString() === hoveredNode) prereqs.push(c.source.toString());
          if (c.source.toString() === hoveredNode) dependents.push(c.target.toString());
        }
      });
    }

    const newNodes: Node[] = materias.map((m: any) => {
      const peers = materias.filter((x: any) => x.nivel === m.nivel);
      const indexInLevel = peers.findIndex((x: any) => x.id === m.id);
      
      const origX = (m.nivel - 1) * COLUMN_GAP;
      const origY = indexInLevel * ROW_GAP + 50;
      let x = origX;
      let y = origY;
      
      const idStr = m.id.toString();
      const isDimmed = hoveredNode !== null && !connectedNodes.has(idStr);
      const isHovered = hoveredNode === idStr;

      // Dynamic layout alignment when focused with wide generous spacing
      if (hoveredNode && !isDimmed) {
        if (isHovered) {
          x = hoveredOrigX;
          y = hoveredOrigY;
        } else if (prereqs.includes(idStr)) {
          const idx = prereqs.indexOf(idStr);
          const total = prereqs.length;
          x = hoveredOrigX - SPREAD_X;
          y = hoveredOrigY + (idx - (total - 1) / 2) * SPREAD_Y;
        } else if (dependents.includes(idStr)) {
          const idx = dependents.indexOf(idStr);
          const total = dependents.length;
          x = hoveredOrigX + SPREAD_X;
          y = hoveredOrigY + (idx - (total - 1) / 2) * SPREAD_Y;
        }
      }

      return {
        id: idStr,
        type: 'subjectNode',
        position: { x, y },
        className: 'transition-transform duration-500 ease-in-out cursor-pointer',
        hidden: isDimmed,
        data: { 
          id: m.id,
          label: m.nombre,
          nivel: m.nivel,
          estado: m.estado,
          tipo: m.tipo,
          codigo: m.codigo,
          isPublic,
          isDark,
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
      
      const baseStroke = isDark ? '#334155' : '#cbd5e1';
      const bgFill = isDark ? '#090d16' : '#ffffff';
      const bgStroke = isDark ? (isApprovedReq ? '#059669' : '#d97706') : (isApprovedReq ? '#10b981' : '#f59e0b');

      return {
        id: edgeId,
        type: 'subjectEdge',
        source: c.source.toString(),
        target: c.target.toString(),
        animated: true,
        hidden: isDimmed,
        data: {
          label: isHighlighted ? labelText : undefined,
          isApprovedReq,
          isDark,
          isHighlighted,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: isHighlighted ? highlightColor : baseStroke,
          width: 14,
          height: 14,
        },
        style: { 
          stroke: isHighlighted ? highlightColor : baseStroke, 
          strokeWidth: isHighlighted ? 2.5 : 1.3,
          transition: 'all 0.3s ease'
        }
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);

    // Reliable autocenter when node focus changes
    const timer = setTimeout(() => {
      if (hoveredNode) {
        const clusterNodeIds = [hoveredNode, ...prereqs, ...dependents];
        fitView({
          nodes: clusterNodeIds.map((id) => ({ id })),
          duration: 600,
          padding: 0.35,
        });
      } else {
        fitView({ duration: 600, padding: 0.12 });
      }
    }, 120);

    return () => clearTimeout(timer);
  }, [originalData, hoveredNode, isDark, isPublic, fitView, setNodes, setEdges]);

  const handleNodeClick = (_: any, node: Node) => {
    if (hoveredNode === node.id) {
      setHoveredNode(null);
      setSearchText('');
    } else {
      setHoveredNode(node.id);
      setSearchText(node.data.label as string);
    }
  };

  return (
    <div className="absolute inset-0 w-full h-full flex flex-col bg-slate-50 dark:bg-[#090D16] overflow-hidden select-none">
      {/* Top Omni-Search Box */}
      <div className="absolute top-4 left-4 z-30 w-72 sm:w-80 max-w-[calc(100vw-32px)]">
        <div className="bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.08] rounded-2xl flex items-center px-3.5 py-2 shadow-xl shadow-black/10 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input 
            ref={searchInputRef}
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setSelectedIndex(0);
              setIsDropdownOpen(true);
            }}
            onFocus={() => setIsDropdownOpen(true)}
            placeholder="Buscar materia o sigla (ej. com, isc)..."
            className="bg-transparent border-none outline-none w-full ml-2 text-xs font-mono text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
          {searchText && (
            <button 
              onClick={() => {
                setSearchText('');
                setHoveredNode(null);
                setSelectedIndex(0);
              }}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-mono px-1"
            >
              ✕
            </button>
          )}
        </div>
        
        {/* Autocomplete Dropdown List with Keyboard Support */}
        {isDropdownOpen && searchText.trim() !== '' && (
          <ul className="absolute top-full left-0 mt-1.5 w-full max-h-64 overflow-y-auto bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-black/[0.08] dark:border-white/[0.08] rounded-2xl shadow-2xl flex flex-col py-1 z-40 hide-scrollbar">
            {searchResults.map((m: any, idx: number) => {
              const isItemFocused = idx === selectedIndex;
              return (
                <li 
                  key={m.id}
                  onClick={() => handleSelectMateriaFromSearch(m)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`px-3.5 py-2.5 cursor-pointer flex items-center justify-between border-b border-black/[0.04] dark:border-white/[0.04] last:border-0 transition-colors ${
                    isItemFocused 
                      ? 'bg-primary/10 border-l-4 border-l-primary text-primary font-bold dark:bg-primary/20' 
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <p className={`text-xs truncate ${isItemFocused ? 'text-primary font-bold' : 'text-slate-900 dark:text-slate-100 font-semibold'}`}>
                      {m.nombre}
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">{m.nivel}° Año</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isItemFocused && (
                      <span className="text-[9px] font-mono font-bold text-primary bg-primary/15 border border-primary/30 px-1.5 py-0.5 rounded">
                        ↵ Enter
                      </span>
                    )}
                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded uppercase font-bold ${
                      m.estado === 'aprobada' ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' :
                      m.estado === 'cursando' ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400' :
                      m.estado === 'regular' ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}>
                      {m.estado || 'Pendiente'}
                    </span>
                  </div>
                </li>
              );
            })}
              
            {searchResults.length === 0 && (
              <li className="px-4 py-3 font-mono text-xs text-slate-400 text-center">
                Sin coincidencias para "{searchText}"
              </li>
            )}
          </ul>
        )}
      </div>

      {/* Main Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={() => {
          setHoveredNode(null);
          setSearchText('');
        }}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
        fitViewOptions={{ padding: 0.12 }}
        colorMode={isDark ? "dark" : "light"}
        className="w-full h-full"
        minZoom={0.15}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background gap={24} size={1} color={isDark ? "#1E293B" : "#cbd5e1"} />
      </ReactFlow>

      {/* Floating Canvas Controls (Positioned cleanly for mobile portrait, landscape & desktop) */}
      <div className="absolute bottom-16 landscape:bottom-12 lg:bottom-6 right-3 sm:right-4 z-30 flex items-center gap-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-1 sm:p-1.5 rounded-2xl border border-black/[0.08] dark:border-white/[0.08] shadow-2xl select-none">
        <button
          type="button"
          onClick={() => zoomOut({ duration: 300 })}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-all font-bold cursor-pointer"
          title="Alejar vista"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => zoomIn({ duration: 300 })}
          className="w-9 h-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-all font-bold cursor-pointer"
          title="Acercar vista"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-black/[0.08] dark:bg-white/[0.08] mx-0.5" />

        <button
          type="button"
          onClick={() => {
            setHoveredNode(null);
            setSearchText('');
            fitView({ duration: 500, padding: 0.15 });
          }}
          className="flex items-center gap-1.5 px-3 h-9 rounded-xl bg-primary hover:bg-primary/90 text-white font-mono text-xs font-bold shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
          title="Centrar todo el árbol"
        >
          <Crosshair className="w-3.5 h-3.5" />
          <span>Centrar</span>
        </button>
      </div>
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
    <div className="w-full h-full min-h-[450px] relative overflow-hidden bg-slate-50 dark:bg-[#090D16]">
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-background/90 backdrop-blur-sm">
          <PageLoading 
            icon={Network} 
            label="Generando Grafo de Correlativas..." 
            sublabel="Calculando dependencias dinámicas del Plan 2023" 
          />
        </div>
      )}
      <ReactFlowProvider>
        <FlowContent originalData={originalData} isPublic={isPublic} />
      </ReactFlowProvider>
    </div>
  );
}


