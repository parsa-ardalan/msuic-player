'use client'

// Import Swiper and modules
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

// optional modules (e.g., navigation, pagination, etc.)
import 'swiper/css/navigation';
import 'swiper/css/pagination';


export default function PopularList() {

    return (
        <div className="w-full h-auto">

            <div className='w-full h-20 flex items-center text-xl'>
                <h1> Popular tracks</h1>
            </div>

            <div className='w-full h-56'>

                <Swiper
                    spaceBetween={30}
                    slidesPerView={2}
                    className='h-full'
                >
                    <SwiperSlide>
                        <div className='h-full w-full bg-stone-200 shadow rounded-xl'> </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='h-full w-full bg-stone-200 shadow rounded-xl'> </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className='h-full w-full bg-stone-200 shadow rounded-xl'> </div>
                    </SwiperSlide>

                </Swiper>

            </div>

        </div>
    )
}