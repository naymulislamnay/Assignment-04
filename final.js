/********    Problem-01   ********/

function totalFine(fare) {
    // You have to write your code here

    if (fare <= 0 || typeof fare !== 'number') {
        return "Invalid";
    }

    let surCharge = fare * (20 / 100);
    let fine = fare + surCharge + 30;

    return fine;
}




/********    Problem-02   ********/

function onlyCharacter(str) {
    // You have to write your code here

    if (typeof str !== 'string') {
        return "Invalid";
    }

    let finalOutput = "";

    for (let i = 0; i < str.length; i++) {

        if (str[i] !== " ") {
            finalOutput += str[i];
        }
    }

    return finalOutput.toUpperCase();
}




/********    Problem-03   ********/

function bestTeam(player1, player2) {
    // You have to write your code here

    let team1Result = player1.foul + player1.cardY + player1.cardR;
    let team2Result = player2.foul + player2.cardY + player2.cardR;

    if (team1Result < team2Result) {
        return player1.name;
    }

    else if (team1Result > team2Result) {
        return player2.name;
    }

    else if (team1Result === team2Result) {
        return "Tie";
    }

    else {
        return "Invalid";
    }

}






/********    Problem-04   ********/

function isSame(arr1, arr2) {
    // You have to write your code here

    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    for (let i = 0; i < arr1.length; i++) {
        if (arr1.length !== arr2.length || arr1[i] !== arr2[i]) {
            return "false";
        }
    }

    return "true";
}






/********    Problem-05   ********/

function resultReport(marks) {
    // You have to write your code here

    let finalScore = 0;
    let pass = 0;
    let fail = 0;

    let totalScore = 0;

    if (!Array.isArray(marks)) {
        return "Invalid";
    }


    for (let i = 0; i < marks.length; i++) {

        totalScore += marks[i];

        if (typeof marks[i] !== "number") {
            return "Invalid";
        }

        else if (marks[i] < 40) {
            fail++;
        }

        else if (marks[i] >= 40) {
            pass++;
        }
    }

    if (totalScore === 0) {
        finalScore = 0;
        return { finalScore, pass, fail };
    }

    finalScore = Math.round(totalScore / marks.length);

    const finalResult = { finalScore, pass, fail };
    return finalResult;
}


