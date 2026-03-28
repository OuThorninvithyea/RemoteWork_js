import { buildJobsHtml } from "./build_template_html_func.js";

export function renderJobs(jobCard, data) {
    jobCard.innerHTML = buildJobsHtml(data);

    jobCard.onclick = function (e) {
        const card = e.target.closest(".job-card.collapsible-card");
        if (card) card.classList.toggle("expanded");
    };
}