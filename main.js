import { fizzbuzz } from "./fizzbuzz/main.js";
import { twoSum } from "./two-sum/main.js";
import { isValid } from "./valid-parentheses/main.js";

// FizzBuzz function
console.log(fizzbuzz(3));
console.log(fizzbuzz(5));
console.log(fizzbuzz(15));

// Two Sum function
console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));
console.log(twoSum([3, 3], 6));

// Valid Parentheses function
console.log(isValid("()"));
console.log(isValid("()[]{}"));
console.log(isValid("(]"));
console.log(isValid("([])"));
