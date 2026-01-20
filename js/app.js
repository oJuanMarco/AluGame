let qtd = 1;

function alterarStatus(id){
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector(".dashboard__item__img")
    let botao = gameClicado.querySelector(".dashboard__item__button")

    if(imagem.classList.contains("dashboard__item__img--rented")){
        let confirmar = confirm("Tem certeza que deseja devolver?");
        if(confirmar){
            imagem.classList.remove("dashboard__item__img--rented");
            botao.classList.remove("dashboard__item__button--return");
            botao.textContent = "Alugar";
            if(qtd!=0){
                qtd--;
            }}
        
    } else{
        imagem.classList.add("dashboard__item__img--rented");
        botao.classList.add("dashboard__item__button--return");
        botao.textContent = "Devolver";
        qtd++;
    }

    quantidade();
}

function quantidade(){
    console.log(`Número de jogos alugados:${qtd}`);
}

//function contador(){
//let ordem = [];
//for(let i=1;i<=3;i++){
//    let numero = parseInt(prompt("Informe um número: "));
//    ordem.push(numero)}
//   // if(ordem[0]>ordem[2]){
//        let x=ordem[0];
//        ordem[0]=ordem[2];
//        ordem[2]=x;
//    }else if(ordem[0]>ordem[1]){
//        let x=ordem[0];
//        ordem[0]=ordem[1];
//        ordem[1]=x;
//    }else if(ordem[1]>ordem[2]){
//        let x=ordem[1];
//        ordem[1]=ordem[2];
//   //     ordem[2]=x;}
//            ou 
//ordem.sort((x, y) => x - y);
//console.log(ordem);}

    

    
    
    
