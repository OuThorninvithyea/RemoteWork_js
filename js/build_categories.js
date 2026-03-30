export function buildCategories(categoriesData) {
    let html = "";
    for (let i = 0; i < categoriesData.length; i++) {
        html += `
        <button class="category-button">
          <span class="hover-on-filter">Suggested filter, tap to add</span> ${categoriesData[i].label}
        </button>`;
    }
    return html;
}
