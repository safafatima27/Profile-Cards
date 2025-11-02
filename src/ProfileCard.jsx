import { MdVerified } from "react-icons/md";
import { IoMdStar } from "react-icons/io";
import { FaRegEnvelope } from "react-icons/fa";
export const ProfileCard = ({data}) =>{
    const {id, image, name, title, description, rating, earning, price} = data;
    return(
        <li className="profile-container">
            <div className="profile-content">
                <div className="img-container">
                    <img className="image" src={image} alt={name} />
                </div>
                <div className="bottom-container">
                    <div className="main">
                    <h1 className="profile-name"> {name} <span className="verified-badge"><MdVerified /></span> </h1>
                    <h3 className="profile-title"> {title} </h3>
                    <p className="profile-desc"> {description} </p>
                </div>
                <div className="info">
                    <div className="rating info-container">
                        <p style={{fontWeight:"bold"}}> <span className="rating-icon"><IoMdStar /></span>{rating} </p>
                        <p className="info-two">Rating</p>
                    </div>
                    <div className="earning info-container">
                        <p style={{fontWeight:"bold"}}> {earning} </p>
                        <p className="info-two">Earned</p>
                    </div>
                    <div className="price info-container">
                        <p style={{fontWeight:"bold"}}> {price} </p>
                        <p className="info-two">Rate</p>
                    </div>
                </div>
                <button className="get-in-touch-btn"> <span style={{fontSize: "17px"}}><FaRegEnvelope /></span> Get in Touch</button>
                </div>
    
            </div>
        </li>
    )
}