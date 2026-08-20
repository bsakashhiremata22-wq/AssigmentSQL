const bulb = document.getElementById('bulb');
const button = document.getElementById("SwitchBtn");
button.addEventListener("click", () => {
    bulb.classList.toggle("ON");
});