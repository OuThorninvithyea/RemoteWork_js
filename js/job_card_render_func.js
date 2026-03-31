import { buildPromotion } from "./job_card_promotion_func.js";
import { buildExpanded } from "./job_card_expanded_func.js";

const newGif = "./images/new2x.gif";

export function buildJobCards(data, cardType) {
  let html = "";
  let filtered = [];
  for (let i = 0; i < data.length; i++) {
    if (cardType.includes(data[i].type)) {
      // skip this job
    } else {
      filtered.push(data[i]);
    }
  }

  for (let i = 0; i < filtered.length; i++) {
    const job = filtered[i];

    if (job.type === "promotion") {
      html += buildPromotion(job);
      continue;
    }

    const verified = job.type === "verified" ? "verified" : "";
    const verifiedCollaps = job.type === "verified collapsible-card" ? "verified collapsible-card" : "";
    const ad = job.type === "ad" ? "ad" : "";
    const verifiedClass = job.badgeClass === "title-verified" ? "title-verified" : "";
    const adlable = job.applyLabel === "Sign up today" ? "revert-color-apply-now" : "";

    html += `
        <div class="job-card ${verified} ${ad} ${verifiedCollaps} ${job.cardClass || ''}">
          <div class="job-card-main">
            <div class="job-info clickable-area">
              <div class="job-info-label">
                ${job.logo ? `<img src="${job.logo}" alt="Company Logo" class="company-logo">` : ''}
                <div class="job-details">
                  <div class="title-verified">
                    ${job.title ? `<h3>${job.title}</h3>` : ''}
                    ${verifiedClass ? `<span class="${job.badgeClass} verified-label">VERIFIED</span>` : ''}
                  </div>
                  <p>
                    ${job.company ? job.company : ''}
                    ${job.isNew ? `
                    <span class="new-gif-stlye">
                      <img src="${newGif}" alt="New">
                    </span>
                    ` : ""}
                  </p>
                  <div class="job-badges">
                    ${job.locationBadge ? `<span class="badge">${job.locationBadge}</span>` : ''}
                    ${job.salaryBadge ? `<span class="badge">${job.salaryBadge}</span>` : ''}
                    ${job.typeBadge ? `<span class="badge">${job.typeBadge}</span>` : ''}
                  </div>
                </div>
              </div>
              <div class="job-badges">
                    <span class="badge middle-badge black-border">
                      <span class="hover-on-filter">Add to filters</span>
                      Training
                    </span>
                    <span class="badge middle-badge black-border">
                      <span class="hover-on-filter">Add to filters</span>
                      Growth
                    </span>
                    <span class="badge middle-badge black-border">
                      <span class="hover-on-filter">Add to filters</span>
                      Lead
                    </span>
                    <span class="badge extra-badge">Web3</span>
                    <span class="badge extra-badge">Blockchain</span>
                    <span class="badge extra-badge">Defi</span>
              </div>
            </div>
            <div class="card-details-label">
              ${job.time ? `<p class="ad-text">${job.time}</p>` : ''}
              ${job.applyLabel ? `<a href="${job.applyLink || '#'}" class="btn btn-primary ${adlable}">${job.applyLabel}</a>` : ''}
            </div>
          </div>
          ${buildExpanded(job)}
        </div>`;
  }

  return html;
}
