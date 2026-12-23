class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        let count = 0;
        let output = [];
        
        intervals.sort((a,b) => a[1] - b[1])
        for(let interval of intervals){
            if(output.length === 0){
                output.push(interval)
            }else if(interval[0] < output[output.length -1][1]){
                continue;
            }else {
                output.push(interval);
            }
        }

        if(output.length < intervals.length){
            count = intervals.length - output.length;
        }

        return  count;
    }
}
