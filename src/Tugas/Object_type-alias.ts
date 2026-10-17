// Tugas 1 dan 2
    /*
 1. Buat type:
        Student

    dengan property:
        name     → string
        age      → number
        major    → string
        isActive → boolean
 2. buat:
        students
        yang berisi minimal 3 Student.
    Gunakan:
        Student[]
*/

type Student = {
    name: string;
    age: number;
    major: string;
    isStudent: boolean;
};

const student1: Student = {
    name: 'Monyed',
    age: 16,
    major: 'Software Developer',
    isStudent: true,
};

const student2: Student = {
    name: 'Kucay',
    age: 18,
    major: 'UI/UX Designer',
    isStudent: false
};

const student3: Student = {
    name: 'Dina',
    age: 16,
    major: 'Software Developer',
    isStudent: true,
}

const Manystudent: Student[] =[
    {
        name: 'Kucay',
        age: 18,
        major: 'UI/UX Designer',
        isStudent: false
    },
    {
        name: 'Monyed',
        age: 16,
        major: 'Software Developer',
        isStudent: true,
    },
    {
        name: 'Dina',
        age: 16,
        major: 'Software Developer',
        isStudent: true,
    }
];

Manystudent.forEach((Student) => {
  console.log(`Nama: ${Student.name} | Umur: ${Student.age} | Jurusan: ${Student.major} | Pelajar: ${Student.isStudent}`);
});

/*
Buat type:
    Product

    dengan:
        name     → string
        price    → number
        category → string
        stock    → number

    Kemudian buat minimal 3 product.
*/

type Product = {
  name: string;
  price: number;
  category: string;
  stock: number;
};

const products: Product[] = [
  {
    name: "Mechanical Keyboard",
    price: 750000,
    category: "Elektronik",
    stock: 15,
  },
  {
    name: "Wireless Mouse",
    price: 250000,
    category: "Elektronik",
    stock: 30,
  },
  {
    name: "Tumbler Stainless Steel",
    price: 120000,
    category: "Lifestyle",
    stock: 50,
  },
];

products.forEach((product) => {
  console.log(`Produk: ${product.name} | Kategori: ${product.category} | Harga: Rp${product.price} | Stok: ${product.stock}`);
});

// Menampilkan Products yang tersedia
const availableProducts = products.filter((product) => {
    return product.stock > 20;
});

// Menampilkan total semua produk
const totalStock = products.reduce((total, product) => {
    return total + product.stock;
}, 0)

console.log(availableProducts);
console.log(totalStock);