import Banners from "./Banners"
import GooeyNav from "./GooeyNav/GooeyNav1"


export default function Navbar(){
  const items = [
  { label: "Home", href: "#" },
  { label: "Sports", href: "#" },
  { label: "Movies", href: "#" },
  { label: "Free", href: "#" },
  { label: "Webseries", href: "#" }
]
return (
  <>
    <GooeyNav
      items={items}
      particleCount={15}
      particleDistances={[90, 10]}
      particleR={100}
      initialActiveIndex={0}
      animationTime={600}
      timeVariance={300}
      colors={[1, 2, 3, 1, 2, 3, 1, 4]}
    />

  </>
)

  
}

