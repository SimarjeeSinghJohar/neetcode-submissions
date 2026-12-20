class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones: number[]): number {
        const heap = new MaxPriorityQueue();

        for(let s of stones){
            heap.enqueue(s);
        }

        while(heap.size() > 1){
            let maxStone1 = heap.dequeue();
            let maxStone2 = heap.dequeue();
            let diff = maxStone1 - maxStone2
            if( diff > 0){
                heap.enqueue(diff);
            }
        }

        return heap.size() === 1 ? heap.dequeue() : 0;



    }
    
}
