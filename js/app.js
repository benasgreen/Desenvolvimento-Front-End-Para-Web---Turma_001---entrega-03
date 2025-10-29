// Máscaras simples de CPF e telefone
document.addEventListener("input", function (e) {
  if (e.target.id === "cpf") {
    e.target.value = e.target.value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  if (e.target.id === "telefone") {
    e.target.value = e.target.value
      .replace(/\D/g, "")
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d{4})$/, "$1-$2");
  }
});

// Validação do formulário
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCadastro");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const area = document.getElementById("area").value;
    const msg = document.getElementById("msgFeedback");

    if (nome === "" || email === "" || cpf === "" || area === "") {
      msg.textContent = "Por favor, preencha todos os campos obrigatórios.";
      msg.className = "erro";
      return;
    }

    // Simula gravação no localStorage
    const usuario = { nome, email, cpf, area };
    localStorage.setItem("voluntario", JSON.stringify(usuario));

    msg.textContent = "Cadastro realizado com sucesso!";
    msg.className = "sucesso";
    form.reset();
  });
});
