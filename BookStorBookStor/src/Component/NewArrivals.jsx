const newBooks = [
  {
    id: 1,
    title: "Onyx Storm",
    image: "https://fromenemiestolovers.blog/wp-content/uploads/2025/01/Onyx-Storm-Infographic.jpg"
  },
  {
    id: 2,
    title: "The Ragpicker King",
    image: "https://community.fairyloot.com/wp-content/uploads/sites/4/2025/02/TheRagpickerKing_Square_FairyLoot_300125.jpg"
  },
  {
    id: 3,
    title: "Emberclaw",
    image: "https://tse2.mm.bing.net/th/id/OIP.qwAvCxl6C6jGmKMnR8Uy3AHaLG?rs=1&pid=ImgDetMain&o=7&rm=3"
  },
   {
    id: 3,
    title: "The Drowned Gods",
    image: "https://i.ytimg.com/vi/OD1-3IaGNh4/maxresdefault.jpg"
  },
   {
    id: 3,
    title: "The Tomb of Dragons",
    image: "https://maassagency.com/wp-content/uploads/2025/01/The-Tomb-of-Dragons.jpg"
  },
   {
    id: 3,
    title: "Court of Starlight",
    image: "https://www.thelitbuzz.com/wp-content/uploads/2018/06/the-court-of-frost-and-starlight.jpg"
  },
   {
    id: 3,
    title: "A Far Better Thing",
    image: "https://m.media-amazon.com/images/I/919Srlqy9ZL._SL1500_.jpg"
  },
   {
    id: 3,
    title: "Empire of the Dawn",
    image: "https://mpd-biblio-covers.imgix.net/9781250245373.jpg"
  },
   {
    id: 3,
    title: "The House Saphir",
    image: "https://covers.bksh.co/cover667819-medium.png"
  },
   {
    id: 3,
    title: "Aftertaste",
    image: "https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781668110362/aftertaste-9781668110362_lg.jpg"
  }
];

const NewArrivals = () => {
  return (
    <section className="page">
      <h2>New Arrivals ✨</h2>
      <p>Check out the latest books added to our store.</p>

      <div className="grid">
        {newBooks.map(book => (
          <div className="arrival-card" key={book.id}>
            <img src={book.image} alt={book.title} />
            <h3>{book.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;