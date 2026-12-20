class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums: number[], k: number): number {
        const heap = new MaxPriorityQueue();

        for(let i of nums){
            heap.enqueue(i);
        }
        let i = 1;
        while(i < k){

            heap.dequeue();
            i++;
        }
        return heap.front();
    }
}
