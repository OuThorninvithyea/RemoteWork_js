const newGif = "./images/new2x.gif";

export function buildJobInfo(job) {
    const verifiedClass = job.badgeClass === "title-verified" ? "title-verified" : "";

    return `
        <div class="job-info clickable-area">
          <div class="job-info-label">
            <img src="${job.logo}" alt="Company Logo" class="company-logo">
            <div class="job-details">
              <div class="title-verified">
                <h3>${job.title}</h3>
                ${verifiedClass ? `<span class="${job.badgeClass} verified-label">VERIFIED</span>` : ''}
              </div>
              <p>
                ${job.company}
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
        </div>`;
}
