function calculate() {
    const tshirtPrice = 1200;
    const jeansPrice = 3500;
    const jacketPrice = 5500;

    const tshirt = +document.getElementById("tshirt").value;
    const jeans = +document.getElementById("jeans").value;
    const jacket = +document.getElementById("jacket").value;

    const total =
        tshirt * tshirtPrice +
        jeans * jeansPrice +
        jacket * jacketPrice;

    const result = document.getElementById("result");

    result.textContent = "Итого: " + total + " ₽";
    result.classList.remove("show");
    void result.offsetWidth;
    result.classList.add("show");
}
