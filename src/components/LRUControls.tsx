import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Trash2, Play, Plus } from 'lucide-react';

interface LRUControlsProps {
  capacity: number;
  onGet: (key: number) => void;
  onPut: (key: number, value: number) => void;
  onClear: () => void;
  onCapacityChange: (capacity: number) => void;
}

export const LRUControls = ({ capacity, onGet, onPut, onClear, onCapacityChange }: LRUControlsProps) => {
  const [getKey, setGetKey] = useState('');
  const [putKey, setPutKey] = useState('');
  const [putValue, setPutValue] = useState('');
  const [selectedCapacity, setSelectedCapacity] = useState(capacity);

  const handleGet = () => {
    const key = parseInt(getKey);
    if (!isNaN(key)) {
      onGet(key);
      setGetKey('');
    }
  };

  const handlePut = () => {
    const key = parseInt(putKey);
    const value = parseInt(putValue);
    if (!isNaN(key) && !isNaN(value)) {
      onPut(key, value);
      setPutKey('');
      setPutValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, action: () => void) => {
    if (e.key === 'Enter') {
      action();
    }
  };

  const handleCapacitySubmit = () => {
    onCapacityChange(selectedCapacity);
  };

  const handleCapacityClear = () => {
    setSelectedCapacity(3);
    onCapacityChange(3);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Play className="w-5 h-5" />
          Cache Operations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Capacity Control */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Cache Capacity: {capacity} (Selected: {selectedCapacity})</Label>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
              <button
                key={value}
                onClick={() => setSelectedCapacity(value)}
                className={`p-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCapacity === value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={handleCapacitySubmit} 
              variant="outline" 
              size="sm" 
              className="flex-1 bg-green-500/10 hover:bg-green-500/20 border-green-500/30 text-green-600 hover:text-green-700 transition-all duration-300 hover:scale-105"
            >
              Submit Capacity
            </Button>
            <Button 
              onClick={handleCapacityClear} 
              variant="outline" 
              size="sm" 
              className="flex-1 bg-red-500/10 hover:bg-red-500/20 border-red-500/30 text-red-600 hover:text-red-700 transition-all duration-300 hover:scale-105"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Get Operation */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Get Value by Key</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Enter key"
              value={getKey}
              onChange={(e) => setGetKey(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handleGet)}
              className="flex-1"
            />
            <Button onClick={handleGet} variant="outline" size="sm">
              Get
            </Button>
          </div>
        </div>

        {/* Put Operation */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Add/Update Key-Value Pair</Label>
          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Key"
              value={putKey}
              onChange={(e) => setPutKey(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handlePut)}
              className="flex-1"
            />
            <Input
              type="number"
              placeholder="Value"
              value={putValue}
              onChange={(e) => setPutValue(e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, handlePut)}
              className="flex-1"
            />
            <Button onClick={handlePut} variant="default" size="sm">
              <Plus className="w-4 h-4 mr-1" />
              Put
            </Button>
          </div>
        </div>

        {/* Clear Cache */}
        <Button onClick={onClear} variant="destructive" size="sm" className="w-full">
          <Trash2 className="w-4 h-4 mr-2" />
          Clear Cache
        </Button>
      </CardContent>
    </Card>
  );
};