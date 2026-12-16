// Утилита для автоматического создания конфигурации медиафайлов
// Эта функция поможет собрать все изображения из проекта

// ВАЖНО: URL должны совпадать с теми, что запрашивают компоненты.
// Файлы из public указываем как '/img/...', файлы из src/assets - через import,
// иначе браузер скачает одну и ту же картинку дважды.
import heroLogo from '../assets/img/Hero/logo.svg';
import heroBackground from '../assets/img/Hero/background.webp';
import conceptionMain from '../assets/img/Conception/main-image.webp';
import conceptionCircle from '../assets/img/Conception/telegram-cloud-document.webp';

export const generateMediaConfig = () => {
  // Карусель изображения по слайдам
  const carouselImages = {
    slide1: [
      '/img/UniqueSellingPropositionsGrid5/slide1/sports.webp',
      '/img/UniqueSellingPropositionsGrid5/slide1/kids_room.webp',
      '/img/UniqueSellingPropositionsGrid5/slide1/eagle_view.webp',
      '/img/UniqueSellingPropositionsGrid5/slide1/front_view.webp',
      '/img/UniqueSellingPropositionsGrid5/slide1/bbq.webp'
    ],
    slide2: [
      '/img/UniqueSellingPropositionsGrid5/slide2/coffe_table.webp',
      '/img/UniqueSellingPropositionsGrid5/slide2/enter.webp',
      '/img/UniqueSellingPropositionsGrid5/slide2/hall.webp',
      '/img/UniqueSellingPropositionsGrid5/slide2/komnata.webp',
      '/img/UniqueSellingPropositionsGrid5/slide2/lift.webp'
    ],
    slide3: [
      '/img/UniqueSellingPropositionsGrid5/slide3/2b-garage.webp',
      '/img/UniqueSellingPropositionsGrid5/slide3/electro_zaryad.webp',
      '/img/UniqueSellingPropositionsGrid5/slide3/parking_big.webp',
      '/img/UniqueSellingPropositionsGrid5/slide3/usiliteli.webp'
    ],
    slide4: [
      '/img/UniqueSellingPropositionsGrid5/slide4/camera.webp',
      '/img/UniqueSellingPropositionsGrid5/slide4/phone_lok.webp',
      '/img/UniqueSellingPropositionsGrid5/slide4/pojar.webp',
      '/img/UniqueSellingPropositionsGrid5/slide4/solar_pannel.webp'
    ],
    slide5: [
      '/img/UniqueSellingPropositionsGrid5/slide5/bicycle.webp',
      '/img/UniqueSellingPropositionsGrid5/slide5/boiler.webp',
      '/img/UniqueSellingPropositionsGrid5/slide5/electro_lock.webp',
      '/img/UniqueSellingPropositionsGrid5/slide5/window.webp'
    ]
  };

  // Планировки квартир - ВСЕ файлы из ApartmentLayouts
  const apartmentImages = [
    '/img/ApartmentLayouts/1k-1.webp',
    '/img/ApartmentLayouts/1k-2.webp',
    '/img/ApartmentLayouts/2k-1.webp',
    '/img/ApartmentLayouts/2k-2.webp',
    '/img/ApartmentLayouts/3k-1.webp',
    '/img/ApartmentLayouts/3k-2.webp',
    '/img/ApartmentLayouts/4k-1.webp',
    '/img/ApartmentLayouts/4k-2.webp',
    '/img/ApartmentLayouts/all.webp'
  ];

  // Места вокруг - ВСЕ файлы из всех подпапок PlacesAround
  const placesImages = [
    // Shopping Centers
    '/img/PlacesAround/ShoppingCenters/ТРЦ 2.webp',
    '/img/PlacesAround/ShoppingCenters/ТРЦ 3.webp',
    '/img/PlacesAround/ShoppingCenters/ТРЦ 4.webp',
    
    // Markets
    '/img/PlacesAround/Markets/fruits.webp',
    '/img/PlacesAround/Markets/man.webp',
    '/img/PlacesAround/Markets/nuts.webp',
    
    // Parks
    '/img/PlacesAround/Parks/pink.webp',
    '/img/PlacesAround/Parks/Парки 1.webp',
    '/img/PlacesAround/Parks/парки 2.webp',
    
    // Schools
    '/img/PlacesAround/Schools/школы 1.webp',
    '/img/PlacesAround/Schools/школы 3.webp',
    '/img/PlacesAround/Schools/школы 4.webp',
    
    // Entertainment
    '/img/PlacesAround/Entertainment/досуг 2.webp',
    '/img/PlacesAround/Entertainment/досуг 3.webp',
    '/img/PlacesAround/Entertainment/досуг 4.webp'
  ];

  // Локация
  const locationImages = [
    '/img/Location/ladder.svg',
    '/img/Location/map.webp',
    '/img/Location/metro.svg'
  ];

  return {
    // Сразу грузим только самые критические файлы
    critical: {
      priority: true,
      urls: [
        heroLogo,
        heroBackground,
        conceptionMain,
        conceptionCircle
      ]
    },

    // Изображения карусели (все слайды)
    carousel: {
      priority: false,
      urls: [
        // Весь первый слайд (загрузится параллельно с критическими)
        ...carouselImages.slide1,
        // Остальные слайды (загрузятся в фоне)
        ...carouselImages.slide2,
        ...carouselImages.slide3,
        ...carouselImages.slide4,
        ...carouselImages.slide5
      ]
    },

    // Планировки квартир
    apartments: {
      priority: false,
      urls: apartmentImages
    },

    // Места вокруг
    places: {
      priority: false,
      urls: placesImages
    },

    // Локация
    location: {
      priority: false,
      urls: locationImages
    }
  };
};

export default generateMediaConfig;
