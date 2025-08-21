const Button = document.querySelector("#btn");
const Show = document.querySelector("#show");
const emoji = [];

async function getemoji() {
    let response = await fetch("https://emojihub.yurace.pro/api/all");
    let data = await response.json();

    data.forEach(item => {
        emoji.push({
            emojiName: item.htmlCode[0], // actual emoji symbol
            emojiCode: item.name         // emoji name
        });
    });
}

getemoji();

Button.addEventListener("click", () => {
    if (emoji.length === 0) {
        Show.innerText = "Loading emojis...";
        return;
    }
    const random = Math.floor(Math.random() * emoji.length);
    Button.innerHTML = emoji[random].emojiName;
    Show.innerText = emoji[random].emojiCode;
});
