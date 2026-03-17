/****************************************************
 * PANIER D'ACHAT - JAVASCRIPT
 * Gestion :
 * - Quantité (+ / -)
 * - Suppression d’articles
 * - Like (coeur)
 * - Calcul du prix total
 ****************************************************/

document.addEventListener("DOMContentLoaded", function () {

    /***********************
     * SÉLECTION DES ÉLÉMENTS
     ***********************/
    const plusBtns = document.querySelectorAll(".fa-plus-circle");
    const minusBtns = document.querySelectorAll(".fa-minus-circle");
    const deleteBtns = document.querySelectorAll(".fa-trash-alt");
    const likeBtns = document.querySelectorAll(".fa-heart");
    const totalPrice = document.querySelector(".total");

    /***********************
     * FONCTION CALCUL TOTAL
     ***********************/
    function updateTotal() {
        let total = 0;

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {
            const unitPrice = parseFloat(
                card.querySelector(".unit-price").textContent.replace("$", "")
            );

            const quantity = parseInt(
                card.querySelector(".quantity").textContent
            );

            total += unitPrice * quantity;
        });

        totalPrice.textContent = total + " $";
    }

    /***********************
     * BOUTONS +
     ***********************/
    plusBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            const quantitySpan = btn.parentElement.querySelector(".quantity");
            quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;

            updateTotal();
        });
    });

    /***********************
     * BOUTONS -
     ***********************/
    minusBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            const quantitySpan = btn.parentElement.querySelector(".quantity");

            let currentValue = parseInt(quantitySpan.textContent);

            if (currentValue > 0) {
                quantitySpan.textContent = currentValue - 1;
            }

            updateTotal();
        });
    });

    /***********************
     * SUPPRESSION ARTICLE
     ***********************/
    deleteBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            const card = btn.closest(".card");
            card.remove();

            updateTotal();
        });
    });

    /***********************
     * LIKE (COEUR)
     ***********************/
    likeBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            btn.classList.toggle("liked");
        });
    });

    /***********************
     * INITIALISATION TOTAL
     ***********************/
    updateTotal();

});
