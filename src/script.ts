const msg: string = "Hello!";
alert(msg);
interface Style {
    name: string;
    file: string;
}
const styles: Style[] = [ { name: "Styl 1", file: "style-1.css" }, { name: "Styl 2", file: "style-2.css" }, { name: "Styl 3", file: "style-3.css"}];
let linkHtml: HTMLLinkElement | null = null;

function styl(plik: string) {
    if (linkHtml !== null) {

        linkHtml.remove(); // usuwa link z head
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = plik;
    document.head.appendChild(link);
    linkHtml = link;
}

const buttonsDiv = document.getElementById("buttons");

styles.forEach((style) => {
    const przycisk = document.createElement("button");
    przycisk.textContent = style.name;
    przycisk.addEventListener("click", () => {
        styl(style.file);
    })

    buttonsDiv?.appendChild(przycisk);
})

styl(styles[0].file);

