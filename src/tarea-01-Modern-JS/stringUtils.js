
    export function capitalize(str) {
        if (str.length === 0) return str;
        return str.charAt(0).toUpperCase() + str.slice(1);
        
    }
    
    export function reverseString(str) {
        let reversed = '';
        for(let i = str.length - 1; i >= 0; i--) {
            reversed += str[i];
        }
        return reversed;
    }
    
    export function isPalindrome(str) {
        const strLower = str.toLowerCase();
        return strLower === reverseString(strLower);
    }
    
    export function countVowels(str) {
        let count = 0
        const vowels =['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
            for (let i = 0; i < str.length; i++) {
                if (vowels.includes(str[i])) {
                    count++;
                }
                return count;
            }
    }