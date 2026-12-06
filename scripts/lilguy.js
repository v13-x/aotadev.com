const video = document.getElementById("lilguy");
video.addEventListener("ended", () => {
    video.currentTime = 0;
});

async function PlayVideo() {
    try {
        video.currentTime = 0;
        await video.play();
    } catch (error) {
        console.error("Video playback failed:", error);
    }
}

minutes = 3 + (Math.random() * 4)
time = Math.round(minutes * 60000)

console.log(`easter egg plays in ${String(Math.round(minutes))} minutes.`)

setTimeout(PlayVideo, time)