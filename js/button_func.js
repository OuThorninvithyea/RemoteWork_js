export function buildButton(selector, href, text, className, id) {
    const idAttr = id ? ` id="${id}"` : "";
    document.querySelector(selector).innerHTML += `<a href="${href}" class="${className}"${idAttr}>${text}</a>`;
}
