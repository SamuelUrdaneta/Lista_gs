function sovetex() {

    alert("Escollha um sorvetex |A|Chocolate-R$1,50 |B|Morango-R$2,50 |C|Creme-R$2,50 |D|Manga-R$3,20 |E|Melancia-R$3,40 |F|Vanilla Ice-R$3,00 |G|Céu Azul-R$3,60 |H|Brownie-R$4,00 |I|Hawaiano-R$5,00");
    let sabor = prompt("minha pikex");
    sabor = sabor.toLowerCase
    switch (sabor) {
        case "a":
            alert("Chocolate-1,50");
            break
        case "b":
            alert("Morango-2,50");
            break
        case "c":
            alert("Creme-2,50");
            break
        case "d":
            alert("Manga-3,20");
            break
        case "e":
            alert("Melancia-R$3,40");
            break
        case "f":
            alert("ICE-ICE-BABY-R$3,00");
            break
        case "g":
            alert("Céu Azul-R$3,60");
            break
        case "H":
            alert("Brownie-R$4,00");
            break
        case "i":
            alert("Hawaiano-R$5,00");
            default
            :
    }

}
sovetex();