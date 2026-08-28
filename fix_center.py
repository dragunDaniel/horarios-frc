import os
import re

filepath = r"c:\Daniel\Proyectos\Horarios-FRC\src\components\features\SubjectGraph.tsx"

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace centerNode
old_center = r'''const centerNode = useCallback((nodeId: string) => {
    const node = nodes.find(n => n.id === nodeId);
    if (node) {
      setCenter(node.position.x + 90, node.position.y + 40, { duration: 800, zoom: 1.2 });
    }
  }, \[nodes, setCenter\]);'''

new_center = r'''const centerNode = useCallback((nodeId: string) => {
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
  }, [originalData, fitView]);'''

content = re.sub(old_center.replace(r'\[', '[').replace(r'\]', ']'), new_center, content)

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated centerNode")
