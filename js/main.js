import { renderJobCard } from "./build_job_card_func.js";
import { buildJobInfo } from "./build_job_info.js";
import { buildCardDetails } from "./build_card_details.js";
import { renderDropDownMenus } from "./filter_drop_down_func.js";
import { buildLogoMenu } from "./build_logo_menu.js";
import { buildSimpleMenu } from "./build_simple_menu.js";
import { buildMenuSections } from "./build_menu_sections.js";
import { buildSalaryMenu } from "./build_salary_menu.js";
import { buildSortMenu } from "./build_sort_menu.js";
import { buildCategories } from "./build_categories.js";

// Containers
const jobCard = document.querySelector("#job-listings-container");
const logoMenu = document.querySelector("#logo-dropdown-menu");
const searchMenu = document.querySelector("#search-menu");
const locationMenu = document.querySelector("#location-menu");
const salaryMenu = document.querySelector("#salary-menu");
const benefitsMenu = document.querySelector("#benefits-menu");
const sortMenu = document.querySelector("#sort-menu");
const categoriesContainer = document.querySelector("#categories-container");

// Job cards
fetch("./data/job_data.json")
    .then(response => response.json())
    .then(data => {
        renderJobCard(jobCard, data, buildJobInfo, buildCardDetails);
    });

// Dropdown menus
fetch("./data/logo_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(logoMenu, data, buildLogoMenu);
    });

fetch("./data/search_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(searchMenu, data, buildSimpleMenu);
    });

fetch("./data/location_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(locationMenu, data, buildMenuSections);
    });

fetch("./data/salary_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(salaryMenu, data, buildSalaryMenu);
    });

fetch("./data/benefits_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(benefitsMenu, data, buildSimpleMenu);
    });

fetch("./data/sort_menu_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(sortMenu, data, buildSortMenu);
    });

fetch("./data/categories_data.json")
    .then(response => response.json())
    .then(data => {
        renderDropDownMenus(categoriesContainer, data, buildCategories);
    });
