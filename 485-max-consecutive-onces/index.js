// Input: nums = [1,1,0,1,1,1]
// Output: 3
// Explanation: The first two digits or the last three digits are consecutive 1s. The maximum number of consecutive 1s is 3.

// Example 2:
// Input: nums = [1,0,1,1,0,1]
// Output: 2

var findMaxConsecutiveOnes = function (nums) {
    // Iterate over the nums array
    // Compare current index to next index
    // If equal increment temp counter.
    // if not equal, compare temp with persistent counter
    // if temp is greater than persistent, override persistent with temp
    // continue loop

    let constructiveOnces = 0;
    let tempConstructiveOnces = 0;

    for (let i = 0; i < nums.length; i++) {
        const currentIndex = nums[i];
        const nextIndex = nums[i + 1];

        if (currentIndex === 1)
            tempConstructiveOnces += 1;

        if (currentIndex !== nextIndex) {
            if (tempConstructiveOnces > constructiveOnces)
                constructiveOnces = tempConstructiveOnces;
            tempConstructiveOnces = 0;
        }
    }

    return constructiveOnces;
}

const numsExample1 = [1, 1, 0, 1, 1, 1];
const numsExample2 = [1, 0, 1, 1, 0, 1];

console.log(findMaxConsecutiveOnes(numsExample1))
console.log(findMaxConsecutiveOnes(numsExample2))