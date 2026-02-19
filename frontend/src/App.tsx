import React, { useCallback, useRef } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { Toaster } from 'sonner';
import { toast } from 'sonner';
import { TopBar } from './components/layout/TopBar';
import { Sidebar } from './components/sidebar/Sidebar';
import { Canvas } from './components/canvas/Canvas';
import { InspectorDrawer } from './components/layout/InspectorDrawer';
import { Modal } from './components/ui/Modal';
import { Input } from './components/ui/Input';
import { Button } from './components/ui/Button';
import { useWorkflow } from './hooks/useWorkflow';
import { sampleWorkflow } from './data/mockData';
import { Workflow } from './types/node';
import '@xyflow/react/dist/style.css';
import './App.css';

function WorkflowBuilder() {
  const {
    nodes,
    edges,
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
  } = useWorkflow();

  const [showImportModal, setShowImportModal] = React.useState(false);
  const [importJson, setImportJson] = React.useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onNodeDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: any) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  const handleExport = () => {
    const workflow = exportWorkflow();
    const dataStr = JSON.stringify(workflow, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `workflow-${Date.now()}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();

    toast.success('Workflow exported successfully');
  };

  const handleImportJson = () => {
    try {
      const workflow: Workflow = JSON.parse(importJson);
      importWorkflow(workflow);
      setShowImportModal(false);
      setImportJson('');
      toast.success('Workflow imported successfully');
    } catch (error) {
      toast.error('Invalid JSON format');
    }
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const workflow: Workflow = JSON.parse(content);
        importWorkflow(workflow);
        toast.success('Workflow imported successfully');
      } catch (error) {
        toast.error('Invalid workflow file');
      }
    };
    reader.readAsText(file);
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the entire workflow?')) {
      clearWorkflow();
      toast.success('Workflow cleared');
    }
  };

  const loadSampleWorkflow = () => {
    importWorkflow(sampleWorkflow);
    toast.success('Sample workflow loaded');
  };

  return (
    <div className="h-screen flex flex-col" style={{ background: '#000000' }}>
      <TopBar
        onExport={handleExport}
        onImport={() => setShowImportModal(true)}
        onUndo={undo}
        onRedo={redo}
        onClear={handleClear}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar onNodeDragStart={onNodeDragStart} />
        
        <Canvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onAddNode={addNode}
          executionMode={executionMode}
          schedule={schedule}
          onExecutionModeChange={setExecutionMode}
          onScheduleChange={setSchedule}
        />

        {selectedNode && (
          <InspectorDrawer
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
            onUpdate={updateNodeConfig}
            onDelete={deleteNode}
          />
        )}
      </div>

      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center space-y-4 pointer-events-auto">
            <h2 className="text-2xl text-zinc-400 font-mono uppercase tracking-wider">
              Drag nodes from the sidebar to start building
            </h2>
            <Button onClick={loadSampleWorkflow} data-testid="load-sample-workflow">
              Load Sample Workflow
            </Button>
          </div>
        </div>
      )}

      <Modal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        title="Import Workflow"
      >
        <div className="space-y-4">
          <div>
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full mb-4"
              data-testid="import-file-button"
            >
              Upload JSON File
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-900 px-2 text-zinc-500 font-mono">Or paste JSON</span>
            </div>
          </div>

          <textarea
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder="Paste workflow JSON here..."
            className="w-full h-64 bg-zinc-950/40 border border-white/10 rounded-lg p-3 text-sm text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-white/30"
            data-testid="import-json-textarea"
          />

          <Button onClick={handleImportJson} className="w-full" data-testid="import-json-button">
            Import Workflow
          </Button>
        </div>
      </Modal>

      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}

function App() {
  return (
    <ReactFlowProvider>
      <WorkflowBuilder />
    </ReactFlowProvider>
  );
}

export default App;
