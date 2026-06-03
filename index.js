//function to get a random number between 0 and 50
function getRandomInt() {
  return Math.floor(Math.random() * 51);
}

console.log(getRandomInt());
module.exports =  { getRandomInt };