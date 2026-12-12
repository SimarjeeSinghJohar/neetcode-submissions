class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        let l = 0;
        let r = nums.length - 1;
        let res = Infinity;
        while(l <= r){
            let m = l + Math.floor((r-l)/2)
            
            if(nums[m] >= nums[l] && nums[l] >= nums[r]){
                res = Math.min(res, nums[m])
                l = m + 1
            }else {
                r = m;
            }
        }
        return res;
    }
}
