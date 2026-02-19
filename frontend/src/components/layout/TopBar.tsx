import React from 'react';
import { Play, Download, Upload, Undo, Redo, Save, Trash2 } from 'lucide-react';
import { Button } from '../ui/Button';

interface TopBarProps {
  onExport: () => void;
  onImport: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  onExport,
  onImport,
  onUndo,
  onRedo,
  onClear,
  canUndo,
  canRedo,
}) => {
  return (
    <div className="h-16 bg-zinc-900/40 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>LEADS AUTOMATION</h1>
        <div className="h-6 w-px bg-white/10" />
        <span className="text-xs text-zinc-500 font-mono">WORKFLOW BUILDER</span>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm" onClick={onUndo} disabled={!canUndo} icon={Undo}>
          UNDO
        </Button>
        <Button variant="ghost" size="sm" onClick={onRedo} disabled={!canRedo} icon={Redo}>
          REDO
        </Button>
        <div className="h-6 w-px bg-white/10 mx-2" />
        <Button variant="secondary" size="sm" onClick={onImport} icon={Upload}>
          IMPORT
        </Button>
        <Button variant="secondary" size="sm" onClick={onExport} icon={Download}>
          EXPORT
        </Button>
        <Button variant="danger" size="sm" onClick={onClear} icon={Trash2}>
          CLEAR
        </Button>
      </div>
    </div>
  );
};
