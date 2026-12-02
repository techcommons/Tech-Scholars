document.addEventListener("DOMContentLoaded", function() {
  const dates = document.querySelectorAll(".date");

 
  dates.forEach(date => {
    if (!date.classList.contains("empty")) {
      date.addEventListener("click", function() {
        const day = date.getAttribute("data-day");
        window.location.href = `todo.html?day=${day}`;
      });
    }
  });
});
