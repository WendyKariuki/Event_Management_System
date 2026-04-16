import React, { useState, useEffect } from 'react';
// import { Bar, Pie } from 'react-chartjs-2';

function Analytics({ event_id }) {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const server_url = 'http://localhost:5000'; 

  useEffect(() => {
    console.log("Event ID:", event_id)
    const fetchAnalyticsData = async () => {
      try {
        const response = await fetch(`${server_url}/analytics/event/${event_id}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        setAnalyticsData(result);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalyticsData();
  }, [event_id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const ageData = {
    labels: analyticsData.age_distribution ? analyticsData.age_distribution.map(item => item.age) : [],
    datasets: [{
      label: 'Age Distribution',
      data: analyticsData.age_distribution ? analyticsData.age_distribution.map(item => item.count) : [],
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 1,
    }]
  };

  const genderData = {
    labels: analyticsData.gender_distribution ? analyticsData.gender_distribution.map(item => item.gender) : [],
    datasets: [{
      label: 'Gender Distribution',
      data: analyticsData.gender_distribution ? analyticsData.gender_distribution.map(item => item.count) : [],
      backgroundColor: ['rgba(255, 99, 132, 0.2)', 'rgba(54, 162, 235, 0.2)'],
      borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)'],
      borderWidth: 1,
    }]
  };

  return (
    <div>
      <h1>Event Analytics</h1>
      <div>
        <h2>Ticket Sales</h2>
        <p>Total Sales: ${analyticsData.total_sales}</p>
        <p>Total Attendees: {analyticsData.attendee_count}</p>
      </div>
      <div>
        <h2>Attendee Demographics</h2>
        <Bar data={ageData} />
        <Pie data={genderData} />
      </div>
    </div>
  );
}

export default Analytics;
