export function buildCardDetails(job) {
    const adlable = job.applyLabel === "Sign up today" ? "revert-color-apply-now" : "";

    return `
        <div class="card-details-label">
          ${job.time ? `<p class="ad-text">${job.time}</p>` : ''}
          <a href="${job.applyLink}" class="btn btn-primary ${adlable}">${job.applyLabel}</a>
        </div>`;
}
