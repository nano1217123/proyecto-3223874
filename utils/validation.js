// correccion de bugs envio de email


function validarEmail(email) {
  if (!email) {
    console.error("Error: el email está vacío");
    return false;
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

console.log(validarEmail("")); 
console.log(validarEmail("test@mail.com")); 
