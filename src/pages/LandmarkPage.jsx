import { useParams, useNavigate } from 'react-router-dom';
import landmarksData from '../data/landmarks.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCreative } from 'swiper/modules';

import Slider from './Slider';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-creative';

function LandmarkPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const landmark = landmarksData.find(l => l.id === id);
    if (!landmark) return null;
    const images = [landmark.image_old, landmark.image_new];

    return (
        <div style={{
            width: '100%',
            minHeight: '100vh',
            margin: 0,
            padding: '40px 0',
            overflowY: 'auto',
            boxSizing: 'border-box',
            backgroundImage: `
                radial-gradient(at 10% 10%, hsla(35, 30%, 85%, 1) 0px, transparent 50%),
                radial-gradient(at 90% 15%, hsla(35, 25%, 80%, 1) 0px, transparent 50%),
                radial-gradient(at 20% 80%, hsla(40, 40%, 85%, 1) 0px, transparent 50%),
                radial-gradient(at 85% 85%, hsla(30, 20%, 75%, 1) 0px, transparent 50%)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: '20px',
            position: 'relative'
        }}>

            <button
                onClick={() => navigate('/map')}
                style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    zIndex: 10,
                    padding: '10px 18px',
                    backgroundColor: '#333333',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50%',
                    cursor: 'pointer',
                    fontSize: '22px',
                    backdropFilter: 'blur(5px)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
            >
                ❮
            </button>

            <h1 style={{
                margin: 0,
                fontFamily: 'sans-serif',
                fontSize: '24px',
                color: '#333333',
                fontWeight: 'bold',
                letterSpacing: '1px',
                textTransform: 'uppercase'
            }}>
                {landmark.name}
            </h1>

            <div style={{
                backgroundColor: '#555555',
                padding: '6px',
                borderRadius: '2px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                width: '65%',
                height: '450px', 
                border: '1px solid #000000',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex' 
            }}>

                {/*
                <Swiper
                modules={[Navigation, Pagination, EffectCreative]}
                navigation
                pagination={{ clickable: true }}
                grabCursor={true}
                effect={'creative'}
                creativeEffect={{
                prev: {
                shadow: true,
                translate: [0, 0, -400],
                },
                next: {
                translate: ['100%', 0, 0],
                },
                }}
                speed={800}
                style={{
                "--swiper-navigation-color": "#fff",
                "--swiper-pagination-color": "#fff",
                width: '100%'
                }}
                >
                {images.map((imgUrl, index) => (
                <SwiperSlide key={index}>
                <img
                src={imgUrl}
                alt={`${landmark.name} ${index}`}
                style={{
                width: '100%',
                height: '450px',
                objectFit: 'cover',
                display: 'block',
                borderRadius: '2px'
                }}
                />
                </SwiperSlide>
                ))}
                </Swiper>
                */}

                <Slider
                    imageOld={landmark.image_old}
                    imageNew={landmark.image_new}
                    altText={landmark.name}
                />

            </div>

            <div style={{
                maxWidth: '60%',
                textAlign: 'center',
                paddingBottom: '40px'
            }}>
                <p style={{
                    margin: 0,
                    fontFamily: 'serif',
                    fontSize: '17px',
                    lineHeight: '1.7',
                    color: '#444444',
                    fontStyle: 'italic'
                }}>
                    {landmark.description}
                </p>
            </div>
        </div>
    );
}

export default LandmarkPage;