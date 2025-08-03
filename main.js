const h1 = document.querySelector(".head")

const changebgc = prompt("new color").toLocaleLowerCase().trim()

let s = new Option().style
s.color = changebgc

if (s.color !== "") {
    document.body.style.background = changebgc
    h1.innerHTML = `Фон изменён на: ${changebgc}`
} else {
    alert("Ошибка, Введите корректный цвет!")
}


