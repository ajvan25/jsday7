$(document).ready(function () {
  $("#usersTable").DataTable({
    ajax: {
      url: "http://jsonplaceholder.typicode.com/users",
    },
    columns: [
      { data: "id" },
      { data: "firstName" },
      { data: "lastName" },
      { data: "email" },
      { data: "salary" },
    ],
  });
});

//let response = fetch("http://jsonplaceholder.typicode.com/users");
//fetch("http://jsonplaceholder.typicode.com/users")
//.then((response) => {
//    return response.json();
//  })
//.then((data) => {
//console.log(data);
//})
//.catch((error) => {
//console.log(error);
//});

/*fetch("http://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.log(error));*/
