function ver_vol_con() {

    let letra = prompt("Digite uma letra: ");
    letra = letra.toLowerCase();

    while (letra) {

        if (letra === "a" | letra === "e" | letra === "i" | letra === "o" | letra === "u") {
            alert("vogal:");

        } else {
            alert("Consoante:")
        } 
    }






}
ver_vol_con();