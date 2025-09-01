let divs = $(".pick")
let arr = [...divs]
let h = document.querySelector("h1");
let data = []
let counter = 1
let picks = ["first", "second", "thred", "fourth"]

$(document).on("keydown", function () {
    if (data.length === 0 && !locked) {
        randomColor()
    }
})

function randomColor() {
    h.textContent = `level ${counter}`
    let random = Math.floor(Math.random() * 4)
    let here = document.querySelector(`.${picks[random]}`)
    here.classList.add("pressed")
    setTimeout(() => {
        here.classList.remove("pressed")
    }, 100)
    data.push(picks[random])
}

let choosing = []
let isNewRound = true
let locked = false

divs.on("click", function searching() {
    if (isNewRound) {
        choosing = []
        isNewRound = false
    }
    let chooser = this.className.split(" ")[1];
    this.classList.add("pressed")
    choosing.push(chooser)
    setTimeout(() => {
        this.classList.remove("pressed")
    }, 100)
    let lastIndex = choosing.length - 1
    if (choosing[lastIndex] === data[lastIndex]) {
        if (choosing.length === data.length) {
            counter++
            isNewRound = true
            setTimeout(() => {
                randomColor()
            }, 1500);
            locked = true
        }
    } else {

        h.textContent = "Wrong RELOAD TO PLAY"
        let aud = new Audio("/drum/sounds/shkdyr-shkdyr.mp3")
        aud.play()

        
    }
})
