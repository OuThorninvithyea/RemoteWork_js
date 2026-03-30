export function renderDropDownMenus(container, data, buildFunctions) {
    container.innerHTML = buildFunctions(data);
}
