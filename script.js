// Set anniversary date: March 28, 2026 (Month index 2 = March)
const anniversaryDate = new Date(2026, 2, 28); 

function updateDaysCounter() {
    const now = new Date();
    
    // Calculate difference in milliseconds
    const difference = now - anniversaryDate;

    // Convert milliseconds directly into whole numbers of days
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    // Update the counter on the HTML page
    const counterElement = document.getElementById('days-count');
    if (counterElement) {
        // If the date is in the past, show the count. Otherwise, default to 0.
        counterElement.innerText = days >= 0 ? days : 0;
    }
}

// Run immediately on page load
updateDaysCounter();

// Keep it updated in the background checking every hour
setInterval(updateDaysCounter, 3600000);