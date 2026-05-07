import { useState } from 'react';
import { Link } from 'react-router-dom';
import Map from '../components/Map';
import landmarks from '../data/landmarks.json';
import styles from '../styles/Map.module.css';
import { FaMapMarkedAlt, FaListUl } from 'react-icons/fa';

function MapPage() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div className={styles.pageContainer}>
      <div className={styles.contentArea}>
      <nav className={styles.topNavbar}>
      <h1 className={styles.navTitle}>
          {activeTab === 'map' ? 'Χαρτης' : 'Ιστορικα Σημεια'}
      </h1>
      </nav>
        
        <div className={styles.tabsContainer}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'map' ? styles.active : ''}`}
            onClick={() => setActiveTab('map')}
          >
            <FaMapMarkedAlt size={20} />
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'list' ? styles.active : ''}`}
            onClick={() => setActiveTab('list')}
          >
            <FaListUl size={20} />
          </button>
        </div>

        {activeTab === 'map' ? (
          <Map />
        ) : (
          <div className={styles.listView}>
            <div className={styles.listGrid}>
              {landmarks.map((landmark) => (
                <Link 
                  to={`/landmark/${landmark.id}`} 
                  key={landmark.id} 
                  className={styles.landmarkLink}
                >
                  <div className={styles.landmarkCard}>
                    <img 
                      src={landmark.image_new} 
                      alt={landmark.name} 
                      className={styles.cardImage} 
                    />
                    <div className={styles.cardInfo}>
                      <h3>{landmark.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;