let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}
let darkModeIcon = document.querySelector('#darkmode-icon');

darkModeIcon.onclick = () => {
    darkModeIcon.classList.toggle('bx-sun');
    document.body.classList.toggle('light-mode');
};


const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const senderEmail = document.getElementById('senderEmail').value.trim();
    const phoneNumber = document.getElementById('phoneNumber').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!fullName || !senderEmail || !subject || !message) {
        alert('Please fill in all required fields.');
        return;
    }

    const body = `Name: ${fullName}%0AEmail: ${senderEmail}%0APhone: ${phoneNumber}%0A%0AMessage:%0A${message}`;
    const mailtoLink = `mailto:jerichomanabat25@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailtoLink;

    // Reset form after short delay
    setTimeout(() => {
        contactForm.reset();
    }, 1000);
});
