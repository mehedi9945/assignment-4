// Initial Job Data
let jobs = [
    { id: 1, company: "Mobile First Corp", role: "React Native Developer", location: "Remote", type: "Full-time", salary: "$80,000 - $110,000", desc: "Build cross-platform mobile applications using React Native. Work on products used by millions.", status: "none" },
    { id: 2, company: "WebFlow Agency", role: "Web Designer & Developer", location: "Los Angeles, CA", type: "Part-time", salary: "$60,000 - $80,000", desc: "Create stunning web experiences for high-profile clients. Must have portfolio with modern UI trends.", status: "none" },
    { id: 3, company: "DataViz Solutions", role: "Data Visualization Specialist", location: "Boston, MA", type: "Full-time", salary: "$120,000 - $155,000", desc: "Transform complex data into compelling visualizations. Required skills: D3.js, React, and SQL.", status: "none" },
    { id: 4, company: "CloudFirst Inc", role: "Backend Developer", location: "Seattle, WA", type: "Full-time", salary: "$130,000 - $160,000", desc: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps.", status: "none" },
    { id: 5, company: "Innovation Labs", role: "UI/UX Engineer", location: "Austin, TX", type: "Full-time", salary: "$110,000 - $140,000", desc: "Create beautiful and functional user interfaces for our suite of products. Strong design skills required.", status: "none" },
    { id: 6, company: "MegaCorp Solutions", role: "JavaScript Developer", location: "New York, NY", type: "Full-time", salary: "$140,000 - $170,000", desc: "Build enterprise applications with JavaScript and modern frameworks. We offer great benefits.", status: "none" },
    { id: 7, company: "StartupXYZ", role: "Full Stack Engineer", location: "Remote", type: "Full-time", salary: "$90,000 - $120,000", desc: "Join our fast-growing startup and work on our core platform. Experience with Node.js required.", status: "none" },
    { id: 8, company: "TechCorp Industries", role: "Senior Frontend Developer", location: "San Francisco, CA", type: "Full-time", salary: "$150,000 - $175,000", desc: "We are looking for an experienced developer to build scalable web apps using React and TypeScript.", status: "none" }
];

let currentTab = 'all';

// Initialize App
function init() {
    renderJobs();
    updateCounts();
}

function renderJobs() {
    const container = document.getElementById('jobs-container');
    const emptyState = document.getElementById('empty-state');
    
    let filteredJobs = jobs;
    if (currentTab !== 'all') {
        filteredJobs = jobs.filter(job => job.status === currentTab);
    }

    container.innerHTML = '';
    
    if (filteredJobs.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        filteredJobs.forEach(job => {
            const card = document.createElement('div');
            card.className = "job-card bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative mb-4";
            card.innerHTML = `
                <button onclick="deleteJob(${job.id})" class="absolute top-4 right-4 text-gray-400 hover:text-red-500">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
                <h3 class="font-bold text-lg text-slate-800">${job.company}</h3>
                <p class="text-blue-600 font-medium mb-2">${job.role}</p>
                <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mb-3">
                    <span>${job.location}</span> • <span>${job.type}</span> • <span>${job.salary}</span>
                </div>
                <div class="bg-blue-50 text-blue-700 text-[10px] font-bold uppercase px-2 py-1 rounded inline-block mb-3">
                    ${job.status === 'none' ? 'NOT APPLIED' : job.status}
                </div>
                <p class="text-gray-600 text-sm mb-5 leading-relaxed">${job.desc}</p>
                <div class="flex gap-3">
                    <button onclick="updateStatus(${job.id}, 'interview')" class="border border-green-500 text-green-600 px-4 py-1.5 rounded text-sm font-semibold hover:bg-green-50 transition ${job.status === 'interview' ? 'bg-green-500 text-white hover:bg-green-600' : ''}">INTERVIEW</button>
                    <button onclick="updateStatus(${job.id}, 'rejected')" class="border border-red-400 text-red-500 px-4 py-1.5 rounded text-sm font-semibold hover:bg-red-50 transition ${job.status === 'rejected' ? 'bg-red-500 text-white hover:bg-red-600' : ''}">REJECTED</button>
                </div>
            `;
            container.appendChild(card);
        });
    }
    document.getElementById('section-count').innerText = filteredJobs.length;
}

function updateStatus(id, newStatus) {
    const job = jobs.find(j => j.id === id);
    if (job.status === newStatus) {
        job.status = 'none'; // Toggle off if clicked again
    } else {
        job.status = newStatus;
    }
    renderJobs();
    updateCounts();
}

function deleteJob(id) {
    jobs = jobs.filter(j => j.id !== id);
    renderJobs();
    updateCounts();
}

function filterJobs(tab) {
    currentTab = tab;
    // Update active tab UI
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
    renderJobs();
}

function updateCounts() {
    document.getElementById('total-count').innerText = jobs.length;
    document.getElementById('interview-count').innerText = jobs.filter(j => j.status === 'interview').length;
    document.getElementById('rejected-count').innerText = jobs.filter(j => j.status === 'rejected').length;
}

