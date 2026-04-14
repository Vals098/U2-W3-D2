
// EXERCISE 1
const input = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const removeBtn = document.getElementById("removeBtn");
const savedName = document.getElementById("savedName");

// 
const nomeSalvato = localStorage.getItem("name");

if (nomeSalvato) {
  savedName.textContent = nomeSalvato;
}

//save in local storage
function saveName() {
  const nome = input.value;

  if (nome.trim() !== "") {
    localStorage.setItem("name", nome);
    savedName.textContent = nome;
  }
}

//remove from storage
function removeName() {
  localStorage.removeItem("name");
  savedName.textContent = "";
}