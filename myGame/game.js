const songList = [
    {
        lyric: ""
        answer: "",
        points: 10
    },
    {
        lyric: "",
        answer: "",
        points: 15
    }
];

let score = 0;
let currentIndex = 0;

function displaySong(songObject) {
    document.getElementById("lyric").textContent =
        songObject.lyric;
}

function checkGuess() {
    const currentSong = songList[currentIndex];
    const guess =
        document.getElementById("guess")
        .value
        .toLowerCase();
    if (guess === currentSong.answer.toLowerCase()) {
        score += currentSong.points;
        document.getElementById("score").textContent =
            score;
        // remove completed song
        songList.splice(currentIndex, 1);
        document.getElementById("remaining").textContent =
            songList.length;
        if (songList.length > 0) {
            currentIndex = 0;
            displaySong(songList[currentIndex]);
        }
        else {
            document.getElementById("lyric")
                .textContent =
                "You completed the game!";
        }
    } else {
        document.getElementById("message")
            .textContent =
            "Try again!";
    }
}