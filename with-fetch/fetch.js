async function getproudct() {
  try {
    const fetc = await fetch("https://dummyjson.com/products");
    const container = document.getElementById("container-product");
    const data = await fetc.json();
    container.innerHTML = "";
    data.products.forEach((el) => {
      container.innerHTML += `
      <div class="cart">
      <div class="inbod">
        <img class="im" src="${el.thumbnail}" width="300px">
      <h1>${el.title}<h1/>
      <small>${el.category}</small>
      <div class="pric">
        <h3>${el.price}$<h3/>
        <h3  style=" color:red">${el.discountPercentage}%<h3/>
      </div>
      </div>    
      </div>
        `;
    });

    console.log(data);
  } catch (error) {
    container.innerHTML = "فشل";
    console.error("خطا", error);
  }
}
getproudct();
