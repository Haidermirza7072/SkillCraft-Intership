window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");

  let scrollTop = window.scrollY;
  let docHeight = document.body.scrollHeight - window.innerHeight;

  let scrollPercent = scrollTop / docHeight;

  let hue = scrollPercent * 360; 

  navbar.style.backgroundColor = `hsl(${hue}, 70%, 40%)`;
});