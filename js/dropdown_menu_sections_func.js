export function buildMenuSections(sections) {
    let html = "";
    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (section.type === "divider") {
            html += `<hr class="menu-divider">`;
        } else if (section.type === "section") {
            html += `
            <div class="menu-section">
              <h4>${section.title}</h4>
              <div class="menu-grid">`;
            for (let j = 0; j < section.items.length; j++) {
                html += `<a href="${section.items[j].url}">${section.items[j].categoryItem}</a>`;
            }
            html += `</div></div>`;
        }
    }
    return html;
}


