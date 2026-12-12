interface ProdukToko {
  readonly id: number;
  name: string;
  price: number;
  category?: string;
  stock: number;
}

interface DigitalProduk extends ProdukToko {
  fileSize: number;
  format: string;
}

const keyboard: ProdukToko = {
  id: 1,
  name: "Mechanical Keyboard",
  price: 350000,
  stock: 10,
};

const ebook: DigitalProduk = {
  id: 2,
  name: "TypeScript Beginner Guide",
  price: 50000,
  stock: 100,
  category: "Education",
  fileSize: 15,
  format: "PDF",
};

function DisplayProduk(produk: ProdukToko): string {
  const categoryInfo = produk.category
    ? ` Kategori produk: ${produk.category}`
    : "";
  const extraInfo =
    "fileSize" in produk && "format" in produk 
      ? ` | Format: ${(produk as DigitalProduk).format} (${(produk as DigitalProduk).fileSize} MB)`
      : "";

  return `[${produk.id}] ${produk.name} - Rp${produk.price.toLocaleString("id-ID")} (Stok: ${produk.stock})${categoryInfo}${extraInfo}`;
}

console.log(DisplayProduk(keyboard));
console.log(DisplayProduk(ebook));
/*output:
    [1] Mechanical Keyboard - Rp350.000 (Stok: 10)
    [2] TypeScript Beginner Guide - Rp50.000 (Stok: 100) Kategori produk: Education | Format: PDF (15 MB)
*/

/*  note:
    - Operator in Artinya: apakah object produk memiliki property bernama fileSize?
    - produk as Digitalproduk artinya memberi tahu TypeScript bahwa produk diperlakukan sebagai Digitalproduk.
    - Rp${produk.price.toLocaleString("id-ID")} artinya untuk membuat fomat nya sesuai lokasi daerah.
 */

// Mini Challenge 
/* versi tanpa account type
interface BasicAccount {
  username: string;
  email: string;
}

interface PremiumAccount {
  username: string;
  email: string;
  membership: string;
  discount: number;
}

function displayAccount(account: BasicAccount | PremiumAccount): string{
    if ('membership' in account) {
        return `${account.username} adalah pengguna ${account.membership}`
    }
    return `${account.username} adalah pengguna biasa`;
}

const basic = {
  username: "akbar",
  email: "akbar@gmail.com"
};

const Akunpremium = {
  username: "baim",
  email: "baim@gmail.com",
  membership: "Gold",
  discount: 20

// console.log(displayAccount(basic)); // akbar adalah pengguna biasa
// console.log(displayAccount(Akunpremium)); // baim adalah pengguna Gold
};*/

// versi dengan account type
interface BasicAccount {
  type: "basic";
  username: string;
  email: string;
}

interface PremiumAccount {
  type: "premium";
  username: string;
  email: string;
  membership: string;
  discount: number;
}

function displayAccount(account: BasicAccount | PremiumAccount): string {
  if (account.type === "premium") {
    return `[Premium] ${account.username} (${account.email}) - Membership: ${account.membership}, Diskon: ${account.discount}%`;
  }

  return `[Basic] ${account.username} (${account.email})`;
}

function processInput(input: string | number): string | number {
    if (typeof input === "string") {
        return input.toLocaleUpperCase()
    }
    return input * 2;
}

const akunBasic: BasicAccount = {
  type: "basic",
  username: "budi_ts",
  email: "budi@example.com"
};

const akunPremium: PremiumAccount = {
  type: "premium",
  username: "sari_dev",
  email: "sari@example.com",
  membership: "Gold",
  discount: 20
};

console.log(displayAccount(akunBasic)); // [Basic] budi_ts (budi@example.com)
console.log(displayAccount(akunPremium)); //[ Premium] sari_dev (sari@example.com) - Membership: Gold, Diskon: 20%

console.log(processInput("monyed")); //MONYED
console.log(processInput(100)); // 200