// Dynamic year
document.getElementById("year").textContent = new Date().getFullYear();

// Last updated date
const lastUpdated = new Date(document.lastModified);
document.getElementById("lastUpdated").textContent = lastUpdated.toLocaleDateString();
