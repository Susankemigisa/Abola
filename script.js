// Sidebar toggle
document.getElementById("menuBtn").addEventListener("click", function() {
    document.getElementById("sidebar").classList.toggle("hidden");
});

// Smooth scrolling
document.querySelectorAll('.sidebar nav a').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault(); // stop default jump

        let targetId = this.getAttribute("href").substring(1);
        let targetElement = document.getElementById(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        // Hide sidebar on mobile after clicking
        if (window.innerWidth <= 768) {
            document.getElementById("sidebar").classList.add("hidden");
        }
    });
});
