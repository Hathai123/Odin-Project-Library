let Book = {
    title: `title`,
    author: `Name Surname`,
    pages: 1000,
    image: `./images/book1.jpg`,
    status: 'Unread'
};

const contentDiv = document.querySelector(".content");

function addBookToLibrary(bookObj) {
    const contentCard = document.createElement("div");
    contentCard.setAttribute("class", "content-card");

    contentDiv.appendChild(contentCard);

    const bookImg = document.createElement("img");
    bookImg.setAttribute("src", bookObj.image);

    const deleteBtn = document.createElement("button");
    deleteBtn.setAttribute("class", "deleteBtn");
    const deleteImg = document.createElement("img");
    deleteImg.setAttribute("src", "./icons/delete-circle-outline.svg");
    deleteBtn.appendChild(deleteImg);

    const cardText = document.createElement("div");
    cardText.setAttribute("class", "card-text");

    const titleLabel = document.createElement("p");
    titleLabel.textContent = "Book's Title:";
    const title = document.createElement("p");
    title.textContent = bookObj.title;

    const authorLabel = document.createElement("p");
    authorLabel.textContent = "Author:";
    const author = document.createElement("p");
    author.textContent = bookObj.author;

    const pagesLabel = document.createElement("p");
    pagesLabel.textContent = "number of pages:";
    const pages = document.createElement("p");
    pages.textContent = bookObj.pages;

    const isReadBtn = document.createElement("button");
    isReadBtn.setAttribute("class", "isReadBtn");
    isReadBtn.textContent = bookObj.status;

    contentCard.appendChild(bookImg);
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

addBookToLibrary(Book);
addBookToLibrary(Book);
addBookToLibrary(Book);
addBookToLibrary(Book);