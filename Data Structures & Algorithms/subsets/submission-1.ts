class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums: number[]): number[][] {
        let result : number[][] = [];
        let curr = [];

        function dfs(i){

            if(i >= nums.length){
                result.push([...curr])
                return;
            }
        // decision to include nums at the ith index
            curr.push(nums[i]);
            dfs(i+1);
        // decision to not include nums at ith position in subset
            curr.pop();
            dfs(i+1)
        }
        dfs(0);

        return result;

    }
}
