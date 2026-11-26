const booksModel = require("../models/booksModel");

async function getAll(req, res) {
    const books = await booksModel.getAllBooks();
    res.render("pages/index", {books});
}

async function getNewForm(req, res) {
    res.render("pages/new");
}

async function bookAdd(req, res){
    const {title, author, year, description, status} = req.body;

    await booksModel.addBook(title, author, year, description, status);
    res.redirect('/');
}

async function getEditForm(req, res){
    const book = await booksModel.getBookById(req.params.id);
    res.render('pages/edit', {book});
}

async function bookEdit(req, res){
    const {title, author, year, description, status} = req.body;
    await booksModel.updateBook(req.params.id, title, author, year, description, status);
    res.redirect('/');
}

async function bookDelete(req, res){
    await booksModel.deleteBook(req.params.id);
    res.redirect('/')
}

module.exports = {getAll, getNewForm, bookAdd, getEditForm, bookEdit, bookDelete}