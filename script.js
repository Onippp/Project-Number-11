// ======================
// MEMBER CHECK
// ======================
function isMember() {
  const data = JSON.parse(localStorage.getItem("memberData"));
  if (!data) return false;

  const now = new Date();
  const expiry = new Date(data.expiry);

  return now < expiry;
}

// ======================
// OPEN ISSUE
// ======================
function openIssue(page) {
  if (isMember()) {
    window.location.href = page;
  } else {
    alert("This content is available for members only.");
    window.location.href = "subscribe.html";
  }
}

// ======================
// GO TO PAYMENT
// ======================
function goPayment() {
  window.location.href = "subscribe.html";
}

// ======================
// LOGOUT
// ======================
function logout() {
  localStorage.removeItem("memberData");

  alert("You have successfully logged out.");
  window.location.href = "index.html";
}

// ======================
// CONTACT FORM
// ======================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    const messages = JSON.parse(localStorage.getItem("messages")) || [];

    messages.push({
      name,
      email,
      message,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("messages", JSON.stringify(messages));

    document.getElementById("contactStatus").innerText =
      "✅ Your message has been sent successfully. Thank you for contacting us.";

    form.reset();
  });
});
