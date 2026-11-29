
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {

  menuToggle.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));

    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );

  });

  nav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('open');

      menuToggle.setAttribute('aria-expanded', 'false');

      menuToggle.setAttribute('aria-label', 'Open navigation');

    });

  });

}


/* =========================================
   ENQUIRY FORM
   DEMO ONLY - NO REAL BOOKINGS
========================================= */

const form = document.getElementById('enquiryForm');
const message = document.getElementById('formMessage');

if (form && message) {

  const checkInInput = form.querySelector('[name="checkin"]');
  const checkOutInput = form.querySelector('[name="checkout"]');

  // Get today's date using the visitor's local calendar.

  const today = new Date();

  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  // Prevent selecting dates in the past.

  if (checkInInput && checkOutInput) {

    checkInInput.min = localToday;
    checkOutInput.min = localToday;

    checkInInput.addEventListener('change', () => {

      const checkIn = checkInInput.value;

      checkOutInput.min = checkIn || localToday;

      if (checkOutInput.value && checkOutInput.value <= checkIn) {
        checkOutInput.value = '';
      }

    });

  }

  // Validate enquiry form.

  form.addEventListener('submit', event => {

    event.preventDefault();

    const data = new FormData(form);

    const checkIn = data.get('checkin');
    const checkOut = data.get('checkout');

    if (!checkIn || !checkOut) {

      message.textContent =
        'Please select both check-in and check-out dates.';

      message.style.color = '#9b3e2f';

      return;

    }

    if (checkIn < localToday) {

      message.textContent =
        'Please choose a check-in date from today onwards.';

      message.style.color = '#9b3e2f';

      return;

    }

    if (checkOut <= checkIn) {

      message.textContent =
        'Check-out must be after the check-in date.';

      message.style.color = '#9b3e2f';

      return;

    }

    message.style.color = '#42654d';

    message.textContent =
      'Thank you for trying Hotel X! This is a demo enquiry form. No booking or enquiry has been submitted.';

    form.reset();

    checkInInput.min = localToday;
    checkOutInput.min = localToday;

  });

}
