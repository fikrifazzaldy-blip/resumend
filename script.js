const links = document.querySelectorAll(".navbar nav a");
links.forEach(link=>{
  link.onclick=()=>{
    links.forEach(l=>l.classList.remove("active"));
    link.classList.add("active");
  }
});
