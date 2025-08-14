const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          YOUR FEET DESERVETHE BEST YOUR FEET DESERVE THE BEST AND WE’RE HERE TO
          HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO
          HELP YOU WITH OUR SHOES.
        </p>

        <div className="hero-btn">
          <button>Shop Now</button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="Shopping">
          <p>Also Available On</p>
          <div className="brand-icons">
            <img src="../../images/flipkart (2).png" alt="flipkart" />
            <img src="../../images/amazon (1).png" alt="amazon" />
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="../../images/shoe_image (2).png" alt="shoe" />
      </div>
    </main>
  );
};

export default HeroSection;
