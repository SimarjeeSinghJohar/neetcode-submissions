class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid: number[][]): number {
            let ROWS = grid.length;
        let COLS = grid[0].length;
        let fresh = 0
        let minutes = 0;
        let directions = [[0,1], [0,-1], [1,0], [-1,0]];
        let q = new Queue<[number,number]>();


        function bfs(){
            while(fresh > 0 && !q.isEmpty()){
                let length = q.size();
                for(let i=0; i < length; i++){
                    let [r, c] = q.pop();
                    for(let [dr,dc] of directions){
                        let nr = r + dr;
                        let nc = c + dc;
                        if(nr >= 0 && nc >= 0 && nr < ROWS && nc < COLS && grid[nr][nc] === 1)
                        {
                            grid[nr][nc] = 2;
                            q.push([nr,nc])
                            fresh--;
                        }
                    }
                }
                
                minutes++;

            }
        }

        for(let i = 0; i < ROWS; i++){
            for(let j = 0; j < COLS; j++){
                if(grid[i][j] === 2){
                    q.push([i, j]);
                }
                if(grid[i][j] === 1){
                    fresh++;
                }
            }
        }
        bfs()
        return fresh === 0 ? minutes : -1;


    }
}
