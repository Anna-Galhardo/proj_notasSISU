function calcularCursos(){
    const nota1 = document.getElementById('natureza').value;
    const nota2 = document.getElementById('humanas').value;
    const nota3 = document.getElementById('linguagens').value;
    const nota4 = document.getElementById('matematica').value;
    const nota5 = document.getElementById('redacao').value;
    let media = (parseInt (nota1) + parseInt(nota2) + parseInt(nota3) + parseInt(nota4) + parseInt(nota5))/5;

    if (media >= 750){
        alert("Você ficou com " + media + ", passando em Medicina, Engenharia Aeronáutica e Direito");
    }
    else if(media >= 600 && media < 750){
        alert("Você ficou com " + media + ", passando em Engenharia Civil, Administração e Psicologia");
    }
    else if(media >= 450 && media < 600){
        alert("Você ficou com " + media + ", passando em Pedagogia, Letras, Ciências Sociais");
    }
    else{
        alert("Você ficou com "+ media + ". Infelizmente, sua nota está abaixo da nota decorte mínima.")
    }
}