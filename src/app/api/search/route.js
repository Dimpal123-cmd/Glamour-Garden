// src/app/api/search/route.js
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  console.log(category);

  if (!category) {
    return Response.json({ error: "Category is required" }, { status: 400 });
  }

  try {
    const response = await fetch(`https://dummyjson.com/products/search?q=${category}`);
    console.log(response);
    if (!response.ok) {
      throw new Error("Failed to fetch category items");
    }

    const data = await response.json();
    console.log(data);
    // Only return the products array
    return Response.json({ items: data.products }, { status: 200 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
