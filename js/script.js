// copy right year


 document.getElementById("year").textContent =
      new Date().getFullYear();

    document.getElementById("newsletterForm").addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Thanks for joining the BLVCKOUT community!");
      this.reset();
    });

    window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    setTimeout(function () {
        preloader.classList.add("hide");

        setTimeout(function () {
            preloader.remove();
        }, 700);

    }, 3000);
});