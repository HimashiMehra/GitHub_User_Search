async function getUser(username) {
    let response = await fetch(`https://api.github.com/users/${username}`);
    let data = await response.json();

    // Show profile card
    document.getElementById("profile-card").classList.remove("hidden");

    // Update HTML elements
    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("name").innerText = data.name || data.login;
    document.getElementById("username").innerText = "@" + data.login;
    document.getElementById("username").href = data.html_url;
    document.getElementById("joined-date").innerText = "Joined " + new Date(data.created_at).toDateString();

    document.getElementById("bio").innerText = data.bio || "No bio available";
    document.getElementById("repos").innerText = data.public_repos;
    document.getElementById("followers").innerText = data.followers;
    document.getElementById("following").innerText = data.following;
    document.getElementById("gists").innerText = data.public_gists;

    document.getElementById("location").innerText = data.location || "Not Mentioned";
    document.getElementById("company").innerText = data.company || "Not Mentioned";
    document.getElementById("website").innerText = data.blog || "Not Mentioned";
    document.getElementById("website").href = data.blog || "#";
    document.getElementById("visit-btn").href = data.html_url;
}

// Search Button Click Event
document.getElementById("search-btn").addEventListener("click", function () {
    getUser(document.getElementById("search-input").value);
});

// Run automatically on page load
getUser("rishavtiwari22");
