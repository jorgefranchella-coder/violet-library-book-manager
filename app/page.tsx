import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Violet Library — Find your next story",
  description:
    "Search, discover, and reserve your next great read from the school library.",
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" data-route="home" aria-label="Violet Library home">
          <span className="brand-mark" aria-hidden="true">V</span>
          <span className="brand-name">Violet Library</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <button className="nav-link active" type="button" data-route="home">
            Home
          </button>
          <button className="nav-link" type="button" data-route="suggestions">
            Suggestions For You
          </button>
          <button className="nav-link nav-ai" type="button" data-route="ai">
            <span aria-hidden="true">✦</span> AI Mode
          </button>
        </nav>

        <div className="student-chip" aria-label="Signed in as Maya">
          <span className="avatar">M</span>
          <span className="student-name">Hi, Maya!</span>
        </div>
      </header>

      <div className="page-shell">
        <section id="home" className="view active" aria-labelledby="home-title">
          <div className="hero">
            <div className="hero-copy">
              <span className="eyebrow"><span aria-hidden="true">✦</span> Your next adventure is here</span>
              <h1 id="home-title">What will you<br /><em>read next?</em></h1>
              <p>Explore new worlds, meet unforgettable characters, and find the book you won’t want to put down.</p>

              <form id="search-form" className="search-box" role="search">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <label className="sr-only" htmlFor="search-input">Search books</label>
                <input id="search-input" type="search" placeholder="Search by title, author, or genre..." autoComplete="off" />
                <button type="submit">Search library</button>
              </form>

              <div className="quick-searches" aria-label="Popular searches">
                <span>Try:</span>
                <button type="button" data-search="fantasy">Fantasy</button>
                <button type="button" data-search="mystery">Mystery</button>
                <button type="button" data-search="science">Science</button>
              </div>
            </div>

            <div className="hero-art" aria-label="A stack of colorful library books">
              <div className="spark spark-one">✦</div>
              <div className="spark spark-two">✦</div>
              <div className="moon">☾</div>
              <div className="hero-book book-top"><span>WONDER</span><small>R. J. Palacio</small></div>
              <div className="hero-book book-mid"><span>A WRINKLE<br />IN TIME</span><small>Madeleine L&apos;Engle</small></div>
              <div className="hero-book book-low"><span>THE<br />HOBBIT</span><small>J. R. R. Tolkien</small></div>
              <div className="hero-blob"></div>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <span className="kicker">BROWSE THE SHELVES</span>
              <h2 id="books-heading">Popular right now</h2>
            </div>
            <p id="results-count" aria-live="polite"></p>
          </div>
          <div id="book-grid" className="book-grid" aria-labelledby="books-heading"></div>
          <div id="empty-results" className="empty-state" hidden>
            <span aria-hidden="true">⌕</span>
            <h3>No books found… yet!</h3>
            <p>Try another title, author, or genre.</p>
            <button type="button" className="secondary-button" id="clear-search">Show all books</button>
          </div>
        </section>

        <section id="suggestions" className="view" aria-labelledby="suggestions-title" hidden>
          <div className="view-intro suggestions-intro">
            <div>
              <span className="eyebrow"><span aria-hidden="true">♥</span> Picked just for you</span>
              <h1 id="suggestions-title">Your reading <em>story</em></h1>
              <p>The more you read, the better your recommendations become.</p>
            </div>
            <div className="reading-stat">
              <strong>12</strong>
              <span>books explored<br />this school year</span>
            </div>
          </div>

          <section className="history-panel" aria-labelledby="history-title">
            <div className="panel-heading">
              <div>
                <span className="kicker">YOUR READING HISTORY</span>
                <h2 id="history-title">Books you’ve enjoyed</h2>
              </div>
              <span className="history-note">Last read 4 days ago</span>
            </div>
            <div id="history-list" className="history-list"></div>
          </section>

          <div className="recommendation-heading">
            <span className="recommendation-icon" aria-hidden="true">✦</span>
            <div>
              <span className="kicker">OUR PICKS FOR YOU</span>
              <h2>Because you read <em>Percy Jackson</em>, you might like...</h2>
            </div>
          </div>
          <div id="suggestion-grid" className="book-grid recommendation-grid"></div>
        </section>

        <section id="ai" className="view" aria-labelledby="ai-title" hidden>
          <div className="ai-layout">
            <aside className="ai-sidebar">
              <span className="ai-orb" aria-hidden="true">✦</span>
              <span className="eyebrow">MEET YOUR BOOK GUIDE</span>
              <h1 id="ai-title">Ask Violet <em>anything</em></h1>
              <p>Tell me what you’re in the mood for, and I’ll search the shelves for your perfect match.</p>
              <div className="prompt-ideas">
                <span>Need an idea?</span>
                <button type="button" data-prompt="I want a magical fantasy adventure">A magical adventure</button>
                <button type="button" data-prompt="Give me a clever mystery book">A clever mystery</button>
                <button type="button" data-prompt="Show me an exciting science book">Something about science</button>
              </div>
            </aside>

            <div className="chat-card">
              <div className="chat-header">
                <span className="mini-orb">✦</span>
                <div><strong>Violet</strong><span><i></i> Ready to help</span></div>
              </div>
              <div id="chat-messages" className="chat-messages" aria-live="polite">
                <div className="message assistant-message">
                  <span className="message-avatar">✦</span>
                  <div><p>Hi Maya! What kind of story sounds good today?</p><small>Try a genre, a mood, or even a topic.</small></div>
                </div>
              </div>
              <form id="ai-form" className="chat-form">
                <label className="sr-only" htmlFor="ai-input">Ask Violet for a book</label>
                <input id="ai-input" type="text" placeholder="Try “Give me a mystery book”" autoComplete="off" />
                <button type="submit" aria-label="Send message">→</button>
              </form>
            </div>
          </div>
        </section>
      </div>

      <footer>
        <p><span aria-hidden="true">♥</span> Made for curious readers everywhere.</p>
        <button type="button" id="replay-tour">How it works</button>
      </footer>

      <div id="onboarding-modal" className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title" hidden>
        <div className="modal-card">
          <button type="button" className="modal-x" id="modal-x" aria-label="Close welcome video">×</button>
          <div className="video-placeholder">
            <div className="video-decoration one">✦</div>
            <div className="video-decoration two">✦</div>
            <button type="button" className="play-button" aria-label="Play welcome video">▶</button>
            <span>WELCOME VIDEO • 1:12</span>
          </div>
          <div className="modal-copy">
            <span className="eyebrow">WELCOME TO VIOLET LIBRARY</span>
            <h2 id="modal-title">Ready to find your next favorite book?</h2>
            <p>Watch this quick tour to learn how to search, get personalized picks, and reserve a book for pickup.</p>
            <div className="tour-steps">
              <span><b>1</b> Search</span><span><b>2</b> Discover</span><span><b>3</b> Book it!</span>
            </div>
            <button type="button" className="primary-button" id="close-modal">Let’s explore</button>
          </div>
        </div>
      </div>

      <div id="toast" className="toast" role="status" aria-live="polite" aria-atomic="true">
        <span className="toast-icon">✓</span>
        <div><strong>Book reserved!</strong><span>Pick it up at the library.</span></div>
      </div>

      <Script src="/book-manager.js" strategy="afterInteractive" />
    </main>
  );
}
