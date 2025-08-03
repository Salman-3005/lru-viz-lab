import { LRUNode } from './LRUNode';
import { LRUNode as LRUNodeType } from '@/types/lru';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Database, ArrowRight } from 'lucide-react';

interface LRUVisualizationProps {
  cacheList: LRUNodeType[];
  capacity: number;
  highlightedNode: number | null;
  evictingNode: number | null;
}

export const LRUVisualization = ({ 
  cacheList, 
  capacity, 
  highlightedNode, 
  evictingNode 
}: LRUVisualizationProps) => {
  const emptySlots = capacity - cacheList.length;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="w-5 h-5" />
          Cache State ({cacheList.length}/{capacity})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-6">
          {/* Cache explanation */}
          <div className="text-sm text-muted-foreground bg-lru-background p-4 rounded-lg border">
            <div className="font-medium mb-2">Doubly Linked List Visualization:</div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 bg-lru-recent rounded"></span> Most Recent
              <ArrowRight className="w-3 h-3" />
              <span className="w-3 h-3 bg-primary rounded"></span> Middle
              <ArrowRight className="w-3 h-3" />
              <span className="w-3 h-3 bg-lru-old rounded"></span> Least Recent (evicted first)
            </div>
          </div>

          {/* Cache visualization */}
          <div className="flex items-center justify-center min-h-[120px] p-4">
            {cacheList.length === 0 ? (
              <div className="text-center text-muted-foreground">
                <Database className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Cache is empty</p>
                <p className="text-xs">Add some key-value pairs to see the visualization</p>
              </div>
            ) : (
              <div className="flex items-center gap-8 overflow-x-auto pb-4">
                {cacheList.map((node, index) => (
                  <LRUNode
                    key={`${node.key}-${index}`}
                    node={node}
                    index={index}
                    isHighlighted={highlightedNode === node.key}
                    isEvicting={evictingNode === node.key}
                    totalNodes={cacheList.length}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Empty slots indicator */}
          {emptySlots > 0 && (
            <div className="text-center text-muted-foreground text-sm">
              <div className="flex justify-center gap-2 mb-2">
                {Array.from({ length: emptySlots }).map((_, i) => (
                  <div 
                    key={i} 
                    className="w-16 h-16 border-2 border-dashed border-muted rounded-lg flex items-center justify-center text-xs"
                  >
                    Empty
                  </div>
                ))}
              </div>
              {emptySlots} empty slot{emptySlots > 1 ? 's' : ''} available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};