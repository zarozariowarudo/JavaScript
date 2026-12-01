let container = document.getElementById("cards");

container.addEventListener("click", function(e)
{
    e.preventDefault(); 

    let card = e.target.closest(".card");
    if (!card) return;

    let copy = card.cloneNode(true);
    container.append(copy);
});