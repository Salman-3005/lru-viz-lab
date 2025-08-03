import { LRUNode as LRUNodeType } from '@/types/lru';
import { cn } from '@/lib/utils';

interface LRUNodeProps {
  node: LRUNodeType;
  index: number;
  isHighlighted: boolean;
  isEvicting: boolean;
  totalNodes: number;
}

export const LRUNode = ({ node, index, isHighlighted, isEvicting, totalNodes }: LRUNodeProps) => {
  const isFirst = index === 0;
  const isLast = index === totalNodes - 1;
  
  const getNodeColor = () => {
    if (isEvicting) return 'bg-lru-evicted';
    if (isHighlighted) return 'bg-lru-accessed';
    if (isFirst) return 'bg-lru-recent';
    if (isLast) return 'bg-lru-old';
    return 'bg-primary';
  };

  const getNodeLabel = () => {
    if (isFirst) return 'Most Recent';
    if (isLast) return 'Least Recent';
    return '';
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        className={cn(
          "relative flex flex-col items-center justify-center w-20 h-20 rounded-xl text-white font-bold text-sm shadow-lg transition-all duration-300",
          getNodeColor(),
          isHighlighted && "animate-node-highlight",
          isEvicting && "animate-node-evict",
          !isEvicting && !isHighlighted && "hover:scale-105"
        )}
      >
        <div className="text-xs opacity-90">Key</div>
        <div className="text-lg">{node.key}</div>
        <div className="text-xs opacity-90">Val: {node.value}</div>
        
        {/* Connection line to next node */}
        {index < totalNodes - 1 && (
          <div className="absolute -right-6 top-1/2 w-12 h-0.5 bg-border transform -translate-y-1/2">
            <div className="absolute right-0 top-1/2 w-0 h-0 border-l-4 border-l-border border-t-2 border-b-2 border-t-transparent border-b-transparent transform -translate-y-1/2"></div>
          </div>
        )}
      </div>
      
      {/* Node label */}
      {getNodeLabel() && (
        <div className="mt-2 text-xs text-muted-foreground font-medium">
          {getNodeLabel()}
        </div>
      )}
    </div>
  );
};