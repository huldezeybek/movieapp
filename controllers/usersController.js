const userModel = require('../models/user');

// POST /api/users/register
const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  console.log(username, email, password)
  try {
    const newUser = await userModel.create({ username, email, password });
    res.status(201).json({ message: 'Kullanıcı oluşturuldu', userId: newUser._id });
  } catch (error) {
    res.status(400).json({ message: 'Kayıt başarısız', error });
  }
};

// POST /api/users/login
const loginUser = async (req, res) => {
  const { username, password } = req.body;
  try {
    if (!username || !password) {
      return res.status(400).json({ message: 'kullanıcı adı ve parola gereklidir.' })
    }

    const user = await userModel.findOne({ username });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Geçersiz kullanıcı adı veya şifre' });
    }

    res.json({ message: 'Giriş başarılı', userId: user._id });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

// GET /api/users/:id
const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.headers.authorization)
      .select('-password')
      .populate("favorites")
      .populate("watched");

    if (!user) return res.status(404).json({ message: 'Kullanıcı bulunamadı' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

// PUT /api/users/:id
const updateUserProfile = async (req, res) => {
  const { username } = req.body;
  try {
    const user = await userModel.findByIdAndUpdate(req.params.id, { username }, { new: true });
    res.json({ message: 'Kullanıcı güncellendi', user });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

// GET /api/users/:id/watched
const getWatchedFilms = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id).populate('watched');
    res.json(user.watched);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

// POST /api/users/:id/watched/:filmId
const markFilmWatched = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user.watched.includes(req.params.filmId)) {
      user.watched.push(req.params.filmId);
      await user.save();
    }
    res.json({ message: 'Film izlendi olarak kaydedildi' });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  getWatchedFilms,
  markFilmWatched
};
