export function buildSalaryMenu(salaryData) {
    return `
    <div class="salary-header">
      <span class="salary-title">Minimum</span>
      <span class="salary-value" id="salary-value-display">${salaryData.currencyPrefix}${salaryData.value}${salaryData.currencySuffix}</span>
    </div>
    <div class="salary-slider-container">
      <input type="range" id="salary-slider" min="${salaryData.min}" max="${salaryData.max}" step="${salaryData.step}" value="${salaryData.value}" class="salary-slider">
    </div>`;
}
