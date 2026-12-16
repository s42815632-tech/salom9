let like = document.querySelector(".fa-heart")
like.addEventListener("click", () => {
    like.style.cssText = "color: red;"
    likes.innerHTML = "7,478"
})

like.addEventListener("contextmenu", () => {
    like.style.cssText = "color: auto;"
    likes.innerHTML = "7,477"
})


let likes = document.querySelector(".like")
like.addEventListener("click", () => {

})

let save = document.querySelector(".fa-bookmark")
save.addEventListener("click", () => {
    save.style.cssText = "color: yellow;"
})

save.addEventListener("contextmenu", () => {
    save.style.cssText = "color: auto;"
})

let more = document.querySelector(".more")
more.addEventListener("mouseenter", () => {
    more.style.cssText = "background-color:rgba(0, 26, 79, 1)"
})
more.addEventListener("mouseleave", () => {
    more.style.cssText = "background-color: auto"
})