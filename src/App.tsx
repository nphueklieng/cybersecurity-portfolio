import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Home } from "@/pages/Home";
import { NotFound } from "@/pages/NotFound";
import { ProjectDetail } from "@/pages/ProjectDetail";

function LegacyProjectRedirect() {
  const { id } = useParams();
  return <Navigate to={id ? `/work/${id}` : "/"} replace />;
}

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || undefined;

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work/:id" element={<ProjectDetail />} />
          <Route path="about" element={<Navigate to={{ pathname: "/", hash: "about" }} replace />} />
          <Route
            path="contact"
            element={<Navigate to={{ pathname: "/", hash: "contact" }} replace />}
          />
          <Route
            path="projects"
            element={<Navigate to={{ pathname: "/", hash: "projects" }} replace />}
          />
          <Route path="projects/:id" element={<LegacyProjectRedirect />} />
          <Route
            path="skills"
            element={<Navigate to={{ pathname: "/", hash: "skills" }} replace />}
          />
          <Route
            path="experience"
            element={<Navigate to={{ pathname: "/", hash: "experience" }} replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
