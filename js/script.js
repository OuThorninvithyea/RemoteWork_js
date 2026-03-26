

const jobsData = [
  // ── Ad card (no apply button variant) 
  {
    type: "ad",            // "ad" | "verified" | "highlight" | "standard"
    logo: "images/safetywing.png",
    title: "Nomado Insurance by SafetyWing",
    company: "Remote OK • Full-time • $120k - $160k",
    badges: [],
    middleBadges: [],
    extraBadges: [],
    time: null,
    applyLink: "#",
    applyLabel: "Sign up today",
  },

  // ── Verified + collapsible card ─────────────────────────────
  {
    badgeClass: "title-verified",
    type: "verified collapsible-card",
    logo: "images/ecompany.jpg.png",
    title: "Junior Crypto Analyst & Trader",
    company: "ELEMENTAL TERRA",
    isNew: false,
    locationBadge: "🌏 Worldwide",
    salaryBadge: "💰 $50k - $70k",
    typeBadge: "⏰ Part time",
    middleBadges: ["other", "Crypto", "Finance"],
    extraBadges: ["Web3", "Blockchain", "Defi", "Edu", "Bitcoin", "Ethereum", "Legal"],
    time: null,
    isPinned: true,
    applyLink: "#",
    applyLabel: "Apply now",
    // Expanded detail section
    detail: {
      hiringLabel: "ELEMENTAL TERRA is hiring a",
      roleTitle: "Remote junior Crypto Analyst & Trader",
      paragraphs: [
        "Elemental Terra is a young and rapidly developing company working in the field of digital markets and analytics. We bring together enterprising people who want to master modern approaches to trading, analysis and decision-making in a dynamic market environment.",
        "We are currently looking for a <span class=\"highlight-text none-underline\">Junior Crypto Analyst & Trade</span>r , a novice specialist who is ready to complete training, perform real trading operations and develop under the guidance of experienced mentors."
      ],
      responsibilities: [
        "Perform simple trading operations under the guidance of a mentor.",
        "Execution and support of trading operations on digital markets.",
        "Tracking asset dynamics and market trends.",
        "Maintaining internal records on transactions and statistics.",
        "Analyzing market data, news, and charts for decision-making.",
        "Work with analytical tools and participate in discussions with a team of traders.",
        "The gradual formation and improvement of your own trading strategy.",
        "Perform simple trading operations under the guidance of a mentor."
      ],
      offers: [
        "Working for a young and growing international company.",
        "Remote format — you can work from anywhere in the world.",
        "Flexible schedule — up to 20 hours per week, convenient to combine with study or main activity.",
        "Learning from scratch — all processes and trading tools are mastered with a mentor.",
        "Access to real trading environments and current market data.",
        "Growth possibilities — after training you move to the next level of tasks.",
        "Support at every stage — you will always have a mentor and experienced traders."
      ],
      salaryText: "$50,000 — $70,000/year",
      benefits: ["⏰ Async", "🏖 Paid time off", "📆 4 day workweek", "📚 Learning budget", "🥧 Pay in crypto"],
      companyName: "ELEMENTALTERRA",
      companyWebsite: "https://elementalterra.com",
      companyLogo: "./images/ecompany.jpg.png",
      qrCode: "images/qrcode.png",
      qrLink: "rok.co/ks",
      applyUrl: "https://elementalterra.com/work/remoteok"
    }
  },

  // ── Verified card ───────────────────────────────────────────
  {
    badgeClass: "title-verified",
    type: "verified",
    logo: "images/gp_logo.png",
    title: "Senior Amazon Brand Manager 🎈",
    company: "GNO Partners",
    isNew: true,
    locationBadge: "🌏 Worldwide",
    salaryBadge: "💰 $90k - $140k",
    typeBadge: null,
    middleBadges: ["Sales", "Marketing", "Admin"],
    extraBadges: [],
    time: "26d",
    isPinned: true,
    applyLink: "#",
    applyLabel: "Apply now",
  },

  // ── Highlight card ──────────────────────────────────────────
  {
    type: "highlight",
    logo: "images/a_company.jpg",
    title: "Senior Marketing Manager Paid Ads 🎈",
    company: "Acebet.com",
    isNew: false,
    locationBadge: "🌏 Worldwide",
    salaryBadge: "💰 $50k - $70k",
    typeBadge: null,
    middleBadges: ["Marketing"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "7d",
    applyLink: "#",
    applyLabel: "Apply now",
  },

  // ── Standard cards ──────────────────────────────────────────
  {
    type: "standard",
    logo: "./images/voxmedia.jpg",
    title: "Deputy Editor Future Perfect",
    company: "Vox Media, LLC",
    isNew: true,
    locationBadge: "DC or NYC",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Training", "Growth", "Lead"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "12h",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/cow_company.jpg",
    title: "Senior Marketing Manager Paid Ads",
    company: "Relativity Space",
    isNew: true,
    locationBadge: "Long Beach, California",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Technical", "Support", "Software"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "13h",
    applyLink: "#",
    applyLabel: "Apply now",
  },

  // ── (Promotion banner is rendered separately in renderJobs) ──

  {
    type: "standard",
    logo: "images/ecompany.jpg.png",
    title: "Lance Bridges Estimate and Quotation Company DBA Be",
    company: "ELEMENTAL TERRA",
    isNew: true,
    locationBadge: "🌏 Worldwide",
    salaryBadge: "💰 $50k - $70k",
    typeBadge: "⏰ Part time",
    middleBadges: ["Manager", "Technical", "Travel"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "5m",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/cow_company.jpg",
    title: "Senior IT Systems Engineer Storage and Infrastructu...",
    company: "Relativity Space",
    isNew: true,
    locationBadge: "Long Beach, California",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Technical", "Support", "Software"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "1d",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/logo-square.png",
    title: "Senior Backend Engineer Content",
    company: "onX",
    isNew: true,
    locationBadge: "Bozeman",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Content", "Senior", "Engineer"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "1d",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/image_001_560.png",
    title: "Senior Mobile iOS Engineer",
    company: "Yassir",
    isNew: true,
    locationBadge: "🌏 Probably worldwide",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["iOS", "Design", "Redis"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "1d",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/image_002_6906.png",
    title: "Software Engineer UI",
    company: "Brave",
    isNew: true,
    locationBadge: "Anywhere",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Software", "UI", "Design"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "2d",
    applyLink: "#",
    applyLabel: "Apply now",
  },
  {
    type: "standard",
    logo: "images/image_003_2966.png",
    title: "Executive Assistant",
    company: "Wild Alaskan Company",
    isNew: false,
    locationBadge: "🌏 Probably worldwide",
    salaryBadge: "💰 Upgrade to Premium to see salary",
    typeBadge: null,
    middleBadges: ["Assistant", "Founder", "Executive"],
    extraBadges: ["Web3", "Blockchain", "Defi"],
    time: "2d",
    applyLink: "#",
    applyLabel: "Apply now",
  },
];

const jobList = document.querySelector("#job-listings-container")
const newGif = "./images/new2x.gif";

function renderJobs() {
  let joblist = "";

  for (let i = 0; i < jobsData.length; i++ ) {
    const job = jobsData[i];
    const verified = job.type === "verified" ? "verified" : "";
    const verfiedCollaps = job.type === "verified collapsible-card"? "verified collapsible-card" : "";
    const ad = job.type === "ad" ? "ad" : "";
    const verifiedClass = job.badgeClass === "title-verified" ? "title-verified" : "";
    const adlable = job.applyLabel === "Sign up today" ? "revert-color-apply-now" : "";
    
    joblist += `
   <div class="job-card ${verified} ${ad} ${verfiedCollaps}">
              <div class="job-card-main">
                <div class="job-info clickable-area">
                  <div class="job-info-label">
                    <img src="${job.logo}" alt="Company Logo" class="company-logo" >
                    <div class="job-details">
                    <div class= "title-verified">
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
                  <a href="#" class="btn btn-primary ${adlable}">${job.applyLabel}</a>
                </div>
              </div>
            </div>
    `;
  }
  jobList.innerHTML = joblist;
}
renderJobs();