const API_BASE_URL = "http://localhost:8080";

const form = document.getElementById("email-form");
const subjectInput = document.getElementById("subject");
const emailTextInput = document.getElementById("emailText");
const submitButton = document.getElementById("submit-button");
const errorMessage = document.getElementById("error-message");
const placeholder = document.getElementById("placeholder");
const result = document.getElementById("result");
const summary = document.getElementById("summary");
const urgency = document.getElementById("urgency");
const humanReview = document.getElementById("human-review");
const urgencyReason = document.getElementById("urgencyReason");
const replySuggestion = document.getElementById("replySuggestion");

function sanitizeText(value) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

function validateInput(subject, emailText) {
  if (subject.length > 200) {
    return "Subject must be 200 characters or less";
  }

  if (emailText.length < 20) {
    return "Email text must be at least 20 characters";
  }

  if (emailText.length > 12000) {
    return "Email text must be 12000 characters or less";
  }

  return "";
}

function setError(message) {
  if (!message) {
    errorMessage.textContent = "";
    errorMessage.classList.add("hidden");
    return;
  }

  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
}

function resetResult() {
  result.classList.add("hidden");
  placeholder.classList.remove("hidden");
}

function renderResult(data) {
  summary.textContent = data.summary;
  urgency.textContent = data.urgency;
  urgency.className = `urgency urgency-${data.urgency}`;
  humanReview.textContent = data.needsHumanReview ? "Recommended" : "Not needed";
  humanReview.className = data.needsHumanReview ? "flag flag-yes" : "flag flag-no";
  urgencyReason.textContent = data.urgencyReason;
  replySuggestion.textContent = data.replySuggestion;
  placeholder.classList.add("hidden");
  result.classList.remove("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setError("");

  const payload = {
    subject: sanitizeText(subjectInput.value),
    emailText: sanitizeText(emailTextInput.value)
  };

  const validationMessage = validateInput(payload.subject, payload.emailText);

  if (validationMessage) {
    resetResult();
    setError(validationMessage);
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Analyzing...";

  try {
    const response = await fetch(`${API_BASE_URL}/api/analyze-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const issueText = Array.isArray(data?.issues)
        ? data.issues.map((issue) => issue.message).join(", ")
        : data?.message || "Request failed";
      throw new Error(issueText);
    }

    renderResult(data);
  } catch (error) {
    resetResult();
    setError(error.message || "Unable to analyze email");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Analyze Email";
  }
});

