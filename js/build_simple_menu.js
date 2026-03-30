export function buildSimpleMenu(items) {
    let html = `<div class="menu-section">`;
    for (let i = 0; i < items.length; i++) {
        html += `<a href="${items[i].url}">${items[i].label}</a>`;
    }
    html += `</div>`;
    return html;
}
