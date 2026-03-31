function buildSection(title, items) {
    let html = `
    <div class="menu-section locations">
      <h4>${title}</h4>
      <div class="menu-grid">`;
    for (let i = 0; i < items.length; i++) {
        html += `<a href="${items[i].url}">${items[i].categoryItem}</a>`;
    }
    html += `</div></div>`;
    return html;
}

export function buildLocationMenu(data) {
    return buildSection("REGIONS", data.regions)
        + `<hr class="menu-divider">`
        + buildSection("COUNTRIES", data.countries);
}
