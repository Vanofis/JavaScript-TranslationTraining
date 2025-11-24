let correct = 0;
let wrong = 0;
let winTimer;
let currentWordIndex = 0;
const winDelay = 250;
let words =
[
    ["always", "завжди", ""],
    ["sometimes", "іноді", ""],
    ["often", "часто", ""],
    ["weather", "погода", ""],
    ["school", "школа", ""],
    ["word", "слово", ""],
    ["language", "мова", ""],
    ["pen", "ручка", ""],
    ["pencil", "олівець", ""],
    ["textbook", "зошит", ""],
];
const inputField = $("#inputField");

shuffle();
updateText();

$("#leftButton").on("click", function()
{
    if (currentWordIndex - 1 < 0)
    {
        return;
    }

    words[currentWordIndex][2] = inputField.val();
    currentWordIndex--;
    updateText();
});
$("#rightButton").on("click", function()
{
    if (currentWordIndex + 1 >= words.length)
    {
        return;
    }

    words[currentWordIndex][2] = inputField.val();
    currentWordIndex++;
    updateText();
});
inputField.on("input", function()
{
    words[currentWordIndex][2] = inputField.val();
    correct = 0;
    wrong = 0;
    for (let i = 0; i < words.length; i++)
    {
        if (words[i][2] === "")
        {
            continue;
        }

        if (words[i][1].toLowerCase() === words[i][2].toLowerCase())
        {
            correct++;
        }
        else
        {
            wrong++;
        }
    }

    $(".correct").text("Correct: " + correct);
    $(".wrong").text("Wrong: " + wrong);

    if (correct === words.length)
    {
        clearTimeout(winTimer);
        winTimer = setInterval(function()
        {
            if (correct !== words.length)
            {
                return;
            }

            alert("Every word is correct! You won!");
            reset();
        }, winDelay);
    }
});

function shuffle()
{
    words.sort(()=>Math.random() - Math.random() * Math.random());
}

function updateText()
{
    $(".stats").text(currentWordIndex + 1 + "/" + words.length);
    $(".wordTab").text(words[currentWordIndex][0]);
    inputField.val(words[currentWordIndex][2]);
}

function reset()
{
    for (let i = 0; i < words.length; i++)
    {
        words[i][2] = "";
    }

    shuffle();
    correct = 0;
    wrong = 0;
    currentWordIndex = 0;
    updateText();
}