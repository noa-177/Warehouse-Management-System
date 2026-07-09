const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    const password = document.getElementById("password").value;

    const response = await fetch(`${API_URL}/auth/login`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            email,

            password

        })

    });

    const data = await response.json();

    if (response.ok) {

        localStorage.setItem("token", data.token);

        localStorage.setItem("user", JSON.stringify(data.user));

        window.location = "dashboard.html";

    }

    else{

        document.getElementById("message").innerHTML=

        `<div class="alert alert-danger">${data.message}</div>`;

    }

});