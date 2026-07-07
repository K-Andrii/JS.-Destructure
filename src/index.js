"use strict";

const BOOKS = {
    fantazy: [
        { id: 1, title: "Гаррі Поттер і філософський камінь", author: "Дж. К. Роулінг", year: 1997 },
        { id: 2, title: "Братерство Персня", author: "Дж. Р. Р. Толкін", year: 1954 },
        { id: 3, title: "Гра престолів", author: "Джордж Р. Р. Мартін", year: 1996 }, // книгу
        { id: 4, title: "Останнє бажання", author: "Анджей Сапковський", year: 1993 },
        { id: 5, title: "Ім'я вітру", author: "Патрік Ротфусс", year: 2007 }
    ],
    scienceFiction: [
        { id: 6, title: "Дюна", author: "Френк Герберт", year: 1965 },
        { id: 7, title: "Кінець дитинства", author: "Артур Кларк", year: 1953 },
        { id: 8, title: "Нейромант", author: "Вільям Гібсон", year: 1984 },
        { id: 9, title: "451 градус за Фаренгейтом", author: "Рей Бредбері", year: 1953 }, // Автора
        { id: 10, title: "Соляріс", author: "Станіслав Лем", year: 1961 }
    ]
};

// const [thirdBook, writer] = [BOOKS.fantazy[3], BOOKS.scienceFiction[3].author]

const [, , thirdBook] = BOOKS.fantazy
const [, , , {author : writer}] = BOOKS.scienceFiction

// with ai in 1 line
// const {fantazy: [, , thirdBook], scienceFiction: [, , , {author: writer}]} = BOOKS

console.log(thirdBook)
console.log(writer)

