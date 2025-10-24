import Image from 'next/image';
import SpotlightCard from './SpotlightCard';

export default function Onecarousel ({title ,items}){

    return (
    <div className='flex flex-col overflow-auto  h-[150] bg-transparent gap-5 '>
        <div className='w-full h-[10%] mb-4'>
            <p className="font-bold leading-snug tracking-tight bg-gradient-to-tr from-slate-800 to-slate-500 bg-clip-text text-transparent mx-auto w-full text-2xl lg:max-w-3xl  text-white lg:text-2xl  ">
                {title}
            </p>

        </div>
        <div className='flex h-full w-full overflow-hidden gap-4 mt-10'>

        

        {items.map( (item,index) => {

            return(<SpotlightCard key={index} className="custom-spotlight-card  " spotlightColor="rgba(0, 229, 255, 0.2)">
                <div className='absolute inset-0 '>
                    <img 
                        src={item.imgUrl}
                    />
                </div>


            </SpotlightCard>)
        })}
        </div>

    </div>
    


    )

}