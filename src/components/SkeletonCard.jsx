const SkeletonCard = () => {
    return (
      <div className="card">
        <div className="card-content">
          <div className="skeleton" style={{ height: "18px", width: "60%" }} />
          <div className="skeleton" />
          <div className="skeleton" style={{ width: "40%" }} />
        </div>
      </div>
    );
  };
  
  export default SkeletonCard;
  