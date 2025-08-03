export interface LRUNode {
  key: number;
  value: number;
  prev?: LRUNode;
  next?: LRUNode;
}

export interface LRUCache {
  capacity: number;
  size: number;
  head?: LRUNode;
  tail?: LRUNode;
  map: Map<number, LRUNode>;
}

export type LRUOperation = {
  type: 'get' | 'put' | 'evict';
  key: number;
  value?: number;
  evictedKey?: number;
  timestamp: number;
};