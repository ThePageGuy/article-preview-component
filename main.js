let author = document.getElementById("author")
let menu = document.getElementById("share-menu")
let footer = document.getElementById("footer")

function shareMenu() {
    author.classList.toggle("active")
    menu.classList.toggle("active")
    footer.classList.toggle("select")
}