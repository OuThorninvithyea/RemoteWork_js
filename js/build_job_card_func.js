export function renderJobCard(container, data, buildInfo, buildDetails) {
    let html = "";

    for (let i = 0; i < data.length; i++) {
        const job = data[i];

        const verified = job.type === "verified" ? "verified" : "";
        const verifiedCollaps = job.type === "verified collapsible-card" ? "verified collapsible-card" : "";
        const ad = job.type === "ad" ? "ad" : "";

        html += `
    <div class="job-card ${verified} ${ad} ${verifiedCollaps} ${job.cardClass || ''}">
      <div class="job-card-main">
        ${buildInfo ? buildInfo(job) : ''}
        ${buildDetails ? buildDetails(job) : ''}
      </div>
    </div>`;
    }

    container.innerHTML = html;
}
