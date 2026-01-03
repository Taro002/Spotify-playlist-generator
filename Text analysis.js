const Sentiment = require('sentiment');
const sentiment = new Sentiment();

const text = "I feel happy and motivated today!";
const result = sentiment.analyze(text);

console.log(result); 
// { score: 3, comparative: 0.5, tokens: [...], words: [...] }
