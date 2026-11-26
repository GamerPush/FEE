import { Carousel } from "./Carousel";

const img1 = "https://i.pinimg.com/736x/87/c0/89/87c089b27bfb29b3082800970a6c0e1c.jpg";
const img2 = "https://i.pinimg.com/736x/ac/f6/86/acf686325f302682391206af0686ef53.jpg";
const img3 = "https://i.pinimg.com/1200x/48/08/05/4808055ec1e20acfc2a6ab538c893600.jpg";
const img4 = "https://i.pinimg.com/736x/f8/20/7d/f8207dca20eac519be755ae62410fe9b.jpg";

const imageUrls = [img1,img2,img3,img4];

const App = () => {
    return(
        <div className="hf bg72 fyc">
            <h3>Image Carousel with Swiper library</h3>
            <div className="fyc bg71 p3 br2 mt2">
              {
                <div>
                  <Carousel images={imageUrls}/>
                </div>
              }


            </div>
        </div>
    );
};

export default App;

