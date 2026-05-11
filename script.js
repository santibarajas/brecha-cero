new Chart(

document.getElementById("miGrafica"),

{

    type:"bar",

    data:{

        labels:[

            "Pobreza extrema",
            "Educación",
            "Alimentación",
            "Vivienda",
            "Empleo"

        ],

        datasets:[{

            label:"Nivel de atención (%)",

            data:[85,70,75,65,80]

        }]

    },

    options:{

        responsive:true

    }

}

);





$(".pregunta").click(function(){

    $(this).next().slideToggle();

});







const slides = document.querySelectorAll(".carousel-slide img");

const dots = document.querySelectorAll(".dot");

const nextBtn = document.getElementById("nextBtn");

const prevBtn = document.getElementById("prevBtn");



let currentIndex = 0;

let intervalo;





function showSlide(index){

    if(index >= slides.length){

        currentIndex = 0;

    }

    else if(index < 0){

        currentIndex = slides.length - 1;

    }

    else{

        currentIndex = index;

    }



    slides.forEach(img => {

        img.classList.remove("active");

    });



    dots.forEach(dot => {

        dot.classList.remove("active");

    });



    slides[currentIndex].classList.add("active");

    dots[currentIndex].classList.add("active");

}






nextBtn.addEventListener("click",()=>{

    showSlide(currentIndex + 1);

    reiniciar();

});





prevBtn.addEventListener("click",()=>{

    showSlide(currentIndex - 1);

    reiniciar();

});






dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        showSlide(index);

        reiniciar();

    });

});







function autoplay(){

    intervalo = setInterval(()=>{

        showSlide(currentIndex + 1);

    },5000);

}





function reiniciar(){

    clearInterval(intervalo);

    autoplay();

}





autoplay();







function subir(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
