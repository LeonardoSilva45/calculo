let resposta = document.getElementById('resposta')

function principal(){
    let nota1 = Number(document.getElementById('nota1').value)
    let nota2 = Number(document.getElementById('nota2').value)
    let nota3 = Number(document.getElementById('nota3').value)

    let media = (nota1 + nota2 + nota3) / 3

    console.log(`a média do aluno foi: ${media.toFixed(2)}`)

    resposta.innerHTML = ``
    resposta.innerHTML += `as notas do aluno foram: ${nota1}, ${nota2}, ${nota3}`
    resposta.innerHTML += `a média do aluno foi: ${media.toFixed(2)} <br>`
    
    if(media < 5.0){
        console.log(`você não alcalçou a média Reprovado`)
         resposta.innerHTML += `você não alcalçou a média reprovado`
    }else if(media >= 5.0 && media < 7.0){
        console.log(`Precisa fazer a recuperação`)
        resposta.innerHTML += `Precisa fazer a recuperação`
    }else if (media >= 7.0){
        console.log(`Parabés! Você está aprovado`)
        resposta.innerHTML += `Parabés! Você está aprovado`
    }
}