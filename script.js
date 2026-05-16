// /* =========================================================
// 1) PRODUCT CRUD (E-commerce Admin)
// ========================================================= */

// const products = [
//     { id: 1, title: "iPhone 15", price: 1200, stock: 5 },
//     { id: 2, title: "Samsung S24", price: 1000, stock: 8 },
//   ];
  
//   // CREATE
//   function addProduct(title, price, stock) {
//     const newProduct = {
//       id: products.length ? products.at(-1).id + 1 : 1,
//       title,
//       price,
//       stock,
//     };
  
//     products.push(newProduct);
//   }
  
//   // READ
//   function printProducts() {
//     products.forEach((product) => {
//       console.log(
//         `${product.id} - ${product.title} - $${product.price} - stock: ${product.stock}`
//       );
//     });
//   }
  
//   // UPDATE
//   function updateProduct(id, dataObj) {
//     const product = products.find((p) => p.id === id);
  
//     if (product) {
//       Object.assign(product, dataObj);
//     }
//   }
  
//   // DELETE
//   function deleteProduct(id) {
//     const index = products.findIndex((p) => p.id === id);
  
//     if (index !== -1) {
//       products.splice(index, 1);
//     }
//   }
  
//   /* =========================================================
//   2) USER CRUD (Admin Users)
//   ========================================================= */
  
//   const users = [
//     { id: 1, fullName: "Ali Valiyev", age: 23, isActive: true },
//     { id: 2, fullName: "John Doe", age: 30, isActive: false },
//   ];
  
//   // CREATE
//   function addUser(fullName, age) {
//     const newUser = {
//       id: users.length ? users.at(-1).id + 1 : 1,
//       fullName,
//       age,
//       isActive: true,
//     };
  
//     users.push(newUser);
//   }
  
//   // READ
//   function printUsers() {
//     users.forEach((user) => {
//       console.log(
//         `${user.id} - ${user.fullName} - ${user.age} yosh - ${
//           user.isActive ? "Active" : "Inactive"
//         }`
//       );
//     });
//   }
  
//   // UPDATE
//   function toggleUserStatus(id) {
//     const user = users.find((u) => u.id === id);
  
//     if (user) {
//       user.isActive = !user.isActive;
//     }
//   }
  
//   // DELETE
//   function deleteUser(id) {
//     const index = users.findIndex((u) => u.id === id);
  
//     if (index !== -1) {
//       users.splice(index, 1);
//     }
//   }
  
//   /* =========================================================
//   3) TODO CRUD (Task Tracker)
//   ========================================================= */
  
//   const todos = [
//     { id: 1, title: "Learn JS", completed: false, priority: "high" },
//     { id: 2, title: "Build UI", completed: true, priority: "medium" },
//   ];
  
//   // CREATE
//   function addTodo(title, priority) {
//     const newTodo = {
//       id: todos.length ? todos.at(-1).id + 1 : 1,
//       title,
//       completed: false,
//       priority,
//     };
  
//     todos.push(newTodo);
//   }
  
//   // READ
//   function printTodos() {
//     todos.forEach((todo) => {
//       console.log(
//         `${todo.id} - ${todo.title} - ${
//           todo.completed ? "[x]" : "[ ]"
//         } - priority: ${todo.priority}`
//       );
//     });
//   }
  
//   // UPDATE
//   function markTodo(id, completed) {
//     const todo = todos.find((t) => t.id === id);
  
//     if (todo) {
//       todo.completed = completed;
//     }
//   }
  
//   // DELETE
//   function deleteTodo(id) {
//     const index = todos.findIndex((t) => t.id === id);
  
//     if (index !== -1) {
//       todos.splice(index, 1);
//     }
//   }
  
//   /* =========================================================
//   4) BLOG POST CRUD (CMS)
//   ========================================================= */
  
//   const posts = [
//     {
//       id: 1,
//       title: "React Tips",
//       content: "....",
//       views: 10,
//       isPublished: true,
//     },
//     {
//       id: 2,
//       title: "JS Arrays",
//       content: "....",
//       views: 0,
//       isPublished: false,
//     },
//   ];
  
//   // CREATE
//   function addPost(title, content) {
//     const newPost = {
//       id: posts.length ? posts.at(-1).id + 1 : 1,
//       title,
//       content,
//       views: 0,
//       isPublished: false,
//     };
  
//     posts.push(newPost);
//   }
  
//   // READ
//   function printPosts() {
//     posts.forEach((post) => {
//       console.log(
//         `${post.id} - ${post.title} - views: ${post.views} - ${
//           post.isPublished ? "Published" : "Draft"
//         }`
//       );
//     });
//   }
  
//   // UPDATE
//   function updatePost(id, dataObj) {
//     const post = posts.find((p) => p.id === id);
  
//     if (post) {
//       Object.assign(post, dataObj);
//     }
//   }
  
//   // DELETE
//   function deletePost(id) {
//     const index = posts.findIndex((p) => p.id === id);
  
//     if (index !== -1) {
//       posts.splice(index, 1);
//     }
//   }
  
//   /* =========================================================
//   5) ORDER CRUD (Delivery / Shop Orders)
//   ========================================================= */
  
//   const orders = [
//     { id: 1, customer: "Nazira", total: 250, status: "new" },
//     { id: 2, customer: "Asadbek", total: 120, status: "paid" },
//   ];
  
//   // CREATE
//   function addOrder(customer, total) {
//     const newOrder = {
//       id: orders.length ? orders.at(-1).id + 1 : 1,
//       customer,
//       total,
//       status: "new",
//     };
  
//     orders.push(newOrder);
//   }
  
//   // READ
//   function printOrders() {
//     orders.forEach((order) => {
//       console.log(
//         `${order.id} - ${order.customer} - $${order.total} - status: ${order.status}`
//       );
//     });
//   }
  
//   // UPDATE
//   function updateOrderStatus(id, status) {
//     const allowedStatus = ["new", "paid", "shipped", "canceled"];
  
//     const order = orders.find((o) => o.id === id);
  
//     if (order && allowedStatus.includes(status)) {
//       order.status = status;
//     } else {
//       console.log("Noto'g'ri status!");
//     }
//   }
  
//   // DELETE
//   function deleteOrder(id) {
//     const index = orders.findIndex((o) => o.id === id);
  
//     if (index !== -1) {
//       orders.splice(index, 1);
//     }
//   }
  
//   /* =========================================================
//   TEST
//   ========================================================= */
  
//   // PRODUCT
//   addProduct("Macbook Pro", 2500, 3);
//   updateProduct(1, { price: 1100 });
//   deleteProduct(2);
//   printProducts();
  
//   console.log("==============");
  
//   // USER
//   addUser("Hafizulloh", 20);
//   toggleUserStatus(1);
//   deleteUser(2);
//   printUsers();
  
//   console.log("==============");
  
//   // TODO
//   addTodo("Practice React", "high");
//   markTodo(1, true);
//   deleteTodo(2);
//   printTodos();
  
//   console.log("==============");
  
//   // POSTS
//   addPost("Node.js", "Backend lesson");
//   updatePost(1, { views: 50 });
//   deletePost(2);
//   printPosts();
  
//   console.log("==============");
  
//   // ORDERS
//   addOrder("Akmal", 500);
//   updateOrderStatus(1, "shipped");
//   deleteOrder(2);
//   printOrders();