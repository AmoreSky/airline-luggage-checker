  function checkLuggageWeight() {
            const weight = document.getElementById('luggageWeight').value;
            if (weight < 20) {
                result.innerHTML = "Your luggage is underweight.";
            } else if( weight >= 20 && weight <= 30) {
                result.innerHTML = "Your luggage is allowed.";
            } else {
                result.innerHTML = "Your luggage is overweight.";
            }
        }