export function buildLogoMenu(logoData) {
    let html = "";

    // Process header
    const header = logoData.header;
    if (header) {
        html += `
        <div class="menu-section header-logo-clicked-info">
          <a href="#">${header.join}</a>
          <a href="#">${header.login}</a>
        </div>`;
    }

    // Process sections
    const sections = logoData.sections;
    if (sections) {
        for (let i = 0; i < sections.length; i++) {
            // Add a divider before each section (and after the header area)
            if (i > 0 || header) {
                html += `<hr class="menu-divider">`;
            }

            const item = sections[i];
            html += `
            <div class="menu-section">
              <h4>${item.title}</h4>
              <div class="menu-grid">`;
            for (let j = 0; j < item.items.length; j++) {
                html += `<a href="${item.items[j].url}">${item.items[j].categoryItem}</a>`;
            }
            html += `</div></div>`;
        }
    }

    return html;
}
