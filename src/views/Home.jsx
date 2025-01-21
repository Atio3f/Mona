import React, {useState} from "react";
import monument1 from '../assets/monument1.jpg';
import logo from "../data/logo.png";
import logo_text from "../data/TexteMona.png";
import "../css/home2.css"
import {Link, useNavigate} from "react-router-dom";
import {FaSearch} from "react-icons/fa";
import Monument from "../models/Monument";

const SearchBar = ({ onSearch, placeholder = "Rechercher..." }) => {
    const [inputValue, setInputValue] = useState('');

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
        onSearch(e.target.value); // Appeler la fonction passée en prop avec la valeur actuelle
    };

    return (
        <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                placeholder={placeholder}
                className="search-input"
            />
        </div>
    );
};

const Home = () => {
    const [selectedItem, setSelectedItem] = useState(null);
    const [items, setItems] = useState([]);
    const navigate = useNavigate();

    const handleSearch    = async (term) => {
        if (term) {
            const data = await Monument.fetchByName(term);
            console.log(data);
            setItems(data);
        } else setItems(null);
    };
    const handleItemClick =       (item)         => {
        setSelectedItem(item);
    };

    return (
        <>
            <div className="home-header">
                <Link to="/monuments" className="logo-container">
                    <img src={logo}      alt="logo"      className="logo" />
                    <img src={logo_text} alt="logo-text" className="logo" />
                </Link>
                <div className="actions">
                    <Link to="/login"  > Se connecter </Link>
                    <Link to="/regiser"> S'inscrire   </Link>
                </div>
            </div>
            <main>
                <div id="main-top">
                    <div className="search-container">
                        <strong> Découvrez les monuments de votre région </strong>
                        <SearchBar onSearch={handleSearch} placeholder="Rechercher un lieu"/>
                        {items && (
                            <div className="results-container">
                                <ul>
                                    {items.map((item, index) => (
                                        <li key={index} onClick={() => handleItemClick(item)}>
                                            <p>{item.name}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                    <img
                        src={monument1}
                        alt="bastille"
                        className="bastille"
                    />
                </div>
            </main>
        </>
    )
}

export default Home;