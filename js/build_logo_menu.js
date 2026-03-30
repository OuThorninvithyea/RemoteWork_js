export function buildLogoMenu(logoData) {
    let html = "";

    // First item has join/login links
    const header = logoData[0];
    html += `
    <div class="menu-section header-logo-clicked-info">
      <a href="#">${header.join}</a>
      <a href="#">${header.login}</a>
    </div>`;

    // Rest are sections and dividers (skip index 0)
    for (let i = 1; i < logoData.length; i++) {
        const item = logoData[i];
        if (item.type === "divider") {
            html += `<hr class="menu-divider">`;
        } else if (item.type === "section") {
            html += `
            <div class="menu-section">
              <h4>${item.title}</h4>
              <div class="menu-grid">`;
            for (let j = 0; j < item.items.length; j++) {
                html += `<a href="${item.items[j].url}">${item.items[j].label}</a>`;
            }
            html += `</div></div>`;
        }
    }

    return html;
}
