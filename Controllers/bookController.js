const books = require('../Models/bookModel')

exports.addbooks = async (req, res) => {
    try {
        const { image, availableCopies, publishedYear, genre, author, title } = req.body
        if (!publishedYear || !genre || !author || !title) {
            return res.status(400).json("Please enter all fields")
        }
        const existing = await books.findOne({ title })
        if (existing) {
            return res.status(406).json("Book already added!!")
        }
        const newbooks = new books({
            image, availableCopies, publishedYear, genre, author, title
        })

        await newbooks.save()
        res.status(200).json(newbooks)
    }

    catch (err) {
        console.log(err)
    }
}

exports.fetchallbooks = async (req, res) => {
    try {
        const booklist = await books.find()
        res.status(200).json(booklist)
    }

    catch (err) {
        console.log(err)
    }
}

exports.updateBooks = async (req, res) => {
    try {
        const { id } = req.params
        const { image, availableCopies, publishedYear, genre, author, title } = req.body
        if (!publishedYear || !genre || !author || !title) {
            return res.status(400).json("Please enter all fields")
        }

        const updated = await books.findByIdAndUpdate(id, { image, availableCopies, publishedYear, genre, author, title })
        res.status(200).json(updated)

    }

    catch (err) {
        console.log(err)
    }
}

exports.deleteBooks = async (req, res) => {
    try {
        const { id } = req.params

        const delbooks = await books.findByIdAndDelete(id)
        if (!delbooks) {
            return res.status(404).json("Product doesnt exist")
        }
        return res.status(200).json(delbooks)


    }

    catch (err) {
        console.log(err)
    }

}
