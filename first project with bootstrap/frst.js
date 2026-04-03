let titel = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let creat = document.getElementById("creat");

let bros = [];
let mood = "create";
let tmp;            

// 2. دالة حساب الإجمالي
function getTotal() {
    if (price.value != "") {
        let res = +price.value + +taxes.value + +ads.value - +discount.value;
        total.value = res;
        total.style.background = "#040";
    } else {
        total.value = "";
        total.style.background = "#a00d02";
    }
}

// 3. دالة الحفظ الذكية (هتضيف أو تعدل)
function setcreat() {
    let sum = {
        titel: titel.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.value,
        count: count.value,
        category: category.value,
    };

    if (mood === "create") {
        bros.push(sum);
    } else {
        bros[tmp] = sum;
        mood = "create";
        creat.innerHTML = "Create";
        count.style.display = "block";
    }
    
    localStorage.setItem("product", JSON.stringify(bros));
    showdata();
    clearData();
}

// 4. دالة العرض
function showdata() {
    let table = "";
    for (let i = 0; i < bros.length; i++) {
        table += `<tr>
            <td>${i + 1}</td>
            <td>${bros[i].titel}</td>
            <td>${bros[i].price}</td>
            <td>${bros[i].taxes}</td>
            <td>${bros[i].ads}</td>
            <td>${bros[i].discount}</td>
            <td>${bros[i].total}</td>
            <td>${bros[i].category}</td>
            <td><button onclick="updataData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>`;
    }
    document.getElementById("body").innerHTML = table;
}

// 5. دالة المسح
function deleteData(i) {
    bros.splice(i, 1);
    localStorage.setItem("product", JSON.stringify(bros));
    showdata();
}


// 6. دالة التعديل (تجهيز البيانات)
function updataData(i) {
    titel.value = bros[i].titel;
    price.value = bros[i].price;
    taxes.value = bros[i].taxes;
    ads.value = bros[i].ads;
    discount.value = bros[i].discount;
    category.value = bros[i].category;
    getTotal();
    
    mood = "update";
    tmp = i;
    creat.innerHTML = "Update";
    count.style.display = "none";
}

function clearData() {
    titel.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    total.value = "";
    discount.value = "";
    category.value = "";
    count.value = "";
}