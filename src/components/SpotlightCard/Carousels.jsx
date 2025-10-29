import carouselData from "@/common/carouseldata";
import Onecarousel from "./Onecarousel";

export default function Carousels(){
    return(
        <div className="absolute flex flex-col overflow-auto  w-[95%]  top-[90%] 0 gap-10 left-10  ">
            <Onecarousel title={'Thrilling movies for you'} items={carouselData[0]} />
            <Onecarousel title={'Action movies for you'} items={carouselData[1]} />
            <Onecarousel title={'Comedy movies for you'} items={carouselData[2]} />
            <Onecarousel title={'Thrilling movies for you'} items={carouselData[0]} />
            <Onecarousel title={'Action movies for you'} items={carouselData[1]} />
            <Onecarousel title={'Comedy movies for you'} items={carouselData[2]} />
        </div>
    )
}
