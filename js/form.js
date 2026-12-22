// Handle the adoption / volunteer form
const adoptionForm = document.getElementById('adoption-form');
const confirmationMessage = document.getElementById('confirmation-message');

if (adoptionForm && confirmationMessage) {
  const nameInput = document.getElementById('name');
  const animalSelect = document.getElementById('animal-type');

  // Lets screen readers announce the confirmation
  confirmationMessage.setAttribute('role', 'status');

  adoptionForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const selected = adoptionForm.querySelector('input[name="interest"]:checked');

    // Reject a name made only of spaces
    nameInput.setCustomValidity(name ? '' : 'Please enter your name.');
    if (!adoptionForm.reportValidity()) return;

    const interest = selected ? selected.value : 'join us';

    confirmationMessage.style.display = 'block';
    confirmationMessage.textContent =
      `Thank you, ${name}! We've noted your interest to ${interest} (${animalSelect.value}).`;

    adoptionForm.reset();
  });

  // Clear old errors and messages when the user types again
  adoptionForm.addEventListener('input', () => {
    nameInput.setCustomValidity('');
    confirmationMessage.style.display = 'none';
  });
}
