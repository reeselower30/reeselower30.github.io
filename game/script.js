const songList = [
    {
        title: "West Coast - Lana Del Rey",
        lyric: "Down on the West Coast, they got their icons",
        answer: ["west coast", "westcoast"],
        hint: "This is a Lana Del Rey song",
        points: 10
    },
    {
        title: "deja vu - Olivia Rodrigo",
        lyric: "Car rides to Malibu, Strawberry ice cream, One spoon for two",
        answer: ["deja vu", "dejavu"],
        hint: "This is an Olivia Rodrigo song",
        points: 15
    },
    {
        title: "Stuck - Panchiko",
        lyric: "When I feel I feel this way, Maybe tomorrow",
        answer: ["stuck"],
        hint: "This is a Panchiko song",
        points: 15
    },
    {
        title: "Drivers License - Olivia Rodrigo",
        lyric: "Red lights, stop signs, I still see your face in the white cars, front yards",
        answer: ["drivers license", "driver's license", "drivers licence", "driver's licence"],
        hint: "This is an Olivia Rodrigo song",
        points: 10
    },
    {
        title: "Let The Light In - Lana Del Rey",
        lyric: "'Cause everytime you say you're gonna go, I just smile 'cause babe I already know",
        answer: ["let the light in"],
        hint: "This is a Lana Del Rey song",
        points: 20
    },
    {
        title: "All They Wanted - Panchiko",
        lyric: "It's all he ever wanted, To feel like she's wanted",
        answer: ["all they wanted"],
        hint: "This is a Panchiko song",
        points: 15
    },
    {
        title: "Pop - Osamason",
        lyric: "Post up just to flex up",
        answer: ["pop"],
        hint: "This is an Osamason song",
        points: 15
    }
];

let score = 0;
let currentIndex = 0;

function updateStats() {
    document.getElementById("score").textContent = score;
    document.getElementById("remaining").textContent = songList.length;
}

// for...of loops directly over each song object in songList
function getRemainingTitles() {
    const titles = [];
    for (const song of songList) {
        titles.push(song.title);
    }
    return titles.join(" | ");
}

// for...of loops directly over each accepted string in song.answer
function isAnswerMatch(song, guess) {
    for (const validAnswer of song.answer) {
        if (validAnswer === guess) {
            return true;
        }
    }
    return false;
}

// for...in loops over the property keys of a song object
function printSongFields(song) {
    for (const key in song) {
        console.log(key + ": " + song[key]);
    }
}

function displaySong() {
    document.getElementById("hint").textContent = "";

    if (songList.length > 0) {
        currentIndex = 0;
        document.getElementById("lyric").textContent = '"' + songList[currentIndex].lyric + '"';
    } else {
        document.getElementById("lyric").textContent = "You completed the game!";
        document.getElementById("guess").disabled = true;
        document.getElementById("submitBtn").disabled = true;
        document.getElementById("hintBtn").disabled = true;
    }

    updateStats();
}

function showHint() {
    if (songList.length === 0) return;
    document.getElementById("hint").textContent = "Hint: " + songList[currentIndex].hint;
}

function checkGuess() {
    if (songList.length === 0) return;

    const currentSong = songList[currentIndex];
    const input = document.getElementById("guess");
    const guess = input.value.toLowerCase().trim();

    if (guess === "") {
        document.getElementById("message").textContent = "Type a song title first!";
        return;
    }

    if (isAnswerMatch(currentSong, guess)) {
        score += currentSong.points;
        document.getElementById("message").textContent = "Correct! +" + currentSong.points + " points";
        input.value = "";

        const item = document.createElement("li");
        item.textContent = currentSong.title + " (+" + currentSong.points + " pts)";
        document.getElementById("guessedList").appendChild(item);

        songList.splice(currentIndex, 1);
        displaySong();
    } else {
        document.getElementById("message").textContent = "Try again!";
    }
}

document.getElementById("submitBtn").addEventListener("click", checkGuess);
document.getElementById("hintBtn").addEventListener("click", showHint);

document.getElementById("guess").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        checkGuess();
    }
});

displaySong();