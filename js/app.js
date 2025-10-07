
// Declaramos la variable global
const contMenu = document.getElementById("cont-menu");

// funcion para recorrer la lista de platos y pintarlos en el dom
function crearMenu(data) {
    data.forEach(plato => {
        console.log("platillo:" + "\n" + plato.platillo + "\n" + "tipo:" + "\n" + plato.tipo + "\n" + "precio:" + plato.precio);

        const info = document.createElement("li");
        const detalle = document.createElement("ul");

        const platillo = document.createElement("li");
        platillo.innerHTML = 'Platillo: ' + plato.platillo;

        const tipo = document.createElement("li");
        tipo.innerHTML = 'Tipo: ' + plato.tipo;

        const precio = document.createElement("li");
        precio.innerHTML = 'Precio: ' + plato.precio;

        
        detalle.appendChild(platillo);
        detalle.appendChild(tipo);
        detalle.appendChild(precio);
        info.appendChild(detalle);
        contMenu.appendChild(info);

    });
}

function cargarJson() {
    fetch("menu.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");
            crearMenu(data);
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}

const btnCargar = document.getElementById("boton");

btnCargar.addEventListener("click", () => {
    cargarJson();
});





