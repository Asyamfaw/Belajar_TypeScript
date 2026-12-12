function greet(nama: string) {
  return `Hello namaku ${nama}`;
}

greet("Davin");

//function Calculator sederhana
function add(a: number, b: number) {
  console.log(a + b);
}

function subTract(a: number, b: number) {
  console.log(a - b);
}

function multiply(a: number, b: number) {
  console.log(a * b);
}

console.log(add(10, 5));
console.log(subTract(10, 5));
console.log(multiply(10, 5));

// kawan Introduction
type kawan = {
  nama: string;
  umur: number;
  role: string;
};

function kenalkanKawan(kawan: kawan): string {
  return `Halo nama saya ${kawan.nama}, umur saya ${kawan.umur} dan pekerjaan saya adalah ${kawan.role}`;
}

const Fadhel = {
  nama: "Fadhel",
  umur: 16,
  role: "UI/UX Designer",
};

const Ghozi = {
  nama: "Ghozi",
  umur: 16,
  role: "Fullstack Dev",
};

console.log(kenalkanKawan(Fadhel));

// function Void
function showProduct(): void {
    console.log("Daftar Produk Toko Monyed ")
}

showProduct()

// ⭐Bonus Challenge
/*
    Buat function bernama calculateDiscount().

    Ketentuan:
        - Parameter price bertipe number.
        - Parameter discount bertipe number.
        - Return Type number.
        - Menghitung harga setelah mendapatkan diskon.
*/

function calculationDiscount(price: number, discount: number): number {
    return price - (price * (discount / 100))
}

console.log(calculationDiscount(10000, 20))

// Optional parameter
function createAccount(
  userName: string,
  email: string,
  age?: number,
  role?: string,
 ): string {
  const ageInfo = age === undefined
    ? "Umur belum diisi"
    : age;

    const roleInfo = role === undefined
    ? "Belum memiliki role"
    : role;

  return `username: ${userName}, email: ${email}, age: ${ageInfo}, role: ${roleInfo}`
}

console.log(createAccount("akbar", "akbar@gede.com"));
console.log(createAccount("baim", "baim@gmail.com", 16, "Frontend Dev"));

function createProfile(
  name: string, 
  role: string = "Member",
  isActive: boolean = true
): string {
  return `Nama: ${name}, Role: ${role}, is active? : ${isActive}`
}

console.log(createProfile('Akbar'))
console.log(createProfile('Ahsan', 'admin', false))

/*Mini challenge: Buat function bernama convertValue() yang bisa menerima:
- string → mengembalikan teks "String: ..."
- number → mengembalikan teks "Number: ..."*/

function convertValue(value: string): string;
function convertValue(value: number): string;

function convertValue(value: string | number): string{
  //  if (typeof value === "string") {
  //   return `String: ${value}`
  // } else {
  //   return `Number: ${value}`
  // }

  return typeof value === "string" //versi typeof ifelse menggunakan ternary operator
  ? `String: ${value}`
  : `Number: ${value}`; 
}

console.log(convertValue("kucay"))
console.log(convertValue(19000))

/*
Mini Challenge

Buat tiga function berikut:

Tugas 1 — Arrow Function

Buat function calculateArea():
- Parameter width bertipe number.
- Parameter height bertipe number.
- Mengembalikan hasil perkalian keduanya.
- Wajib menggunakan Arrow Function.
Tugas 2 — Arrow Function

Buat function isEven():
- Menerima parameter number.
- Mengembalikan boolean.
- Menghasilkan true jika angka genap dan false jika ganjil.
Petunjuk: gunakan operator %.

Tugas 3 — Callback Function

Buat function calculate():
- Menerima dua angka: a dan b.
- Menerima callback sebagai parameter ketiga.
- Callback harus menerima dua angka dan mengembalikan angka.
- Gunakan callback untuk melakukan penjumlahan.
*/

// Arrow Function mini challenge
const calculateArea = (width: number, height: number) => width * height;

const isEven = (number: number) => number % 2 === 0;

console.log(calculateArea(10, 6))
console.log(isEven(5))
console.log(isEven(8))

// Callback Func challenge
type MathOperation= (x: number, y: number) => number;

function calculate(a: number, b: number, callback: MathOperation): number {
  return callback(a, b);
}

const tambahkan: MathOperation = (x, y) => x + y;

const hasil = calculate(10, 5, tambahkan);
console.log(hasil);