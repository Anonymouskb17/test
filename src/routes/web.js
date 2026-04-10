const ex = require("express");
const route = ex.Router();
const {
  Home,
  getById,
  createU,
  createForm,
  update,
} = require("../controllers/ControllerPage.js");

route.get("/", Home);

route.get("/create", createForm);

route.get("/updateId/:id", getById);

route.post("/createU", createU);

route.post("/update/:id", update);

module.exports = route;
