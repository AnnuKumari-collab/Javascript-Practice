const word = "I love coding in javascript";
const word1 = word.split(" ");
let max_length ="";
for(const char of word1){
     if(char.length>max_length.length){
        max_length = char;
      
     }
}
console.log(max_length);