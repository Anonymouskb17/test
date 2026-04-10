const express = require("express");
const app = express();
require("dotenv").config();
const cgig = require("./configs/VIewConfig.js");
const route = require("./routes/web.js");

const port = process.env.port;
cgig(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", route);

// connect.query("select * from users", function (err, result, fields) {
//   console.log(result);
// });

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});
