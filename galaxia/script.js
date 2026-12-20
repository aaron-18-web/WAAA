(function(){

const err = document.getElementById('err');

function showError(msg){
    err.textContent = msg;
    err.style.display = 'block';
}

const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const pickBtn = document.getElementById('pickBtn');
const pickFile = document.getElementById('pickFile');

playBtn.onclick = async () => {

    try{

        if(audio.paused){

            await audio.play();
            playBtn.textContent = '⏸︎';

        }else{

            audio.pause();
            playBtn.textContent = '▶︎';

        }

    }catch(e){

        showError(
            'Si no suena, toca Elegir canción y selecciona tu MP3.'
        );

    }

};

pickBtn.onclick = () => pickFile.click();

pickFile.onchange = () => {

    if(pickFile.files && pickFile.files[0]){

        const url = URL.createObjectURL(
            pickFile.files[0]
        );

        audio.src = url;

        audio.play()
        .then(() => {

            playBtn.textContent = '⏸︎';

        })
        .catch(() => {});

    }

};

try{

    const test =
        document.createElement('canvas').getContext('webgl')
        ||
        document.createElement('canvas').getContext('experimental-webgl');

    if(!test){

        throw new Error(
            'Tu navegador no tiene WebGL activo'
        );

    }

}catch(e){

    showError(
        'WebGL parece desactivado. Prueba con Chrome o Edge.'
    );

    return;
}

const canvas =
document.getElementById('galaxy-canvas');

const renderer =
new THREE.WebGLRenderer({

    canvas,
    antialias:true,
    alpha:false

});

renderer.setPixelRatio(
    Math.min(
        2,
        window.devicePixelRatio || 1
    )
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.outputEncoding =
THREE.sRGBEncoding;

const scene =
new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(

    75,

    window.innerWidth /
    window.innerHeight,

    0.1,

    2000

);

const controls =
new THREE.OrbitControls(

    camera,

    renderer.domElement

);

controls.enableDamping = true;
controls.dampingFactor = 0.06;

controls.minDistance = 10;
controls.maxDistance = 220;

controls.target.set(
    0,
    0,
    0
);

function setCam(){

    const w = window.innerWidth;
    const h = window.innerHeight;

    const isMobile =
    w < 768 || w < h;

    camera.fov =
    isMobile ? 90 : 75;

    camera.position.set(

        0,

        isMobile ? 26 : 22,

        isMobile ? 110 : 75

    );

    camera.updateProjectionMatrix();

    controls.update();

}

setCam();
function makePrettyStarTexture(size=1024,count=2600){

    const c=document.createElement("canvas");
    c.width=size;
    c.height=size;

    const g=c.getContext("2d");

    const r=size/2;

    const bg=g.createRadialGradient(
        r,r,r*0.2,
        r,r,r
    );

    bg.addColorStop(0,"#050010");
    bg.addColorStop(1,"#000000");

    g.fillStyle=bg;
    g.fillRect(0,0,size,size);

    for(let i=0;i<count;i++){

        const x=Math.random()*size;
        const y=Math.random()*size;

        const glow=g.createRadialGradient(
            x,y,0,
            x,y,
            Math.random()*2.2+1.6
        );

        glow.addColorStop(
            0,
            "rgba(255,255,255,0.8)"
        );

        glow.addColorStop(
            1,
            "rgba(180,190,255,0.1)"
        );

        g.fillStyle=glow;

        g.beginPath();

        g.arc(
            x,
            y,
            Math.random()*1.2+0.6,
            0,
            Math.PI*2
        );

        g.fill();

    }

    return new THREE.CanvasTexture(c);
}

const bgGeo =
new THREE.SphereGeometry(
    600,
    64,
    64
);

const starTex =
makePrettyStarTexture();

starTex.wrapS =
THREE.RepeatWrapping;

starTex.wrapT =
THREE.RepeatWrapping;

const bg =
new THREE.Mesh(

    bgGeo,

    new THREE.MeshBasicMaterial({

        map:starTex,

        side:THREE.BackSide

    })

);

scene.add(bg);

const galaxy =
new THREE.Group();

scene.add(galaxy);

const phrases = [

"Talentosa ✨",
"Increíble 💫",
"Inteligente",
"Amiguita 🐻",
"Bonita 🌸",
"Especial 🤍",
"Despistada 🤭",
"Tumba tortas 🎂",
"Destructora de tortas 🎂",
"Enemiga de la repostería 😂",
"Chefecita 👩🏻‍🍳"


];

function makeTextTexture(
    text,
    size=48
){

    const c=document.createElement("canvas");

    c.width=1024;
    c.height=128;

    const g=c.getContext("2d");

    g.font=
    "800 "+size+
    "px Arial";

    g.textAlign="center";

    g.textBaseline="middle";

    g.fillStyle=
    "rgba(255,255,255,1)";

    g.shadowColor=
    "rgba(210,140,255,1)";

    g.shadowBlur=24;

    g.fillText(
        text,
        c.width/2,
        c.height/2
    );

    return new THREE.CanvasTexture(c);
}

const phraseCount=180;
const arms=5;
const radius=82;
const maxH=22;

for(let i=0;i<phraseCount;i++){

    const text=
    phrases[
        i %
        phrases.length
    ];

    const tex=
    makeTextTexture(text);

    const spr=
    new THREE.Sprite(

        new THREE.SpriteMaterial({

            map:tex,

            transparent:true

        })

    );

    const perArm=
    phraseCount/arms;

    const ang=
    (i%perArm)*
    (Math.PI*2/perArm);

    const armAng=
    Math.floor(i/perArm)*
    (Math.PI*2/arms);

    const dist=
    Math.pow(
        i/phraseCount,
        0.72
    )*radius;

    const x=
    Math.cos(
        ang+armAng
    )*dist;

    const z=
    Math.sin(
        ang+armAng
    )*dist;

    const y=
    (Math.random()-0.5)
    *maxH;

    spr.position.set(
        x,
        y,
        z
    );

    spr.scale.set(
        20,
        2.6,
        1
    );

    galaxy.add(spr);

}
// ESTRELLAS DE LA GALAXIA

const starCount = 8000;

const geom =
new THREE.BufferGeometry();

const pos =
new Float32Array(
    starCount * 3
);

for(let i=0;i<starCount;i++){

    const ang =
    Math.random() *
    Math.PI * 2;

    const dist =
    Math.random() * 95;

    pos[i*3] =
    Math.cos(ang)*dist;

    pos[i*3+1] =
    (Math.random()-0.5)*25;

    pos[i*3+2] =
    Math.sin(ang)*dist;

}

geom.setAttribute(

    "position",

    new THREE.BufferAttribute(
        pos,
        3
    )

);

const stars =
new THREE.Points(

    geom,

    new THREE.PointsMaterial({

        color:0xffffff,

        size:0.28,

        transparent:true,

        opacity:0.65,

        blending:
        THREE.AdditiveBlending

    })

);

galaxy.add(stars);


// AGUJERO NEGRO

const core =
new THREE.Mesh(

    new THREE.SphereGeometry(
        12,
        64,
        64
    ),

    new THREE.MeshBasicMaterial({

        color:0x050005

    })

);

scene.add(core);


// ANILLO BRILLANTE

const photonRing =
new THREE.Mesh(

    new THREE.RingGeometry(
        12.5,
        14.2,
        128
    ),

    new THREE.MeshBasicMaterial({

        color:0xEAAEFF,

        side:
        THREE.DoubleSide,

        transparent:true,

        opacity:0.9

    })

);

photonRing.rotation.x =
-Math.PI/2;

scene.add(photonRing);


// HALO

function makeHaloTexture(){

    const c =
    document.createElement("canvas");

    c.width = 1024;
    c.height = 1024;

    const g =
    c.getContext("2d");

    const grd =
    g.createRadialGradient(
        512,512,100,
        512,512,512
    );

    grd.addColorStop(
        0,
        "rgba(255,200,240,0.5)"
    );

    grd.addColorStop(
        0.4,
        "rgba(220,180,255,0.3)"
    );

    grd.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );

    g.fillStyle = grd;

    g.fillRect(
        0,
        0,
        1024,
        1024
    );

    return new THREE.CanvasTexture(c);

}

const haloPlane =
new THREE.Mesh(

    new THREE.PlaneGeometry(
        320,
        320
    ),

    new THREE.MeshBasicMaterial({

        map:
        makeHaloTexture(),

        transparent:true,

        depthWrite:false,

        blending:
        THREE.AdditiveBlending

    })

);

haloPlane.rotation.x =
-Math.PI/2;

scene.add(haloPlane);


// ANIMACIÓN

let tw = 0;

function animate(){

    requestAnimationFrame(
        animate
    );

    const t =
    performance.now()
    *0.001;

    tw =
    (tw+0.0003)%1;

    starTex.offset.set(
        tw,
        0
    );

    galaxy.rotation.y =
    t*0.05;

    core.rotation.y =
    t*0.12;

    photonRing.rotation.z =
    t*0.18;

    haloPlane.rotation.z =
    t*0.02;

    controls.update();

    renderer.render(
        scene,
        camera
    );

}

animate();


// RESPONSIVE

window.addEventListener(

    "resize",

    ()=>{

        camera.aspect =
        window.innerWidth /
        window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(

            window.innerWidth,

            window.innerHeight

        );

    }

);


// CORAZONES

const fx =
document.getElementById("fx");

const ctx2 =
fx.getContext("2d");

function resizeFx(){

    fx.width =
    innerWidth;

    fx.height =
    innerHeight;

}

resizeFx();

window.addEventListener(
    "resize",
    resizeFx
);

const hearts = [];

function spawnHearts(x,y){

    for(let i=0;i<20;i++){

        hearts.push({

            x:x,

            y:y,

            vx:
            (Math.random()-0.5)*3,

            vy:
            -Math.random()*4,

            life:1,

            size:
            10+
            Math.random()*15

        });

    }

}

function drawHeart(x,y,s){

    ctx2.save();

    ctx2.translate(x,y);

    ctx2.beginPath();

    ctx2.moveTo(0,-s/4);

    ctx2.bezierCurveTo(
        s/2,-s,
        s,-s/8,
        0,s
    );

    ctx2.bezierCurveTo(
        -s,-s/8,
        -s/2,-s,
        0,-s/4
    );

    ctx2.fillStyle =
    "pink";

    ctx2.fill();

    ctx2.restore();

}

function loopHearts(){

    ctx2.clearRect(
        0,
        0,
        fx.width,
        fx.height
    );

    hearts.forEach((h)=>{

        h.x += h.vx;
        h.y += h.vy;

        h.life -= 0.015;

        drawHeart(
            h.x,
            h.y,
            h.size
        );

    });

    for(let i=hearts.length-1;i>=0;i--){

        if(hearts[i].life<=0){

            hearts.splice(i,1);

        }

    }

    requestAnimationFrame(
        loopHearts
    );

}

loopHearts();

window.addEventListener(

    "dblclick",

    (e)=>{

        spawnHearts(
            e.clientX,
            e.clientY
        );

    }

);

})();