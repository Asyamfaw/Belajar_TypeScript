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