// Smooth scrolling for nav links

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", e => {

    e.preventDefault();

    document.querySelector(link.getAttribute("href"))

      .scrollIntoView({ behavior: "smooth" });

  });

});

// Highlight active section while scrolling

window.addEventListener("scroll", () => {

  let fromTop = window.scrollY + 80;

  document.querySelectorAll("nav a").forEach(link => {

    let section = document.querySelector(link.getAttribute("href"));

    if (section.offsetTop <= fromTop &&

        section.offsetTop + section.offsetHeight > fromTop) {

      link.classList.add("active");

    } else {

      link.classList.remove("active");

    }

  });

});