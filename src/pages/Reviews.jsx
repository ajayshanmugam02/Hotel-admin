import React from "react";
import { Star, MessageSquare } from "lucide-react";

export default function Reviews() {
  const reviews = [
    { name: "Priya Mehta", rating: 5, date: "2 hours ago", comment: "Best Butter Chicken in town! The staff was extremely polite and the new digital kitchen monitor made sure the food arrived hot. Will definitely visit again!" },
    { name: "Vikram Sethi", rating: 4, date: "1 day ago", comment: "Great Paneer Tikka. Service was a bit slow during Sunday peak hours, but the overall food quality was top notch." },
    { name: "Rohan Singh", rating: 5, date: "2 days ago", comment: "Love the Bandra flagship ambiance. The digital self-checkout was smooth and the food was delicious." },
    { name: "Aditya Roy", rating: 3, date: "3 days ago", comment: "Biryani taste was average, could be improved. The drinks menu is nice." },
  ];

  const renderStars = (count) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={15} fill={i < count ? "var(--yellow)" : "none"} stroke={i < count ? "var(--yellow)" : "var(--border)"} />
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Overview stats */}
      <div className="grid grid-3">
        <div className="card kpi">
          <div className="kpi-label">Average Rating</div>
          <div className="kpi-value" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            4.6 <span style={{ display: 'inline-flex', gap: 2 }}>{renderStars(5)}</span>
          </div>
          <div className="kpi-foot">Out of 124 ratings</div>
        </div>

        <div className="card kpi">
          <div className="kpi-label">Positive Feedback</div>
          <div className="kpi-value">92%</div>
          <div className="kpi-foot">4 and 5 star reviews</div>
        </div>

        <div className="card kpi">
          <div className="kpi-label">Response Rate</div>
          <div className="kpi-value">100%</div>
          <div className="kpi-foot">Avg response: 18 min</div>
        </div>
      </div>

      {/* Review List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {reviews.map((r, idx) => (
          <div className="card" key={idx}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div className="avatar" style={{ width: 42, height: 42, background: 'var(--accent)', fontSize: 14 }}>
                {r.name.split(' ').map(w => w[0]).join('').toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{r.name}</div>
                  <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                    <span style={{ display: 'flex', gap: 2, marginRight: 8 }}>{renderStars(r.rating)}</span>
                    <span style={{ color: 'var(--muted)', fontSize: 11 }}>{r.date}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text)', fontSize: 13.5, lineHeight: 1.5, margin: 0 }}>
                  {r.comment}
                </p>
                <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="btn btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <MessageSquare size={12} /> Reply to review
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
