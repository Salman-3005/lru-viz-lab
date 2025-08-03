import { useState, useCallback } from 'react';
import { LRUNode, LRUOperation } from '@/types/lru';
import { toast } from 'sonner';

export const useLRUCache = (initialCapacity: number = 3) => {
  const [capacity, setCapacity] = useState(initialCapacity);
  const [cacheMap, setCacheMap] = useState<Map<number, LRUNode>>(new Map());
  const [cacheList, setCacheList] = useState<LRUNode[]>([]);
  const [operations, setOperations] = useState<LRUOperation[]>([]);
  const [highlightedNode, setHighlightedNode] = useState<number | null>(null);
  const [evictingNode, setEvictingNode] = useState<number | null>(null);

  const addOperation = useCallback((operation: LRUOperation) => {
    setOperations(prev => [...prev.slice(-9), operation]);
  }, []);

  const moveToFront = useCallback((node: LRUNode, list: LRUNode[]) => {
    const filtered = list.filter(n => n.key !== node.key);
    return [node, ...filtered];
  }, []);

  const get = useCallback((key: number) => {
    const node = cacheMap.get(key);
    
    if (!node) {
      toast.error(`Key ${key} not found in cache`);
      addOperation({
        type: 'get',
        key,
        timestamp: Date.now()
      });
      return -1;
    }

    // Highlight the accessed node
    setHighlightedNode(key);
    setTimeout(() => setHighlightedNode(null), 600);

    // Move to front (most recently used)
    setCacheList(prev => moveToFront(node, prev));
    
    toast.success(`Retrieved: ${key} → ${node.value}`);
    addOperation({
      type: 'get',
      key,
      value: node.value,
      timestamp: Date.now()
    });

    return node.value;
  }, [cacheMap, addOperation, moveToFront]);

  const put = useCallback((key: number, value: number) => {
    const existingNode = cacheMap.get(key);

    if (existingNode) {
      // Update existing node
      existingNode.value = value;
      setCacheList(prev => moveToFront(existingNode, prev));
      
      setHighlightedNode(key);
      setTimeout(() => setHighlightedNode(null), 600);
      
      toast.info(`Updated: ${key} → ${value}`);
      addOperation({
        type: 'put',
        key,
        value,
        timestamp: Date.now()
      });
      return;
    }

    // Create new node
    const newNode: LRUNode = { key, value };
    
    if (cacheList.length >= capacity) {
      // Need to evict least recently used (last item)
      const lruNode = cacheList[cacheList.length - 1];
      setEvictingNode(lruNode.key);
      
      setTimeout(() => {
        setCacheMap(prev => {
          const newMap = new Map(prev);
          newMap.delete(lruNode.key);
          newMap.set(key, newNode);
          return newMap;
        });
        
        setCacheList(prev => [newNode, ...prev.slice(0, -1)]);
        setEvictingNode(null);
        
        toast.warning(`Evicted: ${lruNode.key} → ${lruNode.value}`);
        addOperation({
          type: 'evict',
          key,
          value,
          evictedKey: lruNode.key,
          timestamp: Date.now()
        });
      }, 500);
    } else {
      // Add to cache
      setCacheMap(prev => new Map(prev).set(key, newNode));
      setCacheList(prev => [newNode, ...prev]);
      
      toast.success(`Added: ${key} → ${value}`);
      addOperation({
        type: 'put',
        key,
        value,
        timestamp: Date.now()
      });
    }
  }, [cacheMap, cacheList, capacity, addOperation, moveToFront]);

  const clear = useCallback(() => {
    setCacheMap(new Map());
    setCacheList([]);
    setOperations([]);
    setHighlightedNode(null);
    setEvictingNode(null);
    toast.info('Cache cleared');
  }, []);

  const updateCapacity = useCallback((newCapacity: number) => {
    if (newCapacity < 1 || newCapacity > 10) return;
    
    setCapacity(newCapacity);
    
    if (cacheList.length > newCapacity) {
      // Remove excess items from the end (least recently used)
      const nodesToRemove = cacheList.slice(newCapacity);
      
      setCacheMap(prev => {
        const newMap = new Map(prev);
        nodesToRemove.forEach(node => newMap.delete(node.key));
        return newMap;
      });
      
      setCacheList(prev => prev.slice(0, newCapacity));
      
      toast.info(`Capacity reduced to ${newCapacity}. Removed ${nodesToRemove.length} items.`);
    }
  }, [cacheList]);

  return {
    capacity,
    cacheList,
    operations,
    highlightedNode,
    evictingNode,
    get,
    put,
    clear,
    updateCapacity
  };
};