// Automatically load the app interface after splash screen ends
document.addEventListener("DOMContentLoaded", () => {
    // 2500ms coordinates directly with the 2.5s CSS bar growth animation length
    setTimeout(() => {
        navigateTo('login-screen');
    }, 2500); 
});

/**
 * Handles view switching mechanics across the app showcase
 * @param {string} screenId - The ID selector of the target viewport screen container
 */
function navigateTo(screenId) {
    // Select all workspace screen panels
    const screens = document.querySelectorAll('.screen');
    
    // Clear active modifiers across elements
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Mount target panel element view
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}
