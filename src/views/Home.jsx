import React, { useEffect, useState } from 'react';
import AnimatedImage from "../components/AnimatedImage";
import monument1 from '../assets/monument1.jpg';
import monument2 from '../assets/monument2.jpg';
import monument3 from '../assets/monument3.jpg';
import {FaSearch} from "react-icons/fa";
import Monument from "../models/Monument";
import {Link, useNavigate} from "react-router-dom";
import Login from "../components/Login";
import MonumentDetail from "../models/MonumentDetail";
import MonumentDetails from "./MonumentDetails";
import MonumentCard from "../components/MonumentCard";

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
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);
    const [items, setItems] = useState([]);
    const navigate = useNavigate();
    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setItems(await Monument.fetchAll());
            } catch (err) { console.error('Erreur de récupération des données:', err) }
        }
        fetchData();
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const wwidth  = window.innerWidth;
            const wheight = window.innerHeight;

            setImages([
                {
                    src  : monument1,
                    start: {x: -200, y: 300},
                    end  : {x: -170, y: 290}
                },
                {
                    src  : monument2,
                    start: {x: wwidth / 2 - 200, y: wheight - 300},
                    end  : {x: wwidth / 2 - 200, y: wheight - 340}
                },
                {
                    src  : monument3,
                    start: {x: wwidth - 300, y: 100},
                    end  : {x: wwidth - 340, y: 120}
                },
            ]);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const handleSearch = (term) => {
        setSearchTerm(term);
    };

    items.forEach((item) => {
        console.log('Item:', item);
    })

    const filteredItems = items.filter((item) =>
        item.name                  .toLowerCase().includes(searchTerm.toLowerCase()) // ||
        // item.commune               .toLowerCase().includes(searchTerm.toLowerCase()) ||
        // item.type                  .toLowerCase().includes(searchTerm.toLowerCase()) ||
        // item.adresse               .toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleItemClick = (item) => {
        setSelectedItem(item);
    };

    return (
        <>
            {!selectedItem && (
                <>
                    <main>
                        <div id="search-container">
                            <SearchBar onSearch={handleSearch} placeholder="Rechercher un lieu"/>
                            {searchTerm && (
                                <ul>
                                    {filteredItems.map((item, index) => (
                                        <li key={index} onClick={() => handleItemClick(item)}>
                                            <p>{item.name}</p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <ul id="connect-section">
                            <Link to="/login"   > Se connecter </Link>
                            <Link to="/register"> S'enregister </Link>
                        </ul>
                    </main>
                    <div id="images-container">
                    {images.map((item, index) => (
                        <AnimatedImage
                            key={index}
                            src={item.src}
                            start={item.start}
                            end={item.end}
                        />
                    ))}
                    </div>
                </>
            )}
            {selectedItem && (
                <div id="monument-card-container">
                    <MonumentDetails monument={selectedItem} onBack={() => navigate(`/monum`)} />
                </div>
            )}
        </>
    );
}

export default Home;