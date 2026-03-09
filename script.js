document.addEventListener('DOMContentLoaded', () => {

    const artistsData = [
        {name: 'Henrique & Juliano', image: './img/artista-henrique-juliano.jpeg'},
        { name: 'Jorge & Mateus', image: './img/artista-jorge-mateus.jpeg'},
        { name: 'Zé Neto & Cristiano', image: './img/artista-ze-neto.jpeg'},
        { name: 'Gusttavo Lima', image: './img/artista-gustavo-limma.jpeg'},
        { name: 'Luan Santana', image: './img/artista-luan-santana.jpeg'},
        { name: 'Mateus & Kauan', image: './img/artista-mateus-kauan.jpeg'}
    
    ];
    
    const albumsData = [
        {name: 'White Noise (Spleep & Relaxation Sounds)', artits:'Spleepy John', image: './img/album-white-noise.jpeg'},
        {name: 'O Céu Explica Tudo (Ao Vivo)', artits:'Henrique & Juliano', image: './img/album-ceu-explica.jpeg'},
        {name: 'Nada como um dia após o outro', artits:'Racionais', image: './img/album-racionais.jpeg'},
        {name: 'HIT ME HARD AND SOFT', artits:'Billie Elish', image: './img/album-hit-me.jpeg'},
        {name: 'CAJU', artits:'Liniker', image: './img/album-caju.jpeg'},
        {name: 'Escândalo Íntimo', artits:'Luísa Sonza', image: './img/album-escandalo.jpeg'}
    ];

    const artistGrid = document.querySelector('.artists-grid')
    const albumGrid = document.querySelector('.albums-grid')

    artistsData.forEach( artist => {
        const artistCard =document.createElement('div')
        artistCard.classList.add('artist-card')
        artistCard.innerHTML = `
            <img src="${artist.image}" alt="imagem do${artist.name}">
            <div>
            <h3>${artist.name}</h3>
            <p>aritsta</p>
            </div> 
        `

        artistGrid.appendChild(artistCard)
    })

     albumsData.forEach( album => {
        const albumCard =document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
            <img src="${album.image}" alt="imagem do${album.name}">
            <div>
            <h3>${album.name}</h3>
            <p>${album.artits}</p> 
            </div> 
        `

        albumGrid.appendChild(albumCard)
    })

})




