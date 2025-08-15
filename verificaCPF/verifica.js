function validarCPF(){
let cpf =document.getElementById("cpf").value;
cpf = cpf.replace(/\D/g, "");
if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    resultado.innerText ="CPF inválido!";
resultado.style.color ="red";
// CPF inválido
}
let soma = 0;
for (let i = 0; i < 9; i++) {
soma += parseInt(cpf[i]) * (10 - i);
}
let digito1 = (soma * 10) % 11;
if (digito1 === 10 || digito1 === 11) digito1 = 0;

soma = 0;
for (let i = 0; i < 10; i++) {
soma += parseInt(cpf[i]) * (11 - i);
}
let digito2 = (soma * 10) % 11;
if (digito2 === 10 || digito2 === 11) digito2 = 0;

if (digito1 === parseInt(cpf[9]) &&
digito2 === parseInt(cpf[10])) {
    resultado.innerText = "CPF válido!";
    resultado.style.color = "green";
// CPF válido
} else {
// CPF inválido
    resultado.innerText = "CPF válido!" || "CPF inválido!";
    resultado.style.color ="red";
}

}