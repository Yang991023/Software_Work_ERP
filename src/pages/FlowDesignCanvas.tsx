import React, { useState, useMemo } from 'react';
import { ArrowLeft, Save, Send, Minus, Plus, RotateCcw, ChevronRight, UserPlus } from 'lucide-react';
import { useFlowStore } from '../store/flowStore';
import { ProcessNode } from '../types/flow';
import { ApprovalNodeModal } from '../components/ApprovalNodeModal';

interface FlowDesignCanvasProps {
  onBack: () => void;
  onPublish: () => void;
}

export const FlowDesignCanvas: React.FC<FlowDesignCanvasProps> = ({ onBack, onPublish }) => {
  const { designNodes, designLines, addApprovalNode, saveDraft, publishFlow, setCurrentStep } = useFlowStore();
  const [zoom, setZoom] = useState(100);
  const [selectedNode, setSelectedNode] = useState<ProcessNode | null>(null);
  const [showModal, setShowModal] = useState(false);

  const handleZoomIn = () => setZoom((z) => Math.min(150, z + 10));
  const handleZoomOut = () => setZoom((z) => Math.max(50, z - 10));
  const handleResetZoom = () => setZoom(100);

  const handleNodeClick = (node: ProcessNode) => {
    if (node.type === 'approval') {
      setSelectedNode(node);
      setShowModal(true);
    }
  };

  const handleSave = () => {
    saveDraft();
    alert('已保存为草稿');
  };

  const handlePublish = () => {
    publishFlow();
    onPublish();
  };

  const handleBack = () => {
    setCurrentStep('basic');
    onBack();
  };

  const handleAddNode = (afterNodeId: string) => {
    addApprovalNode(afterNodeId);
  };

  const nodesWithLines = useMemo(() => {
    return designNodes.map((node, index) => {
      const nextNode = designNodes[index + 1];
      const hasLine = nextNode && node.type !== 'end';
      return { node, hasLine, isLast: index === designNodes.length - 1 };
    });
  }, [designNodes]);

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="text-sm">返回</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">1</div>
                <span className="text-sm text-gray-400">基础设置</span>
              </div>
              <div className="w-12 h-0.5 bg-blue-600"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">2</div>
                <span className="text-sm font-medium text-gray-700">流程设计</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-gray-100 rounded-md p-1">
              <button
                onClick={handleZoomOut}
                className="p-1.5 hover:bg-white rounded transition-colors"
              >
                <Minus size={16} className="text-gray-600" />
              </button>
              <span className="text-sm text-gray-600 px-2">{zoom}%</span>
              <button
                onClick={handleZoomIn}
                className="p-1.5 hover:bg-white rounded transition-colors"
              >
                <Plus size={16} className="text-gray-600" />
              </button>
              <div className="w-px h-5 bg-gray-200 mx-1"></div>
              <button
                onClick={handleResetZoom}
                className="p-1.5 hover:bg-white rounded transition-colors"
              >
                <RotateCcw size={16} className="text-gray-600" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                <Save size={16} />
                保存
              </button>
              <button
                onClick={handlePublish}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Send size={16} />
                发布
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-8 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">流程设计</h2>
            </div>
            <div className="p-8">
              <div
                className="flex flex-col items-center min-h-[450px] pt-4"
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
              >
                <div className="flex flex-col items-center gap-0">
            {nodesWithLines.map(({ node, hasLine }) => (
              <React.Fragment key={node.id}>
                <div className="flex items-center gap-3">
                  <div
                    className={`relative flex flex-col items-center p-4 rounded-lg cursor-pointer transition-all hover:shadow-md min-w-[200px] ${
                      node.type === 'initiator'
                        ? 'bg-gray-800 text-white'
                        : node.type === 'approval'
                        ? 'bg-gradient-to-r from-orange-50 to-white border border-orange-200'
                        : 'bg-gray-100 text-gray-500 border border-gray-200'
                    }`}
                    onClick={() => handleNodeClick(node)}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {node.type === 'initiator' && (
                        <UserPlus size={18} className="text-blue-400" />
                      )}
                      {node.type === 'approval' && (
                        <div className="w-6 h-6 rounded-full bg-orange-400 flex items-center justify-center">
                          <ChevronRight size={12} className="text-white" />
                        </div>
                      )}
                      {node.type === 'end' && (
                        <div className="w-6 h-6 rounded-full bg-gray-400 flex items-center justify-center text-white text-xs">
                          完
                        </div>
                      )}
                      <span className={`text-sm font-medium ${
                        node.type === 'initiator' ? 'text-blue-300' :
                        node.type === 'approval' ? 'text-orange-600' :
                        'text-gray-500'
                      }`}>
                        {node.type === 'initiator' ? '发起人' : 
                         node.type === 'approval' ? '审批节点' : '流程结束'}
                      </span>
                    </div>
                    <p className={`text-center text-sm ${
                      node.type === 'initiator' ? 'text-white' :
                      node.type === 'approval' ? 'text-gray-700' :
                      'text-gray-500'
                    }`}>
                      {node.name}
                    </p>

                    {node.type === 'approval' && (
                      <button
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNodeClick(node);
                        }}
                      >
                        <ChevronRight size={14} />
                      </button>
                    )}
                  </div>
                </div>

                {hasLine && node.type !== 'end' && (
                  <div className="flex flex-col items-center py-2">
                    <div className="w-0.5 h-6 bg-gray-300"></div>
                    <button
                      onClick={() => handleAddNode(node.id)}
                      className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors shadow-md hover:shadow-lg"
                    >
                      <Plus size={16} />
                    </button>
                    <div className="w-0.5 h-6 bg-gray-300"></div>
                  </div>
                )}
              </React.Fragment>
            ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && selectedNode && (
        <ApprovalNodeModal
          node={selectedNode}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};
