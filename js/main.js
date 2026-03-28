import { renderJobs } from "./render_jobs_func.js";

export const jobListContainer = document.querySelector("#job-listings-container");

async function fetchJsonJobData() {
  const res = await fetch("data/job_data.json");
  //we fetch it from datajson to convert its as array object 
  //inorder to let renderjob functions read as array jobect
  return await res.json();
}

// we wait for data to arraive than we call the renderjobs func to render the data
async function initData() {
  const jobsCardData = await fetchJsonJobData();
  renderJobs(jobListContainer, jobsCardData);
}

// inint the data and calling ther renderJobs func in intniData
initData();
