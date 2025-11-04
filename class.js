// ===== Book class =====
class Book {
  constructor(name, author, isbn) {
    this.name = name;
    this.author = author;
    this.isbn = isbn;
  }
}

// ===== UI class =====
class UI {
  static addBookToConsole(book) {
    console.log("Book Added:");
    console.log(`Name: ${book.name}`);
    console.log(`Author: ${book.author}`);
    console.log(`ISBN: ${book.isbn}`);
  
  }

  static showAlert(message, type) {
    alert(`${type.toUpperCase()}: ${message}`);
  }

  // check inputs and enable/disable submit button
  static validateInputs() {
    const name = bookName.value.trim();
    const author = bookAuthor.value.trim();
    const isbn = bookIsbn.value.trim();

    if (name === "" || author === "" || isbn === "") {
      submitBtn.disabled = true;
    } else {
      submitBtn.disabled = false;
    }
  }
}

// ===== Main Logic =====
const bookForm = document.querySelector("#bookForm");
const bookName = document.querySelector("#bookName");
const bookAuthor = document.querySelector("#bookAuthor");
const bookIsbn = document.querySelector("#bookIsbn");
const submitBtn = document.querySelector("#submit");
const bookList = document.querySelector("#bookList");
const clearbtn=document.querySelector("#clear");

// disable button initially
submitBtn.disabled = true;

//  real-time validation (enable/disable button)
[bookName, bookAuthor, bookIsbn].forEach((input) => {
  input.addEventListener("input", UI.validateInputs);
});

// form submit
bookForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = bookName.value.trim();
  const author = bookAuthor.value.trim();
  const isbn = bookIsbn.value.trim();

  if (name === "" || author === "" || isbn === "") {
    UI.showAlert("Please fill all fields", "error");
  } else {
    const newBook = new Book(name, author, isbn);
    UI.addBookToConsole(newBook);
    addLoaclStoarge(newBook);
    // UI.showAlert("Book added successfully!", "success");
    bookForm.reset();
    UI.validateInputs();
  }
});

// ===== Local Storage functions =====
function addLoaclStoarge(book){
    let ClassBooks;
    if(localStorage.getItem('classBooks')==null){
        ClassBooks=[];
    }
    else{
        ClassBooks=JSON.parse(localStorage.getItem('classBooks'));
    }
    ClassBooks.push(book);
    localStorage.setItem('classBooks',JSON.stringify(ClassBooks));
    UI.showAlert("Books added to loacl storage","success");
    getLocalStorage();
}
function getLocalStorage() {
  let classBooks;
  if (localStorage.getItem("classBooks") == null) {
    classBooks = [];
  } else {
    classBooks = JSON.parse(localStorage.getItem("classBooks"));
  }

  bookList.innerHTML = ""; 

  classBooks.forEach((element, index) => {
    const row = document.createElement("tr");

   
    row.innerHTML = `
      <td class="py-3 px-4 text-gray-700">${element.name}</td>
      <td class="py-3 px-4 text-gray-700">${element.author}</td>
      <td class="py-3 px-4 text-gray-700">${element.isbn}</td>
      <td class="py-3 px-4 text-gray-700">
        <button class="deleteBtn bg-red-600 text-white px-2 py-1 rounded-lg hover:bg-red-700 transition-all duration-200" 
                data-index="${index}">
          x
        </button>
      </td>
    `;

    bookList.appendChild(row);
  });


  document.querySelectorAll(".deleteBtn").forEach((btn) => {
    btn.addEventListener("click", deleteBook);
  });
}


getLocalStorage();

function deleteBook(e) {
  const index = e.target.dataset.index;
  if (confirm("Are you sure you want to delete this book?")) {
    deleteFromLoaclStorage(index);
  }
}

function deleteFromLoaclStorage(index) {
  let classBooks;
  if (localStorage.getItem("classBooks") == null) {
    classBooks = [];
  } else {
    classBooks = JSON.parse(localStorage.getItem("classBooks"));
  }

  classBooks.splice(index, 1);
  localStorage.setItem("classBooks", JSON.stringify(classBooks));
  getLocalStorage(); 
}

clearbtn.addEventListener("click",clearallBooks);
function clearallBooks(){
  localStorage.removeItem("classBooks");
  getLocalStorage();
}