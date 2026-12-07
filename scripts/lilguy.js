const video = document.getElementById("lilguy");
video.addEventListener("ended", () => {
    video.currentTime = 0;
});

async function PlayVideo() {
    console.log('playing easter egg')
    try {
        video.currentTime = 0;
        await video.play();
    } catch (error) {
        console.error("Video playback failed:", error);
    }
}

minutes = 3 + (Math.random() * 2)
time = Math.round(minutes * 60000)

setTimeout(PlayVideo, time)