const table = document.getElementById("table-body")
const url = "https://jsonplaceholder.typicode.com/posts/" 
const counter = 20

fetch(url)
    .then((response) => {
        if (!response.ok) throw new Error("Error response isn't ok")
        return response.json()
    })
    .then((data) => {
        for (let i = 0; i < counter; i++)
        {
            table.innerHTML += `
                <td>${data[i].id}</td>
                <td>${data[i].title}</td>
                <td>${data[i].body}</td>
            ` 
        }
    })
    .catch((e) => {
        console.log(`Error: ${e}`)
    })