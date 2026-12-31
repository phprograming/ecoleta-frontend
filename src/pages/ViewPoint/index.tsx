import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { FiArrowLeft } from 'react-icons/fi';
import { MapContainer, TileLayer } from 'react-leaflet';

import './styles.css';

import logo from '../../assets/logo.svg';

const ViewPoint = () => {
    
    const [initialPosition, setInitialPosition] = useState<[number, number]>([0, 0]);

    useEffect(() => {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;

            setInitialPosition([latitude, longitude]);
        })
    }, []);

    return (
        <div id="page-create-point">
            <header>
                <img src={ logo } alt="Ecoleta" />
            
            <Link to="/">
                <FiArrowLeft />
                Voltar para home
            </Link>
            </header>

            <form>
                <h1>Pontos de coleta cadastrados</h1>

                <fieldset>

                    { initialPosition[0] !== 0 && (
                        <MapContainer center={initialPosition} zoom={18}>
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                        </MapContainer>
                    )}
                </fieldset>

                <fieldset>
                    <legend>
                        <h2>Ítens de coleta</h2>
                        <span>Selecione um ou mais ítens abaixo</span>
                    </legend>
                    

                </fieldset>

                
            </form>
        </div>
    );
}

export default ViewPoint;