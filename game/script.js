const songList = [
    //creates a few arrays for each song with titles, lyrics, answer, hint, and points and uses const bc they wont change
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
const hintButtonEl = document.getElementById("hintBtn")
const submitButtonEl = document.getElementById("submitBtn")
//sets the score and starting value at 0 also its let instead of const because theyre changing
let score = 0;
let currentIndex = 0;
//changes the score and reamining songs based off of the variables score and songlist.length
function updateStats() {
    document.getElementById("score").textContent = score;
    document.getElementById("remaining").textContent = songList.length;
}

/* for of loops for each song in the song list, it will go through values of song list in a new array and then
adds the titles to that before returning the values in one string with a dash between them */
function getRemainingTitles() {
    const titles = [];
    for (const song of songList) {
        titles.push(song.title);
    }
    return titles.join(" - ");
}

/*checks if the song the user guesses is correct by going back to the array and checking for answer if 
 it is it returns true and they move on and if its false they are prompted to try again */
function isAnswerMatch(song, guess) {
    for (const validAnswer of song.answer) {
        if (validAnswer === guess) {
            return true;
        }
    }
    return false;
}
//goes to my html document to get elements hint and then makes it empty so the previous hint doesnt show
function displaySong() {
    document.getElementById("hint").textContent = "";
    //this if statement checks if there are more songs and then changes it to the next one if the condition is true
    if (songList.length > 0) {
        currentIndex = 0;
        //then it gets the lyric spot in html and puts the song lyrics there from the next song
        document.getElementById("lyric").textContent = '"' + songList[currentIndex].lyric + '"';
    } else {
        //if they dont have any songs left it will show they completed the game and then it disbales all the buttons bc they wont use them anymore
        document.getElementById("lyric").textContent = "You completed the game!";
        document.getElementById("guess").disabled = true;
        document.getElementById("submitBtn").disabled = true;
        document.getElementById("hintBtn").disabled = true;
    }
    //shows songs remaining and score as their final score and 0 songs left
    updateStats();
}

function showHint() {
    //checks if there are any songs remaining
    if (songList.length === 0) return;
    //if there are it will go to the html hint element and the display the hint that goes with the song from the current index
    document.getElementById("hint").textContent = "Hint: " + songList[currentIndex].hint;
}

function checkGuess() {
    //checks how many songs are left and then finds the current score
    if (songList.length === 0) return;
    const song = songList[currentIndex];
    //it gets the guess in the little guess box from html and then takes it and makes it lowercase
    const input = document.getElementById("guess");
    const guess = input.value.toLowerCase();
    //this ensures no errors because if they dont type in anything it will make them type something in
    const message = document.getElementById("message");
    if (guess === "") {
        message.textContent = "Type a song title first!";
        return;
    }
    //now it checks if their answer is correct using previous function
    if (!isAnswerMatch(song, guess)) {
        message.textContent = "Try again!";
        return;
    }
    score += song.points;
    //gives them their points and displays the song and its point value
    message.textContent = "Correct! +" + song.points + " points";
    input.value = "";
    const item = document.createElement("li");
    item.textContent = song.title + " (+" + song.points + " pts)";
    //adds the correctly guessed song to the guessedList and then changes the index
    document.getElementById("guessedList").innerHTML +=
        "<li>" + song.title + " (+" + song.points + " pts)</li>";
}
//calls function displayed above to trigger all the other functions
displaySong();

hintButtonEl.addEventListener("click", showHint);
submitButtonEl.addEventListener("click", checkGuess);