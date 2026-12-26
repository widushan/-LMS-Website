import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {

  const { currency, calculateRating } = useContext(AppContext);

  const rating = calculateRating(course);
  const reviewCount = course.courseRatings?.length || 0;
  const hasDiscount = Number(course.discount) > 0;
  const finalPrice = course.coursePrice - (course.discount * course.coursePrice) / 100;

  const formatPrice = (amount) =>
    Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    });

  const educatorName = course.educator?.name || 'EduLanka';
  const educatorAvatar = course.educator?.imageUrl;

  return (
    <Link
      to={'/course/' + course._id}
      onClick={() => scrollTo(0, 0)}
      className='group flex flex-col h-full bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 hover:-translate-y-1 transition-all duration-300'
    >
      {/* Thumbnail */}
      <div className='relative aspect-video w-full overflow-hidden bg-slate-100'>
        <img
          className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
          src={course.courseThumbnail}
          alt={course.courseTitle}
        />

        {hasDiscount && (
          <span className='absolute top-3 right-3 bg-blue-600/95 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm'>
            {course.discount}% OFF
          </span>
        )}
      </div>

      {/* Content */}
      <div className='flex flex-col flex-1 p-4 text-left'>
        <h3 className='text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug min-h-[2.75rem]'>
          {course.courseTitle}
        </h3>

        {/* Educator */}
        <div className='flex items-center gap-2 mt-2'>
          {educatorAvatar ? (
            <img
              src={educatorAvatar}
              alt={educatorName}
              className='w-5 h-5 rounded-full object-cover border border-gray-200'
            />
          ) : (
            <span className='w-5 h-5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-semibold flex items-center justify-center'>
              {educatorName.charAt(0).toUpperCase()}
            </span>
          )}
          <p className='text-xs text-gray-500 truncate'>{educatorName}</p>
        </div>

        {/* Rating */}
        <div className='flex items-center gap-1.5 mt-3 mb-4'>
          {reviewCount > 0 ? (
            <>
              <span className='text-xs font-semibold text-amber-600'>{rating.toFixed(1)}</span>
              <div className='flex items-center gap-0.5'>
                {[...Array(5)].map((_, i) => (
                  <img
                    key={i}
                    src={i < Math.floor(rating) ? assets.star : assets.star_blank}
                    alt=''
                    className='w-3.5 h-3.5'
                  />
                ))}
              </div>
              <span className='text-xs text-gray-400'>({reviewCount})</span>
            </>
          ) : (
            <div className='flex items-center gap-1.5'>
              <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-50 text-sky-700 border border-sky-200/70'>
                New
              </span>
              <div className='flex items-center gap-0.5 opacity-60'>
                {[...Array(5)].map((_, i) => (
                  <img key={i} src={assets.star_blank} alt='' className='w-3 h-3' />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer: Price & CTA */}
        <div className='mt-auto pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2'>
          <div className='flex items-baseline gap-1.5 flex-wrap'>
            {finalPrice <= 0 ? (
              <span className='text-lg font-bold text-emerald-600'>Free</span>
            ) : (
              <>
                <span className='text-lg font-bold text-gray-900'>
                  {currency} {formatPrice(finalPrice)}
                </span>
                {hasDiscount && (
                  <span className='text-xs text-gray-400 line-through'>
                    {currency} {formatPrice(course.coursePrice)}
                  </span>
                )}
              </>
            )}
          </div>

          <span className='text-xs font-medium text-blue-600 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white px-3 py-1.5 rounded-full transition-colors shrink-0'>
            Explore →
          </span>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
