
function somar() {
    var num1 = Number(document.getElementById('nu1').value)
    var num2 = Number(document.getElementById('nu2').value)
    /* COMANDO PARA TRANSFORMAR STRING EM NUMERO */

    var resultado

    var mostrar = document.getElementById('mostrarRes')

    resultado = num1 + num2

    mostrar.innerHTML = 'O resultado é : ' + resultado
}

function subtrair() {
    var num1 = Number(document.getElementById('nu1').value)
    var num2 = Number(document.getElementById('nu2').value)

    var resultado

    var mostrar = document.getElementById('mostrarRes')

    resultado = num1 - num2

    mostrar.innerHTML = 'O resultado é : ' + resultado
}

function multiplicar() {
    var num1 = Number(document.getElementById('nu1').value)
    var num2 = Number(document.getElementById('nu2').value)

    var resultado

    var mostrar = document.getElementById('mostrarRes')

    resultado = num1 * num2

    mostrar.innerHTML = 'O resultado é : ' + resultado
}

function dividir() {
    var num1 = Number(document.getElementById('nu1').value)
    var num2 = Number(document.getElementById('nu2').value)

    var resultado

    var mostrar = document.getElementById('mostrarRes')

    if (num2 == 0) {
        mostrar.innerHTML = 'ERRO!'
    } else {
        resultado = num1 / num2

        mostrar.innerHTML = 'O resultado é : ' + resultado
    }
}

function recarregar(){
    window.location.reload()
    /* comando para recarregar a pagina */
}
