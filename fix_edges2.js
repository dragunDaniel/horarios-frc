const fs = require('fs');
const filepath = "src/components/features/SubjectGraph.tsx";

let content = fs.readFileSync(filepath, 'utf8');

const regex = /const highlightColor = isApprovedReq \? '#4ade80' : '#facc15';[\s\S]*?transition: 'all 0\.3s ease'\s*\}\s*\};/g;

const newCode = `// Google-style vivid colors
        const highlightColor = isApprovedReq ? '#0f9d58' : '#f4b400';
        const labelText = isSourceHovered 
          ? (isApprovedReq ? 'Habilita si Aprobada' : 'Habilita si Regular')
          : (isApprovedReq ? 'Requiere Aprobada' : 'Requiere Regular');
        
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
          labelStyle: { fill: highlightColor, fontWeight: 700, fontSize: 10, fontFamily: 'monospace' },
          labelBgStyle: { fill: bgFill, fillOpacity: 0.9, stroke: bgStroke },
          labelBgBorderRadius: 6,
          labelBgPadding: [6, 4],
          style: { 
            stroke: isHighlighted ? highlightColor : baseStroke, 
            strokeWidth: isHighlighted ? 2.5 : 1.5,
            opacity: 1,
            transition: 'all 0.3s ease'
          }
        };`;

content = content.replace(regex, newCode);

fs.writeFileSync(filepath, content, 'utf8');
console.log("Done");
