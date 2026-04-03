const productid = new URLSearchParams(window.location.search).get("id");
const product = data.find((p) => p.id == productid);
const container = document.getElementById("details-container");

if (product) {
  container.innerHTML = `
    <div class="imge">
       <img  src="${product.image}" width="300px" style="border:1px solid #ddd">
       <div>
          <h1>${product.title}</h1>
          <h3 class="desc">${product.description}</h3>
          <h1 >السعر:${product.price}</h1>
          <a href="data.html?id=${product.id}" class="butt">back</a>
       </div>
    </div>
    `;
}