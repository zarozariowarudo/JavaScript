const searchEl = document.querySelector(".input input");
const avatarEl = document.querySelector(".img-name-login img");

const nameEl = document.getElementById("name");
const loginEl = document.getElementById("login");
const ghUrlEl = document.getElementById("gh-url");
const blogEl = document.getElementById("blog");
const cityEl = document.getElementById("city");
const emailEl = document.getElementById("email");
const followersEl = document.getElementById("followers");
const followingEl = document.getElementById("following");

function showUser(user)
{
    avatarEl.src = user.avatar_url;
    nameEl.textContent = user.name ?? "No Name";
    loginEl.textContent = user.login;
    ghUrlEl.textContent = user.html_url;
    blogEl.textContent = user.blog || "No Blog";
    cityEl.textContent = user.location ?? "No City";
    emailEl.textContent = user.email ?? "No Email";
    followersEl.textContent = user.followers;
    followingEl.textContent = user.following;
}

searchEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter")
        findUser(searchEl.value.trim());
});

async function findUser(login) {
    try
    {
        const response = await fetch(`https://api.github.com/users/${login}`)
        if (!response.ok) throw new Error(`Not found`);
        const user = await response.json();
        showUser(user);
    }
    catch (error)
    {
        console.log(error.message);
    }
}