import React from "react";
import PropTypes from "prop-types";


function StatItem({ label, percentage }) {
  return (
    <li className="item">
      <span className="label">{label}</span>
      <span className="percentage">{percentage}%</span>
    </li>
  );
}

StatItem.propTypes = {
  label: PropTypes.string.isRequired,
  percentage: PropTypes.number.isRequired,
};

function Statistics({ title, stats }) {
  let titleElement = null;
  if (title) {
    titleElement = <h2 className="title">{title}</h2>;
  }

  return (
    <section className="statistics">
      {titleElement}
      <ul className="stat-list">
        {stats.map((item) => (
          <StatItem key={item.id} label={item.label} percentage={item.percentage} />
        ))}
      </ul>
    </section>
  );
}

Statistics.propTypes = {
  title: PropTypes.string,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      percentage: PropTypes.number.isRequired,
    })
  ).isRequired,
};

export default Statistics;
