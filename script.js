document.addEventListener("DOMContentLoaded", () => {

const navItems =
document.querySelectorAll(".nav-item");

const pages =
document.querySelectorAll(".page");

navItems.forEach(item=>{

item.addEventListener("click",()=>{

navItems.forEach(nav=>{
nav.classList.remove("active");
});

pages.forEach(page=>{
page.classList.remove("active-page");
});

item.classList.add("active");

document
.getElementById(item.dataset.target)
.classList.add("active-page");

});

});

/* Course Links */

document
.querySelectorAll(".course-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

window.open(
btn.dataset.url,
"_blank"
);

});

});

/* Sidebar */

const menuBtn =
document.querySelector(".menu-toggle");

const sidebar =
document.querySelector(".sidebar");

menuBtn.addEventListener("click",()=>{

sidebar.classList.toggle("show");

});

/* Progress Animation */

document
.querySelectorAll(".progress-fill")
.forEach(bar=>{

const width =
bar.dataset.width;

setTimeout(()=>{
bar.style.width = width + "%";
},300);

});

});
document.querySelectorAll(".watch-btn").forEach(btn => {

    btn.addEventListener("click", (e) => {

        e.stopPropagation();

        window.open(
            btn.dataset.url,
            "_blank"
        );

    });

});

/// Dark Mode Toggle

const darkToggle =
document.getElementById("darkMode");

if(darkToggle){

darkToggle.addEventListener("change",()=>{

if(darkToggle.checked){

document.body.style.background =
"#121224";

}else{

document.body.style.background =
"#f4f7fc";

}

});

}

// Save Button

document.querySelectorAll(".save-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Profile Updated Successfully!");

});

});

// Security Buttons

document.querySelectorAll(".action-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

alert(btn.innerText);

});

});

document.querySelector(".logout-btn")
?.addEventListener("click",()=>{

alert("Logged Out!");

});
