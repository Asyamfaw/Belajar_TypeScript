// Macam-macam Function

// Function dengan Void
// Function yang tidak mengembalikan nilai dan hanya menjalankan perintah akan menggunakan Void.
function sayHello(): void {
  console.log("Hello, Monyed!");
}

sayHello();
// Perbedaan nya :
// Mengembalikan nilai
function getNumber(): number {
  return 100;
}

// Tidak mengembalikan nilai
function showNumber(): void {
  console.log(100);
}

//Menggunakan Type Alias di Function
type Mahasiswa = {
  name: string;
  age: number;
  major: string;
};

function infoMuridStudent(mahasiswa: Mahasiswa): string {
  return `Nama: ${mahasiswa.name}, Umur: ${mahasiswa.age}, Jurusan: ${mahasiswa.major}`;
}

const monyed: Mahasiswa = {
  name: "Monyed",
  age: 16,
  major: "Software Developer",
};

console.log(infoMuridStudent(monyed));

// Optional dan default parameter Funtion
function infoMurid(
  name: string,
  age: number = 15, // Default parameter.
  major?: string, // Menggunakan tanda tanya untuk dijadikan optional
): string {
  const majorInfo = major === undefined ? "Jurusan belum ditentukan" : major; //Tambahkan logic untuk membuat default jika tidak diisi

  return `Nama: ${name}, Umur: ${age}, Jurusan: ${majorInfo}`;
}

infoMurid("Monyed", 16, "Software Developer"); // ✅
infoMurid("Monyed", 16); // ✅

// Function Overloading
// Konsepnya, satu nama function bisa menerima beberapa bentuk pemanggilan dengan tipe parameter berbeda.
function formatValue(value: string): string;
function formatValue(value: number): string;

function formatValue(value: string | number): string {
// Ternary Operator
  return typeof value === "string" ? `String ${value}` : `Number: ${value}` 
}

console.log(formatValue("Monyed"));
console.log(formatValue(100));

// Arrow function
const greeting = (name: string): string => {
  return `Halo ${name}`;
};

console.log(greeting("Monyed"));

// Kalau function hanya memiliki satu ekspresi return, kita bisa menyingkatnya.
let tambah = (a: number, b: number): number => a + b;
console.log(tambah(10, 5));

// Callback function
function processNumber(
  number: number,
  callback: (value: number) => number
): number {
  return callback(number);
}

const double = (value: number): number => value * 2;
console.log(processNumber(10, double));

