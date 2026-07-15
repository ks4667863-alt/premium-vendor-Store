function selectPlan(planName) {
    localStorage.setItem("selectedPlan", planName);
    window.location.href = "order.html";
}