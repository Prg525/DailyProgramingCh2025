function reverseWords(s){
    
    return s.trim().split(/\s+/).reverse().join(" ");
}

    console.log(reverseWords("the sky is blue"));
    
    console.log(reverseWords("Hello World"));
    
    console.log(reverseWords("a good example"));
    
    console.log(reverseWords(" "));
    
    console.log(reverseWords("word"));
