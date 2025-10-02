let helth = 100;
let gold = 50;

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const healfText = document.querySelector("#healfText");
const goldText = document.querySelector("#goldText");

const locations = [
    {
        name: 'town square',
        buttonname: ["Go to store", "Go to cave", "Go to fight"],
        buttomfunctions: [goStore, goCsve, Fight],
        text: "youre in the town"
    },
    {
        name: 'in the store',
        buttonname: ["buy helth", "Take Money", "Fight"],
        buttomfunctions: [buyHelth, TakeMoney, Fight],
        text: "youre in the store"
    }
]

update(locations[0]);
healfText.innerText = helth;
goldText.innerText = goldText;

function update(location)
{
    button1.innerText = location.buttonname[0];
    button2.innerText = location.buttonname[1];
    button3.innerText = location.buttonname[2];
    button1.onclick = location.buttomfunctions[0];
    button2.onclick = location.buttomfunctions[1];
    button3.onclick = location.buttomfunctions[2];
    text.inner = location.text;
}

function goStore(){
    update(locations[1]);
}

function goTown(){
    update(locations[0]);
}

function TakeMoney()
{
    if(gold >= 100)
    {
        text.innerText = "ypu cant take more money!";
    }
    else {
        gold += 10;
        if(gold > 100) gold = 100;
        goldText.innerText = gold;
        text.innerText = "you took 10 gols";
    }
}

function buyHelth()
{
    if(gold >= 10)
    {
        helth += 10;
        gold -= 10;
        goldText.innerText = gold;
        healfText.innerText = helth;
        text.innerText = "Youre bouht 10 health";
    }
    else {
        text.innerText = "Not enought money";
    }
}

function Fight(){
    helth -=10;
    if(helth <= 0)
    {
        text.innerText = "you was killed";
        if(helth < 0) helth = 0;
        text.innerText = "Stop it yure emmmarrasing!!";
    }
    else
    {
        text.innerText = 'Ypure fighting';
    }
    healfText.innerText = helth;
}

function goCsve(){
    text.innerText = "Youre going to the cave";
}