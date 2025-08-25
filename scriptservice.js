/*service form */
document.querySelector('.booking-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('name').value;
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;
    const roomType = document.getElementById('room-type').value;
    const numberOfGuests = document.getElementById('number-of-guests').value;

    // Create confirmation message
    const confirmationMessage = `Thank you, ${name}! You have booked a ${roomType} from ${checkIn} to ${checkOut} for ${numberOfGuests} guest(s).`;

    // Display alert
    alert(confirmationMessage);

    // Reset form
    document.querySelector('.booking-form').reset();
});
/*contact form*/
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Create confirmation message
    const confirmationMessage = `Thank you, ${name}! Your message has been sent successfully. We will get back to you soon!`;

    // Display confirmation
    document.getElementById('confirmation-message').textContent = confirmationMessage;
    document.getElementById('confirmation').style.display = 'block';

    // Reset form
    document.getElementById('contact-form').reset();
});
/*about js*/

