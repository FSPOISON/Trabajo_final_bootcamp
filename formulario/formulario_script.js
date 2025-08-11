
document.addEventListener('DOMContentLoaded', function() {
  const showRegisterBtn = document.getElementById('showRegisterBtn');
  const backLoginBtn = document.getElementById('backLoginBtn');
  const loginBox = document.getElementById('loginBox');
  const registerBox = document.getElementById('registerBox');
  const registerBtn = document.getElementById('registerBtn');
  const loginBtn = document.getElementById('loginBtn');

  if (showRegisterBtn) {
    showRegisterBtn.onclick = function() {
      loginBox.style.display = 'none';
      registerBox.style.display = 'block';
    };
  }

  if (backLoginBtn) {
    backLoginBtn.onclick = function() {
      registerBox.style.display = 'none';
      loginBox.style.display = 'block';
    };
  }

 
  if (registerBtn) {
    registerBtn.onclick = function(e) {
      e.preventDefault();
      const correo = document.getElementById('correo').value.trim();
      const usuario = document.getElementById('usuarioReg').value.trim();
      const password = document.getElementById('passwordReg').value;

      if (!correo || !usuario || !password) {
        alert('Completa todos los campos');
        return;
      }

      let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
      if (usuarios.find(u => u.usuario === usuario)) {
        alert('El usuario ya existe');
        return;
      }

      usuarios.push({ correo, usuario, password });
      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      alert('Usuario registrado correctamente');

  
  registerBox.style.display = 'none';
  loginBox.style.display = 'block';
    };
  }

 
  if (loginBtn) {
    loginBtn.onclick = function(e) {
      e.preventDefault();
      const usuario = document.getElementById('usuario').value.trim();
      const password = document.getElementById('password').value;

      let usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
      const existe = usuarios.find(u => u.usuario === usuario && u.password === password);

      if (existe) {
  window.location.href = '../calculadora/calculadora.html';
      } else {
        alert('Usuario o contraseña incorrectos');
      }
    };
  }
});
