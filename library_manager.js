// Формує початковий список з п'яти книг для демонстрації операцій.
function createInitialLibrary() {
  return [
    { title: "1984", author: "Джордж Орвелл", year: 1949, genre: "Антиутопія", available: true },
    { title: "Гаррі Поттер і філософський камінь", author: "Дж. К. Ролінг", year: 1997, genre: "Фентезі", available: false },
    { title: "Володар перснів", author: "Дж. Р. Р. Толкін", year: 1954, genre: "Фентезі", available: true },
    { title: "Код да Вінчі", author: "Ден Браун", year: 2003, genre: "Детектив", available: true },
    { title: "Маленький принц", author: "Антуан де Сент-Екзюпері", year: 1943, genre: "Філософія", available: false }
  ];
}

// Додає книгу, якщо її назва ще не використовується в бібліотеці.
function addBook(library, newBook) {
  const titleExists = library.some((book) => book.title.toLowerCase() === newBook.title.toLowerCase());
  if (titleExists) {
    console.log(`Книга «${newBook.title}» вже є в бібліотеці.`);
    return false;
  }

  library.push(newBook);
  console.log(`Книгу «${newBook.title}» додано до бібліотеки.`);
  return true;
}

// Видаляє книгу за назвою та повідомляє, якщо її немає у списку.
function removeBook(library, title) {
  const bookIndex = library.findIndex((book) => book.title.toLowerCase() === title.toLowerCase());
  if (bookIndex === -1) {
    console.log(`Книгу «${title}» не знайдено.`);
    return false;
  }

  const [removedBook] = library.splice(bookIndex, 1);
  console.log(`Книгу «${removedBook.title}» вилучено з бібліотеки.`);
  return true;
}

// Повертає та виводить усі книги, автор яких містить заданий текст.
function findBooksByAuthor(library, author) {
  const matches = library.filter((book) => book.author.toLowerCase().includes(author.toLowerCase()));
  if (matches.length === 0) {
    console.log(`Книг автора «${author}» не знайдено.`);
    return matches;
  }

  console.log(`Книги автора «${author}»:`);
  matches.forEach((book) => {
    const availability = book.available ? "доступна" : "видана";
    console.log(`- ${book.title} (${book.year}, ${book.genre}, ${availability})`);
  });
  return matches;
}

// Повертає поточну кількість книг у бібліотеці.
function getTotalBooks(library) {
  const total = library.length;
  console.log(`Загальна кількість книг: ${total}`);
  return total;
}

// Перемикає стан доступності знайденої книги.
function toggleAvailability(library, title) {
  const book = library.find((item) => item.title.toLowerCase() === title.toLowerCase());
  if (!book) {
    console.log(`Книгу «${title}» не знайдено.`);
    return false;
  }

  book.available = !book.available;
  const status = book.available ? "доступна" : "видана";
  console.log(`Книга «${book.title}» тепер ${status}.`);
  return book.available;
}

// Асинхронно завантажує початкові дані та демонструє всі операції.
async function main() {
  const library = await Promise.resolve(createInitialLibrary());
  console.log("Практична робота №2. Менеджер бібліотеки книг");
  console.log(`Початкова кількість книг: ${library.length}`);

  findBooksByAuthor(library, "Ролінг");

  addBook(library, {
    title: "Шерлок Холмс",
    author: "Артур Конан Дойл",
    year: 1887,
    genre: "Детектив",
    available: true
  });

  getTotalBooks(library);
  toggleAvailability(library, "Гаррі Поттер і філософський камінь");
  removeBook(library, "1984");
  removeBook(library, "Невідома книга");
  getTotalBooks(library);
}

if (require.main === module) {
  main().catch((error) => {
    console.error("Помилка виконання програми:", error.message);
    process.exitCode = 1;
  });
}

module.exports = {
  addBook,
  createInitialLibrary,
  findBooksByAuthor,
  getTotalBooks,
  removeBook,
  toggleAvailability
};

