const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

const today = new Date();
const isoToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const checkIn = document.getElementById('checkIn');
const checkOut = document.getElementById('checkOut');
checkIn.min = isoToday;
checkOut.min = isoToday;
checkIn.addEventListener('change', () => {
  checkOut.min = checkIn.value;
  if (checkOut.value && checkOut.value <= checkIn.value) checkOut.value = '';
});

document.getElementById('bookingForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = document.getElementById('formMessage');
  const payload = {
    name: prompt('Please enter your name:'),
    email: prompt('Please enter your email address:'),
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    guests: Number(document.getElementById('guests').value)
  };
  if (!payload.name || !payload.email) {
    message.textContent = 'Please enter your name and email to continue.';
    return;
  }
  message.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    message.textContent = result.message || 'Something went wrong. Please try again.';
  } catch {
    message.textContent = 'Unable to send your enquiry. Please try again later.';
  }
});
