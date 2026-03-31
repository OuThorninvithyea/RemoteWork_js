export function buildPromotion(job) {
    return `
      <div class="promotion-container">
        ${job.img ? `
        <div class="promotion-img">
          <img src="${job.img}" alt="promotonImage">
        </div>
        ` : ''}
        <div class="promotion-text">
          ${job.title ? `<h2 class="promotion-title">${job.title}</h2>` : ''}
          ${job.paragraph ? `
          <div class="promotion-paragraph">
            <p>${job.paragraph}</p>
          </div>
          ` : ''}
          ${job.rating ? `<div class="promotion-rating">${job.rating}</div>` : ''}
          ${job.button ? `<div class="get-acces-btn btn btn-primary">${job.button}</div>` : ''}
        </div>
      </div>`;
}
