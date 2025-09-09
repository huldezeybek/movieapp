const filmModel = require('../models/film');
const userModel = require('../models/user');

const createNewFilm = async (req, res) => {
  const { title, description, year, imdbRating, poster, images, trailer } = req.body

  if (!title || !year) {
    return res.status(400).json({ message: "title ya da yıl eksik" });
  }

  const film = await filmModel.create({ title, description, year, imdbRating, poster, images, trailer })

  if (film) {
    return res.status(200).json({ message: "film başarılı bir şekilde kaydedildi" });
  }
}

const getFilms = async (req, res) => {
  try {
    const films = await filmModel.find({});
    res.json(films).status(200);
  } catch (error) {
    res.json({ message: "server error" }).status(500);
  }
}

// GET /api/films/:id
const getFilmById = async (req, res) => {
  try {
    const film = await filmModel.findById(req.params.id).lean();

    if (!film) {
      return res.status(404).json({ message: 'Film bulunamadı' });
    }

    if (req.headers.authorization) {
      const user = await userModel.findById(req.headers.authorization).select("favorites watched").lean();

      isFavorite = !!user.favorites.find(favId => favId.toString() === req.params.id);
      isWatched = !!user.watched.find(watcId => watcId.toString() === req.params.id);
    }

    res.json({ ...film, isFavorite, isWatched });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

// POST /api/films/:id/watched
const markAsWatched = async (req, res) => {
  try {
    const user = await userModel.findById(req.headers.authorization);

    if (user.watched.includes(req.params.id)) {
      res.json({ message: 'film zaten izlendi olarak eklenmiş' });
    } else {
      user.watched.push(req.params.id)
      await user.save();
    }

    res.json({ message: 'Film izlendi olarak işaretlendi' });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
};

const addFavorite = async (req, res) => {
  try {
    console.log('ASDASDFSDFSDFLSİDFLSDİFLSİDLFİSDLFİLSDFİLDS:', req.headers.authorization)
    const user = await userModel.findById(req.headers.authorization);

    if (user.favorites.includes(req.params.id)) {
      res.json({ message: 'film zaten favoriye eklenmiş' });
    } else {
      user.favorites.push(req.params.id)
      await user.save();
    }

    res.json({ message: 'Film favori olarak eklendi' });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası' });
  }
}

//kullanıcıya gösterilecek mesajlar constant olarak tutulmalı.
module.exports = {
  createNewFilm,
  getFilms,
  getFilmById,
  markAsWatched,
  addFavorite
}
