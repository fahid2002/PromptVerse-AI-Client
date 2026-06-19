'use client';
import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import axiosInstance from '@/libs/api';
import useAuth from '@/libs/useAuth';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

export default function MyReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.email) return;
    axiosInstance.get(`/reviews/user/${user.email}`).then((r) => setReviews(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  return (
    <DashboardLayout>
      <h1 className="font-display text-3xl font-black mb-8">My Reviews</h1>
      {loading ? <LoadingSpinner /> : reviews.length === 0 ? (
        <p className="muted text-center py-20 font-display text-lg font-black">No reviews yet</p>
      ) : (
        <div className="hard-card rounded-[2rem] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-ink">
                <tr>
                  {['Prompt', 'Rating', 'Comment', 'Date'].map((h) => (
                    <th key={h} className="p-4 text-left font-black text-xs uppercase tracking-wide muted">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {reviews.map((r) => (
                  <tr key={r._id} className="table-row">
                    <td className="p-4 font-bold max-w-[160px] truncate">{r.promptTitle}</td>
                    <td className="p-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={13} className={i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />
                        ))}
                      </div>
                    </td>
                    <td className="p-4 muted max-w-[200px] truncate">{r.comment}</td>
                    <td className="p-4 muted">{new Date(r.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
