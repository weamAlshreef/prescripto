    import React, { useState, useContext } from 'react'
    import { AppContext } from '../../context/AppContext'
    import { toast } from 'react-toastify'

    const Reviews = ({ doctor }) => {
    
    const { token } = useContext(AppContext);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const [showForm, setShowForm] = useState(false);

    // Reviews sample data
    const [reviews, setReviews] = useState([
        {
        id: 1,
        userName: 'Ahmed Ali',
        rating: 5,
        comment: 'Excellent doctor, very professional and caring. Highly recommended!',
        date: '2024-01-15',
        avatar: '👨'
        },
        {
        id: 2,
        userName: 'Sara Mohamed',
        rating: 4,
        comment: 'Good experience, waiting time was reasonable.',
        date: '2024-01-10',
        avatar: '👩'
        },
        {
        id: 3,
        userName: 'John Smith',
        rating: 5,
        comment: 'Very knowledgeable and took time to explain everything clearly.',
        date: '2024-01-08',
        avatar: '👨‍💼'
        }
    ]);

    const handleSubmitReview = (e) => {
        e.preventDefault();
        
        if (!token) {
        toast.warning('Please login to add a review');
        return;
        }

        if (rating === 0) {
        toast.error('Please select a rating');
        return;
        }

        const newReview = {
        id: Date.now(),
        userName: 'Current User',
        rating,
        comment,
        date: new Date().toLocaleDateString(),
        avatar: '👤'
        };

        setReviews(prev => [newReview, ...prev]);
        setRating(0);
        setComment('');
        setShowForm(false);
        
        toast.success('Review added successfully!', {
        style: { backgroundColor: '#10b981', color: '#ffffff' }
        });
    };

    const renderStars = (rating) => {
        return [...Array(5)].map((_, index) => (
        <span key={index} className={index < rating ? 'text-yellow-400' : 'text-gray-300'}>
            ★
        </span>
        ));
    };

    // Calculate rating distribution
    const getRatingDistribution = () => {
        const dist = [0, 0, 0, 0, 0];
        reviews.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
            dist[review.rating - 1]++;
        }
        });
        return dist;
    };

    const ratingDist = getRatingDistribution();
    const totalReviews = reviews.length;

    return (
        <div className='mt-8'>
        <div className="flex items-center justify-between mb-6">
            <h2 className='text-2xl font-semibold text-gray-900'>
            Reviews & Ratings
            </h2>
            <button
            onClick={() => setShowForm(!showForm)}
            className='bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600 transition-all'
            >
            {showForm ? 'Cancel' : 'Write a Review'}
            </button>
        </div>

        {/* Average Rating */}
        <div className="bg-linear-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="text-center">
                <div className="text-5xl font-bold text-indigo-600">
                {doctor.rating || '4.5'}
                </div>
                <div className="text-yellow-400 text-2xl mt-2">
                {renderStars(Math.round(doctor.rating || 4.5))}
                </div>
                <p className='text-sm text-gray-600 mt-2'>
                {doctor.totalReviews || totalReviews} reviews
                </p>
            </div>
            <div className="flex-1 w-full">
                {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingDist[star - 1] || 0;
                const percentage = totalReviews > 0 ? (count / totalReviews * 100).toFixed(0) : 0;
                return (
                    <div key={star} className="flex items-center gap-2 mb-1">
                    <span className='text-sm w-8'>{star} ★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                        className="bg-yellow-400 h-2 rounded-full transition-all" 
                        style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                    <span className='text-sm text-gray-600 w-12'>
                        {percentage}%
                    </span>
                    </div>
                );
                })}
            </div>
            </div>
        </div>

        {/* Review Form */}
        {showForm && (
            <form onSubmit={handleSubmitReview} className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
            <h3 className='text-lg font-semibold mb-4'>Share your experience</h3>
            
            {/* Star Rating Input */}
            <div className="mb-4">
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                Your Rating
                </label>
                <div className="flex gap-2 text-3xl">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`transition-all ${
                        star <= rating ? 'text-yellow-400' : 'text-gray-300'
                    } hover:scale-110`}
                    >
                    ★
                    </button>
                ))}
                </div>
            </div>

            {/* Comment */}
            <div className="mb-4">
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                Your Review
                </label>
                <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows="4"
                className='w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent'
                placeholder='Share details of your experience...'
                required
                ></textarea>
            </div>

            <button
                type="submit"
                className='bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600 transition-all'
            >
                Submit Review
            </button>
            </form>
        )}

        {/* Reviews List */}
        <div className="space-y-4">
            {reviews.map((review) => (
            <div key={review.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                <div className="text-4xl">{review.avatar}</div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                    <div>
                        <h4 className='font-semibold text-gray-900'>{review.userName}</h4>
                        <div className="text-yellow-400 text-lg">
                        {renderStars(review.rating)}
                        </div>
                    </div>
                    <span className='text-sm text-gray-500'>{review.date}</span>
                    </div>
                    <p className='text-gray-600 leading-relaxed'>{review.comment}</p>
                </div>
                </div>
            </div>
            ))}
        </div>
        </div>
    )
    }

    export default Reviews