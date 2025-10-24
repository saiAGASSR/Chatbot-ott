import Carousel from './Carousel'

export default function Banners () {

return(
<div  className='absolute h-[80%]  w-full top-[10%]  flex justify-center items-center max-h-screen  '>
  <Carousel
    baseWidth={1300}
    autoplay={true}
    autoplayDelay={3000}
    pauseOnHover={true}
    loop={true}
    round={false}
  />
</div>)
}