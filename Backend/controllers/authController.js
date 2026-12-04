const { User } = require("../models");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { nome, name, senha, password } = req.body;
  const email =
    typeof req.body.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

  const userName = nome || name;
  const userPassword = senha || password;

  try {
    if (!userName || !email || !userPassword) {
      return res.status(400).json({
        message: "Nome, email e senha são obrigatórios",
        missing: {
          name: !userName,
          email: !email,
          password: !userPassword,
        },
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userPassword, salt);

    const user = await User.create({
      nome: userName,
      email,
      senha: hashedPassword,
      tipo: "admin",
    });

    const payload = {
      id: user.id,
      nome: user.nome,
      tipo: user.tipo,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });

    res.status(201).json({
      message: "Usuário criado com sucesso",
      token,
      user: payload,
    });
  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({
      message: "Erro no servidor",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

exports.login = async (req, res) => {
  const { senha, password } = req.body;
  const email =
    typeof req.body.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

  const userPassword = senha || password;

  try {
    if (!email || !userPassword) {
      return res.status(400).json({
        message: "Email e senha são obrigatórios",
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: "Email ou senha inválidos" });
    }

    const isMatch = await bcrypt.compare(userPassword, user.senha);
    if (!isMatch) {
      return res.status(400).json({ message: "Email ou senha inválidos" });
    }

    const payload = {
      id: user.id,
      nome: user.nome,
      tipo: user.tipo,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h",
    });

    res.json({ token, user: payload });
  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({
      message: "Erro no servidor",
      error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
