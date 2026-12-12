// Interface & Alias Type

// Bisa juga di gabungkan dengan Optional dan Readonly properti
/*
Properti yang diberi label readonly hanya bisa diisi saat pembuatan objek atau di dalam constructor kelas. Setelah itu, jika kamu mencoba mengubahnya, TypeScript akan memunculkan error saat kompilasi.
*/
interface Products {
  readonly id?: number;
  name: string;
  price: number;
}

const Produk1: Products = {
  id: 1, //tidak diberi id pun tak apa.
  name: "Keyboard",
  price: 150000
};

const Produk2: Products = {
    name: "mouse",
    price: 120000
}
// Produk1.id = 2; === Error: Cannot assign to 'id' because it is a read-only property.
Produk1.name = "Monitor"; // Berhasil dijalankan
Produk2.price = 130000;
console.log(Produk1)
console.log(Produk2)

/* output:
    { id: 1, name: 'Monitor', price: 150000 }
    { name: 'mouse', price: 130000 }
*/

// Extending Interface
interface Person {
  name: string;
  age: number;
}

interface Siswa extends Person {
  major: string;
  grade: number;
}

const siswa: Siswa = {
  name: "Akbar",
  age: 16,
  major: "Software Developer",
  grade: 11
};

console.log(siswa) // output: { name: 'Akbar', age: 16, major: 'Software Developer', grade: 11 }

// Type Narrowing
let value: string | number; //value boleh berisi string ATAU number.
value = "Monyed"; 
value = 100;

function processValue(value: string | number): string {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return value.toFixed(2);
}

console.log(processValue("seribu")) // SERIBU
console.log(processValue(10)) // 10.00

// Operator in
// Operator in digunakan untuk memeriksa apakah sebuah property tersedia pada sebuah object.
interface RegularUser {
  name: string;
  email: string;
}

interface PremiumUser {
  name: string;
  email: string;
  membership: string;
  discount: number;
}

function displayUser(user: RegularUser | PremiumUser): string {
  if ("membership" in user) {
    return `${user.name} adalah pengguna ${user.membership}`;
  }

  return `${user.name} adalah pengguna biasa`;
}

const regular: RegularUser = {
  name: "Akbar",
  email: "akbar@gmail.com"
};

const premium: PremiumUser = {
  name: "Baim",
  email: "baim@gmail.com",
  membership: "Gold",
  discount: 20
};

console.log(displayUser(regular)); // Akbar adalah pengguna biasa
console.log(displayUser(premium)); // Baim adalah pengguna Gold


/*
    Perbedaan Type Alias dan Interface
        interface:                                      Type alias:
        - Utamanya mendefinisikan struktur object       - Bisa object, union, primitive, dan lainnya
        - Bisa menggunakan extends                      - Bisa menggunakan intersection &
        - Bisa melakukan declaration merging            - Tidak bisa dideklarasikan ulang dengan nama sama dalam scope yang sama

 Sintaksnya berbeda, tetapi keduanya bisa digunakan untuk mendefinisikan struktur object.
    // Perhatikan perbedaannya:
        type Student = {
        name: string;
        };

        interface Student {
        name: string;
        }
*/

/* Perbedaan Syntax:
    Sintaksnya berbeda, tetapi keduanya bisa digunakan untuk mendefinisikan struktur object.

        type Student = {
        name: string;
        };

        interface Student {
        name: string;
        }

*/