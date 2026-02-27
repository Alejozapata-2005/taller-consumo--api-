//Variables globales  
let boton = document.querySelector("button")
let contedor = document.querySelector('#contenedor')


//evento del boton 
boton.addEventListener("click", ()=>{
    PeticiónImgs()
})

// funcion de llamado a la api

function PeticiónImgs(){
     // url de imagenes 
     let Url  = "http://localhost/apiPeliculas/peliculas.txt.txt";
    
     fetch(Url)
      .then((d) =>  d.json())
      .then((datos) => {console.log(datos)
    datos.slice(0,10).forEach ((pelis) =>{
        contedor.innerHTML += `
         <p>${pelis.titulo}</p>
         <hr></hr>
        <h3>${pelis.genero}</h3>
        <hr></hr>
        <h3>${pelis.sinopsis}</h3>
        <hr></hr>
        <img src="${pelis.imagen}" >
         <hr></hr>
        
        `
     })
  })
     .catch((error) => console.log(error))

}
