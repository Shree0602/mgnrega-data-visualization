document.addEventListener("DOMContentLoaded", function () {
  const districtSelect = document.getElementById("districtSelect");
  const resultDiv = document.getElementById("result");

    // Load the CSV file
      fetch("mgnrega_data.csv")
      .then(response => response.text())
      .then(csvText => {
      const data = Papa.parse(csvText, { header: true }).data;

      // Extract all unique district names
      const districts = [...new Set(data.map(row => row.district_name))].filter(Boolean);

      // Populate dropdown
      districts.forEach(district => {
        const option = document.createElement("option");
        option.value = district;
        option.textContent = district;
        districtSelect.appendChild(option);
      });

      // Handle user selection
      districtSelect.addEventListener("change", () => {
        const selectedDistrict = districtSelect.value;
        const districtData = data.find(row => row.district_name === selectedDistrict);

        if (districtData) {
          resultDiv.innerHTML = `
            <h2>📍 ${districtData.district_name}</h2>
            <p><strong>📅 Financial Year : </strong> ${districtData.fin_year}</p>
            <p><strong>🗓️ Month : </strong> ${districtData.month}</p>
            <p><strong>💰 Approved Labour Budget : </strong> ${districtData.Approved_Labour_Budget}</p>
            <p><strong>👷 Active Workers : </strong> ${districtData.Total_No_of_Active_Workers}</p>
            <p><strong>💸 Average Wage Rate Day/Person : </strong> ${districtData.Average_Wage_rate_per_day_per_person || "N/A"}</p>
            <p><strong>✅ Work Completed : </strong> ${districtData.Number_of_Completed_Works}</p>
            <p><strong>🏗️ Ongoing Works : </strong> ${districtData.Number_of_Ongoing_Works}</p>
          `;
        } else {
          resultDiv.innerHTML = "<p>⚠️ No data found for this district.</p>";
        }
      });
    })
    .catch(error => {
      console.error("Error loading CSV:", error);
      resultDiv.textContent = "Failed to load data. Check console for details.";
    });
});
