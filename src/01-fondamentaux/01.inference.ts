let score = 0;
let website = "example.com";
let isLoggedIn = true;

function calculateScore(score: number, isLoggedIn: boolean): string {
    if (isLoggedIn) {
        score += 10;
        return `Score updated for ${website}: ${score}`;

    }
    else {
        score -= 5;
        return `Score updated for ${website}: ${score}`;
    }
}

function displayWebsite(): void {
    console.log(`Website: ${website}`);
}

function checkLoginStatus(): void {
    if (isLoggedIn) {
        console.log("User is logged in.");
    } else {
        console.log("User is not logged in.");
    }
}

// Example usage
console.log(calculateScore(10, true));
displayWebsite();
checkLoginStatus();