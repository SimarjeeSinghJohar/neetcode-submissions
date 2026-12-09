/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        // BFS
        // if(!root){
        //     return root;
        // }
        
        const q = new Queue();
        if(root !== null){
            q.push(root)
        }
        const result = [];
        let level = []
        while(q.size() > 0){
            let size = q.size();
            for(let i = 0; i < size; i++){
                let node: TreeNode = q.pop();
                level.push(node.val)
                if(node.left !== null){
                    q.push(node.left)
                }
                if(node.right !== null){
                    q.push(node.right)
                }
            }
            result.push(level);
            level = []

        }
        return result;
    }
}
