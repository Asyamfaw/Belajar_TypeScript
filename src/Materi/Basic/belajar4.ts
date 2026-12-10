// Function dengan Void
// Function yang tidak mengembalikan nilai dan hanya menjalankan perintah akan menggunakan Void.
function sayHello(): void {
    console.log('Hello, Monyed!');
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

function introduceStudent(mahasiswa: Mahasiswa): string {
    return `Nama: ${mahasiswa.name}, Umur: ${mahasiswa.age}, Jurusan: ${mahasiswa.major}`;
}

const monyed: Mahasiswa = {
    name: 'Monyed',
    age: 16,
    major: 'Software Developer'
};

console.log(introduceStudent(monyed));