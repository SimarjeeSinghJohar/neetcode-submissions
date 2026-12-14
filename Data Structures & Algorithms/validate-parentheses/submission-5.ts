class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const openToClose = {
            ")" : "(",
            "}" : "{",
            "]" : "["
        }
        let stk = [];
        for(let i = 0; i < s.length; i++){
            if(openToClose[s[i]] && stk[stk.length - 1] === openToClose[s[i]]){
                stk.pop()
            }else{
                stk.push(s[i]);
            }
        }

        return stk.length === 0;
    }
}
