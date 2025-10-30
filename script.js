
const target = document.getElementById('target');
const areaPermainan = document.getElementById('areaPermainan');
const tampilanSkor = document.getElementById('skor');
const tampilanWaktu = document.getElementById('waktu');
const tampilanSkorTertinggi = document.getElementById('skorTertinggi');
const pesanGameOver = document.getElementById('pesanGameOver');
const tombolMulaiUlang = document.getElementById('tombolMulaiUlang');


let skor = 0;
let waktuSisa = 15; 
let skorTertinggi = 0;
let timerInterval; 
let permainanAktif = false; 

skorTertinggi = localStorage.getItem('skorTertinggiGame') || 0;
tampilanSkorTertinggi.textContent = skorTertinggi;


function mulaiPermainan() {
    skor = 0;
    waktuSisa = 15;
    permainanAktif = true;

    tampilanSkor.textContent = skor;
    tampilanWaktu.textContent = waktuSisa;
    pesanGameOver.classList.add('sembunyi'); 
    target.classList.remove('sembunyi'); 
    
    pindahkanTarget();

    clearInterval(timerInterval); 
    timerInterval = setInterval(kurangiWaktu, 1000); 
}

function kurangiWaktu() {
    waktuSisa--;
    tampilanWaktu.textContent = waktuSisa;

    if (waktuSisa <= 0) {
        akhirPermainan();
    }
}

function akhirPermainan() {
    permainanAktif = false;
    clearInterval(timerInterval); 

    target.classList.add('sembunyi');
    pesanGameOver.classList.remove('sembunyi');

    if (skor > skorTertinggi) {
        skorTertinggi = skor;
        tampilanSkorTertinggi.textContent = skorTertinggi;
        
        localStorage.setItem('skorTertinggiGame', skorTertinggi);
    }
}

function pindahkanTarget() {
    if (!permainanAktif) return; 

    const areaLebar = areaPermainan.clientWidth;
    const areaTinggi = areaPermainan.clientHeight;
    const targetLebar = target.clientWidth;
    const targetTinggi = target.clientHeight;

    const maxX = areaLebar - targetLebar;
    const maxY = areaTinggi - targetTinggi;

    const posisiXAcak = Math.floor(Math.random() * maxX);
    const posisiYAcak = Math.floor(Math.random() * maxY);

    target.style.left = posisiXAcak + 'px';
    target.style.top = posisiYAcak + 'px';
}

target.addEventListener('click', () => {
    if (!permainanAktif) return; 

    skor++;
    tampilanSkor.textContent = skor;
    
    pindahkanTarget();
});

tombolMulaiUlang.addEventListener('click', mulaiPermainan);


mulaiPermainan();