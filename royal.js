
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});



document.querySelectorAll(".dropdown-toggle").forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();

        const parent = item.closest(".dropdown");
        parent.classList.toggle("open");
    });
});



function showSignup() {
    document.getElementById("signupForm").style.display = "flex";
    document.getElementById("loginForm").style.display = "none";
}

function showLogin() {
    document.getElementById("loginForm").style.display = "flex";
    document.getElementById("signupForm").style.display = "none";
}



function signup() {
    const name = document.getElementById("su-name").value;
    const email = document.getElementById("su-email").value;
    const password = document.getElementById("su-password").value;

    if (!name || !email || !password) {
        alert("Fill all fields");
        return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email }));
    alert("Account created successfully!");
}

function login() {
    const email = document.getElementById("li-email").value;
    const password = document.getElementById("li-password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email) {
        alert("Login successful!");
    } else {
        alert("Invalid credentials");
    }
}


let totalRaised = 0;
const goal = 500000;

function addDonation() {
    const name = document.getElementById("donorName").value;
    const amount = Number(document.getElementById("donationAmount").value);

    if (!name || !amount) return alert("Enter valid details");

    totalRaised += amount;

    document.getElementById("amountRaised").innerText = `₦${totalRaised.toLocaleString()}`;

    const percent = Math.min((totalRaised / goal) * 100, 100);
    document.getElementById("progressFill").style.width = percent + "%";
    document.getElementById("percentage").innerText = `${percent.toFixed(1)}% completed`;

    // Add to list
    const li = document.createElement("li");
    li.textContent = `${name} donated ₦${amount}`;
    document.getElementById("donationList").appendChild(li);
}

function payNow() {
    const amount = document.getElementById("customAmount").value;
    const email = prompt("Enter your email");

    if (!amount || !email) {
        alert("Fill required fields");
        return;
    }

    let handler = PaystackPop.setup({
        key: "YOUR_PUBLIC_KEY_HERE",
        email: email,
        amount: amount * 100,
        currency: "NGN",

        callback: function (response) {
            alert("Payment successful! Ref: " + response.reference);
            document.getElementById("successModal").classList.add("show");
        },

        onClose: function () {
            alert("Transaction cancelled");
        }
    });

    handler.openIframe();
}

function closeModal() {
    document.getElementById("successModal").classList.remove("show");
}


document.getElementById("prayerForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Prayer request submitted successfully 🙏");
    this.reset();
});



document.getElementById("contactForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    document.getElementById("successBox").style.display = "block";
    this.reset();
});


let selectedRating = 0;

document.querySelectorAll(".stars span").forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = star.dataset.value;

        document.querySelectorAll(".stars span").forEach(s => {
            s.classList.remove("active");
        });

        for (let i = 0; i < selectedRating; i++) {
            document.querySelectorAll(".stars span")[i].classList.add("active");
        }
    });
});

document.getElementById("reviewForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const comment = document.getElementById("comment").value;

    const review = document.createElement("div");
    review.classList.add("review");

    review.innerHTML = `
        <h4>${name}</h4>
        <p>${comment}</p>
        <div class="rating">${"★".repeat(selectedRating)}</div>
    `;

    document.getElementById("reviewsContainer").appendChild(review);

    this.reset();
});



let slideIndex = 0;

function showSlides() {
    const slides = document.querySelectorAll(".slide");

    slides.forEach(s => s.classList.remove("active"));

    slideIndex++;
    if (slideIndex > slides.length) slideIndex = 1;

    slides[slideIndex - 1].classList.add("active");

    setTimeout(showSlides, 3000);
}

showSlides();


let countdownTime = 2 * 60 * 60; 

setInterval(() => {
    let hours = Math.floor(countdownTime / 3600);
    let minutes = Math.floor((countdownTime % 3600) / 60);
    let seconds = countdownTime % 60;

    document.getElementById("countdown").innerText =
        `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

    countdownTime--;

    if (countdownTime < 0) countdownTime = 0;
}, 1000);