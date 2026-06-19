const form = document.getElementById("form");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Zakazingiz qabul qilindi ✅");
    window.open("https://t.me/+5mXmWlLej3E5OWEy", "_blank");
});