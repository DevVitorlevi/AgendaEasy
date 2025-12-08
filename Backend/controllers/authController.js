const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  // Aceita campos em PT ou EN
  const {
    nome, name,           // Aceita 'nome' ou 'name'
    email,
    senha, password,      // Aceita 'senha' ou 'password'
    tipo
  } = req.body;

  // Log para debug
  console.log('📥 Dados recebidos no backend:', req.body);

  // Usa o campo que estiver presente
  const userName = nome || name;
  const userPassword = senha || password;

  try {
    // Validação dos campos obrigatórios
    if (!userName || !email || !userPassword) {
      console.log('❌ Campos faltando:', { userName, email, userPassword });
      return res.status(400).json({
        message: 'Nome, email e senha são obrigatórios',
        missing: {
          name: !userName,
          email: !email,
          password: !userPassword
        }
      });
    }

    // Verificar se usuário já existe
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Email já cadastrado' });
    }

    // Hash da senha
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userPassword, salt);

    console.log('✅ Senha hasheada com sucesso');

    // Criar usuário
    const user = await User.create({
      nome: userName,
      email,
      senha: hashedPassword,
      tipo: tipo || 'cliente',
    });

    console.log('✅ Usuário criado:', { id: user.id, nome: user.nome, email: user.email });

    // Criar payload e token JWT
    const payload = {
      id: user.id,
      nome: user.nome,
      tipo: user.tipo,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      token,
      user: payload,
    });
  } catch (error) {
    console.error('❌ Erro no registro:', error);
    res.status(500).json({
      message: 'Erro no servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

exports.login = async (req, res) => {
  // Aceita campos em PT ou EN
  const {
    email,
    senha, password      // Aceita 'senha' ou 'password'
  } = req.body;

  const userPassword = senha || password;

  console.log('🔐 Tentativa de login:', { email, hasPassword: !!userPassword });

  try {
    // Validação
    if (!email || !userPassword) {
      return res.status(400).json({
        message: 'Email e senha são obrigatórios'
      });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Email ou senha inválidos' });
    }

    // Verificar senha
    const isMatch = await bcrypt.compare(userPassword, user.senha);
    if (!isMatch) {
      return res.status(400).json({ message: 'Email ou senha inválidos' });
    }

    console.log('✅ Login bem-sucedido:', { id: user.id, nome: user.nome });

    // Gerar token JWT
    const payload = {
      id: user.id,
      nome: user.nome,
      tipo: user.tipo,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

    res.json({ token, user: payload });
  } catch (error) {
    console.error('❌ Erro no login:', error);
    res.status(500).json({
      message: 'Erro no servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};