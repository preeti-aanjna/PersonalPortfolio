
    // dark mode toggle
const darkBtn = document.getElementById("darkModeBtn");
darkBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");
});

// load projects from api
const loadBtn = document.getElementById("loadProjectsBtn");
loadBtn.addEventListener("click", async ()=>{
  try{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const data= await res.json();
    const projectList = document.getElementById("projectList");
     
    data.forEach(post=> {
        const div = document.createElement("div");
        div.classList.add("project-card");
        // inline css for task requirement
        div.style.border = "1px solid #ccc"
        div.style.padding = "10px";
        div.style.margin = "10px 0";
        div.innerHTML = `<h3${post.title}><h3><p>${post.body}<p>`;
        projectList.appendChild(div);
    });
  } catch(err){
    console.error("error loading projects", err);
  }
  

});
// contact form validation
const contactForm = document.querySelector("form");
const feedback = document.createElement("p");
feedback.style.marginTop = "10px";
contactForm.appendChild(feedback);




contactForm.addEventListener("submit", e =>{
    e.preventDefault();
    const name = contactForm.querySelector("input[type='text']").value.trim();
    const email = contactForm.querySelector("input[type='emai']").value.trim();
    const message = contactForm.querySelector("textarea").value.trim();

    if(name.length<3){
        feedback.textContent="⚠️ Name must be at least 3 characters.";
        feedback.style.color = "red";
        return;
    }
    if(!email.includes("@")|| !email.includes(".")){
        feedback.textContent="⚠️ Enter a valid email address.";
        feedback.style.color = "red";
        return;
    }
    if(message.length<10){
        feedback.textContent="⚠️ Message must be at least 10 characters.";
        feedback.style.color = "red";
        return;

    }
    feedback.textContent="✅ Message sent successfully!";
    feedback.style.color="green";
    contactForm.reset();

});