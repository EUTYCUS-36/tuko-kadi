document.addEventListener('DOMContentLoaded', () => {

    // 1. Setup the Deadline Countdown
    // Target: March 30, 2026 (For demonstration, change the year to the current/next year in production)
    const targetDate = new Date("march 30, 2026 23:59:59").getTime();
    const countdownElement = document.getElementById('countdown-close');

    if (countdownElement) {
        const updateTimer = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            // Calculations
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Output the result
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s LEFT`;

            // If finished
            if (distance < 0) {
                clearInterval(updateTimer);
                countdownElement.innerHTML = "PHASE 1 CLOSED";
                countdownElement.style.color = "#666";
            }
        }, 1000);
    }

    // 2. Interactive Alerts (UX)
    const alertUser = (message) => {
        alert(`RADA: ${message}`);
    };

    // Binding to the specific JS classes added in HTML
    document.querySelector('.js-check-id').addEventListener('click', () => alertUser("Make sure the ID is original. Photocopy hapa haitambuliki. Mapema ndio best!"));
    
    document.querySelector('.js-register').addEventListener('click', () => alertUser("Use the official IEBC portal to find the polling base closest to you. This is where you bring the power. Tuko Kadi!"));
    
    document.querySelector('.js-volunteer').addEventListener('click', () => alertUser("Protecting the vote is as important as casting it. Form itajazwa mapema hapa script. Join a local movement as an agent. Tunalinda Kura!"));

});