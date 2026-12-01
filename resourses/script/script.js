async function create(data) {
    const RESPONSE = await fetch("http://localhost:3000/usuarios", {
        method: "POST",

        headers: {
            "contest-type": "application/json"
        },
        body: JSON.stringify(data)
    });
    return RESPONSE

}

let form = document.querySelector("form")
let message = document.querySelector("#message")
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form);
    let sendData = {
        Id: crypto.randomUUID(),
        nome: dados.get("nome"),
        email: dados.get("email"),
        senha: dados.get("senha")
    }

    if (sendData.email == "" || sendData.nome === "" || sendData.senha === "") {
        message.innerText = "não é permitido espaço em branco"
        return;
    }
    else if (!sendData.email.includes("@gmail.com")) {
        message.innerText = "email invalido, é necessario obter @gmail.com"
        return;
    }
    else if (sendData.senha.length > 8) {
        message.innerText = "senha muito extensa, porfavor digite pelo menos a 4 a 6 digitos"
        return;
    }
    await create(sendData)
})