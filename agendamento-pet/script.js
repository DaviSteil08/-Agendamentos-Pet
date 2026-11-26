const form = document.getElementById('booking-form');
const appointmentsList = document.getElementById('appointments-list');
const totalCount = document.getElementById('total-count');
const dateInput = document.getElementById('date');

const today = new Date().toISOString().split('T')[0];
dateInput.value = today;

const defaultAppointments = [
  {
    id: 1,
    petName: 'Thor',
    ownerName: 'Carlos Mendes',
    date: today,
    time: '09:30',
    service: 'Banho e Tosa'
  },
  {
    id: 2,
    petName: 'Luna',
    ownerName: 'Fernanda Costa',
    date: today,
    time: '14:00',
    service: 'Consulta Veterinária'
  }
];

let appointments = JSON.parse(localStorage.getItem('petshop_appointments')) || defaultAppointments;

function saveAppointments() {
  localStorage.setItem('petshop_appointments', JSON.stringify(appointments));
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
}

function renderAppointments() {
  appointmentsList.innerHTML = '';

  const sorted = [...appointments].sort((a, b) => {
    return `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`);
  });

  totalCount.textContent = `${sorted.length} ${sorted.length === 1 ? 'agendamento' : 'agendamentos'}`;

  if (sorted.length === 0) {
    appointmentsList.innerHTML = `
      <div class="empty-state">
        <p>Nenhum agendamento cadastrado no momento.</p>
      </div>
    `;
    return;
  }

  sorted.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'appointment-item';

    card.innerHTML = `
      <div class="appointment-info">
        <h3>🐾 ${item.petName}</h3>
        <p class="appointment-meta"><strong>Tutor:</strong> ${item.ownerName}</p>
        <p class="appointment-meta"><strong>Data e Hora:</strong> ${formatDate(item.date)} às ${item.time}</p>
        <span class="service-tag">${item.service}</span>
      </div>
      <button class="btn-delete" onclick="removeAppointment(${item.id})">Remover</button>
    `;

    appointmentsList.appendChild(card);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const newAppointment = {
    id: Date.now(),
    petName: document.getElementById('pet-name').value.trim(),
    ownerName: document.getElementById('owner-name').value.trim(),
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    service: document.getElementById('service').value
  };

  appointments.push(newAppointment);
  saveAppointments();
  renderAppointments();

  form.reset();
  dateInput.value = today;
});

function removeAppointment(id) {
  appointments = appointments.filter((item) => item.id !== id);
  saveAppointments();
  renderAppointments();
}

renderAppointments();