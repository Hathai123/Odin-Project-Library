const myLibrary = [
    {
        id: 'id1',
        title: `title`,
        author: `Name Surname`,
        pages: 1000,
        image: ``,
        status: 'Unread',
    },
    {
        id: 'id2',
        title: `Charlotte's Web`,
        author: `E.B.White`,
        pages: 192,
        image: `./images/book1.jpg`,
        status: 'Read',
    },
];

for (let book of myLibrary) {
    createBookCard(book);
}

class Book {
    constructor(id, title, author, pages, image, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.image = image;
        this.status = status;
    }
}

// create bookcard on webpage
function createBookCard(bookObj) {
    const contentDiv = document.querySelector('.content');
    const contentCard = document.createElement('div');
    contentCard.setAttribute('class', 'content-card');
    contentCard.setAttribute('id', bookObj.id);

    contentDiv.appendChild(contentCard);

    const cardImg = document.createElement('div');
    cardImg.setAttribute('class', 'book-image center');
    if (bookObj.image !== '') {
        const bookImg = document.createElement('img');
        bookImg.setAttribute('src', bookObj.image);
        cardImg.appendChild(bookImg);
    } else {
        cardImg.textContent = 'No Image';
    }

    // create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.setAttribute('class', 'deleteBtn');
    const deleteImg = document.createElement('img');
    deleteImg.setAttribute('src', './icons/delete-circle-outline.svg');
    deleteBtn.appendChild(deleteImg);
    // when click delete parent card
    deleteBtn.addEventListener('click', () => {
        deleteCard(bookObj.id);
    });

    const cardText = document.createElement('div');
    cardText.setAttribute('class', 'card-text');

    const titleLabel = document.createElement('p');
    titleLabel.textContent = "Book's Title:";
    const title = document.createElement('p');
    title.textContent = bookObj.title;

    const authorLabel = document.createElement('p');
    authorLabel.textContent = 'Author:';
    const author = document.createElement('p');
    if (bookObj.author) author.textContent = bookObj.author;
    else author.textContent = '-';

    const pagesLabel = document.createElement('p');
    pagesLabel.textContent = 'Number of pages:';
    const pages = document.createElement('p');

    if (bookObj.pages) pages.textContent = bookObj.pages;
    else pages.textContent = '-';

    // set read status
    const isReadBtn = document.createElement('button');
    if (bookObj.status === 'Read') {
        isReadBtn.setAttribute('class', 'isReadBtn read');
    } else {
        isReadBtn.setAttribute('class', 'isReadBtn unread');
    }
    isReadBtn.textContent = bookObj.status;
    // when isReadBtn clicked change read status
    isReadBtn.addEventListener('click', () => {
        changeReadStatus(bookObj.id);
    });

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

// object that reference modal-dialog addbook + form
const modalAddbook = {
    dialogForm: document.getElementById('dialog-addbook'),
    formAddBook: document.getElementById('form-addbook'),
    book_title: document.getElementById('book_title'),
    book_author: document.getElementById('book_author'),
    book_pages: document.getElementById('book_pages'),
    book_image: document.getElementById('book_image'),
    getBook_status() {
        return document.querySelector('input[name="book_status"]:checked')
            .value;
    },
    // reset form
    resetForm() {
        this.formAddBook.reset();
        updateImageDisplay();
    },
    closeModal() {
        this.dialogForm.close();
    },
};

// submit form to create new book's card
modalAddbook.formAddBook.addEventListener('submit', (event) => {
    // not refresh page after click
    event.preventDefault();

    // set image src form input
    let image_src = '';
    const book_image = modalAddbook.book_image.files[0];
    if (book_image) {
        // create tempolary url
        image_src = URL.createObjectURL(book_image);
    }

    // create book-id
    const book_id = crypto.randomUUID();

    const newBook = new Book(
        book_id,
        modalAddbook.book_title.value,
        modalAddbook.book_author.value,
        modalAddbook.book_pages.value,
        image_src,
        modalAddbook.getBook_status(),
    );

    // create book's card
    createBookCard(newBook);
    // add new Book in Library
    myLibrary.push(newBook);

    modalAddbook.resetForm();
    modalAddbook.closeModal();
});

// while select image show image in form's image
const book_image = document.getElementById('book_image');
const book_preview = document.getElementById('book_preview');

// execute function when input change value
book_image.addEventListener('change', updateImageDisplay);

function updateImageDisplay() {
    while (book_preview.firstChild) {
        book_preview.removeChild(book_preview.firstChild);
    }
    // geot file value from input
    const curFiles = book_image.files;

    if (curFiles.length === 0) {
        const icon = document.createElement('img');
        icon.src = './icons/plus-circle-outline.svg';
        icon.setAttribute('class', 'preview_icon');
        const para = document.createElement('p');
        para.textContent = 'Add book';
        book_preview.appendChild(icon);
        book_preview.appendChild(para);
    } else {
        for (const file of curFiles) {
            const image = document.createElement('img');
            image.src = URL.createObjectURL(file);
            image.alt = image.title = file.name;
            image.setAttribute(
                'style',
                'width:100%; height:100%; object-fit:contain;',
            );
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

//  function change read status display
function changeReadStatus(id) {
    const bookCard = document.getElementById(id);
    const bookStatus = bookCard.querySelector('.isReadBtn');
    if (bookStatus.textContent === 'Read') {
        changeObjectWithId(myLibrary, id, 'status', 'Unread');
        bookStatus.classList.remove('read');
        bookStatus.classList.add('unread');
        bookStatus.textContent = 'Unread';
    } else {
        changeObjectWithId(myLibrary, id, 'status', 'Read');
        bookStatus.classList.remove('unread');
        bookStatus.classList.add('read');
        bookStatus.textContent = 'Read';
    }
}

function changeObjectWithId(arr, id, key, newValue) {
    // find index of object with specific id
    const objWithIdIndex = arr.findIndex((obj) => obj.id === id);
    arr[objWithIdIndex][key] = newValue;
    console.log(arr[objWithIdIndex]);
}

// validate form
// set errormessage for book's name
modalAddbook.book_title.setCustomValidity('The book name must be filled!');
modalAddbook.book_title.addEventListener('input', function () {
    if (modalAddbook.book_title.validity.valueMissing) {
        modalAddbook.book_title.setCustomValidity(
            'The book name must be filled!',
        );
    } else {
        modalAddbook.book_title.setCustomValidity('');
    }
});
// set errormessage for book's author name
modalAddbook.book_author.setCustomValidity('The author name must be filled!');
modalAddbook.book_author.addEventListener('input', function () {
    if (modalAddbook.book_author.validity.valueMissing) {
        modalAddbook.book_author.setCustomValidity(
            'The author name must be filled!',
        );
    } else {
        modalAddbook.book_author.setCustomValidity('');
    }
});
