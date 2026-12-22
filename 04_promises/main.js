
const task = new Promise((resolve, reject) => {
    // do some work
    // if success - resolve()
    // if error - reject()
    setTimeout(() => {
        console.log("Do hard work");
        if (Math.random() > 0.5)
            reject();
        else
            resolve();
    }, 2000)

});

task
    .then(() => {
        console.log("Good");
    })
    .catch(() => {
        console.log("Error");
    });

const url = "https://api.github.com/users";
const table = document.getElementById("table-body");

fetch(url)
    .then((response)=>{
        console.log(response.ok)
        return response.json();
    })
        .then((data) => {
            console.log(data);
            for (const u of data)
            {
                table.innerHTML += `
                <tr>
                    <td>${u.id}</td>
                    <td>${u.login}</td>
                </tr>
                `
            }
        })
    .catch((error) => {
        console.log(error);
    })

