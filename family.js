// FAMILY CHRISTMAS WEBSITE
const people = {
    dad: {
        name: "Dad",
        password: "CHELSEA",
        letter: `
            <p>Thank you for always giving me a chance to prove myself, even in moments when things don't go as planned. Thank you for believing in me enough to give me a second chance, and sometimes even a third. 😂❤️</p>
            <p>Thank you for always being a role model to me and for being a supportive dad in your own way.</p>
            <p>Thank you for always providing opportunities for me and, more importantly, for providing for us in general.</p>
            <p>I just wanted to take this opportunity to let you know how much you mean to me and how much I appreciate everything you do.</p>
            <p>Merry Christmas, Dad. ❤️</p>
        `
    },
    mum: {
        name: "Mum",
        password: "chelsea",
        letter: `
            <p>Thank you for always going out of your way to make sure I have the things I need. From buying my provisions and getting me clothes to making sure I have the basic necessities, I genuinely appreciate all of it.</p>
            <p>Thank you for always being there whenever I need something, even when I ask at the last minute. 😂❤️ I know it isn't always convenient, but you still find a way to come through for me.</p>
            <p>Please know that none of these things goes unnoticed, and none of it is ever taken for granted.</p>
            <p>And of course, I hope for even more. 😂❤️</p>
            <p>Honestly, I just wanted to use this Christmas season to show you how much I appreciate and love you.</p>
            <p>Merry Christmas, Mum. ❤️</p>
        `
    },
    bobo: {
        name: "Bobo T",
        password: "Manchester",
        letter: `
            <p>I just wanted to use this opportunity not only to show you what I had been working on at aptech😂, but also to appreciate you for being such a great brother to me.</p>
            <p>Thank you for always being a guiding hand, for helping me whenever I find myself in difficult situations, and for being there to protect me from problems I sometimes struggle to handle on my own.</p>
            <p>Thank you for always helping me get out of tight settings, for the advice you give me, and for always being willing to stand up for me and help present my case, especially in moments when it felt like I was the only one trying to make myself heard.</p>
            <p>I want you to know that none of these things will ever be forgotten or taken for granted by me.</p>
            <p>I just wanted to use this little gift to show you how much I appreciate you and how grateful I am to have you as my brother.</p>
            <p>Thank you, bro. Merry Christmas. I hope you’re having a wonderful one over there.</p>
        `
    },
    kenny: {
        name: "Kenny",
        password: "Barcelona",
        letter: `
            <p>To my brother, my friend, my sponsor whenever I’ve needed help, and someone who has always been there to offer advice whenever I’ve needed it.</p>
            <p>Thank you for being the person who calms me down in moments when I feel like I can’t speak to anyone else. There have been times when I couldn’t bring myself to explain things to anybody, but somehow, I could always talk to you, and you were always there for me.</p>
            <p>Whether it was helping me financially, giving me advice, or simply being someone I could lean on, you’ve always come through for me.</p>
            <p>And I also want to thank you for something else: for being the reason I became a Barcelona supporter. 😂❤️</p>
            <p>I don’t know if you remember, but the first match I ever watched was Bayern versus Chelsea. I remember you telling me you were supporting Bayern, so naturally, I decided to support them too, and when chelsea haramed their way to the win that’s when my hatred for them started.</p>
            <p>It’s one of those little memories I’ll always remember.</p>
            <p>I just wanted you to know how much I look up to you,appreciate you, and love you brother.</p>
            <p>Merry Christmas, bro. I hope you’re having a wonderful one, and I’m hoping this new year that we are going to will be a truly great one for you. ❤️</p>
        `
    },
    damilohun: {
        name: "Damilohun",
        password: "Mary",
        letter: `
            <p>This was probably the toughest one to write because of how our relationship has always been. We've had our ups and downs, our rosy moments and our rocky ones. 😂</p>
            <p>But despite everything, I just want you to know how much I love you as my sister.</p>
            <p>No matter how much we argue, disagree or fight, I want you to know that I would never trade you for anybody else. There is genuinely no other person I would rather have as my sister.</p>
            <p>We may not always see eye to eye, and things may not always be perfect between us, but that will never change how much you mean to me.</p>
            <p>I love you, sis. Merry Christmas. ❤️</p>
        `
    }
};
// SELECT A FAMILY MEMBER
let selectedPerson = null;
function selectPerson(personId) {
    selectedPerson = people[personId];
    if (!selectedPerson) return;
    const panel = document.getElementById("passwordPanel");
    panel.innerHTML = `
        <button class="close-button" onclick="closePassword()">×</button>
        <div class="password-icon">🔐</div>
        <h2>${selectedPerson.name}</h2>
        <p>Enter your special password to open your Christmas letter.</p>
        <input
            type="password"
            id="passwordInput"
            placeholder="Enter your password"
            autocomplete="off"
        >
        <button class="unlock-button" onclick="unlockLetter()">
            Open My Letter →
        </button>
        <p id="errorMessage" class="error-message"></p>
    `;
    panel.hidden = false;
    document.getElementById("passwordInput").focus();
    panel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
// CHECK PASSWORD AND OPEN LETTER
function unlockLetter() {
    const input = document.getElementById("passwordInput");
    const error = document.getElementById("errorMessage");
    if (!selectedPerson || !input) return;
    if (input.value === selectedPerson.password) {
        showLetter(selectedPerson);
    } else {
        error.textContent = "Incorrect password. Please try again.";
        input.value = "";
        input.focus();
    }
}
// DISPLAY THE PERSONAL LETTER
function showLetter(person) {
    const panel = document.getElementById("passwordPanel");
    panel.innerHTML = `
        <div class="letter-view">
            <div class="password-icon">❤️</div>
            <p class="welcome-small">A MESSAGE FROM MY HEART</p>
            <h2>Merry Christmas, ${person.name}!</h2>
            <div class="personal-letter">
                ${person.letter}
            </div>
            <p class="letter-ending">With love, always. ❤️</p>
            <button class="unlock-button" onclick="backToFamily()">
                ← Back to Family
            </button>
        </div>
    `;
    panel.hidden = false;
    panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
// CLOSE PASSWORD PANEL
function closePassword() {
    const panel = document.getElementById("passwordPanel");
    panel.hidden = true;
    selectedPerson = null;
}
// RETURN FROM LETTER TO FAMILY CARDS
function backToFamily() {
    const panel = document.getElementById("passwordPanel");
    panel.hidden = true;
    panel.innerHTML = "";
    selectedPerson = null;
}
// ALLOW ENTER KEY TO SUBMIT PASSWORD
document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const input = document.getElementById("passwordInput");
        if (input && !document.getElementById("passwordPanel").hidden) {
            unlockLetter();
        }
    }
});