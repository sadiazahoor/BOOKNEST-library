import { useState, useEffect } from "react";

// INITIAL BOOK COLLECTION
const initialBooks = [
  {
    id: 1,
    title: "Java Programming",
    author: "James Gosling",
    category: "Technology",
    status: "Available",
    description: "Learn Java programming and object-oriented concepts.",
    image: "https://covers.openlibrary.org/b/isbn/9780134685991-L.jpg"
  },
  {
    id: 2,
    title: "HTML & CSS Guide",
    author: "Jon Duckett",
    category: "Technology",
    status: "Available",
    description: "A beginner-friendly guide to HTML and CSS.",
    image: "https://covers.openlibrary.org/b/isbn/9781118008188-L.jpg"
  },
  {
    id: 3,
    title: "Python Essentials",
    author: "Eric Matthes",
    category: "Programming",
    status: "Borrowed",
    description: "Explore Python programming with practical examples.",
    image: "https://covers.openlibrary.org/b/isbn/9781593279288-L.jpg"
  },
  {
    id: 4,
    title: "Data Structures",
    author: "Mark Allen Weiss",
    category: "Computer Science",
    status: "Available",
    description: "Understand important data structures and algorithms.",
    image: "https://covers.openlibrary.org/b/isbn/9780132847377-L.jpg"
  },


  {
  id: 5,
  title: "Clean Code",
  author: "Robert C. Martin",
  category: "Programming",
  status: "Available",
  description: "Learn how to write clean, readable, and maintainable code.",
  image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
},
{
  id: 6,
  title: "The Pragmatic Programmer",
  author: "David Thomas",
  category: "Technology",
  status: "Available",
  description: "Discover practical techniques for becoming a better programmer.",
  image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg"
},
{
  id: 7,
  title: "Introduction to Algorithms",
  author: "Thomas H. Cormen",
  category: "Computer Science",
  status: "Available",
  description: "Explore algorithms, problem-solving techniques, and computational thinking.",
  image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg"
},
{
  id: 8,
  title: "Atomic Habits",
  author: "James Clear",
  category: "Self Development",
  status: "Available",
  description: "Build good habits and make small improvements every day.",
  image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
},
{
  id: 9,
  title: "Rich Dad Poor Dad",
  author: "Robert T. Kiyosaki",
  category: "Self Development",
  status: "Available",
  description: "Explore financial education and different approaches to building wealth.",
  image: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
},
{
  id: 10,
  title: "The Alchemist",
  author: "Paulo Coelho",
  category: "Literature",
  status: "Available",
  description: "A story about following dreams and discovering your personal journey.",
  image: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
},
{
  id: 11,
  title: "A Brief History of Time",
  author: "Stephen Hawking",
  category: "Science",
  status: "Available",
  description: "Explore fascinating ideas about the universe, space, and time.",
  image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
},
{
  id: 12,
  title: "The Power of Now",
  author: "Eckhart Tolle",
  category: "Self Development",
  status: "Available",
  description: "Learn about mindfulness and the importance of living in the present.",
  image: "https://covers.openlibrary.org/b/isbn/9781577314806-L.jpg"
}
];


function Books() {

  // STATES

  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem("booknestBooks");

    return savedBooks
      ? JSON.parse(savedBooks)
      : initialBooks;
  });

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [selectedStatus, setSelectedStatus] = useState("All");

  const [sortOption, setSortOption] = useState("default");

  const [selectedBookId, setSelectedBookId] = useState(null);

  const [message, setMessage] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [modalMessage, setModalMessage] = useState("");

const booksPerPage = 8;


  // SAVE BOOKS IN LOCAL STORAGE

  useEffect(() => {
    localStorage.setItem("booknestBooks", JSON.stringify(books));
  }, [books]);

  // RESET PAGE WHEN SEARCH OR FILTER CHANGES

useEffect(() => {
  setCurrentPage(1);
}, [search, selectedCategory, selectedStatus, sortOption]);


  // SELECTED BOOK

  const selectedBook = books.find(
    (book) => book.id === selectedBookId
  );


  // BOOK STATISTICS

  const totalBooks = books.length;

  const availableBooks = books.filter(
    (book) => book.status === "Available"
  ).length;

  const borrowedBooks = books.filter(
    (book) => book.status === "Borrowed"
  ).length;


  // SEARCH AND FILTER BOOKS

  const filteredBooks = books.filter((book) => {

    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      book.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" ||
      book.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;

  });


  // SORT BOOKS

  const sortedBooks = [...filteredBooks].sort((a, b) => {

    if (sortOption === "title-asc") {
      return a.title.localeCompare(b.title);
    }

    if (sortOption === "title-desc") {
      return b.title.localeCompare(a.title);
    }

    if (sortOption === "author") {
      return a.author.localeCompare(b.author);
    }

    return 0;

  });

  // PAGINATION

const totalPages = Math.ceil(sortedBooks.length / booksPerPage);

const startIndex = (currentPage - 1) * booksPerPage;

const displayedBooks = sortedBooks.slice(
  startIndex,
  startIndex + booksPerPage
);


  // BORROW BOOK

function borrowBook(event, id) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const book = books.find((item) => item.id === id);

  if (!book || book.status === "Borrowed") {
    setMessage("This book is already borrowed!");
    return;
  }

  const borrowedDate = new Date();
  const returnDate = new Date();

  returnDate.setDate(returnDate.getDate() + 14);

  // Format dates using local time
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const borrower = {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    borrowedDate: formatDate(borrowedDate),
    returnDate: formatDate(returnDate)
  };

  setBooks((previousBooks) =>
    previousBooks.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "Borrowed",
            borrower: borrower
          }
        : item
    )
  );

setMessage("Book borrowed successfully! Happy reading.");
setModalMessage("Book borrowed successfully! Happy reading.");
}

  // RETURN BOOK

 // RETURN BOOK

function returnBook(id) {
  const book = books.find((item) => item.id === id);

  if (!book || book.status === "Available") {
    setMessage("This book is already available!");
    return;
  }

  const confirmReturn = window.confirm(
    `Confirm return of "${book.title}"?\n\nBorrower: ${book.borrower?.fullName || "Unknown"}\nDue Date: ${book.borrower?.returnDate || "Not recorded"}`
  );

  if (!confirmReturn) return;

  setBooks((previousBooks) =>
    previousBooks.map((item) =>
      item.id === id
        ? {
            ...item,
            status: "Available",
            borrower: null,
            lastReturnDate: new Date().toLocaleDateString()
          }
        : item
    )
  );

  setMessage("Book returned successfully!");
   setModalMessage("Book returned successfully!");
//   setSelectedBookId(null);
}


  // ADD NEW BOOK

  function addBook(event) {

    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const newBook = {
      id: Date.now(),
      title: formData.get("title"),
      author: formData.get("author"),
      category: formData.get("category"),
      status: "Available",
      description: formData.get("description"),
      image: formData.get("image")
    };

    setBooks((previousBooks) => [
      ...previousBooks,
      newBook
    ]);

    event.currentTarget.reset();

    setShowAddForm(false);

    setMessage("New book added successfully!");

  }


  // DELETE BOOK

  function deleteBook(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) {
      return;
    }

    setBooks((previousBooks) =>
      previousBooks.filter((item) => item.id !== id)
    );

    setSelectedBookId(null);

    setMessage("Book deleted successfully!");

  }


  // CLEAR SEARCH

  function clearSearch() {

    setSearch("");

    setSelectedCategory("All");

    setSelectedStatus("All");

    setSortOption("default");

  }


  // MAIN JSX

  return (

    <section id="books" className="books-section">

      {/* HEADING */}

      <div className="books-heading">

        <p>OUR COLLECTION</p>

        <h2>Explore Our Books</h2>

        <span>Find your next favourite read.</span>

      </div>


      {/* BOOK STATISTICS */}

      <div className="book-statistics">

        <div className="stat-card">
          <h3>{totalBooks}</h3>
          <p>Total Books</p>
        </div>

        <div className="stat-card">
          <h3>{availableBooks}</h3>
          <p>Available Books</p>
        </div>

        <div className="stat-card">
          <h3>{borrowedBooks}</h3>
          <p>Borrowed Books</p>
        </div>

      </div>


      {/* MESSAGE */}

      {message && (

        <p className="book-message">
          {message}
        </p>

      )}


      {/* ADD BOOK SECTION */}

      <div className="add-book-section">

        <button
          className="add-book-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Close Form" : "+ Add New Book"}
        </button>


        {showAddForm && (

          <form
            className="add-book-form"
            onSubmit={addBook}
          >

            <input
              type="text"
              name="title"
              placeholder="Book Title"
              required
            />

            <input
              type="text"
              name="author"
              placeholder="Author Name"
              required
            />

            <select name="category" required>

              <option value="">Select Category</option>

              <option value="Technology">Technology</option>

              <option value="Programming">Programming</option>

              <option value="Computer Science">Computer Science</option>

              <option value="Science">Science</option>

              <option value="History">History</option>

              <option value="Literature">Literature</option>

              <option value="Self Development">Self Development</option>

              <option value="Arts">Arts</option>

            </select>

            <textarea
              name="description"
              placeholder="Book Description"
              required
            />

            <input
              type="url"
              name="image"
              placeholder="Book Cover Image URL"
            />

            <button type="submit">
              Save Book
            </button>

          </form>

        )}

      </div>


      {/* SEARCH */}

      <div className="book-search">

        <input
          type="text"
          placeholder="Search by title, author or category..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button onClick={clearSearch}>
          Clear Search
        </button>

      </div>


      {/* CATEGORY FILTER */}

      <div className="category-filters">

        <button
          className={selectedCategory === "All" ? "active" : ""}
          onClick={() => setSelectedCategory("All")}
        >
          All
        </button>

        <button
          className={selectedCategory === "Technology" ? "active" : ""}
          onClick={() => setSelectedCategory("Technology")}
        >
          Technology
        </button>

        <button
          className={selectedCategory === "Programming" ? "active" : ""}
          onClick={() => setSelectedCategory("Programming")}
        >
          Programming
        </button>

        <button
          className={selectedCategory === "Computer Science" ? "active" : ""}
          onClick={() => setSelectedCategory("Computer Science")}
        >
          Computer Science
        </button>

        <button
          className={selectedCategory === "Science" ? "active" : ""}
          onClick={() => setSelectedCategory("Science")}
        >
          Science
        </button>

        <button
          className={selectedCategory === "History" ? "active" : ""}
          onClick={() => setSelectedCategory("History")}
        >
          History
        </button>

      </div>


      {/* AVAILABILITY FILTER */}

      <div className="status-filters">

        <button
          className={selectedStatus === "All" ? "active" : ""}
          onClick={() => setSelectedStatus("All")}
        >
          All Books
        </button>

        <button
          className={selectedStatus === "Available" ? "active" : ""}
          onClick={() => setSelectedStatus("Available")}
        >
          Available
        </button>

        <button
          className={selectedStatus === "Borrowed" ? "active" : ""}
          onClick={() => setSelectedStatus("Borrowed")}
        >
          Borrowed
        </button>

      </div>


      {/* SORTING */}

      <div className="book-sort">

        <label>Sort Books: </label>

        <select
          value={sortOption}
          onChange={(event) => setSortOption(event.target.value)}
        >

          <option value="default">Default</option>

          <option value="title-asc">Title A-Z</option>

          <option value="title-desc">Title Z-A</option>

          <option value="author">Author A-Z</option>

        </select>

      </div>


      {/* BOOK COLLECTION */}

      <div className="book-grid">

      {displayedBooks.length > 0 ? (

         displayedBooks.map((book) => (

            <div className="book-card" key={book.id}>
               <div className="book-cover">
                <img
                   src={book.image || "https://placehold.co/300x400?text=BOOKNEST"}
                 alt={book.title}
                    />
                 </div>

              <div className="book-info">
                 <h3>{book.title}</h3>

                <p>By {book.author}</p>

             <span className="book-category">{book.category}</span>

             <p className="book-description">
             {book.description}
                </p>

                <p className={`book-status ${book.status.toLowerCase()}`}>
                  {book.status}
                </p>

            <button
  className="book-btn"
  onClick={() => setSelectedBookId(book.id)}
  type="button"
>
  View Details →
</button>

              </div>

            </div>

          ))

        ) : (

          <p className="no-books">
            No books found. Try another search!
          </p>

        )}

      </div>

     {/* BOOK DETAILS MODAL */}

{selectedBook && (

  <div className="modal-overlay">

    <div className="book-modal">

      <button
        className="modal-close"
        onClick={() => setSelectedBookId(null)}
      >
        ×
      </button>

      <img
        src={selectedBook.image || "https://placehold.co/300x400?text=BOOKNEST"}
        alt={selectedBook.title}
        className="modal-book-image"
      />

      <p className="modal-subtitle">BOOK DETAILS</p>

      <h2>{selectedBook.title}</h2>

      <p><strong>Author:</strong> {selectedBook.author}</p>

      <p><strong>Category:</strong> {selectedBook.category}</p>

      <p><strong>Status:</strong> {selectedBook.status}</p>

      <p className="modal-description">
        {selectedBook.description}
      </p>
       

       {modalMessage && (
  <p className="modal-action-message">{modalMessage}</p>
)}
   {selectedBook.status === "Available" ? (

  <form
    className="borrow-form"
    onSubmit={(event) => borrowBook(event, selectedBook.id)}
  >

    <h3>Borrow This Book</h3>

    {message && (
  <p className="borrow-success-message">
    {message}
  </p>
)}

    <p>Please provide your information to continue.</p>

    <label>Full Name</label>

    <input
      type="text"
      name="fullName"
      placeholder="Enter your full name"
      required
    />

    <label>Email Address</label>

    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      required
    />

    <label>Phone Number</label>

    <input
      type="tel"
      name="phone"
      placeholder="Enter your phone number"
      pattern="[0-9+\-\s()]{7,20}"
      title="Enter a valid phone number"
      required
    />

    <label>Borrowing Date</label>

    <input
      type="date"
      value={new Date().getFullYear() + "-" +
        String(new Date().getMonth() + 1).padStart(2, "0") + "-" +
        String(new Date().getDate()).padStart(2, "0")}
      readOnly
    />

    <label>Return Date</label>

    <input
      type="date"
      value={(() => {
        const date = new Date();
        date.setDate(date.getDate() + 14);

        return date.getFullYear() + "-" +
          String(date.getMonth() + 1).padStart(2, "0") + "-" +
          String(date.getDate()).padStart(2, "0");
      })()}
      readOnly
    />

    <div className="borrow-agreement">

      <label>
        <input
          type="checkbox"
          required
        />

        I agree to return this book within 14 days.
      </label>

    </div>

    <button
      type="submit"
      className="borrow-action"
    >
      Confirm Borrowing
    </button>

  </form>

) : (

 <div className="return-section">

  <h3>Return Book</h3>

  <p>Please confirm that the borrower has returned this book.</p>

  <p>
    <strong>Borrower:</strong>{" "}
    {selectedBook.borrower?.fullName || "Unknown"}
  </p>

  <p>
    <strong>Due Date:</strong>{" "}
    {selectedBook.borrower?.returnDate || "Not recorded"}
  </p>

  <button
    className="return-action"
    onClick={() => returnBook(selectedBook.id)}
  >
    Confirm Book Return
  </button>

</div>

)}
      
      <button
        className="delete-book-btn"
        onClick={() => deleteBook(selectedBook.id)}
      >
        Delete Book
      </button>

      <button
        className="modal-done"
        onClick={() => setSelectedBookId(null)}
      >
        Close
      </button>

    </div>

  </div>

    )}

{/* PAGINATION */}

{totalPages > 1 && (

  <div className="pagination">

    <button
      onClick={() => setCurrentPage(currentPage - 1)}
      disabled={currentPage === 1}
    >
      Previous
    </button>

    <span>
      Page {currentPage} of {totalPages}
    </span>

    <button
      onClick={() => setCurrentPage(currentPage + 1)}
      disabled={currentPage === totalPages}
    >
      Next
    </button>

  </div>

)}



    </section>

  );

}

export default Books;