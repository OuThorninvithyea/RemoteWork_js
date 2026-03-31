import { buildJobCards } from "./job_card_render_func.js";
import { buildLogoMenu } from "./dropdown_logo_func.js";
import { buildItemsMenu } from "./dropdown_items_menu_func.js";
import { buildLocationMenu } from "./dropdown_location_func.js";
import { buildSalaryMenu } from "./dropdown_salary_func.js";
import { buildSortMenu } from "./dropdown_sort_func.js";
import { buildCategories } from "./dropdown_categories_func.js";
import { buildButton } from "./button_func.js";

// Selectors
const jobCardSelector = "#job-listings-container";
const logoMenuSelector = "#logo-dropdown-menu";
const searchMenuSelector = "#search-menu";
const locationMenuSelector = "#location-menu";
const salaryMenuSelector = "#salary-menu";
const benefitsMenuSelector = "#benefits-menu";
const sortMenuSelector = "#sort-menu";
const categoriesSelector = "#categories-container";
const headerNavSelector = ".nav-links";
const barButtonSelector = ".bar-container-button";
const footerInfoSelector = ".footer-info";

// Data locaionsPath
const jobDatalocationPath = "./data/job_data.json";
const logoDatalocationPath = "./data/dropdown_logo_data.json";
const searchDatalocationPath = "./data/dropdown_search_data.json";
const locationDatalocationPath = "./data/dropdown_location_data.json";
const salaryDatalocationPath = "./data/dropdown_salary_data.json";
const benefitsDatalocationPath = "./data/dropdown_benefits_data.json";
const sortDatalocationPath = "./data/dropdown_sort_data.json";
const categoriesDatalocationPath = "./data/dropdown_categories_data.json";

//helll world
// Card type filters
const showAll = [];
const hideAds = ["ad"];
const hidePromo = ["promotion"];
const hideAdsAndPromo = ["ad", "promotion"];

// Button hrefs
const postJobHrefLink = "pages/postJob.html";
const loginHrefLink = "pages/login.html";
const indextHrefLink = "#";
const healthAnchorHrefLink = "#health";
const loginAnchorHrefLink = "#login";

// Reusable render function - pass selector, data URL, and build function
async function renderJobCard(selectorClassName, dataLocationsPathJson, buildFn, cardType, onClickExpanded) {
    const container = document.querySelector(selectorClassName);
    const response = await fetch(dataLocationsPathJson);
    const data = await response.json();
    container.innerHTML += buildFn(data, cardType);
    if (onClickExpanded) container.onclick = onClickExpanded;
}

async function renderDropDown(selectorClassName, dataLocationsPathJson, buildFunctions) {
    const container = document.querySelector(selectorClassName);
    const response = await fetch(dataLocationsPathJson);
    const data = await response.json();
    container.innerHTML = buildFunctions(data);
} 

// Job cards - expand on click
const expandOnClick = function (e) {
    const card = e.target.closest(".job-card.collapsible-card");
    if (card) card.classList.toggle("expanded");
};

// Render all job cards in original JSON order
// Pass array of types to exclude, or null to show all
renderJobCard(jobCardSelector, jobDatalocationPath, buildJobCards, [], expandOnClick);

// Dropdown menus
renderDropDown(logoMenuSelector, logoDatalocationPath, buildLogoMenu);
// Search
renderDropDown(searchMenuSelector, searchDatalocationPath, buildItemsMenu);
// Location
renderDropDown(locationMenuSelector, locationDatalocationPath, buildLocationMenu);
// Salary
renderDropDown(salaryMenuSelector, salaryDatalocationPath, buildSalaryMenu);
// Benefits
renderDropDown(benefitsMenuSelector, benefitsDatalocationPath, buildItemsMenu);
// Sort
renderDropDown(sortMenuSelector, sortDatalocationPath, buildSortMenu);
// Categories
renderDropDown(categoriesSelector, categoriesDatalocationPath, buildCategories);

// resuable functions
// Buttons render in index.html
buildButton(headerNavSelector, healthAnchorHrefLink, "Health insurance", "health", "health-button");
buildButton(headerNavSelector, postJobHrefLink, "Post a job →", "btn btn-primary", "post-button");
buildButton(headerNavSelector, loginHrefLink, "Log in", "btn btn-secondary", "login-button");
buildButton(barButtonSelector, indextHrefLink, "Post a remote job →", "btn btn-primary");
buildButton(barButtonSelector, indextHrefLink, "Hide this", "btn btn-secondary hide-button");
buildButton(footerInfoSelector, loginAnchorHrefLink, "Subscribe", "btn btn-primary btn-sub");