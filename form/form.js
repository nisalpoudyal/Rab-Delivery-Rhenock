const submitBtn = document.getElementById('submit_btn');
const form = document.getElementById('signup_form');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const phone = document.getElementById('phone').value;

    const formData = {
        name: name,
        email: email,
        password: password,
        phone: phone,
    };

    console.log('Form Data Submitted:', formData);

    // Here you can add code to send the formData to a server if needed
});
