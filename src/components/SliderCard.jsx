import { RiPriceTag3Line } from "react-icons/ri";
import { PiTimerFill } from "react-icons/pi";
import { ImSpoonKnife } from "react-icons/im";
import { FaRegPlayCircle } from "react-icons/fa";

const SliderCard = ({ eachSlideData }) => {
  const {
    title,
    description,
    deliveryTime,
    itemType,
    recentReviewer,
    reviewDate,
    imgUrl,
  } = eachSlideData;

  return (
    <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 m-5 slider-card">
      <div className="silder-content d-flex flex-column gap-1">
        <p className="slider-card-tag">
          <RiPriceTag3Line />
          Hot Recipes
        </p>
        <h2 className="dish-title">{title}</h2>
        <p className="dish-description">{description}</p>
        <div className="d-flex gap-3">
          <p className="details-tag">
            <PiTimerFill size={25} /> {deliveryTime} Minutes
          </p>
          <p className="details-tag">
            <ImSpoonKnife size={25} />
            {itemType}
          </p>
        </div>
        <div className="d-flex align-items-center justify-content-between mt-auto">
          <div className="d-flex align-items-center gap-3">
            <img className="reviwer-img" src="" alt="pro" />
            <div className="reviewer-details">
              <p>{recentReviewer}</p>
              <p>{reviewDate}</p>
            </div>
          </div>
          <button className="btn btn-dark p-3">
            View Recipes <FaRegPlayCircle />
          </button>
        </div>
      </div>
      <img className="silder-img" src={imgUrl} alt="chicken wings" />
    </div>
  );
};

export default SliderCard;
