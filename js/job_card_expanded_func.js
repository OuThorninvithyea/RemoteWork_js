export function buildExpanded(job) {
    if (!job.detail) return '';

    let paragraphsHtml = "";
    for (let j = 0; j < job.detail.paragraphs.length; j++) {
        paragraphsHtml += `<p>${job.detail.paragraphs[j]}</p>`;
    }

    let responsibilitiesHtml = "";
    for (let j = 0; j < job.detail.responsibilities.length; j++) {
        responsibilitiesHtml += `<li>${job.detail.responsibilities[j]}</li>`;
    }

    let offersHtml = "";
    for (let j = 0; j < job.detail.offers.length; j++) {
        offersHtml += `<li>${job.detail.offers[j]}</li>`;
    }

    let interviewHtml = "";
    for (let j = 0; j < job.detail.interviewProcess.length; j++) {
        interviewHtml += `<li>${job.detail.interviewProcess[j]}</li>`;
    }

    return `
      <div class="job-details-expanded">
        <div class="expanded-job-details">
          <div class="description-column">
             ${job.detail.hiringLabel ? `<p class="hiring-label">${job.detail.hiringLabel}</p>` : ''}
             ${job.detail.roleTitle ? `<h2 class="expanded-title">${job.detail.roleTitle}</h2>` : ''}

             ${paragraphsHtml ? `
             <div class="expanded-paragraphs">
               ${paragraphsHtml}
             </div>
             ` : ''}

             ${responsibilitiesHtml ? `
             <div class="expanded-list-section">
               <h3>Your Responsibilities</h3>
               <ul>
                 ${responsibilitiesHtml}
               </ul>
             </div>
             ` : ''}
          </div>

          <div class="sidebar-container">
             <div class="sidebar-card">
                ${job.logo ? `<img src="${job.logo}" alt="${job.detail.companyName || ''}" class="sidebar-logo">` : ''}
                <div class="sidebar-info">
                   ${job.detail.text ? `<h3 class="sidebar-text">${job.detail.text}</h3>` : ''}
                   ${job.detail.applyUrl ? `<p class="">${job.detail.applyUrl}</p>` : ''}
                   <a href="#" class="btn btn-secondary btn-expanded-apply reve">Apply now</a>
                   <p class="share-this-job">Share this job:</p>
                   <div class="qr-code-section">
                      ${job.detail.qrCode ? `<img src="${job.detail.qrCode}" alt="QR Code" class="qr-img">` : ''}
                      <a href="#" class="btn-secondary btn rok">rok.co/ri</a>
                      <p class="qr-text">Also hiring:</p>
                      <p class="hire">Entry level Crypto Market...</p>
                   </div>
                </div>
             </div>
          </div>

          ${offersHtml ? `
          <div class="expanded-list-section offer">
            <h3>What we offer</h3>
            <ul>
              ${offersHtml}
            </ul>
          </div>
          ` : ''}  ${job.detail.interviewProcess ? `
          <div class="expanded-list-section interview-process">
            <h3>Interview Process</h3>
            <ul>
              ${interviewHtml}
            </ul>
            ${job.detail.interviewNotice ? `<p class="interview-notice">${job.detail.interviewNotice}</p>` : ''}
          </div>
          ` : ''}

          ${job.detail.salary ? `
          <div class="expanded-list-section salary-section">
            <h3>Salary and Compensation</h3>
            <p class="salary-amount">${job.detail.salary}</p>
          </div>
          ` : ''}
        </div>
         ${job.detail.applyQuestion ? `
             <div class="expanded-list-footer-box">
                <h3>${job.detail.applyQuestion}</h3>
                   ${job.detail.applyFormUrl ? `<a class="form-url" href="${job.detail.applyFormUrl}">${job.detail.applyFormUrl}</a>` : ''}
                   ${job.detail.applyFormLabel ? `<a href="#" class="btn btn-primary">${job.detail.applyFormLabel}</a>` : ''}
             </div>
             ` : ''}
      </div>`;
}
