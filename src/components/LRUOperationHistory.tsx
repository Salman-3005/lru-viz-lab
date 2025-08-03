import { LRUOperation } from '@/types/lru';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History, Search, Plus, Trash } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface LRUOperationHistoryProps {
  operations: LRUOperation[];
}

export const LRUOperationHistory = ({ operations }: LRUOperationHistoryProps) => {
  const getOperationIcon = (type: string) => {
    switch (type) {
      case 'get': return <Search className="w-3 h-3" />;
      case 'put': return <Plus className="w-3 h-3" />;
      case 'evict': return <Trash className="w-3 h-3" />;
      default: return null;
    }
  };

  const getOperationVariant = (type: string) => {
    switch (type) {
      case 'get': return 'secondary';
      case 'put': return 'default';
      case 'evict': return 'destructive';
      default: return 'outline';
    }
  };

  const getOperationDescription = (operation: LRUOperation) => {
    switch (operation.type) {
      case 'get':
        return operation.value !== undefined 
          ? `Retrieved key ${operation.key} → ${operation.value}`
          : `Key ${operation.key} not found`;
      case 'put':
        return `Added/Updated key ${operation.key} → ${operation.value}`;
      case 'evict':
        return `Added key ${operation.key} → ${operation.value}, evicted key ${operation.evictedKey}`;
      default:
        return 'Unknown operation';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <History className="w-5 h-5" />
          Operation History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {operations.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            <History className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No operations yet</p>
            <p className="text-xs">Perform some cache operations to see the history</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {operations.slice().reverse().map((operation, index) => (
              <div 
                key={`${operation.timestamp}-${index}`}
                className="flex items-start gap-3 p-3 bg-lru-background rounded-lg border"
              >
                <Badge 
                  variant={getOperationVariant(operation.type) as any}
                  className="flex items-center gap-1 mt-0.5"
                >
                  {getOperationIcon(operation.type)}
                  {operation.type.toUpperCase()}
                </Badge>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">
                    {getOperationDescription(operation)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatDistanceToNow(operation.timestamp, { addSuffix: true })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};