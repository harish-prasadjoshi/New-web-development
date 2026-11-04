const figlet = require("figlet");

figlet("Harish Prasad Joshi", function (err, data) {
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});