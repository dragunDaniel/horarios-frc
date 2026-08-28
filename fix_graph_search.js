const fs = require('fs');
const filepath = "src/components/features/SubjectGraph.tsx";

let content = fs.readFileSync(filepath, 'utf8');

// replace state if needed
if (!content.includes('const [searchText, setSearchText]')) {
    content = content.replace("const [searchQuery, setSearchQuery] = useState('');", "const [searchQuery, setSearchQuery] = useState('');\n  const [searchText, setSearchText] = useState('');");
}

// match the <select ... </select> entirely using regex
const selectRegex = /<select[\s\S]*?<\/select>/;

const newSearchCode = `<input 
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
          </datalist>`;

content = content.replace(selectRegex, newSearchCode);

// update onPaneClick to clear searchText
content = content.replace("setSearchQuery('');\n              fitView({ duration: 800 });", "setSearchQuery('');\n              setSearchText('');\n              fitView({ duration: 800 });");

// update handleNodeClick to set searchText
const handleNodeClickCode = /setHoveredNode\(node\.id\);\s*setSearchQuery\(node\.id\);\s*centerNode\(node\.id\);/;
const handleNodeClickCodeNew = `setHoveredNode(node.id);
      setSearchQuery(node.id);
      setSearchText(node.data.label as string);
      centerNode(node.id);`;
content = content.replace(handleNodeClickCode, handleNodeClickCodeNew);


fs.writeFileSync(filepath, content, 'utf8');
console.log("Done");
