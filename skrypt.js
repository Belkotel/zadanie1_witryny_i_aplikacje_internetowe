function oblicz() {
    let dystans = document.getElementById("dystans").value;
    let spalanie = document.getElementById("spalanie").value;

    if (dystans > 0 && spalanie > 0) {
        let wynik = (dystans * spalanie) / 100;
        document.getElementById("wynik").innerHTML = 
            "Potrzebujesz: " + wynik.toFixed(2) + " litrów paliwa";
    } else {
        document.getElementById("wynik").innerHTML = 
            "Podaj poprawne wartości!";
    }
}
