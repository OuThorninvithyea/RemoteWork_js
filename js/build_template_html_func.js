export const newGif = "./images/new2x.gif";

// build html using loop than, we will insert in to html using another functions
export function buildJobsHtml(jobs) {
  let html = "";
  
  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    // the in the job_data in json have keyvlaue name promotions
      // it will render this also with the detials of it
    if (job.type === "promotion") {
      html += `
      <div class="promotion-container">
        <div class="promotion-img">
          <img src="${job.img}" alt="promotonImage">
        </div>
        <div class="promotion-text">
          <h2 class="promotion-title">${job.title}</h2>
          <div class="promotion-paragraph">
            <p>${job.paragraph}</p>
          </div>
          <div class="promotion-rating">${job.rating}</div>
          <div class="get-acces-btn btn btn-primary">${job.button}</div>
        </div>
      </div>
      `;
      continue;
    }
    // this is a conditions, that set what should render and what should not base on the conditions on the data json 
    const verified = job.type === "verified" ? "verified" : "";
    const verifiedCollaps = job.type === "verified collapsible-card" ? "verified collapsible-card" : "";
    const ad = job.type === "ad" ? "ad" : "";
    const verifiedClass = job.badgeClass === "title-verified" ? "title-verified" : "";
    const adlable = job.applyLabel === "Sign up today" ? "revert-color-apply-now" : "";

    // generate or redner this if its have data in json, this is for the details of each job-card
    let detailHtml = "";
    if (job.detail) {
        // this is when we build a pragraph for expanded card when use click in job-card
      let paragraphsHtml = "";
      for (let j = 0; j < job.detail.paragraphs.length; j++) {
        paragraphsHtml += `<p>${job.detail.paragraphs[j]}</p>`;
      }
    // this is also build a detilas 
      let responsibilitiesHtml = "";
      for (let j = 0; j < job.detail.responsibilities.length; j++) {
        responsibilitiesHtml += `<li>${job.detail.responsibilities[j]}</li>`;
      }

      let offersHtml = "";
      for (let j = 0; j < job.detail.offers.length; j++) {
        offersHtml += `<li>${job.detail.offers[j]}</li>`;
      }

      let interviewHtml = "";
      if (job.detail.interviewProcess) {
        for (let j = 0; j < job.detail.interviewProcess.length; j++) {
          interviewHtml += `<li>${job.detail.interviewProcess[j]}</li>`;
        }
      }
      // this is the html that we build for insert into index.html
      detailHtml = `
      <div class="job-details-expanded">
        <div class="expanded-job-details">
          <div class="description-column">
             <p class="hiring-label">${job.detail.hiringLabel}</p>
             <h2 class="expanded-title">${job.detail.roleTitle}</h2>
            
             <div class="expanded-paragraphs">
               ${paragraphsHtml}
             </div>

             <div class="expanded-list-section">
               <h3>Your Responsibilities</h3>
               <ul>
                 ${responsibilitiesHtml}
               </ul>
             </div>
          </div>

          <div class="sidebar-container">
             <div class="sidebar-card">
                <img src="${job.logo}" alt="${job.detail.companyName}" class="sidebar-logo">
                <div class="sidebar-info">
                   <h3 class="sidebar-text">${job.detail.text}</h3>
                   <p class="">${job.detail.applyUrl}</p>
                   <a href="#" class="btn btn-secondary btn-expanded-apply reve">Apply now</a>
                   <p class="share-this-job">Share this job:</p>
                   <div class="qr-code-section">
                      <img src="${job.detail.qrCode}" alt="QR Code" class="qr-img">
                      <a href="#" class="btn-secondary btn rok">rok.co/ri</a>
                      <p class="qr-text">Aslo hiring:</p>
                      <p class="hire">Entry level Crypto Market...</p>
                   </div>
                </div>
             </div>
          </div>

          <div class="expanded-list-section offer">
            <h3>What we offer</h3>
            <ul>
              ${offersHtml}
            </ul>
          </div>

          ${job.detail.interviewProcess ? `
          <div class="expanded-list-section interview-process">
            <h3>Interview Process</h3>
            <ul>
              ${interviewHtml}
            </ul>
            <p class="interview-notice">${job.detail.interviewNotice}</p>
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
                   <a class="form-url" href="${job.detail.applyFormUrl}">${job.detail.applyFormUrl}</a>
                   <a href="#" class="btn btn-primary">${job.detail.applyFormLabel}</a>
             </div>
             ` : ''}
      </div>`;
    }

    html += `
    <div class="job-card ${verified} ${ad} ${verifiedCollaps}">
      <div class="job-card-main">
        <div class="job-info clickable-area">
          <div class="job-info-label">
            <img src="${job.logo}" alt="Company Logo" class="company-logo" >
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
        </div>
        <div class="card-details-label">
          ${job.time ? `<p class="ad-text">${job.time}</p>` : ''}
          <a href="${job.applyLink}" class="btn btn-primary ${adlable}">${job.applyLabel}</a>
        </div>
      </div>
      ${detailHtml}
    </div>
    `;
  }
  return html;
}
