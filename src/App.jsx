import './App.css'
import Balatro from './Balatro.jsx';
import GlassSurface from './GlassSurface.jsx'
import MetaBalls from './MetaBalls.jsx';

const images = [
  '/assets/img1.png',
  '/assets/img2.png',
  '/assets/img3.jpg',
  '/assets/img4.png',
  '/assets/img5.png',
  '/assets/img6.png',
  '/assets/img7.png',
  '/assets/img8.png',
  '/assets/img9.png',
  '/assets/img10.png',
  '/assets/img11.png',
  '/assets/img12.jpg',
  '/assets/img13.png',
  '/assets/img14.png',
  '/assets/img15.png',
  '/assets/img16.jpg',
  '/assets/img17.jpg',
  '/assets/img18.png',
  '/assets/img19.png',
  '/assets/img20.jpg',
  '/assets/img21.png',
  '/assets/img22.png',
  '/assets/img23.png',
  '/assets/img24.png',
  '/assets/img25.png',
  '/assets/img26.png',
  '/assets/img27.png',
  '/assets/img28.png',
  '/assets/img29.png',
  '/assets/img30.jpg',
  '/assets/img31.png',
  '/assets/img32.png',
  '/assets/img33.png',
  '/assets/img34.png',
  '/assets/img35.png',
  '/assets/img36.jpg',
  '/assets/img37.png',
  '/assets/img38.png',
  '/assets/img39.png',
  '/assets/img40.png',
  '/assets/img41.png',
  '/assets/img42.jfif',
  '/assets/img43.jfif',
  '/assets/img34.jfif',




]

export default function App() {
  return (
    <>
      {/* 🔮 환상 유리 배경 */}
      
<MetaBalls
  color="#ffffff"
  cursorBallColor="#ffffff"
  cursorBallSize={2}
  ballCount={15}
  animationSize={30}
  enableMouseInteraction={true}
  enableTransparency={true}
  hoverSmoothness={0.05}
  clumpFactor={1}
  speed={0.3}
/>     
<GlassSurface 
  width={300} 
  height={200}
  borderRadius={24}
  className="my-custom-class"
>
  <h2>reanimare</h2>
</GlassSurface>

ㅤㅤDD 드림백업용
<GlassSurface
  displace={15}
  distortionScale={-150}
  redOffset={5}
  greenOffset={15}
  blueOffset={25}
  brightness={60}
  opacity={0.8}
  mixBlendMode="screen"
>
  <span>paraphia</span>
</GlassSurface>
      {/* 👓 픽셀 필터 */}
      <div className="app z-10 relative">
        <Balatro
          isRotate={false}
          mouseInteraction={true}
          pixelFilter={700}
        />

        {/* 🖼️ 이미지 갤러리 */}
        <div className="masonry">
          {images.map((url, i) => (
            <img key={i} src={url} alt={`img-${i}`} className="masonry-img" />
          ))}
        </div>
      </div>
    </>
  )
}
