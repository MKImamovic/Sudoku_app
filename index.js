let currentRow = 0;
let currentCol = 0;
let sudokuSolutin = [];
let mistakeCounter;
let counter = document.getElementById("mistakeCounter");
const timeElement = document.getElementById("timeElement");
const finish = document.getElementById("finish");
const mistakes = document.getElementById("mistakes");
const time = document.getElementById("time");
let timer = null;
let isRunning = false;
let elapsedTime = 0;
let startTime = 0;

    
async function generate(grade){
    mistakeCounter = 0;
    
    counter.textContent = mistakeCounter;
    const url = `https://api.api-ninjas.com/v1/sudokugenerate?difficulty=${grade}`;
    const key = "cXbihl8kGXZN0x+bIMHpUw==R9jjfnqFmdXY1qim";
    
    try{

        const rez = await fetch(url, {
            method:"GET",
            headers:{
                "X-Api-Key":key,
                "Content-Type":"application-json"
            }
        });

        const data = await rez.json();
        console.log(data);
        sudokuPuzzle = data.puzzle;
        sudokuSolution = data.solution;
        renderSudoku(data.puzzle);


    }catch(error){
        console.error("Error while fetching",error);
    }
}

function renderSudoku(puzzle) {
    mistakeCounter = 0;
    Reset();
    const grid = document.getElementById("sudokuGrid");
    grid.innerHTML = ""; 
    counter.style.display = "grid";


    grid.style.display = "grid";
    grid.style.gridTemplateColumns = "repeat(9, 1fr)";
    grid.style.width = "490px"; 

    puzzle.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            const cellDiv = document.createElement("div");
            cellDiv.classList.add("cell");
            cellDiv.textContent = cell !== null ? cell : ""; 
            cellDiv.dataset.row = rowIndex;
            cellDiv.dataset.col = colIndex;

            if(rowIndex === 0 && colIndex === 0){
                cellDiv.classList.add("active");
                Start();
                timeElement.style.display = "grid";
            }

            grid.appendChild(cellDiv);
        });
    });

    document.addEventListener("keydown", handleKeyPress);
}

function handleKeyPress(event) {
    const grid = document.getElementById("sudokuGrid");
    const cells = grid.getElementsByClassName("cell");
    
    const currentCell = document.querySelector(".cell.active");
    if (!currentCell) return;
    
    let enteredValue = null;
    const row = parseInt(currentCell.dataset.row);
    const col = parseInt(currentCell.dataset.col);
    
    if (currentCell) {
        currentCell.classList.remove("active");
    }

    if (event.key >= "1" && event.key <= "9") {
        enteredValue = parseInt(event.key);
    
        if (!sudokuSolution || !sudokuSolution[row] || sudokuSolution[row][col] === undefined) {
            console.error("Solution data is not available.");
            return;
        }
    
        const correctValue = sudokuSolution[row][col]; 
    
        if(enteredValue === correctValue){
            currentCell.textContent = enteredValue;
            currentCell.style.color = "green";
        } else {
            currentCell.style.color = "red";
            mistakeCounter++;
            counter.textContent = mistakeCounter;
        }
    }
    else if(event.key === "Backspace"){
        currentCell.textContent = "";
        currentCell.style.color = "black";
    }

    

    switch (event.key) {
        case "ArrowUp":
            if (currentRow > 0) currentRow--;
            break;
        case "ArrowDown":
            if (currentRow < 8) currentRow++;
            break;
        case "ArrowLeft":
            if (currentCol > 0) currentCol--;
            break;
        case "ArrowRight":
            if (currentCol < 8) currentCol++;
            break;
    }

    
    const newActiveCell = [...cells].find(
        cell => 
            parseInt(cell.dataset.row) === currentRow &&
            parseInt(cell.dataset.col) === currentCol
    );

    if (newActiveCell) {
        newActiveCell.classList.add("active");
    }
}

function submit(){
    const cells = document.getElementsByClassName("cell");
    let isCorrect = true;
    

    [...cells].forEach(cell => {
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        const userValue = parseInt(cell.textContent) || 0;
        const correctValue = sudokuSolution[row][col];

        if (userValue !== correctValue) {
            cell.style.backgroundColor = "lightcoral"; 
            isCorrect = false;
        } else {
            cell.style.backgroundColor = "lightgreen"; 
        }
    });

    if (isCorrect) {
        
        
        Stop();
        
    } else {
        alert("❌ Oops! Some numbers are incorrect. Try again!");
    }

}



function Start(){
    
    let elapsedTime = 0;
    if(!isRunning){
        startTime = Date.now() - elapsedTime;
        timer = setInterval(update, 1);
        isRunning = true;
    }
}

function Stop(){
    finish.style.display = "flex";
    if(isRunning){
        clearInterval(timer);
        isRunning = false;
        counter.style.display = "none";
        mistakes.textContent = `You have made ${mistakeCounter} mistakes`;

        const currentTime = Date.now();
        elapsedTime = currentTime - startTime;
        let hours = Math.floor(elapsedTime / (60 * 60 * 1000));
        let minutes = Math.floor((elapsedTime % (60 * 60 * 1000)) / (60 * 1000));
        let seconds = Math.floor((elapsedTime % (60 * 1000)) / 1000);

        hours = String(hours).padStart(2, "0");
        minutes = String(minutes).padStart(2, "0");
        seconds = String(seconds).padStart(2, "0");

        time.textContent = `Your finishing time is ${hours}:${minutes}:${seconds}`;
    }
}

function Reset(){
    clearInterval(timer);
    elapsedTime = "00:00:00";
    timeElement.textContent = elapsedTime;
    isRunning = false;
}

function update(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime ;
    let hours = Math.floor(elapsedTime / (60 * 60 * 1000));
    let minutes = Math.floor((elapsedTime % (60 * 60 * 1000)) / (60 * 1000));
    let seconds = Math.floor((elapsedTime % (60 * 1000)) / 1000);

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    
    timeElement.textContent = `${hours}:${minutes}:${seconds}`;

}