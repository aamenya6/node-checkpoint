// file-operations.js
const fs = require("fs");

// Create a file welcome.txt
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt created!");
});

// Read hello.txt
fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    console.log("hello.txt not found!");
  } else {
    console.log("Content of hello.txt:", data);
  }
});
