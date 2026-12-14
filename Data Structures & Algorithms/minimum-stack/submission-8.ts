class MinStack {
    private minStack;
    private stk;
    private minVal;
    constructor() {
        this.minStack = [];
        this.stk = [];
        this.minVal = Infinity;

        
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stk.push(val);
        this.minVal = Math.min(val, this.minStack.length === 0 ? val : this.minStack[this.minStack.length - 1] );
        this.minStack.push(this.minVal);
    }

    /**
     * @return {void}
     */
    pop(): void {
        this.stk.pop();
        this.minStack.pop();

    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stk[this.stk.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}
