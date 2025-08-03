import { useLRUCache } from '@/hooks/useLRUCache';
import { LRUControls } from '@/components/LRUControls';
import { LRUVisualization } from '@/components/LRUVisualization';
import { LRUOperationHistory } from '@/components/LRUOperationHistory';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Code, Database } from 'lucide-react';

const Index = () => {
  const {
    capacity,
    cacheList,
    operations,
    highlightedNode,
    evictingNode,
    get,
    put,
    clear,
    updateCapacity
  } = useLRUCache(3);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/10 animate-[gradient_15s_ease_infinite]"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/3 to-secondary/5 animate-[gradient_20s_ease_infinite] opacity-50"></div>
      
      {/* Floating Animation Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-xl animate-[float_6s_ease-in-out_infinite]"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-accent/15 rounded-full blur-lg animate-[float_8s_ease-in-out_infinite_reverse]"></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-secondary/8 rounded-full blur-2xl animate-[float_10s_ease-in-out_infinite]"></div>
      
      {/* Main Content */}
      <div className="relative z-10 p-4">
        <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              LRU Cache Visualizer
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Interactive visualization of the Least Recently Used (LRU) cache algorithm. 
            Watch how data structures work in real-time with beautiful animations.
          </p>
          
          {/* Quick info badges */}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Code className="w-3 h-3" />
              O(1) Operations
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Database className="w-3 h-3" />
              HashMap + Doubly Linked List
            </Badge>
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column - Controls */}
          <div className="space-y-4">
            <LRUControls
              capacity={capacity}
              onGet={get}
              onPut={put}
              onClear={clear}
              onCapacityChange={updateCapacity}
            />
            
            {/* Algorithm explanation */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">How LRU Works</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground space-y-2">
                <p><strong>GET:</strong> Move accessed item to front</p>
                <p><strong>PUT:</strong> Add new item to front</p>
                <p><strong>EVICT:</strong> Remove least recently used (back)</p>
                <p><strong>Capacity:</strong> Maximum items cache can hold</p>
              </CardContent>
            </Card>
          </div>

          {/* Center column - Visualization */}
          <div>
            <LRUVisualization
              cacheList={cacheList}
              capacity={capacity}
              highlightedNode={highlightedNode}
              evictingNode={evictingNode}
            />
          </div>

          {/* Right column - History */}
          <div>
            <LRUOperationHistory operations={operations} />
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center text-sm text-muted-foreground pt-8">
          <p>Built with React, TypeScript, and Tailwind CSS • Real-time algorithm visualization</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
