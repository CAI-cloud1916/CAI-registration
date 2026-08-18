const attendeeForm = document.querySelector('#attendee-form');
const formSuccess = document.querySelector('.form-success');

if (attendeeForm && formSuccess) {
  attendeeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formSuccess.classList.add('show');
    attendeeForm.reset();
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
