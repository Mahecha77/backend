const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await User.create({ email, password: passwordHash });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET);

    res.json({ message: "Usuario registrado correctamente", token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userFound = await User.findOne({ email });
    if (!userFound) return res.status(400).json({ error: "Usuario no existe" });

    const match = await bcrypt.compare(password, userFound.password);
    if (!match) return res.status(400).json({ error: "Contraseña incorrecta" });

    const token = jwt.sign({ id: userFound._id }, process.env.JWT_SECRET);
    res.json({ message: "Usuario logueado correctamente", token });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
