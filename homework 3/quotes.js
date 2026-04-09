const quotes = [
  { "q": "No act of kindness, no matter how small, is ever wasted.", "a": "Aesop" },
  { "q": "Kindness is the language which the deaf can hear and the blind can see.", "a": "Mark Twain" },
  { "q": "Be kind whenever possible. It is always possible.", "a": "Dalai Lama" },
  { "q": "A warm smile is the universal language of kindness.", "a": "William Arthur Ward" },
  { "q": "Kindness begins with the understanding that we all struggle.", "a": "Charles Glassman" },
  { "q": "Carry out a random act of kindness.", "a": "Princess Diana" },
  { "q": "Kindness is free. Sprinkle it everywhere.", "a": "Unknown" },
  { "q": "No one has ever become poor by giving.", "a": "Anne Frank" },
  { "q": "Kind words can be short and easy to speak, but their echoes are truly endless.", "a": "Mother Teresa" },
  { "q": "Wherever there is a human being, there is an opportunity for kindness.", "a": "Seneca" }
];

const container = document.getElementById("quotes-container");

for (let i = 0; i < quotes.length; i++) {

  const card = document.createElement("div");
  card.classList.add("quote-card");

  const quoteText = document.createElement("p");
  quoteText.textContent = `"${quotes[i].q}"`;

  const author = document.createElement("p");
  author.textContent = `– ${quotes[i].a}`;
  author.classList.add("author");

  card.appendChild(quoteText);
  card.appendChild(author);

  container.appendChild(card);
}