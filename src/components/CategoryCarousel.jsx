import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import { Button } from './ui/button'

const category = [
    'Fullstack Developer',
    'Frontend Developer',
    'Backend Developer',
    'AI/ML Developer',
    'UI/UX Designer',
]

const CategoryCarousel = () => {
    return (
        <div>
            <Carousel className='w-full max-w-xl mx-auto my-20'>
                <CarouselContent className='flex gap-2'>
                    {
                        category.map((cat, index) => (
                            <CarouselItem key={index} className='md:basis-auto lg-basis-auto px-1'>
                                <Button variant='outline' className='rounded-full px-4'>{cat}</Button>
                            </CarouselItem>
                        ))
                    }

                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    )
}

export default CategoryCarousel