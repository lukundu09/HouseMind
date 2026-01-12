document
  .getElementById("investForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      bed: parseInt(form.bed.value),
      bath: parseInt(form.bath.value),
      acre_lot: parseFloat(form.acre_lot.value),
      city: form.city.value,
      state: form.state.value,
      zip_code: parseInt(form.zip_code.value),
      house_size: parseFloat(form.house_size.value),
    };
    // Store extra details for insights page
    localStorage.setItem("insightBed", data.bed);
    localStorage.setItem("insightBath", data.bath);
    localStorage.setItem("insightLocation", `${data.city}, ${data.state}`);
    localStorage.setItem("insightPrice", ""); // will be set by API result
    localStorage.setItem("insightHouseSize", data.house_size);
    localStorage.setItem("insightAcreLot", data.acre_lot);
    try {
      const response = await fetch("http://192.168.137.1:8000/invest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error("Prediction failed");
      }
      const result = await response.json();
      // Store result in localStorage and redirect to insights page
      localStorage.setItem("investmentResult", JSON.stringify(result));
      window.location.href = "investment_insights.html";
    } catch (error) {
      document.getElementById("result").textContent = "Error: " + error.message;
    }
  });
