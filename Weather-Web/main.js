let btn = document.getElementById("btn");

btn.addEventListener("click", function(){

    let card1 = document.querySelector(".card1");
    let backCard = document.querySelector(".back-card");

    // hide card1 with animation
    card1.classList.add("hide");

    // show back-card after small delay
    setTimeout(() => {
        backCard.classList.add("show");
    }, 400);

});