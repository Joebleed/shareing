/*********************************
 *  LOGIN SYSTEM (ID + PASSWORD)
 *********************************/
function login() {
    const id = document.getElementById("loginId")?.value;
    const pass = document.getElementById("loginPass")?.value;

    const fixedId = "hossam";
    const fixedPass = "1020304050";

    if (id === fixedId && pass === fixedPass) {
        sessionStorage.setItem("loggedIn", "true");
        window.location.href = "home.html";
    } else {
        alert("ID أو كلمة السر غير صحيحة ❌");
    }
}

/*********************************
 *  PROTECT PAGES
 *********************************/
(function protectPages() {
    const page = window.location.pathname;

    if (page.includes("home.html") || page.includes("result.html")) {
        if (!sessionStorage.getItem("loggedIn")) {
            window.location.href = "index.html";
        }
    }
})();

/*********************************
 *  ANALYZE VIDEO (MESSAGES STEP BY STEP)
 *********************************/
function analyze() {
    const linkInput = document.getElementById("videoLink");
    const msg = document.getElementById("message");

    if (!linkInput || !msg) return;

    const link = linkInput.value.trim();

    if (link === "") {
        alert("من فضلك ضع رابط الفيديو ❌");
        return;
    }

    // قبول روابط فيسبوك فقط
    if (!link.includes("facebook.com") && !link.includes("fb.watch")) {
        alert("مسموح بروابط فيديو فيسبوك فقط ❌");
        return;
    }

    sessionStorage.setItem("videoLink", link);

    // ✨ الرسائل (عدّلهم براحتك)
    const messages = [
        "جاري فحص الرابط 🔍",
        "جاري الاتصال بخوادم المشاركه ⏳",
        "جاري بدأ المشاركه 📊"
    ];

    let index = 0;
    msg.innerText = messages[index];

    const interval = setInterval(() => {
        index++;
        if (index < messages.length) {
            msg.innerText = messages[index];
        } else {
            clearInterval(interval);
            window.location.href = "result.html";
        }
    }, 2000); // كل رسالة بعد 2 ثانية
}

/*********************************
 *  RESULT PAGE
 *********************************/
function loadResult() {
    const link = sessionStorage.getItem("videoLink");

    const linkEl = document.getElementById("videoUrl");
    const viewsEl = document.getElementById("views");
    const likesEl = document.getElementById("likes");
    const commentsEl = document.getElementById("comments");

    if (!linkEl) return;

    linkEl.innerText = link || "—";

    const errorText = "خطأ غير معروف";

    viewsEl.innerText = errorText;
    likesEl.innerText = errorText;
    commentsEl.innerText = errorText;

    viewsEl.style.color = "red";
    likesEl.style.color = "red";
    commentsEl.style.color = "red";
}

/*********************************
 *  LOGOUT
 *********************************/
function logout() {
    const link = sessionStorage.getItem("videoLink");

    if (link) {
        window.open(link, "_blank");
    }

    sessionStorage.clear();
    window.location.href = "index.html";
}
