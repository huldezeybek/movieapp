const express = require('express');
const { registerUser, loginUser, getUserProfile, updateUserProfile, getWatchedFilms, markFilmWatched } = require('../controllers/usersController');

const router = express.Router();

router.post('/register', registerUser); // POST /api/users
router.post('/login', loginUser); // POST /api/users/login
router.get('/profile', getUserProfile); // GET /api/users/:id
router.put('/:id', updateUserProfile); // PUT /api/users/:id
router.get('/:id/watched', getWatchedFilms); // GET /api/users/:id/watched
router.post('/:id/watched/:filmId', markFilmWatched); // POST /api/users/:id/watched/:filmId

module.exports = router;
