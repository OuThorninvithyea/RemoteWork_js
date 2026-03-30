export function buildSortMenu(sortData) {
    let html = `<div class="menu-section">`;
    for (let i = 0; i < sortData.length; i++) {
        const item = sortData[i];
        html += `
        <a href="${item.url}"${item.default ? ' class="active"' : ''}>
          <span class="check-icon">✓</span> ${item.label}
        </a>`;
    }
    html += `</div>`;
    return html;
}
