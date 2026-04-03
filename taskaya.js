featch("https://fakestoreapi.com/products")
  .then((Response) => {
    return Response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    return error.json();
  });
