const API_URL = 'http://localhost:3000/api/pets';

const form = document.getElementById('entry-form');
const entryId = document.getElementById('entry-id');
const nomeDono = document.getElementById('nomeDono');
const cpfDono = document.getElementById('cpfDono');
const nomePet = document.getElementById('nomePet');
const especie = document.getElementById('especie');
const raca = document.getElementById('raca');
const sexo = document.getElementById('sexo');
const idade = document.getElementById('idade');
const descricao = document.getElementById('descricao');

const entriesList = document.getElementById('entries-list');
const message = document.getElementById('message');
const cancelEdit = document.getElementById('cancel-edit');
const formTitle = document.getElementById('form-title');
const reloadBtn = document.getElementById('reload-btn');

function showMessage(text) {
  message.textContent = text;
  setTimeout(() => { message.textContent = ''; }, 3000);
}

function clearForm() {
  form.reset();
  entryId.value = '';
  formTitle.textContent = 'Novo Registo';
  cancelEdit.classList.add('hidden');
}

async function loadEntries() {
  const response = await fetch(API_URL);
  const pets = await response.json();

  if (!pets.length) {
    entriesList.innerHTML = '<p>Nenhum animal registado.</p>';
    return;
  }

  entriesList.innerHTML = pets.map(pet => `
    <div class="entry-item border p-3 mb-3 rounded shadow-sm bg-white">
      <div class="d-flex justify-content-between">
        <h3 class="h5 text-primary">${pet.nomePet}</h3>
        <small class="text-muted">${new Date(pet.createdAt).toLocaleString('pt-BR')}</small>
      </div>
      <p class="mb-1"><strong>Dono:</strong> ${pet.nomeDono} (CPF: ${pet.cpfDono})</p>
      <p class="mb-1"><strong>Espécie/Raça:</strong> ${pet.especie} - ${pet.raca} (${pet.sexo}, ${pet.idade} anos)</p>
      <p class="mb-2 text-secondary"><strong>Descrição:</strong> ${pet.descricao}</p>
      <div class="entry-buttons">
        <button class="btn btn-sm btn-warning" onclick="editEntry('${pet._id}')">Editar</button>
        <button class="btn btn-sm btn-danger" onclick="deleteEntry('${pet._id}')">Excluir</button>
      </div>
    </div>
  `).join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = {
    nomeDono: nomeDono.value,
    cpfDono: cpfDono.value,
    nomePet: nomePet.value,
    especie: especie.value,
    raca: raca.value,
    sexo: sexo.value,
    idade: idade.value,
    descricao: descricao.value
  };

  const id = entryId.value;
  const url = id ? `${API_URL}/${id}` : API_URL;
  const method = id ? 'PUT' : 'POST';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  showMessage(id ? 'Registo atualizado.' : 'Registo criado.');
  clearForm();
  loadEntries();
});

window.editEntry = async function (id) {
  const response = await fetch(`${API_URL}/${id}`);
  const pet = await response.json();

  entryId.value = pet._id;
  nomeDono.value = pet.nomeDono;
  cpfDono.value = pet.cpfDono;
  nomePet.value = pet.nomePet;
  especie.value = pet.especie;
  raca.value = pet.raca;
  sexo.value = pet.sexo;
  idade.value = pet.idade;
  descricao.value = pet.descricao;

  formTitle.textContent = 'Editar Registo';
  cancelEdit.classList.remove('hidden');
  window.scrollTo(0, 0);
};

window.deleteEntry = async function (id) {
  if (!confirm('Deseja excluir este registo?')) return;
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadEntries();
};

cancelEdit.addEventListener('click', clearForm);
reloadBtn.addEventListener('click', loadEntries);
loadEntries();