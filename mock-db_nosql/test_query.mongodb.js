// use("sample_mflix");

// // db.movies.aggregate([
// // 	{$match: {directors: "Christopher Nolan"}},
// // 	{$sort: {year: -1}},
// // 	{$limit: 10},
// // 	{$project: {_id: 0, title: 1, year: 1}}
// // ]);

// // Wantdocuments in the pipeline as (not use _id) ; coz _id cannot be changed.
// // Year : XXXX (Dynamic)
// // TotalMovie: XXX (Dynamic)
// db.movies.aggregate([
//   { $match: { year: { $gte: 2000, $lte: 2010 } } },
//   { $group: { _id: "$year", totalMovies: { $sum: 1 } } },
//   { $sort: { _id: 1 } },
//   // Additional Stage #4
//   //{ $project: { _id: 0, movieYear: "$_id", totalMovies: 1 } },
//   // time:>
//     {
//     $project: {_id: 0,year: "$_id" , movies: "$totalMovies"}
//   }
// ])
// Exercise 1 Task: 
// Write a query to see a list of all employees working at Chrome & Burger.
// db.collection.find(query, projection)
use("chrome-burger-db");
db.staff.find({},{_id:0,first_name:1, last_name:1});

//Task#2: Write a query to find all menu items that fall under the 'Burger' category.
//db.menu_items.find({},{_id:0,category:"Burger", name:1, });  //ice
db.menu_items.find({},{ category: "Burger" },{ _id: 0, name: 1 , category: 1 });  //Time
//Task#3: Write a query to show all menu items, but list them from the most expensive to the least expensive.
