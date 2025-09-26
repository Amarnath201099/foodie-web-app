import chickenWings from "../assests/chicken_wings.jpg";
import vegManchurian from "../assests/veg_manchurian.jpg";
import eggNoodles from "../assests/egg_noodles.jpg";

import SliderCard from "./SliderCard";

const silderData = [
  {
    title: "Spicy delicious chicken wings",
    description: "Tasty chicken wings try it you never leave it",
    deliveryTime: "30",
    itemType: "Chicken",
    recentReviewer: "John",
    reviewDate: "15 March 2022",
    imgUrl: chickenWings,
  },
  {
    title: "Spicy delicious veg manchurian",
    description:
      "Manchurian is a class of Indian Chinese dishes made by roughly chopping and deep-frying ingredients such as chicken, cauliflower, prawns, fish, mutton, and paneer, and then sautéeing them in a sauce flavored with soy sauce.",
    deliveryTime: "30",
    itemType: "Veg",
    recentReviewer: "Alice",
    reviewDate: "13 March 2022",
    imgUrl: vegManchurian,
  },
  {
    title: "Spicy delicious Egg Noodles",
    description:
      " Egg fried noodles are a delicious Chinese dish of stir fried noodles tossed with umami sauces, nutrient rich veggies and protein-packed eggs",
    deliveryTime: "30",
    itemType: "Non veg",
    recentReviewer: "Mark",
    reviewDate: "11 March 2022",
    imgUrl: eggNoodles,
  },
];

const Slider = () => {
  return (
    <div>
      <div id="carouselExample" class="carousel slide">
        <div class="carousel-inner">
          {silderData.map((eachSlide, index) => {
            return (
              <div className={`carousel-item ${index === 0 ? "active" : ""}`}>
                <SliderCard eachSlideData={eachSlide} />
              </div>
            );
          })}
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default Slider;
