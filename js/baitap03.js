let countdownTime = 10 * 60; // 10 phút tính bằng giây
let countdownInterval;
let isRunning = false;

const countdownElement = document.getElementById('countdown');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');

// Cập nhật đồng hồ
function updateCountdown() {
    const minutes = Math.floor(countdownTime / 60);
    const seconds = countdownTime % 60;
    
    countdownElement.textContent = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Thêm hiệu ứng cảnh báo khi dưới 1 phút
    if (countdownTime <= 60) {
        countdownElement.classList.add('warning');
    } else {
        countdownElement.classList.remove('warning');
    }
    
    // Kiểm tra hết giờ
    if (countdownTime <= 0) {
        clearInterval(countdownInterval);
        isRunning = false;
        showModal();
    }
    
    countdownTime--;
}

// Bắt đầu đếm ngược
function startCountdown() {
    if (!isRunning) {
        isRunning = true;
        countdownInterval = setInterval(updateCountdown, 1000);
        startBtn.disabled = true;
        pauseBtn.disabled = false;
    }
}

// Tạm dừng đếm ngược
function pauseCountdown() {
    if (isRunning) {
        clearInterval(countdownInterval);
        isRunning = false;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

// Reset đồng hồ
function resetCountdown() {
    clearInterval(countdownInterval);
    isRunning = false;
    countdownTime = 10 * 60;
    updateCountdown();
    startBtn.disabled = false;
    pauseBtn.disabled = false;
    countdownElement.classList.remove('warning');
}

// Hiển thị modal khi hết giờ
function showModal() {
    document.getElementById('timeUpModal').style.display = 'block';
}

// Đóng modal
function closeModal() {
    document.getElementById('timeUpModal').style.display = 'none';
    resetCountdown();
}

// Khởi tạo đồng hồ khi trang load
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    pauseBtn.disabled = true;
});

// Đóng modal khi click bên ngoài
window.onclick = function(event) {
    const modal = document.getElementById('timeUpModal');
    if (event.target === modal) {
        closeModal();
    }
}