// Hiển thị hiệu ứng nhấn trên bàn phím ảo khi người dùng gõ phím thật.
document.addEventListener("keydown", (event) => {
    let pressedKey = event.key;

    if (pressedKey.length === 1) {
        pressedKey = pressedKey.toLowerCase();
    }

    document.querySelectorAll(".keyboard-row .key").forEach((keyElement) => {
        if (keyElement.dataset.key === pressedKey) {
            keyElement.classList.add("active");
        }
    });
});

document.addEventListener("keyup", (event) => {
    let releasedKey = event.key;

    if (releasedKey.length === 1) {
        releasedKey = releasedKey.toLowerCase();
    }

    document.querySelectorAll(".keyboard-row .key").forEach((keyElement) => {
        if (keyElement.dataset.key === releasedKey) {
            keyElement.classList.remove("active");
        }
    });
});
