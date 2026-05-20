// Automatically load the app interface after splash screen ends
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM loaded, starting countdown...");
    setTimeout(() => {
        navigateTo('login-screen');
    }, 2500); // 2.5 Seconds
});

function navigateTo(screenId) {
    console.log("Navigating to: " + screenId);
    
    // Find all screens and explicitly hide them using inline styles
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.style.display = 'none';
        screen.classList.remove('active');
    });

    // Find the target screen and explicitly show it
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.style.display = 'block';
        targetScreen.classList.add('active');
    } else {
        console.error("Target screen not found: " + screenId);
    }
}
