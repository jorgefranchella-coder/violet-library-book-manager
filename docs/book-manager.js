/* Violet Library prototype — all interactive behavior lives in this file. */

const books = [
  { id: 1, title: "The Lightning Thief", author: "Rick Riordan", genre: "Fantasy", status: "Available", color: "#4b2b83", symbol: "⚡" },
  { id: 2, title: "The Westing Game", author: "Ellen Raskin", genre: "Mystery", status: "Available", color: "#7d3f61", symbol: "⌕" },
  { id: 3, title: "A Wrinkle in Time", author: "Madeleine L'Engle", genre: "Science Fiction", status: "Available", color: "#5c4fa3", symbol: "✦" },
  { id: 4, title: "Wonder", author: "R. J. Palacio", genre: "Realistic Fiction", status: "Available", color: "#4e8fa0", symbol: "★" },
  { id: 5, title: "The Hobbit", author: "J. R. R. Tolkien", genre: "Fantasy", status: "Waitlist", color: "#a77c2a", symbol: "♜" },
  { id: 6, title: "Hidden Figures", author: "Margot Lee Shetterly", genre: "Science", status: "Available", color: "#385d91", symbol: "☄" },
  { id: 7, title: "Escape from Mr. Lemoncello's Library", author: "Chris Grabenstein", genre: "Mystery", status: "Available", color: "#a34e45", symbol: "⌘" },
  { id: 8, title: "The Wild Robot", author: "Peter Brown", genre: "Science Fiction", status: "Available", color: "#4a7658", symbol: "⚙" },
  { id: 9, title: "Front Desk", author: "Kelly Yang", genre: "Realistic Fiction", status: "Available", color: "#bf6c49", symbol: "⌂" },
  { id: 10, title: "The Girl Who Drank the Moon", author: "Kelly Barnhill", genre: "Fantasy", status: "Available", color: "#665198", symbol: "☾" },
  { id: 11, title: "Chasing Vermeer", author: "Blue Balliett", genre: "Mystery", status: "Available", color: "#486f79", symbol: "◇" },
  { id: 12, title: "The Boy Who Harnessed the Wind", author: "William Kamkwamba", genre: "Science", status: "Available", color: "#277885", symbol: "☀" }
];

const state = {
  reserved: new Set(JSON.parse(localStorage.getItem("violetReservations") || "[]")),
  currentView: "home"
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function bookCard(book) {
  const reserved = state.reserved.has(book.id);
  const buttonLabel = reserved ? "✓ Reserved" : book.status === "Waitlist" ? "Join Waitlist" : "Book It!";
  return `
    <article class="book-card">
      <div class="cover-wrap">
        <span class="status-pill ${book.status === "Waitlist" ? "waitlist" : ""}">${book.status}</span>
        <div class="book-cover" style="background:${book.color}">
          <span class="cover-symbol" aria-hidden="true">${book.symbol}</span>
          <span class="cover-title">${book.title}</span>
        </div>
      </div>
      <div class="book-info">
        <span class="genre">${book.genre}</span>
        <h3>${book.title}</h3>
        <p class="author">by ${book.author}</p>
        <button class="reserve-button ${reserved ? "reserved" : ""}" type="button" data-reserve="${book.id}" ${reserved ? "disabled" : ""}>${buttonLabel}</button>
      </div>
    </article>`;
}

function renderBooks(list = books.slice(0, 8)) {
  const grid = $("#book-grid");
  grid.innerHTML = list.map(bookCard).join("");
  $("#empty-results").hidden = list.length > 0;
  grid.hidden = list.length === 0;
  $("#results-count").textContent = list.length === books.slice(0, 8).length && !$("#search-input").value
    ? `${books.length} books in our collection`
    : `${list.length} ${list.length === 1 ? "book" : "books"} found`;
}

function renderSuggestions() {
  const history = [books[0], books[3], books[8]];
  $("#history-list").innerHTML = history.map(book => `
    <article class="history-item">
      <span class="history-cover" style="background:${book.color}" aria-hidden="true">${book.symbol}</span>
      <div><span class="genre">${book.genre}</span><strong>${book.title}</strong><small>★★★★★</small></div>
    </article>`).join("");
  $("#suggestion-grid").innerHTML = [books[9], books[4], books[7], books[2]].map(bookCard).join("");
}

function navigate(route) {
  state.currentView = route;
  $$(".view").forEach(view => {
    const active = view.id === route;
    view.hidden = !active;
    view.classList.toggle("active", active);
  });
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.route === route));
  history.replaceState(null, "", `#${route}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function searchBooks(query) {
  const term = query.trim().toLowerCase();
  const matches = term
    ? books.filter(book => `${book.title} ${book.author} ${book.genre}`.toLowerCase().includes(term))
    : books.slice(0, 8);
  $("#books-heading").textContent = term ? `Results for “${query.trim()}”` : "Popular right now";
  renderBooks(matches);
}

let toastTimer;
function reserveBook(id, button) {
  const book = books.find(item => item.id === id);
  if (!book || state.reserved.has(id)) return;
  state.reserved.add(id);
  localStorage.setItem("violetReservations", JSON.stringify([...state.reserved]));
  button.textContent = book.status === "Waitlist" ? "✓ On Waitlist" : "✓ Reserved";
  button.classList.add("reserved");
  button.disabled = true;
  const toast = $("#toast");
  $(".toast strong").textContent = book.status === "Waitlist" ? "You joined the waitlist!" : "Book reserved!";
  $(".toast div span").textContent = book.status === "Waitlist" ? "We’ll let you know when it’s ready." : "Pick it up at the library.";
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function findRecommendations(prompt) {
  const text = prompt.toLowerCase();
  let genre = "";
  if (text.includes("fantasy") || text.includes("magic") || text.includes("adventure")) genre = "fantasy";
  else if (text.includes("mystery") || text.includes("detective") || text.includes("puzzle")) genre = "mystery";
  else if (text.includes("science") || text.includes("space") || text.includes("robot")) genre = "science";
  else if (text.includes("real") || text.includes("school") || text.includes("friend")) genre = "realistic fiction";

  if (!genre) return { intro: "I can help! Tell me a little more — would you like fantasy, mystery, science, or a story about real life?", list: [] };
  return {
    intro: `Great choice! I found these ${genre} books on our shelves:`,
    list: books.filter(book => book.genre.toLowerCase().includes(genre)).slice(0, 3)
  };
}

function addChatMessage(content, type, results = []) {
  const message = document.createElement("div");
  message.className = `message ${type === "user" ? "user-message" : "assistant-message"}`;
  const resultMarkup = results.length ? `<div class="ai-results">${results.map(book => `<div class="ai-result"><strong>${book.title}</strong><span>${book.author} · ${book.status}</span></div>`).join("")}</div>` : "";
  message.innerHTML = `${type === "assistant" ? '<span class="message-avatar">✦</span>' : ""}<div><p>${content}</p>${resultMarkup}</div>`;
  $("#chat-messages").append(message);
  $("#chat-messages").scrollTop = $("#chat-messages").scrollHeight;
}

function showModal() {
  $("#onboarding-modal").hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#close-modal").focus(), 50);
}

function closeModal(savePreference = true) {
  $("#onboarding-modal").hidden = true;
  document.body.style.overflow = "";
  if (savePreference) localStorage.setItem("violetTourSeen", "true");
}

// Navigation and deep-link support.
$$('[data-route]').forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  navigate(link.dataset.route);
}));

// Search controls.
$("#search-form").addEventListener("submit", event => {
  event.preventDefault();
  searchBooks($("#search-input").value);
});
$("#search-input").addEventListener("input", event => searchBooks(event.target.value));
$$('[data-search]').forEach(button => button.addEventListener("click", () => {
  $("#search-input").value = button.dataset.search;
  searchBooks(button.dataset.search);
  $("#search-input").focus();
}));
$("#clear-search").addEventListener("click", () => {
  $("#search-input").value = "";
  searchBooks("");
  $("#search-input").focus();
});

// Event delegation keeps reserve buttons working after search results change.
document.addEventListener("click", event => {
  const button = event.target.closest("[data-reserve]");
  if (button) reserveBook(Number(button.dataset.reserve), button);
});

// AI prompt and quick-idea controls.
$("#ai-form").addEventListener("submit", event => {
  event.preventDefault();
  const input = $("#ai-input");
  const prompt = input.value.trim();
  if (!prompt) return;
  addChatMessage(prompt, "user");
  input.value = "";
  const answer = findRecommendations(prompt);
  setTimeout(() => addChatMessage(answer.intro, "assistant", answer.list), 350);
});
$$('[data-prompt]').forEach(button => button.addEventListener("click", () => {
  navigate("ai");
  $("#ai-input").value = button.dataset.prompt;
  $("#ai-form").requestSubmit();
}));

// First-visit tour behavior.
$("#close-modal").addEventListener("click", () => closeModal());
$("#modal-x").addEventListener("click", () => closeModal());
$("#onboarding-modal").addEventListener("click", event => {
  if (event.target.id === "onboarding-modal") closeModal();
});
$("#replay-tour").addEventListener("click", showModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !$("#onboarding-modal").hidden) closeModal();
});

// Initial render.
renderBooks();
renderSuggestions();
const initialRoute = location.hash.slice(1);
navigate(["home", "suggestions", "ai"].includes(initialRoute) ? initialRoute : "home");
if (!localStorage.getItem("violetTourSeen")) showModal();
