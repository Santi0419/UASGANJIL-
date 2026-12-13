//variabel untuk menyimpan potensi makan kucing 
//dengan nilai awal nol(0)
let porsi = 0
 
// siapkan aset di variabel 
let suaramakan  = new Audio("koin.mp3")
let suaramain = new Audio("tarik.mp3")
let suarareset = new Audio("reset.mp3")

function tabung() {
  //efek suara makan 
  suaramakan.currentTime =0
  suaramakan.play()
  // 1 ambil teks dari input kotak teks
  let teksinput = document.getElementById('input-tabung').value
  // 2 ubah string menjadi angka 
  let jumlahmakanan = Number(teksinput)
  // 3 oprasi penjumlahan anggka
porsi = porsi + jumlahmakanan
  
  updateTampilan()  
}
  
  //fungsi untuk memperbarui tampilan html
function updateTampilan() {
  // update angka
  document.getElementById('teks-porsi').innerText = porsi

  // INI HARUS DI DALAM FUNGSI, JANGAN DI LUAR!
  if (porsi >= 20) {
    document.getElementById('foto-koin').src = "D.jpg"
    document.getElementById('status-koin').innerText = "kaya💎"
  } else if (porsi >= 10) {
    document.getElementById('foto-koin').src = "kaya.jpg"
    document.getElementById('status-koin').innerText = "mulai kaya💰"
  } else {
    document.getElementById('foto-koin').src = "koin.jpg"
    document.getElementById('status-koin').innerText = "koin💵"
  }
}

function tarik() {
  suaramain.currentTime = 0
  suaramain.play()
  let teksinput = document.getElementById('input-tabung').value
  let jumlahmakanan = Number(teksinput)
  porsi = porsi - jumlahmakanan
  updateTampilan()
}

function reset() {
  porsi = 0
  suarareset.currentTime = 0
  suarareset.play()
  updateTampilan()
}