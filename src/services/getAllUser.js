const { useId } = require("react");
const connect = require("../configs/database");

const getAll = async (req, res) => {
  const [result, field] = await connect.query("select * from users");
  return result;
};

const getUserById = async (userId) => {
  const [result, field] = await connect.query(
    "select * from users where id = ?",
    [userId],
  );

  //const us = result && result.length > 0 ? result[0] : {};
  return result;
};

const updateId = async (name, email, city, userId) => {
  const [result, field] = await connect.query(
    "update users set name = ?, email=?,city=? where id = ?",
    [name, email, city, userId],
  );
  return result;
};

const deleteUser = async (userId) => {
  const [result, field] = await connect.query(
    "delete * from users where id = ?",
    [useId],
  );
  return result;
};

module.exports = {
  getAll,
  getUserById,
  updateId,
  deleteUser,
};
