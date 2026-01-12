const ResultSkeleton = () => {
    return (
      <div className="card-grid">
        {Array.from({ length: 4 }).map((_, i) => (
          <div className="card" key={i}>
            <div className="card-content">
              <div className="skeleton" style={{ height: 18, width: "60%" }} />
              <div className="skeleton" />
              <div className="skeleton" style={{ width: "40%" }} />
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  export default ResultSkeleton;
  