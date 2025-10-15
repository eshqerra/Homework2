const express = require("express");
const fs = require("fs");
const path = require("path");
const server = express();
const port = 3000;

//Load Public Folder Statically
server.use(express.static("public"));

function updateHitCounter(){
  const filePath = 'hits.txt';
  let hits = 0;
  if(fs.existsSync(filePath)){
    const data = fs.readFileSync(filePath, 'utf8');
    hits = parseInt(data);
  }

  hits++;
  fs.writeFileSync(filePath, hits.toString());
  return hits;
}
//API Endpoint That Returns Info On How Many Times The Page Has Been Visited
server.get('/hits' , (req, res) => {
  const hits = updateHitCounter();
  // Return a JSON object with a numeric `hits` property so the client
  // can read `data.hits` after calling response.json().
  res.json({hits});
});


//Word function
function getRandomWord(){
  //Read the file
  const filePath = 'allwords.txt';
  if(fs.existsSync(filePath)){
    const data = fs.readFileSync(filePath, 'utf8');
    //Break it into lines
    const lines = data.split('\n');
    //Pick a random line
    const randomLine = lines[Math.floor(Math.random() * lines.length)];
    //Seperate the parts
    const [word, part, defn] = randomLine.split('\t');
    return {word: word, part: part, definition: defn};
  }
  
}
//API Endpoint That Returns A Random Word
server.get('/wordRequest', (req, res) => {
  //function
  const wordData = getRandomWord();
  //response
  res.json(wordData);
});




//Start The Server
server.listen(port, function() {
  console.log(`Listening on port http://localhost:${port}`);
});





server.get("/goodbye", function (req, res) {
  res.send("See ya later!");
});

server.get("/hello", function (req, res) {
  res.send('<h1>Hello, World!</h1>');
});

