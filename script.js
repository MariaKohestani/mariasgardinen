const tableForm = document.getElementById('tableForm');
const successMessage = document.getElementById('successMessage');

tableForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(tableForm);
  const name = formData.get('name');
  const date = formData.get('date');
  const time = formData.get('time');

  successMessage.textContent = `Danke ${name}! Dein OneTable für ${date} um ${time} wurde angefragt.`;
  tableForm.reset();
});
