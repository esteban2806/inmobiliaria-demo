let propiedades = [];

document.addEventListener('DOMContentLoaded', () => {
    fetch('./data/propiedades.json')
        .then(res => res.json())
        .then(data => {
            propiedades = data;
            mostrar(propiedades);
        });
});

function mostrar(lista) {
    const contenedor = document.getElementById('contenedor-propiedades');
    contenedor.innerHTML = '';

    lista.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <img src="${p.imagen}">
            <div class="info">
                <h3>${p.titulo}</h3>
                <p>${p.tipo}</p>
                <p><strong>${p.precio}</strong></p>
            </div>
        `;

        contenedor.appendChild(card);
    });
}

function filtrar() {
    const tipo = document.getElementById('tipoFiltro').value;
    if (tipo === 'todos') {
        mostrar(propiedades);
    } else {
        mostrar(propiedades.filter(p => p.tipo === tipo));
    }
}

function toggleMenu() {
    document.getElementById('menu-list').classList.toggle('show');
}
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    header.classList.toggle('scrolled', window.scrollY > 50);
});
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.nav a')
            .forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});
document.querySelectorAll('#menu-list a').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('menu-list').classList.remove('show');
    });
});
