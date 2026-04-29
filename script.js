function filterFeatures() {
    let input = document.getElementById('featureSearch').value.toLowerCase();
    let items = document.getElementsByClassName('feature-item');

    for (let i = 0; i < items.length; i++) {
        let name = items[i].getAttribute('data-name');
        if (name.includes(input)) {
            items[i].style.display = "block";
        } else {
            items[i].style.display = "none";
        }
    }
}

// Add event listener for the "Enter" key on the math input
document.getElementById('mathInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        alert("Processing: " + this.value);
        this.value = ""; // Clear input after "solving"
    }
});