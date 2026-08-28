const fs = require('fs');
const filepath = "src/components/features/SubjectGraph.tsx";

let content = fs.readFileSync(filepath, 'utf8');

// Replace the edge definition
const regex = /\/\/\s*Google-style vivid colors[\s\S]*?transition:\s*'all\s*0\.3s\s*ease'\s*\}\s*\};/g;

const newCode = `// Google-style vivid colors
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
          };`;

content = content.replace(regex, newCode);

// Add a legend to the graph overlay
const legendCode = `</div>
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
        <ReactFlow`;

const overlayRegex = /<\/div>\s*<ReactFlow/;
content = content.replace(overlayRegex, legendCode);

fs.writeFileSync(filepath, content, 'utf8');
console.log("Done");
