const {ObjectId} = require("mongodb");
const {getDB} = require("../data/connection");

async function getAllBooks() {
    return await getDB().collection("books").find().toArray();
}

async function getBookById(id) {
    return await getDB().collection("books").findOne({_id: new ObjectId(id)})
}

async function addBook(title, author, year, description, status) {
    await getDB().collection("books").insertOne({title, author, year, description, status});
}

async function updateBook(id, title, author, year, description, status) {
    await getDB().collection("books").updateOne({_id: new ObjectId(id)}, {$set: {title, author, year, description, status}})
}

async function deleteBook(id) {
    await getDB().collection("books").deleteOne({_id: new ObjectId(id)});
}

module.exports = {getAllBooks, getBookById, addBook, updateBook, deleteBook}