import dawnBloom from '../assets/galleryFlower/Image.png'
import solsticeStems from '../assets/galleryFlower/Image2.png'
import whisperGreens from '../assets/galleryFlower/image3.png'
import clarityPetals from '../assets/galleryFlower/Image4.png'
import riverStone from '../assets/galleryFlower/Image5.png'
import moonlitMeadow from '../assets/galleryFlower/Image6.png'
import emberLeaf from '../assets/galleryFlower/Image7.png'
import skylineBloom from '../assets/galleryFlower/Image8.png'
import stillWaters from '../assets/galleryFlower/Image9.png'

const localProductImages = {
    'image.png': dawnBloom,
    'image2.png': solsticeStems,
    'image3.png': whisperGreens,
    'image4.png': clarityPetals,
    'image5.png': riverStone,
    'image6.png': moonlitMeadow,
    'image7.png': emberLeaf,
    'image8.png': skylineBloom,
    'image9.png': stillWaters,
}

export function getProductImage(imageUrl) {
    if (typeof imageUrl !== 'string' || !imageUrl.trim()) return dawnBloom

    const normalizedUrl = imageUrl.trim().replaceAll('\\', '/')
    if (/^(https?:|data:|blob:|\/\/)/i.test(normalizedUrl)) return normalizedUrl

    const fileName = normalizedUrl.split(/[?#]/, 1)[0].split('/').pop().toLowerCase()
    return localProductImages[fileName] || normalizedUrl
}