// Handle form submission
const adoptionForm = document.getElementById('adoption-form');
const confirmationMessage = document.getElementById('confirmation-message');

if (adoptionForm) {
  adoptionForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const animalType = document.getElementById('animal-type').value;
    const interest = document.querySelector('input[name="interest"]:checked').value;

    confirmationMessage.textContent = `Thank you, ${name}! Your application to ${interest} (${animalType}) has been received. Our team will contact you soon.`;
    confirmationMessage.style.display = 'block';

    adoptionForm.reset();
  });
}
