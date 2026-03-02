const todo = () => {
    const url = ('https://jsonplaceholder.typicode.com/todos')
    fetch(url)
        .then((Response) => Response.json())
        .then((data) => display(data))
}


const display = (todo) => {
    const container = document.getElementById('container')
    container.innerHTML = "";

    todo.forEach((elem) => {
        const card = document.createElement('div')
        card.innerHTML = `
        <div class="border border-gray-600 rounded-2xl p-5 m-5 flex gap-10 hover:shadow-xl cursor-pointer">
            <h2 class="text-red-600">${elem.id}</h2>
            <h1>${elem.completed== true ? `<i class="fa-solid fa-square-check"></i>`: `<i class="fa-regular fa-square-check"></i>`}</h1>
            <p>${elem.title}</p>
        </div>
    `;
        container.appendChild(card);
    });
}
todo()

