/* =====================================================
   AI WORLD - script.js (shared by all 25 pages)
   Each function runs only when a button calls it with
   onclick, so it is safe to load on every page.
   ===================================================== */


/* ===== 1. MOBILE MENU (hamburger button) ===== */
function toggleMenu() {
  var menu = document.getElementById("navLinks");   // the <ul> with all links

  if (menu.className.indexOf("open") === -1) {
    menu.className = "nav-links open";              // show the menu
  } else {
    menu.className = "nav-links";                   // hide the menu
  }
}


/* ===== 2. FILTER BUTTONS (used on the AI Tools pages) =====
   category is one of: all, coding, study, design
   Every tool card needs an id in the ids list below.      */
function filterTools(category) {
  var ids = ["tool1", "tool2", "tool3", "tool4", "tool5"];

  for (var i = 0; i < ids.length; i++) {
    var card = document.getElementById(ids[i]);
    if (card === null) {
      continue;                                     // skip ids not on this page
    }

    if (category === "all") {
      card.style.display = "block";                 // show every card
    } else if (card.className.indexOf(category) !== -1) {
      card.style.display = "block";                 // card matches the filter
    } else {
      card.style.display = "none";                  // hide the others
    }
  }
}


/* ===== 3. PROMPT HELPER (used on the Prompt Generator page) ===== */
function generatePrompt() {
  var role = document.getElementById("roleSelect").value;   // chosen role
  var result = document.getElementById("promptResult");     // output box

  if (role === "Student") {
    result.innerHTML = "Act as a friendly tutor. Explain [topic] in simple words with one real-life example, then give me 5 practice questions with answers.";
  } else if (role === "Teacher") {
    result.innerHTML = "Act as an experienced teacher. Create a 40-minute lesson plan on [topic] for [grade level], with an activity, a short quiz, and homework.";
  } else if (role === "Developer") {
    result.innerHTML = "Act as a senior developer. Review this [language] code, find bugs, explain each problem simply, and show the corrected version: [paste code].";
  } else if (role === "Normal User") {
    result.innerHTML = "Help me with [task]. Give me clear step-by-step instructions in plain language, and ask me questions if you need more details.";
  } else {
    result.innerHTML = "Please choose a role first.";
  }
}


/* ===== 4. CONTACT / FEEDBACK FORM VALIDATION ===== */
function submitForm() {
  var name = document.getElementById("nameInput").value;
  var email = document.getElementById("emailInput").value;
  var message = document.getElementById("msgInput").value;

  if (name === "") {
    alert("Please enter your name.");
  } else if (email === "" || email.indexOf("@") === -1) {
    alert("Please enter a valid email address.");
  } else if (message === "") {
    alert("Please write a message.");
  } else {
    alert("Thank you, " + name + "! Your feedback was sent.");
    document.getElementById("nameInput").value = "";    // clear the form
    document.getElementById("emailInput").value = "";
    document.getElementById("msgInput").value = "";
  }
}


/* ===== 5. NEWSLETTER BOX (Home page) ===== */
function subscribe() {
  var email = document.getElementById("newsEmail").value;
  var note = document.getElementById("newsNote");       // message under the box

  if (email === "") {
    note.innerHTML = "Please type your email address.";
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    note.innerHTML = "That email does not look right. Example: name@example.com";
  } else {
    note.innerHTML = "You are subscribed. Watch your inbox for new AI tools.";
    document.getElementById("newsEmail").value = "";
  }
}




var aiWords = [
  "Coding Assistant",
  "Study & Exam Tutor",
  "Smart Prompt Helper",
  "Daily Productivity Guide"
];

var wordIndex = 0;
var charIndex = 0;
var isDeleting = false;

function runTypingEffect() {
  var target = document.getElementById("typingText");
  if (!target) {
    return;
  }

  var currentWord = aiWords[wordIndex];

  if (isDeleting == false) {
    charIndex = charIndex + 1;
    target.innerText = currentWord.substring(0, charIndex);

    if (charIndex == currentWord.length) {
      isDeleting = true;
      setTimeout(runTypingEffect, 1200);
      return;
    }
  } else {
    charIndex = charIndex - 1;
    target.innerText = currentWord.substring(0, charIndex);

    if (charIndex == 0) {
      isDeleting = false;
      wordIndex = wordIndex + 1;
      if (wordIndex == aiWords.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(runTypingEffect, 100);
}

runTypingEffect();
/* =====================================================
   INTERACTIVE NESTED CIRCLES & CARDS (WHAT IS AI PAGE)
   ===================================================== */
function showAiLayer(num) {
  for (var i = 1; i <= 4; i++) {
    var ring = document.getElementById("ring" + i);
    var card = document.getElementById("lcard" + i);
    var detail = document.getElementById("ldetail" + i);
    var sign = document.getElementById("sign" + i);

    if (i == num) {
      ring.classList.add("active-ring");
      card.classList.add("active-card");
      detail.style.display = "block";
      sign.innerText = "×";
    } else {
      ring.classList.remove("active-ring");
      card.classList.remove("active-card");
      detail.style.display = "none";
      sign.innerText = "+";
    }
  }
}

