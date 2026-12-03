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

// Second depending on the result, if we get a null value. I know that the form does not exist and that means
    // We are on the result page.
    // The data collected is run through the decrypter to solve for a result.
    // Then we multiply the amount of ingredients and supplies needed.
    // Raw input to potions.
    // Finally convert the data into a readable flow chart for the end user.