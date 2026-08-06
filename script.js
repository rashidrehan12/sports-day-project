// 1. Opening Ceremony
function OpeningCeremony(score, raceCallback) {
    console.log("Let the games begin!");
    console.log("Initial Scores:", score);

    // Wait 1 second before starting the first race
    setTimeout(() => {
        raceCallback(score, LongJump);
    }, 1000);
}

// 2. Race 100M
function Race100M(score, longJumpCallback) {
    console.log("\n--- Race 100M ---");
    
    // Wait 3 seconds
    setTimeout(() => {
        console.log("Previous Scores:", JSON.parse(JSON.stringify(score)));

        // Generate random times between 10 and 15 seconds
        let times = {
            red: Math.floor(Math.random() * 6) + 10,
            blue: Math.floor(Math.random() * 6) + 10,
            green: Math.floor(Math.random() * 6) + 10,
            yellow: Math.floor(Math.random() * 6) + 10
        };
        console.log("Race times:", times);

        // Sort colors based on their times (lowest time first)
        let sortedColors = Object.keys(times).sort((a, b) => times[a] - times[b]);
        
        // Allocate scores: 50 for lowest time, 25 for second lowest
        score[sortedColors[0]] += 50;
        score[sortedColors[1]] += 25;

        console.log("Updated Scores:", score);
        
        // Call next event
        longJumpCallback(score, HighJump);
    }, 3000);
}

// 3. Long Jump
function LongJump(score, highJumpCallback) {
    console.log("\n--- Long Jump ---");
    
    // Wait 2 seconds
    setTimeout(() => {
        console.log("Previous Scores:", JSON.parse(JSON.stringify(score)));

        // Select a random color
        let colors = Object.keys(score);
        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        console.log(`${randomColor} won the Long Jump!`);
        
        // Award 150 points to the randomly selected color
        score[randomColor] += 150;
        
        console.log("Updated Scores:", score);
        
        // Call next event
        highJumpCallback(score, AwardCeremony);
    }, 2000);
}

// 4. High Jump
function HighJump(score, awardCallback) {
    console.log("\n--- High Jump ---");
    console.log("Previous Scores:", JSON.parse(JSON.stringify(score)));

    // Prompt user for input
    let input = prompt("What colour secured the highest jump? (red, blue, green, or yellow)");
    
    // Handle user input, checking if it is valid or null
    if (input !== null && input !== "") {
        let normalizedInput = input.trim().toLowerCase();
        
        if (score.hasOwnProperty(normalizedInput)) {
            score[normalizedInput] += 100;
            console.log(`${normalizedInput} won the High Jump!`);
        } else {
            console.log("Event was cancelled due to incorrect color input.");
        }
    } else {
        console.log("Event was cancelled (no input provided).");
    }
    
    console.log("Updated Scores:", score);
    
    // Call final event
    awardCallback(score);
}

// 5. Award Ceremony
function AwardCeremony(score) {
    console.log("\n--- Award Ceremony ---");
    
    // Sort scores in descending order to find the winners
    let sortedScores = Object.entries(score).sort((a, b) => b[1] - a[1]);
    
    // Announce positions accurately
    console.log(`1st Position: ${sortedScores[0][0]} with ${sortedScores[0][1]} points.`);
    console.log(`2nd Position: ${sortedScores[1][0]} with ${sortedScores[1][1]} points.`);
    console.log(`3rd Position: ${sortedScores[2][0]} with ${sortedScores[2][1]} points.`);
    console.log(`4th Position: ${sortedScores[3][0]} with ${sortedScores[3][1]} points.`);
}

// --- Initialize and Start the Program ---
let initialScore = { red: 0, blue: 0, green: 0, yellow: 0 };

// Start the callback chain
OpeningCeremony(initialScore, Race100M);