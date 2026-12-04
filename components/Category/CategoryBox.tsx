import Image from 'next/image'
import Link from 'next/link'
import { Categories } from '@/data/Categories'

interface CategoryBoxProps {
  slug?: string;
  customTitle?: string;
  customDesc?: string;
}

const CategoryBox = ({ slug, customTitle, customDesc }: CategoryBoxProps) => {
  const category = Categories.find((c) => c.slug === (slug || 'corrugated-boxes')) || Categories[0]

  return (
    // Removed the outer px-2 and complex hover shadows to match the clean image look
    <div className='relative group overflow-hidden w-full aspect-[4/3]'>
      <Link href={`/category/${category.slug}`} className='block w-full h-full'>
        {/* Image fills the container */}
        <Image
          src={category.image}
          alt={customTitle || category.name}
          width={500}
          height={375}
          className='w-full h-full object-cover group-hover:scale-105 transition-all duration-500 ease-in-out'
        />
      </Link>

      {/* White Overlay Label - Positioned exactly like the image */}
      <div className='absolute bottom-6 left-6 right-6 bg-background/95 py-3 px-4 text-center'>
        <Link href={`/category/${category.slug}`} className='text-base font-bold text-title leading-tight mb-1'>
          {customTitle || category.name}
        </Link>
        <p className='text-sm text-title/70'>
          {customDesc || category.description}
        </p>
      </div>
    </div>
  )
}

export default CategoryBox