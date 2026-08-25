import React from 'react';
import root from 'react-shadow';
// import 'bootstrap/dist/css/bootstrap.min.css'; // This will only apply inside this Shadow DOM
import  'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
const IsolatedBootstrapComponent = () => {
  return (
    <root.div>
      {/* Bootstrap styles will only apply to these elements */}
      <div className="container mt-4">
        <div className="alert alert-success" role="alert">
          This alert is styled by Bootstrap, isolated in a Shadow DOM!
        </div>
        <button className="btn btn-primary">Isolated Button</button>
      </div>
    </root.div>
  );
};

export default IsolatedBootstrapComponent;