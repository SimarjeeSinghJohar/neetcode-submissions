class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let count = {};
        let i = 0;
        let j = 0;
        let maxF = 0;
        let res = 0
        while(j < s.length){
            count[s[j]] = (count[s[j]] || 0) + 1;
            maxF = Math.max(maxF, count[s[j]]);
            let size = j - i + 1 - maxF;
            
            if(size > k){
                count[s[i]] -= 1;
                i++;
            }

            res = Math.max(res, j - i + 1);
            j++;
        }

        return res;
    }
}
