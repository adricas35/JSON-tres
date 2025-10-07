
function cargarJson() {
    fetch("menu.json")

        .then(response => response.json())

        .then(data => {
            console.log("Llegaron los datos con exito");

            data.forEach(plato => {
                console.log("platillo:" + plato.platillo), ("tipo:" + plato.tipo), ("precio:" + plato.precio);
            });
        })

        .catch(error => {
            console.error("Error al cargar el JSON:", error);

        });
}



