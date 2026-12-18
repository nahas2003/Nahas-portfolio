const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/muhammednahas2003@gmail.com";
let popupTimer = null;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function SendMSG(e) {
  e.preventDefault();

  const nam_txt = document.querySelector("#name");
  const email_txt = document.querySelector("#email");
  const subject_txt = document.querySelector("#subject");
  const message_txt = document.querySelector("#message");
  const honey_txt = document.querySelector("#_honey");
  const sendBtn = document.querySelector("#send_msg");

  const name = nam_txt.value.trim();
  const email = email_txt.value.trim();
  const subject = subject_txt.value.trim();
  const message = message_txt.value.trim();
  const honey = honey_txt ? honey_txt.value : "";

  if (!name || !email || !subject || !message) {
    return failure("Please fill in all required fields.");
  }

  if (!isValidEmail(email)) {
    return failure("Please enter a valid email address.");
  }

  const originalBtnText = sendBtn ? sendBtn.textContent : "Send Message";
  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
  }

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _subject: "Portfolio Contact: " + subject,
        _replyto: email,
        _template: "table",
        _captcha: "false",
        _honey: honey
      })
    });

    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      data = null;
    }

    const isSuccess = response.ok && data && (data.success === true || data.success === "true");

    if (isSuccess) {
      nam_txt.value = "";
      email_txt.value = "";
      subject_txt.value = "";
      message_txt.value = "";
      success("Message sent! Thank you.");
    } else {
      const serverMsg = data && typeof data.message === "string" && data.message.trim()
        ? data.message.trim()
        : "Failed to send message. Please try again.";
      failure(serverMsg);
    }
  } catch (_) {
    failure("Network error. Please try again or email directly.");
  } finally {
    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.textContent = originalBtnText;
    }
  }
}

function showPopup(selector, fallbackText, customText, duration) {
  const thank = document.querySelector(".msg-pop-up");
  const fail = document.querySelector(".failed-msgpop");
  if (thank) thank.style.display = "none";
  if (fail) fail.style.display = "none";

  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = customText || fallbackText;
  el.style.display = "block";

  if (popupTimer) {
    clearTimeout(popupTimer);
  }
  popupTimer = setTimeout(() => {
    el.style.display = "none";
  }, duration);
}

function success(msg) {
  showPopup(".msg-pop-up", "Message sent! Thank you.", msg, 4000);
}

function failure(msg) {
  showPopup(".failed-msgpop", "Failed to send message. Please try again.", msg, 4500);
}

const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", SendMSG);
}
