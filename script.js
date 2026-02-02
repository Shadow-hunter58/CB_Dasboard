const wifiBtn = document.getElementById("wifiBtn");
const wifiPopup = document.getElementById("wifiPopup");
const wifiDetails = document.getElementById("wifiDetails");

function togglePanel(header) {
    const panel = header.parentElement;
    panel.classList.toggle("collapsed");
}

function getSignalQuality(downlink) {
    if (downlink >= 10) return "Excellent 📶📶📶📶";
    if (downlink >= 5) return "Good 📶📶📶";
    if (downlink >= 1) return "Fair 📶📶";
    return "Poor 📶";
}

function updateNetworkStatus() {
    if (!navigator.onLine) {
        wifiBtn.textContent = "❌";
        wifiBtn.title = "Disconnected";
        wifiDetails.innerHTML = "<span style='color:red'>Offline</span>";
        return;
    }

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const type = conn?.effectiveType || "unknown";
    const speed = conn?.downlink || "N/A";
    const rtt = conn?.rtt || "N/A";

    wifiBtn.textContent = "📶";
    wifiBtn.title = "Connected";

    wifiDetails.innerHTML = `
        <div><strong>Network:</strong> Wi-Fi</div>
        <div><strong>Quality:</strong> ${getSignalQuality(speed)}</div>
        <div><strong>Speed:</strong> ${speed} Mbps</div>
        <div><strong>Latency:</strong> ${rtt} ms</div>
        <div><strong>Type:</strong> ${type}</div>
    `;
}

wifiBtn.addEventListener("click", () => {
    wifiPopup.classList.toggle("hidden");
    updateNetworkStatus();
});

window.addEventListener("online", updateNetworkStatus);
window.addEventListener("offline", updateNetworkStatus);
updateNetworkStatus();
