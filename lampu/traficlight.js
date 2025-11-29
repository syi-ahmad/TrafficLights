// Pilih elemen
const lampuMerah = document.getElementById("lampu-merah");
const lampuKuning = document.getElementById("lampu-kuning");
const lampuHijau = document.getElementById("lampu-hijau");
const tombolMulai = document.getElementById("mulai");
const tombolBerhenti = document.getElementById("berhenti");
const btnMerah = document.getElementById("btn-merah");
const btnKuning = document.getElementById("btn-kuning");
const btnHijau = document.getElementById("btn-hijau");
const textStatus = document.getElementById("status");

// menentukan jarak waktu antara lempu ke lampu yang lain
//ms=mili second / s=second, h=hour, m=minute
let intervalOtomatis; //interval , satuan => ms  (1000ms=1s)
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];
//0->1->2

//Fungsi mode otomatis
function jalanOtomatis() {
  nyalakanLampu(urutan[indexLampu]);
  indexLampu++;
  if (indexLampu >= urutan.length) {
    indexLampu = 0;
  }
}

//Event tombol mulai
tombolMulai.addEventListener("click", function () {
  clearInterval(intervalOtomatis); //Bersihkan interval sebelumnya
  indexLampu = 0;
  //jalan otomatis
  jalanOtomatis();

  //jalankan fungsi jalanOtomatisaa(), setiap 2 detik
  intervalOtomatis = setInterval(jalanOtomatis, 1000); //ganti setiap 2 detik
});

// Fungsi matikan semua lampu
function matikanSemua() {
  lampuMerah.classList.remove("nyala");
  lampuKuning.classList.remove("nyala");
  lampuHijau.classList.remove("nyala");
}

// Fungsi nyalakan lampu sesuai warna
function nyalakanLampu(warna) {
  matikanSemua();
  console.log(warna)                     //===========================================================console.log======
  //switch/pilih ketika (warna)....
  switch (warna) {
    //jika warna adalah merah
    case "merah":
      //maka... lakukan hal berikut ini
      lampuMerah.classList.add("nyala");
      textStatus.textContent = "Status: Merah - BERHENTI";
      // selesai
      break;
    case "kuning":
      lampuKuning.classList.add("nyala");
      textStatus.textContent = "Status: Kuning - HATI-HATI";
      break;
    case "hijau":
      lampuHijau.classList.add("nyala");
      textStatus.textContent = "Status: Hijau - JALAN";
      break;
  }
}

// Event tombol Berhenti
tombolBerhenti.addEventListener("click", function () {
  matikanSemua();
  textStatus.vtextContent = "Status: Mati";
  clearInterval(intervalOtomatis);
});


//infinitive loop

// Event tombol manual
btnMerah.addEventListener("click", function () {
  nyalakanLampu("merah");
  clearInterval(intervalOtomatis);
});

btnKuning.addEventListener("click", function () {
  nyalakanLampu("kuning");
});

btnHijau.addEventListener("click", function () {
  nyalakanLampu("hijau");
});
 