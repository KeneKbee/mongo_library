const express = require("express");
const router = express.Router();
const booksController = require("../controllers/booksController");

router.get('/', booksController.getAll);

router.get('/new', booksController.getNewForm);
router.post('/new', booksController.bookAdd);

router.get('/edit/:id', booksController.getEditForm);
router.post('/edit/:id', booksController.bookEdit);

router.get('/delete/:id', booksController.bookDelete);

module.exports = router;