class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board: string[][], word: string): boolean {
        let ROWS = board.length;
        let COLS = board[0].length;
        const visited  = new Set<string>();
        let directions = [[0,1],[1,0],[0,-1],[-1,0]];

        function dfs(r: number, c : number, i : number){
            if( i === word.length){
                return true;
            }
            if(r < 0 || c < 0 || r >= ROWS || c >= COLS || board[r][c] !== word[i] || visited.has(`${r},${c}`)){
                return false;
            }

            visited.add(`${r},${c}`);
            for(let [dr,dc] of directions){
                let nr = r + dr;
                let nc = c + dc;
                if(dfs(nr, nc, i+1)){

                    return true
                }
                
            }
            visited.delete(`${r},${c}`);
            return false;

        }

        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
               if (dfs(r, c, 0)){
                    return true;
               }
            }
        }
        return false;
    }
}
