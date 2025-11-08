// Array of Twilight quotes
const quotes = [
  "You better hold on tight, spider monkey. 🕷️🐒 — Edward Cullen",
  "You nicknamed my daughter after the Loch Ness Monster?! 🐉 — Bella Swan",
  "You’re like my own personal brand of heroin. 💉 — Edward Cullen",
  "Bella, where the hell have you been, loca? 🐺 — Jacob Black",
  "Doesn’t he own a shirt? 👕 — Edward, about Jacob",
  "I know what you are. Say it. Out loud. Vampire. 🧛‍♂️ — Bella & Edward",
  "I’m not really into the whole cougar thing. — Jacob Black",
  "So the lion fell in love with the lamb... stupid lamb... sick masochistic lion. — Bella & Edward",
  "You’re impossibly fast. And strong. Your skin is pale white and ice cold. Sometimes you speak like—you’re from another time. — Bella",
  "I like watching you sleep. It’s kind of fascinating to me. 😳 — Edward Cullen",
  "How long have you been seventeen?” — Edward Cullen “A while.” — Bella Swan",
  "“Look, you gotta give me some answers”...“Yes. No. To get to the other side… 1.77245…” — Bella & Edward",
  "As if you could outrun me! 🏃 — Edward Cullen"
];

// Select the button and quote text
const newQuoteButton = document.getElementById('new-quote');
const quoteText = document.getElementById('quote');

// Function to display a random quote
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

// Event listener for button click
newQuoteButton.addEventListener('click', getRandomQuote);
