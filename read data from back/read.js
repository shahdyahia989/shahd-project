cardlist = document.getElementById("cardlist");
fetch("https://fakestoreapi.com/products")
  .then((Response) => {
    return Response.json();
  })
  .then((data) => {
    console.log(data);
    displayData(datahj);
  })
  .catch((error) => {
    return error.json();
  });
 

function displayData(data) {
    
  data.forEach((el) => {
    cardlist.innerHTML += `<div class="card" style="max-width: 400px; margin: 10px;">
    <img src="${el.image}" class="card-img-top" alt="${el.title}" />
        <div card="card-body">
          <h5 class="card-title">${el.title}</h5>
          <p class="card-text">${el.price}</p>
          <button class="update" onclick="updateproduct(${el.id})">update</button>
              <button class="delet" onclick="deletproduct(${el.id})">delet</button>
          </div>
          </div>`;
  });
  }



function deletproduct(id) {

}

function deleteProduct(id) {
  // نقوم بفلترة المصفوفة لترك كل شيء ما عدا المنتج الذي يحمل هذا الـ ID
  data[0] = data[0].filter((item) => item.id !== id);
  renderProducts(); // إعادة عرض الصفحة بعد الحذف
}


function updateProduct(id) {
  let newPrice = prompt("أدخل السعر الجديد:");
  if (newPrice) {
    let item = data[0].find((el) => el.id === id);
    if (item) {
      item.price = newPrice;
      renderProducts(); // إعادة عرض الصفحة بالسعر الجديد
    }
  }
}
