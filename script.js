const toggle = document.getElementById('darkToggle');
const html = document.documentElement;
toggle.addEventListener('change', function () {
    if (toggle.checked) {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    html.classList.add('dark');
    toggle.checked = true;
}


const form = document.getElementById('contactForm');
if (form) {
    const firstName = document.getElementById('firstName');
    const lastName = document.getElementById('lastName');
    const message = document.getElementById('message');
    const success = document.getElementById('formSuccess');

    function showError(el, msg) {
        const err = document.getElementById(el.id + 'Error');
        if (err) { err.textContent = msg; err.classList.remove('hidden'); }
        el.classList.add('border-red-500');
    }

    function clearError(el) {
        const err = document.getElementById(el.id + 'Error');
        if (err) err.classList.add('hidden');
        el.classList.remove('border-red-500');
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;
        [firstName, lastName, message].forEach(clearError);

        if (!firstName.value.trim()) {
            showError(firstName, 'First name is required.');
            valid = false;
        }
        if (!lastName.value.trim()) {
            showError(lastName, 'Last name is required.');
            valid = false;
        }
        if (message.value.trim().length < 10) {
            showError(message, 'Message must be at least 10 characters.');
            valid = false;
        }

        if (!valid) return;

        if (success) {
            success.classList.remove('hidden');
            setTimeout(() => success.classList.add('hidden'), 4000);
        }
        form.reset();
    });
}
