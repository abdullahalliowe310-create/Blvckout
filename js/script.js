// copy right year


 document.getElementById("year").textContent =
      new Date().getFullYear();

    document.getElementById("newsletterForm").addEventListener("submit", function(e) {
      e.preventDefault();
      alert("Thanks for joining the BLVCKOUT community!");
      this.reset();
    });

    