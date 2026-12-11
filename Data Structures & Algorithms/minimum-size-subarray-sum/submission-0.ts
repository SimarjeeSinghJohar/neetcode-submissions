class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target: number, nums: number[]): number {
        let l = 0;
        let total = 0;
        let res = Infinity;
        for(let r = 0; r < nums.length; r++){
            total = total + nums[r];

            while(total >= target){
                res = Math.min(r - l + 1, res)
                total = total - nums[l];
                l++;
            }

        }
        return res === Infinity ? 0 : res;
    }
}
