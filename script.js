function login() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  // Simulação de login com dados fixos
  const usuarioValido = "senna";
  const senhaValida = "1234";

  if (usuario === usuarioValido && senha === senhaValida) {
    
    window.location.href = "dashboard.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }

  return false; 
}

function login() {
  const usuario = document.getElementById("usuario").value;
  const senha = document.getElementById("senha").value;

  // Simulação de login com dados fixos
  const usuarioValido = "Hugo";
  const senhaValida = "1234";

  if (usuario === usuarioValido && senha === senhaValida) {
    
    window.location.href = "dashboard.html";
  } else {
    alert("Usuário ou senha incorretos!");
  }

  return false; 
}

