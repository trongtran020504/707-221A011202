	document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Reset errors
    resetErrors();
    
    // Lấy giá trị từ form
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const agree = document.getElementById('agree').checked;
    
    let isValid = true;
    
    // Validate name
    if (name === '') {
        showError('nameError', 'Vui lòng nhập họ và tên');
        isValid = false;
    }
    
    // Validate email
    if (!isValidEmail(email)) {
        showError('emailError', 'Email không hợp lệ');
        isValid = false;
    }
    
    // Validate password
    const passwordError = validatePassword(password);
    if (passwordError) {
        showError('passwordError', passwordError);
        isValid = false;
    }
    
    // Validate checkbox
    if (!agree) {
        showError('agreeError', 'Vui lòng đồng ý với điều khoản');
        isValid = false;
    }
    
    if (isValid) {
        // Lưu vào LocalStorage
        const userData = {
            name: name,
            email: email,
            password: password, // Trong thực tế cần mã hóa mật khẩu
            timestamp: new Date().toISOString()
        };
        
        // Lấy danh sách user hiện có hoặc tạo mới
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Hiển thị thông báo thành công
        document.getElementById('successMessage').textContent = 'Đăng ký thành công!';
        document.getElementById('registerForm').reset();
        
        // Ẩn thông báo sau 3 giây
        setTimeout(() => {
            document.getElementById('successMessage').textContent = '';
        }, 3000);
    }
});

function resetErrors() {
    const errors = document.querySelectorAll('.error');
    errors.forEach(error => error.textContent = '');
}

function showError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    if (password.length < 8) {
        return 'Mật khẩu phải có ít nhất 8 ký tự';
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
        return 'Mật khẩu phải có ít nhất 1 chữ thường';
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
        return 'Mật khẩu phải có ít nhất 1 chữ hoa';
    }
    
    if (!/(?=.*\d)/.test(password)) {
        return 'Mật khẩu phải có ít nhất 1 chữ số';
    }
    
    return null;
}