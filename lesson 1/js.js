document.addEventListener('DOMContentLoaded', () => {
    let xp = 0;
    let health = 100;
    let gold = 50;
    let correntWeapon = 0;
    let fighting;
    let monsterHealth;
    let inventory = ['stick'];

    const button1 = document.querySelector("#button1");
    const button2 = document.querySelector("#button2");
    const button3 = document.querySelector("#button3");
    const text = document.querySelector("#text");
    const xpText = document.querySelector("#xpText");
    const healfText = document.querySelector("#healfText");
    const goldText = document.querySelector("#goldText");
    const monsterStat = document.querySelector("#monsterStat");
    const monsterName = document.querySelector("#monsterName");
    const monsterHelth = document.querySelector("#monsterHelth");

    const locations = [
        {
            name: "town square",
            buttonText: ["Go to Store", "Go to Cave", "Fight Dragon"],
            buttonFunctions: [goStore, goCave, fightDragon],
            text: "You are in the town square."
        },
        {
            name: "store",
            buttonText: ["Buy 10 Health (10 gold)", "Take Money", "Go to Town"],
            buttonFunctions: [buyHealth, takingMoney, goTown],
            text: "You're in the town city now."
        }
    ];

    // Инициализация кнопок и интерфейса
    update(locations[0]);
    xpText.innerText = xp;
    healfText.innerText = health;
    goldText.innerText = gold;

    function update(location) {
        button1.innerText = location.buttonText[0];
        button2.innerText = location.buttonText[1];
        button3.innerText = location.buttonText[2];
        button1.onclick = location.buttonFunctions[0];
        button2.onclick = location.buttonFunctions[1];
        button3.onclick = location.buttonFunctions[2];
        text.innerText = location.text;
    }

    function goTown() {
        update(locations[0]);
    }

    function goStore() {
        update(locations[1]);
    }

    function goCave() {
        text.innerText = "You enter the cave...";
    }

    function fightDragon() {
        text.innerText = "You fight the dragon!";
    }

    function buyHealth() {
        if (gold >= 10) {
            gold -= 10;
            health += 10;
            goldText.innerText = gold;
            healfText.innerText = health;
            text.innerText = "You bought 10 health.";
        } else {
            text.innerText = "Not enough gold!";
        }
    }

    function buyWeapon() {
        text.innerText = "You bought a weapon!";
    }

    function takingMoney() {
        if(gold >= 0)
        {
            gold = gold + 10;
            goldText.innerText = gold;
        }
        else if(gold = 100) {
            gold = gold + 0;
            text.innerText = "do wont take more";
        }
        else {
            text.innerText = "Do not take money";
        }
        text.innerText = "Ypure taking money"
    }
});