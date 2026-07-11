// ==========================
// ELEMENT
// ==========================

const music = document.getElementById("music");

const startBtn = document.getElementById("startBtn");

const sections = document.querySelectorAll(".section");

const nextButtons = document.querySelectorAll(".next");





// ==========================
// PINDAH HALAMAN
// ==========================

function showSection(id){

    sections.forEach(section=>{

        section.classList.add("hidden");

        section.classList.remove("active");

    });


    const target = document.getElementById(id);


    target.classList.remove("hidden");

    target.classList.add("active");

}






// ==========================
// MULAI WEBSITE
// ==========================


startBtn.addEventListener("click",()=>{


    // musik

    music.volume = 0.5;


    music.play();



    // hilangkan tombol

    startBtn.style.display="none";



    // tunggu 4 detik

    setTimeout(()=>{


        showSection("message1");


    },4000);



});







// ==========================
// NEXT BUTTON
// ==========================


let current = 0;


const pages = [


    "message1",

    "gallery",

    "last"


];



nextButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        current++;


        if(current < pages.length){


            showSection(pages[current]);


        }



        // bunga saat halaman terakhir


        if(pages[current]=="last"){


            fallingRose();


        }



    });


});









// ==========================
// SLIDER FOTO
// ==========================


const photo = document.getElementById("photo");


const photos=[


    "Image.jpeg",

    "Image 2.jpeg",

    "Image 3.jpeg",

    "Image 4.jpeg",

    "Image 5.jpeg"


];


let photoIndex=0;




document.getElementById("nextPhoto")
.addEventListener("click",()=>{


    photoIndex++;


    if(photoIndex >= photos.length){


        photoIndex=0;


    }


    changePhoto();


});





document.getElementById("prev")
.addEventListener("click",()=>{


    photoIndex--;


    if(photoIndex < 0){


        photoIndex=photos.length-1;


    }


    changePhoto();


});





function changePhoto(){


    photo.style.opacity=0;



    setTimeout(()=>{


        photo.src=photos[photoIndex];


        photo.style.opacity=1;



    },400);



}









// ==========================
// BUNGA MAWAR SEKALI
// ==========================


function fallingRose(){



    const container =
    document.getElementById("flowerContainer");



    for(let i=0;i<30;i++){



        let rose=document.createElement("div");



        rose.className="rose";



        rose.innerHTML="🌹";



        rose.style.left=
        Math.random()*100+"vw";



        rose.style.animationDelay=
        Math.random()*2+"s";



        container.appendChild(rose);



        setTimeout(()=>{


            rose.remove();


        },6000);



    }



}