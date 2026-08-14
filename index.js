const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", function (req, res) {
  res.sendFile(__dirname + "/views/index.html");
});

app.get("/api/:date?", function (req, res) {
  let date;

  if (!req.params.date) {
    date = new Date();
  } else {
    const input = req.params.date;

    // If the input contains only numbers, treat it as a Unix timestamp
    if (/^\d+$/.test(input)) {
      date = new Date(Number(input));
    } else {
      date = new Date(input);
    }
  }

  // Invalid date
  if (isNaN(date.getTime())) {
    return res.json({
      error: "Invalid Date"
    });
  }

  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

const port = process.env.PORT || 3000;

app.listen(port, function () {
  console.log("Your app is listening on port " + port);
});
