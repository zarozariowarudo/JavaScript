const table = document.getElementById("table-body");
const person_card = document.getElementById("person-card");
const card = document.getElementById("card");
const back_btn = document.getElementById("back-btn");
const url = "https://jsonplaceholder.typicode.com"; 

fetch(url + "/users")
    .then((response) => {
        if (!response.ok) throw new Error("Error response isn't ok");
        return response.json();
    })
    .then((data) => {
        console.log(data);
        data.forEach((user) => {
            table.innerHTML += `
                <tr data-user-id="${user.id}">
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>City: ${user.address.city}, <br> Street: ${user.address.street}</td>
                    <td>${user.company.name}</td>
                </tr>
            `;
        });
    })
    .catch((e) => {
        console.log(`Error: ${e}`);
    })

table.addEventListener("click", (event) => {
    const row = event.target.closest("tr[data-user-id]");
    if (!row) return;

    const userId = row.dataset.userId;
    fetch(`${url}/todos?userId=${userId}`)
        .then(response => {
            if (!response.ok) throw new Error("Error response isn't ok");
            return response.json();
        })
        .then((todos) => {
            person_card.innerHTML = "";
            todos.forEach((todo) => {
                person_card.innerHTML += `
                    <p>Назва справи: ${todo.title}</p>
                    <p>Виконана: ${todo.completed ? "Так" : "Ні"}</p>
                    <hr>
                `;
            });

            card.setAttribute("show", "");
            table.closest("table").hidden = true;
        })
        .catch((e) => {
            console.log(`Error loading todos: ${e}`);
        });
})

back_btn.onclick = () => {
    card.removeAttribute("show")
    table.closest("table").hidden = false;
}