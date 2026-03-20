//função que troca a imagem principal da galeria
function trocarImagem(elemento){
    //busca no html a imagem principal da galeria
    //"imagemGrande" é o id da imagem maior que aparece no topo
    let imagemGrande = document.getElementById("imagemGrande");

    //altera o caminho da imagem principal
    //elemento.src pe a imagem da miniatura que foi clicada

    //replace troca o tamanho da imagem:
    //a miniatura usa 150x100 e a imagem grande usa 600x400
    imagemGrande.src = elemento.src.replace("150/100","600/400");
}