async function loadBooks() {
  // TODO 13: fetch("/books") and convert to JSON
  
  // Extra: Get search term
  const searchBox = document.getElementById("search-box");
  const term = searchBox ? searchBox.value : "";

  const res = await fetch(`/books?term=${term}`);
  const books = await res.json();

  // TODO 14: render books into #book-list
  const listContainer = document.getElementById("book-list");
  
  // Extra: Render with Delete Button
  const html = books.map(book => 
    `<div style="display: flex; justify-content: space-between; align-items: center;">
      <span>${book.bookNo}. ${book.bookName}</span>
      <form action="/books/delete/${book.bookNo}" method="POST" style="margin:0;">
        <button type="submit" class = "btn-delete">delete</button>
      </form>
     </div>`
  ).join("");

  listContainer.innerHTML = html;
}

window.addEventListener("DOMContentLoaded", loadBooks);