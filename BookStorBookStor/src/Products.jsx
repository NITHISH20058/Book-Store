const books = [
  {
    id: 1,
    title: "Atomic Habits",
    price: "₹399",
    image:"https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/b4ae00162484499.63d6c21c6b521.png"
  },
  {
    id: 2,
    title: "Rich Dad Poor Dad",
    price: "₹299",
    image: "https://tse2.mm.bing.net/th/id/OIP.IEcIVCRTEpL8zmxwFawm0QHaI5?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
  {
    id: 3,
    title: "The Alchemist",
    price: "₹349",
    image: "https://imgv2-1-f.scribdassets.com/img/document/688504601/original/1a12d47973/1705356167?v=1"
  },
   {
    id: 3,
    title: "The Hobbit",
    price: "₹599",
    image: "https://tse1.mm.bing.net/th/id/OIP.fUqIcoPrOr3qDA-hJFuYjAHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
   {
    id: 3,
    title: "A Game of Thrones",
    price: "₹499",
    image: "https://tse2.mm.bing.net/th/id/OIP.rUYNerN8YMLWlu_MtrGuUwHaNK?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
   {
    id: 3,
    title: "The Name of the Wind",
    price: "₹159",
    image: "https://grimoakpress.com/cdn/shop/files/cover-notw-fc.jpg?v=1706902909&width=533"
  },
   {
    id: 3,
    title: "Pride and Prejudice",
    price: "₹249",
    image: "https://pinartarhan.com/blog/wp-content/uploads/2010/04/pride_and_prejudice1.jpg"
  },
   {
    id: 3,
    title: "The Catcher in the Rye",
    price: "₹499",
    image: "https://i.pinimg.com/736x/57/04/e8/5704e8c571066198c4d086822971a151--hobbs-rye.jpg"
  },
   {
    id: 3,
    title: "To Kill a Mockingbird",
    price: "₹199",
    image: "https://tse2.mm.bing.net/th/id/OIP.ePTcI5vc0Dn5xWbY48AFrAHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
   {
    id: 3,
    title: "Uprooted",
    price: "₹299",
    image: "https://tse4.mm.bing.net/th/id/OIP.pO7ur80CYtIBQcrDXYWUZwHaLR?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
   
];

const Products = () => {
  return (
    <section className="page">
      <h2>Our Books</h2>

      <div className="grid">
        {books.map(book => (
          <div className="book-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
            <p>{book.price}</p>
            <button>Buy Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Products;