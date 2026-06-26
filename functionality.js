document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("wildlife-video");
    const toggleBtn = document.getElementById("video-toggle-btn");

    // Click event handler for the custom control button
    toggleBtn.addEventListener("click", () => {
        if (video.paused || video.ended) {
            // Requirement fulfilled: Plays it if it is not playing already
            video.play();
            toggleBtn.textContent = "Pause Video";
        } else {
            // Requirement fulfilled: Hides (pauses) the video execution if it is playing
            video.pause();
            toggleBtn.textContent = "Play Video";
        }
    });

    // Sync button text if a user interacts with native player controls instead
    video.addEventListener("play", () => {
        toggleBtn.textContent = "Pause Video";
    });

    video.addEventListener("pause", () => {
        toggleBtn.textContent = "Play Video";
    });
});
