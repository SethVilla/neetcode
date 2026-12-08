class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {

        const set = new Set()

        for (let num of nums) {
            if (!set.has(num)) {
                set.add(num)
            }
        }

        let i = 0
        for (let num of set) {
            nums[i] = num 
            i++
        }

        return set.size

    }
}
