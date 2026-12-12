class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let l = 1;
    let r = Math.max(...piles);
    let k = Infinity;
    
    
    while(l <= r){
       let m = l + Math.floor((r-l)/2);
       let total = 0;
       for(let i = 0; i < piles.length; i++){
        const currTime = Math.ceil(piles[i]/m);
        total += currTime;
       }
       if(total <= h){
        r = m - 1
        k = Math.min(k, m);

       }else{
        l = m + 1;

       }

    }
    return k;
    }
}
