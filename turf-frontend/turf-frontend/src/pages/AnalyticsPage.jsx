import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { getBookings } from "../services/bookingService";
import { getTurfs } from "../services/turfService";

function AnalyticsPage() {
  const [chartData, setChartData] = useState([]);
  const [totalBookings, setTotalBookings] = useState(0);
  const [topTurf, setTopTurf] = useState("-");

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const bookingResponse = await getBookings();
      const turfResponse = await getTurfs();

      const bookings = bookingResponse.data;
      const turfs = turfResponse.data;

      setTotalBookings(bookings.length);

      const bookingCountMap = {};

      bookings.forEach((booking) => {
        bookingCountMap[booking.turfId] =
          (bookingCountMap[booking.turfId] || 0) + 1;
      });

      const formattedData = turfs.map((turf) => ({
        turf: turf.name,
        bookings: bookingCountMap[turf.id] || 0,
      }));

      const highest = formattedData.reduce(
        (max, item) => (item.bookings > max.bookings ? item : max),
        { turf: "-", bookings: 0 }
      );

      setTopTurf(highest.turf);
      setChartData(formattedData);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={heroStyle}>
        <p style={eyebrowStyle}>Analytics</p>
        <h1 style={heroTitleStyle}>Turf Booking Insights</h1>
        <p style={heroTextStyle}>
          Track booking distribution across turfs and understand turf usage
          performance.
        </p>
      </div>

      <div style={summaryGridStyle}>
        <div style={summaryCardStyle}>
          <p style={summaryLabelStyle}>Total Bookings</p>
          <h2 style={summaryNumberStyle}>{totalBookings}</h2>
        </div>

        <div style={summaryCardStyle}>
          <p style={summaryLabelStyle}>Top Performing Turf</p>
          <h2 style={summaryTextStyle}>{topTurf}</h2>
        </div>

        <div style={summaryCardStyle}>
          <p style={summaryLabelStyle}>Tracked Turfs</p>
          <h2 style={summaryNumberStyle}>{chartData.length}</h2>
        </div>
      </div>

      <div style={chartCardStyle}>
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ marginBottom: "6px" }}>Bookings Per Turf</h2>
          <p style={{ color: "#64748b" }}>
            Number of bookings grouped by each registered turf.
          </p>
        </div>

        <div style={{ width: "100%", height: 420 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="turf" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="bookings" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

const pageStyle = {
  padding: "30px",
  background: "#f1f5f9",
  minHeight: "100vh",
};

const heroStyle = {
  background: "linear-gradient(135deg, #065f46, #0f172a)",
  color: "white",
  padding: "34px",
  borderRadius: "24px",
  marginBottom: "26px",
  boxShadow: "0 18px 35px rgba(15,23,42,0.25)",
};

const eyebrowStyle = {
  color: "#a7f3d0",
  fontWeight: "bold",
  letterSpacing: "1px",
  textTransform: "uppercase",
  fontSize: "13px",
};

const heroTitleStyle = {
  fontSize: "36px",
  margin: "10px 0",
};

const heroTextStyle = {
  color: "#d1fae5",
  maxWidth: "650px",
  lineHeight: "1.6",
};

const summaryGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "20px",
  marginBottom: "26px",
};

const summaryCardStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "20px",
  boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};

const summaryLabelStyle = {
  color: "#64748b",
  fontWeight: "600",
};

const summaryNumberStyle = {
  fontSize: "36px",
  margin: 0,
  color: "#0f172a",
};

const summaryTextStyle = {
  fontSize: "24px",
  margin: 0,
  color: "#0f172a",
};

const chartCardStyle = {
  background: "white",
  padding: "28px",
  borderRadius: "22px",
  boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
  border: "1px solid #e5e7eb",
};

export default AnalyticsPage;