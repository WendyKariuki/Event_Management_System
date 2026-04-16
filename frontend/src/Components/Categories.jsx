import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHandHoldingHeart,
  faMusic,
  faFilm,
  faBook,
  faFlask,
  faBurger,
  faPalette,
  faVestPatches,
  faBicycle,
  faPersonSkating
} from '@fortawesome/free-solid-svg-icons';

const categories = [
  { path: '/concerts', icon: faMusic, label: 'Concerts' },
  { path: '/filmfestivals', icon: faFilm, label: 'Film Fests' },
  { path: '/literature', icon: faBook, label: 'Literature' },
  { path: '/sports', icon: faBicycle, label: 'Sports' },
  { path: '/dance', icon: faPersonSkating, label: 'Dance' },
  { path: '/scienceandtech', icon: faFlask, label: 'Science & Tech' },
  { path: '/charity', icon: faHandHoldingHeart, label: 'Charity' },
  { path: '/artexhibitions', icon: faPalette, label: 'Art' },
  { path: '/foodfestivals', icon: faBurger, label: 'Food Fests' },
  { path: '/fashionevents', icon: faVestPatches, label: 'Fashion Events' },
];

export default function Categories() {
  return (
    <section className="text-gray-700 body-font">
      <div className="container px-5 py-12 mx-auto">
        <div className="flex flex-wrap -m-4">
          {/* Render only up to 7 items */}
          {categories.slice(0, 7).map(({ path, icon, label }) => (
            <div key={path} className="p-4 flex-1 flex items-center justify-center min-w-0">
              <div className="flex flex-col items-center w-full max-w-[calc(100%/7)]">
                <div className="flex items-center justify-center w-16 h-16 border border-gray-500 rounded-full p-2 mb-2 transform transition duration-300 hover:scale-105">
                  <Link to={path}>
                    <FontAwesomeIcon icon={icon} size="2x" />
                  </Link>
                </div>
                <p className="text-sm leading-relaxed text-center">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
