import { useState, useCallback } from 'react';
import { addEdge, Connection, Edge, NodeChange, EdgeChange, applyNodeChanges, applyEdgeChanges } from '@xyflow/react';
import { AutomationNode, Workflow } from '../types/node';

interface WorkflowState {
  nodes: AutomationNode[];
  edges: Edge[];
  history: Array<{ nodes: AutomationNode[]; edges: Edge[] }>;
  historyIndex: number;
}

export const useWorkflow = (initialNodes: AutomationNode[] = [], initialEdges: Edge[] = []) => {
  const [state, setState] = useState<WorkflowState>({
    nodes: initialNodes,
    edges: initialEdges,
    history: [{ nodes: initialNodes, edges: initialEdges }],
    historyIndex: 0,
  });

  const [selectedNode, setSelectedNode] = useState<AutomationNode | null>(null);
  const [executionMode, setExecutionMode] = useState<'once' | 'recurring'>('once');
  const [schedule, setSchedule] = useState<any>({ interval: 'daily', time: '09:00' });

  const saveToHistory = useCallback((nodes: AutomationNode[], edges: Edge[]) => {
    setState(prev => {
      const newHistory = prev.history.slice(0, prev.historyIndex + 1);
      newHistory.push({ nodes, edges });
      return {
        ...prev,
        nodes,
        edges,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  }, []);

  const onNodesChange = useCallback((changes: NodeChange[]) => {
    setState(prev => {
      const newNodes = applyNodeChanges(changes, prev.nodes) as AutomationNode[];
      return { ...prev, nodes: newNodes };
    });
  }, []);

  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    setState(prev => {
      const newEdges = applyEdgeChanges(changes, prev.edges);
      return { ...prev, edges: newEdges };
    });
  }, []);

  const onConnect = useCallback((connection: Connection) => {
    setState(prev => {
      const newEdges = addEdge({ ...connection, animated: true, type: 'smoothstep' }, prev.edges);
      saveToHistory(prev.nodes, newEdges);
      return { ...prev, edges: newEdges };
    });
  }, [saveToHistory]);

  const addNode = useCallback((node: AutomationNode) => {
    setState(prev => {
      const newNodes = [...prev.nodes, node];
      saveToHistory(newNodes, prev.edges);
      return { ...prev, nodes: newNodes };
    });
  }, [saveToHistory]);

  const updateNodeConfig = useCallback((nodeId: string, config: any) => {
    setState(prev => {
      const newNodes = prev.nodes.map(node =>
        node.id === nodeId ? { ...node, data: { ...node.data, config } } : node
      );
      saveToHistory(newNodes, prev.edges);
      return { ...prev, nodes: newNodes };
    });
  }, [saveToHistory]);

  const deleteNode = useCallback((nodeId: string) => {
    setState(prev => {
      const newNodes = prev.nodes.filter(node => node.id !== nodeId);
      const newEdges = prev.edges.filter(edge => edge.source !== nodeId && edge.target !== nodeId);
      saveToHistory(newNodes, newEdges);
      return { ...prev, nodes: newNodes, edges: newEdges };
    });
    setSelectedNode(null);
  }, [saveToHistory]);

  const undo = useCallback(() => {
    setState(prev => {
      if (prev.historyIndex > 0) {
        const newIndex = prev.historyIndex - 1;
        const historyState = prev.history[newIndex];
        return {
          ...prev,
          nodes: historyState.nodes,
          edges: historyState.edges,
          historyIndex: newIndex,
        };
      }
      return prev;
    });
  }, []);

  const redo = useCallback(() => {
    setState(prev => {
      if (prev.historyIndex < prev.history.length - 1) {
        const newIndex = prev.historyIndex + 1;
        const historyState = prev.history[newIndex];
        return {
          ...prev,
          nodes: historyState.nodes,
          edges: historyState.edges,
          historyIndex: newIndex,
        };
      }
      return prev;
    });
  }, []);

  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1;

  const exportWorkflow = useCallback((): Workflow => {
    return {
      id: `workflow-${Date.now()}`,
      name: 'Untitled Workflow',
      nodes: state.nodes,
      edges: state.edges,
      execution_mode: executionMode,
      schedule: executionMode === 'recurring' ? schedule : undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }, [state.nodes, state.edges, executionMode, schedule]);

  const importWorkflow = useCallback((workflow: Workflow) => {
    setState(prev => ({
      ...prev,
      nodes: workflow.nodes,
      edges: workflow.edges,
      history: [{ nodes: workflow.nodes, edges: workflow.edges }],
      historyIndex: 0,
    }));
    setExecutionMode(workflow.execution_mode);
    if (workflow.schedule) {
      setSchedule(workflow.schedule);
    }
  }, []);

  const clearWorkflow = useCallback(() => {
    setState({
      nodes: [],
      edges: [],
      history: [{ nodes: [], edges: [] }],
      historyIndex: 0,
    });
    setSelectedNode(null);
  }, []);

  return {
    nodes: state.nodes,
    edges: state.edges,
    selectedNode,
    executionMode,
    schedule,
    canUndo,
    canRedo,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeConfig,
    deleteNode,
    setSelectedNode,
    setExecutionMode,
    setSchedule,
    undo,
    redo,
    exportWorkflow,
    importWorkflow,
    clearWorkflow,
  };
};
