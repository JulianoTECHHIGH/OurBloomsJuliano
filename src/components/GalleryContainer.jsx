import c1 from "../assets/galServices/c1.png"
import c2 from "../assets/galServices/c2.png"
import c3 from "../assets/galServices/c3.png"
import ShopProducts from './ShopProducts.jsx'
import "../styles/Gallery.css"
import '../App.css'

function GalleryContainer() {
    return(
        <>
        <ShopProducts />
        <div className = "about">
            <h2 className = "caption1">SERVICES</h2>
            <div className = "galleryContainer">
                <h3 className = "heading1">FLORAL INSTALLATIONS</h3>
                <p className = "paragraph1">We create clean, contemporary designs that elevate any environment, from intimate gatherings to grand events.</p>
                <img src = {c1} alt = "flower arrangement" className = "gallery-img" />
                <hr className = "divider"></hr>

                <h3 className = "heading1">NATIVE PLANT ARRANGEMENTS</h3>
                <p className = "paragraph1">Our selection of locally sourced flora brings natural resilience and effortless elegance to your home.</p>
                <img src = {c2} alt = "flower arrangement" className = "gallery-img" />
                <hr className = "divider"></hr>

                <h3 className = "heading1">CUSTOM FLORAL CONCEPTS</h3>
                <p className = "paragraph1">Your vision, our blooms. We build arrangements that are both personal and exquisitely simple.</p>
                <img src = {c3} alt = "flower arrangement" className = "gallery-img" />
            </div>
        </div>
        </>
    )
}

export default GalleryContainer