class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        
        const freq = {};
        for(let str of strs){
            let count = new Array(26).fill(0);
            for(let s of str){
                count[s.charCodeAt(0) - 'a'.charCodeAt(0)] += 1
            }

            const key = count.join(',');

            if(!freq[key]){
                freq[key] = []
            }
            freq[key].push(str)
        }
        return Object.values(freq)

    }
}
