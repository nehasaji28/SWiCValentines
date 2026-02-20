// STEP 1: Get all the elements from the HTML

const envelopeScreen = document.getElementById("envelope-container");
const letterScreen   = document.getElementById("letter-container");
const letterWindow   = document.querySelector(".letter-window");

const yesBtn    = document.querySelector(".yes-btn");
const noBtn     = document.querySelector(".no-btn");

const title     = document.getElementById("letter-title");
const catImg    = document.getElementById("letter-cat");
const buttons   = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

// STEP 2: Click the envelope → show the letter

envelopeScreen.addEventListener("click", function() {
  envelopeScreen.style.display = "none";  // hide envelope
  letterScreen.style.display = "flex";    // show letter

  // Small delay so the CSS animation plays smoothly
  setTimeout(function() {
    letterWindow.classList.add("open");
  }, 50);
});

// STEP 3: Track how big the YES button should be

let yesSize = 1; // starts at normal size (1 = 100%)

// STEP 4: Click NO → grow the YES button

noBtn.addEventListener("click", function() {
  yesSize = yesSize + 2; // make YES bigger each time NO is clicked

  // Move YES to the center of the screen
  yesBtn.style.position  = "fixed";
  yesBtn.style.top       = "50%";
  yesBtn.style.left      = "50%";

  // Apply the new size (translate(-50%,-50%) keeps it centered)
  yesBtn.style.transform = "translate(-50%, -50%) scale(" + yesSize + ")";
});


// STEP 5: Click YES → show the happy ending!

yesBtn.addEventListener("click", function() {
  title.textContent = "Yippeeee!";        // change the title text
  catImg.src = "cat_dance.gif";            // swap the cat gif
  letterWindow.classList.add("final");     // trigger CSS size change
  buttons.style.display = "none";          // hide the buttons
  finalText.style.display = "block";       // show the date details
});