
const searchInput = document.getElementById("searchitems");
const searchButton = document.getElementById("searchhotels");
const hotels = document.getElementById("hotel");

// Search function

async function restaurant() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        hotels.innerHTML =
            `<div class="message">Please enter a meal name!</div>`;
        return;
    }

    // Loading message

    hotels.innerHTML =
        `<div class="message">Loading meals...</div>`;

    // API URL

    const apiurl =
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchValue)}`;

    try {

        // Fetch API

        const response = await fetch(apiurl);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        // Convert response into JSON

        const data = await response.json();

        // Check meals

        if (!data.meals) {
            hotels.innerHTML =
                `<div class="message">No meals found!</div>`;
            return;
        }

        // Display meals

        hotels.innerHTML = data.meals.map(meal => {

            return `

                <div class="meal-card">

                    <img src="${meal.strMealThumb}"
                         alt="${meal.strMeal}">

                    <h3>${meal.strMeal}</h3>

                    <p>
                        <b>Category:</b>
                        ${meal.strCategory || "N/A"}
                    </p>

                    <p>
                        <b>Area:</b>
                        ${meal.strArea || "N/A"}
                    </p>

                    <button onclick="showRecipe('${meal.idMeal}')">
                        View Recipe
                    </button>

                </div>

            `;

        }).join("");

    }

    catch (error) {

        hotels.innerHTML =
            `<div class="message">
                Error: ${error.message}
            </div>`;

        console.error(error);

    }

}


// View recipe function

async function showRecipe(id) {

    hotels.innerHTML =
        `<div class="message">Loading recipe...</div>`;

    try {

        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(id)}`
        );

        if (!response.ok) {
            throw new Error("Unable to load recipe");
        }

        const data = await response.json();

        const meal = data.meals?.[0];

        if (!meal) {
            throw new Error("Recipe not found");
        }

        hotels.innerHTML = `

            <div class="meal-card recipe-card">

                <img src="${meal.strMealThumb}"
                     alt="${meal.strMeal}">

                <h3>${meal.strMeal}</h3>

                <p><b>Category:</b> ${meal.strCategory || "N/A"}</p>

                <p><b>Area:</b> ${meal.strArea || "N/A"}</p>

                <h3>Instructions</h3>

                <p>${meal.strInstructions || "No instructions available."}</p>

                <button onclick="restaurant()">
                    Back to Search
                </button>

            </div>

        `;

    }

    catch (error) {

        hotels.innerHTML =
            `<div class="message">Error: ${error.message}</div>`;

    }

}


// Search button click

searchButton.addEventListener("click", restaurant);


// Enter key search

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        restaurant();
    }

});
