document.addEventListener("DOMContentLoaded", () => {
    const loadingOverlay = document.getElementById("loading-overlay")
    const mainContent = document.getElementById("main-content")
  
    // Simulate loading time
    setTimeout(() => {
      loadingOverlay.classList.add("hidden") // Start fade-out
      loadingOverlay.addEventListener(
        "transitionend",
        () => {
          loadingOverlay.style.display = "none" // Fully hide after transition
          mainContent.classList.remove("hidden") // Show main content
        },
        { once: true },
      ) // Ensure event listener is removed after first use
    }, 2000) // Adjust this time to control how long the loading screen is visible
  })
  
  