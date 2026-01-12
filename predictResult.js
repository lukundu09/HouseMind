// ========= PREDICTION FORM HANDLER =========
const form = document.getElementById("predictionForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // Convert numeric fields
    data.bed = parseInt(data.bed);
    data.bath = parseInt(data.bath);
    data.acre_lot = parseFloat(data.acre_lot);
    data.zip_code = parseInt(data.zip_code);
    data.house_size = parseFloat(data.house_size);

    const API_URL = "http://192.168.137.1:8000/predict"; // change when deploying

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (response.ok) {
        // Save prediction + inputs for result page
        localStorage.setItem(
          "predictionData",
          JSON.stringify({ ...data, predicted_price: result.Predicted_price })
        );
        window.location.href = "predictResult.html";
      } else {
        alert("Error: " + (result.detail || "Something went wrong"));
      }
    } catch (err) {
      alert("Network error: " + err.message);
    }
  });
}

// ========= RESULT PAGE HANDLER =========
if (window.location.pathname.includes("predictResult.html")) {
  const data = JSON.parse(localStorage.getItem("predictionData"));
  if (data) {
    document.getElementById("beds").innerText = data.bed;
    document.getElementById("baths").innerText = data.bath;
    document.getElementById("lot").innerText = data.acre_lot + " acres";
    document.getElementById("size").innerText = data.house_size + " sqft";
    document.getElementById("zip").innerText = data.zip_code;
    document.getElementById("location").innerText =
      data.city + ", " + data.state;
    document.getElementById("predictedPrice").innerText =
      "$" + data.predicted_price.toLocaleString();
  }

  // back button
  window.goBack = function () {
    window.location.href = "index.html";
  };
}
