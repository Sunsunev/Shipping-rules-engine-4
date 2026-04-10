function shippingRules() {
    let weight = Number(document.getElementById("weight").value);
    let isInternational = document.getElementById("isInternational").value === "true";
    let isUrgent = document.getElementById("isUrgent").value === "true";

    let extraCost = false;
    let shippingType = "standard";
    let extraPrice = 0;

    if (weight > 10) {
        let extraKg = weight - 10;
        extraCost = true;
        extraPrice = extraKg * 1;
    }

    if (isInternational) {
        shippingType = "international";
    }

    if (isUrgent) {
        shippingType = "priority";
    }

    document.getElementById("type").textContent = "Type: " + shippingType;
    document.getElementById("cost").textContent = "Extra cost: " + extraCost;
    document.getElementById("price").textContent = "Extra price: $" + extraPrice;
}