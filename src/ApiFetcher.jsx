import React, { useState } from "react";

function ApiFetcher() {
  const [data, setData] = useState(null);

  function fetchData() {
    fetch("https://api.github.com/users/TEA-21")
      .then(response => response.json())
      .then(json => {
        setData(json);
      })
      .catch(error => {
        console.log("Error:", error);
      });
  }

  return (
    <div>
      <h1>API Fetcher</h1>
      <button onClick={fetchData}>Fetch Data</button>
      <pre>{data ? JSON.stringify(data, null, 2) : "No data yet"}</pre>
    </div>
  );
}

export default ApiFetcher;