// Mascara do CPF
function mascaraCpf() {
    let cpf = document.getElementById("cpf").value

    if (cpf[3] != ".") {
        if (cpf[3] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 3) + "." + cpf[3]
        }
    }

    if (cpf[7] != ".") {
        if (cpf[7] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 7) + "." + cpf[7]
        }
    }

    if (cpf[11] != "-") {
        if (cpf[11] != undefined) {
            document.getElementById("cpf").value = cpf.slice(0, 11) + "-" + cpf[11]
        }
    }
}

// Mascara do telefone
function mascaraTelefone() {
    let tel = document.getElementById("tel").value

    if (tel[0] != "(") {
        if (tel[0] != undefined) {
            document.getElementById("tel").value = "(" + tel[0]
        }
    }

    if (tel[3] != ")") {
        if (tel[3] != undefined) {
            document.getElementById("tel").value = tel.slice(0, 3) + ")" + tel[3]
        }
    }

    if (tel[9] != "-") {
        if (tel[9] != undefined) {
            document.getElementById("tel").value = tel.slice(0, 9) + "-" + tel[9]
        }
    }
}

function mascaraRG() {
    let rg = document.getElementById("rg").value

    if (rg[2] != ".") {
        if (rg[2] != undefined) {
            document.getElementById("rg").value = rg.slice(0, 2) + "." + rg[2]
        }
    }

    if (rg[6] != ".") {
        if (rg[6] != undefined) {
            document.getElementById("rg").value = rg.slice(0, 6) + "." + rg[6]
        }
    }

    if (rg[10] != "-") {
        if (rg[10] != undefined) {
            document.getElementById("rg").value = rg.slice(0, 10) + "-" + rg[10]
        }
    }
}

function alerta() {
    alert("Formulario enviado com sucesso!")
}