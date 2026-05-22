export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  try {
    // Fetch dynamic content
    const [coursesRes, blogsRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/courses"),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}` + "/api/blogs")
    ]);

    const courses = coursesRes.ok ? await coursesRes.json() : [];
    const blogs = blogsRes.ok ? await blogsRes.json() : [];

    // Map Courses
    const courseUrls = courses.map((course) => ({
      url: `${baseUrl}/courses/${course.slug}`,
      lastModified: new Date(course.updated_at || new Date()),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));

    // Map Blogs
    const blogUrls = blogs.map((blog) => ({
      url: `${baseUrl}/blog/${blog.id}`,
      lastModified: new Date(blog.updated_at || new Date()),
      changeFrequency: 'daily',
      priority: 0.7,
    }));

    // Static Routes
    const routes = ["", "/courses", "/blog", "/about", "/contact"].map(
      (route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: route === "" ? 1 : 0.8,
      })
    );

    return [...routes, ...courseUrls, ...blogUrls];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    // Fallback static routes if API fails
    return [
      { url: baseUrl, lastModified: new Date() }
    ];
  }
}
