const { getAll, getUserById, updateId } = require("../services/getAllUser");

const Home = async (req, res) => {
  const result = await getAll();
  return res.render("./views/Home.ejs", { lres: result });
};

const createForm = (req, res) => {
  return res.render("./views/createForm.ejs");
};

const createU = (req, res) => {
  let finame = req.body.fname;
  let email = req.body.email;
  let city = req.body.city;
  connect.query(`insert into users (name, email, city) values (?,?,?)`, [
    finame,
    email,
    city,
  ]);
  res.redirect("/");
};

const getById = async (req, res) => {
  const userID = req.params.id;
  const result = await getUserById(userID);
  return res.render("./views/update.ejs", { lres: result });
};

const update = async (req, res) => {
  let name = req.body.fname;
  let email = req.body.email;
  let city = req.body.city;
  let userID = req.params.id;

  await updateId(name, email, city, userID);

  return res.redirect("/");
};

module.exports = {
  Home,
  getById,
  createU,
  createForm,
  update,
};
