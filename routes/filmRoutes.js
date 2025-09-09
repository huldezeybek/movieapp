const express = require('express')
const router = express.Router()
const { createNewFilm, getFilms, getFilmById, markAsWatched, addFavorite } = require('../controllers/filmsController')

router.post("/create", createNewFilm);
router.get("/", getFilms);
router.get('/:id', getFilmById);
router.post('/markAsWatched/:id', markAsWatched);
router.post('/addFavorite/:id', addFavorite);


module.exports = router