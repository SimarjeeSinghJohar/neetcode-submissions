class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums: number[], k: number): number {
        let res = 0;
        let currSum  = 0;
        let prefixSum = new Map<number,number>();
        prefixSum.set(0,1);
        for(let num of nums){
            currSum += num;
            let diff = currSum - k;
            res += prefixSum.get(diff) || 0;
            prefixSum.set(currSum, (prefixSum.get(currSum) || 0 )+ 1);

        }
        return res;

    }
}
