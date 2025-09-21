import { capitalize, reverseString, isPalindrome, countVowels } from './tarea-01-Modern-JS/stringUtils.js';

// capitalize
console.log(capitalize("hola"));         // "Hola"
console.log(capitalize("mundo"));        // "Mundo"

// reverseString
console.log(reverseString("hola"));      // "aloh"
console.log(reverseString("Ana"));       // "anA"

// isPalindrome
console.log(isPalindrome("ana"));        // true
console.log(isPalindrome("reconocer"));  // true
console.log(isPalindrome("hola"));       // false

// countVowels
console.log(countVowels("hola"));        // 2
console.log(countVowels("abu hamdan"));    // 4