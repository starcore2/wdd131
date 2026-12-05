//
// document.getElementById('myForm').addEventListener('submit', function (e) {
//   e.preventDefault(); // Stop default form submission
// ^ This line of code is going to be needed so we will use this to jump to the new page.
// | Once we reach the result page, we solve then slam that result into fish.
// |

//   // Get form values
//   const name = document.getElementById('name').value;
//   const email = document.getElementById('email').value;

//   // Store in localStorage
//   localStorage.setItem('userName', name);
//   localStorage.setItem('userEmail', email);

//   // Redirect to new page
//   window.location.href = 'newpage.html';
// });
// </script>

// First thing's first, grab caculate's form's button ID to hijack the normal submission route.
// If the form exists, fill out the potion list with the current potions, name of potions, and
// Once a potion is selected, we read the value and toggle power and duration if needed.
// We save the data we get then put them into local storage.
// Finally go to result page.
// If there's a previous result, show the link to the result page.

// Second depending on the result, if we get a null value. I know that the form does not exist and that means
// We are on the result page.
// The data collected is run through the decrypter to solve for a result.
// Then we multiply the amount of ingredients and supplies needed.
// Raw input to potions.
// Finally convert the data into a readable flow chart for the end user.

const potion_array = [
    {
        item_name: "Potion of Swiftness",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "sugar"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Slowness",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Potion of Swiftness", "fermented spider eye"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Leaping",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "rabbit's foot"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Strength",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "blaze powder"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Healing",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "glistering melon slice"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Harming",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: true,
        ingredients: ["Potion of Healing", "fermented spider eye"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Poison",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "spider eye"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Regeneration",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "ghast tear"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Fire Resistance",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "magma cream"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Water Breathing",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "pufferfish"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Night Vision",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "golden carrot"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Invisibility",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Potion of Night Vision", "fermented spider eye"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Turtle Master",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: true,
        ingredients: ["Awkward Potion", "turtle shell"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Slow Falling",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "phantom membrane"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Wind Charging",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "breeze rod"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Weaving",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "cobweb"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Oozing",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "slime block"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Infestation",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "stone"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Freezing",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["Awkward Potion", "ice ball"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Potion of Weakness",
        can_be_redstone_boosted: true,
        can_be_glowstone_boosted: false,
        ingredients: ["water bottle", "fermented spider eye"],
        is_raw_ingredient: false,
        display_in_list: true,
    },
    {
        item_name: "Awkward Potion",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: ["water bottle", "nether wart"],
        is_raw_ingredient: false,
        display_in_list: false,
    },
    //Put Raw ingredients here. Mostly so we don't have to go through the entire list looking for our potion.
    {
        item_name: 'sugar',
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: 'water bottle',
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "rabbit's foot",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "glistering melon slice",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "spider eye",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "blaze powder",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "golden carrot",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "ghast tear",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "pufferfish",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "magma cream",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "turtle shell",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "phantom membrane",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "breeze rod",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "stone",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "cobweb",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "fermented spider eye",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "slime block",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "ice ball",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "gunpowder",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "nether wart",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "dragon's breath",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "redstone dust",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
    {
        item_name: "glowstone dust",
        can_be_redstone_boosted: false,
        can_be_glowstone_boosted: false,
        ingredients: null,
        is_raw_ingredient: true,
        display_in_list: false,
    },
]

/*
const ingredient_array = [
    'sugar',
    "rabbit's foot",
    "glistering melon slice",
    "spider eye",
    "blaze powder",
    "golden carrot",
    "ghast tear",
    "pufferfish",
    "magma cream",
    "turtle shell",
    "phantom membrane",
    "breeze rod",
    "stone",
    "cobweb",
    "fermented spider eye",
    "slime block",
    "ice ball",
    "gunpowder",
    "nether wart",
    "dragon's breath",
    "redstone dust",
    "glowstone dust"
]*/

const form_submission_hijack = document.querySelector("#solve-button");
const result_page = document.querySelector("#show-results")

function option_array_build(array_to_use) {
    // <option value = '' >${array_to_use.item_name}</option>
    value_to_return = '';
    array_to_use.forEach(element => {
        if (element.display_in_list) {
            value_to_return += `<option value = '${(element.item_name).replaceAll(" ", "-")}' >${element.item_name}</option>`
        }
    });
    return value_to_return;
}
function get_item_index(item_name, potion_array) {
    let i = 0
    while (i < potion_array.length) {
        if (item_name === potion_array[i].item_name) {
            return i
        }
        i += 1
    }
    return false
}
function list_of_ingredients(item_index, potion_array, list) {
    let current_item = potion_array[item_index]
    if (current_item.is_raw_ingredient === true) {
        list.push(current_item.item_name)
    }
    else {
        list_of_ingredients(get_item_index(current_item.ingredients[0], potion_array, list), potion_array, list);
        list_of_ingredients(get_item_index(current_item.ingredients[1], potion_array, list), potion_array, list);
    }
    return list
}
function solve_potion_steps(item_index, potion_array, potion_type, potion_boost) {
    let steps = ''
    let current_item = potion_array[item_index]
    function solve_recursion(orginal_item, item_index, item_pair, potion_array) {
        let current_item_1 = potion_array[item_index]
        let current_item_2 = potion_array[item_pair]
        if (current_item_1.is_raw_ingredient && current_item_2.is_raw_ingredient) {
            steps += `<li>Brew ${current_item_2.item_name} into ${current_item_1.item_name} to make ${orginal_item}</li>`
        }
        else {
            solve_recursion(current_item_1.item_name, get_item_index(current_item_1.ingredients[0], potion_array), get_item_index(current_item_1.ingredients[1], potion_array), potion_array)
            steps += `<li>Brew ${(current_item_2.item_name)} into ${current_item_1.item_name} to make ${orginal_item}</li>`
        }
        return
    }
    solve_recursion(current_item.item_name, get_item_index(current_item.ingredients[0], potion_array), get_item_index(current_item.ingredients[1], potion_array), potion_array)
    if (potion_boost === "duration") { steps += `<li> Brew redstone into ${current_item.item_name}</li>` }
    else if (potion_boost === "power") { steps += `<li> Brew glowstone into ${current_item.item_name}</li>` }
    if (potion_type === "splash" || potion_type === "lingering" || potion_type === "tipped") {
        steps += `<li> Brew gunpowder into ${current_item.item_name}</li>`
    }
    if (potion_type === "lingering" || potion_type === "tipped") {
        steps += `<li> Brew dragon's breath into Splash ${current_item.item_name}</li>`
    }
    if (potion_type === "tipped") {
        steps += `<li> Surround Lingering ${current_item.item_name} with eight arrows in a crafting table</li>`
    }
    return steps
}

function store_results_for_later(potion_name, potion_boost, potion_type, potion_quantity) {
    localStorage.setItem("potion name", `${potion_name}`)
    localStorage.setItem("potion type", `${potion_boost}`)
    localStorage.setItem("potion boost", `${potion_type}`)
    localStorage.setItem("potion count", `${potion_quantity}`)
}
function solve_potion(potion_name, potion_boost, potion_type, potion_quantity, potion_array, document_target) {
    let ingredient_list = []
    const current_potion_index = get_item_index(potion_name, potion_array)
    ingredient_list = list_of_ingredients(current_potion_index, potion_array, ingredient_list)
    if (potion_boost === "power" && potion_array[current_potion_index].can_be_glowstone_boosted) {
        ingredient_list.push('glowstone')
    }
    else if (potion_boost === "duration" && potion_array[current_potion_index].can_be_redstone_boosted) {
        ingredient_list.push('redstone')
    }
    else {
        if (potion_boost != "default-boost") {
            document_target.innerHTML += `<p>The requested modification of ${potion_boost} can not be applied to ${potion_array[current_potion_index].item_name}</p>`
            potion_boost = "default-boost"
        }
    }
    if (potion_type === "splash") {
        ingredient_list.push("gunpowder")
    }
    else if (potion_type === "lingering") {
        ingredient_list.push("gunpowder")
        ingredient_list.push("dragon's breath")
    }
    else if (potion_type === "tipped") {
        ingredient_list.push("gunpowder")
        ingredient_list.push("dragon's breath")
        ingredient_list.push("arrow")
    }
    let paragraph = `The quantity of ingredients you will need are`
    let list_set = ''
    ingredient_list.forEach(element => {
        if (element === 'water bottle') {
            list_set += `<li>${potion_quantity} water bottles, </li>`
        }
        else if (element === "arrow") {
            list_set += `<li>${potion_quantity * 8} arrows.`
            if (potion_quantity > 64) {
                list_set += ` or about ${(parseInt(potion_quantity * 8 / 64 * 10)) / 10} stacks</li>`
            }
            else {
                list_set += `</li>`
            }
        }
        else {
            list_set += `<li>${(parseInt(potion_quantity / 3 + .9))} ${element}s`
            if (potion_quantity > 64) {
                list_set += ` or about ${(parseInt(potion_quantity / 64 * 10)) / 10} stacks</li>`
            }
            else {
                list_set += `</li>`
            }
        }

    });
    document_target.innerHTML += `<p class="no-margin">${paragraph}</p>`
    document_target.innerHTML += `<ul>${list_set}</ul>`
    document_target.innerHTML += `<p>And ${parseInt(potion_quantity / 20 + .9)} blaze powders for fuel.</p>`
    document_target.innerHTML += `<p>The steps you will need to take to make ${potion_type} ${potion_boost} ${potion_array[current_potion_index].item_name} are</p>`
    let steps = solve_potion_steps(current_potion_index, potion_array, potion_type, potion_boost)
    document_target.innerHTML += `<ol>${steps}</ol>`
}


if (form_submission_hijack != null) {
    const potion_options = document.querySelector('#potion-choice')
    potion_options.innerHTML += option_array_build(potion_array);
    if (localStorage.key("potion name") != null) {
        const unhide_target = document.querySelector(".hidden")
        unhide_target.className = ""
        unhide_target.innerHTML += ` of ${localStorage.getItem("potion name")}`
    }
}
// first list of ingredients
// second list is a list of steps.
//potion choice is first, 
//potion boost type is next of (default-boost, power, and duration)
//potion type is next of (default-type, splash, lingering, and tipped)
//finally how many potions.

else if (result_page != null) {
    let form_data = `${window.location.href}`;
    form_data = form_data.split("?")
    if (form_data[1] != null) {
        form_data = form_data[1]
        form_data = form_data.split("&")
        if (form_data.length === 4) {
            form_data[0] = ((form_data[0].split('='))[1]).replaceAll("-", " ")
            form_data[1] = (form_data[1].split('='))[1]
            form_data[2] = (form_data[2].split('='))[1]
            form_data[3] = (form_data[3].split('='))[1]
        }
        else {
            form_data = true
        }
    }
    else if (localStorage.getItem("potion name") != null && localStorage.getItem("potion type") != null &&
        localStorage.getItem("potion boost") != null && localStorage.getItem("potion count") != null) {
        form_data = []
        form_data.push(localStorage.getItem("potion name"), localStorage.getItem("potion type"),
            localStorage.getItem("potion boost"), parseInt(localStorage.getItem("potion count")))
    }
    else {
        form_data = true
    }
    if (form_data === true) {
        console.log("missing data")
        result_page.innerHTML += `<p>No potion request detected, go to the Calculation page and pick a potion to solve.</p>`
    }
    else {
        solve_potion(form_data[0], form_data[1], form_data[2], form_data[3], potion_array, result_page)
        store_results_for_later(form_data[0], form_data[1], form_data[2], form_data[3])
    }
}
