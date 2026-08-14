// Animasi saat halaman selesai dimuat (After Load)
window.addEventListener("load", function () {
    document.body.classList.add("loaded");
    reveal();
});

// Animasi reveal saat scroll dan load
function reveal() {
    var reveals = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-zoom");
    var windowHeight = window.innerHeight;

    for (var i = 0; i < reveals.length; i++) {
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 80;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// Animasi transisi halaman saat berpindah link
var links = document.querySelectorAll("a");

for (var i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function (e) {
        var target = this.getAttribute("href");

        if (target && !target.startsWith("#") && !target.startsWith("http") && target.endsWith(".html")) {
            e.preventDefault();
            document.body.classList.remove("loaded");

            setTimeout(function () {
                window.location.href = target;
            }, 300);
        }
    });
}
