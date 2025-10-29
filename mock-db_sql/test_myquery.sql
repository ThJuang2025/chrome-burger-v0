SELECT *  FROM MenuItems ORDER BY price DESC LIMIT 3;

SELECT Ingredients.ingredient_id, Ingredients.name, Ingredients.stock_level, Suppliers.name as Vendor
FROM Ingredients LEFT JOIN Suppliers ON ingredients.supplier_id = suppliers.supplier_id
WHERE Suppliers.name like '%Patty''s Premium Meats%';

SELECT *, staff.first_name, staff.last_name FROM orders 
LEFT JOIN staff ON orders.staff_id = staff.staff_id
WHERE orders.staff_id  = 1;

-- Select all rows from 'TableName'
SELECT DATE(order_date) AS sales_day, SUM(total_price) AS daily_revenue
FROM orders
GROUP BY sales_day
ORDER BY daily_revenue DESC;