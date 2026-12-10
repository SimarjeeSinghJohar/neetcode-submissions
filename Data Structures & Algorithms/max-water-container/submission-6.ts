class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        if(heights.length < 2){
            return 0;
        }

        let i = 0;
        let j = heights.length - 1
        let result = 0;
        
        while(i < j){

            let area = (j - i) * Math.min(heights[i], heights[j]);
            if(heights[i] <= heights[j]){
                i++;
            }else{
                j--;
            }
            
            result = Math.max(area, result);
        }

        return result;
    }
}
