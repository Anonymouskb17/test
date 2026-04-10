const ex = require("express");
const path = require("path");

const Config = (app) => {
  app.set("view engine", "ejs");
  app.set("views", "./src");
  app.use(ex.static(path.join("./src", "public")));
};

module.exports = Config;
