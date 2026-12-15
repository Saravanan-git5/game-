
function playGame(name) {
    alert("You selected " + name + "!");
}

function searchGames() {
    let search = document.getElementById("search")
        .value.toLowerCase();

    let games = document.getElementsByClassName("game-card");

    for (let i = 0; i < games.length; i++) {
        let name = games[i].innerText.toLowerCase();

        if (name.includes(search)) {
            games[i].style.display = "block";
        } else {
            games[i].style.display = "none";
        }
    }
}
