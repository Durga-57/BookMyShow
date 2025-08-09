document.addEventListener('DOMContentLoaded', () => {
  // Select all seat buttons
  const seats = document.querySelectorAll('button.btn-outline-success');

  seats.forEach(seat => {
    seat.addEventListener('click', () => {
      const seatNumber = seat.textContent;
      const confirmBooking = confirm(`Are you sure you want to book Seat ${seatNumber}?`);
      
      if (confirmBooking) {
        alert(`Booking Confirmed for Seat ${seatNumber}`);
        seat.classList.remove('btn-outline-success');
        seat.classList.add('btn-success');
        seat.disabled = true; // Optional: disable after booking
      }
    });
  });
});
