const taxSwitch = document.getElementById('taxSwitch');
const prices = document.querySelectorAll('.price')

taxSwitch.addEventListener("click", (e) => {
    prices.forEach(price => {
        const priceVal = Number(price.dataset.price)
        if(e.currentTarget.checked) {
            price.textContent = `₹ ${(priceVal + priceVal * 0.18).toLocaleString()} /night`;
        } else {
            price.textContent = `₹ ${(priceVal).toLocaleString()} /night`;
        }
    });
    
})