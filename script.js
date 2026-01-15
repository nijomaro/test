const ID_PASSCODE = "1234";

// Keep your existing window.onload, it works perfectly with the new HTML
window.onload = () => {
    const savedTheme = localStorage.getItem("theme") || "light";
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("theme-icon").className = "bi bi-moon-stars";
    }

    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => loader.remove(), 600);
        }
    }, 2000); // Extended slightly to appreciate the new animation
};

// ... keep the rest of your functions (pressNum, unlockID, etc.)

function pressNum(num) {
    const input = document.getElementById("passcodeInput");
    if (num === 'C') {
        input.value = "";
    } else {
        if (input.value.length < 4) input.value += num;
    }
}

function unlockID() {
    const input = document.getElementById("passcodeInput");
    if (input.value === ID_PASSCODE) {
        const lockScreen = document.getElementById("lock-screen");
        const idContent = document.getElementById("id-content");

        // "Before" animation: shrink and fade the numpad
        lockScreen.style.transition = "0.4s cubic-bezier(0.4, 0, 0.2, 1)";
        lockScreen.style.transform = "scale(0.8)";
        lockScreen.style.opacity = "0";

        setTimeout(() => {
            lockScreen.classList.add("hidden");
            idContent.classList.remove("hidden");
            showToast("Access Verified");
            
            // Prepare lockscreen for when it's re-locked later
            lockScreen.style.transform = "scale(1)";
            lockScreen.style.opacity = "1";
        }, 400);
    } else {
        input.value = "";
        showToast("Invalid Key");
    }
}

function lockID() {
    document.getElementById("lock-screen").classList.remove("hidden");
    document.getElementById("id-content").classList.add("hidden");
    document.getElementById("passcodeInput").value = "";
}

function openTab(evt, tabName) {
    const contents = document.querySelectorAll(".tab-content");
    const tabs = document.querySelectorAll(".tab-link");

    contents.forEach(c => c.classList.remove("active"));
    tabs.forEach(t => t.classList.remove("active"));

    const target = document.getElementById(tabName);
    target.classList.add("active");
    evt.currentTarget.classList.add("active");

    if(tabName === 'details') {
        const fills = target.querySelectorAll('.progress-fill');
        fills.forEach(f => {
            f.style.width = '0';
            setTimeout(() => f.removeAttribute('style'), 10);
        });
    }
}

function toggleMode() {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    const icon = document.getElementById("theme-icon");
    icon.className = isDark ? "bi bi-moon-stars" : "bi bi-sun";
}

function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} Copied`);
    });
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}

function shareProfile() {
    if (navigator.share) {
        navigator.share({ title: 'Joonnie Morales', url: window.location.href });
    } else {
        copyText(window.location.href, "Link");
    }
}