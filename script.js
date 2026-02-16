async function loadTableData() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();
    const tableBody = document.querySelector("#usersTable tbody");
    tableBody.innerHTML = ""; // Clear existing rows

    data.forEach((user) => {
      const row = document.createElement("tr");
      row.innerHTML += `
 
 <td>${user.id}</td>
 <td>${user.firstName}</td>
 <td>${user.lastName}</td>
<td>${user.emailAddress}</td>
<td>${user.jobTitle}</td>
<td>${user.salary}</td>

  `;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Error loading table data:", error);
  }
}
document.addEventListener("DOMContentLoaded", loadTableData);

/*let userString = JSON.stringify(user);
console.log(userString);

/*function fetchData() {
  fetch("http://jsonplaceholder.typicode.com/users")
    //console.log(userObject);
    .then((response) => response.json())
    .then((data) => displayData(data))
    .catch((error) => console.log(error));
}
let table = document.getElementById("table");
table.addEventListener(fetchData);
function displayData(users) {
  users.forEach(function (user) {
    console.log(user);
  });
}*/
