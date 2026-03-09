const jobs = [
{
company:"Mobile First Corp",
position:"React Native Developer",
location:"Remote",
type:"Full Time",
salary:"$130,000 - $175,000",
description:"Build cross-platform mobile applications using React Native.Work on products used by millions of users worldwide.",
status:"all"
},

{
company:"WebFlow Agency",
position:"Web Designer & Developer",
location:"Los Angeles, CA",
type:"Part Time",
salary:"$80,000 - $120,000",
description:"Create stunning web experiences for high-profile clients.Must have portfolio and experience with modern web design trends.",
status:"all"
},

{
company:"DataViz Solutions",
position:"Data Visualization Specialist",
location:"Boston, MA",
type:"Full Time",
salary:"$125,000 - $165,000",
description:"Transform complex data into compelling visualization.Required skills: D3.js, react, and strong analytical thinking.",
status:"all"
},

{
company:"CloudFirst Inc",
position:"Backend Developer",
location:"Seattle",
type:"Full Time",
salary:"$140,000 - $190,000",
description:"Design and maintain scallable backend systems using python and aAWS. Work with modern DevOps practices and cloud infrastructure.",
status:"all"
},

{
company:"Innovation Labs",
position:"UI UX Engineer",
location:"Austin",
type:"Full Time",
salary:"$110,000 - $150,000",
description:"Design product interfaces.",
status:"all"
},

{
company:"MegaCorp Solutions",
position:"JavaScript Developer",
location:"New York",
type:"Full Time",
salary:"$130,000 - $170,000",
description:"Build enterprise applications.",
status:"all"
},

{
company:"StartupXYZ",
position:"Full Stack Engineer",
location:"Remote",
type:"Full Time",
salary:"$120,000 - $160,000",
description:"Develop startup products.",
status:"all"
},

{
company:"TechCorp Industries",
position:"Senior Frontend Developer",
location:"San Francisco",
type:"Full Time",
salary:"$130,000 - $175,000",
description:"Create scalable frontend apps.",
status:"all"
}

]


let currentTab = "all"


function renderJobs(){

const jobList = document.getElementById("jobList")
const emptyMessage = document.getElementById("emptyMessage")

jobList.innerHTML=""

let filteredJobs = jobs.filter(job => {

if(currentTab === "all") return true  

return job.status === currentTab

})


if(filteredJobs.length === 0){

emptyMessage.classList.remove("hidden")
return

}

emptyMessage.classList.add("hidden")


filteredJobs.forEach((job,index)=>{

const card = document.createElement("div")

card.className="job-card"

card.innerHTML=`

<h3>${job.company}</h3>

<p>${job.position}</p>

<p class="job-info">${job.location} • ${job.type}</p>

<p>${job.salary}</p>

<p>${job.description}</p>

<div class="buttons">

<button class="interview" onclick="setInterview(${index})">
Interview
</button>

<button class="rejected" onclick="setRejected(${index})">
Rejected
</button>

<button class="delete" onclick="deleteJob(${index})">
Delete
</button>

</div>

`

jobList.appendChild(card)

})

updateDashboard()

}



function setInterview(index){

jobs[index].status="interview"
renderJobs()

}



function setRejected(index){

jobs[index].status="rejected"
renderJobs()

}



function deleteJob(index){

jobs.splice(index,1)
renderJobs()

}



function showTab(tab){

currentTab = tab
renderJobs()

}



function updateDashboard(){

document.getElementById("totalCount").innerText = jobs.length

const interview = jobs.filter(job => job.status==="interview").length

const rejected = jobs.filter(job => job.status==="rejected").length

document.getElementById("interviewCount").innerText = interview
document.getElementById("rejectedCount").innerText = rejected

document.getElementById("jobCount").innerText = jobs.length + " Jobs"

}


renderJobs()