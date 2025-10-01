import styles from "../../../styles/ProductList.module.css";
import books from "../../../utils/book";
import React, { useState } from "react";

export default function ProductList() {
  const [product, setProduct] = useState(books);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    price: "",
    cover: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      (newBook.title !== "" || newBook.author !== "" || newBook.price !== "",
      newBook.cover !== "")
    ) {
      const newProduct = {
        id: product.length + 1,
        ...newBook,
        price: parseInt(newBook.price, 10),
      };
      setProduct([...product, newProduct]);
      alert("A book has been added.");
      console.log(newProduct);

      setNewBook({
        title: "",
        author: "",
        price: "",
        cover: "",
      });
    } else {
      alert("Please fill input to add a new book.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook({
      ...newBook,
      [name]: value,
    });
  };

  return (
    <>
      <section className={`${styles.products}`}>
        <h2 className={styles.title}>Our Books</h2>
        <div className={styles.cardContainer}>
          {product.map((book) => (
            <div key={book.id} className={styles.card}>
              <img className={styles.image} src={book.cover} alt={book.title} />
              <h4 className={styles.cardTitle}>{book.title}</h4>
              <h5 className={styles.authorName}>by {book.author}</h5>
              <p className={styles.price}>
                Rp{book.price.toLocaleString("id-ID")}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className={`${styles.formContainer} d-flex justify-content-center align-items-center`}
      >
        <div className={`${styles.formTitle} d-flex flex-column`}>
          <h3>Add New Book</h3>
          <h4>Please fill all the fields to add a new book.</h4>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Input Title"
            value={newBook.title}
            onChange={handleInputChange}
          />
          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={newBook.author}
            onChange={handleInputChange}
          />
          <input
            type="number"
            name="price"
            placeholder="Input Price"
            value={newBook.price}
            onChange={handleInputChange}
          />
          <input
            type="url"
            name="cover"
            placeholder="Input Image URL"
            value={newBook.cover}
            onChange={handleInputChange}
          />
          <button type="submit" className={`btn ${styles.addButton}`}>
            Add book
          </button>
        </form>
      </section>
    </>
  );
}
