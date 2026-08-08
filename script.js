// Get all proposal screens

const screens = document.querySelectorAll(".proposal-screen");


// Current screen

let currentScreen = 0;


// Get all YES buttons

const yesButtons = document.querySelectorAll(".yes-btn");


// Get all NO buttons

const noButtons = document.querySelectorAll(".no-btn");


// Function to show a screen

function showScreen(number) {

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    screens[number].classList.add("active");

    currentScreen = number;
}


// NO button

noButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Move to next screen

        if (currentScreen < screens.length - 1) {

            showScreen(currentScreen + 1);

        }

    });

});



// YES button

yesButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Show final screen

        showScreen(screens.length - 1);

    });

});



