document.getElementById("feedback-form").addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = document.getElementById("customer-name");
    const emailInput = document.getElementById("customer-email");
    const ratingInput = document.getElementById("rating");
    const commentsInput = document.getElementById("comments");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const rating = ratingInput.value;
    const comments = commentsInput.value.trim();

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const ratingError = document.getElementById("rating-error");
    const commentsError = document.getElementById("comments-error");

    nameError.textContent = "";
    emailError.textContent = "";
    ratingError.textContent = "";
    commentsError.textContent = "";

    let isValid = true;

    if (name.length < 2) {
        nameError.textContent = "Please enter your name (at least 2 characters).";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (rating === "") {
        ratingError.textContent = "Please select a rating.";
        isValid = false;
    }

    if (comments.length < 10) {
        commentsError.textContent = "Feedback must be at least 10 characters long.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    const noFeedbackMsg = document.getElementById("no-feedback-msg");
    if (noFeedbackMsg) {
        noFeedbackMsg.style.display = "none";
    }

    const feedbackList = document.getElementById("feedback-list");

    const card = document.createElement("div");
    card.className = "feedback-card";

    const cardHeader = document.createElement("div");
    cardHeader.className = "feedback-card-header";

    const authorSpan = document.createElement("span");
    authorSpan.textContent = `${name} (${email})`;

    const ratingSpan = document.createElement("span");
    ratingSpan.className = "feedback-rating";
    ratingSpan.textContent = `Rating: ${rating} / 5 ★`;

    const commentPara = document.createElement("p");
    commentPara.textContent = comments;

    cardHeader.appendChild(authorSpan);
    cardHeader.appendChild(ratingSpan);
    card.appendChild(cardHeader);
    card.appendChild(commentPara);

    feedbackList.prepend(card);

    document.getElementById("feedback-form").reset();
});
