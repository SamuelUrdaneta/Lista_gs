function bancoAnual() {

    let ganhoAnual = 0;
    let gastoAnual = 0;

    fot(let i = 1; i <= 12; i++) {

        let ganho = number(prompt("Ganho do mês " + i));
        let gasto = number(prompt("Gasto do mês " + i));
        ganhoAnual = ganhoAnual + ganho;
        gastoAnual = gastoAnual + gasto;

    }
    console.log(ganhoAnual);
    console.log(gastoAnual);

    let saldo = ganhoAnual - gastoAnual;

    alert("Ganho anual: " + ganhoAnual);
    alert("Gasto anual: " + gastoAnual);
    alert("Saldo anual: " + saldo);

    if (saldo > 0) {
        alert("Lucro!");

    } else {
        alert("Prejuizo!");
    }

}


