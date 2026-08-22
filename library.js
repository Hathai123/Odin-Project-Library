
const myLibrary = [
    { id: 'id1', title: `title`, author: `Name Surname`, pages: 1000, image: ``, status: 'Unread' },
    { id: 'id2', title: `Charlotte's Web`, author: `E.B.White`, pages: 192, image: `./images/book1.jpg`, status: 'Readed' }
];

for (let book of myLibrary) {
    addBookToLibrary(book);
}

function Book(id, title, author, pages, image, status) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.image = image;
    this.status = status;
}


// create bookcard on webpage
function addBookToLibrary(bookObj) {
    const contentDiv = document.querySelector(".content");
    const contentCard = document.createElement("div");
    contentCard.setAttribute("class", "content-card");
    contentCard.setAttribute("id", bookObj.id);

    contentDiv.appendChild(contentCard);

    const cardImg = document.createElement("div");
    cardImg.setAttribute("class", "book-image center");
    if (bookObj.image !== "") {
        const bookImg = document.createElement("img");
        bookImg.setAttribute("src", bookObj.image);
        cardImg.appendChild(bookImg);
    } else {
        cardImg.textContent = "No Image";
    }

    // create click button
    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("class", "deleteBtn");
    const deleteImg = document.createElement("img");
    deleteImg.setAttribute("src", "./icons/delete-circle-outline.svg");
    deleteBtn.appendChild(deleteImg);
    // when click delete parent card
    deleteBtn.addEventListener("click", () => { deleteCard(bookObj.id) })

    const cardText = document.createElement("div");
    cardText.setAttribute("class", "card-text");

    const titleLabel = document.createElement("p");
    titleLabel.textContent = "Book's Title:";
    const title = document.createElement("p");
    title.textContent = bookObj.title;

    const authorLabel = document.createElement("p");
    authorLabel.textContent = "Author:";
    const author = document.createElement("p");
    if (bookObj.author)
        author.textContent = bookObj.author;
    else
        author.textContent = "-";

    const pagesLabel = document.createElement("p");
    pagesLabel.textContent = "Number of pages:";
    const pages = document.createElement("p");

    if (bookObj.pages)
        pages.textContent = bookObj.pages;
    else
        pages.textContent = "-";

    const isReadBtn = document.createElement("button");
    isReadBtn.setAttribute("class", "isReadBtn");
    isReadBtn.textContent = bookObj.status;

    contentCard.appendChild(cardImg);
    contentCard.appendChild(deleteBtn);
    contentCard.appendChild(cardText);

    cardText.appendChild(titleLabel);
    cardText.appendChild(title);
    cardText.appendChild(authorLabel);
    cardText.appendChild(author);
    cardText.appendChild(pagesLabel);
    cardText.appendChild(pages);
    cardText.appendChild(isReadBtn);

}

// form
const formAddBook = document.getElementById("form-addbook");
// submit form to create new book's card
formAddBook.addEventListener('submit', (event) => {
    // not refresh page after click
    event.preventDefault();

    // form's input elements
    const book_title = document.getElementById("book_title").value;
    const book_author = document.getElementById("book_author").value;
    const book_pages = document.getElementById("book_pages").value;

    const book_image = document.getElementById("book_image").files[0];
    let image_src = "";
    if (book_image) {
        image_src = URL.createObjectURL(book_image);
    }

    const book_status = document.querySelector('input[name="book_status"]:checked').value;

    // create book-id
    const book_id = crypto.randomUUID();

    const newBook = new Book(book_id, book_title, book_author, book_pages, image_src, book_status);

    // create book's card
    addBookToLibrary(newBook);
    // add new Book in Library
    myLibrary.push(newBook);

    // reset form
    event.target.reset();
    // close form's dialog
    const dialogForm = document.getElementById("dialog-addbook");
    dialogForm.close();
    updateImageDisplay();

}
)

// while select image show image in form's image
const book_image = document.getElementById("book_image");
const book_preview = document.getElementById("book_preview");

// execute function when input change value
book_image.addEventListener("change", updateImageDisplay);

function updateImageDisplay() {
    while (book_preview.firstChild) {
        book_preview.removeChild(book_preview.firstChild);
    }
    // geot file value from input
    const curFiles = book_image.files;

    if (curFiles.length === 0) {
        const icon = document.createElement("img");
        icon.src = "./icons/plus-circle-outline.svg"
        icon.setAttribute("class", "preview_icon");
        const para = document.createElement("p");
        para.textContent = "Add book";
        book_preview.appendChild(icon);
        book_preview.appendChild(para);
    } else {

        for (const file of curFiles) {
            const image = document.createElement("img");
            image.src = URL.createObjectURL(file);
            image.alt = image.title = file.name;
            image.setAttribute("style", "width:100%; height:100%; object-fit:contain;")
            book_preview.appendChild(image);
        }
    }
}

// function delete card for del button on book's card
function deleteCard(id) {
    const bookCard = document.getElementById(id);
    bookCard.parentNode.removeChild(bookCard);
    // remove book from myLibrary
    removeObjectWithId(myLibrary, id);

}

// function remove object in array
function removeObjectWithId(arr, id) {
    // find index of object with specific id
    const objWithIdIndex = arr.findIndex((obj) => obj.id === id);
    // splice from that index 1 element
    arr.splice(objWithIdIndex, 1);
}