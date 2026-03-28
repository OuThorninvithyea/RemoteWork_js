import { jobListContainer, renderJobs } from "./job_card_function.js";

async function loadJobs(container, renderFn) {
  const res = await fetch("data/job_data.json");
  const jobsData = await res.json();
  renderFn(container, jobsData);
}

// code douc  fesfe aha hafjaedafkkefnesjfnsenfesjnfesjnfejsnfjesnfjnse fh ach wtf is this bro
// code noob jm tihs is so buns bro wtf.
//saybou bro
// shit code im out bro
//loading job functions
loadJobs(jobListContainer, renderJobs);
