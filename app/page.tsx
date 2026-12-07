export default function Home() {
  const projects = [
    {
      slug: "student-management",
      title: "Student Management System",
      description: "A system for managing student information.",
    },
    {
      slug: "task-management",
      title: "Task Management App",
      description: "An application for organizing daily tasks.",
    },
    {
      slug: "portfolio",
      title: "Personal Portfolio",
      description: "A website showcasing my projects.",
    },
  ];

  return (
    <main style={{
      padding: "40px",
      fontFamily: "Arial",
      backgroundColor: "#f4f7fb",
      minHeight: "100vh",
    }}>
      <h1>My Projects App</h1>
      <p>Welcome to my Next.js Projects Application!</p>

      <h2>My Projects</h2>

      <div style={{
        display: "grid",
        gap: "20px",
        maxWidth: "600px",
      }}>
        {projects.map((project) => (
          <div key={project.slug} style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={`/projects/${project.slug}`}>
              View Project →
            </a>
          </div>
        ))}
      </div>
    </main>
  );
}
