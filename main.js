main.js

let island;

const loader = new THREE.GLTFLoader();
loader.load('./modelos/island/scene.gltf', function (gltf) {
    island = gltf.scene;

    
    island.position.set(0, 0, 0);

    
    island.scale.set(1, 1, 1);

    scene.add(island);
}, undefined, function (error) {
    console.error(error);
});

       let patoAttack = false;
        let pato;
          
        pato = gltf.scene;
          scene.add(pato);
             
          const gui = new dat.GUI();

const controls = {
    ataquePato: false
};

gui.add(controls, 'ataquePato').name('Ataque de pato').onChange(function(value){
    patoAttack = value;

    if (pato) {
        if (patoAttack) {
            pato.scale.set(3, 3, 3);
        } else {
            pato.scale.set(1, 1, 1);
        }
    }
});

               let lives = 3;
                 const livesText = document.getElementById("lives");

                livesText.innerHTML = lives;

                const limit = 100;

                 function update() {

                let p = camera.position;

                if (
                 p.x > limit || pos.x < -limit ||
                p.z > limit || pos.z < -limit
             ) {
              loseGame();
                      }
                }

                function loseGame() {
    lives--;

    livesText.innerHTML = lives;

    
    camera.position.set(0, 5, 0);

    if (lives <= 0) {
        GameOver();
    }
}

function GameOver() {
    document.getElementById("lost").style.display = "block";

    
    controls.enabled = false;
}