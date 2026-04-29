const Teacher = require('../models/TeacherModel');

async function generateUniqueTeacherCode() {
  let code;
  let exists = true;

  while (exists) {
    code = Math.floor(1000000000 + Math.random() * 9000000000).toString();
    const found = await Teacher.findOne({ code });
    exists = !!found;
  }

  return code;
}

module.exports = { generateUniqueTeacherCode };