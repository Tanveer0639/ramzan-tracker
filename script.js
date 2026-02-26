// ===============================
// Dharwad Ramadan 2026 Data
// ===============================
const ramadanData = [
    { day: 1, date: "2026-02-19", saheri: "05:36 AM", iftar: "06:38 PM" },
    { day: 2, date: "2026-02-20", saheri: "05:36 AM", iftar: "06:38 PM" },
    { day: 3, date: "2026-02-21", saheri: "05:35 AM", iftar: "06:39 PM" },
    { day: 4, date: "2026-02-22", saheri: "05:35 AM", iftar: "06:39 PM" },
    { day: 5, date: "2026-02-23", saheri: "05:34 AM", iftar: "06:39 PM" },
    { day: 6, date: "2026-02-24", saheri: "05:34 AM", iftar: "06:39 PM" },
    { day: 7, date: "2026-02-25", saheri: "05:33 AM", iftar: "06:40 PM" },
    { day: 8, date: "2026-02-26", saheri: "05:33 AM", iftar: "06:40 PM" },
    { day: 9, date: "2026-02-27", saheri: "05:32 AM", iftar: "06:40 PM" },
    { day: 10, date: "2026-02-28", saheri: "05:31 AM", iftar: "06:41 PM" },
    { day: 11, date: "2026-03-01", saheri: "05:31 AM", iftar: "06:41 PM" },
    { day: 12, date: "2026-03-02", saheri: "05:31 AM", iftar: "06:41 PM" },
    { day: 13, date: "2026-03-03", saheri: "05:30 AM", iftar: "06:42 PM" },
    { day: 14, date: "2026-03-04", saheri: "05:30 AM", iftar: "06:42 PM" },
    { day: 15, date: "2026-03-05", saheri: "05:29 AM", iftar: "06:42 PM" },
    { day: 16, date: "2026-03-06", saheri: "05:28 AM", iftar: "06:43 PM" },
    { day: 17, date: "2026-03-07", saheri: "05:27 AM", iftar: "06:43 PM" },
    { day: 18, date: "2026-03-08", saheri: "05:27 AM", iftar: "06:43 PM" },
    { day: 19, date: "2026-03-09", saheri: "05:26 AM", iftar: "06:43 PM" },
    { day: 20, date: "2026-03-10", saheri: "05:26 AM", iftar: "06:44 PM" },
    { day: 21, date: "2026-03-11", saheri: "05:25 AM", iftar: "06:44 PM" },
    { day: 22, date: "2026-03-12", saheri: "05:24 AM", iftar: "06:44 PM" },
    { day: 23, date: "2026-03-13", saheri: "05:23 AM", iftar: "06:44 PM" },
    { day: 24, date: "2026-03-14", saheri: "05:23 AM", iftar: "06:45 PM" },
    { day: 25, date: "2026-03-15", saheri: "05:22 AM", iftar: "06:45 PM" },
    { day: 26, date: "2026-03-16", saheri: "05:22 AM", iftar: "06:45 PM" },
    { day: 27, date: "2026-03-17", saheri: "05:21 AM", iftar: "06:45 PM" },
    { day: 28, date: "2026-03-18", saheri: "05:20 AM", iftar: "06:46 PM" },
    { day: 29, date: "2026-03-19", saheri: "05:19 AM", iftar: "06:46 PM" },
    { day: 30, date: "2026-03-20", saheri: "05:19 AM", iftar: "06:46 PM" }
];

// ===============================
// Detect Current Day
// ===============================
const today = new Date().toISOString().split("T")[0];
const todayData = ramadanData.find(d => d.date === today);

let currentDay = todayData ? todayData.day : 1;
let selectedDay = currentDay;

// ===============================
// Get Elements
// ===============================
const checkboxes = document.querySelectorAll(".tracker");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const calendarGrid = document.getElementById("calendarGrid");
const overallText = document.getElementById("overallText");

// ===============================
// Load Selected Day
// ===============================
function loadDay(dayNumber) {

    selectedDay = dayNumber;

    const dayData = ramadanData.find(d => d.day === dayNumber);
    if (!dayData) return;

    document.getElementById("dayTitle").innerText = "Day " + dayNumber;
    document.getElementById("sehriTime").innerText = dayData.saheri;
    document.getElementById("iftarTime").innerText = dayData.iftar;

    const saved = JSON.parse(localStorage.getItem("ramadan_day_" + dayNumber));

    checkboxes.forEach((checkbox, index) => {
        checkbox.checked = saved ? saved[index] : false;
    });

    updateProgress();
    renderCalendar();
}

// ===============================
// Update Progress
// ===============================
function updateProgress() {

    const total = checkboxes.length;
    let checkedCount = 0;

    checkboxes.forEach(cb => {
        if (cb.checked) checkedCount++;
    });

    const percent = total > 0 ? Math.round((checkedCount / total) * 100) : 0;

    if (progressBar) progressBar.style.width = percent + "%";
    if (progressText) progressText.innerText = percent + "% Completed";

    const states = [];
    checkboxes.forEach(cb => states.push(cb.checked));
    localStorage.setItem("ramadan_day_" + selectedDay, JSON.stringify(states));
}

// ===============================
// Render Calendar with Lock
// ===============================
function renderCalendar() {

    if (!calendarGrid) return;

    calendarGrid.innerHTML = "";
    let completedDays = 0;

    for (let i = 1; i <= 30; i++) {

        const box = document.createElement("div");
        box.classList.add("day-box");
        box.innerText = "Day " + i;

        const saved = JSON.parse(localStorage.getItem("ramadan_day_" + i));

        if (saved && saved.every(v => v === true)) {
            box.classList.add("completed");
            completedDays++;
        }

        if (i === selectedDay) {
            box.classList.add("today");
        }

        // 🔒 Lock future days
        if (i > currentDay) {
            box.classList.add("locked");
        } else {
            box.addEventListener("click", () => {
                loadDay(i);
            });
        }

        calendarGrid.appendChild(box);
    }

    const overallPercent = Math.round((completedDays / 30) * 100);
    if (overallText) {
        overallText.innerText = "Overall: " + overallPercent + "% Completed";
    }
}

// ===============================
// Events
// ===============================
checkboxes.forEach(cb => {
    cb.addEventListener("change", updateProgress);
});

// ===============================
// Initial Load
// ===============================
loadDay(currentDay);

// 🎇 Eid Mode (After Day 30 Complete)
function checkEidMode() {
    const allDaysComplete = [...Array(30).keys()].every(i => {
        const saved = JSON.parse(localStorage.getItem("ramadan_day_" + (i+1)));
        return saved && saved.every(v => v === true);
    });

    if (allDaysComplete) {
        document.body.classList.add("eid-mode");
    }
}

checkEidMode();

// ===============================
// LIVE CLOCK + COUNTDOWN
// ===============================

function updateClockAndCountdown() {

    const now = new Date();

    // Live Clock
    const timeString = now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    document.getElementById("liveClock").innerText = timeString;

    // Get today's Ramadan data
    const todayStr = now.toISOString().split("T")[0];
    const todayData = ramadanData.find(d => d.date === todayStr);

    if (!todayData) return;

    // Convert Sehri & Iftar to today Date object
    const sehriTime = new Date(todayStr + " " + todayData.saheri);
    const iftarTime = new Date(todayStr + " " + todayData.iftar);

    let targetTime;
    let label;

    if (now < iftarTime) {
        targetTime = iftarTime;
        label = "⏳ Time Remaining for Iftar";
    } else {
        targetTime = sehriTime;
        targetTime.setDate(targetTime.getDate() + 1);
        label = "🌅 Time Remaining for Sehri";
    }

    const diff = targetTime - now;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("countdownText").innerText =
        `${label}: ${hours}h ${minutes}m ${seconds}s`;

}

setInterval(updateClockAndCountdown, 1000);
updateClockAndCountdown();