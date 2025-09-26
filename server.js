import express from "express"
import fs from "fs"

const app = express()
app.use(express.json())

const file = "books.json"

// books.json read
function readBooks() {
    try {
        const data = fs.readFileSync(file, "utf-8")
        return JSON.parse(data)
    } catch (err) {
        return []
    }
}

// write books.json
function writeBooks(books) {
    fs.writeFileSync(file, JSON.stringify(books, null, 2))
}

// GET ALL
app.get("/books", (req, res) => {
    const books = readBooks()
    res.json(books)
})

// GET ONE
app.get("/books/:id", (req, res) => {
    const books = readBooks()
    const book = books.find(b => b.id === req.params.id)
    if (!book) {
        return res.status(404).json({ message: "Book not found" })
    }
    res.json(book)
})

// POST
app.post("/books", (req, res) => {
    const { title, author, year } = req.body
    if (!title || !author || !year) {
        return res.status(400).json({ message: "title||author||year must not be empty" })
    }

    const books = readBooks()
    const book = { id: Math.random().toString(36).substr(2, 9), title, author, year }
    books.push(book)
    writeBooks(books)
    res.status(201).json(book)
})

// PUT
app.put("/books/:id", (req, res) => {
    const { title, author, year } = req.body
    const books = readBooks()
    const index = books.findIndex(b => b.id === req.params.id)

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" })
    }

    books[index] = { ...books[index], title, author, year }
    writeBooks(books)

    res.json(books[index])
})

// DELETE
app.delete("/books/:id", (req, res) => {
    const books = readBooks()
    const index = books.findIndex(b => b.id === req.params.id)

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" })
    }

    books.splice(index, 1)
    writeBooks(books)

    res.json({ message: "Succesfully deleted" })
})

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000")
})
